#!/usr/bin/env python3
"""Drift check for the closing-card licence work order.

Compares the delivered table (117 rows, 14 books) against the live tree and
classifies every card:

  APPLIED   card now prints exactly the corrected line
  PENDING   card still prints the line we surveyed
  CHANGED   card prints neither - someone edited it to a third value
  ADDED     a closing card exists in the tree that the table does not cover
  REMOVED   a card in the table no longer exists in the tree

Exit status 0 when nothing needs a human, 1 when drift is present.

It reads the checkout it is given and never moves it. That is a correction: sync()
used to fetch and reset the directory to FETCH_HEAD on every run, which threw away
whatever was checked out there and, in a fresh clone, failed outright because a
clone has no FETCH_HEAD - so the check could not run at all and a gate that cannot
run is not a gate (main, 14 Dec). --sync asks for the fetch and reset by name.

Usage: python3 check-licence-cards.py [--repo DIR] [--table PATH] [--out PATH] [--sync]
"""
import csv, json, glob, os, subprocess, sys

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # the checkout this script lives in
REMOTE = 'https://github.com/zeyadsleem/arabic-cs-library.git'
HERE = os.path.dirname(os.path.abspath(__file__))
DELIVERED = os.path.join(REPO, 'video', 'licence-lines-baseline.tsv')
OUT = os.path.join(HERE, 'drift.tsv')

# Cards deliberately outside the work order: ruled an accepted gap by main.
EXCLUDED = {('select-star-sql', 'sss-bz-p06')}

if '--repo' in sys.argv:
    REPO = sys.argv[sys.argv.index('--repo') + 1]
if '--table' in sys.argv:
    DELIVERED = sys.argv[sys.argv.index('--table') + 1]
if '--out' in sys.argv:
    OUT = sys.argv[sys.argv.index('--out') + 1]


def sync(want_sync=False):
    """The checkout to read, and the head it is at. Never moves it unless asked.

    --sync is the only thing that fetches and resets, because resetting the
    directory under a worker throws away whatever that worker had checked out.
    Without it the head printed in the verdict is the head the caller is standing
    on, which is what makes the number reproducible.
    """
    if not os.path.isdir(os.path.join(REPO, '.git')):
        os.makedirs(os.path.dirname(REPO) or '.', exist_ok=True)
        subprocess.run(['git', 'clone', '--depth', '1', REMOTE, REPO], check=True,
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        want_sync = False
    if want_sync:
        subprocess.run(['git', 'fetch', '--depth', '1', 'origin'], cwd=REPO, check=True,
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        subprocess.run(['git', 'reset', '--hard', 'FETCH_HEAD'], cwd=REPO, check=True,
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    return subprocess.run(['git', 'rev-parse', '--short', 'HEAD'], cwd=REPO,
                          capture_output=True, text=True).stdout.strip()


def live_cards():
    cards = {}
    for f in sorted(glob.glob(os.path.join(REPO, 'video/specs/**/*.json'), recursive=True)):
        d = json.load(open(f))
        for s in d['scenes']:
            if s.get('template') != 'closing':
                continue
            note = s.get('note') or '(no note — card prints no attribution)'
            cards.setdefault((d.get('book'), s.get('id')), []).append(note)
    return cards


def main():
    head = sync('--sync' in sys.argv)
    delivered = {}
    order = []
    with open(DELIVERED, encoding='utf-8') as fh:
        for r in csv.DictReader(fh, delimiter='\t'):
            delivered[(r['book'], r['card_id'])] = r
            order.append((r['book'], r['card_id']))

    live = live_cards()
    rows, counts = [], {'APPLIED': 0, 'PENDING': 0, 'CHANGED': 0, 'ADDED': 0, 'REMOVED': 0, 'DUPLICATE': 0}
    dup_ids = {k for k, v in live.items() if len(v) > 1}

    for key in order:
        r = delivered[key]
        if key not in live:
            counts['REMOVED'] += 1
            rows.append([key[0], key[1], 'REMOVED', r['current_line'], '', r['corrected_line'], r['evidence_url']])
            continue
        if key in dup_ids:
            counts['DUPLICATE'] += 1
            rows.append([key[0], key[1], 'DUPLICATE-ID', r['current_line'],
                         ' | '.join(live[key]), r['corrected_line'], r['evidence_url']])
            continue
        cur = live[key][0]
        if cur == r['corrected_line']:
            counts['APPLIED'] += 1
        elif cur == r['current_line']:
            counts['PENDING'] += 1
        else:
            counts['CHANGED'] += 1
            rows.append([key[0], key[1], 'CHANGED', r['current_line'], cur, r['corrected_line'], r['evidence_url']])

    for key, cur in live.items():
        if key in delivered or key in EXCLUDED:
            continue
        # a new closing card in one of the 14 books is drift; other books are out of scope
        if key[0] in {b for b, _ in order}:
            counts['ADDED'] += 1
            rows.append([key[0], key[1], 'ADDED', '', ' | '.join(cur), '(no ruled line — needs a row)', ''])

    with open(OUT, 'w', newline='', encoding='utf-8') as fh:
        w = csv.writer(fh, delimiter='\t', quoting=csv.QUOTE_MINIMAL, lineterminator='\n')
        w.writerow(['book', 'card_id', 'state', 'delivered_current', 'live_current', 'corrected_line', 'evidence_url'])
        for row in rows:
            w.writerow([str(c).replace('\t', ' ').replace('\n', ' ') for c in row])

    drift = counts['CHANGED'] + counts['ADDED'] + counts['REMOVED']
    print(f'head {head} | applied {counts["APPLIED"]} pending {counts["PENDING"]} '
          f'changed {counts["CHANGED"]} added {counts["ADDED"]} removed {counts["REMOVED"]} '
          f'duplicate-id {counts["DUPLICATE"]} | {"DRIFT" if drift else "no drift"}')
    if drift:
        print(f'see {OUT}')
    return 1 if drift else 0


if __name__ == '__main__':
    sys.exit(main())
