#!/usr/bin/env python3
"""Report any closing card that points backward through its own book.

A closing card names the page a reader goes to next. "Next" is not a matter of
taste: the chapter index lists its sections in reading order, and the book lists
its chapters in reading order. A card that points to a page the reader has
already passed is a card that sends them backwards, and the video's ending is
wrong. Both pages are real pages with real titles, so the title check passes it:
this is the only check that looks at direction rather than wording.

The order is read from the chapter index's own contents list, in the order the
links appear. The spec's own page comes from its provenance.page. Spec file
names are opaque here on purpose: in mathematics ch15 the part numbers in the
file names do not follow the reading order, so a check that inferred a part from
a name would be wrong in exactly the book that produced this defect.

Usage: python3 scripts/video/check_closing_forward.py [--strict] [--baseline PATH]
Report only, exit 0, unless --strict is given.

With --baseline, the cards listed there are a known queue: they are printed, counted
and allowed, and any backward card NOT in the file fails the run. That is the
difference between a report and a gate - a gate can only fail on something new,
because five known cards should not stop every push, and a sixth should.
"""
import argparse
import glob
import json
import os
import re
import sys

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SPECS = os.path.join(REPO, "video", "specs")
MANIFEST = os.path.join(REPO, "src", "lib", "generated", "manifest.json")

# Books held out of the count for a licence reason, not a scope decision. A finding in
# one is still recorded, but it is not counted against the library.
#
# algorithms-unplugged is here because its source states no licence:
# video/licences.tsv records licence_id "none stated", source_states_no_licence "yes",
# and the Springer page as evidence (https://link.springer.com/book/10.1007/978-3-642-15328-0).
# This comment used to say the book was out "by the user's own instruction". On
# 20 December that instruction was looked for and not found: no message in any channel
# carries it and no memory file records it. The licence row is the ground that exists,
# so the constant is named for it.
NO_LICENCE_BOOKS = {"algorithms-unplugged"}
REVIEWED = os.path.join(REPO, "video", "closing-forward-reviewed.tsv")


def baseline_keys(path):
    """spec and card id of every known backward card, from a spec<TAB>card<TAB>reason TSV."""
    keys = set()
    for line in open(path, encoding="utf-8"):
        if line.startswith("#") or not line.strip():
            continue
        parts = line.rstrip("\n").split("\t")
        if len(parts) >= 2:
            keys.add((parts[0].strip(), parts[1].strip()))
    return keys


def reviewed_cards():
    """Cards a person read and kept, with the reason each is not a defect."""
    out = {}
    if not os.path.exists(REVIEWED):
        return out
    for line in open(REVIEWED, encoding="utf-8"):
        line = line.rstrip("\n")
        if not line or line.startswith("#"):
            continue
        parts = line.split("\t")
        out[parts[0]] = parts[1] if len(parts) > 1 else ""
    return out

LINK = re.compile(r"\]\(/book/([^/)]+)/([^/)]+)/([^/)]+)/?\)")
ROUTE = re.compile(r"^/book/([^/]+)/([^/]+)/([^/]+)/?$")
PAGE = re.compile(r"^content(?:-src)?/([^/]+)/([^/]+)--([^/]+)\.md$")
# content-src books keep one file per page with no chapter separator; the page's
# own route is then the chapter and its slug is the chapter index.
PAGE_FLAT = re.compile(r"^content(?:-src)?/([^/]+)/([^/]+)\.md$")


def page_parts(spec):
    page = ((spec.get("provenance") or {}).get("page") or "").strip()
    if not page:
        return None
    m = PAGE.match(page)
    if m:
        return m.group(1), m.group(2), m.group(3)
    m = PAGE_FLAT.match(page)
    if m:
        return m.group(1), m.group(2), "index"
    return None


def chapter_order_from_index(book, chapter):
    """Section slugs in the order the chapter index links them."""
    path = os.path.join(REPO, "content", book, "%s--index.md" % chapter)
    if not os.path.exists(path):
        for root in ("content-src",):
            alt = os.path.join(REPO, root, book, "%s--index.md" % chapter)
            if os.path.exists(alt):
                path = alt
                break
        else:
            return None
    text = open(path, encoding="utf-8").read()
    seen = []
    for m in LINK.finditer(text):
        b, c, slug = m.group(1), m.group(2), m.group(3)
        if b == book and c == chapter and slug not in seen:
            seen.append(slug)
    if seen:
        return seen
    # Some books' chapter indexes carry no list of their sections at all. The
    # manifest's section order is generated from those same pages, so it is the
    # same order the site renders, and it is the only order such a chapter has.
    return chapter_orders(book)[1].get(chapter) or []


def chapter_orders(book):
    """(order of chapter keys, {chapter: [section slugs]}) from the manifest."""
    manifest = json.load(open(MANIFEST, encoding="utf-8"))
    for b in manifest.get("books", []):
        if b.get("id") != book:
            continue
        keys = [c.get("key") for c in b.get("chapters", [])]
        sections = {c.get("key"): [s.get("slug") for s in c.get("sections", [])]
                    for c in b.get("chapters", [])}
        return keys, sections
    return [], {}



def route_for_page(page):
    """The site route a spec's provenance.page will be served at, or None."""
    if not page or not page.startswith("content/") or not page.endswith(".md"):
        return None
    rel = page[len("content/"):-3]
    if "/" not in rel:
        return None
    book, name = rel.split("/", 1)
    if name.endswith("--index"):
        name = name[:-len("--index")] + "/index"
    return "/book/%s/%s/" % (book, name.replace("--", "/"))


def dead_end_cards(files):
    """Closing cards that hand the reader to a page no spec will ever cover.

    The card's route has to exist - check_spec.py proves that - but a route can
    exist and still never carry a film: an exercise page on the author's own skip
    list, a lab page, or a page nobody has written a spec for yet. A viewer
    following that card lands on a real page with nothing to watch. On 19 Dec two
    hello-algo cards did this and every other gate passed them, because the page
    is real and the words on the card are right.

    A destination with a spec is a film in waiting; a destination without one is a
    dead end until somebody writes it. That distinction is the whole check.
    """
    # A page has a film if a spec exists for it (a film in waiting) or a row
    # points at one (a film already published). Reading only the specs called
    # every published film's page a dead end.
    with_film = set()
    try:
        rows = json.load(open(os.path.join(REPO, "src/lib/video-map.json"),
                              encoding="utf-8")).get("videos", {})
    except (OSError, ValueError):
        rows = {}
    for route in rows:
        with_film.add(route if route.endswith("/") else route + "/")
    cards = []
    for path in files:
        try:
            spec = json.load(open(path, encoding="utf-8"))
        except (OSError, ValueError):
            continue
        rel = os.path.relpath(path, REPO)
        page = (spec.get("provenance") or {}).get("page")
        route = route_for_page(page)
        if route:
            with_film.add(route)
        for scene in spec.get("scenes", []):
            if scene.get("template") == "closing" and scene.get("url"):
                cards.append((rel, scene.get("id", "?"), scene["url"]))
    def empty(url):
        if url in with_film:
            return False
        # A chapter landing page is not empty when its own sections carry films:
        # the reader arrives with something to watch one click away. A section
        # page has no children, so the same test leaves it a dead end.
        base = url[:-len("index/")] if url.endswith("/index/") else url
        return not any(r.startswith(base) and r != url for r in with_film)

    return [(rel, cid, url) for rel, cid, url in cards if empty(url)]


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--strict", action="store_true")
    ap.add_argument("--baseline", default=None,
                    help="TSV of spec<TAB>card id<TAB>reason: known backward cards, "
                         "allowed and printed; anything else fails.")
    args = ap.parse_args(argv)

    files = sorted(glob.glob(os.path.join(SPECS, "**", "*.json"), recursive=True))
    dead = dead_end_cards(files)
    reviewed = reviewed_cards()
    kept = []
    backward = []
    no_url = []
    no_page = []
    unlisted = []
    cross_book = []
    checked = 0
    cache = {}

    for path in files:
        try:
            spec = json.load(open(path, encoding="utf-8"))
        except (OSError, ValueError):
            continue
        rel = os.path.relpath(path, REPO)
        cards = [s for s in spec.get("scenes", []) if s.get("template") == "closing"]
        if not cards:
            continue
        card = cards[0]
        dest = card.get("url") or ""
        dm = ROUTE.match(dest)
        if not dm:
            (kept if rel in reviewed else no_url).append((rel, card.get("id", "?"), dest))
            continue
        db, dc, ds = dm.group(1), dm.group(2), dm.group(3)

        parts = page_parts(spec)
        if not parts:
            no_page.append(rel)
            continue
        book, chapter, slug = parts
        if (book, chapter) not in cache:
            order = chapter_order_from_index(book, chapter)
            if order is None:
                order = chapter_orders(book)[1].get(chapter)
            cache[(book, chapter)] = order
        order = cache[(book, chapter)]

        if db != book:
            cross_book.append((rel, card.get("id", "?"), "%s/%s/%s" % (db, dc, ds)))
            continue
        checked += 1

        if order is None:
            unlisted.append((rel, "%s/%s" % (book, chapter), "no chapter index to read an order from"))
            continue
        here = -1 if slug == "index" else (order.index(slug) if slug in order else None)
        if here is None:
            unlisted.append((rel, "%s/%s/%s" % (book, chapter, slug),
                             "the page is not listed in its own chapter index"))
            continue

        if dc == chapter:
            if ds == "index":
                backward.append((rel, card.get("id", "?"),
                                 "points at its own chapter's index (%s)" % dest))
                continue
            there = order.index(ds) if ds in order else None
            if there is None:
                unlisted.append((rel, dest, "the destination is not listed in the chapter index"))
                continue
            if there <= here:
                backward.append((rel, card.get("id", "?"),
                                 "closes %s/%s (position %d of %d) onto %s (position %d)"
                                 % (chapter, slug, here + 1, len(order), ds, there + 1)))
            continue

        keys = chapter_orders(book)[0]
        if chapter not in keys or dc not in keys:
            unlisted.append((rel, dest, "chapter not in the book's chapter order"))
            continue
        if keys.index(dc) <= keys.index(chapter):
            (kept if rel in reviewed else backward).append((
                rel, card.get("id", "?"),
                "closes %s onto the earlier chapter %s (%s)" % (chapter, dc, dest)))

    in_scope = [b for b in backward if b[0].split("/")[2] not in NO_LICENCE_BOOKS]
    out_scope = [b for b in backward if b[0].split("/")[2] in NO_LICENCE_BOOKS]

    if dead:
        print()
        print("dead ends: %d closing card(s) hand the reader to a page no spec covers, "
              "so no film will be there to watch." % len(dead))
        for rel, sid, url in dead:
            print("    %s: %s -> %s" % (rel, sid, url))
        print("A dead end is not a broken route: the page is real and its words are right. "
              "It is a card that walks the reader into an empty page. Point it at the next "
              "page that will have a film, walking past skipped pages and pages nobody has "
              "written yet, even into the next chapter.")

    known, new = [], []
    if args.baseline:
        known_keys = baseline_keys(args.baseline)
        for row in in_scope:
            (known if (row[0], row[1]) in known_keys else new).append(row)
        found = {(r[0], r[1]) for r in in_scope}
        for rel, sid, why in known:
            print("%s\n  - %s: %s" % (rel, sid, why))
        for rel, sid, why in new:
            print("%s\n  - NEW %s: %s" % (rel, sid, why))
        stale = sorted(k for k in known_keys if k not in found)
        print("baseline: %d known backward card(s) allowed, %d new%s."
              % (len(known), len(new),
                 "" if not stale else ", %d entr(y/ies) no longer found - drop them from the baseline"
                 % len(stale)))
        for rel, sid in stale:
            print("    stale baseline entry: %s %s" % (rel, sid))
        if new:
            print("A card not in the baseline that sends the reader backwards is a new defect: "
                  "fix the card's destination, or add it to the baseline with the reason it is kept.")
            return 1
        return 0

    for rel, sid, why in in_scope:
        print("%s\n  - %s: %s" % (rel, sid, why))
    print()
    print("check_closing_forward: %d closing card(s) checked, %d pointing backward%s."
          % (checked, len(in_scope),
             "" if not out_scope else ", %d held for its licence and not counted" % len(out_scope)))
    for rel, sid, why in out_scope:
        print("    held for its licence, recorded: %s %s: %s" % (rel, sid, why))
    if cross_book:
        print("outside the check: %d card(s) point into another book." % len(cross_book))
        for rel, sid, dest in cross_book:
            print("    %s: %s -> %s" % (rel, sid, dest))
    if unlisted:
        print("order not checkable: %d card(s)." % len(unlisted))
        for rel, where, why in unlisted:
            print("    %s: %s: %s" % (rel, where, why))
    if kept:
        print("reviewed and kept: %d card(s) read and left as they are." % len(kept))
        for rel, sid, why in kept:
            print("    kept %s %s: %s" % (rel, sid, why))
    if no_url:
        print("no destination page: %d card(s) name no page in the library." % len(no_url))
        for rel, sid, dest in no_url:
            print("    %s: %s -> %r" % (rel, sid, dest))
    if no_page:
        print("no provenance page: %d spec(s), order not checkable." % len(no_page))
        for rel in no_page:
            print("    %s" % rel)
    if args.strict and backward:
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
