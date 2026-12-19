#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Write video/rights-holds.md's map-row total from the map itself.

The file's opening sentence says how many rows the map holds. That number was
typed, and it drifted twice: the map grew and the sentence did not. It is read
here from src/lib/video-map.json and rewritten in place, so the sentence cannot
disagree with the map it describes.

The held count beside it stays authored. Which books sit behind a hold is a
decision written in the file's own sections, not something the map knows; this
tool owns the total and leaves the numerator alone.

Usage:
  python3 scripts/video/rights_holds_counts.py            # rewrite in place
  python3 scripts/video/rights_holds_counts.py --check     # fail if it disagrees
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
MAP = os.environ.get("RIGHTS_HOLDS_MAP") or os.path.join(ROOT, "src", "lib", "video-map.json")
DOC = os.environ.get("RIGHTS_HOLDS_DOC") or os.path.join(ROOT, "video", "rights-holds.md")
PATTERN = re.compile(r"(of the )(\d+)( map rows)")


def map_rows():
    with open(MAP, encoding="utf-8") as fh:
        return len(json.load(fh)["videos"])


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--check", action="store_true", help="report a disagreement, change nothing")
    args = ap.parse_args(argv)

    total = map_rows()
    with open(DOC, encoding="utf-8") as fh:
        text = fh.read()

    hits = PATTERN.findall(text)
    if len(hits) != 1:
        print(f"rights-holds: expected one map-row total, found {len(hits)}")
        return 2

    written = int(hits[0][1])
    if written == total:
        print(f"rights-holds: map rows {total}, the file says {written} - agree")
        return 0

    if args.check:
        print("video/rights-holds.md disagrees with src/lib/video-map.json; "
              "run scripts/video/rights_holds_counts.py")
        return 1

    text = PATTERN.sub(lambda m: f"{m.group(1)}{total}{m.group(3)}", text, count=1)
    with open(DOC, "w", encoding="utf-8") as fh:
        fh.write(text)
    print(f"rights-holds: map rows {total}, rewritten from {written}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
