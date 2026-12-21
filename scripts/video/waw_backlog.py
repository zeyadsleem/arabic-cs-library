# -*- coding: utf-8 -*-
"""Every narration clip whose first word opens on a clitic waw, by book.

qc.opens_on_clitic_waw is the rule the build refuses a film on: a clip is
watched alone, and a conjunction with nothing before it is heard as "أو" or as
noise, so the clip has to be recorded again without it. The rule already runs on
every spec, but the answer it gives is a red or a green for one film, and the
number behind it was never written down.

This file is that number. It is a re-voice backlog, not a spec backlog: on a spec
whose page already carries a film the defect is in the audio, which no spec edit
can reach (see bidi_baseline.py), so each line here is one clip to record again.

It counts OPENINGS only. A waw inside a sentence is ordinary Arabic and is not
here; a sentence that begins mid-clip on one is not here either, because the
build does not refuse it.

    python3 scripts/video/waw_backlog.py            # write the table and print the split
    python3 scripts/video/waw_backlog.py --check    # exit 1 when the table is stale
"""

from __future__ import annotations

import argparse
import collections
import glob
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(HERE))
SPECS = os.path.join(REPO, "video", "specs")
TABLE = os.path.join(REPO, "video", "waw-opening-backlog.tsv")

sys.path.insert(0, HERE)
import pagemap  # noqa: E402
import qc  # noqa: E402

HEADER = """\
# Narration clips whose first word opens on a clitic waw, one line per clip.
#
# The rule is qc.opens_on_clitic_waw, the one the build refuses a film on: a clip
# is watched alone, so a conjunction with nothing before it is heard as a wrong
# word. Each line is one clip to record again - the defect is in the audio, which
# no spec edit can reach, so a spec on a served page stays as it is and the film
# is re-voiced (see video/bidi-baseline.json).
#
# Openings only. A waw inside a sentence is ordinary Arabic and is not listed; a
# sentence that begins mid-clip on one is not listed either, because the build
# does not refuse it.
#
# Regenerate with: python3 scripts/video/waw_backlog.py
# columns: book, spec path, scene id, the narration as the clip says it
"""


def rows(specs=SPECS):
    out = []
    for path in sorted(glob.glob(os.path.join(specs, "**", "*.json"), recursive=True)):
        try:
            spec = json.load(open(path, encoding="utf-8"))
        except (OSError, ValueError):
            continue
        book = os.path.relpath(path, specs).split(os.sep)[0]
        rel = "video/specs/" + os.path.relpath(path, specs).replace(os.sep, "/")
        for scene in spec.get("scenes") or []:
            text = (scene.get("narration") or "").strip()
            if qc.opens_on_clitic_waw(text):
                out.append((book, rel, scene.get("id") or "?", " ".join(text.split())))
    return out


def render(lines):
    per_book = collections.Counter(book for book, _p, _s, _t in lines)
    summary = ["# %d clip(s) in %d book(s); openings only, by book (most first):"
               % (len(lines), len(per_book))]
    for book, n in sorted(per_book.items(), key=lambda kv: (-kv[1], kv[0])):
        summary.append("#   %-28s %4d" % (book, n))
    body = ["%s\t%s\t%s\t%s" % row for row in
            sorted(lines, key=lambda r: (r[0], r[1], r[2]))]
    return HEADER + "\n".join(summary) + "\n" + "\n".join(body) + "\n", per_book


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--check", action="store_true",
                    help="fail when the table on disk differs from the tree")
    args = ap.parse_args(argv)
    text, per_book = render(rows())
    if args.check:
        try:
            current = open(TABLE, encoding="utf-8").read()
        except OSError:
            print("waw backlog: no table at %s" % TABLE)
            return 1
        if current != text:
            print("waw backlog: %s is stale - run python3 scripts/video/waw_backlog.py"
                  % os.path.relpath(TABLE, REPO))
            return 1
        print("waw backlog: %s matches the tree" % os.path.relpath(TABLE, REPO))
        return 0
    open(TABLE, "w", encoding="utf-8").write(text)
    print("waw backlog: %d clip(s) in %d book(s), written to %s"
          % (sum(per_book.values()), len(per_book), os.path.relpath(TABLE, REPO)))
    for book, n in sorted(per_book.items(), key=lambda kv: (-kv[1], kv[0])):
        print("  %-30s %4d" % (book, n))
    return 0


if __name__ == "__main__":
    sys.exit(main())
