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


MAX_CPS = 24.0          # the captions gate's own ceiling, applied while splitting
MAX_CHARS = 130         # the gate's own ceiling: the longest cue it will accept
# What a cue should actually be. 130 is where the gate refuses, not where a cue
# stops reading well: on a phone, 119 characters of Arabic is three lines over
# the picture, and these films are read while listening. Measured against the ten
# films published on 19 Dec, five cues ran 93-119 characters as one unbroken
# sentence with no comma to split on. Wrapping at 90 takes them to two lines.
# A judgement, with the reason attached so the next person does not have to
# rediscover it: the gate stays at MAX_CHARS because that is what has evidence.
CUE_TARGET_CHARS = 90


def build_cues(paragraph_cues, pauses, min_cue: float = 1.1,
               min_share: float = 0.6):
    """paragraph_cues: [(start, end, text)] -> sentence-level cues."""
    out = []
    for start, end, text in paragraph_cues:
        sentences = split_sentences(text)
        if len(sentences) == 1:
            out.append((start, end, sentences[0]))
            continue
        total_chars = sum(len(s) for s in sentences) or 1
        span = end - start
        bounds = [start]
        elapsed = 0
        late = 0.0          # how far the previous boundary had to move past its estimate
        for index, sentence in enumerate(sentences[:-1]):
            elapsed += len(sentence)
            target = start + span * elapsed / total_chars
            # The snap window is the sentence's own share of the paragraph, not
            # the paragraph's: a window of span*0.35 let one pause six seconds
            # late carry the boundary with it, and the sentence after it was
            # left with the 1.1s floor while its text needed 3.5s (45.6
            # chars/sec on backend-first-principles/path p08).
            own = span * len(sentence) / total_chars
            window = max(0.4, 0.45 * own)
            # Every sentence still to come keeps its own floor, so one boundary
            # cannot eat another's room. Without this, a paragraph with a single
            # internal pause snaps both boundaries onto that one pause and the
            # sentence between them gets the floor instead of its own speech.
            still_to_come = len(sentences) - index - 2
            lo = bounds[-1] + min_cue
            hi = end - min_cue * (still_to_come + 1)
            snapped = _nearest_pause(target, pauses, lo, max(lo, hi), window)
            wide = False
            if snapped is None and late > 0.35:
                # Nothing inside the sentence's own share, and the boundary
                # before this one already had to run late: the voice is slower
                # than the character count predicts, so this target is stale and
                # the real pause sits outside the window. Take the nearest pause
                # that is still legal, because a boundary left at the estimate
                # ends the cue before its words stop and hands the next one the
                # floor. On missing-semester/agentic-coding p06 sentence one ran
                # at 8.8 chars/sec, so the boundary after the short sentence two
                # was 1.8s short of its pause: cue 18 took the 1.1s floor at 24.5
                # chars/sec and cue 19 appeared while sentence two was still
                # being spoken. Without the late-previous condition, this widening
                # broke backend-first-principles/path p08, where the pause six
                # seconds past the estimate is not where the sentence ends.
                snapped = _nearest_pause(target, pauses, lo, max(lo, hi),
                                         max(lo, hi) - lo)
                wide = snapped is not None
            boundary = snapped if snapped is not None else target
            # Inside the sentence's own share, and inside the window that share
            # allows. A boundary that is legal but late still starves the cue
            # after it, which no floor on this cue can see.
            if not wide:
                boundary = min(max(boundary, target - window), target + window)
            # Then leave the next sentence most of its own share, whatever the
            # pause it would have liked to land on.
            next_share = span * len(sentences[index + 1]) / total_chars
            boundary = min(boundary, end - min_share * next_share)
            boundary = min(max(boundary, lo), max(lo, hi))
            late = boundary - target
            bounds.append(boundary)
        bounds.append(end)
        # No cue may be faster than the captions gate allows. A boundary that
        # lands on a real pause but leaves the sentence after it too little room
        # is legal and still unreadable: on backend-first-principles/path p08 a
        # 62-character sentence got 1.42s, 45.6 chars/sec, which the gate
        # refused. Pull the boundary before it back, never past the cue before.
        for i in range(len(sentences) - 1, 0, -1):
            need = len(sentences[i]) / MAX_CPS
            if bounds[i + 1] - bounds[i] < need:
                bounds[i] = max(bounds[i - 1] + min_cue, bounds[i + 1] - need)
        for i, sentence in enumerate(sentences):
            a, b = bounds[i], bounds[i + 1]
            if b - a < 0.2:
                continue
            out.append((a, b, sentence))
    wrapped = []
    for a, b, text in out:
        wrapped.extend(_wrap_over_long(a, b, text, min_cue=min_cue))
    return wrapped


def _wrap_words(text: str, max_chars: int = CUE_TARGET_CHARS):
    """Split one over-long cue at word boundaries into readable chunks."""
    words = text.split()
    chunks, cur = [], ""
    for word in words:
        cand = f"{cur} {word}".strip()
        if not cur or len(cand) <= max_chars:
            cur = cand
        else:
            chunks.append(cur)
            cur = word
    if cur:
        chunks.append(cur)
    return chunks


def _allocate(span: float, weights, floor: float):
    """Divide span by weight, holding every part at floor when there is room."""
    n = len(weights)
    total = sum(weights) or 1
    if n == 0:
        return []
    if span <= floor * n:
        return [span * w / total for w in weights]
    dur = [0.0] * n
    fixed = [False] * n
    for _ in range(n):
        free = [i for i in range(n) if not fixed[i]]
        if not free:
            break
        rest = span - floor * sum(1 for f in fixed if f)
        wsum = sum(weights[i] for i in free) or 1
        short = [i for i in free if rest * weights[i] / wsum < floor]
        if not short:
            for i in free:
                dur[i] = rest * weights[i] / wsum
            return dur
        for i in short:
            fixed[i] = True
            dur[i] = floor
    return dur


def _wrap_over_long(a: float, b: float, text: str, min_cue: float = 1.1,
                    max_chars: int = CUE_TARGET_CHARS):
    """A sentence longer than the gate's ceiling becomes two readable cues.

    The gate refuses a cue over 130 characters, and one unbroken sentence has no
    sentence boundary to split on: on ch09-number-theory/sec-breaking-turings-
    code-version-2 cue 3 ran 132 characters with no comma in it. Word-boundary
    chunks keep the cue readable and the times stay inside the sentence's own
    span, so the caption never runs past the words it belongs to.
    """
    if len(text) <= max_chars:
        return [(a, b, text)]
    chunks = _wrap_words(text, max_chars)
    if len(chunks) < 2:
        return [(a, b, text)]
    durs = _allocate(b - a, [len(c) for c in chunks], min_cue)
    out, t = [], a
    for chunk, dur in zip(chunks, durs):
        out.append((t, t + dur, chunk))
        t += dur
    out[-1] = (out[-1][0], b, out[-1][2])
    return out


def _stamp(t: float, sep: str = ".") -> str:
    h = int(t // 3600)
    m = int((t % 3600) // 60)
    s = int(t % 60)
    ms = int(round((t - int(t)) * 1000))
    if ms == 1000:
        s, ms = s + 1, 0
    return f"{h:02d}:{m:02d}:{s:02d}{sep}{ms:03d}"


# A caption is plain text, so it carries no bdi and the player's own direction
# decides the order. In an RTL cue a numeric run reads backwards: "[10, 20, 30]"
# shows 30 first, and the result still looks like an ordinary list, so a reader
# cannot tell it from one written backwards. Measured on a rendered card and on
# the isolate characters themselves, which this Chromium honours.
NUMERIC_RUN = re.compile(
    r"[-\u2212]?\d+(?:\s*[-\u2013\u2014]\s*\d+|\s*[,\u060c]\s*[-\u2212]?\d+)+")
LRI, PDI = "\u2066", "\u2069"


def isolate_numbers(text: str) -> str:
    """Keep a numeric run in its own direction inside a caption line.

    LRI ... PDI is the character-level form of <bdi dir="ltr">, which is what the
    cards use. Captions need the characters because a cue cannot carry markup the
    player is obliged to honour.
    """
    return NUMERIC_RUN.sub(lambda m: f"{LRI}{m.group(0)}{PDI}", text)


def to_vtt(cues) -> str:
    lines = ["WEBVTT", ""]
    for i, (a, b, text) in enumerate(cues, start=1):
        lines += [str(i), f"{_stamp(a)} --> {_stamp(b)}", isolate_numbers(text), ""]
    return "\n".join(lines)


def to_srt(cues) -> str:
    lines = []
    for i, (a, b, text) in enumerate(cues, start=1):
        lines += [str(i), f"{_stamp(a, ',')} --> {_stamp(b, ',')}",
                  isolate_numbers(text), ""]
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


def boundary_notes(cues, pauses, tolerance: float = 0.35):
    """Boundaries that do not sit in a measured pause.

    Reported, never enforced. The gate measures speed, so a cue that ends before
    its words stop passes as long as it is fast enough, and that is how cue 19
    once appeared while sentence two was still being spoken. A boundary far from
    any pause is where to look when a cue reads ahead of the voice; the cause is
    usually a narration run-on rather than the splitter, which snaps to a pause
    whenever one is legal.
    """
    if not pauses:
        return []
    mids = sorted((s + e) / 2 for s, e in pauses)
    notes = []
    for i, (_, b, _) in enumerate(cues[:-1], start=1):
        gap = min((abs(b - m) for m in mids), default=None)
        if gap is not None and gap > tolerance:
            notes.append(f"cue {i} ends {gap:.2f}s away from any measured pause; "
                         f"the caption can run ahead of the voice there")
    return notes


def qc_cues(cues, duration: float, max_chars: int = MAX_CHARS, max_cps: float = MAX_CPS):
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
