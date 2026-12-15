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
- the served picture is copied up to the last keyframe before the closing scene and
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
import json
import os
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import assemble  # noqa: E402
import build as build_mod  # noqa: E402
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


def closing_start(video):
    """Where the closing scene begins, read from the served audio's own pauses."""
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
    candidates = [(a, b) for a, b in pauses if b < final_silence - 3.0 and b > final_silence - 25.0]
    if not candidates:
        raise SystemExit("could not find the pause before the closing line; refusing to guess")
    return round(candidates[-1][1], 3)


def last_keyframe_before(video, when):
    """The last keyframe at or before `when`, so the cut can be a copy rather than a re-encode."""
    out = subprocess.check_output([
        "ffprobe", "-v", "error", "-select_streams", "v:0", "-skip_frame", "nokey",
        "-show_entries", "frame=pts_time", "-of", "csv=p=0", video]).decode()
    times = []
    for line in out.splitlines():
        line = line.strip().rstrip(",")
        if not line:
            continue
        try:
            times.append(float(line))
        except ValueError:
            continue
    before = [t for t in times if t <= when]
    if not before:
        raise SystemExit(f"no keyframe at or before {when:.3f}s in {video}; refusing to cut blind")
    return before[-1]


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

    dur = round(duration_of(args.video), 3)
    if args.closing_start is None:
        start = closing_start(args.video)
        print("closing start read from the served audio")
    else:
        start = round(float(args.closing_start), 3)
        if not 0.0 < start < dur - 0.5:
            raise SystemExit(f"--closing-start {start:.3f}s is not inside {args.video} "
                             f"({dur:.3f}s); refusing")
        key_at_start = last_keyframe_before(args.video, start)
        if abs(key_at_start - start) > 0.001:
            raise SystemExit(f"--closing-start {start:.3f}s is not a keyframe (the nearest at or "
                             f"before it is {key_at_start:.3f}s); a forced cut has to land on one, "
                             f"or the body before it is re-encoded instead of copied")
        print(f"closing start forced to {start:.3f}s, which is a keyframe")
    length = round(dur - start, 3)
    print(f"served {dur:.3f}s, closing scene starts {start:.3f}s, new card runs {length:.3f}s")

    scene["duration"] = length
    reveal = scene.get("reveal_at", 0)
    scene["reveal_at"] = float(reveal) if isinstance(reveal, (int, float)) else round(min(max(length * 0.4, 1.0), 2.4), 3)
    # The licence line comes from video/licences.tsv where that code is present on the
    # branch; where it is not, the spec's note is left exactly as it is, which is right
    # for a byline fix: the card's credit is not what changed.
    if hasattr(qc, "card_note"):
        scene["note"] = qc.card_note(spec.get("book"), scene.get("note"), qc.load_licences())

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
    seg = assemble.encode_segment(built_scene, work, dur, start, crf=args.crf)

    info = json.loads(subprocess.check_output(
        ["ffprobe", "-v", "error", "-print_format", "json", "-show_streams", args.video]).decode())
    v = next(s for s in info["streams"] if s["codec_type"] == "video")
    fps = v.get("r_frame_rate", "30/1")

    # The head is copied, not re-encoded: these cards get rebuilt repeatedly, and every
    # pass that re-encodes the whole body loses a generation of picture nobody gets
    # back. A copy-cut can only land on a keyframe, so the few seconds between the last
    # keyframe and the closing card are re-encoded on their own, once.
    key = last_keyframe_before(args.video, start)
    print(f"last keyframe before the closing scene: {key:.3f}s; "
          f"{start - key:.3f}s re-encoded between it and the card")
    head = os.path.join(work, "head.mp4")
    # The head is cut by frame count, not by -t. A copy cut at a timestamp keeps the
    # frames that straddle it, and this film's keyframe sits between two of them: -t
    # left three extra frames in the head, and three frames is 0.100 s of drift in a
    # film whose whole point is that its length did not change.
    num, den = (float(x) for x in fps.split("/"))
    head_frames = max(1, int(round(key * num / den)))
    run(["ffmpeg", "-y", "-v", "error", "-i", os.path.abspath(args.video),
         "-frames:v", str(head_frames), "-an", "-c:v", "copy", head])
    head_dur = round(duration_of(head), 3)
    if abs(head_dur - key) > 0.04:
        raise SystemExit(f"the copied head runs {head_dur:.3f}s where the keyframe is at "
                         f"{key:.3f}s; the frame count and the keyframe disagree, so this "
                         f"film would drift by {head_dur - key:+.3f}s")
    gap = os.path.join(work, "gap.mp4")
    if start - key > 0.001:
        run(["ffmpeg", "-y", "-v", "error", "-ss", f"{key:.3f}", "-to", f"{start:.3f}",
             "-i", os.path.abspath(args.video), "-an", "-c:v", "libx264", "-crf", str(args.crf),
             "-preset", "medium", "-pix_fmt", "yuv420p", "-r", fps, gap])
    else:
        # The closing scene starts on a keyframe, so there is no gap to re-encode and
        # an empty -ss/-to range is an ffmpeg error rather than a no-op.
        gap = None
        print("the closing scene starts on a keyframe; no gap to re-encode")
    tail = os.path.join(work, "tail.mp4")
    glist = os.path.join(work, "gap.txt")
    parts = ([os.path.abspath(gap)] if gap else []) + [os.path.abspath(seg)]
    open(glist, "w", encoding="utf-8").write(
        "".join(f"file '{p}'\n" for p in parts))
    run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", glist,
         "-map", "0:v:0", "-c:v", "copy", tail])

    vlist = os.path.join(work, "video.txt")
    open(vlist, "w", encoding="utf-8").write(
        "".join(f"file '{p}'\n" for p in (os.path.abspath(head), os.path.abspath(tail))))
    joined = os.path.join(work, "video.mp4")
    run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", vlist,
         "-map", "0:v:0", "-c:v", "copy", joined])

    audio = os.path.join(work, "audio.m4a")
    run(["ffmpeg", "-y", "-v", "error", "-i", os.path.abspath(args.video), "-map", "0:a:0",
         "-c:a", "copy", audio])

    run(["ffmpeg", "-y", "-v", "error", "-i", joined, "-i", audio,
         "-map", "0:v:0", "-map", "1:a:0", "-c", "copy", "-movflags", "+faststart", out])

    new_dur = duration_of(out)
    print(f"wrote {out}: {new_dur:.3f}s against the served {dur:.3f}s "
          f"(difference {new_dur - dur:+.3f}s)")
    if abs(new_dur - dur) > 0.2:
        raise SystemExit(f"duration moved by {new_dur - dur:+.3f}s; the served audio and the "
                         f"new frames do not line up, so this file is not shippable")
    return 0


if __name__ == "__main__":
    sys.exit(main())
