#!/usr/bin/env python3
"""Compare sibling specs' running heads against each other, label-first.

The running head is a persistent label: it never changes with the film's content,
it is read on a 3x crop, and its size and wrap are fixed. What goes wrong with it
is never the drawing, it is the string - ch11 and ch13 were authored before their
rows existed and took the page title as their head where the sibling films took
the label, which showed up as a case difference on the Latin half of the line
("chapter 11" against "Chapter 11").

So this compares a spec's head against the heads of its own siblings, in this
order:

  1. label-first   the expected head is the one the film's label implies. A spec
                   whose head agrees with its siblings under a case-insensitive
                   compare and disagrees with them exactly is a case defect: the
                   same string, typed once in the wrong case.
  2. form          siblings in one chapter should name the chapter the same way.
                   Two different forms ("Chapter 9" and "الفصل التاسع" alone) are
                   a finding about the chapter, not about one film.
  3. fallback      a separate, non-failing line counts specs whose page has no
                   row in the map, because those are the specs whose head can only
                   have come from the page title - the population ch11 and ch13
                   were authored in. The count is the point: it should fall as
                   rows are wired.

Case findings fail: exit 1, the same shape as the other gates. The case list is
empty across 511 specs today, so enforcing it costs nothing now and locks the fix
in - the next card typed in the wrong case is the next ch11, and a report line
nobody reads does not stop it. Form findings and the fallback count stay printed
lines: a book's own vocabulary is a judgement, and the fallback is a population
rather than a fault. It reads video/specs, src/lib/generated/manifest.json and
src/lib/video-map.json, never the network, and it is cheap enough to run on
demand.

Usage:
    python3 scripts/video/check_siblings.py [--json]
"""

from __future__ import annotations

import json
import os
import re
import sys

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SPECS = os.path.join(REPO, "video", "specs")
MANIFEST = os.path.join(REPO, "src", "lib", "generated", "manifest.json")
MAP = os.path.join(REPO, "src", "lib", "video-map.json")

# "Chapter 9 · section 9.6 (الفصل التاسع · القسم ٩٫٦)" and the book's other forms.
COORD = re.compile(r"^(.*?)\s*\(([^()]*)\)\s*$")


def specs():
    for root, _dirs, files in os.walk(SPECS):
        for name in sorted(files):
            if not name.endswith(".json"):
                continue
            path = os.path.join(root, name)
            try:
                with open(path, encoding="utf-8") as fh:
                    doc = json.load(fh)
            except (OSError, ValueError):
                continue
            if not doc.get("head_right"):
                continue
            yield os.path.relpath(path, REPO), doc


def page_of(doc):
    """The page a spec claims, as (book, chapter, slug), from provenance or path."""
    prov = (doc.get("provenance") or {}).get("page") or ""
    m = re.search(r"content/([^/]+)/([^/.]+)\.md$", prov)
    if not m:
        return None
    book, stem = m.group(1), m.group(2)
    if "--" in stem:
        chapter, slug = stem.split("--", 1)
    else:
        chapter, slug = stem, "index"
    return book, chapter, slug


def main():
    as_json = "--json" in sys.argv[1:]

    manifest = {}
    try:
        with open(MANIFEST, encoding="utf-8") as fh:
            for sec in json.load(fh).get("sections") or []:
                manifest[(sec["book"], sec["chapter"], sec["slug"])] = sec.get("title") or ""
    except (OSError, ValueError):
        pass

    rows = {}
    try:
        with open(MAP, encoding="utf-8") as fh:
            rows = json.load(fh).get("videos") or {}
    except (OSError, ValueError):
        pass

    by_chapter = {}
    fallback = []
    total = 0
    for rel, doc in specs():
        total += 1
        page = page_of(doc)
        head = doc["head_right"].strip()
        if page:
            by_chapter.setdefault((page[0], page[1]), []).append((rel, head, page))
            if "/book/%s/%s/%s/" % page not in rows:
                fallback.append(rel)
        else:
            # no provenance page: not a sibling of anything, so not compared
            continue

    case_findings = []
    form_findings = []
    for key, items in sorted(by_chapter.items()):
        if len(items) < 2:
            continue
        # case: two siblings whose Latin words are the same word for word but
        # whose casing differs. Comparing whole heads would never fire, because
        # siblings differ by their own section number; the word sequence is the
        # part that has to match across a chapter.
        words = {}
        for rel, head, _p in items:
            seq = tuple(re.findall(r"[A-Za-z]+", head))
            if seq:
                words.setdefault(tuple(w.casefold() for w in seq), []).append((rel, seq))
        for _fold, variants in words.items():
            distinct = {seq for _rel, seq in variants}
            if len(distinct) < 2:
                continue
            # report the minority casing only: the majority is the chapter's
            # convention and the odd one is the spec to look at
            counts = {}
            for _rel, seq in variants:
                counts[seq] = counts.get(seq, 0) + 1
            top = max(counts.values())
            majority = {s for s, c in counts.items() if c == top}
            for rel, seq in variants:
                if seq in majority and len(majority) == 1:
                    continue
                case_findings.append((key, rel, " ".join(seq),
                                      [" ".join(s) for s in distinct]))
        # form: the chapter's Latin coordinate should be one form across siblings
        # form compares the coordinate a head names, not the page it names: a head
        # with no "·" is a page name (a book without numbered chapters), so its
        # siblings are supposed to differ and there is no shared form to check.
        firsts = {}
        for rel, head, _p in items:
            m = COORD.match(head)
            latin = (m.group(1) if m else head)
            if "·" not in latin:
                continue
            firsts.setdefault(latin.split("·")[0].strip().casefold(), set()).add(
                latin.split("·")[0].strip())
        if len(firsts) > 1:
            forms = sorted({v for vs in firsts.values() for v in vs})
            form_findings.append((key, forms, len(items)))

    if as_json:
        print(json.dumps({
            "specs": total,
            "case_findings": [{"chapter": list(k), "spec": r, "head": h, "variants": v}
                              for k, r, h, v in case_findings],
            "form_findings": [{"chapter": list(k), "forms": f, "siblings": n}
                              for k, f, n in form_findings],
            "fallback": fallback,
        }, ensure_ascii=False, indent=2))
        return 0

    print("check_siblings: %d spec(s) with a running head" % total)
    print("  case: %d spec(s) whose head differs from a sibling's only by case"
          % len(case_findings))
    for (book, chapter), rel, head, variants in case_findings[:20]:
        print("    %s/%s  %s" % (book, chapter, rel))
        print("      head: %s" % head)
        for v in variants:
            if v != head:
                print("      sibling: %s" % v)
    print("  form: %d chapter(s) whose siblings name the chapter two ways"
          % len(form_findings))
    for (book, chapter), forms, n in form_findings[:20]:
        print("    %s/%s  %d sibling(s): %s" % (book, chapter, n, " | ".join(forms)))
    print("  fallback (not a failure): %d spec(s) whose page has no map row, so its "
          "head can only have come from the page title" % len(fallback))
    if case_findings:
        print("check_siblings: %d spec(s) name the chapter in a different case from "
              "their siblings. Failing." % len(case_findings))
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
