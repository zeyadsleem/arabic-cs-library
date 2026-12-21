#!/usr/bin/env python3
"""Every index film's running head names the lecture and its English title.

A lecture-index spec's `head_right` is `Lecture N · <English title>`. A head
that carries only `Lecture N` still fits the bar, still renders, and passes
every width-based check, because a missing half looks exactly like a shorter
title. Two books have shipped heads like that - mit-6100l lecture-24 and eight
discrete-math chapter covers, the latter carrying the Arabic half only - and no
gate saw either, because the head gate asks whether the bar fits, not what the
head is supposed to say.

This check asks what it is supposed to say. It reports; it never repairs.
"""
import glob
import json
import os
import re
import sys

SPECS = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))), "video", "specs")
INDEX_HEAD = re.compile(r"^Lecture\s+(\d+)\s*·\s*(\S.*)$")
LATIN = re.compile(r"[A-Za-z]")


INDEX_STEM = re.compile(r"^lecture-\d+(--index)?$")


def is_index_stem(stem):
    """An index film: `lecture-24`, or `lecture-24--index`.

    Scoped by filename, not by what the head says. mit-6100l's exercises films
    also open with `Lecture N` - `Lecture 12 of 26 (المحاضرة 12 من 26)` - and that
    is a different, correct form. A check keyed on the head's own wording would
    report twenty-two good films as broken.
    """
    return INDEX_STEM.match(stem) is not None


def check_one(path):
    """(fault, detail) for one spec, or (None, head_right) when it is well formed."""
    with open(path, encoding="utf-8") as fh:
        spec = json.load(fh)
    head = (spec.get("head_right") or "").strip()
    if not head:
        return "no head_right", ""
    m = INDEX_HEAD.match(head)
    if not m:
        if "·" not in head:
            return "no separator and no English title", head
        return "does not read `Lecture N · <English title>`", head
    tail = m.group(2).strip()
    if not LATIN.search(tail):
        return "the half after the separator carries no English title", head
    return None, head


def main(argv):
    specs_dir = SPECS
    book = None
    i = 1
    while i < len(argv):
        if argv[i] == "--specs":
            specs_dir = argv[i + 1]
            i += 2
        elif argv[i] == "--book":
            book = argv[i + 1]
            i += 2
        else:
            i += 1
    pattern = os.path.join(specs_dir, book, "*.json") if book else os.path.join(specs_dir, "*", "*.json")
    rows, read, skipped = [], 0, 0
    for path in sorted(glob.glob(pattern)):
        stem = os.path.basename(path)[:-5]
        if not is_index_stem(stem):
            skipped += 1
            continue
        read += 1
        fault, detail = check_one(path)
        if fault:
            rows.append((stem, fault, detail))
    for stem, fault, detail in rows:
        print("%s\t%s\t%s" % (stem, fault, detail))
    print("")
    for stem, fault, detail in rows:
        print("  FAIL %-16s %s: %r" % (stem, fault, detail))
    print("%d index spec(s) read; %d fault(s); %d spec(s) are not index films"
          % (read, len(rows), skipped))
    return 1 if rows else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
