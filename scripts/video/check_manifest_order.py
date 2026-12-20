#!/usr/bin/env python3
"""Does each book's structure order match the order its own pages imply?

Reading order lives in content/<book>-structure.json and nowhere else, so a wrong
order is invisible until a reader goes through the book: network-security listed
systems and infra before crypto, and every check passed it for weeks (main,
20 Dec 2026). This reads the three kinds of evidence a page carries and reports
which books agree, which disagree, and which carry none.

  numbers in section titles   "3. Cryptography", "0. Introduction"
  numbers in page titles      the page's own frontmatter title beginning "N."
  prose cross-references      "As we saw in Chapter 4" in a chapter's body, which
                              says the referenced chapter comes earlier

A book with no numbering and no cross-references is unverifiable, and it is named
rather than counted as fine. The two conditions are not the same risk: 47 unverifiable
books are the expected state and will never clear, so blocking on them would make the
gate permanently red and therefore ignored. A disagreeing book is one whose own text
contradicts its own order, which should never happen, so that is the failure (main,
20 Dec 2026).
"""
from __future__ import annotations

import glob
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(HERE))
CONTENT = os.path.join(REPO, "content")

NUM_HEAD = re.compile(r"^\s*(\d{1,2})\s*[.\-\u2013]\s")
NUM_PAREN = re.compile(r"\(\s*(\d{1,2})\s*\)")
REF = re.compile(r"Chapter\s+(\d{1,2})\b")


def title_of(book, chapter, slug):
    for base in ("content", "content-src"):
        p = os.path.join(REPO, base, book, "%s--%s.md" % (chapter, slug))
        if os.path.exists(p):
            with open(p, encoding="utf-8", errors="replace") as fh:
                for line in fh:
                    if line.startswith("title:"):
                        return line.split(":", 1)[1].strip().strip('"')
    return None


def number(text):
    if not text:
        return None
    m = NUM_HEAD.match(text) or NUM_PAREN.search(text)
    return int(m.group(1)) if m else None


def body_refs(book, chapter, slug):
    for base in ("content", "content-src"):
        p = os.path.join(REPO, base, book, "%s--%s.md" % (chapter, slug))
        if os.path.exists(p):
            with open(p, encoding="utf-8", errors="replace") as fh:
                text = fh.read()
            return [int(n) for n in REF.findall(text)]
    return []


def audit(path):
    book = os.path.basename(path)[: -len("-structure.json")]
    try:
        doc = json.load(open(path, encoding="utf-8"))
    except (OSError, ValueError):
        return book, "unverifiable", None
    chapters = doc.get("chapters") or []
    if not chapters:
        return book, "unverifiable", None
    section_nums, page_nums, refs = [], [], []
    for i, c in enumerate(chapters):
        secs = c.get("sections") or []
        first = secs[0] if secs else {}
        n = number(first.get("title") or "") or number(
            title_of(book, c.get("key"), first.get("slug")))
        section_nums.append(n)
        page_nums.append(number(title_of(book, c.get("key"), first.get("slug"))))
        for r in body_refs(book, c.get("key"), first.get("slug")):
            refs.append((i, r))
    for nums, label in ((section_nums, "section titles"), (page_nums, "page titles")):
        known = [n for n in nums if n is not None]
        if len(known) >= 3:
            return book, ("agree" if known == sorted(known) else "disagree"), (label, known)
    if len(refs) >= 2:
        # A reference to Chapter N says the referencing chapter comes after it. Try each
        # offset that a book might use for its first numbered chapter and keep the best.
        best = None
        for offset in (0, 1, 2):
            bad = [r for r in refs if not r[0] > r[1] - 1 + offset]
            if best is None or len(bad) < len(best[1]):
                best = (offset, bad)
        if best and not best[1]:
            return book, "agree", ("prose references", len(refs))
        return book, "disagree", ("prose references", [r for r in best[1]][:5])
    return book, "unverifiable", None


def main():
    agree, disagree, unverifiable = [], [], []
    for path in sorted(glob.glob(os.path.join(CONTENT, "*-structure.json"))):
        book, verdict, evidence = audit(path)
        {"agree": agree, "disagree": disagree}.get(verdict, unverifiable).append(
            (book, evidence))
    print("manifest order: %d book(s) agree, %d disagree, %d unverifiable"
          % (len(agree), len(disagree), len(unverifiable)))
    for book, ev in agree:
        print("  agree        %-28s %s" % (book, ev[0] if ev else ""))
    for book, ev in disagree:
        print("  DISAGREE     %-28s %s %s" % (book, ev[0] if ev else "", ev[1] if ev else ""))
    for book, _ in unverifiable:
        print("  unverifiable %s" % book)
    if disagree:
        print("check_manifest_order: %d book(s) whose own text contradicts their structure "
              "order - a reading-order defect, not a missing number" % len(disagree))
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
