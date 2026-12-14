#!/usr/bin/env python3
"""Fail when a row's src points somewhere other than the archive we serve from.

On 14 Dec thirty rows were served from GitHub release assets while the archive held
the same bytes, and one of them had been showing readers a stale build all day.
Nothing in the tree could see it: every gate reads the map's numbers, and the map
was honest about the wrong host. A hand-edited src can reintroduce the class at any
time, so the host is checked here.

The archive is the host. A row may point at the shared item
`arabic-cs-library-videos` or at a per-book item `arabic-cs-library-videos-<book>`.

Rows already known to be off-host are recorded in video/rows-off-host.tsv with a
reason, and the gate fails only on a row that is not on that list. The list can
only go down.

Usage:
  python3 scripts/video/check_src_host.py            # gate
  python3 scripts/video/check_src_host.py --strict   # ignore the recorded list
  python3 scripts/video/check_src_host.py --write-baseline
"""
import argparse
import json
import os
import sys

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
VIDEO_MAP = os.path.join(REPO, "src", "lib", "video-map.json")
BASELINE = os.path.join(REPO, "video", "rows-off-host.tsv")
HOST = "https://archive.org/download/"


def approved(src):
    if not src.startswith(HOST):
        return False
    item = src[len(HOST):].split("/", 1)[0]
    return item == "arabic-cs-library-videos" or item.startswith("arabic-cs-library-videos-")


def read_baseline():
    rows = {}
    if not os.path.exists(BASELINE):
        return rows
    for line in open(BASELINE, encoding="utf-8"):
        line = line.rstrip("\n")
        if not line or line.startswith("#"):
            continue
        parts = line.split("\t")
        rows[parts[0]] = parts[1] if len(parts) > 1 else ""
    return rows


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--strict", action="store_true", help="ignore the recorded list")
    ap.add_argument("--write-baseline", action="store_true",
                    help="rewrite video/rows-off-host.tsv from the tree as it stands")
    args = ap.parse_args(argv)

    rows = json.load(open(VIDEO_MAP, encoding="utf-8"))["videos"]
    off = {page: (row.get("src") or "") for page, row in rows.items()
           if not approved((row.get("src") or "").strip())}

    if args.write_baseline:
        known = read_baseline()
        with open(BASELINE, "w", encoding="utf-8") as fh:
            fh.write("# rows whose video is not served from the archive, with the reason each is still out.\n")
            fh.write("# A row here is a row waiting on a decision or an upload; the list can only go down.\n")
            fh.write("# page\treason\n")
            for page in sorted(off):
                fh.write("%s\t%s\n" % (page, known.get(page, "off-host, no reason recorded")))
        print("wrote %d row(s) to %s" % (len(off), os.path.relpath(BASELINE, REPO)))
        return 0

    known = {} if args.strict else read_baseline()
    new = {p: s for p, s in off.items() if p not in known}
    gone = [p for p in known if p not in off]

    for page, src in sorted(new.items()):
        print("%s\n  - src is not the archive: %s" % (page, src))
    print()
    print("check_src_host: %d row(s), %d off the archive, %d recorded, %d new."
          % (len(rows), len(off), len(off) - len(new), len(new)))
    if gone:
        print("recorded rows that are back on the archive (remove them from the list): %d" % len(gone))
        for page in sorted(gone):
            print("    %s" % page)
    return 1 if new else 0


if __name__ == "__main__":
    sys.exit(main())
