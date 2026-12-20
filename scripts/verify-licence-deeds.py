#!/usr/bin/env python3
"""Refresh video/licence-deeds.tsv: fetch each Creative Commons deed and record what it said.

The gate that reads this table never touches the network, so its verdict is the same on
every machine. This script is the one place a deed is fetched, and it is run on purpose,
by a person, when a licence id is added or when someone wants the evidence re-read.

A row is written only when the page answered and named the licence it is cited for.
A licence id whose page did not answer keeps its previous row and is reported, because a
row is evidence of a fetch that succeeded and an outage is not evidence of anything.
"""
import csv
import datetime
import io
import os
import re
import sys
import urllib.error
import urllib.request

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(REPO, 'video', 'licence-deeds.tsv')
LICENCES = os.path.join(REPO, 'video', 'licences.tsv')
sys.path.insert(0, os.path.join(REPO, 'scripts'))

CC_DEED = {
    'CC BY 4.0': ('by/4.0', 'Attribution 4.0'),
    'CC BY 3.0': ('by/3.0', 'Attribution 3.0'),
    'CC BY 2.5 CA': ('by/2.5/ca', 'Attribution 2.5 Canada'),
    'CC BY-SA 4.0': ('by-sa/4.0', 'Attribution-ShareAlike 4.0'),
    'CC BY-SA 3.0': ('by-sa/3.0', 'Attribution-ShareAlike 3.0'),
    'CC BY-NC 4.0': ('by-nc/4.0', 'Attribution-NonCommercial 4.0'),
    'CC BY-NC 3.0': ('by-nc/3.0', 'Attribution-NonCommercial 3.0'),
    'CC BY-NC-SA 4.0': ('by-nc-sa/4.0', 'Attribution-NonCommercial-ShareAlike 4.0'),
    'CC BY-NC-SA 3.0': ('by-nc-sa/3.0', 'Attribution-NonCommercial-ShareAlike 3.0'),
    'CC BY-NC-ND 4.0': ('by-nc-nd/4.0', 'Attribution-NonCommercial-NoDerivatives 4.0'),
    'CC BY-NC-ND 3.0': ('by-nc-nd/3.0', 'Attribution-NonCommercial-NoDerivs 3.0'),
}


def fetch(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'arabic-cs-library-deeds/1'})
    with urllib.request.urlopen(req, timeout=20) as fh:
        return fh.read(400000).decode('utf-8', 'replace')


def previous():
    rows = {}
    if os.path.exists(OUT):
        for row in csv.DictReader(io.open(OUT, encoding='utf-8'), delimiter='\t'):
            rows[(row.get('licence_id') or '').strip()] = row
    return rows


def ids_in_use():
    ids = set()
    if os.path.exists(LICENCES):
        for row in csv.DictReader(io.open(LICENCES, encoding='utf-8'), delimiter='\t'):
            if (row.get('terms_family') or '').strip() == 'cc':
                ids.add((row.get('licence_id') or '').strip())
    return {i for i in ids if i}


def check():
    """The offline half: every licence id a book cites has a deed row, pointing at its own deed.

    The fetch above needs the network and a person deciding to run it. A build has neither,
    so the chain could not ask anything of this table at all, and the table is the evidence
    the licence gate's deed URIs rest on. This reads the two tables and answers the question
    a build can ask on every run: is there a row for every id the register cites, and does
    the row point at the deed that id names. It never touches the network.
    """
    have = previous()
    cited = ids_in_use()
    missing, wrong = [], []
    for licence_id in sorted(cited):
        row = have.get(licence_id)
        if not row:
            missing.append(licence_id)
            continue
        deed = CC_DEED.get(licence_id)
        if deed:
            want = 'creativecommons.org/licenses/%s' % deed[0]
            got = (row.get('uri') or '').strip()
            if got != want:
                wrong.append((licence_id, got, want))
    for licence_id, got, want in wrong:
        print('  WRONG URI %-18s %s (the id names %s)' % (licence_id, got, want))
    for licence_id in missing:
        print('  NO DEED ROW %-18s cited by video/licences.tsv, no row in video/licence-deeds.tsv'
              % licence_id)
    print('licence deeds: %d id(s) cited, %d with a row, %d missing, %d pointing elsewhere'
          % (len(cited), len(cited) - len(missing), len(missing), len(wrong)))
    return 1 if (missing or wrong) else 0


def main():
    # Two halves, two modes. The read-only check is the default because a build runs this
    # and a check must never write: a run of this script on 20 Dec rewrote the table the
    # gate was reading, which is the one thing the offline half exists to prevent.
    # Writing is opt-in with --fetch, and asking for both at once is refused out loud.
    args = sys.argv[1:]
    unknown = [a for a in args if a not in ('--check', '--fetch')]
    if unknown:
        print('refusing: unknown argument(s) %s; this script takes --check (read-only) or '
              '--fetch (write video/licence-deeds.tsv)' % ' '.join(unknown))
        return 2
    want_check, want_fetch = '--check' in args, '--fetch' in args
    if want_check and want_fetch:
        print('refusing: --check is the read-only half and must never write; run --fetch on '
              'its own to rewrite video/licence-deeds.tsv')
        return 2
    if not want_fetch:
        return check()
    old = previous()
    today = datetime.datetime.now(datetime.timezone.utc).date().isoformat()
    wanted = sorted(ids_in_use() | set(old) | set(CC_DEED))
    out = []
    failed = []
    for licence_id in wanted:
        deed = CC_DEED.get(licence_id)
        if not deed:
            failed.append((licence_id, 'no deed path known for this licence id'))
            continue
        uri = 'creativecommons.org/licenses/%s' % deed[0]
        url = 'https://' + uri + '/'
        try:
            body = fetch(url)
        except (urllib.error.URLError, urllib.error.HTTPError, OSError, ValueError) as exc:
            prev = old.get(licence_id)
            if prev:
                out.append(prev)
            failed.append((licence_id, 'fetch failed: %s' % exc))
            continue
        title = re.search(r'<title>(.*?)</title>', body, re.S)
        title = re.sub(r'\s+', ' ', title.group(1)).strip() if title else ''
        if deed[1] not in body and deed[1] not in title:
            failed.append((licence_id, 'the page did not name %r' % deed[1]))
            continue
        out.append({'licence_id': licence_id, 'uri': uri, 'verified_at': today,
                    'page_title': title})
        print('verified %-18s %s  %s' % (licence_id, uri, title))

    with io.open(OUT, 'w', encoding='utf-8', newline='') as fh:
        w = csv.DictWriter(fh, delimiter='\t', lineterminator='\n',
                           fieldnames=['licence_id', 'uri', 'verified_at', 'page_title'])
        w.writeheader()
        for row in sorted(out, key=lambda r: r['licence_id']):
            w.writerow({k: row.get(k, '') for k in w.fieldnames})

    print('wrote %s with %d row(s)' % (OUT, len(out)))
    for licence_id, why in failed:
        print('  NOT VERIFIED %-18s %s' % (licence_id, why))
    return 1 if failed else 0


if __name__ == '__main__':
    sys.exit(main())
