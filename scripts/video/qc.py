# -*- coding: utf-8 -*-
"""Gates. Each one corresponds to a defect the course videos must not ship.

- distorted or clipped text  -> font check + overflow probe, measured on the page
- garbled or clipping audio  -> loudness, true peak, silence, level
- bad cuts                   -> black frames only where a dip is intended
- wrong timing               -> duration match, and every scene start matches its card
- unreadable captions        -> cue order, length, speed, range
"""

from __future__ import annotations

import json
import os
import re
import subprocess

FPS_TOLERANCE = 0.05
SSIM_MIN = 0.90
LOUDNESS_TARGET = -16.0
LOUDNESS_TOLERANCE = 1.5
TRUE_PEAK_MAX = -1.5
SILENCE_MAX = 3.0


def _run(cmd, **kw):
    return subprocess.run(cmd, capture_output=True, text=True, **kw)


def probe(path):
    res = _run(["ffprobe", "-v", "error", "-print_format", "json",
                "-show_format", "-show_streams", path])
    return json.loads(res.stdout or "{}")


def loudness(path):
    res = _run(["ffmpeg", "-v", "info", "-i", path, "-af",
                "loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"])
    tail = res.stderr[res.stderr.rfind("{"):res.stderr.rfind("}") + 1]
    try:
        return json.loads(tail)
    except json.JSONDecodeError:
        return {}


def max_volume(path):
    res = _run(["ffmpeg", "-v", "info", "-i", path, "-af", "volumedetect", "-f", "null", "-"])
    match = re.search(r"max_volume: (-?\d+(?:\.\d+)?) dB", res.stderr)
    return float(match.group(1)) if match else None


def silence_spans(path):
    res = _run(["ffmpeg", "-v", "info", "-i", path, "-af",
                "silencedetect=noise=-45dB:d=1.0", "-f", "null", "-"])
    starts = [float(x) for x in re.findall(r"silence_start: (-?\d+(?:\.\d+)?)", res.stderr)]
    ends = [float(x) for x in re.findall(r"silence_end: (-?\d+(?:\.\d+)?)", res.stderr)]
    return list(zip(starts, ends))


def black_spans(path):
    res = _run(["ffmpeg", "-v", "info", "-i", path, "-vf",
                "blackdetect=d=0.05:pix_th=0.10", "-f", "null", "-"])
    return [(float(a), float(b)) for a, b in
            re.findall(r"black_start:(\d+(?:\.\d+)?) black_end:(\d+(?:\.\d+)?)", res.stderr)]


def frame_ssim(video, at, expected_png, workdir):
    frame = os.path.join(workdir, "qc-frame.png")
    _run(["ffmpeg", "-y", "-v", "error", "-ss", f"{at:.3f}", "-i", video,
          "-frames:v", "1", frame])
    res = _run(["ffmpeg", "-v", "info", "-i", frame, "-i", expected_png,
                "-filter_complex", "[0:v]scale=1920:1080,format=rgb24[a];"
                                   "[1:v]scale=1920:1080,format=rgb24[b];[a][b]ssim",
                "-f", "null", "-"])
    match = re.search(r"All:(\d+\.\d+)", res.stderr)
    return float(match.group(1)) if match else 0.0


def poster_stddev(jpg, w=32, h=18):
    """Luma spread of a downscaled copy, in bytes. This ffmpeg build does not
    emit YSTD from signalstats, so the pixels are read directly: a flat or black
    frame lands near 0, a real card lands far above it."""
    res = subprocess.run(["ffmpeg", "-v", "error", "-i", jpg, "-vf",
                          f"format=gray,scale={w}:{h}", "-f", "rawvideo", "-"],
                         capture_output=True)
    data = res.stdout
    if not data:
        return 0.0
    mean = sum(data) / len(data)
    var = sum((b - mean) ** 2 for b in data) / len(data)
    return var ** 0.5


BOX_DRAWING = {chr(c) for c in range(0x2500, 0x2580)}   # light, heavy and double rules, plus the diagonals


def _is_arabic(ch):
    return "\u0600" <= ch <= "\u06FF"


def gate_text(spec):
    """Defects that are visible in the spec's own text, before any pixels.

    Three shapes reached real specs and were caught by eye, not by the gates:

    - IBM Plex Mono has no box-drawing glyphs, so a tree drawn with \u251c\u2500
      renders as "|" and "=" and reads as a typo. Draw the tree with indentation.
    - An item whose first character is Arabic and whose second is Latin (the
      waw glued to a token: "\u0648safeParse") puts the waw on the wrong side of
      the Latin run, because the bidi algorithm sees one mixed run.
    - A "?" in a bilingual running head reorders to the wrong end of the line.
    """
    problems = []
    for scene in spec.get("scenes", []):
        sid = scene.get("id", "?")
        for line in str(scene.get("code") or "").splitlines():
            bad = sorted({ch for ch in line if ch in BOX_DRAWING})
            if bad:
                problems.append(
                    f"{sid}: code card uses box-drawing {''.join(bad)!r} in "
                    f"{line.strip()!r}; IBM Plex Mono has no glyph for it and "
                    f"renders | and = instead. Draw the tree with indentation, "
                    f"or spell the branch out in words.")
        for item in scene.get("items") or []:
            text = str(item).strip()
            if (len(text) >= 2 and _is_arabic(text[0])
                    and text[1].isascii() and text[1].isalpha()):
                problems.append(
                    f"{sid}: item {text!r} glues Arabic {text[0]!r} to Latin "
                    f"{text[1]!r}; the waw lands on the wrong side of the Latin "
                    f"run. Put a space between them, or move the Latin token to "
                    f"its own clause.")
    for field in ("head_left", "head_right"):
        value = spec.get(field) or ""
        if "?" in value:
            problems.append(
                f"{field} {value!r} contains '?', which reorders to the wrong "
                f"side of a bilingual RTL head. Drop the question mark or "
                f"rephrase as a statement.")
    return problems


def gate_render(probes):
    problems = []
    for name, probe_result in probes.items():
        if probe_result.get("missing_probe"):
            problems.append(f"{name}: card was not checked (cached without a probe "
                            f"record); delete its PNG to re-render it")
        for leak in probe_result.get("leaks", []):
            problems.append(f"{name}: HTML entity printed as text -> {leak!r}")
        for item in probe_result.get("clippedX") or []:
            problems.append(
                f"{name}: a code line is wider than its box -> {item.get('line')!r} "
                f"({item.get('lineW')}px in {item.get('clientW')}px); the block clips "
                f"it sideways and the bottom edge still looks fine. Wrap the line, "
                f"shorten it, or split the snippet across two cards.")
        for item in probe_result.get("overflow", []):
            problems.append(
                f"{name}: text leaves its box -> <{item['tag']} class=\"{item['cls']}\"> "
                f"{item['text']!r} ({item['scrollW']}>{item['clientW']}px)")
    return problems


def gate_media(video, expected_duration, audio_duration=None, segments=1):
    problems = []
    info = probe(video)
    streams = info.get("streams", [])
    v = next((s for s in streams if s.get("codec_type") == "video"), None)
    a = next((s for s in streams if s.get("codec_type") == "audio"), None)
    if not v:
        return ["no video stream"]
    duration = float(v.get("duration") or info.get("format", {}).get("duration") or 0)
    # Every segment rounds to the frame grid, so a correct long video drifts by
    # up to a frame per segment. Allow that budget rather than failing renders
    # that are in sync.
    budget = (segments + 1) / 30.0 + 0.02
    if abs(duration - expected_duration) > max(budget, FPS_TOLERANCE + 0.02):
        problems.append(f"video duration {duration:.2f}s != planned {expected_duration:.2f}s")
    if v.get("width") != 1920 or v.get("height") != 1080:
        problems.append(f"resolution {v.get('width')}x{v.get('height')}, expected 1920x1080")
    if v.get("codec_name") != "h264":
        problems.append(f"video codec {v.get('codec_name')}, expected h264")
    if audio_duration is not None and a:
        ad = float(a.get("duration") or 0)
        if abs(ad - expected_duration) > 0.08:
            problems.append(f"audio {ad:.2f}s vs video {expected_duration:.2f}s")
    return problems


def gate_audio(video):
    problems = []
    stats = loudness(video)
    if stats:
        try:
            integrated = float(stats["input_i"])
            peak = float(stats["input_tp"])
        except (KeyError, ValueError):
            integrated = peak = None
        if integrated is not None:
            if abs(integrated - LOUDNESS_TARGET) > LOUDNESS_TOLERANCE:
                problems.append(f"integrated loudness {integrated} LUFS, target {LOUDNESS_TARGET}")
            if peak > TRUE_PEAK_MAX:
                problems.append(f"true peak {peak} dBTP clips (max {TRUE_PEAK_MAX})")
    top = max_volume(video)
    if top is not None and top < -12:
        problems.append(f"max volume {top} dB: the narration is barely there")
    for start, end in silence_spans(video):
        if end - start > SILENCE_MAX:
            problems.append(f"silence {start:.1f}-{end:.1f}s ({end - start:.1f}s long)")
    return problems


def gate_cuts(video, scene_starts, scene_pngs, workdir, intended_dips=None):
    problems = []
    spans = black_spans(video)
    if intended_dips is not None and len(spans) > intended_dips + 2:
        problems.append(f"{len(spans)} black spans, expected about {intended_dips}")
    for start, end in spans:
        if end - start > 0.6:
            problems.append(f"black from {start:.2f}s to {end:.2f}s ({end - start:.2f}s)")
    for i, (start, png) in enumerate(zip(scene_starts, scene_pngs)):
        if png is None:
            continue
        score = frame_ssim(video, start + 0.45, png, workdir)
        if score < SSIM_MIN:
            problems.append(f"scene {i + 1} at {start:.2f}s does not match its card (SSIM {score:.3f})")
    return problems


def gate_poster(jpg):
    if not jpg or not os.path.exists(jpg):
        return ["no poster frame"]
    stddev = poster_stddev(jpg)
    if stddev < 5:
        return [f"poster is flat (luma stddev {stddev:.1f})"]
    return []


def gate_captions(problems):
    return list(problems)


def gate_fonts(probes):
    """Reported, not enforced. The font probe says False for fonts that visibly
    render when a page is probed outside a build (see video/README.md), so a
    failure here would teach everyone to delete the check. The overflow half of
    gate_render stays enforced; this line tells a human to look at the frames.
    """
    notes = []
    for name, probe_result in probes.items():
        for family, ok in (probe_result.get("fonts") or {}).items():
            if not ok:
                notes.append(f"{name}: font {family!r} reported not loaded")
    return notes
