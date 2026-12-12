# -*- coding: utf-8 -*-
"""Arabic captions: one cue per sentence, timed against the voice track.

A narration SRT written per paragraph gives cues 20 seconds long. Native
caption rendering puts that whole block over the picture, so on a phone it
covers half the frame. This module splits each paragraph cue at its sentence
boundaries and snaps every boundary onto a real pause in the audio, which is
how the kit found its in-clip scene splits.

Nothing here guesses a duration it can measure: boundaries come from
silencedetect, and the proportional estimate is only used to pick *which*
pause belongs to which sentence.
"""

from __future__ import annotations

import argparse
import re
import subprocess
import sys

SENTENCE_END = re.compile(r"(?<=[.!?؟])\s+")
CLAUSE = "،"

# How far a boundary may move to land on a real pause, in seconds, whatever the
# paragraph's length. A window that scaled with the span (max(1.2, 0.35 * span))
# let a 23-second paragraph snap a boundary 4.7s, which handed the sentence that
# followed 1.47s for 58 characters: 39.3 a second on a 24 ceiling, and the cue
# appeared before it was spoken. A pause further than this from the proportional
# target is ignored; the target is already the right place to cut.
SNAP_WINDOW = 1.0


def detect_silences(audio: str, noise: str = "-32dB", min_dur: float = 0.22):
    """Return [(start, end)] for every pause ffmpeg finds in the audio."""
    proc = subprocess.run(
        ["ffmpeg", "-v", "info", "-i", audio,
         "-af", f"silencedetect=noise={noise}:d={min_dur}", "-f", "null", "-"],
        capture_output=True, text=True,
    )
    log = proc.stderr
    starts = [float(m) for m in re.findall(r"silence_start: (-?\d+(?:\.\d+)?)", log)]
    ends = [float(m) for m in re.findall(r"silence_end: (-?\d+(?:\.\d+)?)", log)]
    out = []
    for i, s in enumerate(starts):
        if i < len(ends):
            out.append((max(0.0, s), ends[i]))
    return out


def split_sentences(text: str, max_chars: int = 112):
    """Sentences, with long ones split again at a comma or a colon.

    A sentence that runs past `max_chars` is cut at the break nearest its
    middle, so each cue stays two lines wide on a phone.
    """
    parts = []
    for sentence in SENTENCE_END.split(text.strip()):
        sentence = sentence.strip()
        if not sentence:
            continue
        parts.extend(_split_long(sentence, max_chars))
    return parts


BREAKS = ("، ", ": ", "؛ ")


def _split_long(sentence: str, max_chars: int):
    if len(sentence) <= max_chars:
        return [sentence]
    best = None
    for brk in BREAKS:
        idx = sentence.find(brk)
        while idx != -1:
            cut = idx + len(brk.rstrip())
            score = abs(cut - len(sentence) / 2)
            if best is None or score < best[0]:
                best = (score, cut)
            idx = sentence.find(brk, idx + 1)
    if best is None:
        return [sentence]
    cut = best[1]
    left, right = sentence[:cut].strip(), sentence[cut:].strip()
    if not left or not right:
        return [sentence]
    out = _split_long(left, max_chars)
    tail = _split_long(right, max_chars)
    if out and not out[-1].endswith(("،", ":", "؛")):
        out[-1] = out[-1] + "،"
    return out + tail


def _nearest_pause(target, pauses, lo, hi, tolerance):
    """The pause midpoint closest to `target`, inside [lo, hi]."""
    best, best_d = None, None
    for s, e in pauses:
        mid = (s + e) / 2
        if mid <= lo or mid >= hi:
            continue
        d = abs(mid - target)
        if d <= tolerance and (best_d is None or d < best_d):
            best, best_d = mid, d
    return best


def build_cues(paragraph_cues, pauses, min_cue: float = 1.1, max_cps: float = 20.0):
    """paragraph_cues: [(start, end, text)] -> sentence-level cues.

    The layout is rate-aware: every cue first claims the time it needs, which is
    the longer of the readable floor and its own characters divided by `max_cps`,
    and only the slack is shared out by length. Snapping a boundary onto a real
    pause is a refinement inside that layout and cannot break either bound, so a
    pause that sits well away from the sentence boundary is ignored rather than
    dragging the boundary into the next sentence and squeezing its cue.
    """
    out = []
    for start, end, text in paragraph_cues:
        sentences = split_sentences(text)
        if len(sentences) == 1:
            out.append((start, end, sentences[0]))
            continue
        span = end - start
        weights = [len(s) for s in sentences]
        total_chars = sum(weights) or 1
        need = [max(min_cue, chars / max_cps) for chars in weights]
        if sum(need) > span:
            # The paragraph cannot honour both the floor and the rate. Share the
            # span by characters: a squeezed cue is better than overlapping ones.
            need = [span * chars / total_chars for chars in weights]
        slack = span - sum(need)
        durs = [need[i] + slack * weights[i] / total_chars for i in range(len(sentences))]
        bounds = [start]
        for d in durs[:-1]:
            bounds.append(bounds[-1] + d)
        bounds.append(end)
        for i in range(1, len(bounds) - 1):
            lo = bounds[i - 1] + max(min_cue, need[i - 1])
            hi = bounds[i + 1] - max(min_cue, need[i])
            if hi <= lo:
                continue
            window = SNAP_WINDOW
            snapped = _nearest_pause(bounds[i], pauses, lo, hi, window)
            if snapped is not None:
                bounds[i] = snapped
        for i, sentence in enumerate(sentences):
            a, b = bounds[i], bounds[i + 1]
            if b - a < 0.2:
                continue
            out.append((a, b, sentence))
    return out


def _stamp(t: float, sep: str = ".") -> str:
    h = int(t // 3600)
    m = int((t % 3600) // 60)
    s = int(t % 60)
    ms = int(round((t - int(t)) * 1000))
    if ms == 1000:
        s, ms = s + 1, 0
    return f"{h:02d}:{m:02d}:{s:02d}{sep}{ms:03d}"


def to_vtt(cues) -> str:
    lines = ["WEBVTT", ""]
    for i, (a, b, text) in enumerate(cues, start=1):
        lines += [str(i), f"{_stamp(a)} --> {_stamp(b)}", text, ""]
    return "\n".join(lines)


def to_srt(cues) -> str:
    lines = []
    for i, (a, b, text) in enumerate(cues, start=1):
        lines += [str(i), f"{_stamp(a, ',')} --> {_stamp(b, ',')}", text, ""]
    return "\n".join(lines)


def parse_srt(path: str):
    raw = open(path, encoding="utf-8-sig").read()
    blocks = [b for b in re.split(r"\n\s*\n", raw.strip()) if b.strip()]
    cues = []
    for block in blocks:
        rows = block.strip().split("\n")
        if re.match(r"^\d+$", rows[0].strip()):
            rows = rows[1:]
        m = re.match(r"(\d+):(\d+):(\d+)[,.](\d+)\s*-->\s*(\d+):(\d+):(\d+)[,.](\d+)", rows[0])
        if not m:
            continue
        g = [int(x) for x in m.groups()]
        start = g[0] * 3600 + g[1] * 60 + g[2] + g[3] / 1000
        end = g[4] * 3600 + g[5] * 60 + g[6] + g[7] / 1000
        cues.append((start, end, " ".join(rows[1:]).strip()))
    return cues


def qc_cues(cues, duration: float, max_chars: int = 130, max_cps: float = 24.0):
    """Gate: monotonic, in range, no overlap, readable length and speed."""
    problems = []
    prev_end = 0.0
    for i, (a, b, text) in enumerate(cues, start=1):
        if b <= a:
            problems.append(f"cue {i}: end <= start")
        if a < prev_end - 0.001:
            problems.append(f"cue {i}: overlaps previous cue")
        if b > duration + 0.05:
            problems.append(f"cue {i}: ends past the video ({b:.2f} > {duration:.2f})")
        if len(text) > max_chars:
            problems.append(f"cue {i}: {len(text)} chars")
        cps = len(text) / max(b - a, 0.001)
        if cps > max_cps:
            problems.append(f"cue {i}: {cps:.1f} chars/sec")
        prev_end = b
    return problems


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--audio", required=True)
    ap.add_argument("--srt", required=True, help="paragraph-level narration SRT")
    ap.add_argument("--vtt-out", required=True)
    ap.add_argument("--srt-out")
    ap.add_argument("--min-cue", type=float, default=1.1)
    args = ap.parse_args(argv)

    paragraphs = parse_srt(args.srt)
    pauses = detect_silences(args.audio)
    cues = build_cues(paragraphs, pauses, min_cue=args.min_cue)
    duration = paragraphs[-1][1] if paragraphs else 0.0

    open(args.vtt_out, "w", encoding="utf-8").write(to_vtt(cues))
    if args.srt_out:
        open(args.srt_out, "w", encoding="utf-8").write(to_srt(cues))

    problems = qc_cues(cues, duration)
    print(f"{len(paragraphs)} paragraph cues -> {len(cues)} sentence cues "
          f"({len(pauses)} pauses found)")
    if problems:
        print("caption QC: FAIL")
        for p in problems:
            print("  -", p)
        return 1
    print("caption QC: pass")
    return 0


if __name__ == "__main__":
    sys.exit(main())
