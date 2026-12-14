#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Do the closing cards carry the attribution their source requires?

This replaces the exact-string drift comparison that came before it. That one could
only be green when a card and a table happened to agree on wording, which is not what
a licence line is required to do: main's rule of 14 Dec is that a card saying the same
things in different words passes, and a card missing the licence URI fails however
exactly it matches.

So the question is structural, and the per-book rule lives in video/licences.tsv:

  required_credit   the credit line that book's cards must print, whitespace-normalised.
                    Empty is a HOLE in the table and is reported as one, never as a pass.
  the licence URI   the manifest's licenseUrl with the scheme dropped, because the card
                    travels with the clip and a reader forwarding a video cannot follow a
                    page: creativecommons.org/licenses/by-sa/4.0, opensource.org/licenses/MIT.
                    The check accepts the URI anywhere in the card's credit line. It is
                    required only where the source states a licence: a book whose source
                    states none has nothing to link, and its card says so instead.
  translation       for the six NoDerivatives books only, an explicit statement that this
                    is a translation, because ND makes the Arabic text a derivative.

A book whose source states no licence is not exempt from attribution: its credit line must
still name the source, and where a licence name would go it says the source states none.

Exit 1 when any card fails or any book is a hole, so this can be a gate.
Usage: python3 check-licence-cards.py [--repo DIR] [--out PATH]
"""
import csv
import json
import glob
import os
import re
import subprocess
import sys

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HERE = os.path.dirname(os.path.abspath(__file__))
TABLE = os.path.join(REPO, 'video', 'licences.tsv')
OUT = os.path.join(HERE, 'licence-cards.tsv')
MANIFEST = os.path.join(REPO, 'src', 'lib', 'generated', 'manifest.json')

ND = {'crafting-interpreters', 'hpbn', 'game-programming-patterns', 'introtcs',
      'network-security', 'ocaml-cs3110'}
TRANSLATION = ('ترجمة عربية', 'الترجمة العربية', 'مترجمة إلى العربية')

for flag in ('--repo', '--out'):
    if flag in sys.argv:
        value = sys.argv[sys.argv.index(flag) + 1]
        if flag == '--repo':
            REPO = value
            TABLE = os.path.join(REPO, 'video', 'licences.tsv')
            MANIFEST = os.path.join(REPO, 'src', 'lib', 'generated', 'manifest.json')
        else:
            OUT = value


def norm(text):
    return ' '.join((text or '').split())


def short_uri(url):
    return re.sub(r'^https?://', '', (url or '').strip()).rstrip('/')


def head():
    try:
        return subprocess.run(['git', 'rev-parse', '--short', 'HEAD'], cwd=REPO,
                              capture_output=True, text=True).stdout.strip()
    except OSError:
        return '?'


def main():
    manifest = json.load(open(MANIFEST, encoding='utf-8'))
    uris = {b['id']: short_uri(b.get('licenseUrl')) for b in manifest.get('books') or []}

    rules = {}
    for row in csv.DictReader(open(TABLE, encoding='utf-8'), delimiter='\t'):
        rules[row['book_slug']] = row

    cards = []
    for path in sorted(glob.glob(os.path.join(REPO, 'video/specs/**/*.json'), recursive=True)):
        spec = json.load(open(path, encoding='utf-8'))
        book = spec.get('book')
        for scene in spec.get('scenes') or []:
            if scene.get('template') != 'closing':
                continue
            cards.append((book, scene.get('id') or '?', norm(scene.get('note')), path))

    problems = []
    holes = []
    by_book = {}
    for book, scene_id, note, path in cards:
        rule = rules.get(book)
        state = by_book.setdefault(book, {'cards': 0, 'no_credit': 0, 'no_uri': 0, 'no_translation': 0})
        state['cards'] += 1
        if not rule:
            problems.append([book, scene_id, 'NO-RULE', 'the book has no row in video/licences.tsv'])
            continue
        required = norm(rule.get('required_credit'))
        if not required:
            state['no_credit'] += 1
            holes.append((book, scene_id))
            continue
        if required not in note:
            state['no_credit'] += 1
            problems.append([book, scene_id, 'NO-CREDIT',
                             'credit line does not carry the required credit %r' % required])
        # A book whose source states no licence has no licence to link: main's
        # ruling of 14 Dec is that its card says the true thing instead, and the
        # source URL stays on the page where it already prints. So the URI is
        # required only where a licence is stated.
        licensed = (rule.get('source_states_no_licence') or '').strip().lower() != 'yes'
        uri = uris.get(book) or ''
        if licensed:
            if not uri:
                problems.append([book, scene_id, 'NO-URI-IN-MANIFEST',
                                 'the manifest carries no licenseUrl for this book'])
            elif uri not in note:
                state['no_uri'] += 1
                problems.append([book, scene_id, 'NO-URI',
                                 'credit line does not carry the licence URI %r' % uri])
        if book in ND and not any(word in note for word in TRANSLATION):
            state['no_translation'] += 1
            problems.append([book, scene_id, 'NO-TRANSLATION',
                             'an ND book whose card does not say it is a translation'])

    with open(OUT, 'w', encoding='utf-8', newline='') as fh:
        w = csv.writer(fh, delimiter='\t', quoting=csv.QUOTE_MINIMAL, lineterminator='\n')
        w.writerow(['book', 'card_id', 'state', 'detail'])
        for row in problems:
            w.writerow(row)

    hole_books = sorted({b for b, _ in holes})
    print('head %s | %d closing card(s) over %d book(s)' % (head(), len(cards), len(by_book)))
    print('books with no required_credit (a hole in the table, not a pass): %d %s'
          % (len(hole_books), ', '.join(hole_books) if hole_books else ''))
    failing = sorted(by_book.items(), key=lambda kv: -(kv[1]['no_credit'] + kv[1]['no_uri'] + kv[1]['no_translation']))
    print('books whose cards need work, by count:')
    for book, s in failing:
        bad = s['no_credit'] + s['no_uri'] + s['no_translation']
        if not bad:
            continue
        print('  %-28s cards %3d  no-credit %3d  no-uri %3d  no-translation %d'
              % (book, s['cards'], s['no_credit'], s['no_uri'], s['no_translation']))
    clean = [b for b, s in by_book.items()
             if not (s['no_credit'] + s['no_uri'] + s['no_translation'])]
    print('books whose cards are complete: %d %s' % (len(clean), ', '.join(sorted(clean))))
    failing_cards = {(row[0], row[1]) for row in problems}
    print('cards failing: %d of %d (%d requirement(s) unmet) | see %s'
          % (len(failing_cards), len(cards), len(problems), OUT))
    return 1 if (problems or holes) else 0


if __name__ == '__main__':
    sys.exit(main())
