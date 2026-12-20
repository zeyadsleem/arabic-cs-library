#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""An exception that is no longer needed is a defect, not a record.

video/licence-exceptions.tsv lets a card that does not print its book's credit line pass:
check_licence_per_video and check-licence-cards both read it. Neither can tell a row that is
still doing work from a row that is not, so a card that gets re-cut and starts printing its
credit leaves its exception behind, and the table slowly becomes a list of things that used to
be true. That is how the patterns-dev row went stale.

This check reads the gate, not a copy of its rules: it runs check_licence_per_video.py, collects
the cards that gate excepted, and asks of every row in the table whether its card was among
them. A row whose card the gate no longer excepts is stale - either the card was re-cut and now
passes, or the card is gone - and the row must come out.

    python3 scripts/video/check_licence_exceptions.py
"""
from __future__ import annotations

import glob
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(HERE))
TABLE = os.path.join(REPO, 'video', 'licence-exceptions.tsv')
GATE = os.path.join(HERE, 'check_licence_per_video.py')


def rows():
    out = []
    for line in open(TABLE, encoding='utf-8'):
        if not line.strip():
            continue
        parts = line.rstrip('\n').split('\t')
        if parts[0] == 'book':
            continue
        parts += [''] * (4 - len(parts))
        out.append(dict(book=parts[0], card_id=parts[1], assertion=parts[2], reason=parts[3]))
    return out


def card_sites():
    """{card id: the page the film sits on}, which is the key the gate prints."""
    sites = {}
    for p in glob.glob(os.path.join(REPO, 'video', 'specs', '*', '*.json')):
        try:
            d = json.load(open(p, encoding='utf-8'))
        except (OSError, ValueError):
            continue
        prov = ((d.get('provenance') or {}).get('page') or '').strip()
        route = None
        if prov.startswith('content/') and prov.endswith('.md'):
            rest = prov[len('content/'):-len('.md')]
            book, _, tail = rest.partition('/')
            if '--' in tail:
                chapter, slug = tail.split('--', 1)
                route = '/book/%s/%s/%s/' % (book, chapter, slug)
        if not route:
            continue
        for scene in d.get('scenes') or []:
            cid = scene.get('id')
            if cid:
                sites[cid] = route
    return sites


def excepted_sites():
    res = subprocess.run([sys.executable, GATE], capture_output=True, text=True, cwd=REPO)
    out = set()
    for line in res.stdout.split('\n'):
        m = re.match(r'\s*EXCEPTED (\S+) -', line)
        if m:
            out.add(m.group(1).rstrip('/') + '/')
    return out


def main():
    table = rows()
    sites = card_sites()
    live = excepted_sites()
    stale = []
    for r in table:
        site = sites.get(r['card_id'])
        if site is None:
            stale.append((r, 'no spec carries a card with that id any more'))
        elif site.rstrip('/') + '/' not in live:
            stale.append((r, 'the gate no longer excepts this card: it passes now, or it is gone'))
    print('licence exceptions: %d row(s), %d card(s) the gate excepted this run'
          % (len(table), len(live)))
    if stale:
        print('%d stale row(s):' % len(stale))
        for r, why in stale:
            print('  %s/%s - %s' % (r['book'], r['card_id'], why))
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
