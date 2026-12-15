#!/usr/bin/env python3
"""Report whether each map row's label is the label its page actually prints.

The map is the only place a page's video label comes from: the page renders its
block straight out of video-map.json. So a row's label is true when the page
prints it, and the failure this looks for is the one we kept finding by hand, a
label naming something the page does not (a slug as if it were a name, a number
that belongs to a different page).

It reads the built pages, not the map's own source: a page prints what was
deployed. Three lists, as the reader sees them:

  agree     the page prints exactly the label the map records
  differ    the page prints a label the map does not record
  no block  the page carries no video block at all
  no page   the page is not in the build

Report only, exit 0. It reads a checkout of the built site, never the network, so
it is cheap enough to run on demand and cannot fail a build.

WHAT ITS "differ" LIST MEANS NOW (main's ruling, 15 Dec). A page prints its label
through src/lib/video-label.js, which drops a film's production number from the
front of the label and prints the name, so the page and the map deliberately
differ on those rows: 367 of 463 rows differ by the dropped number and nothing
else, and 96 print the stored label whole (chapter and part coordinates, plain
names). Those 367 are a display rule, not a defect, and this report cannot tell
them apart from a real one. Read a row in the differ list by asking whether the
page's text is the map's text without its "الفيديو <ordinal> · " prefix; if it
is, the row is fine.

This report also cannot validate a label independently: both sides come from
src/lib/video-map.json, so it catches a stale build, not a wrong name. Comparing
the page against the display form instead would only move the tautology. The
check that judges a name against something outside the map is
scripts/check-labels.mjs, which reads the closing cards.

Usage:
  python3 scripts/video/check_labels.py --site /path/to/gh-pages-checkout
  python3 scripts/video/check_labels.py --ref refs/tmp/gh-pages   (uses git show)
"""
import argparse
import json
import os
import re
import subprocess
import sys

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
LABEL = re.compile(r'<figcaption class="video-block__label">(.*?)</figcaption>', re.S)


def page_html(site, ref, path):
    if site:
        full = os.path.join(site, path)
        if not os.path.exists(full):
            return None
        with open(full, encoding="utf-8", errors="replace") as fh:
            return fh.read()
    out = subprocess.run(["git", "show", "%s:%s" % (ref, path)], cwd=REPO,
                         capture_output=True, text=True)
    return out.stdout if out.returncode == 0 else None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--site", help="a checkout of the built site (gh-pages)")
    ap.add_argument("--ref", default="refs/tmp/gh-pages",
                    help="a git ref holding the built site, read with git show")
    ap.add_argument("--map", default=os.path.join(REPO, "src", "lib", "video-map.json"))
    args = ap.parse_args()

    rows = json.load(open(args.map, encoding="utf-8")).get("videos") or {}
    agree, differ, no_block, no_page = [], [], [], []
    for key in sorted(rows):
        parts = [p for p in key.split("/") if p]
        if len(parts) != 4 or parts[0] != "book":
            continue
        _, book, chapter, slug = parts
        path = "book/%s/%s/%s/index.html" % (book, chapter, slug)
        html = page_html(args.site, args.ref, path)
        want = (rows[key] or {}).get("label") or ""
        if html is None:
            no_page.append((key, want))
            continue
        found = LABEL.search(html)
        if not found:
            no_block.append((key, want))
            continue
        printed = found.group(1).strip()
        (agree if printed == want else differ).append((key, want, printed))

    if differ:
        print("rows where the page prints a label the map does not record:")
        for key, want, printed in differ:
            print("  %-58s map=%r page=%r" % (key, want, printed))
        print()
    if no_block:
        print("rows whose page carries no video block (wired but not deployed, or not rendered):")
        for key, want in no_block:
            print("  %-58s map=%r" % (key, want))
        print()
    if no_page:
        print("rows whose page is not in the build:")
        for key, want in no_page:
            print("  %-58s map=%r" % (key, want))
        print()
    print("check_labels: %d rows: %d agree, %d differ, %d no block, %d no page."
          % (len(agree) + len(differ) + len(no_block) + len(no_page),
             len(agree), len(differ), len(no_block), len(no_page)))
    return 0


if __name__ == "__main__":
    sys.exit(main())
