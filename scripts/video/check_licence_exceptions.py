#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""An exception that is no longer needed is a defect, not a record.

video/licence-exceptions.tsv lets a card that does not print its book's credit line pass.
This check used to decide staleness by running a *different* gate (check_licence_per_video)
and asking whether that gate still excepted the card. Two gates read the table and only one
judged it, so a card could pass the per-video gate - making its row "stale" and deleting it -
while the licence-card gate still failed it. That is how the crafting-interpreters and
game-programming-patterns rows came out on 20 Dec 2026 and left two failing cards with no
row to record them.

There is one authority now: scripts/check-licence-cards.py, which renders every closing note
through qc.card_note and asks credit, attribution, marker and uri separately. This check runs
that gate, reads the table it writes (scripts/licence-cards.tsv), and does arithmetic:

  a row holds     when the gate reports no STALE-EXCEPTION for that card and assertion
  a row is stale  when the gate reports STALE-EXCEPTION for it - the card passes now
  a row is stale  when its card is gone from the tree

A row that holds is printed with the assertion it records, so the reason column says which
of the four a card fails rather than only that it was excepted.

    python3 scripts/video/check_licence_exceptions.py
"""
from __future__ import annotations

import csv
import glob
import json
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(HERE))
TABLE = os.path.join(REPO, 'video', 'licence-exceptions.tsv')
GATE = os.path.join(REPO, 'scripts', 'check-licence-cards.py')
GATE_OUT = os.path.join(REPO, 'scripts', 'licence-cards.tsv')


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
    out = {}
    for p in glob.glob(os.path.join(REPO, 'video', 'specs', '**', '*.json'), recursive=True):
        try:
            d = json.load(open(p, encoding='utf-8'))
        except Exception:
            continue
        for scene in d.get('scenes') or []:
            if scene.get('template') == 'closing' and scene.get('id'):
                out[scene['id']] = d.get('id') or p
    return out


def gate_findings():
    """Run the licence-card gate and return {(book, card_id, state, detail)} it wrote."""
    res = subprocess.run([sys.executable, GATE], capture_output=True, text=True, cwd=REPO)
    if not os.path.exists(GATE_OUT):
        raise SystemExit('the licence-card gate wrote no %s' % GATE_OUT)
    out = []
    for row in csv.DictReader(open(GATE_OUT, encoding='utf-8'), delimiter='\t'):
        out.append((row.get('book', ''), row.get('card_id', ''),
                    row.get('state', ''), row.get('detail', '')))
    return out, res.returncode


def main():
    table = rows()
    findings, _gate_status = gate_findings()
    stale_exception = {(b, c) for b, c, state, _ in findings if state == 'STALE-EXCEPTION'}
    sites = card_sites()

    stale = []
    holding = []
    for r in table:
        key = (r['book'], r['card_id'])
        if key in stale_exception:
            stale.append((r, 'the gate no longer excepts this card: it passes now'))
        elif r['card_id'] not in sites:
            stale.append((r, 'the card is gone from the tree'))
        else:
            holding.append(r)

    for r in holding:
        print('holds   %-12s %-46s %s' % (r['book'], r['card_id'], r['assertion'] or '(any)'))
    for r, why in stale:
        print('STALE   %-12s %-46s %s - %s' % (r['book'], r['card_id'], r['assertion'] or '(any)', why))
    print('licence exceptions: %d row(s), %d holding, %d stale' % (len(table), len(holding), len(stale)))
    if stale:
        print('A row whose card passes now must come out: the table records what is excepted, '
              'not what used to be.')
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
