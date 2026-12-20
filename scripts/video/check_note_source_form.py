#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A closing note is source, not a copy of the frame.

qc.card_note_plain is the form a spec holds: the credit, then the register's marker.
qc.card_note is what the card draws from it: the same line with the Latin marker or URL
wrapped in a bidi isolate, the register's terms group appended, and the translation
sentence appended. An author who copies the rendered line back into the spec has written
the frame into the source, and the next build reprints the decoration or nests another
pair. That is not a style question - on 20 December a build wrote its in-memory spec back
over the file and 51 closing notes kept the pair, and twelve of my own reconstruction specs
carried the rendered line until the licence gate named them.

write_spec refuses isolates in a note or title, but only for a caller that calls it. This
check reads the files, so it binds an author who has never heard of write_spec.

Two signatures, both visible in the source and neither a matter of taste:

  ISOLATE  a bidi isolate character (U+2066 LRI, U+2067 RLI, U+2068 FSI, U+2069 PDI) in
           the closing note. On a closing card these are render-time decorations and belong
           in the frame. A mixed-script heading may legitimately carry one, which is why
           video/bidi-isolate-baseline.tsv exists and why this check judges the note only.

  GROUP    the register's terms group sitting in the note while the register's own
           required_credit does not carry it. That is the group qc.card_note appends at
           render time; finding it in the file means the file was written from a card.

What this check does not catch: a note copied from a frame with no isolate and different
wording. That one is the licence gate's business - check_licence_per_video.py's "card does
not print the book's credit line" - which is what named my twelve.

A file that cannot be read is a failure, a baseline row that no longer flags is a stale row
and a failure, and a scan that finds no specs at all is a failure: an empty result from a
broken scan reads exactly like a clean tree.

    python3 scripts/video/check_note_source_form.py
    python3 scripts/video/check_note_source_form.py --update-baseline   # only to prune
"""

from __future__ import annotations

import argparse
import glob
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import qc  # noqa: E402  the renderer, so the group this judges is the group the card appends

ISOLATES = {"\u2066": "LRI", "\u2067": "RLI", "\u2068": "FSI", "\u2069": "PDI"}
BASELINE = os.path.join("video", "closing-note-source-baseline.tsv")
SPECS = os.path.join("video", "specs")
HEADER = (
    "# Closing notes that legitimately carry a render-time signature: an allowlist, not a queue.\n"
    "# Every row names the file, the signature and the reason it is kept. A file NOT here fails\n"
    "# the run, a row with no reason fails it too, and a row whose file no longer flags is stale\n"
    "# and also fails, because a baseline that is never pruned stops meaning anything.\n"
    "#\n"
    "# signature is ISOLATE (a bidi isolate in the note) or GROUP (the register's terms group,\n"
    "# which qc.card_note appends at render time, already present in the file).\n"
    "#\n"
    "# file\tsignature\treason\n"
)


def closing_note(spec):
    """The note of the spec's last closing scene, or None if it has no closing card."""
    closing = [s for s in (spec.get("scenes") or []) if s.get("template") == "closing"]
    if not closing:
        return None
    return closing[-1].get("note") or ""


def scan(root=".", licences=None):
    """Every spec whose closing note is in rendered form, and every file that failed."""
    found, errors = {}, []
    paths = sorted(glob.glob(os.path.join(root, SPECS, "**", "*.json"), recursive=True))
    if not paths:
        errors.append("no spec files found under %s - the scan cannot have judged anything" % SPECS)
        return found, errors, 0
    for path in paths:
        try:
            with open(path, encoding="utf-8") as fh:
                spec = json.load(fh)
        except (OSError, UnicodeDecodeError, ValueError) as exc:
            errors.append("%s: %s" % (path, exc))
            continue
        note = closing_note(spec)
        if note is None:
            continue
        book = spec.get("book") or os.path.basename(os.path.dirname(path))
        row = (licences or {}).get(book) or {}
        required = (row.get("required_credit") or "").replace("\u2066", "").replace("\u2069", "")
        marks = {name: note.count(ch) for ch, name in ISOLATES.items() if note.count(ch)}
        if marks:
            found[os.path.normpath(path)] = ("ISOLATE", ", ".join(sorted(marks)))
            continue
        group = qc.terms_group(row)
        if group and group in note and group not in required:
            found[os.path.normpath(path)] = ("GROUP", group[:60])
    return found, errors, len(paths)


def load_baseline(path=BASELINE):
    rows, errors = {}, []
    if not os.path.exists(path):
        return rows, errors
    with open(path, encoding="utf-8") as fh:
        for n, line in enumerate(fh, 1):
            if line.startswith("#") or not line.strip():
                continue
            if line.startswith("file\t"):
                continue
            f = line.rstrip("\n").split("\t")
            if len(f) < 3 or not f[2].strip():
                errors.append("%s:%d: a baseline row needs a file, a signature and a reason" % (path, n))
                continue
            rows[os.path.normpath(f[0])] = (f[1].strip(), f[2].strip())
    return rows, errors


def write_baseline(found, path=BASELINE, reasons=None):
    reasons = reasons or {}
    with open(path, "w", encoding="utf-8") as fh:
        fh.write(HEADER)
        for file in sorted(found):
            sig, detail = found[file]
            reason = reasons.get(file) or detail or "kept"
            fh.write("%s\t%s\t%s\n" % (file, sig, reason))


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--root", default=".", help="repository root (default: .)")
    ap.add_argument("--update-baseline", action="store_true",
                    help="rewrite the baseline from the current tree; only to prune it")
    args = ap.parse_args(argv)

    licences = qc.load_licences()
    found, errors, scanned = scan(args.root, licences)
    baseline, base_errors = load_baseline(os.path.join(args.root, BASELINE))
    errors.extend(base_errors)

    if args.update_baseline:
        write_baseline(found, os.path.join(args.root, BASELINE))
        print("baseline written: %d row(s) from %d spec file(s)" % (len(found), scanned))
        return 0

    new = {f: v for f, v in found.items() if f not in baseline}
    stale = {f: v for f, v in baseline.items() if f not in found}

    print("closing notes: %d spec file(s) read, %d in rendered form, %d known in %s"
          % (scanned, len(found), len(found) - len(new), BASELINE))
    for file, (sig, detail) in sorted(new.items()):
        print("  FAIL %s - %s in the closing note (%s)" % (file, sig, detail))
    for file in sorted(stale):
        print("  FAIL %s - baseline row no longer flags; prune it with --update-baseline" % file)
    for err in errors:
        print("  ERROR %s" % err)

    failures = len(new) + len(stale) + len(errors)
    if failures:
        print("check_note_source_form: %d failure(s)" % failures)
        return 1
    print("check_note_source_form: ok - every closing note is in the source form")
    return 0


if __name__ == "__main__":
    sys.exit(main())
