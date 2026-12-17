#!/usr/bin/env python3
"""Compare a spec's narration lines against transcripts of the clips that say them.

This is a lead generator, never a gate. It cannot fail a build and it is not in
any chain: what it produces is a list of places to look, and the decision about
whether a difference matters belongs to whoever reads the list.

Why it exists: every other gate reads the file. Duration, cuts, loudness,
captions and the poster all pass on a take that says the opposite of its line.
Two clips did exactly that - «بلا انفجار» came back «بالانفجار», and «نظام
اقترحه» came back «نيلامون اقترحه» - and both were found by reading the words
and by nothing else.

The transcripts come from `tools read --file-path <wav>`, which returns the
recogniser's text. Save each one as <scene-id>.txt in a directory and point this
at it:

    python3 scripts/video/check_transcripts.py \
        --spec video/specs/mathematics-for-cs/ch10-directed-graphs-3.json \
        --transcripts /tmp/tr

What it cannot tell you, and this list is the reason it is a lead generator:

  - numerals come back as digits, Latin names transliterated (Rivest -> ريفست),
    Z_n as "Z n", φ as فاي;
  - diacritics, shadda and tanween are dropped, and punctuation becomes stops;
  - a word whose form depends on a case ending can be flattened inside a full
    sentence even when the same voice carries it in a short phrase. A control
    that speaks the phrase alone will therefore over-convict a take: on
    17 Dec a control kept «علاقتا» and the full sentence did not, so the
    control proved nothing about the take.

So: a difference in the words is a lead. A difference in their dress is not.
"""

from __future__ import annotations

import argparse
import difflib
import json
import os
import re
import sys

ARABIC = "\u0600-\u06FF"
# Arabic punctuation lives inside the Arabic block, so it survives a "not a letter"
# strip and then arrives as a word of its own: a comma the recogniser added would
# outrank a changed verb in the report. Removed before anything else.
PUNCT = "\u060c\u061b\u061f\u066a\u066b\u066c\u06d4\u066d"


def body(raw):
    """The transcript text, without the audio header `tools read` prints first."""
    m = re.search(r"Transcript:\s*(.*)", raw, re.S)
    return (m.group(1) if m else raw).strip()


def norm(text):
    """Fold the differences the recogniser makes and nothing else."""
    text = re.sub("[%s]" % PUNCT, " ", text)
    text = re.sub(r"[^\w\s%s]" % ARABIC, " ", text)
    text = re.sub(r"[إأآ]", "ا", text)
    text = re.sub(r"[ًٌٍَُِّْـ]", "", text)
    return " ".join(text.split())


def spans(a, b):
    """The words that differ, as short before/after runs."""
    aw, bw = a.split(), b.split()
    out = []
    for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, aw, bw).get_opcodes():
        if op == "equal":
            continue
        out.append((" ".join(aw[i1:i2]), " ".join(bw[j1:j2])))
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--spec", required=True)
    ap.add_argument("--transcripts", required=True)
    ap.add_argument("--below", type=float, default=0.93,
                    help="report clips under this similarity (default 0.93)")
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()

    with open(args.spec, encoding="utf-8") as fh:
        spec = json.load(fh)

    leads = []
    read = 0
    for scene in spec.get("scenes") or []:
        sid = scene.get("id")
        line = scene.get("narration") or ""
        path = os.path.join(args.transcripts, "%s.txt" % sid)
        if not (sid and line) or not os.path.exists(path):
            continue
        with open(path, encoding="utf-8") as fh:
            heard = body(fh.read())
        if not heard:
            continue
        read += 1
        a, b = norm(line), norm(heard)
        ratio = difflib.SequenceMatcher(None, a.split(), b.split()).ratio()
        if ratio < args.below:
            leads.append({
                "scene": sid,
                "similarity": round(ratio, 3),
                "differences": [{"spec": x, "heard": y} for x, y in spans(a, b)],
            })

    leads.sort(key=lambda r: r["similarity"])
    if args.json:
        print(json.dumps({"spec": os.path.basename(args.spec), "clips_read": read,
                          "leads": leads}, ensure_ascii=False, indent=2))
        return 0

    print("%s: %d clip(s) read, %d under %.2f"
          % (os.path.basename(args.spec), read, len(leads), args.below))
    for lead in leads:
        print("  %.2f  %s" % (lead["similarity"], lead["scene"]))
        for d in lead["differences"]:
            print("      spec: %s" % (d["spec"] or "(nothing)"))
            print("      heard: %s" % (d["heard"] or "(nothing)"))
    print("  a lead, not a verdict: the recogniser's conventions are listed at the "
          "top of this file, and a difference in the words is the only kind worth "
          "acting on.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
