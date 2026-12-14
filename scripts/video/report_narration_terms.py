#!/usr/bin/env python3
"""Count closing-card terms the clip never says, per book, in two classes.

Class 1, absent: no scene in the clip says the term in any form. The card names a
subject the audio never describes.

Class 2, form: the exact form is missing but the clip says another form of the same
word. Arabic inflects, so this is the class that fired on correct clips before the
check compared roots instead of exact forms.

Read only. Nothing here rebuilds or edits a spec.

Usage: python3 scripts/video/report_narration_terms.py [--class absent|form|both]
"""
import argparse
import collections
import glob
import json
import os
import sys

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(REPO, "scripts", "video"))
import qc  # noqa: E402


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--class", dest="klass", default="both",
                    choices=("absent", "form", "both"))
    ap.add_argument("--rows", action="store_true", help="print one line per finding")
    args = ap.parse_args(argv)

    files = sorted(glob.glob(os.path.join(REPO, "video", "specs", "**", "*.json"),
                             recursive=True))
    absent = collections.Counter()
    form = collections.Counter()
    absent_terms = collections.Counter()
    form_terms = collections.Counter()
    rows = []
    specs_read = 0
    for path in files:
        try:
            spec = json.load(open(path, encoding="utf-8"))
        except (OSError, ValueError):
            continue
        specs_read += 1
        book = spec.get("book") or os.path.basename(os.path.dirname(path))
        for finding in qc.gate_closing_narration(spec):
            sid, title, terms, kind = finding
            if kind == "absent":
                absent[book] += 1
                absent_terms[book] += len(terms)
                rows.append((kind, book, os.path.relpath(path, REPO), sid, title, terms))
            else:
                form[book] += 1
                form_terms[book] += len(terms)
                rows.append((kind, book, os.path.relpath(path, REPO), sid, title, terms))

    books = sorted(set(absent) | set(form), key=lambda b: (-absent[b], -form[b], b))
    print("%-32s %8s %8s" % ("book", "absent", "form"))
    for b in books:
        print("%-32s %8d %8d" % (b, absent[b], form[b]))
    print()
    print("%d spec(s) read. %d closing card(s) name a subject no scene says in any form "
          "(%d term(s)). %d card(s) name a term the clip says in another form (%d term(s))."
          % (specs_read, sum(absent.values()), sum(absent_terms.values()),
             sum(form.values()), sum(form_terms.values())))
    if args.rows:
        print()
        for kind, book, rel, sid, title, terms in rows:
            if args.klass != "both" and args.klass != kind:
                continue
            print("%-6s %s\n       %s %s: %r -> %s"
                  % (kind.upper(), rel, sid, "", title, ", ".join(terms)))
    return 0


if __name__ == "__main__":
    sys.exit(main())
