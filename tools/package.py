"""Build deterministic distributions from an explicit allowlist. Python 3.9+."""
import argparse
from hashlib import sha256
from io import BytesIO
from pathlib import Path
import re
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[1]
NAME = 'senior-game-dev'
SOURCE = ROOT / NAME
EXPECTED = {
    "SKILL.md", "LICENSE", "agents/openai.yaml", "assets/GAME.md",
    "scripts/frame_budget.py",
    *(f"references/{name}.md" for name in
      ("design", "build", "systems", "ship", "takeover", "landscape", "playtest", "team", "production")),
}


def require(condition, message):
    if not condition:
        raise SystemExit(message)


def files(source):
    root = source.resolve()
    entries = {}
    for rel in sorted(EXPECTED):
        path = root / rel
        require(path.is_file() and path.resolve() == path, f"Missing or linked source: {rel}")
        data = path.read_bytes().replace(b"\r\n", b"\n")
        require(b"\x00" not in data and data.strip(), f"Invalid: {rel}")
        data.decode('utf-8')
        entries[rel] = data
    actual = {p.relative_to(root).as_posix() for p in root.rglob("*")
              if (p.is_file() or p.is_symlink()) and "__pycache__" not in p.parts}
    require(actual == EXPECTED, f"Unlisted content: {actual ^ EXPECTED}")
    main = entries['SKILL.md'].decode()
    match = re.match(r"^---\nname: senior-game-dev\ndescription: ([^\n]+)\n---\n", main)
    require(match and 1 <= len(match[1]) <= 1024 and ": " not in match[1],
            "Unexpected frontmatter for this package")
    require(len(main.splitlines()) < 500, "Keep entry point short")
    linked = set()
    for rel in entries:
        if rel.startswith(("references/", "assets/")):
            require(f"]({rel})" in main, f"Orphaned resource: {rel}")
        if not rel.endswith(".md"):
            continue
        for link in re.findall(r"\]\(([^)]+)\)", entries[rel].decode()):
            if re.match(r"^https://", link):
                continue
            path = (root / rel).parent / link.split("#")[0]
            require(path.resolve().is_relative_to(root) and
                    path.resolve().relative_to(root).as_posix() in EXPECTED,
                    f"{rel} has broken or external path: {link}")
            linked.add(path.resolve().relative_to(root).as_posix())
    for rel in entries:
        if rel.startswith("scripts/"):
            require(rel in linked, f"Unreferenced script: {rel}")
    require(b"$senior-game-dev" in entries["agents/openai.yaml"], "Prompt missing skill name")
    require(b"Fredastere" in entries["LICENSE"], "Missing license credit")
    return entries


def pack(data):
    stream = BytesIO()
    with ZipFile(stream, "w") as archive:
        for name, body in sorted(data.items()):
            info = ZipInfo(name, (2026, 12, 25, 0, 0, 0))
            info.create_system = 3
            info.external_attr = 0o100644 << 16
            archive.writestr(info, body, compress_type=ZIP_DEFLATED, compresslevel=9)
    raw = stream.getvalue()
    with ZipFile(BytesIO(raw)) as archive:
        require(archive.testzip() is None, "CRC mismatch")
        require(len(archive.infolist()) == len(data), "Unexpected member count")
        require({n: archive.read(n) for n in archive.namelist()} == data, "Roundtrip failed")
    return raw


def build(source):
    data = files(source)
    wrapped = pack({f"{NAME}/{key}": value for key, value in data.items()})
    flat = {key: value for key, value in data.items() if key != "agents/openai.yaml"}
    flat["LICENSE.txt"] = flat.pop("LICENSE")
    return {f"{NAME}.skill": wrapped, f"{NAME}-claude.zip": wrapped, f"{NAME}.zip": pack(flat)}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="check distributions without writing")
    parser.add_argument("--source", type=Path, default=SOURCE)
    args = parser.parse_args()
    dist = ROOT / "dist"
    output = build(args.source)
    if not args.check:
        dist.mkdir(exist_ok=True)
    for name, data in output.items():
        destination = dist / name
        if args.check:
            require(destination.is_file(), f"Missing {name}")
            with ZipFile(destination) as actual, ZipFile(BytesIO(data)) as wanted:
                require(len(actual.namelist()) == len(wanted.namelist()) and
                        sorted(actual.namelist()) == sorted(wanted.namelist()) and
                        all(actual.read(n) == wanted.read(n) for n in wanted.namelist()),
                        f"Rebuild {name}")
        else:
            require(not destination.is_symlink(), "Refusing linked destination")
            destination.write_bytes(data)
        print(sha256(destination.read_bytes()).hexdigest(), name)


if __name__ == "__main__":
    main()
