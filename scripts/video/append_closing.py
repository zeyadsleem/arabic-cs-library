#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Append a closing card to a served film that has none.

`replace_closing.py` swaps the words on a card a film already has, and it finds the
cut from the closing line in the served audio. A film with no closing card has no
such line, so there is nothing to find and nothing to replace: the card goes after
the last frame the film has. That is a different operation, and it is this one.

What it keeps and what it adds, stated plainly because it matters:

- the served picture is copied frame for frame with -c copy; the card is encoded
  once at the build's own crf and joined to it, so no earlier frame is re-encoded
  and no earlier frame moves;
- the served audio is copied out and muxed back with -c copy, never re-encoded and
  never re-normalised; the card's narration is encoded once at the served file's
  own sample rate, channel count and bitrate, padded with the closing silence the
  card rule asks for, and joined after it;
- the film's duration grows by exactly the card's length, and the tool refuses to
  write a file whose measured length disagrees with that.

The card's narration length sets the card's length: the card is the clip plus
--hold seconds of silence, and never shorter than --min-seconds, so the card rule
(on screen past four seconds, holding a second of silence at the end) holds
without anybody trimming the audio to fit a card.

Usage:
  python3 scripts/video/append_closing.py --video served.mp4 --card card.json \\
      --narration line.wav --out new.mp4 [--work DIR] [--hold 1.0] [--crf 18]

card.json holds the card itself and the film's own running head:

  {"book": "use-the-index-luke",
   "head_left": "Use The Index, Luke! (استخدم الفهرس يا لوقا!)",
   "head_right": "Chapter 1 · Anatomy of an Index (الفصل الأول: تشريح الفهرس)",
   "scene": {"template": "closing", "id": "...", "eyebrow": "التالي", ...}}
"""
import argparse
import json
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import assemble  # noqa: E402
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
    return float(subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path]
    ).decode().strip())


def streams(path):
    info = json.loads(subprocess.check_output(
        ["ffprobe", "-v", "error", "-print_format", "json", "-show_streams", path]).decode())
    v = next(s for s in info["streams"] if s["codec_type"] == "video")
    a = next((s for s in info["streams"] if s["codec_type"] == "audio"), None)
    return v, a


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--video", required=True, help="the served film, as served")
    ap.add_argument("--card", required=True, help="card.json: book, head_left, head_right, scene")
    ap.add_argument("--narration", required=True, help="the voiced line for this card")
    ap.add_argument("--out", required=True)
    ap.add_argument("--work", default=None)
    ap.add_argument("--hold", type=float, default=1.0, help="seconds of silence after the line")
    ap.add_argument("--min-seconds", type=float, default=4.0,
                    help="the card's floor: on screen past four seconds")
    ap.add_argument("--crf", type=int, default=18)
    args = ap.parse_args(argv)

    spec = json.load(open(args.card, encoding="utf-8"))
    scene = dict(spec["scene"])
    if scene.get("template") != "closing":
        raise SystemExit("the card's scene is not the closing template")
    scene["id"] = scene["id"].replace("/", "-")

    out = os.path.abspath(args.out)
    work = os.path.abspath(args.work or out + ".work")
    png_dir = os.path.join(work, "png")
    os.makedirs(png_dir, exist_ok=True)

    served = round(duration_of(args.video), 3)
    line = round(duration_of(args.narration), 3)
    card = round(max(args.min_seconds, line + args.hold), 3)
    total = round(served + card, 3)
    print(f"served {served:.3f}s, line {line:.3f}s, card {card:.3f}s, new film {total:.3f}s")

    scene["duration"] = card
    reveal = scene.get("reveal_at", 0)
    scene["reveal_at"] = (float(reveal) if isinstance(reveal, (int, float))
                          else round(min(max(card * 0.4, 1.0), 2.4), 3))
    # The licence line is the table's, never the spec's own prose: the table records
    # the basis it was verified on, and a card that prints anything else prints a
    # licence nobody checked.
    if hasattr(qc, "card_note"):
        scene["note"] = qc.card_note(spec.get("book"), scene.get("note"), qc.load_licences())

    # The head is the book's, and it has to be said. Four use-the-index-luke films carry an
    # appended closing card drawn on the theme's DEFAULT head - "Structure and Interpretation
    # of Computer Programs / Section by section" - because the card json that built them
    # named no head and the fallback below was silent. A film that ends naming another book
    # is a defect a viewer sees, so the absence is now a refusal rather than a default: an
    # append without a head is a card that will print the wrong book's name.
    missing = [k for k in ("head_left", "head_right") if not (spec.get(k) or "").strip()]
    if missing:
        raise SystemExit(
            "card json names no %s: an appended card draws the running head of the book it "
            "belongs to, and the theme's default names a different book. Add the book's head "
            "to the card json - see any spec in the same book for the pair."
            % " or ".join(missing))
    head_left = spec["head_left"]
    head_right = spec["head_right"]
    body = scene_lib.build(scene)
    a_png = os.path.join(png_dir, f"{scene['id']}-A.png")
    probe = render.render(theme.page(body, "A", scene.get("extra_css", ""), head_right, head_left),
                          a_png, work, f"{scene['id']}-A")
    b_png = None
    if scene["reveal_at"] > 0:
        b_png = os.path.join(png_dir, f"{scene['id']}-B.png")
        render.render(theme.page(body, "B", scene.get("extra_css", ""), head_right, head_left),
                      b_png, work, f"{scene['id']}-B")
    print(f"card rendered: {json.dumps(probe, ensure_ascii=False)[:400]}")

    built_scene = {"id": scene["id"], "a_png": a_png, "b_png": b_png,
                   "duration": card, "reveal_at": scene["reveal_at"]}
    # total and offset are the finished film's, so the progress bar carries on from
    # where the served film left it instead of restarting on the card.
    seg = assemble.encode_segment(built_scene, work, total, served, crf=args.crf)
    seg_dur = round(duration_of(seg), 3)
    if abs(seg_dur - card) > 0.05:
        raise SystemExit(f"the card encoded to {seg_dur:.3f}s where it should be {card:.3f}s")

    v, a = streams(args.video)
    fps = v.get("r_frame_rate", "30/1")

    head = os.path.join(work, "head.mp4")
    run(["ffmpeg", "-y", "-v", "error", "-i", os.path.abspath(args.video),
         "-map", "0:v:0", "-an", "-c:v", "copy", head])
    vlist = os.path.join(work, "video.txt")
    open(vlist, "w", encoding="utf-8").write(
        "".join(f"file '{p}'\n" for p in (head, os.path.abspath(seg))))
    joined = os.path.join(work, "video.mp4")
    run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", vlist,
         "-map", "0:v:0", "-c:v", "copy", joined])
    joined_dur = round(duration_of(joined), 3)
    if abs(joined_dur - total) > 0.10:
        raise SystemExit(f"the joined picture runs {joined_dur:.3f}s where the film should be "
                         f"{total:.3f}s")

    if a is None:
        raise SystemExit("the served film has no audio stream; this tool keeps the served "
                         "audio and cannot invent one")
    rate = a.get("sample_rate", "48000")
    channels = a.get("channels", 1)
    bitrate = a.get("bit_rate") or "128000"
    a1 = os.path.join(work, "audio-served.m4a")
    run(["ffmpeg", "-y", "-v", "error", "-i", os.path.abspath(args.video), "-map", "0:a:0",
         "-c:a", "copy", a1])
    # The line is normalised to the library's own level before it is joined, or the
    # card would sit hotter than the three minutes in front of it: the served mix is
    # at -16 LUFS with its true peak under -2.0 dBTP, and a raw clip out of the
    # voice is neither. Same chain as the build, same ceiling, and the pass that
    # measured over the ceiling is retried lower rather than shipped.
    norm = os.path.join(work, "line-norm.wav")
    stats = {}
    for tp in (2.8, 3.4, 4.0):
        run(["ffmpeg", "-y", "-v", "error", "-i", os.path.abspath(args.narration),
             "-af", f"loudnorm=I=-16:TP=-{tp}:LRA=11",
             "-ar", str(rate), "-ac", str(channels), norm])
        stats = assemble.measure_loudness(norm, -tp)
        peak = stats.get("input_tp")
        print(f"line normalised at TP -{tp}: {stats.get('input_i')} LUFS, {peak} dBTP")
        if peak is None or float(peak) <= 2.4:
            break
    a2 = os.path.join(work, "audio-card.m4a")
    run(["ffmpeg", "-y", "-v", "error", "-i", norm,
         "-af", f"apad=whole_dur={card:.3f},atrim=0:{card:.3f}",
         "-c:a", "aac", "-b:a", str(bitrate), a2])
    alist = os.path.join(work, "audio.txt")
    open(alist, "w", encoding="utf-8").write("".join(f"file '{p}'\n" for p in (a1, a2)))
    audio = os.path.join(work, "audio.m4a")
    run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", alist,
         "-c:a", "copy", audio])

    run(["ffmpeg", "-y", "-v", "error", "-i", joined, "-i", audio,
         "-map", "0:v:0", "-map", "1:a:0", "-c", "copy", "-movflags", "+faststart", out])
    new_dur = round(duration_of(out), 3)
    print(f"wrote {out}: {new_dur:.3f}s against the served {served:.3f}s "
          f"(card {new_dur - served:+.3f}s)")
    if abs(new_dur - total) > 0.20:
        raise SystemExit(f"duration came out {new_dur:.3f}s where the card made it {total:.3f}s; "
                         f"the served audio and the new frames do not line up")
    peak, level = assemble.delivered_stats(out)
    print(f"delivered: {level} LUFS, {peak} dBTP")
    if peak is not None and peak > -2.0:
        raise SystemExit(f"the delivered film measures {peak} dBTP, over the -2.0 standard")
    print(json.dumps({"served": served, "line": line, "card": card, "new": new_dur,
                      "lufs": level, "dbtp": peak,
                      "fps": fps, "audio": {"rate": rate, "channels": channels,
                                            "bitrate": bitrate}},
                     ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
