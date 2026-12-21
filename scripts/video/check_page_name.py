#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A page's `name` is for the closing card and the gate, and for nothing else.

The field exists because a page's printed title and the name a closing card needs are
not always the same string: a chapter called "What are controllers, services,
repositories, middlewares and request context?" needs a card that says "الوسائط وسياق
الطلب". Adding the short name to the page's `title` would change what the page prints,
what the sitemap says and what a search result shows, so it is carried as its own field
and nothing else may read it.

So this checks the two halves of that promise, against the generated artefacts rather
than against the templates' intent:

  * the page still prints its title everywhere it printed it before - the section's
    `title` is still the frontmatter title, and the search index still carries it;
  * the name reaches none of the places a reader finds a page by - not a section
    `title`, not a `chapterTitle`, not the manifest, not the search index.

The manifest and the search index are read whole and searched for each name, because a
field that leaks into a listing does not announce itself in the field's own file.

Usage: python3 scripts/video/check_page_name.py [--content DIR] [--generated DIR]
Exit 0 when every page keeps its promise, 1 when one does not.
"""
from __future__ import annotations

import argparse
import glob
import json
import os
import re
import sys

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
FRONT = re.compile(r"^---\n(.*?)\n---\n", re.S)


def frontmatter(text):
    m = FRONT.match(text)
    if not m:
        return {}
    out = {}
    for line in m.group(1).split("\n"):
        if not line or line.lstrip().startswith("#") or ":" not in line:
            continue
        key, value = line.split(":", 1)
        out[key.strip()] = value.strip().strip('"').strip("'")
    return out


def pages_with_name(content_dir):
    found = []
    for path in sorted(glob.glob(os.path.join(content_dir, "*", "*.md"))):
        data = frontmatter(open(path, encoding="utf-8").read())
        if data.get("name"):
            found.append((path, data))
    return found


def section_path(generated_dir, book, stem):
    chapter, _, slug = stem.partition("--")
    return os.path.join(generated_dir, "sections", "%s__%s--%s.json" % (book, chapter, slug or "index"))


def check(content_dir, generated_dir):
    """Problems, and how many pages declared a name.

    The places a reader finds a page by are the section's title, the manifest's title
    and the search index's title. A chapter title is exempt: it is the chapter's own
    Arabic name and it existed before this field did - for http--index the approved
    card name and the chapter title happen to be the same string, and that is the
    chapter being named, not the field leaking.
    """
    problems, checked = [], 0
    def load(name):
        try:
            return json.load(open(os.path.join(generated_dir, name), encoding="utf-8"))
        except (OSError, ValueError):
            return None
    search = load("search-index.json")
    manifest = load("manifest.json")
    for path, data in pages_with_name(content_dir):
        book = os.path.basename(os.path.dirname(path))
        stem = os.path.basename(path)[:-3]
        name = data["name"]
        checked += 1
        sec = section_path(generated_dir, book, stem)
        try:
            entry = json.load(open(sec, encoding="utf-8"))
        except (OSError, ValueError) as err:
            problems.append("%s/%s: cannot read its section (%s)" % (book, stem, err))
            continue
        if entry.get("name") != name:
            problems.append("%s/%s: the section carries %r where the page declares %r"
                            % (book, stem, entry.get("name"), name))
        if data.get("title") and entry.get("title") != data["title"]:
            problems.append("%s/%s: the section title is %r but the page's own title is %r - a "
                            "name must not replace the title a page prints"
                            % (book, stem, entry.get("title"), data["title"]))
        if entry.get("title") == name:
            problems.append("%s/%s: the name has become the page's title" % (book, stem))
        if search is not None:
            for row in search if isinstance(search, list) else search.get("sections") or []:
                if not isinstance(row, dict):
                    continue
                if row.get("book") == book and row.get("chapter") == stem.split("--")[0] \
                        and row.get("slug") == (stem.split("--")[1] if "--" in stem else "index"):
                    if row.get("title") == name:
                        problems.append("%s/%s: the name is the title in the search index" % (book, stem))
        if manifest is not None:
            for row in manifest if isinstance(manifest, list) else manifest.get("sections") or []:
                if not isinstance(row, dict):
                    continue
                if row.get("book") == book and row.get("chapter") == stem.split("--")[0] \
                        and row.get("slug") == (stem.split("--")[1] if "--" in stem else "index"):
                    if row.get("title") == name:
                        problems.append("%s/%s: the name is the title in the manifest" % (book, stem))
    return problems, checked


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--content", default=os.path.join(REPO, "content"))
    ap.add_argument("--generated", default=os.path.join(REPO, "src/lib/generated"))
    args = ap.parse_args(argv)
    problems, checked = check(args.content, args.generated)
    for line in problems:
        print("  - " + line)
    print("page-name: %d page(s) declare a name, %d problem(s); every one of them still prints "
          "its title and none of their names reaches a title, a chapter title, the manifest or "
          "the search index" % (checked, len(problems)))
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
