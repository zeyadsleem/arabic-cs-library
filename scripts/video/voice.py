# -*- coding: utf-8 -*-
"""The narrator a film actually carries, measured from the film's own audio.

Every other gate in this chain reads a file and certifies it, or reads the spec
and certifies it. None of them listens. On 20 Dec a batch of films was narrated
with the local piper voice while their specs declared the Gemini voice `Achird`;
every gate passed, the films went to the archive, and nothing said so. The record
was accurate and the artefact was a different narrator, which a reader hears in
five seconds.

So this measures the thing the user hears: the median pitch of the speech and how
far that pitch moves, by autocorrelation over the film's own audio. Expressive
narration moves a lot; a small VITS model barely moves at all. Measured over 60
seconds, the two voices in this library do not overlap in either number:

    piper-kareem   F0 107.4-116.8 Hz   spread 16.4-23.4
    achird         F0 128.0-158.4 Hz   spread 50.8-79.7

The reference is data in `video/voice-reference.json`, measured once, with the
films it came from and the date. It is never recomputed from whatever is on the
box: a box that only has piper would calibrate to piper and pass everything,
which is exactly how the first batch happened.

The band answers one question and it is not "which voice is this". Achird's band is
[100, 200] Hz by [30, 145] Hz of spread, which is wide enough to swallow a second Gemini
voice with similar pitch movement: sicp--overview measures 111.9 Hz and 58.8 spread and
sits inside it, and the film is Charon - measured at 116.9 Hz on its second scene against
Charon reading the same words at 117.1, where Achird reads them at 142.9. The gate would
call that film Achird and never complain, and it is right to: the question it answers is
"is this the piper voice", because that is the defect that shipped. A pass here means "not
piper", never "identified".

A film with too little speech to measure is not a pass. It is `could not
measure`, which is a third outcome and is reported as such, because a gate that
answers a question it could not read is the defect this file exists to catch.
"""

from __future__ import annotations

import array
import json
import os
import subprocess
import sys

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
REFERENCE_PATH = os.path.join(REPO, "video", "voice-reference.json")
EXEMPT_PATH = os.path.join(REPO, "video", "voice-exempt.json")

RATE = 16000
FRAME = 640          # 40 ms at 16 kHz: two cycles of the lowest pitch we look for
HOP = 320            # 20 ms
MAX_FRAMES = 400     # spread across the window, so a long film costs what a short one does
MIN_VOICED = 60      # 1.2 s of actual speech, or we say we could not measure
RMS_FLOOR = 500      # int16 units; below this a frame is silence, not a quiet voice
LAG_MIN = RATE // 400
LAG_MAX = RATE // 70


def decode(path, start=10.0, seconds=60.0):
    """Mono 16 kHz int16 samples from `start`, or as much as the film has."""
    cmd = ["ffmpeg", "-v", "error", "-ss", str(start), "-t", str(seconds),
           "-i", path, "-ac", "1", "-ar", str(RATE), "-f", "s16le", "-"]
    proc = subprocess.run(cmd, capture_output=True)
    if proc.returncode != 0:
        return array.array("h"), proc.stderr.decode("utf-8", "replace")[-400:]
    buf = proc.stdout[: len(proc.stdout) // 2 * 2]
    samples = array.array("h")
    samples.frombytes(buf)
    return samples, ""


def _pitch_of(frame):
    """One frame's pitch by autocorrelation, or None when it carries no voice."""
    n = len(frame)
    total = 0
    for v in frame:
        total += v * v
    if (total / n) ** 0.5 < RMS_FLOOR:
        return None
    mean = total and (sum(frame) / n) or 0
    centred = [v - mean for v in frame]
    best, best_lag = -1.0, 0
    for lag in range(LAG_MIN, min(LAG_MAX, n - 8)):
        acc = 0.0
        for i in range(0, n - lag, 8):
            acc += centred[i] * centred[i + lag]
        if acc > best:
            best, best_lag = acc, lag
    if best_lag <= 0:
        return None
    # The search strides by one sample, so the lag is already the best whole one.
    return RATE / best_lag


def signature(path, start=10.0, seconds=60.0):
    """(signature, error) for a film. The signature is F0 median and IQR."""
    samples, err = decode(path, start=start, seconds=seconds)
    if (err or len(samples) < RATE) and start > 0:
        # A film shorter than the offset is not a film with no voice: read it from
        # the top before saying we could not measure it.
        samples, err = decode(path, start=0.0, seconds=seconds)
    if err or len(samples) < RATE:
        return None, err or "no audio in the first %.0fs" % seconds
    span = len(samples) - FRAME
    if span <= 0:
        return None, "audio shorter than one frame"
    stride = max(HOP, span // MAX_FRAMES)
    pitches = []
    for i in range(0, span, stride):
        f0 = _pitch_of(samples[i:i + FRAME])
        if f0:
            pitches.append(f0)
    if len(pitches) < MIN_VOICED:
        return None, ("only %d frames carried speech (need %d): the film is too "
                      "short or too quiet to judge" % (len(pitches), MIN_VOICED))
    pitches.sort()
    median = pitches[len(pitches) // 2]
    q1 = pitches[len(pitches) // 4]
    q3 = pitches[(3 * len(pitches)) // 4]
    return {"f0": round(median, 1), "spread": round(q3 - q1, 1),
            "frames": len(pitches), "seconds": round(len(samples) / RATE, 1)}, ""


def load_reference(path=None):
    with open(path or REFERENCE_PATH, encoding="utf-8") as fh:
        return json.load(fh)


def _inside(sig, band):
    return band["f0"][0] <= sig["f0"] <= band["f0"][1] and \
        band["spread"][0] <= sig["spread"] <= band["spread"][1]


def _name_of(voice, reference):
    for key, band in reference["voices"].items():
        if key == voice or band.get("name") == voice:
            return key
    return None


def judge(sig, declared, reference=None):
    """Problems with this film's narrator, or [] when it is the declared one."""
    reference = reference or load_reference()
    voices = reference["voices"]
    if not declared:
        return []
    key = _name_of(declared, reference)
    if key is None:
        return ["the spec declares voice %r, which has no reference in %s; add one "
                "measured from a known-good clip of that voice"
                % (declared, os.path.relpath(REFERENCE_PATH, REPO))]
    band = voices[key]
    if _inside(sig, band):
        return []
    others = [k for k, b in voices.items() if k != key and _inside(sig, b)]
    measured = "F0 %.1f Hz, spread %.1f over %d frames" % (sig["f0"], sig["spread"], sig["frames"])
    if others:
        heard = voices[others[0]]
        return ["this film is narrated in %s (%s) but the spec declares %s (%s, %s). "
                "The film is not defective and the narration is the wrong one. "
                "Either re-narrate with the declared voice, or change the spec's "
                "voice block to %s - and that second one is a decision about the "
                "book's narrator, not a fix."
                % (heard["name"], measured, band["name"],
                   "F0 %.1f Hz" % band["f0_median"], "spread %.1f" % band["spread_median"],
                   heard["name"])]
    return ["this film's narrator does not match %s (%s; expected F0 %.1f Hz, spread %.1f, "
            "measured %s) and does not match any other voice on record either. "
            "If it is a new voice, measure it from a known-good clip and add it to %s."
            % (band["name"], band["source"], band["f0_median"], band["spread_median"],
               measured, os.path.relpath(REFERENCE_PATH, REPO))]


def load_exempt(path=None):
    """The closed list of films that predate the gate. Empty when there is none."""
    path = path or EXEMPT_PATH
    if not os.path.exists(path):
        return {"date": "", "count": 0, "books": {}}
    with open(path, encoding="utf-8") as fh:
        return json.load(fh)


def exempt_pages(exempt):
    pages = set()
    for book in (exempt.get("books") or {}).values():
        pages.update(book.get("pages") or [])
    return pages


def exemption_note(exempt=None):
    """The line the chain prints on every run, so an exemption is never invisible."""
    exempt = exempt or load_exempt()
    if not exempt.get("count"):
        return ""
    return ("voice: %d films exempt under the %s list (%s)"
            % (exempt["count"], exempt.get("date") or "undated",
               ", ".join("%s %d" % (b, v["count"]) for b, v in sorted((exempt.get("books") or {}).items()))))


PIPER_NOTE = ("a pass on this check means not the piper voice, never identified as Achird: "
              "the achird band is wide enough to hold a second Gemini voice - sicp--overview "
              "measures Charon at 111.9 Hz / 58.8 spread and sits inside it.")


def piper_problems(sig, reference=None):
    """The piper band, judged whatever the spec declares and whatever the page is.

    The exemption list is a record of films that predate the narrator gate, and a
    film that measures as piper is not one of them when it is built again: the list
    exists so an old film is not refused for a voice nobody chose then, not so that
    a re-cut of it may keep that voice. So this runs before the declared-voice
    judgement and before the exemption, and a rebuild of a piper page fails here.
    """
    reference = reference or load_reference()
    band = reference["voices"].get("piper-kareem")
    if not band or not _inside(sig, band):
        return []
    return ["this film is narrated in %s (F0 %.1f Hz, spread %.1f), which is inside the "
            "piper voice's band - not the voice this library declares. "
            % (band.get("name") or "the piper voice", sig["f0"], sig["spread"]) + PIPER_NOTE]


def gate(path, spec):
    """The build gate: the film's narrator against the voice the spec declares.

    An exempt film is one named in the list, not one from an exempt book: a new
    film in an exempt book is still refused, because the list is a record of what
    predates the gate and not a licence for the book it sits in.
    """
    declared = (spec.get("voice") or {}).get("name")
    if not declared:
        return []
    sig, err = signature(path)
    if sig is None:
        return ["voice: could not measure the narrator, so this is not a pass: %s" % err]
    piper = piper_problems(sig)
    if piper:
        return ["voice: " + p for p in piper]
    problems = judge(sig, declared)
    if not problems:
        return []
    page = (spec.get("provenance") or {}).get("page")
    if page and page in exempt_pages(load_exempt()):
        return []
    return ["voice: " + p for p in problems]


def main(argv=None):
    import argparse
    ap = argparse.ArgumentParser(description="Measure a film's narrator.")
    ap.add_argument("films", nargs="+")
    ap.add_argument("--declared", help="the voice the spec declares, to judge against")
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args(argv)
    out = []
    for film in args.films:
        sig, err = signature(film)
        row = {"film": film, "signature": sig, "error": err}
        if sig and args.declared:
            row["problems"] = judge(sig, args.declared)
        out.append(row)
        if not args.json:
            print(film)
            print("  " + (err if err else "F0 %.1f Hz, spread %.1f, %d frames over %.0fs"
                          % (sig["f0"], sig["spread"], sig["frames"], sig["seconds"])))
            for p in row.get("problems") or []:
                print("  PROBLEM: " + p)
    if args.json:
        print(json.dumps(out, ensure_ascii=False, indent=1))
    return 1 if any(r.get("problems") for r in out) else 0


def note(argv=None):
    """Print the exemption count, so a chain run says how much of the tree the gate covers.

    Always prints a line, including when the list is empty: "no films exempt" is a fact about
    the list, and silence would be indistinguishable from the gate not running.
    """
    print(exemption_note() or "voice: no films exempt under the current list", flush=True)
    return 0


if __name__ == "__main__":
    if "--note" in (sys.argv[1:] or []):
        sys.exit(note())
    sys.exit(main())
