#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Take the poster for a clip that has no spec, at a documented instant.

Most posters come from the spec: the frame before the poster scene's own reveal,
max(0.5, reveal - POSTER_SETTLE) with POSTER_SETTLE = 0.6, and 1.5 s when that
scene reveals nothing. A clip wired from the archive with no spec in video/specs
has neither, so the instant has to be decided rather than read, and a decision
that lives in someone's memory is not a rule.

THE RULE: start at 1.5 s, then prove it. The poster is the frame BEFORE the
reveal, ruled on 17 Dec 2026 by looking at both card states at both sizes: the
reveal adds text, text does not survive the reduction to a thumbnail, and a
poster taken past the reveal shows the finished card as grey lines under a title
that still reads.

This script used to say the opposite - start at 3.0 s and re-take anything taken
before reveal + 0.6 s - which was the convention until it was inverted. A worker
reaching for this tool with that advice would have produced exactly the posters
the pipeline spent the afternoon removing. Run
`python3 scripts/video/check_posters.py --only <page>` after taking one: it now
fails a poster that sits at or after its reveal.

1.5 s is the floor for a scene that reveals nothing, and it is what the build
uses. For a card whose reveal is late, the frame before it is the better one and
the check will say so.

A frame taken here is looked at before it is committed, whatever the gate says.

Run from the repo root:
    python3 scripts/video/poster_for_specless.py --video a.mp4 --out static/media/<book>/<stem>-poster.jpg
"""

from __future__ import annotations

import argparse
import os
import subprocess
import sys

AT = 1.5
WHY = ("1.5 s: the frame before the reveal, which is the frame that survives a thumbnail")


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
