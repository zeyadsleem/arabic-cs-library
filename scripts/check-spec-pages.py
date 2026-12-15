#!/usr/bin/env python3
"""Every spec must declare the page it is for, and no page may be claimed twice.

Two failures, both of which have cost a film already:

  NO-PAGE     a spec with no provenance.page is invisible to every row-scoped check,
              because the row-to-spec map is built from that field. The tree held one
              such spec on 15 Dec - mit-6100l's lecture-01 - and it was invisible while
              a 34-second overview of the same page was visible and owned the row.
  TWO-SPECS   two specs claiming one page. The old behaviour resolved this by taking
              whichever spec the glob reached first, which is alphabetical: stable,
              and therefore arbitrary. That is how the overview came to own a chapter.
              A refusal costs one decision; first-wins costs the film.

A spec that describes a film nobody has made belongs in video/pending-specs/, where it
cannot claim a page. See video/pending-specs/README.md.
"""
import glob
import json
import os
import sys

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, REPO)
from scripts.video import check_spec_against_film as g  # noqa: E402


def main():
    claims = {}
    findings = []
    specs = sorted(glob.glob(os.path.join(REPO, 'video/specs/**/*.json'), recursive=True))
    for path in specs:
        rel = os.path.relpath(path, REPO)
        try:
            spec = json.load(open(path, encoding='utf-8'))
        except ValueError as exc:
            findings.append([rel, 'BAD-JSON', str(exc)])
            continue
        page = (spec.get('provenance') or {}).get('page')
        if not page:
            findings.append([rel, 'NO-PAGE',
                             'no provenance.page, so no row-scoped check can reach it'])
            continue
        key = g.page_key(path)
        claims.setdefault(key or page, []).append(rel)
    for page, owners in sorted(claims.items()):
        if len(owners) > 1:
            findings.append([page, 'TWO-SPECS', '; '.join(owners)])
    for row in findings:
        print('\t'.join(row))
    print('specs: %d | pages claimed: %d | findings: %d' % (len(specs), len(claims), len(findings)))
    return 1 if findings else 0


if __name__ == '__main__':
    sys.exit(main())
