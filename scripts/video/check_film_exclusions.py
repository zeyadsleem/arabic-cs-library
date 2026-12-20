#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The exclusions file has to be a record, not a note.

video/film-exclusions.tsv says which pages will never carry a film. Two things read it: the
census, so a page nobody will film is not counted as a film still to be written, and the step
check, so a closing card that hands to an excluded page is a stale card rather than a missing
film. Both uses depend on the file being true, so this check asks three questions of it.

  A page-level row must name a page that exists and carries no spec. A row naming a page that
  has a spec is stale - the page was filmed after all - and a row naming a page that does not
  exist is a typo, which would silently exclude nothing.

  No page may appear twice, and no page may appear under two books.

  A count-only row is allowed but counted and printed, because a count an author named is real
  and losing it would be worse than carrying it. It cannot be used by the step check, so the
  number of count-only rows is the size of the work left in this file.

    python3 scripts/video/check_film_exclusions.py
"""
from __future__ import annotations

import collections
import glob
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(HERE))
PATH = os.path.join('video', 'film-exclusions.tsv')
SPECS = os.path.join('video', 'specs')


def rows_of(repo):
    path = os.path.join(repo, PATH)
    if not os.path.exists(path):
        return None
    out = []
    for line in open(path, encoding='utf-8'):
        if line.startswith('#') or not line.strip():
            continue
        parts = line.rstrip('\n').split('\t')
        if parts[0] == 'book':
            continue
        parts += [''] * (5 - len(parts))
        out.append(dict(book=parts[0], page=parts[1], klass=parts[2],
                        reason=parts[3], named_by=parts[4]))
    return out


def main():
    rows = rows_of(REPO)
    if rows is None:
        print('film exclusions: no %s in the tree' % PATH)
        return 1
    spec_pages = set()
    for p in glob.glob(os.path.join(REPO, SPECS, '*', '*.json')):
        try:
            d = json.load(open(p, encoding='utf-8'))
        except (OSError, ValueError):
            continue
        prov = ((d.get('provenance') or {}).get('page') or '').strip()
        if prov:
            spec_pages.add(prov)

    problems = []
    named = collections.Counter()
    counted = []
    for r in rows:
        if not r['page']:
            counted.append(r)
            continue
        named[r['page']] += 1
        if not os.path.exists(os.path.join(REPO, r['page'])):
            problems.append('%s: names a page that does not exist' % r['page'])
        elif r['page'] in spec_pages:
            problems.append('%s: the page has a spec, so the row is stale' % r['page'])
    for page, n in named.items():
        if n > 1:
            problems.append('%s: listed %d times' % (page, n))

    print('film exclusions: %d page-level row(s), %d count-only row(s)' % (len(named), len(counted)))
    if counted:
        total = 0
        for r in counted:
            m = re.match(r'(\d+) pages?', r['reason'])
            total += int(m.group(1)) if m else 0
        print('  count-only rows name %d page(s) between them and must become page rows '
              'before the step check can use them' % total)
    if problems:
        print('%d problem(s):' % len(problems))
        for p in problems:
            print('  ', p)
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
