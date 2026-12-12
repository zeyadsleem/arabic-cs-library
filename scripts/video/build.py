# -*- coding: utf-8 -*-
"""Build one course video from a spec.

    python3 scripts/video/build.py --spec video/specs/sicp/2-2-closure.json \
        --out /tmp/videos/2-2-closure --audio-dir /tmp/vo/2-2-closure

Inputs per video, and nothing else:

    spec.json        the scenes: template, copy, narration text, reveal timing
    <audio-dir>/<scene id>.wav   one narration clip per scene, 48 kHz mono

Outputs: MP4, WebVTT and SRT captions, a poster frame, and a QC report.
With no --audio-dir the picture is built and every visual gate still runs;
the audio gates are reported as skipped, which is what a dry run should say.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import assemble          # noqa: E402
import captions as caps  # noqa: E402
import provenance        # noqa: E402
import qc                # noqa: E402
import render            # noqa: E402
import scenes as scene_lib  # noqa: E402
import theme             # noqa: E402

LEAD = 0.45
TAIL = 1.10


def ffprobe_duration(path):
    res = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                          "-of", "csv=p=0", path], capture_output=True, text=True)
    try:
        return float(res.stdout.strip())
    except ValueError:
        return 0.0


def sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as fh:
        for chunk in iter(lambda: fh.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def silence(seconds, out, sr=48000):
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "lavfi", "-i",
                    f"anullsrc=r={sr}:cl=mono", "-t", f"{seconds:.3f}", out], check=True)
    return out


def concat_audio(parts, out, workdir):
    listing = os.path.join(workdir, "audio.txt")
    with open(listing, "w", encoding="utf-8") as fh:
        for part in parts:
            fh.write(f"file '{part}'\n")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0",
                    "-i", listing, "-ac", "1", "-ar", "48000", out], check=True)
    return out


def plan(spec, audio_dir):
    """Scene durations, plus the narration track if the clips exist."""
    scene_list = spec["scenes"]
    clips = {}
    if audio_dir:
        for scene in scene_list:
            path = os.path.join(audio_dir, f"{scene['id']}.wav")
            if os.path.exists(path):
                clips[scene["id"]] = path
    complete = audio_dir and len(clips) == len(scene_list)
    durations = []
    for i, scene in enumerate(scene_list):
        if complete:
            dur = ffprobe_duration(clips[scene["id"]])
            if i == 0:
                dur += LEAD
            if i == len(scene_list) - 1:
                dur += TAIL
        else:
            dur = float(scene.get("duration") or 0)
        durations.append(round(dur, 3))
    return durations, clips, bool(complete)


def normalise_clip(src, out, sr=48000):
    """One rate for every clip. The TTS emits 24 kHz; concatenating that after a
    48 kHz file makes ffmpeg read it at the wrong rate and the track comes out
    at half length."""
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", src, "-ac", "1",
                    "-ar", str(sr), "-c:a", "pcm_s16le", out], check=True)
    return out


def narration_track(clips, scene_list, durations, workdir):
    clip_dir = os.path.join(workdir, "clips")
    os.makedirs(clip_dir, exist_ok=True)
    parts = []
    lead = silence(LEAD, os.path.join(workdir, "lead.wav"))
    tail = silence(TAIL, os.path.join(workdir, "tail.wav"))
    parts.append(lead)
    for scene in scene_list:
        parts.append(normalise_clip(clips[scene["id"]],
                                    os.path.join(clip_dir, f"{scene['id']}.wav")))
    parts.append(tail)
    return concat_audio(parts, os.path.join(workdir, "narration.wav"), workdir)


def clip_peak(path):
    """Peak level of one clip in dB, or None when it is digital silence.

    ffmpeg reports "max_volume: -inf dB" for a clip of pure silence, which is
    what an empty or failed TTS call leaves behind. Without this the build gets
    as far as loudnorm, measures -inf, and dies inside ffmpeg with a message
    about loudness that sends the reader hunting the wrong problem.
    """
    res = subprocess.run(["ffmpeg", "-v", "info", "-i", path, "-af", "volumedetect",
                          "-f", "null", "-"], capture_output=True, text=True)
    match = re.search(r"max_volume: (-?\d+(?:\.\d+)?) dB", res.stderr)
    return float(match.group(1)) if match else None


def check_clips(spec, audio_dir):
    """A staged clip whose name does not match a scene id is silent, not an
    error: every scene plans as zero seconds and the section renders wrong with
    nothing complaining. Refuse to start instead, and name the mismatches."""
    if not audio_dir:
        return
    scenes = spec["scenes"]
    ids = {s["id"] for s in scenes}
    staged = {os.path.splitext(f)[0] for f in os.listdir(audio_dir)
              if f.lower().endswith((".wav", ".mp3", ".m4a"))}
    unmatched = sorted(staged - ids)
    missing = sorted(s["id"] for s in scenes
                     if s["id"] not in staged and (s.get("narration") or "").strip())
    problems = []
    for name in sorted(os.listdir(audio_dir)):
        stem, ext = os.path.splitext(name)
        if ext.lower() not in (".wav", ".mp3", ".m4a") or stem not in ids:
            continue
        peak = clip_peak(os.path.join(audio_dir, name))
        if peak is None or peak < -50:
            problems.append(
                f"{stem}: clip {name} is silent (peak "
                f"{'-inf' if peak is None else format(peak, '.1f') + ' dB'}): the "
                f"narration for this scene is missing or empty")
    if unmatched:
        problems.append("clips that match no scene id: " + ", ".join(unmatched))
    if missing:
        problems.append("scenes with narration but no clip: " + ", ".join(missing))
    if problems:
        raise SystemExit("narration is not usable for this spec:\n  "
                         + "\n  ".join(problems))


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--spec", required=True)
    ap.add_argument("--out", required=True, help="output directory")
    ap.add_argument("--audio-dir", help="directory of <scene id>.wav narration clips")
    ap.add_argument("--work", help="scratch directory (defaults to <out>/work)")
    ap.add_argument("--allow-fail", action="store_true", help="write outputs even if a gate fails")
    args = ap.parse_args(argv)

    spec = json.load(open(args.spec, encoding="utf-8"))
    check_clips(spec, args.audio_dir)
    out_dir = os.path.abspath(args.out)
    work = os.path.abspath(args.work or os.path.join(out_dir, "work"))
    png_dir = os.path.join(work, "png")
    os.makedirs(out_dir, exist_ok=True)
    os.makedirs(png_dir, exist_ok=True)

    scene_list = spec["scenes"]
    durations, clips, has_audio = plan(spec, args.audio_dir)

    head_left = spec.get("head_left", theme.DEFAULT_HEAD_LEFT)
    head_right = spec.get("head_right", theme.DEFAULT_HEAD_RIGHT)

    probes, built = {}, []
    for i, scene in enumerate(scene_list):
        scene = dict(scene)
        scene["duration"] = durations[i]
        body = scene_lib.build(scene)
        a_png = os.path.join(png_dir, f"{scene['id']}-A.png")
        probes[f"{scene['id']}-A"] = render.render(
            theme.page(body, "A", scene.get("extra_css", ""), head_right, head_left),
            a_png, work, f"{scene['id']}-A")
        reveal = scene.get("reveal_at", 0)
        if reveal == "auto" and has_audio:
            # The card completes on the first real pause after the voice starts.
            pauses = caps.detect_silences(clips[scene["id"]])
            mid = next(((a + b) / 2 for a, b in pauses if (a + b) / 2 > 1.2), None)
            reveal = round(min(max(mid or 2.2, 1.2), max(durations[i] - 1.0, 1.2)), 3)
        scene["reveal_at"] = reveal if reveal != "auto" else 0
        b_png = None
        if float(scene.get("reveal_at") or 0) > 0:
            b_png = os.path.join(png_dir, f"{scene['id']}-B.png")
            probes[f"{scene['id']}-B"] = render.render(
                theme.page(body, "B", scene.get("extra_css", ""), head_right, head_left),
                b_png, work, f"{scene['id']}-B")
        built.append({"id": scene["id"], "a_png": a_png, "b_png": b_png,
                      "duration": durations[i], "reveal_at": scene.get("reveal_at") or 0,
                      "narration": scene.get("narration", "")})

    audio_path = None
    if has_audio:
        audio_path = narration_track(clips, scene_list, durations, work)

    # A re-render must never land on the filename the uploader already has: a
    # replacement is only safe when the new file is obviously new.
    stem = spec["id"].split("/")[-1]
    version = spec.get("version")
    if version:
        stem = f"{stem}-v{version}"
    video_path = os.path.join(out_dir, f"{stem}.mp4")
    poster_cfg = spec.get("poster") or {}
    poster_index = poster_cfg.get("scene", 0)
    assemble.build(built, audio_path, video_path, work,
                   poster_scene=poster_index, poster_at=poster_cfg.get("at", 1.5))
    # The uploader wants the poster beside the video, not buried in work/.
    poster_path = os.path.join(out_dir, "poster.jpg")
    shutil.copyfile(os.path.join(work, "poster.jpg"), poster_path)

    total = round(sum(durations), 3)
    paragraphs, cursor = [], 0.0
    for scene, dur in zip(scene_list, durations):
        text = (scene.get("narration") or "").strip()
        if text:
            paragraphs.append((cursor, cursor + dur, text))
        cursor += dur
    pauses = caps.detect_silences(audio_path) if audio_path else []
    cue_list = caps.build_cues(paragraphs, pauses)
    vtt_path = os.path.join(out_dir, f"{stem}.ar.vtt")
    srt_path = os.path.join(out_dir, f"{stem}.ar.srt")
    open(vtt_path, "w", encoding="utf-8").write(caps.to_vtt(cue_list))
    open(srt_path, "w", encoding="utf-8").write(caps.to_srt(cue_list))

    starts, pngs = [], []
    offset = 0.0
    for scene in built:
        starts.append(offset)
        pngs.append(scene["a_png"])
        offset += scene["duration"]

    report = {
        "spec": args.spec,
        "video": video_path,
        "duration": total,
        "has_audio": has_audio,
        "gates": {
            "render": qc.gate_text(spec) + qc.gate_render(probes),
            "media": qc.gate_media(video_path, total, total if has_audio else None, segments=len(built)),
            "audio": qc.gate_audio(video_path) if has_audio else [],
            "cuts": qc.gate_cuts(video_path, starts, pngs, work, intended_dips=len(built) - 1),
            "poster": qc.gate_poster(poster_path),
            "captions": qc.gate_captions(caps.qc_cues(cue_list, total)),
        },
        "font_notes": qc.gate_fonts(probes),
        "skipped": [] if has_audio else ["audio gates (no narration clips supplied)"],
        "captions": {"vtt": vtt_path, "srt": srt_path, "cues": len(cue_list)},
        "poster_frame": poster_path,
        "bytes": os.path.getsize(video_path),
        "sha256": sha256(video_path),
    }
    failures = {k: v for k, v in report["gates"].items() if v}
    report["status"] = "pass" if not failures else "fail"
    report["provenance"] = provenance.collect(spec, args.spec)
    report["version"] = version or 1

    report_path = os.path.join(out_dir, "qc.json")
    with open(report_path, "w", encoding="utf-8") as fh:
        json.dump(report, fh, ensure_ascii=False, indent=2)

    print(f"{spec['id']}: {total:.2f}s, {report['bytes'] / 1e6:.1f} MB, "
          f"{len(cue_list)} cues, audio={'yes' if has_audio else 'none'}")
    for gate, problems in report["gates"].items():
        print(f"  {gate}: {'pass' if not problems else 'FAIL'}")
        for problem in problems:
            print("    -", problem)
    if report["font_notes"]:
        print(f"  fonts: {len(report['font_notes'])} reported not loaded "
              f"(not a failure; look at the frames)")
    if report["skipped"]:
        print("  skipped:", ", ".join(report["skipped"]))
    prov = report["provenance"]
    print(f"  provenance: page {prov['page'] or '(none declared)'} @ "
          f"{prov['page_commit'][:11] or 'untracked'}, pipeline "
          f"{prov['pipeline_commit'][:11] or 'unknown'}"
          f"{' (dirty)' if prov['pipeline_dirty'] else ''}")
    return 0 if (not failures or args.allow_fail) else 1


if __name__ == "__main__":
    sys.exit(main())
