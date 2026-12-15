#!/usr/bin/env python3
"""Gate over the closing cards' licence line, read as the card prints it.

The card is what a reader sees, so this gate renders every closing note through
`qc.card_note` - the function the pipeline itself uses - instead of reading the spec's
prose. That distinction is the whole point of the rewrite: `required_credit` holds the
string a card prints, so comparing it against a spec's raw note measures two different
things, which is how this gate came to report 358 failing cards while no card was
missing its credit.

Three things are asked of each closing card:

  credit  the book's `required_credit` appears in the printed line
  uri     a book whose licence is Creative Commons carries that licence's deed URI,
          because CC BY-SA 4.0 Section 3(a)(1)(C) requires "the text of, or the URI or
          hyperlink to, this Public License". A non-CC licence is not asked for it:
          MIT requires the copyright and permission notice and nothing more, so hono's
          cards that carry no link are correct. (main, 15 Dec 08:20)

A card that fails is a finding unless `video/licence-exceptions.tsv` records that card
and that assertion, with the reason. Exceptions are card-level on purpose: a book-level
exemption for mathematics-for-cs would exempt 83 cards to forgive 46. The file is also
self-retiring - an exception whose card no longer fails is itself a finding, so a stale
reason cannot outlive the thing it excused.
"""
import csv
import glob
import json
import os
import re
import subprocess
import sys

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HERE = os.path.dirname(os.path.abspath(__file__))
TABLE = os.path.join(REPO, 'video', 'licences.tsv')
EXCEPTIONS = os.path.join(REPO, 'video', 'licence-exceptions.tsv')
OUT = os.path.join(HERE, 'licence-cards.tsv')
MANIFEST = os.path.join(REPO, 'src', 'lib', 'generated', 'manifest.json')

for flag in ('--repo', '--out'):
    if flag in sys.argv:
        value = sys.argv[sys.argv.index(flag) + 1]
        if flag == '--repo':
            REPO = value
            TABLE = os.path.join(REPO, 'video', 'licences.tsv')
            EXCEPTIONS = os.path.join(REPO, 'video', 'licence-exceptions.tsv')
            MANIFEST = os.path.join(REPO, 'src', 'lib', 'generated', 'manifest.json')
        else:
            OUT = value

sys.path.insert(0, REPO)
from scripts.video import qc  # noqa: E402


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


def needs_deed_uri(rule):
    """Only a Creative Commons licence asks the card for its own URI.

    MIT, BSD and an unstated licence do not, and the reserved books must not print one.
    """
    return (rule.get('licence_id') or '').strip().upper().startswith('CC')


def main():
    licences = {}
    for row in csv.DictReader(open(TABLE, encoding='utf-8'), delimiter='\t'):
        licences[row['book_slug']] = row
    manifest = json.load(open(MANIFEST, encoding='utf-8'))
    uris = {b['id']: short_uri(b.get('licenseUrl')) for b in manifest.get('books') or []}

    exceptions = {}
    if os.path.exists(EXCEPTIONS):
        for row in csv.DictReader(open(EXCEPTIONS, encoding='utf-8'), delimiter='\t'):
            exceptions[(row['book'], row['card_id'], row['assertion'])] = row

    cards = []
    for path in sorted(glob.glob(os.path.join(REPO, 'video/specs/**/*.json'), recursive=True)):
        spec = json.load(open(path, encoding='utf-8'))
        book = spec.get('book')
        for scene in spec.get('scenes') or []:
            if scene.get('template') != 'closing':
                continue
            cards.append((book, scene.get('id') or '?', norm(scene.get('note')), path))

    findings = []
    holes = []
    by_book = {}
    failing = set()
    for book, card_id, note, path in cards:
        rule = licences.get(book) or {}
        state = by_book.setdefault(book, {'cards': 0, 'credit': 0, 'uri': 0, 'excepted': 0})
        state['cards'] += 1
        if not rule:
            findings.append([book, card_id, 'NO-RULE',
                             'the book has no row in video/licences.tsv'])
            continue
        printed = norm(qc.card_note(book, note, licences))
        required = norm(rule.get('required_credit'))
        if not required:
            holes.append((book, card_id))
            continue
        misses = []
        if required not in printed:
            misses.append(('credit', 'the printed line does not carry the required credit %r' % required))
        uri = uris.get(book) or ''
        if needs_deed_uri(rule):
            if not uri:
                findings.append([book, card_id, 'NO-URI-IN-MANIFEST',
                                 'the manifest carries no licenseUrl for this book'])
            elif uri not in printed:
                misses.append(('uri', 'the printed line does not carry the licence URI %r' % uri))
        for assertion, detail in misses:
            failing.add((book, card_id, assertion))
            if (book, card_id, assertion) in exceptions:
                state['excepted'] += 1
                continue
            state[assertion] += 1
            findings.append([book, card_id, 'NO-' + assertion.upper(), detail])

    for (book, card_id, assertion), row in sorted(exceptions.items()):
        if (book, card_id, assertion) not in failing:
            findings.append([book, card_id, 'STALE-EXCEPTION',
                             'recorded as %r but the card no longer fails %s: %s'
                             % (row.get('reason', ''), assertion, row.get('note', ''))])

    with open(OUT, 'w', encoding='utf-8', newline='') as fh:
        w = csv.writer(fh, delimiter='\t', quoting=csv.QUOTE_MINIMAL, lineterminator='\n')
        w.writerow(['book', 'card_id', 'state', 'detail'])
        for row in findings:
            w.writerow(row)

    hole_books = sorted({b for b, _ in holes})
    print('head %s | %d closing card(s) over %d book(s)' % (head(), len(cards), len(by_book)))
    print('cards rendered through qc.card_note: %d | recorded exceptions: %d'
          % (len(cards), len(exceptions)))
    print('books with no required_credit (a hole in the table, not a pass): %d %s'
          % (len(hole_books), ', '.join(hole_books) if hole_books else ''))
    for book, s in sorted(by_book.items(), key=lambda kv: -(kv[1]['credit'] + kv[1]['uri'])):
        if s['credit'] or s['uri']:
            print('  %-28s cards %3d  no-credit %3d  no-uri %3d  excepted %3d'
                  % (book, s['cards'], s['credit'], s['uri'], s['excepted']))
    bad = sorted({(r[0], r[1]) for r in findings})
    print('cards failing: %d of %d (%d finding(s)) | see %s'
          % (len(bad), len(cards), len(findings), OUT))
    return 1 if (findings or holes) else 0


if __name__ == '__main__':
    sys.exit(main())
