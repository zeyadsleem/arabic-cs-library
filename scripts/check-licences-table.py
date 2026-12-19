#!/usr/bin/env python3
"""Gate over video/licences.tsv: the table against the tree it describes.

Every row in video/licences.tsv makes claims about the tree - how many specs a
book has, how many closing cards those specs carry, and whether the cards print
the licence marker the row says is required. This checks those claims and exits
non-zero when a row says something the tree does not support.

What it cannot check: whether the licence itself is right. That is the survey's
job, and each row's evidence_url is where it was recorded.

Usage: python3 scripts/check-licences-table.py [--repo DIR] [--table PATH]
Exit 0 when every row matches the tree, 1 when one does not.
"""
import argparse
import csv
import glob
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(HERE)
TABLE = 'video/licences.tsv'

# A licence marker as the house writes it: a parenthesised licence name.
MARKER = re.compile(r'\((CC[^)]{0,60}|MIT|BSD[^)]{0,30}|CC0[^)]{0,30}|Apache[^)]{0,20})\)')


def cards_for(repo):
    """Every closing card in the tree, grouped by the book its spec names."""
    cards = {}
    pattern = os.path.join(repo, 'video', 'specs', '**', '*.json')
    for path in sorted(glob.glob(pattern, recursive=True)):
        with open(path, encoding='utf-8') as fh:
            spec = json.load(fh)
        book = spec.get('book')
        for scene in spec.get('scenes', []):
            if scene.get('template') == 'closing':
                cards.setdefault(book, []).append(scene.get('note') or '')
    return cards


def specs_for(repo):
    counts = {}
    pattern = os.path.join(repo, 'video', 'specs', '**', '*.json')
    for path in sorted(glob.glob(pattern, recursive=True)):
        with open(path, encoding='utf-8') as fh:
            spec = json.load(fh)
        counts[spec.get('book')] = counts.get(spec.get('book'), 0) + 1
    return counts


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--repo', default=REPO)
    ap.add_argument('--table', default=None)
    args = ap.parse_args()
    repo = os.path.abspath(args.repo)
    table = args.table or os.path.join(repo, TABLE)

    specs = specs_for(repo)
    cards = cards_for(repo)
    problems = []

    with open(table, encoding='utf-8') as fh:
        rows = list(csv.DictReader(fh, delimiter='\t'))

    for row in rows:
        book = row['book_slug']
        want_specs = int(row['specs'] or 0)
        want_cards = int(row['closing_cards'] or 0)
        status = (row['status'] or '').strip()
        required = (row['marker_required'] or '').strip()

        got_specs = specs.get(book, 0)
        notes = cards.get(book, [])
        got_cards = len(notes)
        marked = sum(1 for n in notes if MARKER.search(n))

        if got_specs != want_specs:
            problems.append(f'{book}: row says {want_specs} specs, tree has {got_specs}')
        if got_cards != want_cards:
            problems.append(f'{book}: row says {want_cards} closing cards, tree has {got_cards}')

        if status == 'agrees':
            if required and marked != got_cards:
                problems.append(
                    f'{book}: status agrees, but {got_cards - marked} of {got_cards} cards print no marker')
            if not required and marked:
                problems.append(f'{book}: status agrees, but the row requires no marker and {marked} cards print one')
        elif status.startswith('agrees'):
            # "agrees, N gap: ..." names a gap, so at least one card must lack the marker
            if required and marked >= got_cards:
                problems.append(
                    f'{book}: status names a gap, but all {got_cards} cards print the marker')
        elif status == 'source states nothing':
            if marked:
                problems.append(f'{book}: source states no licence, but {marked} cards print a marker')
        elif status == 'no closing card':
            if got_cards:
                problems.append(f'{book}: status says no closing card, tree has {got_cards}')

    known = {r['book_slug'] for r in rows}
    for book, notes in sorted(cards.items()):
        if book not in known:
            problems.append(f'{book}: {len(notes)} closing cards and no row in {TABLE}')

    # The translation sentence is a column a book may leave empty, and empty means
    # "append nothing" - the behaviour every card had before the column existed.
    # Counting the empties is the difference between a gap that is visible and one
    # that is invisible: half a credit shipped on 27 published films because nothing
    # anywhere printed the number of cards that were missing it.
    missing = [r['book_slug'] for r in rows if not (r.get('translation_line') or '').strip()]
    if missing:
        print(f'translation line: {len(missing)} of {len(rows)} books have none, so their '
              f'cards say nothing about being an Arabic translation: ' + ', '.join(missing))
    else:
        print(f'translation line: every one of {len(rows)} books carries one')
    if problems:
        print(f'{len(problems)} row(s) disagree with the tree:')
        for p in problems:
            print('  ' + p)
        return 1
    print(f'{len(rows)} rows agree with the tree '
          f'({sum(len(v) for v in cards.values())} closing cards across {len(cards)} books)')
    return 0


if __name__ == '__main__':
    sys.exit(main())
