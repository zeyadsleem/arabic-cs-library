#!/usr/bin/env python3
"""One authoritative page-versus-spec count for the whole library.

The numbers in a brief go stale the moment another author lands a batch, and two
people measuring two tips produce two different answers. This script counts one
tree and writes it down, so a brief can cite a file instead of a memory.

Usage:
  python3 scripts/video/census.py            # print the table
  python3 scripts/video/census.py --write    # rewrite video/spec-census.tsv

Pages are the content files the site builds, minus the files that are not pages
(defects.md, README.md, glossary.md). A page is claimed by a spec when the spec's
provenance.page names it, or failing that when the file name and book imply it —
the same rule check_spec_pages.py uses, so the two agree.
"""
import argparse
import collections
import glob
import json
import os
import re
import subprocess
import sys

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
NOT_PAGES = {"defects.md", "README.md", "glossary.md"}


def pages_of_book(book):
    out = []
    for path in glob.glob(os.path.join(REPO, "content", book, "**", "*.md"), recursive=True):
        if os.path.basename(path) in NOT_PAGES:
            continue
        out.append(os.path.relpath(path, REPO))
    return out


def specs_by_book():
    claimed = collections.defaultdict(set)
    for path in glob.glob(os.path.join(REPO, "video", "specs", "**", "*.json"), recursive=True):
        try:
            spec = json.load(open(path, encoding="utf-8"))
        except (OSError, ValueError):
            continue
        if not isinstance(spec, dict):
            continue
        page = ((spec.get("provenance") or {}).get("page") or "").strip()
        if not page:
            book = spec.get("book") or os.path.relpath(path, os.path.join(REPO, "video", "specs")).split("/")[0]
            page = "content/%s/%s.md" % (book, os.path.basename(path)[:-5])
        book = page.split("/")[1] if page.startswith("content/") else spec.get("book", "?")
        claimed[book].add(page)
    return claimed


def films_by_book():
    films = collections.Counter()
    path = os.path.join(REPO, "src", "lib", "video-map.json")
    for key in json.load(open(path, encoding="utf-8")).get("videos", {}):
        parts = key.strip("/").split("/")
        if len(parts) > 2 and parts[0] == "book":
            films[parts[1]] += 1
    return films


def tsv_first_column(path, book):
    n = 0
    if not os.path.exists(path):
        return 0
    for line in open(path, encoding="utf-8"):
        if line.startswith("#") or not line.strip():
            continue
        page = line.split("\t")[0].strip()
        if page.strip("/").split("/")[1:2] == [book]:
            n += 1
    return n


def licence_rows():
    rows = {}
    path = os.path.join(REPO, "video", "licences.tsv")
    for line in open(path, encoding="utf-8"):
        if line.startswith("#") or not line.strip():
            continue
        f = line.split("\t")
        if len(f) > 3:
            rows[f[0]] = f[3]
    return rows


def nested_titles(book):
    n = 0
    for path in glob.glob(os.path.join(REPO, "content", book, "**", "*.md"), recursive=True):
        head = open(path, encoding="utf-8").read(600)
        m = re.search(r'^title: "(.*)"', head, re.M)
        if not m:
            continue
        depth = 0
        for ch in m.group(1):
            if ch == "(":
                depth += 1
                if depth > 1:
                    n += 1
                    break
            elif ch == ")":
                depth -= 1
    return n


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--write", action="store_true", help="rewrite video/spec-census.tsv")
    args = ap.parse_args()

    tip = subprocess.run(["git", "-C", REPO, "rev-parse", "--short", "HEAD"],
                         capture_output=True, text=True).stdout.strip()
    claimed = specs_by_book()
    films = films_by_book()
    lic = licence_rows()
    generated = {os.path.basename(p)[6:-4] for p in glob.glob(os.path.join(REPO, "scripts", "build-*.mjs"))}

    rows = []
    for d in sorted(glob.glob(os.path.join(REPO, "content", "*"))):
        if not os.path.isdir(d):
            continue
        book = os.path.basename(d)
        pages = pages_of_book(book)
        if not pages:
            continue
        spec_pages = {p for p in claimed.get(book, set()) if p in set(pages)}
        excluded = tsv_first_column(os.path.join(REPO, "video", "film-exclusions.tsv"), book)
        rows.append({
            "book": book,
            "pages": len(pages),
            "specs": len(spec_pages),
            "no_spec": len(pages) - len(spec_pages),
            "films": films.get(book, 0),
            "unfilmed": len(pages) - films.get(book, 0) - excluded,
            "excluded": excluded,
            "held": tsv_first_column(os.path.join(REPO, "video", "held-pages.tsv"), book),
            "nested_titles": nested_titles(book),
            "licence": lic.get(book, "NO ROW"),
            "generated": "yes" if book in generated else "",
        })
    rows.sort(key=lambda r: (-r["no_spec"], r["book"]))

    header = ["book", "pages", "specs", "no_spec", "films", "unfilmed", "excluded", "held", "nested_titles", "licence", "generated"]
    lines = ["# spec census, counted on %s at %s" % (subprocess.run(["date", "-u", "+%Y-%m-%d"], capture_output=True, text=True).stdout.strip(), tip),
             "# regenerated by scripts/video/census.py --write; do not hand-edit",
             "\t".join(header)]
    for r in rows:
        lines.append("\t".join(str(r[h]) for h in header))
    body = "\n".join(lines) + "\n"
    if args.write:
        open(os.path.join(REPO, "video", "spec-census.tsv"), "w", encoding="utf-8").write(body)
        print("wrote video/spec-census.tsv (%d books)" % len(rows))
    else:
        print(body)


if __name__ == "__main__":
    main()
