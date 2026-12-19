#!/usr/bin/env python3
"""Fail when a closing card is missing half of what it needs to be a card.

A closing card does two things: it says what comes next, and it says it in both
languages the site prints. Two different faults follow from that, and until now
neither was a gate over the whole tree:

  no-destination   the card names nothing to go to, so a reader who follows it
                   has nowhere to land. On 19 Dec two cards were found this way,
                   go-faq-faq-p11 and sss-bz-p06, both on the last page of their
                   course, where the generator's next-page lookup finds nothing.

  no-english-line  the card has its Arabic title but no Latin one, so the card
                   prints one language where every other card prints two. The
                   vscode-snippets-solutions card surfaced as this rather than as
                   an empty card, which is why it went unnamed for a while.

The generator refuses to write a card at all when it cannot resolve a
destination, so these are not its output: they are cards a hand-written spec
carries, and the reason a gate is the only thing that can catch them.

Known cards are recorded in video/closing-incomplete.tsv with the reason they are
kept, the same way the label and backward-card gates record theirs. The file is
checked in both directions: an unrecorded finding fails, and a recorded card that
no longer has the fault is reported as stale so the file cannot quietly lie.

Usage:
  python3 scripts/video/check_closing_complete.py
  python3 scripts/video/check_closing_complete.py --baseline video/closing-incomplete.tsv
  python3 scripts/video/check_closing_complete.py --write-baseline   # record today's
"""
import argparse
import glob
import json
import os
import re

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SPECS = os.path.join(REPO, "video", "specs")
MANIFEST = os.path.join(REPO, "src", "lib", "generated", "manifest.json")


def book_order():
    """{(book, chapter): [slug, ...]} in the manifest's own order."""
    order = {}
    with open(MANIFEST, encoding="utf-8") as fh:
        for sec in json.load(fh).get("sections") or []:
            order.setdefault((sec["book"], sec["chapter"]), []).append(sec["slug"])
    return order


def page_of(doc):
    prov = (doc.get("provenance") or {}).get("page") or ""
    m = re.search(r"content/([^/]+)/([^/.]+)\.md$", prov)
    if not m:
        return None
    book, stem = m.group(1), m.group(2)
    chapter, slug = (stem.split("--", 1) if "--" in stem else (stem, "index"))
    return book, chapter, slug


def ends_the_book(page, order):
    """True when nothing in the book follows this page.

    A closing card hands the reader forward; on a book's last page there is
    nothing to hand forward to, and a card with no destination there is correct
    rather than incomplete. The generator refuses to write such a card at all
    ("the chapter is the book's last, so there is no chapter to hand forward
    to"), so a destination is owed only where the book continues.
    """
    if not page:
        return False
    book, chapter, slug = page
    chapters = []
    for (b, c) in order:
        if b == book and c not in chapters:
            chapters.append(c)
    if not chapters or chapter != chapters[-1]:
        return False
    pages = order.get((book, chapter), [])
    return bool(pages) and pages[-1] == slug


def findings():
    """Return ([(spec_path, card_id, fault, detail)], cards_read)."""
    order = book_order()
    rows = []
    cards = 0
    for path in sorted(glob.glob(os.path.join(SPECS, "**", "*.json"), recursive=True)):
        try:
            with open(path, encoding="utf-8") as fh:
                doc = json.load(fh)
        except (OSError, ValueError):
            continue
        rel = os.path.relpath(path, REPO)
        for scene in doc.get("scenes") or []:
            if scene.get("template") != "closing":
                continue
            cards += 1
            cid = scene.get("id", "?")
            url = (scene.get("url") or "").strip()
            latin = (scene.get("title_en") or "").strip()
            arabic = (scene.get("title") or "").strip()
            if not url and not ends_the_book(page_of(doc), order):
                rows.append((rel, cid, "no-destination",
                             "the card names no page to hand forward to (title %r)" % arabic))
            if not latin:
                rows.append((rel, cid, "no-english-line",
                             "the card has no Latin title (title %r)" % arabic))
    return rows, cards


def baseline_keys(path):
    keys = set()
    if not path or not os.path.exists(path):
        return keys
    with open(path, encoding="utf-8") as fh:
        for line in fh:
            if not line.strip() or line.startswith("#"):
                continue
            parts = line.rstrip("\n").split("\t")
            if len(parts) >= 3:
                keys.add((parts[0], parts[1], parts[2]))
    return keys


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--baseline", default=None,
                    help="TSV of spec<TAB>card id<TAB>fault<TAB>reason: known cards, "
                         "allowed and printed; anything else fails.")
    ap.add_argument("--write-baseline", action="store_true",
                    help="print today's findings as baseline rows and exit 0")
    args = ap.parse_args(argv)

    rows, cards = findings()
    if args.write_baseline:
        print("# spec\tcard id\tfault\treason")
        for rel, cid, fault, detail in rows:
            print("%s\t%s\t%s\t%s" % (rel, cid, fault, detail))
        return 0

    no_dest = [r for r in rows if r[2] == "no-destination"]
    no_latin = [r for r in rows if r[2] == "no-english-line"]
    print("closing cards: %d card(s) read; %d with no destination, %d with no English line."
          % (cards, len(no_dest), len(no_latin)))

    known = baseline_keys(args.baseline)
    new = [r for r in rows if (r[0], r[1], r[2]) not in known]
    found = {(r[0], r[1], r[2]) for r in rows}
    stale = sorted(k for k in known if k not in found)

    for rel, cid, fault, detail in rows:
        mark = "NEW" if (rel, cid, fault) not in known else "known"
        print("  %-5s %s %s: %s - %s" % (mark, rel, cid, fault, detail))
    for rel, cid, fault in stale:
        print("  stale baseline entry: %s %s %s" % (rel, cid, fault))

    if stale:
        print("%d baseline entr(y/ies) no longer match a finding; drop them." % len(stale))
    if new:
        print("An incomplete closing card not in the baseline is a new defect: give the "
              "card its destination or its English line, or record it with the reason it "
              "is kept.")
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
