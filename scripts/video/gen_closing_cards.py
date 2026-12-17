#!/usr/bin/env python3
"""Generate a closing scene for a spec, from tables, or refuse and say why.

The card is five fields and a sentence, and every one of them comes from a table:

  title, title_en   the destination page's own manifest title, split at its brackets
  byline            "القسم <number>" in Arabic-Indic digits, the number taken from
                    the destination's title, never typed
  url               the destination page key
  note              the book's licence line from video/licences.tsv
  narration         «في الصفحة التالية <the destination's Arabic name>.» - the shape
                    main ruled on 17 Dec, with the waw dropped because a clip is
                    watched alone

It refuses, and prints the reason, when any input is missing: no next page in the
chapter (a chapter boundary is a judgement about which chapter the film hands
forward to), a destination title with no section number (an index destination
speaks about the sections it opens, which is one authored sentence), no licence
row for the book, or a title that cannot be split. A generated card that names
the wrong destination reads exactly like a right one, so a refusal is always
cheaper than a guess.

The read-through is per card and not optional: this prints what it would write,
and writes only with --write.

Usage:
    python3 scripts/video/gen_closing_cards.py SPEC [SPEC ...] [--write]
    python3 scripts/video/gen_closing_cards.py --from-list FILE [--write]
"""

from __future__ import annotations

import argparse
import csv
import json
import os
import re
import sys

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
MANIFEST = os.path.join(REPO, "src", "lib", "generated", "manifest.json")
LICENCES = os.path.join(REPO, "video", "licences.tsv")

DIGITS = str.maketrans("0123456789", "٠١٢٣٤٥٦٧٨٩")
TITLE = re.compile(r"^([0-9]+(?:\.[0-9]+)*)\s+(.*?)\s*\((.+)\)\s*$")


def deed_uri(licence_id, deeds):
    """The verified deed URI for a licence id, read from video/licence-deeds.tsv.

    Read, never built: the table carries the URI with the date it was resolved and
    the page title it was read from, so a card prints a URL somebody fetched rather
    than a string assembled from the licence id. An id with no verified row returns
    "", and the caller refuses rather than inventing one.
    """
    return deeds.get((licence_id or "").strip(), "")


def credit_line(row, deeds):
    """The book's credit line with its verified deed URI appended."""
    credit = (row.get("required_credit") or "").strip()
    licence_id = (row.get("licence_id") or "").strip()
    uri = deed_uri(licence_id, deeds)
    if uri and uri not in credit:
        credit = "%s · %s" % (credit, uri) if credit else uri
    # ShareAlike: a derivative must be offered under the same terms, so the card says
    # the translation carries the licence rather than only naming the source's. The id
    # is the row's own and the URI above is the table's, so the sentence cannot drift
    # from the deed it names. Non-SA ids get no statement: attribution is the whole
    # obligation there, and an ND licence forbids the derivative outright.
    if is_sharealike(licence_id):
        statement = "هذه الترجمة مرخّصة بـ %s" % licence_id
        if statement not in credit:
            credit = "%s · %s" % (credit, statement) if credit else statement
    return credit, uri


def is_sharealike(licence_id):
    """True for the CC ids whose ShareAlike term reaches a translation."""
    lid = (licence_id or "").replace(" ", "").upper()
    return "SA" in lid and "ND" not in lid


def load_tables():
    manifest = {}
    order = {}
    with open(MANIFEST, encoding="utf-8") as fh:
        for sec in json.load(fh).get("sections") or []:
            key = (sec["book"], sec["chapter"], sec["slug"])
            manifest[key] = sec.get("title") or ""
            order.setdefault((sec["book"], sec["chapter"]), []).append(sec["slug"])
    deeds = {}
    deeds_path = os.path.join(REPO, "video", "licence-deeds.tsv")
    if os.path.exists(deeds_path):
        with open(deeds_path, encoding="utf-8", newline="") as fh:
            r = csv.reader(fh, delimiter="\t")
            h = next(r)
            for c in r:
                if not c or c[0].startswith("#"):
                    continue
                rec = dict(zip(h, c))
                deeds[(rec.get("licence_id") or "").strip()] = (rec.get("uri") or "").strip()
    licences = {}
    with open(LICENCES, encoding="utf-8", newline="") as fh:
        rows = csv.reader(fh, delimiter="\t")
        header = next(rows)
        for c in rows:
            if not c or c[0].startswith("#"):
                continue
            rec = dict(zip(header, c))
            licences[rec.get("book_slug", "")] = rec
    return manifest, order, licences, deeds


def page_of(doc):
    prov = (doc.get("provenance") or {}).get("page") or ""
    m = re.search(r"content/([^/]+)/([^/.]+)\.md$", prov)
    if not m:
        return None
    book, stem = m.group(1), m.group(2)
    chapter, slug = (stem.split("--", 1) if "--" in stem else (stem, "index"))
    return book, chapter, slug


def plan(spec_path, manifest, order, licences, deeds):
    """Return (scene, None) for a card that resolves, or (None, [reasons])."""
    with open(spec_path, encoding="utf-8") as fh:
        doc = json.load(fh)
    if any(s.get("template") == "closing" for s in doc.get("scenes") or []):
        return None, None  # nothing to do, and not a refusal

    page = page_of(doc)
    if not page:
        return None, ["provenance names no content page"]
    book, chapter, slug = page

    pages = order.get((book, chapter), [])
    if slug not in pages:
        return None, ["the page is not in the manifest's chapter order"]
    i = pages.index(slug)
    if i + 1 >= len(pages):
        return None, ["no next page in the chapter (chapter boundary: the destination is a judgement)"]
    nxt = pages[i + 1]
    title = manifest.get((book, chapter, nxt)) or ""
    if not title:
        return None, ["next page %s carries no title" % nxt]
    m = re.match(r"^([0-9]+(?:\.[0-9]+)*)\s+(.*)$", title)
    if not m:
        return None, ["destination title has no section number (index destination: one authored sentence)"]
    number, rest = m.group(1), m.group(2)
    # The Arabic half is the last balanced bracket group at the end of the title,
    # not the first "(" - a Latin name can carry its own brackets.
    split = None
    for i in range(len(rest) - 1, -1, -1):
        if rest[i] != "(":
            continue
        tail = rest[i:]
        depth = 0
        ok = tail.endswith(")")
        for ch in tail:
            if ch == "(":
                depth += 1
            elif ch == ")":
                depth -= 1
                if depth < 0:
                    ok = False
                    break
        if ok and depth == 0:
            split = i
            break
    if split is None:
        return None, ["destination title has no bracketed Arabic half: %r" % title]
    latin = rest[:split].strip()
    arabic = rest[split + 1:-1].strip()
    if not latin or not arabic:
        return None, ["destination title splits into an empty half: %r" % title]
    # a Latin-only destination ("9.1.3 Die Hard (Die Hard)") has no Arabic half to
    # print, and inventing one is the fault this refuses rather than commits
    if not re.search(r"[\u0600-\u06FF]", arabic):
        return None, ["destination title has no Arabic half: %r" % title]

    if book not in licences:
        return None, ["no licence row for %s in video/licences.tsv" % book]

    scenes = doc.get("scenes") or []
    last = scenes[-1].get("id") if scenes else ""
    prefix = re.sub(r"-p\d+$", "", last or "")
    if not prefix:
        return None, ["cannot derive the scene id prefix"]

    scene = {
        "template": "closing",
        "id": "%s-p%02d" % (prefix, len(scenes) + 1),
        "eyebrow": "التالي",
        "eyebrow_en": "Next",
        "title": arabic,
        "title_en": latin,
        "title_px": 78,
        "byline": "القسم %s" % number.translate(DIGITS).replace(".", "٫"),
        "url": "/book/%s/%s/%s/" % (book, chapter, nxt),
        "note": credit_line(licences[book], deeds)[0],
        "narration": "في الصفحة التالية %s." % arabic,
        "reveal_at": "auto",
        "duration": 12,
    }
    if not (licences[book].get("required_credit") or "").strip():
        return None, ["licence row has no required_credit"]
    if not credit_line(licences[book], deeds)[1]:
        return None, ["no verified deed URI for %r in video/licence-deeds.tsv"
                      % (licences[book].get("licence_id") or "")]
    return scene, None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("specs", nargs="*")
    ap.add_argument("--from-list")
    ap.add_argument("--write", action="store_true")
    args = ap.parse_args()

    paths = list(args.specs)
    if args.from_list:
        with open(args.from_list, encoding="utf-8") as fh:
            paths += [l.strip() for l in fh if l.strip()]
    if not paths:
        ap.error("give at least one spec, or --from-list")

    manifest, order, licences, deeds = load_tables()
    made, refused, skipped = [], [], 0
    for path in paths:
        scene, reasons = plan(path, manifest, order, licences, deeds)
        if scene is None:
            if reasons:
                refused.append((path, reasons))
            else:
                skipped += 1
            continue
        made.append((path, scene))
        if args.write:
            with open(path, encoding="utf-8") as fh:
                doc = json.load(fh)
            doc.setdefault("scenes", []).append(scene)
            with open(path, "w", encoding="utf-8") as fh:
                json.dump(doc, fh, ensure_ascii=False, indent=2)
                fh.write("\n")

    print("gen_closing_cards: %d card(s) %s, %d refused, %d already had one"
          % (len(made), "written" if args.write else "would be written", len(refused), skipped))
    for path, scene in made:
        print("  %s" % os.path.relpath(path, REPO))
        print("     -> %s  %s" % (scene["url"], scene["title"]))
        print("     %s | %s" % (scene["byline"], scene["narration"]))
    for path, reasons in refused:
        print("  %s" % os.path.relpath(path, REPO))
        for r in reasons:
            print("     - %s" % r)
    return 1 if refused and not made else 0


if __name__ == "__main__":
    sys.exit(main())
