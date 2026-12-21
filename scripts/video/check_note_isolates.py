#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Fail when a closing note leaves a bidi isolate character in one of its atoms.

A note may wrap its URI in an isolate pair, and the card lifts the URI out of the note and
prints it as its own atom. On 21 Dec that lift took the URL and left the pair behind - one
orphan in the credit, the other stripped away with the atom - on 1,093 of 2,640 closing
notes in 37 of 54 books. The character has no glyph and dies at the block boundary, so no
pixel changed and nothing on the card looked wrong; it matters for a reader who copies the
credit and takes a control character with it, and it would matter more if the credit and
the licence ever shared a block.

So this counts the characters in each atom. It is a counted population, not a sample: it
says how many notes it read and how many carry a URI, so a run that reads nothing is
visible as a broken check rather than a clean pass.
"""
import glob
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
if ROOT not in sys.path:
    sys.path.insert(0, ROOT)

from scripts.video import qc       # noqa: E402
from scripts.video import scenes  # noqa: E402

ISOLATES = "\u2066\u2067\u2068\u2069"


def main():
    files = sorted(glob.glob(os.path.join(ROOT, "video", "specs", "**", "*.json"),
                             recursive=True))
    checked = with_uri = 0
    bad = []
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
        # The note as the pipeline prints it, not as the spec stores it: the composer is
        # what wraps a URI in its isolate pair (qc.isolate_latin_urls), so a gate reading
        # the spec's raw note never sees the pair and cannot see the lift that splits it.
        note = qc.card_note(spec.get("book"), raw, qc.load_licences()) or raw
        checked += 1
        credit, licence, uri = [v or "" for v in scenes.note_blocks(note)]
        if uri:
            with_uri += 1
        for name, value in (("credit", credit), ("licence", licence), ("uri", uri)):
            if any(c in ISOLATES for c in value):
                bad.append((os.path.relpath(path, ROOT), name, value[-40:]))
    print("note-isolates: %d closing note(s) checked, %d carrying a URI, %d with an isolate "
          "left in an atom" % (checked, with_uri, len(bad)))
    for rel, name, tail in bad[:40]:
        print("  %s: the %s carries an isolate character: %r" % (rel, name, tail))
    if len(bad) > 40:
        print("  ... and %d more" % (len(bad) - 40))
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
