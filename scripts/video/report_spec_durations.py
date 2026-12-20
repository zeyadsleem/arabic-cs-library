#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Write video/spec-duration-report.tsv: every spec whose durations miss its film.

The chain's duration check (check_spec.duration_lead) prints a lead and passes,
because a wrong declared duration changes no frame a reader sees today - it makes
a future rebuild from the spec produce a different clip from the one that shipped.
That is the right gate. It is the wrong shape for the work: a lead printed in a
run is read once, and the queue it describes is 276 specs deep.

So this writes the queue to a file, one row per spec, sorted by how far the
declared total is from the served film, largest first. A later run diffs it and a
write-back works down it. The tolerance is the gate's own - a quarter second per
scene with a one-second floor - so a row here is a row the gate would print.

It reads the tree and writes one file. It edits no spec: this is the queue, not
the fix.

  python3 scripts/video/report_spec_durations.py            # write the file
  python3 scripts/video/report_spec_durations.py --check    # exit 1 if it is stale
"""

from __future__ import annotations

import argparse
import glob
import json
import os
import sys

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(REPO, "scripts", "video"))

import check_spec  # noqa: E402  (path set above: this is a script, not a module)

# check_spec resolves a spec's row through its own module global, filled by its main();
# this script is not its main, so fill it the same way rather than re-deriving the rule.
with open(os.path.join(REPO, "src/lib/video-map.json"), encoding="utf-8") as _handle:
    check_spec._VIDEO_ROWS = json.load(_handle)["videos"]

OUT = os.path.join(REPO, "video", "spec-duration-report.tsv")
HEADER = ["spec", "page", "film_seconds", "scenes", "scenes_with_duration",
          "declared_seconds", "gap_seconds", "tolerance_seconds"]


def rows():
    out = []
    for path in sorted(glob.glob(os.path.join(REPO, "video/specs/**/*.json"), recursive=True)):
        try:
            with open(path, encoding="utf-8") as handle:
                spec = json.load(handle)
        except (OSError, ValueError):
            continue
        scenes = spec.get("scenes") or []
        declared = [s for s in scenes if (s.get("duration") or 0)]
        total = sum(float(s.get("duration") or 0) for s in scenes)
        if not total:
            continue
        page = (spec.get("provenance") or {}).get("page") or ""
        row = check_spec._row_for_page(page)
        if not row:
            continue
        film = check_spec._clock_seconds(row.get("duration"))
        if film is None:
            continue
        tolerance = max(1.0, 0.25 * len(scenes))
        gap = total - film
        if abs(gap) <= tolerance:
            continue
        out.append({
            "spec": os.path.relpath(path, REPO).split(os.sep, 2)[2],
            "page": page,
            "film_seconds": f"{film:.2f}",
            "scenes": str(len(scenes)),
            "scenes_with_duration": str(len(declared)),
            "declared_seconds": f"{total:.2f}",
            "gap_seconds": f"{gap:+.2f}",
            "tolerance_seconds": f"{tolerance:.2f}",
        })
    out.sort(key=lambda r: -abs(float(r["gap_seconds"])))
    return out


def render(rows_):
    lines = ["\t".join(HEADER)]
    for row in rows_:
        lines.append("\t".join(row[column] for column in HEADER))
    return "\n".join(lines) + "\n"


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true",
                        help="do not write; exit 1 when the committed file is stale")
    parser.add_argument("--out", default=OUT)
    args = parser.parse_args()
    rows_ = rows()
    text = render(rows_)
    if args.check:
        try:
            with open(args.out, encoding="utf-8") as handle:
                current = handle.read()
        except OSError:
            current = None
        if current != text:
            print(f"spec-duration-report: {args.out} is stale; re-run without --check",
                  file=sys.stderr)
            return 1
        print(f"spec-duration-report: {len(rows_)} spec(s), file is current")
        return 0
    with open(args.out, "w", encoding="utf-8") as handle:
        handle.write(text)
    flat = sum(1 for r in rows_ if float(r["declared_seconds"]) < 0.2 * float(r["film_seconds"]))
    print(f"spec-duration-report: {len(rows_)} spec(s) beyond tolerance, "
          f"{flat} of them declaring under 20% of their film; wrote {os.path.relpath(args.out, REPO)}",
          file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())
