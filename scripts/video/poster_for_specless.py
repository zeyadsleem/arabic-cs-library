#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Take the poster for a clip that has no spec, at a documented instant.

Most posters come from the spec: the frame a beat past the poster scene's own
reveal (reveal + 0.6 s), and 1.5 s when that scene reveals nothing. A clip wired
from the archive with no spec in video/specs has neither, so the instant has to
be decided rather than read, and a decision that lives in someone's memory is not
a rule.

THE RULE: 3.0 s. Not 1.5 s, and the difference is visible. The three mathematics
chapter overviews were sampled both ways on 14 Dec 2026: at 1.5 s each card is
drawn but its statistics column is still empty (9 أقسام, 22 دقيقة, 1048 سطر for
chapter 2; 6 أقسام, SAT, 2 مكاسب for chapter 3; 5 أقسام, 2^n, 22 قسيمة for
chapter 4), and at 3.0 s the column is there. That is exactly the pre-reveal
poster check_posters.py exists to catch, so the 1.5 s fallback in the pipeline's
own note does not hold for a card whose statistics column arrives late.

The rule is a floor, not a promise: a frame taken by this script is looked at
before it is committed. If a card is still arriving at 3.0 s, take it later and
say in the commit why.

Run from the repo root:
    python3 scripts/video/poster_for_specless.py --video a.mp4 --out static/media/<book>/<stem>-poster.jpg
"""

from __future__ import annotations

import argparse
import os
import subprocess
import sys

AT = 3.0
WHY = "3.0 s: at 1.5 s a chapter overview's statistics column has not arrived yet"


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--video", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--at", type=float, default=AT)
    args = ap.parse_args(argv)

    if not os.path.exists(args.video):
        print("no such video: %s" % args.video)
        return 1
    os.makedirs(os.path.dirname(args.out) or ".", exist_ok=True)
    res = subprocess.run(
        ["ffmpeg", "-y", "-v", "error", "-ss", f"{args.at:.3f}", "-i", args.video,
         "-frames:v", "1", "-q:v", "2", args.out],
        capture_output=True, text=True)
    if res.returncode != 0:
        print("ffmpeg failed:\n%s" % res.stderr[-600:])
        return 1
    print("%s at %.3f s (%s) -> %s, %d bytes" % (args.video, args.at, WHY, args.out,
                                                 os.path.getsize(args.out)))
    print("Look at it before committing: a poster is the first thing a reader sees.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
