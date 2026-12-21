#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Fail when a closing note credits a book that is not the film's own.

On 21 Dec 2026 a better-auth card credited Bereket Engida (MIT) and then, in the same note,
"Database Foundations - Steven Engels, Jan Van Hee and Bram Van Impe". A film about Better Auth
credited the authors of a Dutch database course. The renderer was innocent: the spec carried the
string, assembled from the wrong row and never read back.

The builder's test for this class was "does a note name two books", and it found the one card.
That test only catches a note naming the wrong book *beside* the right one; a note naming only
the wrong book passes it, and so does a note naming none. This asks the question that closes the
class, against the register rather than against a count of book names:

  - the note must carry its own book's `required_credit`, and
  - it must carry no other book's `required_credit`.

Both halves are needed and they fail differently: a note missing its own credit is an
unattributed card, and a note carrying another book's credit is a false attribution. Each is
reported with the book it belongs to and the book it names, so the queue is a list of pairs
rather than a count.

Comparison is on a normalised form - isolates removed, no-break spaces folded to spaces,
whitespace collapsed - because the composer and the register spell the same credit with
different invisible characters around the URI.
"""
import glob
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
if ROOT not in sys.path:
    sys.path.insert(0, ROOT)

from scripts.video import qc      # noqa: E402

ISOLATES = "\u2066\u2067\u2068\u2069"


def norm(text):
    t = "".join(c for c in (text or "") if c not in ISOLATES)
    t = t.replace("\u00a0", " ")
    return re.sub(r"\s+", " ", t).strip()


def words(text):
    """The credit as a list of words, with the decoration taken out.

    The first version of this compared the note to the register as a string and reported 88
    cards. Every one of the 88 was punctuation: the go-tasker cards print an Arabic comma
    where the register has a semicolon, and the use-the-index-luke cards print a middle dot
    between the URI and the parenthetical. Not one of them lacked a name or a licence - which
    is what the check exists to find - so the comparison is on words, not on the string, and a
    card that drops a name still fails because that word is gone.
    """
    t = "".join(c for c in (text or "") if c not in ISOLATES).replace("\u00a0", " ")
    t = re.sub(r"[\u060c\u061b:,.!?()\[\]\u00ab\u00bb\u00b7\u00a9\u061f\u0640]", " ", t)
    return [w for w in re.split(r"\s+", t) if w]


BASELINE = os.path.join(ROOT, "video", "note-own-book-baseline.tsv")


def load_baseline(path=None):
    """Findings that are a known queue rather than a pass.

    Every spec is judged on every run: a finding listed here is printed and allowed, a
    finding that is not listed fails the run, and a row whose finding has gone is reported
    so the baseline cannot quietly outlive the thing it was written for.
    """
    path = path or BASELINE
    out = {}
    if not os.path.exists(path):
        return out
    import csv as _csv
    with open(path, encoding="utf-8") as fh:
        lines = [l for l in fh if not l.startswith("#")]
    for rec in _csv.DictReader(lines, delimiter="\t"):
        if rec.get("spec"):
            out[rec["spec"]] = rec
    return out


def main(argv=None):
    import argparse
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--write-baseline", dest="args_write_baseline", default=None,
                    help="write the current findings to this baseline file and report")
    args = ap.parse_args(argv)
    args_write_baseline = args.args_write_baseline
    licences = qc.load_licences()
    credits = {b: norm(r.get("required_credit") or "") for b, r in licences.items()}
    credits = {b: c for b, c in credits.items() if c}
    # A credit is only evidence of a book when it is distinctive. Two register rows carry the
    # generic phrase "المصدر لا يذكر ترخيصًا" and nothing else, and that phrase is the tail of
    # dozens of other books' credits: matching on it made 408 cards look as though they credited
    # kinney. So a foreign credit is looked for by the book's own title, and only when the title
    # is long enough to be a name rather than a word.
    titles = {b: norm(r.get("source_title") or "") for b, r in licences.items()}
    # A credit that two books share is not evidence of either: Crafting Interpreters and Game
    # Programming Patterns are both Robert Nystrom under the same terms, so their credits are
    # the same string, and a full-credit match named the other book on 61 correct cards.
    shared = {}
    for b, c in credits.items():
        shared.setdefault(c, set()).add(b)
    distinctive = {b: c for b, c in credits.items() if len(c) >= 40 and len(shared[c]) == 1}
    files = sorted(glob.glob(os.path.join(ROOT, "video", "specs", "**", "*.json"),
                             recursive=True))
    judged = 0
    unjudged = []
    missing = []
    foreign = []
    for path in files:
        try:
            spec = json.load(open(path, encoding="utf-8"))
        except ValueError:
            continue
        closing = [s for s in (spec.get("scenes") or [])
                   if (s.get("template") or "") == "closing"]
        if not closing:
            continue
        raw = closing[-1].get("note") or ""
        if not raw.strip():
            continue
        book = (spec.get("book") or "").strip()
        if not book:
            parts = os.path.relpath(path, ROOT).split(os.sep)
            book = parts[2] if len(parts) > 3 else ""
        if book not in credits:
            unjudged.append((os.path.relpath(path, ROOT), book,
                             "no register row with a required credit for this book"))
            continue
        judged += 1
        note = words(qc.card_note(book, raw, licences) or raw)
        absent = [w for w in words(credits[book]) if w not in note]
        if absent:
            missing.append((os.path.relpath(path, ROOT), book,
                            "lacks " + ", ".join(absent[:4])))
        for other in credits:
            if other == book:
                continue
            title = titles.get(other) or ""
            named = len(title) >= 5 and title in note
            whole = other in distinctive and distinctive[other] in note
            if named or whole:
                foreign.append((os.path.relpath(path, ROOT), book, other))
    if args_write_baseline:
        with open(args_write_baseline, "w", encoding="utf-8") as fh:
            fh.write("# Closing notes that do not yet carry their own book's register credit.\n")
            fh.write("# One row per spec. A finding listed here is printed and allowed; a "
                     "finding\n# that is not listed fails the run, and a row whose finding has "
                     "gone is reported.\n")
            fh.write("spec\tbook\treason\n")
            for rel, book, why in missing:
                fh.write("%s\t%s\t%s\n" % (rel, book,
                                             "the note does not carry the register's "
                                             "required credit for this book"))
        print("note-own-book: wrote %d baseline row(s) to %s" % (len(missing),
                                                                args_write_baseline))
    baseline = load_baseline()
    known = [m for m in missing if m[0] in baseline]
    new_missing = [m for m in missing if m[0] not in baseline]
    gone = sorted(set(baseline) - {m[0] for m in missing})
    print("note-own-book: %d closing note(s) judged against the register, %d could not be "
          "judged, %d missing their own book's credit (%d of them on the baseline), %d "
          "carrying another book's credit, %d baseline row(s) whose finding has gone"
          % (judged, len(unjudged), len(missing), len(known), len(foreign), len(gone)))
    by_book = {}
    for rel, book, _ in new_missing:
        by_book.setdefault(book, []).append(rel)
    for book in sorted(by_book, key=lambda b: -len(by_book[b])):
        print("  MISSING %-28s %3d card(s), e.g. %s"
              % (book, len(by_book[book]), by_book[book][0]))
    for rel, book, other in foreign:
        print("  FOREIGN %-40s this book %s, names %s" % (rel, book, other))
    for rel in gone:
        print("  GONE     %-40s is on the baseline and no longer fails; take the row out"
              % rel)
    for rel, book, why in unjudged[:10]:
        print("  UNJUDGED %-40s %s: %s" % (rel, book, why))
    return 1 if (new_missing or foreign or gone) else 0


if __name__ == "__main__":
    sys.exit(main())
