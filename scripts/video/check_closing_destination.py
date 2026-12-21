#!/usr/bin/env python3
"""Every closing card sends the reader somewhere else.

The census that found six films ending without a closing card also found a card that
exists and does not conform: hono/getting-started/basic's pointed back at the chapter
index the page already sits under. "A card at the end" is not the property; a card that
names a page the reader has not just finished is.

Three ways a destination fails:

  none      the card names no page at all, so it is a credit line with no way onward
  itself    it names the page it ends, which is a loop
  parent    it names the chapter index above the page, which is the way back, not on

Read from the specs, so it costs nothing and needs no frame: the licence gates already
read every closing card's credit, and this is the third question - where it points.

The fourth question is the one this check did not ask until 21 Dec: does the page it
points at exist. For a day its green meant "none of the three shapes" and was read as
"every destination resolves"; go-faq's card named /book/go-style/index/, which the site
does not build - the manifest's section is (go-style, index, index) - and this check
passed it while check_spec rejected it. A shape check that never resolves a page cannot
catch a dead link, and a green from it is not evidence about one.

So the page set is now the build's own manifest, the same one check_spec reads and the
same one the site's links are keyed from. Without it the check refuses to report a pass:
a comparison against no page set is not a pass, it is a check that did not run.
"""

import argparse
import glob
import json
import os
import re
import sys

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


def page_key(provenance_page):
    p = provenance_page or ""
    if p.startswith("content/"):
        p = p[8:]
    if p.endswith(".md"):
        p = p[:-3]
    return "/book/" + p.replace("--", "/").strip("/") + "/"


PAGE_URL = re.compile(r"^/book/([^/]+)/([^/]+)/([^/]+)/$")
BOOK_URL = re.compile(r"^/book/([^/]+)/$")
MANIFEST = os.path.join(REPO, "src", "lib", "generated", "manifest.json")


def load_pages():
    """The build's own page set: the (book, chapter, slug) triples the site emits.

    Read from the generated manifest rather than from the content tree, because the
    manifest is what the site's links and the video map are keyed from - check_spec
    makes the same choice for the same reason.
    """
    manifest = json.load(open(MANIFEST, encoding="utf-8"))
    pages = {(s.get("book"), s.get("chapter"), s.get("slug"))
             for s in manifest.get("sections") or []}
    books = {b.get("id") for b in manifest.get("books") or []}
    return pages, books


def resolves(url, pages, books):
    """Whether the site builds the page this url names. Off-site links are not ours."""
    if not url.startswith("/"):
        return True
    u = url if url.endswith("/") else url + "/"
    m = PAGE_URL.match(u)
    if m and tuple(m.groups()) in pages:
        return True
    b = BOOK_URL.match(u)
    return bool(b and b.group(1) in books)


def destination_problems(page, url, pages=None, books=None):
    """Why a closing card's destination is not a way onward, or []."""
    url = (url or "").strip()
    if not url:
        return ["names no page"]
    if url.rstrip("/") == page.rstrip("/"):
        return ["names the page it ends"]
    parts = page.strip("/").split("/")
    if len(parts) >= 4:
        # The chapter index above a section is either the bare parent or its index/ -
        # hono/getting-started/basic sits under hono/getting-started/index/, and a card
        # aimed there is the way back, not on.
        above = "/" + "/".join(parts[:-1]) + "/"
        for parent in (above, above + "index/"):
            if url.rstrip("/") == parent.rstrip("/"):
                return ["names the chapter index above the page (%s)" % parent]
    if pages is not None and not resolves(url, pages, books or set()):
        return ["names no page the site builds"]
    return []


def url_shape(url):
    """The shape a closing url is written in: "trailing", "bare", or "" when it is not ours."""
    u = (url or "").strip()
    if not u.startswith("/book/"):
        return ""
    return "trailing" if u.endswith("/") else "bare"


def book_shape_problems(rows):
    """Books that print their closing urls in more than one shape.

    A closing url renders as a path line on a card, so its shape is visible to a
    reader. The rule is not that one shape is right library-wide - aosabook's house
    shape carries the trailing slash and every card in that book prints it - but that
    a book is consistent with itself.

    A split book FAILS. It is not judged against its majority: taking a plurality as
    the house shape would quietly rewrite a genuinely split book's minority cards to
    match whichever side happened to be larger, and the split is the thing worth
    knowing about. The line names every shape in the book and how many cards print it.

    Two cases are counted and printed rather than failed, because neither is a
    disagreement and both are cases where a per-book rule has nothing to compare
    against: a book whose cards print no url at all, and a book with a single card.
    Printing them is the point - a rule that passes everything because it had nothing
    to look at is the failure mode this check exists to avoid, and a silent pass is
    how it would happen.

    rows: (spec path, book, scene id, url).
    """
    from collections import Counter
    by_book = {}
    for path, book, sid, url in rows:
        if not book:
            continue
        by_book.setdefault(book, []).append((url_shape(url), path, sid, url))
    problems, lone, silent = [], [], []
    for book, items in sorted(by_book.items()):
        shapes = Counter(shape for shape, _p, _s, _u in items if shape)
        if not shapes:
            silent.append(book)
            continue
        if len(shapes) == 1:
            if sum(shapes.values()) == 1:
                lone.append(book)
            continue
        problems.append("%s: its %d closing card(s) print %s - a book is consistent with itself, "
                        "and a split is reconciled rather than outvoted"
                        % (book, sum(shapes.values()),
                           ", ".join("%d %s" % (n, shape) for shape, n in shapes.most_common())))
    return problems, lone, silent


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--specs", default=os.path.join(REPO, "video", "specs"))
    args = ap.parse_args(argv)
    if not os.path.exists(MANIFEST):
        print("no manifest at %s: compared nothing. This is not a pass." % MANIFEST)
        return 2
    pages, books = load_pages()
    cards, bad, shape_rows = 0, [], []
    for path in sorted(glob.glob(os.path.join(args.specs, "**", "*.json"), recursive=True)):
        try:
            with open(path, encoding="utf-8") as fh:
                spec = json.load(fh)
        except ValueError as exc:
            print("cannot read %s: %s" % (path, exc))
            bad.append((path, "", ["unreadable spec"]))
            continue
        page = page_key((spec.get("provenance") or {}).get("page"))
        for scene in spec.get("scenes") or []:
            if scene.get("template") != "closing":
                continue
            cards += 1
            shape_rows.append((path, (spec.get("book") or ""), scene.get("id", "?"), scene.get("url")))
            why = destination_problems(page, scene.get("url"), pages, books)
            if why:
                bad.append((os.path.relpath(path, REPO), page, why))
    shape_problems, lone, silent = book_shape_problems(shape_rows)
    books = {book for _p, book, _s, _u in shape_rows if book}
    print("closing-url shape: %d book(s) read, %d print one shape, %d split and failing; "
          "%d with a single card and nothing to compare against, %d printing no url at all"
          % (len(books), len(books) - len(shape_problems) - len(lone) - len(silent),
             len(shape_problems), len(lone), len(silent)))
    for line in shape_problems:
        print("  - " + line)
    print("closing cards read: %d; destinations that are not a way onward: %d" % (cards, len(bad)))
    for path, page, why in bad:
        print("  %-58s %-46s %s" % (path, page, why[0]))
    return 1 if (bad or shape_problems) else 0


if __name__ == "__main__":
    sys.exit(main())
