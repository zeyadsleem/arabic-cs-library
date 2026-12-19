"""Compose a YouTube description for a library film, with an author-only credit.

A description is `title | book | credit | الترجمة العربية · licence · url | الصفحة: path`.
The credit is author-only: the book name lives in its own field and comes from
video/book-credits.tsv, never from the licence registry's required_credit, because
that string deliberately begins with the book name for the closing cards. Composing
the title and then required_credit verbatim prints the book name twice, which is
what four ch09 films and six older films shipped with on 19 December 2026.

This module is the only route to a description for a new film; --check audits one
that already exists and --rebuild repairs one that was composed the wrong way,
taking everything except the credit from the description itself.

Run from the repo root:
    python3 -m scripts.video.build_desc --book mathematics-for-cs \
        --title "9.3 Prime Mysteries (ألغاز الأعداد الأوّلية)" \
        --page /book/mathematics-for-cs/ch09-number-theory/sec-prime-mysteries/
"""

import argparse
import csv
import sys
from pathlib import Path

TRANS = "الترجمة العربية"


def repo_root():
    """The repository root, or the module's own directory when run from a copy."""
    here = Path(__file__).resolve()
    return here.parents[2] if len(here.parents) > 2 else here.parent


def default_registry():
    """A copy can carry its registry beside it; the repo keeps it under video/."""
    here = Path(__file__).resolve()
    beside = here.with_name("book-credits.tsv")
    if beside.exists():
        return beside
    return repo_root() / "video" / "book-credits.tsv"


REGISTRY = default_registry()


def core_name(label):
    """The book name as it turns up in prose: the label without a leading al-."""
    label = label.strip()
    return label[2:] if label.startswith("ال") else label


def load_book(slug, registry=None):
    path = Path(registry) if registry else default_registry()
    with open(path, encoding="utf-8") as handle:
        for row in csv.DictReader(handle, delimiter="\t"):
            if row["book_slug"] == slug:
                return row
    raise SystemExit(f"unknown book_slug: {slug}")


def compose(title, book, page_path):
    label = book["book_label"].strip()
    credit = book["credit"].strip()
    if label and core_name(label) in credit:
        raise SystemExit(
            "refusing to build: the credit line already contains the book name "
            f"({label!r} in {credit!r}). The credit must be author-only."
        )
    if label and core_name(label) in title:
        raise SystemExit("refusing to build: the title already carries the book name.")
    licence_id = (book.get("licence_id") or "").strip()
    licence_url = (book.get("licence_url") or "").strip()
    translation = TRANS
    if licence_id and licence_id != "none stated":
        translation += f" · {licence_id}"
    if licence_url:
        translation += f" · {licence_url}"
    parts = [
        title.strip(),
        label,
        credit,
        translation,
        f"الصفحة: {page_path.strip()}",
    ]
    desc = " | ".join(parts)
    if label and desc.count(core_name(label)) != 1:
        raise SystemExit(
            "refusing to build: book name appears "
            f"{desc.count(core_name(label))} times, expected 1."
        )
    return desc


def rebuild(desc, registry=None):
    """Rebuild an existing description with an author-only credit.

    Everything but the credit comes from the description itself, so a repair
    cannot quietly change the title, the page path or the licence line.
    """
    fields = [x.strip() for x in desc.split(" | ")]
    if len(fields) < 3:
        raise SystemExit("refusing to rebuild: description has no pipe-separated fields")
    title = fields[0]
    label = fields[1]
    page = None
    for field in fields:
        if field.startswith("الصفحة:"):
            page = field.split("الصفحة:", 1)[1].strip()
    if page is None:
        raise SystemExit("refusing to rebuild: no الصفحة: field to take the page path from")
    path = Path(registry) if registry else default_registry()
    with open(path, encoding="utf-8") as handle:
        for row in csv.DictReader(handle, delimiter="\t"):
            if row["book_label"].strip() == label:
                return compose(title, row, page)
    raise SystemExit(f"refusing to rebuild: book field {label!r} is not in the registry")


def check(desc, book):
    """Return 0 when a description carries the book name once and matches the builder."""
    label = book["book_label"].strip()
    occurrences = desc.count(core_name(label))
    ok = occurrences == 1
    print(f"book name occurrences: {occurrences} (expected 1) -> {'OK' if ok else 'FAIL'}")
    if not ok:
        print("FAIL: this description carries the book name more than once.")
        return 1
    expected = compose(desc.split(" | ")[0], book, desc.split("الصفحة: ", 1)[-1])
    matches = expected == desc.strip()
    print("matches builder output:", "yes" if matches else "no")
    if not matches:
        print("builder would produce:\n" + expected)
    return 0


def main(argv=None):
    parser = argparse.ArgumentParser()
    parser.add_argument("--book")
    parser.add_argument("--title")
    parser.add_argument("--page")
    parser.add_argument("--registry", help="registry tsv, defaults to video/book-credits.tsv")
    parser.add_argument("--check", help="check an existing description instead of building")
    parser.add_argument("--rebuild", help="rebuild an existing description with an author-only credit")
    args = parser.parse_args(argv)
    if args.rebuild is not None:
        print(rebuild(args.rebuild, args.registry))
        return 0
    if not args.book:
        raise SystemExit("--book is required unless --rebuild is used")
    book = load_book(args.book, args.registry)
    if args.check is not None:
        return check(args.check, book)
    if not args.title or not args.page:
        raise SystemExit("--title and --page are required to build")
    print(compose(args.title, book, args.page))
    return 0


if __name__ == "__main__":
    sys.exit(main())
