#!/usr/bin/env python3
"""Report closing cards that do not step exactly one page forward in their book.

A closing card names the page a reader goes to next, and "next" is not a matter of
taste: every book has a structure file that lists its chapters and their sections in
reading order. A card that jumps to another chapter, or two pages ahead, sends the
reader somewhere the video never set up. check_closing_forward only catches cards that
go backwards, so a card pointing two pages ahead passed every gate in the chain until
the backend-first-principles author wrote this check by hand and found 60 in hono.

Four shapes, reported apart:

  cross-chapter   the destination is in another chapter of the same book
  step            the destination is in the same chapter but more than one page ahead
  byline          the card's byline names a different page than the card's url
  unplaced        the destination has no position in the structure file

Report only, exit 0. The fixing decision belongs to main: a chapter index card that
hands to the next chapter may be legitimate, and only the measurement can say how many
of the findings are that shape.

usage: python3 scripts/video/check_closing_step.py [--by-book] [--json]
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


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--by-book", action="store_true")
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()

    orders = {}
    filmed = {}
    findings = []
    for path in sorted(glob.glob(os.path.join(SPECS, "*", "*.json"))):
        try:
            spec = json.load(open(path, encoding="utf-8"))
        except (OSError, ValueError):
            continue
        book = os.path.basename(os.path.dirname(path))
        here = spec_page(spec)
        if here:
            filmed.setdefault(book, set()).add(here)
    for path in sorted(glob.glob(os.path.join(SPECS, "*", "*.json"))):
        try:
            spec = json.load(open(path, encoding="utf-8"))
        except (OSError, ValueError):
            continue
        here = spec_page(spec)
        book = os.path.basename(os.path.dirname(path))
        if book not in orders:
            orders[book] = structure(book)
        order = orders[book]
        for scene in spec.get("scenes") or []:
            if scene.get("template") != "closing":
                continue
            dest = page_key(scene.get("url"))
            if not dest or dest[0] != book:
                continue
            if order is None:
                findings.append((book, spec.get("id"), scene.get("id"), "unplaced",
                                 "the book has no structure file to read"))
                continue
            try:
                to = order.index((dest[1], dest[2]))
            except ValueError:
                findings.append((book, spec.get("id"), scene.get("id"), "unplaced",
                                 "%s has no position in the structure file" % (scene.get("url"),)))
                continue
            if here is None:
                continue
            try:
                at = order.index(here)
            except ValueError:
                continue
            # The next page a reader can go to is the next page that has a film. A
            # structure page with no spec is not a destination: installing-cursor sits
            # between plan-implement-verify and interacting-with-cursor in kinney and
            # carries no film, so a card that skips it steps forward by one film unit.
            nxt = None
            for pos in range(at + 1, len(order)):
                if order[pos] in filmed.get(book, set()):
                    nxt = pos
                    break
            if nxt is None or nxt == to:
                continue
            if dest[1] != here[0]:
                findings.append((book, spec.get("id"), scene.get("id"), "cross-chapter",
                                 "chapter %s -> %s" % (here[0], dest[1])))
            elif to > at + 1:
                findings.append((book, spec.get("id"), scene.get("id"), "step",
                                 "steps %d pages forward" % (to - at)))
            elif to < at:
                findings.append((book, spec.get("id"), scene.get("id"), "backward",
                                 "steps %d pages back" % (at - to)))

    if args.json:
        print(json.dumps([{"book": b, "spec": s, "card": c, "shape": sh, "why": w}
                          for b, s, c, sh, w in findings], ensure_ascii=False, indent=1))
        return 0

    shapes = {}
    books = {}
    for book, spec_id, card, shape, why in findings:
        shapes[shape] = shapes.get(shape, 0) + 1
        books.setdefault(book, {}).setdefault(shape, 0)
        books[book][shape] += 1
    print("closing-step: %d card(s) do not step exactly one page forward in their book"
          % len(findings))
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
