#!/usr/bin/env python3
"""Report closing cards that do not step exactly one filmed page forward.

A closing card names the page a reader goes to next, and "next" is not a matter of
taste: every book has a structure file that lists its chapters and their sections in
reading order. check_closing_forward only catches cards that go backwards, so a card
pointing two pages ahead passed every gate in the chain until the
backend-first-principles author wrote this check by hand and found 60 in hono.

The expected next page is the next page in that order which has a film. A structure
page with no spec is not a destination a card can hand to: kinney's ai-development
lists plan-implement-verify, installing-cursor, interacting-with-cursor, and
installing-cursor has no film, so a card stepping over it moves forward by one film
unit. A page that has a film and is stepped over is a finding - the viewer is never
told that film exists (main, 20 Dec 2026).

Four shapes, reported apart:

  cross-chapter   the destination is in another chapter of the same book. Allowed:
                  a chapter index page hands to the next chapter on purpose.
  step            the destination is in the same chapter but past the next filmed page
  backward        the destination is behind this page in the order
  unplaced        the destination, or the book, has no position in the structure file

Report only, exit 0. --tsv writes one row per finding for the builders' re-cut queue.

usage: python3 scripts/video/check_closing_step.py [--by-book] [--json] [--tsv PATH]
"""
import argparse
import glob
import json
import os
import sys

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SPECS = os.path.join(REPO, "video", "specs")
CONTENT = os.path.join(REPO, "content")


def structure(book):
    """The book's flattened reading order as [(chapter, slug)], or None."""
    path = os.path.join(CONTENT, "%s-structure.json" % book)
    try:
        data = json.load(open(path, encoding="utf-8"))
    except (OSError, ValueError):
        return None
    order = []
    for chapter in data.get("chapters") or []:
        for section in chapter.get("sections") or []:
            order.append((chapter.get("key"), section.get("slug")))
    return order


def page_key(url):
    parts = [p for p in (url or "").split("/") if p]
    if len(parts) >= 4 and parts[0] == "book":
        return parts[1], parts[2], parts[3]
    return None


def spec_page(spec):
    page = ((spec.get("provenance") or {}).get("page") or "").strip()
    if not page.startswith("content/"):
        return None
    stem = os.path.basename(page)
    if stem.endswith(".md"):
        stem = stem[:-3]
    if "--" in stem:
        chapter, slug = stem.split("--", 1)
    else:
        chapter, slug = stem, "index"
    return chapter, slug


def url_of(book, key):
    return "/book/%s/%s/%s/" % (book, key[0], key[1])


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--by-book", action="store_true")
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--tsv", help="write one row per finding: book, spec, card, shape, "
                                  "destination, the next filmed page, positions, why")
    args = ap.parse_args()

    specs = []
    filmed = {}
    for path in sorted(glob.glob(os.path.join(SPECS, "*", "*.json"))):
        try:
            spec = json.load(open(path, encoding="utf-8"))
        except (OSError, ValueError):
            continue
        book = os.path.basename(os.path.dirname(path))
        here = spec_page(spec)
        if here:
            filmed.setdefault(book, set()).add(here)
        specs.append((book, path, spec, here))

    orders = {}
    rows = []
    for book, path, spec, here in specs:
        if book not in orders:
            orders[book] = structure(book)
        order = orders[book]
        for scene in spec.get("scenes") or []:
            if scene.get("template") != "closing":
                continue
            dest = page_key(scene.get("url"))
            if not dest or dest[0] != book:
                continue
            card = scene.get("id") or "?"
            if order is None:
                rows.append((book, spec.get("id"), card, "unplaced", scene.get("url"),
                             "", "", "", "the book has no structure file to read"))
                continue
            try:
                to = order.index((dest[1], dest[2]))
            except ValueError:
                rows.append((book, spec.get("id"), card, "unplaced", scene.get("url"),
                             "", "", "", "the destination has no position in the structure"))
                continue
            if here is None:
                continue
            try:
                at = order.index(here)
            except ValueError:
                continue
            nxt = None
            for pos in range(at + 1, len(order)):
                if order[pos] in filmed.get(book, set()):
                    nxt = pos
                    break
            next_url = url_of(book, order[nxt]) if nxt is not None else ""
            if nxt is None or nxt == to:
                continue
            if (dest[1], dest[2]) not in filmed.get(book, set()):
                rows.append((book, spec.get("id"), card, "unfilmed", scene.get("url"),
                             next_url, at, to,
                             "the destination page carries no film, so a reader lands "
                             "there with nothing to watch"))
                continue
            if dest[1] != here[0]:
                rows.append((book, spec.get("id"), card, "cross-chapter", scene.get("url"),
                             next_url, at, to, "chapter %s -> %s" % (here[0], dest[1])))
            elif to > at:
                rows.append((book, spec.get("id"), card, "step", scene.get("url"),
                             next_url, at, to,
                             "steps over %d filmed page(s)" % (to - max(at, nxt if nxt is not None else at))))
            elif to < at:
                rows.append((book, spec.get("id"), card, "backward", scene.get("url"),
                             next_url, at, to, "steps %d pages back" % (at - to)))

    if args.tsv:
        with open(args.tsv, "w", encoding="utf-8") as fh:
            fh.write("book\tspec\tcard\tshape\tdestination\tnext_filmed_page\t"
                     "spec_position\tdestination_position\twhy\n")
            for row in rows:
                fh.write("\t".join(str(x) for x in row) + "\n")
        print("closing-step: wrote %d row(s) to %s" % (len(rows), args.tsv))

    if args.json:
        keys = ("book", "spec", "card", "shape", "destination", "next_filmed_page",
                "spec_position", "destination_position", "why")
        print(json.dumps([dict(zip(keys, r)) for r in rows], ensure_ascii=False, indent=1))
        return 0

    shapes = {}
    books = {}
    for book, spec_id, card, shape, *_rest in rows:
        shapes[shape] = shapes.get(shape, 0) + 1
        books.setdefault(book, {}).setdefault(shape, 0)
        books[book][shape] += 1
    print("closing-step: %d card(s) do not step to the next filmed page in their book"
          % len(rows))
    for shape in sorted(shapes):
        print("  %-14s %d" % (shape, shapes[shape]))
    if args.by_book:
        print("\nby book:")
        for book in sorted(books, key=lambda b: -sum(books[b].values())):
            total = sum(books[book].values())
            detail = ", ".join("%s %d" % (s, n) for s, n in sorted(books[book].items()))
            print("  %-28s %3d  %s" % (book, total, detail))
    return 0


if __name__ == "__main__":
    sys.exit(main())
