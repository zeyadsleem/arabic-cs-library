#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Take the poster for a clip that has no spec, at a documented instant.

Most posters come from the spec: the frame a beat past the poster scene's own
reveal (reveal + 0.6 s), and 1.5 s when that scene reveals nothing. A clip wired
from the archive with no spec in video/specs has neither, so the instant has to
be decided rather than read, and a decision that lives in someone's memory is not
a rule.

THE RULE: start at 3.0 s, then prove it. Run
`python3 scripts/video/check_posters.py --only <page>`; that gate prints the poster
scene's own reveal, and a frame taken before reveal + 0.6 s is re-taken past it.
Not 1.5 s: the three mathematics chapter overviews sampled on 14 Dec 2026 all show
an empty statistics column at 1.5 s, which is the pre-reveal poster this pipeline
has already shipped ten of. And not 3.0 s as a promise either: chapter 3 (reveal
2.496) and chapter 4 (reveal 2.471) passed at 3.0 s, chapter 2 did not, because its
statistics column counts up and its revealed state is at 5.712, so its poster is
taken at 6.4 s.

A frame taken here is looked at before it is committed, whatever the gate says.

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
