"""Summarize one sequential capture of frame intervals in milliseconds. Python 3.9+."""
import argparse
import csv
import json
from decimal import Decimal, InvalidOperation
from pathlib import Path


def number(raw, label):
    try:
        value = Decimal(str(raw).strip())
    except InvalidOperation:
        raise ValueError(f"{label}: expected a number in decimal notation") from None
    if not value.is_finite() or not Decimal("1e-9") <= value <= Decimal("1e12"):
        raise ValueError(f"{label}: expected a finite number between 1e-9 and 1e12")
    return value


def read_frames(path, column):
    with Path(path).open(encoding="utf-8-sig", newline="") as stream:
        rows = csv.reader(stream, strict=True)
        header = [s.strip() for s in next(rows, [])]
        if not column or header.count(column) != 1:
            raise ValueError(f"need exactly one column named {column!r}")
        idx = header.index(column)
        for row in rows:
            if len(row) != len(header):
                raise ValueError(f"line {rows.line_num}: unexpected field count")
            yield number(row[idx], f"line {rows.line_num}")


def summarize(samples, fps):
    rate = number(fps, "fps")
    frames = list(samples)
    if not frames:
        raise ValueError("capture contains no frames")
    elapsed = Decimal(0)
    over = 0
    longest = worst = excess = None
    peak_scaled = Decimal(0)
    start = start_time = None
    for i, ms in enumerate(frames, 1):
        if ms * rate > 1000:
            over += 1
            if start is None:
                start, start_time = i, elapsed
            run = dict(first=start, last=i, count=i-start+1,
                       onset_ms=start_time, duration_ms=elapsed+ms-start_time)
            scaled = run["duration_ms"] * rate - 1000 * run["count"]
            if scaled > peak_scaled:
                peak_scaled = scaled
                excess = dict(run, excess_ms=scaled/rate)
            if longest is None or run["count"] > longest["count"]:
                longest = run
            if worst is None or run["duration_ms"] > worst["duration_ms"]:
                worst = run
        else:
            start = None
        elapsed += ms
    ordered = sorted(frames)
    n = len(frames)
    def rank(p):
        return ordered[(n*p+99)//100-1]
    return dict(frames=n, duration_ms=elapsed, target_fps=rate,
                budget_ms=Decimal(1000)/rate, mean_fps=1000*n/elapsed,
                median_ms=(ordered[(n-1)//2]+ordered[n//2])/2,
                p95_ms=rank(95), p99_ms=rank(99), max_ms=ordered[-1],
                first_max_frame=frames.index(ordered[-1])+1,
                over_budget=over, longest_by_count=longest, longest_by_time=worst, worst_by_excess=excess)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("csv")
    parser.add_argument("--fps", required=True, help="positive target frame rate")
    parser.add_argument("--column", default="frame_ms")
    args = parser.parse_args()
    try:
        result = summarize(read_frames(args.csv, args.column), args.fps)
    except (ValueError, OSError, csv.Error) as exc:
        parser.error(str(exc))
    print(json.dumps(result, default=float, allow_nan=False, indent=2))


if __name__ == "__main__":
    main()
