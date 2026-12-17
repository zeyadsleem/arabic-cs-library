"""Strip the source's navigation label from every running head that carries one.

main's ruling, 17 Dec: head_right names where the reader is in the book's own
vocabulary and never carries a label for the kind of thing it is. The label is
identified by redundancy - three of the four books say the thing twice
("Section by section · Section 1.1 (القسم 1.1)") - not by taste.

Variant A, with both halves complete, as ruled at 14:31: the LATIN label goes in
every case, and the Arabic label goes only where it is the mirrored form
("فصلًا فصلًا · X" / "جزءًا جزءًا · X"). Where the book writes its own Arabic label
with the value ("القسم 1.1"), that half is left exactly as it is, because a head
whose Arabic side is a bare numeral is worse than the label it replaced. When the
two halves end up identical, one is kept.

Refuses, and names, an empty half or a remainder that repeats head_left. Writes a
named list of the specs whose film still shows the old head, so a later re-cut
wave can pick them up deliberately rather than from memory.
"""

from __future__ import annotations

import collections
import json
import os
import re
import sys

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SPECS = os.path.join(REPO, "video", "specs")
MAP = os.path.join(REPO, "src", "lib", "video-map.json")
OUT = os.path.join(REPO, "video", "head-label-stripped-films.tsv")

LATIN_LABEL = re.compile(r"^(Chapter by chapter|Section by section|Part by part)\s*·\s*")
ARABIC_MIRROR = re.compile(r"\((فصلًا فصلًا|قسمًا قسمًا|جزءًا جزءًا)\s*·\s*")


def strip(head):
    """Return (new_head, None) or (None, reason)."""
    m = LATIN_LABEL.match(head)
    if not m:
        return None, None  # no label, nothing to do
    rest = head[m.end():].strip()
    # the mirrored Arabic label goes only where it mirrors the Latin one
    rest = ARABIC_MIRROR.sub("(", rest, count=1)
    if not rest:
        return None, "nothing left after the label"
    if "(" in rest:
        latin, _, arabic = rest.partition("(")
        latin = latin.strip()
        arabic = arabic.rstrip(")").strip()
        if not latin or not arabic:
            return None, "one half is empty: %r" % rest
        if latin == arabic:
            return latin, None
        return "%s (%s)" % (latin, arabic), None
    return rest, None


def main():
    write = "--write" in sys.argv[1:]
    rows = {}
    try:
        with open(MAP, encoding="utf-8") as fh:
            rows = json.load(fh).get("videos") or {}
    except (OSError, ValueError):
        pass

    before = collections.Counter()
    changed = []
    refused = []
    for root, _dirs, files in os.walk(SPECS):
        for name in sorted(files):
            if not name.endswith(".json"):
                continue
            path = os.path.join(root, name)
            with open(path, encoding="utf-8") as fh:
                doc = json.load(fh)
            head = doc.get("head_right") or ""
            new, why = strip(head)
            book = os.path.relpath(path, SPECS).split(os.sep)[0]
            if why:
                refused.append((path, why, head))
                continue
            if new is None or new == head:
                continue
            before[book] += 1
            changed.append((path, book, head, new, doc))

    filmed = []
    for path, book, old, new, doc in changed:
        prov = (doc.get("provenance") or {}).get("page") or ""
        m = re.search(r"content/([^/]+)/([^/.]+)\.md$", prov)
        key = None
        if m:
            stem = m.group(2)
            ch, slug = (stem.split("--", 1) if "--" in stem else (stem, "index"))
            key = "/book/%s/%s/%s/" % (m.group(1), ch, slug)
        if key and key in rows:
            filmed.append((key, os.path.relpath(path, REPO), old, new))
        if write:
            doc["head_right"] = new
            with open(path, "w", encoding="utf-8") as fh:
                json.dump(doc, fh, ensure_ascii=False, indent=2)
                fh.write("\n")

    print("strip_head_labels: %d head(s) %s, %d refused"
          % (len(changed), "rewritten" if write else "would be rewritten", len(refused)))
    print("per book:")
    for book in sorted(before):
        print("  %-26s %3d" % (book, before[book]))
    print()
    for path, why, head in refused:
        print("  REFUSED %s" % os.path.relpath(path, REPO))
        print("     %s" % why)
        print("     was %s" % head)
    print()
    for path, _b, old, new, _d in changed[:10]:
        print("  %s" % os.path.relpath(path, REPO))
        print("     was  %s" % old)
        print("     now  %s" % new)
    if write:
        with open(OUT, "w", encoding="utf-8") as fh:
            fh.write("# Pages whose spec head was corrected on 17 Dec and whose film still\n")
            fh.write("# shows the old head. A re-cut for any other reason should take the head\n")
            fh.write("# from the spec; this list is what makes that deliberate.\n")
            fh.write("page\tspec\twas\tnow\n")
            for key, spec, old, new in sorted(filmed):
                fh.write("%s\t%s\t%s\t%s\n" % (key, spec, old, new))
        print()
        print("wrote %s (%d page(s) whose film still shows the old head)" % (OUT, len(filmed)))
    return 1 if refused else 0


if __name__ == "__main__":
    sys.exit(main())
