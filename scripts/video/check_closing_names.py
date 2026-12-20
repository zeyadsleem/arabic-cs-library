#!/usr/bin/env python3
"""Every closing card's byline against the name its destination actually carries.

This is the derived test: no flag, no list of grandfathers, nothing that can go stale.

A closing card names the page it points forward to. The destination's name is the map
row's label where a row exists, and the page's own printed title (the Arabic half of the
page's frontmatter title) where it does not. The card passes when its byline carries that
name, or when it carries the name without the chrome the row puts in front of it:

  * "الفيديو الثامن والعشرون · الضبط الدقيق" is the row's label, and "القسم التالي · الضبط
    الدقيق" names the same page. The page itself does not print the ordinal; it lives only
    in the row, so a card that hands forward without it is not naming a different page.
    The name is what is compared, both sides read after their last "·".
  * The chrome is optional, the number is not. A card that prints "الفيديو <number>" must
    print the row's number, or it names the right page while placing the film somewhere
    else in the series. That clause keys on الفيديو alone: a card may name its own unit
    instead ("الوحدة السابعة", "المحاضرة الثالثة"), which says nothing about the video's
    place and must not be refused for it.

Anything else fails. The count of failures is the backlog. It is recorded in
video/closing-names-baseline.json and the gate fails only when the count grows, so the
number can go down and cannot go up.

Why a count and not a list: the list that carried these decisions grew by five or six
entries per batch of rows, because every new row makes more old cards comparable, and a
list that grows that way eventually allows every card on the site while the gate checks
nothing. A number that cannot grow is the same protection without the growth.

    python3 scripts/video/check_closing_names.py            # report, exit 0
    python3 scripts/video/check_closing_names.py --gate     # exit 1 if the count grew
    python3 scripts/video/check_closing_names.py --update-baseline
"""
from __future__ import annotations

import argparse
import datetime
import glob
import re
import json
import os
import sys

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import qc  # noqa: E402

MAP = os.path.join(REPO, "src/lib/video-map.json")
BASELINE = os.path.join(REPO, "video/closing-names-baseline.json")
SPECS = os.path.join(REPO, "video/specs")


def name_of(text):
    """The name a label or a byline carries: everything after its last separator."""
    parts = [p.strip() for p in str(text or "").split("·")]
    return parts[-1] if parts else ""


def page_title(book, chapter, page):
    """The page's own printed title, from whichever shape the book uses on disk."""
    candidates = [
        os.path.join(REPO, "content", book, "%s--%s.md" % (chapter, page)),
        os.path.join(REPO, "content", book, chapter, page + ".md"),
        os.path.join(REPO, "content", book, page + ".md"),
    ]
    path = next((c for c in candidates if os.path.exists(c)), None)
    if path is None:
        return None
    for line in open(path, encoding="utf-8"):
        if line.startswith("title:"):
            raw = line.split(":", 1)[1].strip().strip('"')
            parts = qc.split_page_title(raw)
            if isinstance(parts, (list, tuple)):
                arabic = [p for p in parts if p and any("\u0600" <= c <= "\u06ff" for c in p)]
                if arabic:
                    return arabic[0]
                # A page named only in Latin has no Arabic half, and returning nothing
                # made the target empty: no card pointing at that page could ever pass.
                # Fifteen of one author's twenty new aosabook cards were in that state,
                # and six cards of the same shape were already in the tree. The Latin
                # half is what the page prints and what a card prints.
                latin = next((p for p in parts if p and p.strip()), "")
                return latin or raw
            return parts
    return None


CODE_SPAN = re.compile(r"`([^`]*)`")


def plain(text):
    """A name with its code spans unwrapped; the rule itself lives in qc.unspan."""
    return qc.unspan(text)


def carries(text, target):
    if not text or not target:
        return False
    return target in text or text in target


VIDEO_CLAIM = re.compile(r"الفيديو\s+[^\u00b7]+")


def judged(byline, target):
    """Whether a byline names the destination, chrome optional and number not."""
    if not byline or not target:
        return False
    byline, target = plain(byline), plain(target)
    if carries(byline, target):
        return True
    if not carries(name_of(byline), name_of(target)):
        return False
    claim = VIDEO_CLAIM.search(byline)
    if claim:
        return claim.group(0).strip() in target
    return True


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--gate", action="store_true")
    ap.add_argument("--update-baseline", action="store_true")
    ap.add_argument("--specs", default=SPECS)
    args = ap.parse_args(argv)

    doc = json.load(open(MAP, encoding="utf-8"))["videos"]
    cards = fails = unresolved = 0
    rows = []
    for s in sorted(glob.glob(os.path.join(args.specs, "**", "*.json"), recursive=True)):
        try:
            d = json.load(open(s, encoding="utf-8"))
        except (OSError, ValueError):
            continue
        scenes = d.get("scenes") or []
        if not scenes:
            continue
        last = scenes[-1]
        by, url = last.get("byline"), last.get("url") or ""
        if not by or "/book/" not in url:
            continue
        cards += 1
        parts = [p for p in url.split("/") if p]
        i = parts.index("book")
        take = 4 if len(parts) >= i + 4 else (3 if len(parts) >= i + 3 else 0)
        if not take:
            cards -= 1
            continue
        key = "/" + "/".join(parts[i:i + take]) + "/"
        row = doc.get(key)
        page = parts[i + 2] if take == 3 else parts[i + 3]
        target = row["label"] if row else page_title(parts[i + 1], parts[i + 2], page)
        if judged(by, target):
            continue
        fails += 1
        if not target:
            unresolved += 1
        rows.append({"spec": os.path.relpath(s, REPO), "scene": last.get("id"),
                     "byline": by, "key": key, "target": target,
                     "row_exists": bool(row)})

    print(f"closing cards with a byline and a url: {cards}")
    print(f"cards whose byline does not carry the destination's name: {fails}")
    print(f"  of those, destination resolves to no row and no page title: {unresolved}")
    if args.update_baseline:
        json.dump({"failing": fails, "cards": cards, "unresolved": unresolved, "measured_at": datetime.date.today().isoformat(),
                   "method": "Every closing scene with a byline and a url. A card passes when its byline carries the destination's own name: the map row's label where a row exists, the page's printed title where it does not. A card that carries the name without the row's chrome also passes, unless it prints a الفيديو <number> that is not the row's. A code span in the destination's name is unwrapped on both sides before the comparison, because a card cannot print a backtick; no other word is ignored. This number is the backlog and may only fall."},
                  open(BASELINE, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
        open(BASELINE, "a", encoding="utf-8").write("\n")
        print(f"baseline written: {BASELINE}")
        return 0
    if not os.path.exists(BASELINE):
        print("no baseline file; run --update-baseline to record the backlog")
        return 0
    base = json.load(open(BASELINE, encoding="utf-8"))
    allowed = int(base.get("failing", 0))
    print(f"baseline {allowed} of {base.get('cards', '?')}, measured {base.get('measured_at')}")
    if fails > allowed:
        print(f"FAIL: {fails - allowed} card(s) more than the baseline")
        # The list below is the failing cards, capped, not the excess over the baseline:
        # the baseline is a count and not a set, so there is no per-card answer to "which
        # ones are new". Printing forty unlabelled rows under a count of eighteen read as
        # a list that did not match its own number, which is how it was reported on 20 Dec.
        shown = rows[:40]
        print(f"  the {len(shown)} card(s) below are failing cards, not the {fails - allowed} over "
              f"the baseline - a sample capped at 40" +
              ("" if len(rows) <= 40 else f"; {len(rows) - 40} more are not printed"))
        for r in shown:
            print("  %s#%s -> %s" % (r["spec"], r["scene"], r["key"]))
            print("      card:  %r" % r["byline"])
            print("      name:  %r" % r["target"])
        if args.gate:
            return 1
    elif fails < allowed:
        print(f"{allowed - fails} fewer than the baseline; consider lowering it")
    return 0


if __name__ == "__main__":
    sys.exit(main())
