#!/usr/bin/env python3
"""Every closing card's byline against the page it hands forward to.

This is the derived test: no flag, no list of grandfathers that can grow, nothing that
can go stale without saying so.

A closing card names the page it points forward to. The page's own name is the map row's
label where a row exists, and the page's printed title (the Arabic half of the page's
frontmatter title) where it does not. A card passes when:

  * its byline carries that name, compared with the hamza, the diacritics and the
    separator between two halves taken out - a card and a row may print the same name and
    differ only in those, and 14 cards were findings for exactly that on 20 Dec 2026
    (التوسّع - بناء القشرة against التوسّع: بناء القشرة);
  * or its byline carries the name without the chrome the row puts in front of it. The
    name is what is compared, both sides read after their last "·". The chrome is
    optional, the number is not: a card that prints "الفيديو <number>" must print the
    row's number, or it names the right page while placing the film somewhere else in the
    series;
  * or its byline carries no page name at all and instead the destination's own number -
    its volume, chapter, unit or section - read from the destination page and its book's
    structure, never from the row's label. This is main's ruling of 20 Dec 2026. The row
    counts parts within a chapter ("الفصل الأول · الجزء الثاني") while a card counts the
    book's own sections ("القسم ١٫١"), and the card was right: mathematics-for-cs
    1-0-overview hands forward to the page that is section 1.1 of the book. 121 of the
    196 failing cards were this, and none of them was a finding. The families that count
    are the book's own: المجلد، الفصل، الوحدة، المحاضرة، الدرس، الباب، القسم. الفيديو is
    not one of them - it is the film's place in the series, which the row owns.

A card that names the page in its own words is not a defect. 61 published cards say
"قِس قبل أن تُحسّن" where the page is called "القياس قبل التحسين"; re-rendering 61 films
to make a synonym match is the tail wagging the dog. They are recorded in
video/closing-names-accepted.tsv, one row per card, with the population the list was cut
against. The gate fails on any failing card that is not in that file, and on any row of
that file whose card no longer fails - a row is removed when the thing it names is fixed,
in the same commit. The list may only fall. New cards print the destination's own name:
a paraphrase is not a defect, but it is not the house style either.

A card that names something the destination does not have is a defect, always: a part
that does not exist (mathematics-for-cs ch17's الجزء الأول), a sentence fragment that
names nothing, a chapter the page is not in.

Why a set and not a count: the old baseline was a number measured against a different
population (182 of 1588 cards) while the tree grew to 2538, so "14 over" was arithmetic
on two different trees. A row per card names the card, and the file records the
population it was measured against.

    python3 scripts/video/check_closing_names.py                 # report, exit 0
    python3 scripts/video/check_closing_names.py --gate          # exit 1 on a new or a stale card
    python3 scripts/video/check_closing_names.py --update-accepted  # re-cut the accepted list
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
ACCEPTED = os.path.join(REPO, "video/closing-names-accepted.tsv")
NUMBERING = os.path.join(REPO, "video", "chapter-numbering.tsv")
SPECS = os.path.join(REPO, "video/specs")


def name_of(text):
    """The name a label or a byline carries: everything after its last separator."""
    parts = [p.strip() for p in str(text or "").split("·")]
    return parts[-1] if parts else ""


def page_name(book, chapter, page):
    """The card name a page declares in its frontmatter, or None.

    A page may carry a `name` that is shorter than its printed title - the card needs
    "الوسائط وسياق الطلب" where the page is called "What are controllers, services,
    repositories, middlewares and request context?". The field is for the card renderer
    and for this gate and for nothing else, so it is read here and only here: the page
    keeps printing its title everywhere it printed it.
    """
    candidates = [
        os.path.join(REPO, "content", book, "%s--%s.md" % (chapter, page)),
        os.path.join(REPO, "content", book, chapter, page + ".md"),
        os.path.join(REPO, "content", book, page + ".md"),
    ]
    path = next((c for c in candidates if os.path.exists(c)), None)
    if path is None:
        return None
    for line in open(path, encoding="utf-8"):
        if line.startswith("name:"):
            return line.split(":", 1)[1].strip().strip('"').strip("'") or None
        if line.startswith("---") and "title:" in line:
            break
    return None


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

DIACRITICS = re.compile(r"[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640]")


def normalise(text):
    """A name with the differences a reader does not see taken out.

    A card and a row can print the same name and still differ in the hamza, the
    diacritics, the separator between two halves, or a space inside a Latin term.
    Compared raw, 14 cards were findings on 20 Dec 2026 whose names are one name:
    التوسّع - بناء القشرة against التوسّع: بناء القشرة, خوارزمية التتبّع الرجعي
    against خوارزمية التتبع الرجعي.
    """
    t = DIACRITICS.sub("", str(text or ""))
    t = t.translate(str.maketrans("أإآٱ", "اااا")).replace("ى", "ي").replace("ة", "ه")
    # Arabic punctuation sits inside the Arabic block, so it survives the general sweep
    # below; the comma alone hid four cards whose names are one name.
    t = re.sub(r"[\u060c\u061b\u061f\u066b\u066c\u06d4:;,\-\u2013\u2014()\[\]\"'\u00ab\u00bb]", " ", t)
    t = re.sub(r"[^\w\u0600-\u06ff]+", " ", t)
    return re.sub(r"\s+", " ", t).strip()


def plain(text):
    """A name with its code spans unwrapped; the rule itself lives in qc.unspan."""
    return qc.unspan(text)


def carries(text, target):
    if not text or not target:
        return False
    a, b = normalise(text), normalise(target)
    return bool(a and b) and (a in b or b in a)


def name_carried(byline, target):
    """Whether the byline's name half carries the destination's name half."""
    a, b = normalise(name_of(byline)), normalise(name_of(target))
    return bool(a and b) and (a in b or b in a)


# ---------------------------------------------------------------- the numbers a page owns
#
# Read from the destination page and its book's structure, never from the map row: the
# row labels a page "الفصل الأول · الجزء الثاني" by counting parts within the chapter,
# which is not the number the book prints. A card that names the page by number is
# checked against the number the page itself carries.

ORDINAL_ONES = {"الأول": 1, "الاول": 1, "الثاني": 2, "الثالث": 3, "الرابع": 4, "الخامس": 5,
                "السادس": 6, "السابع": 7, "الثامن": 8, "التاسع": 9, "العاشر": 10}
ORDINAL_TENS = {"عشر": 10, "العشرون": 20, "الثلاثون": 30, "الأربعون": 40, "الاربعون": 40, "الخمسون": 50,
                "الستون": 60, "السبعون": 70, "الثمانون": 80, "التسعون": 90}

UNIT_FAMILIES = {"المجلد": "volume", "الفصل": "chapter", "الوحدة": "chapter",
                 "المحاضرة": "chapter", "الدرس": "chapter", "الباب": "chapter",
                 "القسم": "section"}
FILLER = {"التالي", "التالية", "من", "في", "إلى", "الى", "و", "ثم"}
DOTTED = re.compile(r"^\d+(?:\.\d+)*$")

_STRUCTURES = {}


def structure(book):
    if book not in _STRUCTURES:
        path = os.path.join(REPO, "content", "%s-structure.json" % book)
        try:
            _STRUCTURES[book] = json.load(open(path, encoding="utf-8")).get("chapters") or []
        except (OSError, ValueError):
            _STRUCTURES[book] = []
    return _STRUCTURES[book]


def raw_title(book, chapter, page):
    """The page's frontmatter title exactly as it is written."""
    for path in (os.path.join(REPO, "content", book, "%s--%s.md" % (chapter, page)),
                 os.path.join(REPO, "content", book, chapter, page + ".md"),
                 os.path.join(REPO, "content", book, page + ".md")):
        if os.path.exists(path):
            for line in open(path, encoding="utf-8"):
                if line.startswith("title:"):
                    return line.split(":", 1)[1].strip().strip('"')
            return None
    return None


def volume_of(chapters, entry):
    """The volume number a chapter belongs to, from its own volume label or key."""
    label = entry.get("volume") or ""
    value = number_value(label.split()[-1:])
    if value is not None:
        return value
    m = re.match(r"v(\d+)-", entry.get("key") or "")
    return int(m.group(1)) if m else None


_NUMBERING = None


def numbering_state(book):
    """Whether the book numbers its chapters, from video/chapter-numbering.tsv.

    The table is the authority for that fact (main, 20 Dec 2026): a card that says
    "الفصل الخامس" is checked against what the book prints, not against the order the site
    happens to list its pages in. None means the table has no row for the book, and the
    caller says so rather than falling back to a derivation that would be the second fact
    wearing the first one's name.
    """
    global _NUMBERING
    if _NUMBERING is None:
        _NUMBERING = {}
        try:
            for line in open(NUMBERING, encoding="utf-8"):
                if line.startswith("#") or not line.strip():
                    continue
                cells = line.rstrip("\n").split("\t")
                if len(cells) >= 3 and cells[0] != "book_slug":
                    _NUMBERING[cells[0]] = cells[2].strip()
        except OSError:
            _NUMBERING = {}
    return _NUMBERING.get(book)


def destination_numbers(book, chapter, page):
    """Every number the destination page owns, by family."""
    out = {"volume": set(), "chapter": set(), "section": set()}
    title = raw_title(book, chapter, page) or ""
    m = re.match(r"\s*(\d+(?:\.\d+)+)", title)
    if m:
        out["section"].add(m.group(1))
    else:
        m = re.match(r"\s*(\d+)\s", title)
        if m:
            out["section"].add(m.group(1))
            out["chapter"].add(int(m.group(1)))
        else:
            # "2. Array-Based Lists": open-data-structures prints its chapter number on
            # the page, and that number is the one a card hands forward.
            m = re.match(r"\s*(\d+)\.\s", title)
            if m:
                out["chapter"].add(int(m.group(1)))
    # A page that prints its own chapter number: ostep's "Chapter 27 Interlude: Thread
    # API" against a structure index of 28, because the book's numbering starts at 1.
    m = re.search(r"(?:Chapter|chapter|الفصل)\s*(\d+)", title)
    if m:
        out["chapter"].add(int(m.group(1)))
    m = re.match(r"ch(\d+)", chapter or "")
    if m:
        out["chapter"].add(int(m.group(1)))
    # A chapter number the page does not print cannot be checked: a book whose chapters
    # are unnumbered pages (xv6, hpbn) leaves the site's own ordering as the only
    # candidate, and a card that agrees with the ordering while the book numbers
    # differently is not a card with a wrong number. Those claims are reported as
    # unverifiable and do not fail - the same split the manifest-order check makes
    # between "disagree" and "unverifiable".
    state = numbering_state(book)
    out["_state"] = state
    if state == "not-numbered":
        # The book prints no chapter numbers at all, so a number on the page is the site's
        # ordering and not the book's, and a card that prints one invents it.
        out["chapter"] = set()
    chapters = structure(book)
    entry = next((c for c in chapters if c.get("key") == chapter), None)
    if entry:
        volume = volume_of(chapters, entry)
        if volume is not None:
            out["volume"].add(volume)
    return out


def number_value(words):
    """The number a run of Arabic or Latin words prints, or None."""
    words = [w for w in words if w]
    if not words:
        return None
    digits = []
    for word in words:
        if word == "و":
            continue
        if len(word) > 2 and word.startswith("و") and (word[1:] in ORDINAL_ONES or word[1:] in ORDINAL_TENS):
            # "السابع والعشرون" is 27: the conjunction is part of the number.
            word = word[1:]
        if DOTTED.match(word):
            digits.append(word)
        elif word in ORDINAL_ONES:
            digits.append(ORDINAL_ONES[word])
        elif word in ORDINAL_TENS:
            digits.append(ORDINAL_TENS[word])
        elif word.isdigit():
            digits.append(int(word))
        else:
            return None
    if not digits:
        return None
    if len(digits) == 1:
        value = digits[0]
        return value if isinstance(value, str) else int(value)
    if all(isinstance(d, int) for d in digits):
        # "الحادي عشر" is 11, "الثاني والعشرون" is 22.
        return sum(digits) if min(digits) < 10 <= max(digits) else int("".join(str(d) for d in digits))
    return None


def number_claims(byline):
    """What a byline says about where the page sits, and whether it says anything else.

    Returns (claims, carries_a_name). A claim is (family, number). A byline whose only
    content is numbers and unit words carries no name, and is judged by those numbers.
    """
    # Digits keep their dots: "القسم ١٫١" is section 1.1, and normalise() would read the
    # separator as punctuation and hand back two numbers.
    text = DIACRITICS.sub("", str(byline or ""))
    text = text.translate(str.maketrans("٠١٢٣٤٥٦٧٨٩٫", "0123456789."))
    text = text.translate(str.maketrans("أإآٱ", "اااا")).replace("ى", "ي").replace("ة", "ه")
    text = re.sub(r"[^\w\u0600-\u06ff.]+", " ", text)
    tokens = re.sub(r"\s+", " ", text).strip().split()
    claims, used = [], set()
    i = 0
    while i < len(tokens):
        family = UNIT_FAMILIES.get(tokens[i])
        if not family:
            i += 1
            continue
        used.add(i)
        words, j = [], i + 1
        while j < len(tokens) and len(words) < 3:
            token = tokens[j]
            bare = token[1:] if token.startswith("و") and len(token) > 2 else token
            if DOTTED.match(token) or bare in ORDINAL_ONES or bare in ORDINAL_TENS or token == "و":
                words.append(tokens[j])
                used.add(j)
                j += 1
                if DOTTED.match(words[-1]):
                    break
            else:
                break
        value = number_value(words)
        if value is not None:
            claims.append((family, value))
        i = j
    rest = [t for k, t in enumerate(tokens) if k not in used and t not in FILLER]
    name_rest = [t for t in rest if not DOTTED.match(t)]
    if not rest:
        return claims, False
    if not name_rest:
        # A bare number names a section: sicp's cards print "5.5".
        for token in rest:
            claims.append(("section", token))
        return claims, False
    return claims, True


def claim_reason(claims, has_name, numbers):
    """Why a failing card is not a disagreement, or None when it is one.

    A card that prints a number the destination page carries under that family and
    does not match it is naming something the page does not have, and stays a finding.
    A card whose numbers the page prints nothing for cannot be checked: it is reported
    as unverifiable and does not fail, which is the same split the manifest-order check
    makes.
    """
    if not claims:
        return "paraphrase" if has_name else "names nothing"
    checkable = [(f, v) for f, v in claims if (numbers or {}).get(f)]
    if not checkable:
        return "unverifiable number"
    if number_names_page(checkable, numbers):
        return "paraphrase"
    return None


def number_names_page(claims, numbers):
    """Whether one of the byline's numbers is a number the destination page owns."""
    for family, value in claims:
        owned = numbers.get(family) or set()
        if value in owned:
            return True
        if family == "section" and str(value) in owned:
            return True
        if isinstance(value, str) and value.isdigit() and int(value) in owned:
            return True
    return False


VIDEO_CLAIM = re.compile(r"الفيديو\s+[^\u00b7]+")


def judged(byline, target, numbers=None):
    """Whether a byline names the destination: by name, chrome optional, or by its number."""
    if not byline or not target:
        return False
    if carries(plain(byline), plain(target)):
        return True
    if name_carried(plain(byline), plain(target)):
        claim = VIDEO_CLAIM.search(plain(byline))
        if claim:
            return carries(claim.group(0).strip(), plain(target))
        return True
    claims, has_name = number_claims(byline)
    if not claims:
        return False
    checkable = [(family, value) for family, value in claims if (numbers or {}).get(family)]
    if checkable:
        # The page prints a number of this family: the card must carry it.
        return number_names_page(checkable, numbers)
    # The page prints no number of this family. Whether that is a book that numbers
    # nothing - where the card invents an ordinal - or a book whose numbering cannot be
    # read off the page, is a fact video/chapter-numbering.tsv owns.
    if numbers is not None and numbers.get("_state") == "not-numbered":
        return False
    # Unnumbered and unconfirmable, or no row in the table: nothing to compare.
    return True


def read_accepted(path=ACCEPTED):
    """The accepted cards, by identity, with the header lines that say what they are."""
    out, header = {}, []
    if not os.path.exists(path):
        return out, header
    for line in open(path, encoding="utf-8"):
        line = line.rstrip("\n")
        if not line.strip():
            continue
        if line.startswith("#"):
            header.append(line)
            continue
        cells = line.split("\t")
        if len(cells) < 3:
            continue
        out[cells[0]] = {"card": cells[1], "target": cells[2]}
    return out, header


def identity(row):
    return "%s#%s" % (row["spec"], row["scene"])


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--gate", action="store_true")
    ap.add_argument("--update-accepted", action="store_true")
    ap.add_argument("--specs", default=SPECS)
    args = ap.parse_args(argv)

    doc = json.load(open(MAP, encoding="utf-8"))["videos"]
    cards = fails = unresolved = unverifiable = 0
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
        declared = page_name(parts[i + 1], parts[i + 2], page)
        target = declared or (row["label"] if row else page_title(parts[i + 1], parts[i + 2], page))
        numbers = destination_numbers(parts[i + 1], parts[i + 2] if take == 4 else None, page)
        if judged(by, target, numbers):
            named = carries(plain(by), plain(target) or "") or name_carried(plain(by), plain(target) or "")
            if not named:
                claims, _ = number_claims(by)
                if claims and not [(f, v) for f, v in claims if (numbers or {}).get(f)]:
                    unverifiable += 1
            continue
        fails += 1
        if not target:
            unresolved += 1
        rows.append({"spec": os.path.relpath(s, REPO), "scene": last.get("id"),
                     "byline": by, "key": key, "target": target,
                     "row_exists": bool(row)})

    print(f"closing cards with a byline and a url: {cards}")
    print(f"cards whose byline names neither the destination nor its own number: {fails}")
    print(f"  of those, destination resolves to no row and no page title: {unresolved}")
    print(f"cards that pass on a unit number the destination page does not print: {unverifiable}"
          f" (reported, not findings)")

    if args.update_accepted:
        today = datetime.date.today().isoformat()
        with open(ACCEPTED, "w", encoding="utf-8") as fh:
            fh.write("# Closing cards accepted by main's ruling of 20 Dec 2026: a card that names the\n")
            fh.write("# destination in its own words is not a defect. One row per card, and the gate\n")
            fh.write("# fails on any failing card that is not here and on any row whose card no longer\n")
            fh.write("# fails. The list may only fall. New cards print the destination's own name.\n")
            fh.write("# population: %d closing cards measured %s; failing and accepted: %d\n" % (cards, today, fails))
            fh.write("# columns: spec#scene<TAB>card byline<TAB>destination name\n")
            for r in rows:
                fh.write("%s\t%s\t%s\n" % (identity(r), r["byline"].replace("\t", " "),
                                             (r["target"] or "").replace("\t", " ")))
        print(f"accepted list written: {os.path.relpath(ACCEPTED, REPO)} ({fails} of {cards} cards)")
        return 0

    accepted, header = read_accepted()
    for line in header:
        if "population:" in line:
            print(line.lstrip("# ").strip())
    new = [r for r in rows if identity(r) not in accepted]
    seen = {identity(r) for r in rows}
    stale = [k for k in accepted if k not in seen]
    print(f"accepted cards that still fail: {len(rows) - len(new)} of {len(accepted)} rows in the list")
    status = 0
    if new:
        print(f"FAIL: {len(new)} failing card(s) are not in the accepted list")
        shown = new[:40]
        print(f"  the {len(shown)} card(s) below are new, not accepted - " +
              ("" if len(new) <= 40 else f"a sample capped at 40; {len(new) - 40} more are not printed"))
        for r in shown:
            print("  %s -> %s" % (identity(r), r["key"]))
            print("      card:  %r" % r["byline"])
            print("      name:  %r" % r["target"])
        status = 1
    if stale:
        print(f"STALE: {len(stale)} row(s) in the accepted list no longer fail - drop them in this commit")
        for k in stale[:40]:
            print("  %s  card: %r" % (k, accepted[k]["card"]))
        status = 1
    if status and not args.gate:
        return 0
    return status


if __name__ == "__main__":
    sys.exit(main())
