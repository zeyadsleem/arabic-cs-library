#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""No spec may carry a bidi isolate character.

U+2066 (LEFT-TO-RIGHT ISOLATE) and U+2069 (POP DIRECTIONAL ISOLATE) are render-time
decorations: the card wraps a Latin token in them so the Arabic around it lays out
correctly. They belong in the frame, not in the source. A build that wrote a poster
moment dumped its in-memory spec back over the file, and that spec had already been
through the licence line, so the decoration was persisted and the attribution text was
rewritten with it. The build is fixed; this is the check that keeps the source clean.

The scan counts code points in Python over the file's own text. It does not shell out to
grep, because a grep whose pattern cannot be expressed - GNU grep refuses \\x{2066}, which
is above \\x{FF} - exits non-zero and returns nothing, and an empty result from a broken
tool reads exactly like a clean tree. That is how the first scan of this, on 20 December,
reported 0 files while 53 of them carried isolates. So: a file that cannot be read is a
failure, and a baseline row whose file no longer carries an isolate is a stale row and a
failure, because a baseline that is never pruned stops meaning anything.

    python3 scripts/video/check_no_bidi_isolates.py
    python3 scripts/video/check_no_bidi_isolates.py --update-baseline   # only to empty it
"""

from __future__ import annotations

import argparse
import glob
import os
import sys

ISOLATES = {"\u2066": "U+2066", "\u2069": "U+2069"}
BASELINE = os.path.join("video", "bidi-isolate-baseline.tsv")
SPECS = os.path.join("video", "specs")


def scan(root: str = "."):
    """Every spec under video/specs that carries an isolate, and every file that failed."""
    found, errors = {}, []
    pattern = os.path.join(root, SPECS, "**", "*.json")
    paths = sorted(glob.glob(pattern, recursive=True))
    if not paths:
        errors.append("no spec files found under %s - the scan cannot have judged anything" % SPECS)
        return found, errors
    for path in paths:
        try:
            with open(path, encoding="utf-8") as f:
                text = f.read()
        except (OSError, UnicodeDecodeError) as exc:
            errors.append("%s: %s" % (path, exc))
            continue
        count = sum(text.count(ch) for ch in ISOLATES)
        if count:
            found[os.path.normpath(path)] = count
    return found, errors


def load_baseline(path=BASELINE):
    rows, bad = {}, []
    if not os.path.exists(path):
        return rows, bad
    with open(path, encoding="utf-8") as f:
        for n, line in enumerate(f, 1):
            line = line.rstrip("\n")
            if not line.strip() or line.startswith("#"):
                continue
            parts = line.split("\t")
            if len(parts) < 2 or not parts[1].isdigit():
                bad.append("line %d: not 'path<TAB>count'" % n)
                continue
            rows[parts[0]] = int(parts[1])
    return rows, bad


def write_baseline(found, path=BASELINE):
    with open(path, "w", encoding="utf-8") as f:
        f.write("# Specs that still carry a bidi isolate, and how many. A queue, not a pass.\n")
        f.write("# A file here is a defect awaiting a strip; a file NOT here fails the run.\n")
        f.write("# This list is meant to empty: when the cleanup lands, regenerate it and it\n")
        f.write("# should hold nothing but this header.\n")
        for p in sorted(found):
            f.write("%s\t%d\n" % (p, found[p]))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--update-baseline", action="store_true",
                    help="rewrite the baseline from the tree (only to empty it after a cleanup)")
    ap.add_argument("--root", default=".")
    args = ap.parse_args()

    found, errors = scan(args.root)
    if args.update_baseline:
        if errors:
            for e in errors:
                print("error: %s" % e, file=sys.stderr)
            print("bidi isolates: refusing to write a baseline from a failed scan", file=sys.stderr)
            return 1
        write_baseline(found)
        print("bidi isolates: baseline written with %d file(s)" % len(found))
        return 0

    known, bad = load_baseline()
    if bad:
        for b in bad:
            print("error: %s: %s" % (BASELINE, b), file=sys.stderr)
        print("bidi isolates: baseline cannot be read, so this run judged nothing", file=sys.stderr)
        return 1
    if errors:
        for e in errors:
            print("error: %s" % e, file=sys.stderr)
        print("bidi isolates: the scan failed, so this run judged nothing", file=sys.stderr)
        return 1

    new = {p: c for p, c in found.items() if p not in known}
    stale = [p for p in known if p not in found]

    for p in sorted(new):
        print("NEW   %s carries %d isolate(s)" % (p, new[p]))
    for p in sorted(stale):
        print("STALE %s no longer carries one - drop its row" % p)

    print("bidi isolates: %d file(s) carry them, %d known in %s, %d new, %d stale row(s)"
          % (len(found), len(known) - len(stale), BASELINE, len(new), len(stale)))
    if new:
        print("A spec that carries an isolate is a render-time decoration persisted into the "
              "source. Strip it, or fix the build step that wrote it.", file=sys.stderr)
        return 1
    if stale:
        print("A baseline row whose file is clean is a defect that was fixed and never recorded. "
              "Regenerate the baseline in a commit that says so.", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
