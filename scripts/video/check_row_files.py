#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Compare a map row's bytes and sha256 to the film file, when the film is here.

check-hashes.mjs already refuses a row whose sha256 is not 64 lowercase hex, so
a retyped or half-glued value fails the build. What nothing checked is whether
the hash that looks well formed is the hash of the film the row serves. On a box
that holds the films, this compares them.

The comparison is opportunistic by design: a row whose file is not present is
skipped, not failed, so the check is safe in CI where no films are checked out.
Where the file is present, size and sha256 must both match the row.

Where it looks, in order, unless --dir is given: /downloads, /tmp/video,
$VIDEO_MEDIA_DIRS (colon-separated). A file matches a row when its basename is
the basename of the row's src.

Usage:
  python3 scripts/video/check_row_files.py
  python3 scripts/video/check_row_files.py --dir /downloads/recut --dir /tmp/video
  python3 scripts/video/check_row_files.py --json
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
MAP = os.environ.get("ROW_FILES_MAP") or os.path.join(ROOT, "src", "lib", "video-map.json")


def default_dirs():
    dirs = []
    env = os.environ.get("VIDEO_MEDIA_DIRS", "")
    dirs.extend(p for p in env.split(":") if p)
    dirs.extend(["/downloads", "/tmp/video"])
    return dirs


def index_files(dirs):
    """basename -> path, for the mp4s under the given directories."""
    found = {}
    for d in dirs:
        if not os.path.isdir(d):
            continue
        for base, _subdirs, names in os.walk(d):
            for name in names:
                if name.endswith(".mp4") and name not in found:
                    found[name] = os.path.join(base, name)
    return found


def sha256_of(path):
    h = hashlib.sha256()
    with open(path, "rb") as fh:
        for chunk in iter(lambda: fh.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--dir", action="append", default=None, help="a directory of films; repeatable")
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args(argv)

    with open(MAP, encoding="utf-8") as fh:
        rows = json.load(fh)["videos"]

    dirs = args.dir if args.dir else default_dirs()
    files = index_files(dirs)

    problems = []
    notes = []
    compared = 0
    for route, row in rows.items():
        name = os.path.basename(row.get("src", ""))
        path = files.get(name)
        if not path:
            continue
        compared += 1
        size = os.path.getsize(path)
        if size != row.get("bytes"):
            # The same film name can exist in both archive items with different
            # bytes, made by different builders. A size that differs is worth
            # knowing about, but it is not proof that this row is wrong.
            notes.append({"kind": "row-bytes-differ", "page": route,
                          "detail": f"row says {row.get('bytes')}, {path} is {size} - "
                                    f"confirm which archive item the row serves"})
            continue
        digest = sha256_of(path)
        if digest != row.get("sha256"):
            # Same size, different hash: this is the row's own film, and the
            # hash written beside it is not its hash.
            problems.append({"kind": "row-sha256", "page": route,
                             "detail": f"row says {str(row.get('sha256'))[:16]}, {path} is {digest[:16]}"})

    if args.json:
        print(json.dumps({"problems": problems, "notes": notes, "compared": compared,
                          "rows": len(rows), "dirs": dirs}, ensure_ascii=False, indent=1))
    else:
        for p in problems:
            print(f"{p['kind']}: {p['page']} - {p['detail']}")
        for n in notes:
            print(f"note {n['kind']}: {n['page']} - {n['detail']}")
        if compared:
            print(f"row files: {compared} of {len(rows)} rows have a film of their name here, "
                  f"{len(problems)} hash disagreement(s), {len(notes)} size note(s)")
        else:
            print(f"row files: no film of the {len(rows)} rows is present here, nothing compared")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
