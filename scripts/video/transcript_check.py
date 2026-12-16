#!/usr/bin/env python3
"""Compare each clip's transcript against its narration text.

A gate cannot read Arabic grammar, and it cannot hear a wrong word form either.
This reads each clip with `tools read`, normalises both sides, and lists the
clips whose transcript does not cover the narration, so a person can read the
short list instead of every clip.

It is a flag, not a verdict: recognisers mangle Latin names and dialect forms,
so a low score means "look at this one", and a high score does not prove the
audio is right - it only means no word went missing.

usage: python3 transcript_check.py <spec.json> <wav-dir>
"""
import json
import os
import re
import subprocess
import sys

DIACRITICS = re.compile(r"[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640]")
AR_PUNCT = re.compile("[\u060c\u061b\u061f\u066a\u066b\u066c\u06d4]")
PUNCT = re.compile(r"[^\w\s\u0600-\u06ff]")


def norm(text):
    text = DIACRITICS.sub("", text)
    text = text.replace("أ", "ا").replace("إ", "ا").replace("آ", "ا")
    text = text.replace("ى", "ي").replace("ة", "ه")
    text = AR_PUNCT.sub(" ", text)
    text = PUNCT.sub(" ", text)
    return [w for w in text.split() if w]


def transcript(path):
    res = subprocess.run(["tools", "read", "--file-path", path],
                         capture_output=True, text=True)
    out = res.stdout
    if "Transcript:" in out:
        out = out.split("Transcript:", 1)[1]
    return out.strip()


def main():
    spec_path, wav_dir = sys.argv[1], sys.argv[2]
    spec = json.load(open(spec_path, encoding="utf-8"))
    rows = []
    for sc in spec.get("scenes", []):
        wav = os.path.join(wav_dir, sc["id"] + ".wav")
        if not os.path.exists(wav):
            rows.append((0.0, sc["id"], "no clip", []))
            continue
        heard = transcript(wav)
        want = norm(sc.get("narration", ""))
        got = set(norm(heard))
        missing = [w for w in want if w not in got]
        cover = 1.0 - (len(missing) / len(want)) if want else 1.0
        rows.append((cover, sc["id"], heard, missing))
    rows.sort()
    print(f"clips checked: {len(rows)}  (lowest coverage first)")
    for cover, sid, heard, missing in rows:
        if cover >= 0.97:
            continue
        print(f"  {sid}  coverage {cover:.2f}")
        if missing:
            print("    words in the text, not in the transcript: " + " ".join(missing[:8]))
        print("    heard: " + (heard[:180] if heard else "(no transcript)"))
    clean = sum(1 for r in rows if r[0] >= 0.97)
    print(f"clips at 0.97 coverage or better: {clean} of {len(rows)}")


if __name__ == "__main__":
    main()
