"""Derive video/book-credits.tsv from the tables that already exist.

A description's credit line is author-only, and the book name lives in its own
field. Both parts come from tables rather than from someone remembering to add a
row: the book set is every book the video map carries a film for, the credit is
the author part of that book's required_credit in video/licences.tsv, and the
label is the book's own title from content/library.json.

Three things the derivation cannot decide for itself:

* required_credit sometimes carries the book's subtitle before the authors
  ("Hono — إطار العمل للويب على معايير الويب — Yusuke Wada …"), so the credit is
  the text after the LAST dash that is not inside parentheses. That keeps
  "Use The Index, Luke — ⁦use-the-index-luke.com⁩ (كل الحقوق محفوظة — Markus Winand)"
  from splitting at the dash inside its parentheses.
* a book whose source states no licence has no licence URL, and its credit says so.
* a book the channel already publishes has a label fixed by those films; those
  rows are pinned in video/book-credits-overrides.tsv with the reason, and the
  generator refuses to overwrite them.

Run from the repo root: python3 -m scripts.video.derive_book_credits [--write]
"""

import argparse
import csv
import json
import re
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[2]
MAP = REPO_ROOT / "src" / "lib" / "video-map.json"
LIBRARY = REPO_ROOT / "content" / "library.json"
LICENCES = REPO_ROOT / "video" / "licences.tsv"
OUT = REPO_ROOT / "video" / "book-credits.tsv"
OVERRIDES = REPO_ROOT / "video" / "book-credits-overrides.tsv"

TRANSLATION = " · الترجمة العربية"
BIDI_OPEN = "\u2066"


def licence_url(licence_id):
    if licence_id.startswith("CC "):
        body = licence_id[3:].strip()
        parts = body.split()
        kind = parts[0].lower().replace("_", "-")
        version = parts[1] if len(parts) > 1 else ""
        jurisdiction = parts[2].lower() if len(parts) > 2 else ""
        url = f"https://creativecommons.org/licenses/{kind}/{version}/"
        if jurisdiction:
            url += f"{jurisdiction}/"
        return url
    if licence_id == "MIT":
        return "https://opensource.org/licenses/MIT"
    if licence_id == "BSD-3-Clause":
        return "https://opensource.org/licenses/BSD-3-Clause"
    return ""


def core_name(label):
    label = label.strip()
    return label[2:] if label.startswith("ال") else label


NO_LICENCE_CREDIT = "المصدر لا يذكر ترخيصًا"


def author_credit(required_credit, book_label=None, licence_id=None):
    """The author-and-licence part of a required_credit string."""
    head = required_credit
    for marker in (TRANSLATION, f" · {BIDI_OPEN}"):
        if marker in head:
            head = head.split(marker)[0]
    depth = 0
    cut = None
    index = 0
    while index < len(head):
        char = head[index]
        if char == "(":
            depth += 1
        elif char == ")":
            depth = max(0, depth - 1)
        elif char == "—" and depth == 0:
            cut = index
        index += 1
    if cut is None:
        return head.strip()
    return head[cut + 1:].strip()


def credit_for(required_credit, book_label, licence_id):
    """The credit a description prints, falling back to the no-licence line.

    A book whose source states no licence and whose required_credit has no
    author-only part (it begins with the book name and carries no dash) has
    nothing to take. That is a data problem, not a rights one: the credit says
    the source states no licence, the way the kinney row already does, and the
    film can still be described.
    """
    credit = author_credit(required_credit)
    if licence_id == "none stated" and (credit == required_credit.strip()
                                        or (book_label and core_name(book_label) in credit)):
        return NO_LICENCE_CREDIT
    return credit


def book_labels():
    data = json.loads(LIBRARY.read_text(encoding="utf-8"))
    labels = {}
    for book in data["books"]:
        title = book.get("title", "").strip()
        if " — الترجمة" in title:
            title = title.split(" — الترجمة")[0].strip()
        labels[book["id"]] = title
    return labels


def books_in_map():
    videos = json.loads(MAP.read_text(encoding="utf-8"))["videos"]
    books = {}
    for path in videos:
        parts = [p for p in path.split("/") if p]
        if len(parts) > 1 and parts[0] == "book":
            books[parts[1]] = books.get(parts[1], 0) + 1
    return books


def load_overrides():
    rows = {}
    if not OVERRIDES.exists():
        return rows
    with open(OVERRIDES, encoding="utf-8") as handle:
        for row in csv.DictReader(handle, delimiter="\t"):
            rows[row["book_slug"]] = row
    return rows


def derive():
    licences = {}
    with open(LICENCES, encoding="utf-8") as handle:
        for row in csv.DictReader(handle, delimiter="\t"):
            licences[row["book_slug"]] = row
    labels = book_labels()
    overrides = load_overrides()
    books = books_in_map()
    rows = []
    missing = []
    for slug in sorted(books):
        licence = licences.get(slug)
        if licence is None:
            missing.append(slug)
            continue
        override = overrides.get(slug, {})
        row = {
            "book_slug": slug,
            "book_label": override.get("book_label") or labels.get(slug, slug),
            "credit": override.get("credit") or credit_for(licence["required_credit"],
                                                           override.get("book_label") or labels.get(slug, slug),
                                                           licence["licence_id"]),
            "licence_id": licence["licence_id"],
            "licence_url": override.get("licence_url") if override.get("licence_url") is not None
                          else licence_url(licence["licence_id"]),
        }
        rows.append(row)
    return rows, missing, books


def main(argv=None):
    parser = argparse.ArgumentParser()
    parser.add_argument("--write", action="store_true", help="write video/book-credits.tsv")
    args = parser.parse_args(argv)
    rows, missing, books = derive()
    if missing:
        print("books in the map with no licences.tsv row: " + ", ".join(missing))
    print(f"books in map: {len(books)}  registry rows: {len(rows)}  missing: {len(missing)}")
    blocked = [row["book_slug"] for row in rows if core_name(row["book_label"]) in row["credit"]]
    if blocked:
        print("derived credits the builder refuses (need a decision, not a default): "
              + ", ".join(blocked))
    if args.write:
        with open(OUT, "w", encoding="utf-8", newline="") as handle:
            writer = csv.DictWriter(handle, fieldnames=["book_slug", "book_label", "credit",
                                                        "licence_id", "licence_url"],
                                    delimiter="\t", lineterminator="\n")
            writer.writeheader()
            writer.writerows(rows)
        print(f"wrote {OUT.relative_to(REPO_ROOT)}")
    else:
        for row in rows:
            print("\t".join(row[k] for k in ("book_slug", "book_label", "credit", "licence_id")))
    return 0


if __name__ == "__main__":
    sys.exit(main())
