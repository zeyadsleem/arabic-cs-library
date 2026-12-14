#!/usr/bin/env python3
"""Report any page that more than one spec claims.

A page with two specs is a page whose video is a coin flip: whichever file a
renderer resolves first wins, and a four-scene section draft sorting ahead of the
real eleven-scene part video publishes a stub that looks fine in a listing. Two
specs claiming one spec id is the same failure one level down.

The page is the spec's own provenance.page when it has one, and otherwise the page
its file name and id imply. Report only, exit 0, so it can run on every push.

Usage: python3 scripts/video/check_spec_pages.py [--specs DIR]
"""
import argparse
import collections
import glob
import json
import os
import sys

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


def page_of(path, spec):
    page = ((spec.get("provenance") or {}).get("page") or "").strip()
    if page:
        return page
    book = spec.get("book") or os.path.basename(os.path.dirname(path))
    stem = os.path.basename(path)[:-5]
    return "content/%s/%s.md" % (book, stem)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--specs", default=os.path.join(REPO, "video", "specs"))
    args = ap.parse_args()

    pages = collections.defaultdict(list)
    ids = collections.defaultdict(list)
    # Recursive, not one level: video/specs/mooc/part-4/1-vscode.json sits a directory
    # deeper than every other spec, and a spec the pages check never sees is a spec whose
    # duplicate page or duplicate id can never be reported. Depth is not a reason to skip
    # a spec, and moving the file to fit the glob was not an option.
    files = sorted(glob.glob(os.path.join(args.specs, "**", "*.json"), recursive=True))
    for path in files:
        try:
            spec = json.load(open(path, encoding="utf-8"))
        except (OSError, ValueError) as exc:
            print("unreadable: %s (%s)" % (path, exc))
            continue
        rel = os.path.relpath(path, REPO)
        pages[page_of(path, spec)].append(rel)
        if spec.get("id"):
            ids[spec["id"]].append(rel)

    dup_pages = {k: v for k, v in pages.items() if len(v) > 1}
    dup_ids = {k: v for k, v in ids.items() if len(v) > 1}
    books = collections.Counter()
    for page, paths in dup_pages.items():
        books[page.split("/")[1] if page.startswith("content/") else paths[0].split("/")[2]] += 1

    for page, paths in sorted(dup_pages.items()):
        print("page with %d specs: %s" % (len(paths), page))
        for p in paths:
            print("    %s" % p)
    for sid, paths in sorted(dup_ids.items()):
        print("spec id with %d files: %s" % (len(paths), sid))
        for p in paths:
            print("    %s" % p)
    print()
    print("check_spec_pages: %d specs, %d pages, %d pages claimed twice or more, %d ids claimed twice or more."
          % (len(files), len(pages), len(dup_pages), len(dup_ids)))
    if books:
        print("books affected: " + ", ".join("%s %d" % (b, n) for b, n in books.most_common()))
    return 0


if __name__ == "__main__":
    sys.exit(main())
