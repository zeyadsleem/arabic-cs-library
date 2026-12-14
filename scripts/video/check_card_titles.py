#!/usr/bin/env python3
"""Report whether each closing card's headline is the destination page's own name.

A card can pass every other check and still name its destination in words the page
does not use: the byline can be right while the headline drifts into the builder's
own paraphrase of what the page is about. Two cards did exactly that tonight —
النصوص الرقمية for a page called السلاسل الرقمية, and دوال تكتبها بنفسك for one
called الدوال المعرّفة من المستخدم — and both were caught by reading a frame, not
by a check.

This is a report for a human to read, NOT a gate, and it should stay that way. Its first
run found 101 of 222 cards differing, and most of those are teasers the library allows:
a headline that says what the chapter argues, over a byline that names the page. The two
failures that mattered were not separable by this comparison either, because in both the
byline was correct and only the headline was a paraphrase sitting where the page's name
belongs. That is a judgement about whether a line is name-shaped or claim-shaped, and the
protection that actually works is the builder reading the closing frame off the delivered
file before it is routed.

This reads the spec's closing scene (title and title_en) and the destination
page's own name from the generated section file, and reports three lists:
agree, differ, destination not found. No network, no frames, report only.

Usage: python3 scripts/video/check_card_titles.py [--specs DIR] [--sections DIR]
"""
import argparse
import glob
import json
import os
import re
import sys

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ARABIC = re.compile(r"[\u0600-\u06FF]")
def split_title(title):
    """(latin, arabic) from a page title written "<Latin> (<Arabic>)".

    The Arabic half is the LAST parenthetical, not the first. A Latin title may carry
    its own brackets — "Chapter 24 Dialogue: Virtual Memory (Summary) (الفصل 24: ...)",
    "The Search Tree (B-Tree) Makes the Index Fast (شجرة البحث ...)" — and taking the
    first "(" reads the Latin bracket as the Arabic half. 81 of the library's titles
    carry more than one parenthetical, and none of them is malformed: the pages print
    them correctly. An earlier version of this report split on the first bracket and
    reported vm-dialogue's page title as broken. It was not; the report was.
    """
    text = (title or "").strip()
    if not text.endswith(")"):
        return text, ""
    depth = 0
    start = None
    for i in range(len(text) - 1, -1, -1):
        ch = text[i]
        if ch == ")":
            depth += 1
        elif ch == "(":
            depth -= 1
            if depth == 0:
                start = i
                break
    if start is None:
        return text, ""
    head, inside = text[:start].strip(), text[start + 1:-1].strip()
    if not ARABIC.search(inside):
        return text, ""
    return head, inside


def plain(text):
    t = (text or "").strip()
    t = re.sub(r"^(?:Chapter|الفصل)\s*\d+\s*[:.\-]?\s*", "", t, flags=re.I)
    return t.strip(" .·،:-")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--specs", default=os.path.join(REPO, "video", "specs"))
    ap.add_argument("--sections", default=os.path.join(REPO, "src", "lib", "generated", "sections"))
    args = ap.parse_args()

    agree, differ, missing = [], [], []
    cards = 0
    for path in sorted(glob.glob(os.path.join(args.specs, "*", "*.json"))):
        try:
            spec = json.load(open(path, encoding="utf-8"))
        except (OSError, ValueError):
            continue
        for scene in spec.get("scenes") or []:
            if scene.get("template") != "closing":
                continue
            url = (scene.get("url") or "").strip()
            if not url:
                continue
            cards += 1
            parts = [p for p in url.split("/") if p]
            if len(parts) < 4 or parts[0] != "book":
                missing.append((spec.get("id"), scene.get("id"), url, "url not a page path"))
                continue
            _, book, chapter, slug = parts[:4]
            sec = os.path.join(args.sections, "%s__%s--%s.json" % (book, chapter, slug))
            if not os.path.exists(sec):
                missing.append((spec.get("id"), scene.get("id"), url, "no section file"))
                continue
            page_title = json.load(open(sec, encoding="utf-8")).get("title") or ""
            page_latin, page_arabic = split_title(page_title)
            card_ar = plain(scene.get("title"))
            card_en = plain(scene.get("title_en"))
            bad = []
            if card_ar and page_arabic and card_ar != plain(page_arabic):
                if card_ar not in plain(page_arabic) and plain(page_arabic) not in card_ar:
                    bad.append(("ar", card_ar, plain(page_arabic)))
            if card_en and page_latin and card_en.lower() != plain(page_latin).lower():
                if card_en.lower() not in plain(page_latin).lower() and plain(page_latin).lower() not in card_en.lower():
                    bad.append(("en", card_en, plain(page_latin)))
            if bad:
                differ.append((spec.get("id"), scene.get("id"), url, bad))
            else:
                agree.append((spec.get("id"), scene.get("id"), url))

    if differ:
        print("closing cards whose headline is not the destination page's own name:")
        for sid, card, url, bad in differ:
            print("  %s %s -> %s" % (sid, card, url))
            for lang, printed, page in bad:
                print("      %s: card=%r page=%r" % (lang, printed, page))
        print()
    if missing:
        print("closing cards whose destination could not be read:")
        for sid, card, url, why in missing:
            print("  %s %s -> %s (%s)" % (sid, card, url, why))
        print()
    # How many page titles carry more than one parenthetical. None of them is malformed —
    # the pages print them as written — but a reader of such a title has to decide which
    # bracket is the Arabic half, and that decision is where the report itself went wrong
    # once. The count is here so the size of that surface is known rather than guessed.
    multi = []
    for path in sorted(glob.glob(os.path.join(args.sections, "*.json"))):
        try:
            title = json.load(open(path, encoding="utf-8")).get("title") or ""
        except (OSError, ValueError):
            continue
        if title.count("(") > 1:
            multi.append((os.path.basename(path)[:-5], title))
    print("page titles carrying more than one parenthetical: %d" % len(multi))
    for name, title in multi[:10]:
        print("  %-56s %s" % (name, title))
    if len(multi) > 10:
        print("  ... and %d more" % (len(multi) - 10))
    print()
    print("check_card_titles: %d closing cards with a destination: %d agree, %d differ, %d unreadable;"
          " %d title(s) with more than one parenthetical."
          % (cards, len(agree), len(differ), len(missing), len(multi)))
    return 0


if __name__ == "__main__":
    sys.exit(main())
