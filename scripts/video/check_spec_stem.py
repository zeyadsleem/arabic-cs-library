#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A spec's stem should agree with the page key it was written for.

mit-6100l has 23 specs named `lecture-NN.json` and 3 named `lecture-NN--index.json`
for the same page shape. Nothing breaks today, because the film and its assets are
named from the page key rather than from the stem - and that is exactly why it went
unnoticed: the films are fine and the naming is not. It is the second name derived from
the wrong half of a key in one day.

There is no single convention to enforce: 1,869 specs are named chapter--slug, 435
chapter, 75 slug, and 267 none of those, because a book may abbreviate its own pages
(mathematics-for-cs names ch01-what-is-a-proof--sec-propositions "1-1-propositions").
What can be enforced is that a book agrees with itself: the form the majority of its
specs use is the book's form, and a spec that does not use it is a finding.

The existing findings are the baseline, so the next one fails instead of joining them
silently. A spec is renamed deliberately with its provenance carried across, or it is
recorded with the reason it differs.

    python3 scripts/video/check_spec_stem.py             # report
    python3 scripts/video/check_spec_stem.py --gate      # exit 1 on a new or a stale finding
    python3 scripts/video/check_spec_stem.py --update-baseline
"""
from __future__ import annotations

import argparse
import collections
import glob
import json
import os
import sys

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
BASELINE = os.path.join(REPO, "video/spec-stem-baseline.tsv")
SPECS = os.path.join(REPO, "video/specs")


def page_key(page):
    p = page or ""
    if p.startswith("content/"):
        p = p[8:]
    if p.endswith(".md"):
        p = p[:-3]
    return p.replace("--", "/")


def forms(stem, page):
    parts = page_key(page).strip("/").split("/")
    chapter = parts[1] if len(parts) >= 3 else (parts[1] if len(parts) == 2 else "")
    slug = parts[2] if len(parts) >= 3 else (parts[0] if parts else "")
    out = set()
    if chapter and stem == chapter:
        out.add("chapter")
    if slug and stem == slug:
        out.add("slug")
    if chapter and slug and stem == "%s--%s" % (chapter, slug):
        out.add("chapter--slug")
    if slug and stem == "%s--index" % slug:
        out.add("slug--index")
    return out


def read():
    rows = []
    for path in sorted(glob.glob(os.path.join(SPECS, "*", "*.json"))):
        book = os.path.basename(os.path.dirname(path))
        stem = os.path.basename(path)[:-5]
        spec = json.load(open(path, encoding="utf-8"))
        page = (spec.get("provenance") or {}).get("page") or ""
        rows.append((book, stem, page, forms(stem, page)))
    return rows


def run(gate=False, update=False):
    rows = read()
    by_book = collections.defaultdict(list)
    for row in rows:
        by_book[row[0]].append(row)
    findings = []
    for book, specs in sorted(by_book.items()):
        votes = collections.Counter()
        for _b, _s, _p, fs in specs:
            for f in fs:
                votes[f] += 1
        if not votes:
            continue
        form, _n = votes.most_common(1)[0]
        for _b, stem, page, fs in specs:
            if form not in fs:
                findings.append((book, stem, page, form, "/".join(sorted(fs)) or "none"))
    print("specs read: %d in %d books" % (len(rows), len(by_book)))
    per_book = collections.Counter(f[0] for f in findings)
    print("specs whose stem does not use their book's form: %d, in %d books"
          % (len(findings), len(per_book)))
    for book, n in per_book.most_common(10):
        print("  %-32s %4d" % (book, n))
    for f in findings[:20]:
        print("  %-24s %-34s book form %-12s this spec %s" % (f[0], f[1], f[3], f[4]))
    if update:
        with open(BASELINE, "w", encoding="utf-8") as fh:
            fh.write("book\tstem\tpage\n")
            for f in findings:
                fh.write("%s\t%s\t%s\n" % (f[0], f[1], f[2]))
        print("baseline written: %s" % os.path.relpath(BASELINE, REPO))
        return 0
    if not gate:
        return 0
    known = set()
    if os.path.exists(BASELINE):
        for line in open(BASELINE, encoding="utf-8").read().splitlines()[1:]:
            if line.strip():
                book, stem, _page = line.split("\t")
                known.add((book, stem))
    now = {(f[0], f[1]) for f in findings}
    new = sorted(now - known)
    stale = sorted(known - now)
    for book, stem in new:
        print("  NEW    %s/%s" % (book, stem))
    for book, stem in stale:
        print("  STALE  %s/%s (fixed: remove it from the baseline in the same commit)"
              % (book, stem))
    print("gate: %d finding(s), %d new, %d stale" % (len(now), len(new), len(stale)))
    return 1 if (new or stale) else 0


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--gate", action="store_true")
    ap.add_argument("--update-baseline", action="store_true")
    args = ap.parse_args()
    sys.exit(run(gate=args.gate, update=args.update_baseline))
