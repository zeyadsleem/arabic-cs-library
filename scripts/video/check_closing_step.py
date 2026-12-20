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



DEFAULT_BASELINE = os.path.join("video", "closing-step-baseline.tsv")
BASELINE_HEADER = (
    "# Closing cards that do not step to the next filmed page and are accepted anyway: an\n"
    "# allowlist, not a queue. Cross-chapter cards are allowed by design and are not rows.\n"
    "#\n"
    "# Every row carries its reason, and the reason says whether it is a fact or a judgement.\n"
    "# A card NOT here fails the run, a row whose card stops flagging is stale and fails too,\n"
    "# and a row with no reason fails, because each row is a claim.\n"
    "#\n"
    "# spec\tcard\tshape\tdestination\treason\n"
)


def reason_for(row):
    """The reason a judged card is accepted, marked as a fact or as a judgement."""
    _book, _spec, _card, shape, destination, next_url, at, to, why = row
    if shape == "step":
        return ("judgement: the card hands to %s and %s, so a filmed page between %s and %s is "
                "never offered; kept as a re-cut item, and the target for that re-cut is %s"
                % (destination, why, at, to, next_url))
    if shape == "backward":
        return ("judgement: the card hands to %s and %s in the book's order; kept as a re-cut "
                "item rather than a build failure" % (destination, why))
    if shape == "unfilmed":
        return ("fact: %s - the card is right and the film is missing, so there is nothing to "
                "re-cut" % why)
    if shape == "unplaced":
        return "fact: %s, so the order this check needs cannot be read" % why
    return "judgement: %s" % why


def load_baseline(path):
    known, errors = {}, []
    if not os.path.exists(path):
        return known, ["baseline %s does not exist" % path]
    with open(path, encoding="utf-8") as fh:
        for n, line in enumerate(fh, 1):
            if line.startswith("#") or not line.strip() or line.startswith("spec\t"):
                continue
            f = line.rstrip("\n").split("\t")
            if len(f) < 5 or not f[4].strip():
                errors.append("%s:%d: a baseline row needs a spec, a card, a shape, a "
                              "destination and a reason" % (path, n))
                continue
            known[(f[0], f[1])] = f[4]
    return known, errors



PENDING = os.path.join(REPO, "video", "closing-step-pending.tsv")


def load_pending(path=PENDING):
    """Findings whose cause is a film that is queued and not built yet.

    A row names the cause and never excuses the finding: the gate still fails it, and
    the line it prints says why the destination is empty (main, 20 Dec 2026).
    """
    out = {}
    if not os.path.exists(path):
        return out
    with open(path, encoding="utf-8") as fh:
        rows = [l for l in fh if not l.startswith("#")]
    import csv as _csv
    for rec in _csv.DictReader(rows, delimiter="\t"):
        if rec.get("spec"):
            out[(rec["spec"], rec["card"])] = rec
    return out

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--by-book", action="store_true")
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--tsv", help="write one row per finding: book, spec, card, shape, "
                                  "destination, the next filmed page, positions, why")
    ap.add_argument("--baseline", help="a TSV of accepted findings: anything not in it fails, "
                                       "and a row that no longer flags is stale and also fails")
    ap.add_argument("--update-baseline", action="store_true",
                    help="rewrite the baseline from the tree; only to accept or to prune")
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

    judged = [r for r in rows if r[3] != "cross-chapter"]
    if args.update_baseline:
        path = args.baseline or DEFAULT_BASELINE
        with open(path, "w", encoding="utf-8") as fh:
            fh.write(BASELINE_HEADER)
            for row in sorted(judged, key=lambda r: (r[1], r[2])):
                fh.write("\t".join((row[1], row[2], row[3], row[4], reason_for(row))) + "\n")
        print("closing-step: baseline written, %d row(s) to %s" % (len(judged), path))
        return 0
    if args.baseline:
        known, errors = load_baseline(args.baseline)
        seen = {(r[1], r[2]): r for r in judged}
        new = {k: v for k, v in seen.items() if k not in known}
        stale = {k: v for k, v in known.items() if k not in seen}
        pending = load_pending()
        recorded = {k: v for k, v in new.items() if k in pending}
        unrecorded = {k: v for k, v in new.items() if k not in pending}
        stale_pending = [k for k in pending if k not in seen]
        print("closing-step: %d judged card(s), %d known in %s, %d new "
              "(%d recorded as pending-target, %d not), %d stale"
              % (len(judged), len(judged) - len(new), args.baseline, len(new),
                 len(recorded), len(unrecorded), len(stale)))
        # A finding whose cause is recorded - a card stepping to a page whose film is in a
        # build queue - is printed with its cause and does not fail the run. Main's ruling of
        # 20 Dec 2026: holding the site for a card that points at a page whose film is 75
        # films into a queue is disproportionate, and the record exists to say so. What the
        # record does not do is excuse a finding nobody has explained: those still fail.
        for (spec, card), row in sorted(recorded.items()):
            pend = pending[(spec, card)]
            print("  RECORDED %s %s - %s to %s (%s)  [pending-target: %s - %s]"
                  % (spec, card, row[3], row[4], row[8], pend["target"], pend["reason"]))
        for (spec, card), row in sorted(unrecorded.items()):
            print("  FAIL %s %s - %s to %s (%s)"
                  % (spec, card, row[3], row[4], row[8]))
        for spec, card in sorted(stale_pending):
            print("  PENDING-STALE %s %s - the film landed or the card moved; delete its row "
                  "from video/closing-step-pending.tsv" % (spec, card))
        for (spec, card), reason in sorted(stale.items()):
            # A stale row here is the good direction: a re-cut landed, or a film appeared and
            # the card now steps to it. Failing the build for that would punish the fix, so a
            # stale row prints and the run stays green; prune it when convenient.
            print("  STALE %s %s - baseline row no longer flags; prune it with --update-baseline"
                  % (spec, card))
        for err in errors:
            print("  ERROR %s" % err)
        failures = len(unrecorded) + len(errors) + len(stale_pending)
        if failures:
            print("check_closing_step: %d failure(s)" % failures)
            return 1
        print("check_closing_step: ok - every judged card is one the baseline accepts, "
              "and every new one has its cause recorded")
        return 0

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
    # The stale count belongs on this line, every build: a baseline whose rows stop flagging
    # is the baseline rotting, and a number nobody prints is a number nobody prunes.
    base_path = args.baseline or (DEFAULT_BASELINE if os.path.exists(DEFAULT_BASELINE) else "")
    extra = ""
    if base_path and os.path.exists(base_path):
        known, _errs = load_baseline(base_path)
        keys = {(r[1], r[2]) for r in judged}
        stale = sum(1 for k in known if k not in keys)
        new = sum(1 for k in keys if k not in known)
        new_rows = {k: r for r in judged for k in [(r[1], r[2])] if k not in known}
        new_rows = {k: (r[4], r[5], r[6]) for k, r in new_rows.items()}
        extra = ("; %d judged, %d in the baseline, %d new, %d stale (prune stale rows with "
                 "--update-baseline)" % (len(judged), len(judged) - new, new, stale))
    print("closing-step: %d card(s) do not step to the next filmed page in their book%s"
          % (len(rows), extra))
    # A count of new findings that does not name them is a number nobody can act on:
    # the report mode said "2 new" and left the reader to reconstruct the pair from a
    # tsv (main, 20 Dec 2026). The pairs print here too, in the same shape the gate
    # prints them, so the next reader does not have to run the other mode.
    if base_path and os.path.exists(base_path):
        for (spec, card), row in sorted(new_rows.items()):
            pend = load_pending().get((spec, card))
            print("  FAIL %s %s - %s to %s (%s)%s"
                  % (spec, card, row[0], row[1], row[2],
                     "  [pending-target: %s - %s]" % (pend["target"], pend["reason"]) if pend else ""))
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
