#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Replace a served video's closing card, keeping its audio and its earlier frames.

For a byline fix on a video whose clips are gone: the narration did not change, only
the words on the last card, so the audio that already serves is the audio the new
card belongs over. This renders the closing scene from the spec, cuts the served
video at the closing scene's start, and joins the new frames to the old ones.

What it keeps and what it re-encodes, stated plainly because it matters:

- the audio is copied out of the served file and muxed back with -c copy, never
  re-encoded and never re-normalised;
- the served picture is copied up to the latest safe keyframe before the closing scene and
  only the gap between that keyframe and the card is re-encoded, once, at the build's
  own crf. A card that gets rebuilt ten times therefore costs one generation of
  picture, in a couple of seconds of film, and not ten generations of the whole body.

The closing scene's start is read from the served file's own audio: the last pause
that is followed by a single speech run ending in the file's final silence.

Usage:
  python3 scripts/video/replace_closing.py --video served.mp4 --spec spec.json \\
      --out new.mp4 [--work DIR] [--crf 18]
"""
import argparse
from dataclasses import dataclass
from fractions import Fraction
import json
import os
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import assemble  # noqa: E402
import captions as caps  # noqa: E402
import qc  # noqa: E402
import render  # noqa: E402
import scenes as scene_lib  # noqa: E402
import theme  # noqa: E402


def run(cmd):
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        raise SystemExit(f"command failed ({res.returncode}): {' '.join(cmd)}\n{res.stderr[-1500:]}")
    return res.stdout


def duration_of(path):
    out = subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                                   "-of", "csv=p=0", path]).decode().strip()
    return float(out)


SNAP = 2.0


def closing_start(video, scene_duration=None):
    """Where the closing scene begins.

    The served audio alone cannot answer this: the closing narration carries its
    own pauses, so the last pause before the tail is often a breath INSIDE the
    closing line, not the dip before it. The old window ended at candidates[-1]
    and therefore cut mid-narration - 4.976 s late on
    database-foundations/model-conceptueel-oefeningen and 3.07 s late on another
    film, both on 21 Dec 2026. The film kept its frame count and its duration, so
    every downstream check passed while the first seconds of the closing scene
    still showed the OLD card.

    The spec already says how long the closing scene is, and the build writes the
    measured duration back into it, so the start is dur - scene_duration. The
    audio only snaps that estimate onto the scene's own dip: the pause edge
    nearest the estimate, within SNAP seconds. The dip's START is the boundary,
    because that is the frame the new card's fade-in begins on.

    With no declared duration the dip is found by its own length instead: a pause
    shorter than DIP_FLOOR is a breath between sentences, not the gap between
    scenes.
    """
    fd, wav = tempfile.mkstemp(suffix=".wav")
    os.close(fd)
    try:
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", video, "-ac", "1", "-ar", "48000", wav],
                       check=True)
        pauses = caps.detect_silences(wav)
    finally:
        os.unlink(wav)
    dur = duration_of(video)
    if not pauses:
        raise SystemExit("no pauses found in the served audio; refusing to guess the boundary")
    final_silence = pauses[-1][0] if pauses[-1][1] > dur - 0.6 else dur
    tail = max(dur - final_silence, 0.0)
    if scene_duration:
        predicted = round(dur - float(scene_duration), 3)
        edges = [(a, 0) for a, _b in pauses] + [(b, 1) for _a, b in pauses]
        near = [(abs(t - predicted), kind, t) for t, kind in edges if abs(t - predicted) <= SNAP]
        if near:
            near.sort()
            return round(near[0][2], 3)
        if 0.0 < predicted < dur - 0.5:
            print(f"closing-start: no pause within {SNAP:g}s of the spec's own {predicted:.3f}s "
                  f"({dur:.3f}s - a closing scene of {float(scene_duration):.3f}s); using the spec")
            return predicted
    # No usable declared duration: the gap between scenes is longer than a breath
    # inside a sentence, and it starts where the picture starts to dip.
    candidates = [(a, b) for a, b in pauses
                  if b < final_silence - tail - 0.5 and b > final_silence - 25.0
                  and (b - a) >= 0.4]
    if not candidates:
        raise SystemExit("could not find the pause before the closing line; refusing to guess")
    return round(candidates[-1][0], 3)


@dataclass(frozen=True)
class Splice:
    head: int
    bridge: int
    card: int
    start: Fraction
    fps: Fraction

    @property
    def frames(self):
        return self.head + self.bridge + self.card


def video_timeline(path):
    output = run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_packets",
                  "-show_streams", "-show_entries", "packet=pts,flags:stream=nb_frames,r_frame_rate,time_base,codec_name",
                  "-of", "json", path])
    data = json.loads(output)
    try:
        stream, = data["streams"]
        packets = [(int(p["pts"]), "K" in p["flags"]) for p in data["packets"]]
        if stream["codec_name"] != "h264" or int(stream["nb_frames"]) != len(packets):
            raise ValueError("expected H.264 MP4 with one counted sample per frame")
        return packets, Fraction(stream["time_base"]), Fraction(stream["r_frame_rate"])
    except (ValueError, TypeError, KeyError) as exc:
        raise SystemExit(f"cannot read video frame timeline for {path}: {exc}") from exc


def frame_count(path):
    return len(video_timeline(path)[0])


def assert_frames(path, expected):
    count = frame_count(path)
    if count != expected:
        raise SystemExit(f"refusing {path}: {count} video frames, expected exactly {expected}")


def plan_splice(packets, time_base, fps, requested, forced=False):
    """One budget from the actual source timeline, in presentation order.

    A packet index is a copy budget only if the packets on the left all present
    before the right-hand keyframe. This rules out the open GOP that made a
    decoded packet from before the key show after it in Beazley, and duplicate
    boundary PTS such as postgres-internals. The bridge is trimmed by decoded
    frame index, so neither -ss/-to rounding nor its encoder grows the budget.
    """
    pts = [p[0] for p in packets]
    ordered = sorted(pts)
    if not ordered or ordered[0] != 0 or fps.denominator != 1 or fps <= 0:
        raise ValueError("expected a zero-based source with a supported integer frame rate")
    target = min(range(len(ordered)), key=lambda i: (abs(ordered[i] * time_base - requested), i))
    start = ordered[target] * time_base
    if forced:
        if abs(start - requested) > Fraction(1, 1000) or not any(
                p == ordered[target] and key for p, key in packets):
            raise ValueError("the forced closing start must identify a source keyframe")
    if target <= 0 or len(pts) - target < fps / 2:
        raise ValueError("the closing start must be inside the film with at least half a second left")
    following_min = [0] * len(pts)
    smallest = pts[-1]
    for i in range(len(pts) - 1, -1, -1):
        smallest = min(pts[i], smallest)
        following_min[i] = smallest
    head, largest = 0, -1
    for i, (p, is_key) in enumerate(packets[:target + 1]):
        if is_key and largest < p == following_min[i] and p <= ordered[target]:
            head = i
        largest = max(largest, p)
    if not head and not packets[0][1]:
        raise ValueError("could not find a keyframe from which to decode the bridge")
    # A VFR or damaged timeline should not silently be changed to a different pace.
    if abs((ordered[target] - ordered[head]) * time_base - (target - head) / fps) > 1 / fps:
        raise ValueError("bridge timestamps do not agree with its source frame budget")
    return Splice(head, target - head, len(pts) - target, start, fps)


def note_for_card(scene):
    """The note a re-cut card draws: the spec's own, untouched.

    This used to pass the note through qc.card_note first, which wraps the licence in
    directional isolates and turns its spaces into no-break spaces. scenes.note_segments
    already does that isolating at print time, so the two paths drew different cards
    from the same spec - and nothing compared them. A fix to the note composition
    landed in scenes.py and changed nothing on a re-cut, which read as a cache problem
    and was not one: the re-cut was drawing a pre-processed note through a renderer
    that processes it again.

    One place adds the isolates. This is not that place.
    """
    return scene.get("note") or ""


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--video", required=True)
    ap.add_argument("--spec", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--work", default=None)
    ap.add_argument("--crf", type=int, default=18)
    ap.add_argument("--closing-start", type=float, default=None, metavar="SECONDS",
                    help="force where the closing card starts, for a film whose closing "
                         "narration does not begin at the pause this tool derives. It is a "
                         "parameter and not a habit: without it the start is read from the "
                         "served audio exactly as before, and with it the value must land on "
                         "a keyframe so the body before it stays a copy.")
    args = ap.parse_args(argv)

    spec = json.load(open(args.spec, encoding="utf-8"))
    scene = dict(spec["scenes"][-1])
    if scene.get("template") != "closing":
        raise SystemExit("the spec's last scene is not the closing card")
    scene["id"] = scene["id"].replace("/", "-")
    out = os.path.abspath(args.out)
    work = os.path.abspath(args.work or out + ".work")
    png_dir = os.path.join(work, "png")
    os.makedirs(png_dir, exist_ok=True)

    dur = duration_of(args.video)
    forced = args.closing_start is not None
    requested = (args.closing_start if forced
                 else closing_start(args.video, scene.get("duration")))
    if not 0.0 < requested < dur - 0.5:
        raise SystemExit(f"closing start {requested:.3f}s is not inside {args.video} ({dur:.3f}s)")
    try:
        packets, clock, fps = video_timeline(args.video)
        plan = plan_splice(packets, clock, fps, Fraction(str(requested)), forced)
    except ValueError as exc:
        raise SystemExit(f"cannot splice {args.video}: {exc}") from exc
    start = float(plan.start)
    length = float(plan.card / fps)
    mode = "forced" if forced else "audio-derived"
    print(f"{mode} start {requested:.3f}s -> source frame at {start:.6f}s; "
          f"frame budget {plan.frames}: {plan.head} copied + {plan.bridge} bridge + {plan.card} card")

    scene["duration"] = length
    reveal = scene.get("reveal_at", 0)
    scene["reveal_at"] = float(reveal) if isinstance(reveal, (int, float)) else round(min(max(length * 0.4, 1.0), 2.4), 3)
    scene["note"] = note_for_card(scene)

    head_left = spec.get("head_left", theme.DEFAULT_HEAD_LEFT)
    head_right = spec.get("head_right", theme.DEFAULT_HEAD_RIGHT)
    body = scene_lib.build(scene)
    a_png = os.path.join(png_dir, f"{scene['id']}-A.png")
    render.render(theme.page(body, "A", scene.get("extra_css", ""), head_right, head_left),
                  a_png, work, f"{scene['id']}-A")
    b_png = None
    if scene["reveal_at"] > 0:
        b_png = os.path.join(png_dir, f"{scene['id']}-B.png")
        render.render(theme.page(body, "B", scene.get("extra_css", ""), head_right, head_left),
                      b_png, work, f"{scene['id']}-B")

    built_scene = {"id": scene["id"], "a_png": a_png, "b_png": b_png,
                   "duration": length, "reveal_at": scene["reveal_at"]}
    seg = assemble.encode_segment(built_scene, work, dur, start, fps=int(fps),
                                  frames=plan.card, crf=args.crf)
    assert_frames(seg, plan.card)

    parts = []
    if plan.head:
        head = os.path.join(work, "head.mp4")
        run(["ffmpeg", "-y", "-v", "error", "-i", args.video,
             "-frames:v", str(plan.head), "-an", "-c:v", "copy", head])
        assert_frames(head, plan.head)
        parts.append(head)
    if plan.bridge:
        gap = os.path.join(work, "gap.mp4")
        target = plan.head + plan.bridge
        # Keep the exact decoded frames, one output tick each. Passthrough on the
        # source clock kept a missing timestamp tick in Beazley, then the concat
        # demuxer faithfully added that tick to the total despite the correct count.
        trim = (f"trim=start_frame={plan.head}:end_frame={target},"
                f"settb=expr=1/{int(fps)},setpts=N")
        run(["ffmpeg", "-y", "-v", "error", "-i", args.video, "-an", "-vf", trim,
             "-frames:v", str(plan.bridge), "-fps_mode", "passthrough", "-c:v", "libx264",
             "-crf", str(args.crf), "-preset", "medium", "-pix_fmt", "yuv420p", gap])
        assert_frames(gap, plan.bridge)
        parts.append(gap)
    parts.append(seg)

    joined = os.path.join(work, "video.mp4")
    vlist = os.path.join(work, "video.txt")
    with open(vlist, "w", encoding="utf-8") as f:
        for part in parts:
            # ffconcat quotes and backslashes are special; the apostrophe must be escaped
            # outside the quoted span. Reject newlines rather than creating a directive.
            if "\n" in part or "\r" in part:
                raise SystemExit("newline in segment path")
            escaped = os.path.abspath(part).replace("'", "'\\''")
            f.write(f"file '{escaped}'\n")
    run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", vlist,
         "-map", "0:v:0", "-c:v", "copy", joined])
    assert_frames(joined, plan.frames)

    audio = os.path.join(work, "audio.m4a")
    run(["ffmpeg", "-y", "-v", "error", "-i", os.path.abspath(args.video), "-map", "0:a:0",
         "-c:a", "copy", audio])

    fd, staged = tempfile.mkstemp(prefix=".closing-", suffix=".mp4", dir=os.path.dirname(out))
    os.close(fd)
    try:
        run(["ffmpeg", "-y", "-v", "error", "-i", joined, "-i", audio,
             "-map", "0:v:0", "-map", "1:a:0", "-c", "copy", "-movflags", "+faststart", staged])
        assert_frames(staged, plan.frames)
        new_dur = duration_of(staged)
        # Zero frames of tolerance above. Below, reject duration shifts too; half a
        # frame allows container/time-base rounding, but not one extra frame of time.
        if abs(new_dur - dur) >= float(1 / (2 * fps)):
            raise SystemExit(f"refusing: same frame count but duration shifted {new_dur - dur:+.6f}s")
        os.replace(staged, out)
    finally:
        if os.path.exists(staged):
            os.unlink(staged)
    print(f"wrote {out}: {plan.frames} frames (unchanged), {new_dur:.6f}s against the served "
          f"{dur:.6f}s (difference {new_dur - dur:+.6f}s)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
