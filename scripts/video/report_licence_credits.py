#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Write video/licence-credit-queue.tsv: cards whose credit the register does not cover.

The licence gate fails a card that does not print its book's required credit, and
video/licence-wave-budget.tsv holds the ones already ruled on and owed a re-cut. A
budget is a way of not failing, and a budget nobody counts becomes a permanent
allowance: 27 of use-the-index-luke's 38 cards sit in it. This writes the queue so
the allowance is a number that can only be worked down.

One row per spec whose closing note the register does not cover, published films
first. Columns:

  spec             path under video/specs
  page             the page the spec names in provenance
  published        yes when the page has a video-map row with a src
  reconstructed    the spec's provenance.reconstructed, or empty
  budgeted         yes when the card is in video/licence-wave-budget.tsv,
                   excepted when it is in video/licence-exceptions.tsv instead,
                   no when neither
  required_credit  the register's credit for the book
  note_on_card     the note the card actually prints

The predicates are the gate's own (credit_key, MARKER, licence_rows, load_budget),
imported rather than re-derived, so this file and check_licence_per_video.py cannot
disagree about which cards are uncovered.

  python3 scripts/video/report_licence_credits.py            # write the file
  python3 scripts/video/report_licence_credits.py --check    # exit 1 if it is stale
"""

from __future__ import annotations

import argparse
import glob
import json
import os
import sys

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(REPO, "scripts", "video"))

import check_licence_per_video as gate  # noqa: E402  (path set above)
import pagemap  # noqa: E402

OUT = os.path.join(REPO, "video", "licence-credit-queue.tsv")
HEADER = ["spec", "page", "published", "reconstructed", "budgeted",
          "required_credit", "note_on_card"]


def rows():
    with open(os.path.join(REPO, "src/lib/video-map.json"), encoding="utf-8") as handle:
        videos = json.load(handle)["videos"]
    licences = gate.licence_rows()
    budget = gate.load_budget()
    recorded = gate.load_recorded()
    out = []
    for path in sorted(glob.glob(os.path.join(REPO, "video/specs/**/*.json"), recursive=True)):
        try:
            with open(path, encoding="utf-8") as handle:
                spec = json.load(handle)
        except (OSError, ValueError):
            continue
        closing = [s for s in spec.get("scenes") or [] if s.get("template") == "closing"]
        if not closing:
            continue
        book = os.path.basename(os.path.dirname(path))
        row = licences.get(book) or {}
        required = gate.norm(row.get("required_credit") or "")
        if not required:
            continue
        note = gate.norm(closing[-1].get("note") or "")
        if gate.credit_key(required) in gate.credit_key(note):
            continue
        page = (spec.get("provenance") or {}).get("page") or ""
        video = videos.get(pagemap.page_key(page)) or {}
        card_id = (closing[-1].get("id") or "").strip()
        out.append({
            "spec": os.path.relpath(path, REPO).split(os.sep, 2)[2],
            "page": page,
            "published": "yes" if (video.get("src") or "").strip() else "no",
            "reconstructed": (spec.get("provenance") or {}).get("reconstructed") or "",
            "budgeted": ("yes" if (book, card_id) in budget
                         else "excepted" if (book, card_id, "credit") in recorded
                         else "no"),
            "required_credit": required,
            "note_on_card": note,
        })
    out.sort(key=lambda r: (r["published"] != "yes", r["spec"]))
    return out


def render(rows_):
    lines = ["\t".join(HEADER)]
    for row in rows_:
        lines.append("\t".join(str(row[column]).replace("\t", " ") for column in HEADER))
    return "\n".join(lines) + "\n"


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true",
                        help="do not write; exit 1 when the committed file is stale")
    parser.add_argument("--out", default=OUT)
    args = parser.parse_args()
    rows_ = rows()
    text = render(rows_)
    published = sum(1 for r in rows_ if r["published"] == "yes")
    budgeted = sum(1 for r in rows_ if r["budgeted"] == "yes")
    if args.check:
        try:
            with open(args.out, encoding="utf-8") as handle:
                current = handle.read()
        except OSError:
            current = None
        if current != text:
            print(f"licence-credit-queue: {args.out} is stale; re-run without --check",
                  file=sys.stderr)
            return 1
        print(f"licence-credit-queue: {len(rows_)} spec(s), {published} published, "
              f"{budgeted} still budgeted, file is current")
        return 0
    with open(args.out, "w", encoding="utf-8") as handle:
        handle.write(text)
    print(f"licence-credit-queue: {len(rows_)} spec(s), {published} published, "
          f"{budgeted} still budgeted; wrote {os.path.relpath(args.out, REPO)}",
          file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())
