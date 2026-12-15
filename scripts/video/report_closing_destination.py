#!/usr/bin/env python3
"""Report every closing card whose destination is not the page after its own.

A closing card names where a reader goes next. Two things can be wrong with it
and until now nothing read either against the site: the destination can point at
a page that is not the immediate next one (backward, or forward but skipping),
and the byline above it can carry a video ordinal where a part number belongs.

The page order is not inferred from file names. It comes from the chapter index's
own contents list, in link order, and from the manifest's chapter order, exactly
as check_closing_forward reads it. File names are opaque on purpose: in
mathematics ch15 the part numbers in the names do not follow reading order.

This is a report, not a gate: it exits 0 unless --strict is given. The point is
to size the defect before anything goes red, because on the cards read so far it
touches a large fraction of the library.

Usage:
  python3 scripts/video/report_closing_destination.py            # summary + findings
  python3 scripts/video/report_closing_destination.py --book mathematics-for-cs
  python3 scripts/video/report_closing_destination.py --strict   # exit 1 on findings
"""
import argparse
import glob
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import check_closing_forward as forward  # noqa: E402

REPO = forward.REPO
SPECS = forward.SPECS

# A byline that counts videos rather than parts: الفيديو الرابع, الفيلم الرابع,
# الفيديو الخامس عشر, or a Latin "video 4". A part byline counts parts and
# names a chapter, which is what a reader needs.
ORDINAL = re.compile(r"(?:الفيديو|الفيلم)\s+\S+|video\s+\d+", re.IGNORECASE)


def page_route(parts):
    return "/book/%s/%s/%s/" % parts


ORDER_DISAGREEMENTS = []


def order_for(parts, cache):
    """(list of routes in reading order, index of this page in it, next route).

    The site's own order is the manifest's: getPrevNext in src/lib/content.js walks
    manifest.sections and takes the neighbour. So that is the order a card has to
    match, and the markdown chapter index is only a second opinion. Where the two
    disagree the disagreement is recorded and the manifest wins, because a card
    that matches the manifest matches what a reader's next control does.
    """
    book, chapter, slug = parts
    if book not in cache:
        keys, sections = forward.chapter_orders(book)
        order = []
        for key in keys:
            slugs = sections.get(key) or []
            index_route = "/book/%s/%s/index/" % (book, key)
            if "index" not in slugs:
                order.append(index_route)
            for s in slugs:
                order.append("/book/%s/%s/%s/" % (book, key, s))
            listed = forward.chapter_order_from_index(book, key)
            if listed and listed != slugs:
                ORDER_DISAGREEMENTS.append((book, key, listed, slugs))
        cache[book] = order
    order = cache[book]
    route = page_route(parts)
    if route not in order:
        return order, None, None
    i = order.index(route)
    nxt = order[i + 1] if i + 1 < len(order) else None
    return order, i, nxt


def findings(only_book=None):
    cache = {}
    out = []
    for path in sorted(glob.glob(os.path.join(SPECS, "**", "*.json"), recursive=True)):
        spec = json.load(open(path, encoding="utf-8"))
        book = spec.get("book") or ""
        if only_book and book != only_book:
            continue
        parts = forward.page_parts(spec)
        closings = [s for s in spec.get("scenes", []) if s.get("template") == "closing"]
        if not parts or not closings:
            continue
        card = closings[-1]
        url = (card.get("url") or "").strip()
        byline = (card.get("byline") or "").strip()
        order, at, nxt = order_for(parts, cache)
        row = {"book": book, "page": page_route(parts), "spec": os.path.relpath(path, REPO),
               "url": url, "byline": byline, "at": at, "next": nxt, "order": len(order)}
        if at is None:
            row["verdict"] = "not-in-order"
        elif not url:
            row["verdict"] = "no-destination"
        elif url.rstrip("/") == page_route(parts).rstrip("/"):
            row["verdict"] = "self"
        elif nxt and url.rstrip("/") == nxt.rstrip("/"):
            row["verdict"] = "next"
        elif url in order and order.index(url) < at:
            row["verdict"] = "backward"
        elif url in order:
            row["verdict"] = "skips"
        else:
            row["verdict"] = "outside-book"
        if ORDINAL.search(byline):
            row["ordinal"] = True
        out.append(row)
    return out


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--book", default="")
    ap.add_argument("--strict", action="store_true")
    ap.add_argument("--list", default="skips,backward,self,no-destination,not-in-order",
                    help="verdicts to list (comma separated); 'next' lists the sound ones")
    args = ap.parse_args(argv)

    rows = findings(args.book or None)
    counts = {}
    for r in rows:
        counts[r["verdict"]] = counts.get(r["verdict"], 0) + 1
    print("closing destinations read against the page order: %d card(s) with a spec and a page"
          % len(rows))
    for k in ("next", "skips", "backward", "self", "no-destination", "outside-book", "not-in-order"):
        if k in counts:
            print("  %-14s %4d" % (k, counts[k]))
    ordinals = [r for r in rows if r.get("ordinal")]
    print("  %-14s %4d  byline counts videos instead of parts" % ("ordinal", len(ordinals)))

    by_book = {}
    for r in rows:
        if r["verdict"] != "next":
            by_book[r["book"]] = by_book.get(r["book"], 0) + 1
    if by_book:
        print("\nnot the immediate next page, by book:")
        for book, n in sorted(by_book.items(), key=lambda kv: -kv[1]):
            print("  %-28s %4d" % (book, n))

    show = set(args.list.split(","))
    listed = [r for r in rows if r["verdict"] in show]
    if listed:
        print("\nfindings:")
        for r in listed:
            print("  %-12s %s\n      card -> %s\n      order says -> %s"
                  % (r["verdict"], r["page"], r["url"] or "(nothing)", r["next"] or "(end of book)"))
    if ordinals:
        print("\nordinal bylines:")
        for r in ordinals:
            print("  %s\n      %s" % (r["page"], r["byline"]))
    if ORDER_DISAGREEMENTS:
        print("\nchapters where the markdown contents list and the manifest disagree "
              "(the manifest is what the site's next control walks):")
        for book, chapter, listed, manifest in ORDER_DISAGREEMENTS:
            print("  %s/%s" % (book, chapter))
            print("    markdown: %s" % ", ".join(listed))
            print("    manifest: %s" % ", ".join(manifest))
    if args.strict and (counts.get("skips") or counts.get("backward") or counts.get("self")
                        or counts.get("no-destination")):
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
