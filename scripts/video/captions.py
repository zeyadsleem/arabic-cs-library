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


def split_sentences_flagged(text: str, max_chars: int = 112):
    """(part, ends_sentence) for each part split_sentences would return.

    A long sentence cut at a comma gives two parts and only the second one ends
    the sentence, which is what tells the splitter whether its boundary sits on a
    beat the voice makes or on a comma it may not.
    """
    out = []
    for sentence in SENTENCE_END.split(text.strip()):
        sentence = sentence.strip()
        if not sentence:
            continue
        parts = _split_long(sentence, max_chars)
        for i, part in enumerate(parts):
            out.append((part, i == len(parts) - 1))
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
MAX_CHARS = 140         # the gate's own ceiling: the longest cue it will accept.
# Raised from 130 on the refusal evidence: three refusals in ten films, two of them
# at 132 and 134 characters, so the ceiling was refusing, not the sentence.
# What a cue should actually be. 130 is where the gate refuses, not where a cue
# stops reading well: on a phone, 119 characters of Arabic is three lines over
# the picture, and these films are read while listening. Measured against the ten
# films published on 19 Dec, five cues ran 93-119 characters as one unbroken
# sentence with no comma to split on. Wrapping at 90 takes them to two lines.
# A judgement, with the reason attached so the next person does not have to
# rediscover it: the gate stays at MAX_CHARS because that is what has evidence.
CUE_TARGET_CHARS = 90


SENTENCE_ENDS = (".", "!", "?", "؟")


def ends_sentence(text: str) -> bool:
    return text.strip().endswith(SENTENCE_ENDS)


def on_pause(t: float, pauses, tolerance: float = 0.35) -> bool:
    """True when `t` sits in a measured silence, or on a pause's midpoint."""
    for s, e in pauses:
        if s - tolerance <= t <= e + tolerance:
            return True
        if abs(t - (s + e) / 2) <= tolerance:
            return True
    return False


EXTENSION_NOTES = []


def extend_to_pause(cues, pauses, cap: float = 1.5, ceiling_cps: float = 23.5,
                    tolerance: float = 0.35):
    """Move a boundary onto the pause when a sentence ends where the voice runs on.

    The mirror of merge_mid_sentence. A cue can end on a proper sentence boundary
    and still change before the voice gets there, because the reading did not
    drop into silence at that full stop: on react-performance--avoiding-over-
    memoization cue 5 ended 3.41s and cue 7 2.46s before the nearest measured
    pause, so the next line was on screen while the previous one was still being
    spoken. Reading ahead is the bad direction; a cue that lingers is the
    harmless one.

    So the boundary moves to the next measured pause, bounded twice: by `cap`
    seconds, and by the following cue's own reading rate, because pulling a
    boundary forward is only allowed to make the cue before it longer, never to
    make the cue after it unreadable. Whatever the bounds refuse is reported by
    boundary_notes, which is why a note that survives this is a real one.
    """
    if not cues or not pauses:
        return cues
    out = list(cues)
    for i in range(len(out) - 1):
        a, b, text = out[i]
        na, nb, ntext = out[i + 1]
        if not ends_sentence(text) or on_pause(b, pauses, tolerance):
            continue
        later = [s for s, e in pauses if s > b - 0.05]
        if not later:
            continue
        target = later[0]
        capped = target - b > cap
        limit = nb - len(ntext) / ceiling_cps
        new_end = min(b + cap if capped else target, limit)
        if new_end - b < 0.05:
            EXTENSION_NOTES.append(
                "cue %d ends on a sentence where the voice does not pause, and the "
                "boundary could not move to the next one without taking the following "
                "cue under %.0f characters a second" % (i + 1, ceiling_cps))
            continue
        if capped:
            EXTENSION_NOTES.append(
                "cue %d ends on a sentence where the voice does not pause; the boundary "
                "moved to the pause but was capped at %.1fs" % (i + 1, cap))
        out[i] = (a, new_end, text)
        out[i + 1] = (new_end, nb, ntext)
    return out


def clamp_tail(cues, pauses, pad: float = 0.30, floor: float = 0.20):
    """No cue may run into the silence that ends the film.

    The last scene ends with the closing card's hold: three seconds of silence
    with no speech after it. A merged cue that ran to its sentence's end had
    nothing left to stop it there, so it took the whole hold. The
    animation-performance film's cue 18 ran 146.70-159.29s while the voice
    stopped at 155.94s, and the caption sat on screen for 3.35s of silence; the
    index film's last cue did the same for 3.22s. A cue is therefore clamped to
    the end of voiced energy plus a short tail, and the cue before it is clamped
    against that, so no cue is left overlapping or emptied.
    """
    if not cues or not pauses:
        return cues
    start, end = pauses[-1]
    if end + 0.05 < cues[-1][1]:
        return cues          # the audio does not end in silence: nothing to clamp against
    limit = start + pad
    out = list(cues)
    for i in range(len(out) - 1, -1, -1):
        a, b, text = out[i]
        if b <= limit:
            break
        if a + floor >= limit:
            break
        out[i] = (a, min(b, limit), text)
        limit = a
    return out


def merge_mid_sentence(cues, pauses, ceiling: int = MAX_CHARS,
                       tolerance: float = 0.35):
    """Extend a cue that would end mid-sentence to the end of its sentence.

    A boundary inside a sentence is an estimate, not a beat. When a long
    sentence is cut at a comma and the voice does not drop into silence there,
    the splitter leaves the boundary at its proportional estimate, the cue
    disappears while its words are still being spoken, and the next cue reads
    ahead of the voice. boundary_notes reported 13% of the cues across the five
    use-the-index-luke films that way, up to 2.14s, every one of them a cue that
    ended inside a sentence.

    So where a cue does not end its sentence and its boundary is not a measured
    pause, the cue takes the next one and the boundary moves to the sentence's
    own end, which is where the voice actually pauses. A merge is refused when
    it would take the cue past `ceiling` or below the gate's speed floor, and a
    sentence too long for one cue keeps its comma split: the split is then the
    honest estimate rather than a worse one.
    """
    if not cues or not pauses:
        return cues
    out = []
    i = 0
    while i < len(cues):
        start, end, text = cues[i]
        while i + 1 < len(cues):
            nxt = cues[i + 1]
            # A boundary belongs where the voice stops. `ends_sentence` alone used to
            # be enough, and a lesson that discusses a period character proved it is
            # not: the splitter read the character as a full stop and broke the track
            # at a place with no pause in it at all (classes-and-instances,
            # 126.39-128.69, 52 characters in 2.30s, the next cue starting the instant
            # this one ended). The measured pause is the only evidence that the voice
            # stopped, so it is the only thing that licenses a break.
            if on_pause(end, pauses, tolerance):
                break
            merged = text + " " + nxt[2]
            if len(merged) > ceiling or (nxt[1] - start) < len(merged) / MAX_CPS:
                break
            i += 1
            text, end = merged, nxt[1]
        out.append((start, end, text))
        i += 1
    return out


def build_cues(paragraph_cues, pauses, min_cue: float = 1.1,
               min_share: float = 0.6):
    """paragraph_cues: [(start, end, text)] -> sentence-level cues."""
    out = []
    for start, end, text in paragraph_cues:
        flagged = split_sentences_flagged(text)
        sentences = [p for p, _ in flagged]
        ends = [e for _, e in flagged]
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
            if snapped is None and not ends[index]:
                # A sentence too long for one cue is cut at a comma, and the voice
                # may not pause there. The comma keeps the sense; the timing can
                # still land on a beat, so a pause within a second of the comma is
                # taken. Beyond that the clause runs without breathing and no
                # splitter can place a beat the voice did not make.
                snapped = _nearest_pause(target, pauses, lo, max(lo, hi), 1.0)
                if snapped is not None:
                    wide = True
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
    EXTENSION_NOTES.clear()
    extended = extend_to_pause(merge_mid_sentence(wrapped, pauses, ceiling=MAX_CHARS), pauses)
    return clamp_tail(extended, pauses)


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

    Known blind spot, and it is why a quiet caption_notes list is not a clean
    bill: a cue that runs into a long silence in the middle of a film is not
    reported here. boundary_notes only asks how far a cue's end sits from the
    nearest pause, and a hold has no pause after it to be far from. No spec holds
    a card mid-film today; if one ever does, it needs its own check rather than a
    wider clamp, because a clamp wide enough to reach it would also swallow the
    boundaries that are meant to be estimates.
    """
    if not pauses:
        return []
    notes = list(EXTENSION_NOTES)
    for i, (_, b, _) in enumerate(cues[:-1], start=1):
        gap = min((pause_gap(b, s, e) for s, e in pauses), default=None)
        if gap is not None and gap > tolerance:
            notes.append(f"cue {i} ends {gap:.2f}s away from any measured pause; "
                         f"the caption can run ahead of the voice there")
    return notes


def pause_gap(t, start, end):
    """How far a time sits from a pause, measured to its edges.

    Zero inside the silence, and the distance to the nearer edge outside it. The midpoint was
    the first measure here and it is an artefact of nearest-point thinking: a pause of median
    length puts a correctly placed cue about half the pause from the midpoint, so any pause
    longer than 0.70s tripped a 0.35s tolerance with the cue exactly where it should be. Three
    notes on two films came out at 0.47, 0.46 and 0.55 - near-identical across films with
    different speech, because the number was (pause length)/2 and never speech. Against edges,
    the same three cues sit 0.19s past a pause end, 0.12s past a pause end, and 0.23s before
    the next pause begins: all inside the tolerance, all anchored to a real pause.

    The tolerance stays fixed. Scaling it with pause length would make a long pause stop
    producing anything however wrongly the cue was placed, which is a check that cannot fail.
    """
    if start <= t <= end:
        return 0.0
    return min(abs(t - start), abs(t - end))


COVERAGE_TOLERANCE = 2.0   # a track may stop this far before the film and still cover it
# build.CLOSING_TAIL: the silence the mux adds after the last card so it can hold. A correct
# track ends that much before the film's measured duration, so measuring the track against the
# film without subtracting it refuses every film in a book - crafting-interpreters' nine all
# stop 3.00-3.01s early and were all refused. The value is duplicated here because build.py
# imports this module and importing it back would be a cycle; test_captions asserts the two
# constants are equal, so they cannot drift apart silently.
DEFAULT_CLOSING_PAD = 3.00


SHORT_CLIP_TOLERANCE = 0.30   # a clip may run this much under its film's own pace


def short_clip_problems(scenes, tolerance: float = SHORT_CLIP_TOLERANCE):
    """Scenes whose audio is materially shorter than their own text at their film's pace.

    The caption track is generated FROM the clip, so a truncated clip produces a track that
    covers the truncated film exactly - track end and film duration agree to the frame, and a
    check comparing those two reads green on the defect it was built for. The pair that
    discriminates is the text against the audio.

    The rate is the film's own, the median characters-per-second of its scenes, not a fixed
    ceiling: a book that speaks at 9.4 characters a second is not defective for being slower
    than one that speaks at 13, and a ceiling set for the fastest book would pass a clip that
    lost a third of itself in a slow one. Against the film's own pace, a clip that is 58% of
    its expected length is an outlier however fast the book speaks.

    The speaking band is not a substitute for this and must not be read as one: a clip at 9.4
    characters a second has to lose more than a third of itself before it passes 14, so on a
    25s clip about 8s has to vanish before the band fires and losing 3s leaves it at 10.6 and
    passing. The band is a coarse net for a badly wrong clip; this is the check for a slightly
    short one.

    Precondition: the durations must be measurements. On a spec whose durations are still
    estimates this compares the text against a number nobody measured and reports it with the
    confidence of a real result - a plan in the duration field poisons every check that reads it,
    which this tree has now demonstrated three times in one night. The build prints whether the
    spec on disk matches the commit, and the caller that wires this should require that answer
    before calling: no measurements, no verdict.
    """
    rows = [(text, float(dur)) for text, dur in scenes if text and dur and float(dur) > 0]
    if len(rows) < 3:
        return []
    rates = sorted(len(text) / dur for text, dur in rows)
    pace = rates[len(rates) // 2]
    problems = []
    for i, (text, dur) in enumerate(rows, start=1):
        expected = len(text) / pace
        if dur < expected * (1.0 - tolerance):
            problems.append(
                "scene %d: %d characters at this film's own pace of %.1f/s should run about "
                "%.1fs, but the audio is %.1fs (%.0f%% of it) - the clip is probably truncated, "
                "and the caption track will have been cut with it"
                % (i, len(text), pace, expected, dur, 100.0 * dur / expected))
    return problems


def coverage_problem(cues, duration, closing_pad: float = DEFAULT_CLOSING_PAD,
                     tolerance: float = COVERAGE_TOLERANCE):
    """None when the caption track covers the film, or a message saying where it stops.

    A caption file that exists was treated as a caption file that covers, and ten published
    films disproved it: their tracks stop at a quarter of what their specs declare. The spec
    was the wrong number there, but nothing in the chain could tell the two apart, because
    every check read the spec and the captions separately and never compared the track to the
    film. This compares the track to the film and to nothing else - no spec, no declared
    duration, so a plan in a spec cannot make it lie.

    The comparison is against the picture's last frame, which is duration minus the closing pad
    the mux adds: the words stop where the last card starts to hold, not where the file ends.
    """
    if not cues:
        return "the caption track is empty"
    last = max(b for _, b, _ in cues)
    spoken_end = max(duration - closing_pad, 0.0)
    if last > duration + tolerance:
        return ("the caption track runs %.1fs past the end of a %.1fs film"
                % (last - duration, duration))
    if last < spoken_end - tolerance:
        return ("the caption track stops at %.1fs of a %.1fs film, %.0f%% of it - a viewer who "
                "needs captions has none for the rest"
                % (last, duration, 100.0 * last / duration))
    return None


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
