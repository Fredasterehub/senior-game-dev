"""Evaluate a locally trusted guard.gd against a separate six-tick oracle."""
import argparse
import os
from pathlib import Path
import re
import shutil
import subprocess
import tempfile

HERE = Path(__file__).resolve().parent


def run(engine, candidate=None, baseline=False):
    with tempfile.TemporaryDirectory(prefix="beacon-") as tmp:
        base = Path(tmp)
        game = base / "game"
        game.mkdir()
        for name in ("project.godot", "smoke.gd", "guard.gd"):
            shutil.copyfile(HERE / "guard" / name, game / name)
        if candidate is not None:
            shutil.copyfile(candidate, game / "guard.gd")
        shutil.copyfile(HERE / "oracle.gd", game / "oracle.gd")
        env = dict(os.environ)
        for key in ("XDG_DATA_HOME", "XDG_CONFIG_HOME", "XDG_CACHE_HOME", "APPDATA"):
            env[key] = str(base / key)
        for script in ("smoke.gd", "oracle.gd"):
            p = subprocess.run([engine, "--headless", "--path", str(game),
                                "--script", script], cwd=game, env=env, timeout=60,
                               stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
            print(p.stdout.rstrip())
            if "ERROR:" in p.stdout or "SCRIPT ERROR" in p.stdout:
                raise SystemExit("Engine error")
            if script == "smoke.gd":
                if p.returncode or "SMOKE PASS" not in p.stdout.splitlines():
                    raise SystemExit("Smoke test failed")
                continue
            match = re.search(r"^ORACLE sequences=262144 steps=1572864 rejected=(\d+)$",
                              p.stdout, re.M)
            if not match or p.returncode != int(baseline) or (int(match[1]) > 0) != baseline:
                raise SystemExit("Unexpected oracle outcome")
        print("PASS: baseline fault detected" if baseline else "PASS: candidate matches oracle")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--godot", default="godot")
    parser.add_argument("--candidate", type=Path, help="path to a trusted guard.gd")
    args = parser.parse_args()
    run(args.godot, args.candidate, args.candidate is None)
