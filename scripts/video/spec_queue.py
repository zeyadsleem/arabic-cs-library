#!/usr/bin/env python3
"""The queue: specs whose page carries no video row yet.

This is the list a batch is cut from, so its page lookup is the same one the gate
uses - pagemap.row_for_page - and not a second opinion. On 17 December the queue
built its key from the spec's file name while the gate used provenance.page, and
five published films came back looking unpublished; a batch of eight cut from a
wrong key would wire eight rows to pages nobody asked about.

A spec is in the queue when its provenance.page resolves to a route and that route
has no row in src/lib/video-map.json. Specs that name no page, or name a page the
site does not serve, are counted apart: they are not producible, and folding them
into the queue is how a queue stops meaning anything.

    python3 scripts/video/spec_queue.py            # the count, and the first few
    python3 scripts/video/spec_queue.py --list     # every spec in the queue
    python3 scripts/video/spec_queue.py --json     # one object per spec, with its scenes
    python3 scripts/video/spec_queue.py --limit 8  # the batch being cut
"""
import argparse
import glob
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import pagemap  # noqa: E402

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SPECS = os.path.join(REPO, "video", "specs")
MANIFEST = os.path.join(REPO, "src", "lib", "generated", "manifest.json")
LIBRARY = os.path.join(REPO, "content", "library.json")
EXCLUDED = os.path.join(REPO, "video", "sections-without-films.tsv")


def excluded_routes():
    """Pages that will have no film by decision, from video/sections-without-films.tsv."""
    out = {}
    try:
        lines = open(EXCLUDED, encoding="utf-8").read().splitlines()
    except OSError:
        return out
    for line in lines:
        if line.startswith("#") or not line.strip():
            continue
        route, _, reason = line.partition("\t")
        out[route.strip()] = reason.strip()
    return out


def book_card_books():
    """Books whose landing page carries a video card, from content/library.json.

    A book-level card is a real wiring - the SICP overview has played on its landing
    page all along - and counting only the map said it was unwired. fullstack-open-ar
    is the case in hand: its film is wired as a card, its pages live in another repo,
    so it has no route here and no row to add.
    """
    try:
        library = json.load(open(LIBRARY, encoding="utf-8"))
    except (OSError, ValueError):
        return set()
    return {b.get("id") for b in library.get("books", [])
            if isinstance(b.get("video"), dict) and b["video"].get("src")}


def reading_order():
    """Every page in the order a reader meets it, from the manifest's own chapter lists.

    A batch cut in this order produces films whose closing cards point at films that
    already exist or are in the same batch, rather than at pages still to come. A spec
    whose page is not in the manifest sorts last rather than first: it is the one that
    needs a person to look at it.
    """
    order = {}
    try:
        man = json.load(open(MANIFEST, encoding="utf-8"))
    except (OSError, ValueError):
        return order
    for book in man.get("books", []):
        for chapter in book.get("chapters", []):
            for section in chapter.get("sections", []):
                route = "/book/%s/%s/%s/" % (book["id"], chapter.get("key"), section.get("slug"))
                order.setdefault(route, len(order))
    return order


def specs():
    for path in sorted(glob.glob(os.path.join(SPECS, "**", "*.json"), recursive=True)):
        try:
            spec = json.load(open(path, encoding="utf-8"))
        except (OSError, ValueError):
            continue
        yield path, spec


def build_queue():
    rows = pagemap.load_rows()
    queued, no_page, wired, carded = [], [], [], []
    cards = book_card_books()
    for path, spec in specs():
        rel = os.path.relpath(path, REPO)
        page = (spec.get("provenance") or {}).get("page")
        key = pagemap.page_key(page)
        entry = {
            "spec": rel,
            "id": spec.get("id"),
            "page": page,
            "route": key,
            "scenes": [s.get("id") for s in spec.get("scenes", [])
                       if s.get("template") != "closing"],
        }
        book = (entry["id"] or "").split("/")[0]
        if book in cards:
            carded.append(entry)
        elif key is None:
            no_page.append(entry)
        elif pagemap.row_for_page(page, rows) is None:
            queued.append(entry)
        else:
            wired.append(entry)
    skip = excluded_routes()
    excluded = [e for e in queued if e["route"] in skip]
    queued = [e for e in queued if e["route"] not in skip]
    order = reading_order()
    queued.sort(key=lambda e: (order.get(e["route"], len(order)), e["spec"]))
    return queued, no_page, wired, carded, excluded


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--list", action="store_true")
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--limit", type=int, default=0)
    args = ap.parse_args(argv)

    queued, no_page, wired, carded, excluded = build_queue()
    if args.limit:
        queued = queued[: args.limit]
    if args.json:
        print(json.dumps({"queued": queued, "no_page": no_page, "wired": len(wired),
                          "book_card": carded, "excluded": excluded},
                         ensure_ascii=False, indent=2))
        return 0
    if args.list:
        for entry in queued:
            print("%s\t%s\t%s" % (entry["id"], entry["route"], len(entry["scenes"])))
    print("queue: %d spec(s) name a page with no row; %d spec(s) name no page and cannot "
          "be produced; %d spec(s) are wired by their book's landing-page card; "
          "%d spec(s) already have their row; %d page(s) will have no film by decision." %
          (len(queued), len(no_page), len(carded), len(wired), len(excluded)))
    for entry in excluded:
        print("  no film by decision: %s" % entry["route"])
    return 0


if __name__ == "__main__":
    sys.exit(main())
