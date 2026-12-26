"""Run the distributed CLI against valid captures and invalid input."""
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

HERE = Path(__file__).resolve().parent
SKILL = Path(os.environ.get("SENIOR_GAME_DEV_SOURCE", HERE.parent / "senior-game-dev"))


class Frames(unittest.TestCase):
    def run_cli(self, path, fps="60", col="frame_ms", fails=False):
        p = subprocess.run([sys.executable, str(SKILL / "scripts/frame_budget.py"),
                            str(path), "--fps", str(fps), "--column", col],
                           capture_output=True, text=True, timeout=10)
        if fails:
            self.assertEqual(p.returncode, 2, p.stderr)
            self.assertIn("error:", p.stderr)
            self.assertEqual(p.stdout, "")
        else:
            self.assertEqual(p.returncode, 0, p.stderr)
            return json.loads(p.stdout)

    def feed(self, csv, **kw):
        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp) / "capture.csv"
            path.write_text(csv, encoding="utf-8")
            return self.run_cli(path, **kw)

    def test_even_and_boundary(self):
        out = self.feed("frame_ms\n10\n20\n", fps=50)
        self.assertEqual(out["median_ms"], 15)
        self.assertEqual(out["over_budget"], 0)
        self.assertIsNone(out["longest_by_count"])
        self.assertAlmostEqual(out["mean_fps"], 2000/30)

    def test_duplicate_peaks(self):
        out = self.feed("frame_ms\n21\n1\n21\n", fps=50)
        self.assertEqual(out["first_max_frame"], 1)
        self.assertEqual(out["longest_by_time"]["first"], 1)

    def test_markers(self):
        out = self.feed("\ufeffi,x\n1,16.6666\n2,16.6667\n", col="x")
        self.assertEqual(out["over_budget"], 1)
        self.assertEqual(out["longest_by_time"]["first"], 2)

    def test_pacing_a(self):
        out = self.run_cli(HERE / "pacing/A.csv")
        self.assertEqual((out["frames"], out["over_budget"], out["max_ms"]), (1200, 0, 14.5))

    def test_pacing_b(self):
        out = self.run_cli(HERE / "pacing/B.csv")
        self.assertEqual((out["p99_ms"], out["over_budget"]), (10.55, 8))
        self.assertEqual(out["longest_by_time"],
                         dict(first=652, last=657, count=6, onset_ms=6880.5, duration_ms=516))

    def test_different_bursts(self):
        out = self.run_cli(HERE / "holdout/LARGO.csv", 120, "present_ms")
        self.assertEqual(out["longest_by_count"]["count"], 5)
        self.assertEqual(out["longest_by_time"]["duration_ms"], 154)
        self.assertEqual(out["longest_by_time"]["onset_ms"], 8589)

    def test_short_capture(self):
        out = self.feed("frame_ms\n9\n", fps=120)
        self.assertEqual(out["longest_by_count"]["onset_ms"], 0)
        self.assertEqual(out["p95_ms"], 9)

    def test_rounded_frames(self):
        out = self.feed("frame_ms\n" + "16.67\n"*7 + "16\n45\n45\n")
        self.assertEqual(out["over_budget"], 9)
        self.assertEqual(out["longest_by_time"]["count"], 7)
        self.assertEqual(out["worst_by_excess"]["first"], 9)
        self.assertAlmostEqual(out["worst_by_excess"]["excess_ms"], 90-2000/60)

    def test_bad_rows(self):
        for body in ("", "frame_ms\n", "oops\n1", "frame_ms,frame_ms\n2,3", "frame_ms\n\n",
                     "frame_ms\n2,3", 'frame_ms\n"123', "frame_ms\nNaN", "frame_ms\n-2",
                     "frame_ms\nInfinity", "frame_ms\n0", "frame_ms\n4ms"):
            with self.subTest(body=body):
                self.feed(body, fails=True)

    def test_bad_target(self):
        for value in (0, -30, 'abc', "NaN", '1e5000'):
            with self.subTest(value=value):
                self.feed("frame_ms\n1", fps=value, fails=True)


if __name__ == "__main__":
    unittest.main(verbosity=2)
