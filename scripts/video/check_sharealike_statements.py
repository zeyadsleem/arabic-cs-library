#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every closing card in a ShareAlike book states that the translation carries the licence.

A CC BY-SA or BY-NC-SA work requires a derivative to be offered under the same terms, so a
card that names the source licence, prints its URI and never says the Arabic translation
carries it states a licence it does not fully state. gen_closing_cards.credit_line appends
that sentence - "هذه الترجمة مرخّصة بـ <licence_id>" - with the id from the book's row in
video/licences.tsv and the URI from video/licence-deeds.tsv, so the sentence cannot drift
from the deed it names. This refuses a card that lacks it.

video/sharealike-unrecut.tsv is the part that is not a failure yet. On 20 Dec 307 closing
cards were rewritten to carry the sentence, because it is derived from the register rather
than authored. 201 of those cards belong to films that are already served; those films were
built from the older specs and print the credit without the statement, which is correct for
what they were built from. The spec moving ahead of its film is what every re-cut does, so it
belongs on a queue with a count, not on a red build. Each line names the served object's
digest when the line was written:

  * the digest still matches  -> the film has not been re-cut; still queued, not a failure;
  * the digest has changed    -> the film was re-cut and its line is stale; this fails, so
                                 the file can only shrink;
  * the row is gone           -> the line names a film that is no longer served; fails.

The sentence is derived, and translation_line stays the hand-kept column for a book that
needs an extra sentence of its own (use-the-index-luke's "هذه ترجمة عربية غير رسمية"). Writing
the ShareAlike statement into translation_line would make an empty row a lie and freeze the
sentence against a licence change.

    python3 scripts/video/check_sharealike_statements.py
"""

from __future__ import annotations

import csv
import glob
import json
import os
import sys
from collections import Counter

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TABLE = os.path.join(REPO, "video", "licences.tsv")
QUEUE = os.path.join(REPO, "video", "sharealike-unrecut.tsv")
MAP = os.path.join(REPO, "src", "lib", "video-map.json")


def is_sharealike(licence_id):
    """The ids whose ShareAlike term reaches a translation."""
    lid = (licence_id or "").replace(" ", "").upper()
    return "SA" in lid and "ND" not in lid


def load_rows():
    with open(TABLE, encoding="utf-8", newline="") as handle:
        return {r["book_slug"]: r for r in csv.DictReader(handle, delimiter="\t")}


def load_queue():
    rows = []
    if not os.path.exists(QUEUE):
        return rows
    with open(QUEUE, encoding="utf-8") as handle:
        lines = [l for l in handle if not l.startswith("#")]
    for rec in csv.DictReader(lines, delimiter="\t"):
        if rec.get("book"):
            rows.append(rec)
    return rows


def main():
    rows = load_rows()
    videos = json.load(open(MAP, encoding="utf-8"))["videos"]
    queue = load_queue()
    queued = {(r["spec"], r["page"]): r for r in queue}

    cards = 0
    missing = []
    for path in sorted(glob.glob(os.path.join(REPO, "video/specs/**/*.json"), recursive=True)):
        spec = json.load(open(path, encoding="utf-8"))
        book = spec.get("book") or ""
        row = rows.get(book)
        if not row or not is_sharealike(row.get("licence_id")):
            continue
        rel = os.path.relpath(path, REPO)
        page = os.path.basename(spec["provenance"]["page"])[:-3]
        key = "/book/%s/%s/" % (book, "/".join(page.split("--")))
        statement = "هذه الترجمة مرخّصة بـ (%s)" % (row.get("licence_id") or "").strip()
        for scene in spec.get("scenes") or []:
            if scene.get("template") != "closing":
                continue
            cards += 1
            if statement not in (scene.get("note") or ""):
                missing.append((rel, key, scene.get("id") or ""))

    # A card that lacks the statement always fails. The queue is about the served film, not
    # about the spec: a queued line says the film was built before the sentence existed, and
    # it never licenses the spec to omit it again.
    problems = ["%s: card %s prints no ShareAlike statement" % (rel, sid)
                for rel, key, sid in missing]

    still = Counter()
    stale = []
    for rec in queue:
        spec_path = os.path.join(REPO, rec["spec"])
        if not os.path.exists(spec_path):
            stale.append("%s: queued line names a spec that is not in the tree" % rec["spec"])
            continue
        video = videos.get(rec["page"])
        if not video:
            stale.append("%s: queued line names a page with no video row" % rec["page"])
            continue
        now = video.get("sha256") or ""
        if now and now == rec["film_sha256"]:
            still[rec["book"]] += 1
        else:
            stale.append("%s: the film was re-cut (%s -> %s); drop the line" % (
                rec["page"], rec["film_sha256"][:12], (now or "none")[:12]))

    total_still = sum(still.values())
    print("sharealike: %d closing card(s) in %d book(s), %d without the statement" % (
        cards, sum(1 for r in rows.values() if is_sharealike(r.get("licence_id"))), len(missing)))
    print("queue: %d served film(s) built before the statement, %d still unre-cut, %d line(s) stale" % (
        len(queue), total_still, len(stale)))
    if still:
        print("  still unre-cut by book: " + ", ".join(
            "%s %d" % (b, n) for b, n in still.most_common()))
    if problems or stale:
        for p in problems + stale:
            print("  " + p)
        return 1
    print("every ShareAlike card states it, and every queued film is still the one that was queued")
    return 0


if __name__ == "__main__":
    sys.exit(main())
