# -*- coding: utf-8 -*-
"""Stills to MP4: reveals, dips, the progress bar, and the voice.

Rules that the kit proved and this keeps:

- Between scenes the picture dips through the paper colour. Two blocks of
  Arabic crossfading over each other look muddy, and a dip also makes the
  join exact, so audio cannot drift.
- The progress bar is an overlay of a colour strip, not a drawbox: drawbox's
  `t` is thickness, not time, so an animated drawbox silently draws nothing.
- Every segment is encoded with the same settings and a fixed keyframe
  interval, so they concat with -c copy and no re-encode.
"""

from __future__ import annotations

import hashlib
import json
import os
import subprocess

import theme

FPS = 30
CROSSFADE = 0.5
DIP = 0.26
PAPER = theme.PAPER          # the theme declares the paper; this reads it
BAR = "0xba544f"
BAR_TRACK = "0xe3d7c0"
SIZE = (theme.STAGE_W, theme.STAGE_H)


def _run(cmd, **kw):
    return subprocess.run(cmd, capture_output=True, text=True, **kw)


KEYFRAMES = "keyint=250:min-keyint=25:scenecut=40"
# Named for the same reason SAMPLE_RATE is: the encode command and the stamp that records
# what the mux did both read the preset from here.
PRESET = "veryfast"

# A segment that is short of its scene is the one failure the cache cannot see on
# its own: the file is there, its key matches, and the mux splices it anyway, so
# the delivered film runs short of its audio and only the media gate notices
# (kinney/python-ai--pipeline-basics: segment p03 at 27.63s against a planned
# 29.32s, delivered video 163.40s against 165.09s of audio). A segment is
# accepted only when its own measured length is within this many seconds of the
# scene's.
SEGMENT_SLACK = 0.12


def _segment_seconds(path):
    """The segment's own measured length, or None when it cannot be read."""
    res = _run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                "-of", "csv=p=0", path])
    try:
        return float((res.stdout or "").strip())
    except (TypeError, ValueError):
        return None


def _segment_is_sound(path, dur):
    """True when the file exists, is not a stub, and measures its scene's length."""
    if not os.path.exists(path) or os.path.getsize(path) <= 10000:
        return False
    measured = _segment_seconds(path)
    if measured is None:
        return False
    return abs(measured - float(dur)) <= SEGMENT_SLACK


def segment_key(scene, frames=None, crf=18):
    """Everything that decides what the segment file contains.

    The segment used to cache on the scene id alone, so a re-voiced clip with a
    different duration reused the old segment and every later scene landed off by
    the delta: on kinney/aws scene 7 went 14.8s to 17.32s and the cuts gate then
    failed on scene 10 with a frame mismatch that named nothing.
    """
    parts = [scene["id"], str(scene["a_png"]), str(scene.get("b_png")),
             f"{float(scene['duration']):.3f}",
             f"{float(scene.get('reveal_at') or 0):.3f}",
             str(frames), str(crf), str(FPS), str(SIZE), str(CROSSFADE), str(DIP)]
    for path in (scene["a_png"], scene.get("b_png")):
        if path and os.path.exists(path):
            parts.append(f"{os.path.getsize(path)}:{int(os.path.getmtime(path))}")
    return hashlib.sha256("|".join(parts).encode("utf-8")).hexdigest()[:16]


def encode_segment(scene, workdir, total, offset, fps=FPS, size=SIZE, frames=None,
                   crf=18):
    """One scene -> one mp4: A, crossfade to B at reveal_at, dips at both ends."""
    sid = scene["id"]
    out = os.path.join(workdir, f"seg-{sid}.mp4")
    key = segment_key(scene, frames=frames, crf=crf)
    if os.path.exists(out) and os.path.getsize(out) > 10000:
        # Resumable: a killed run picks up where it stopped. The key decides
        # whether what it picks up is still the right segment, and the segment's
        # own measured length decides whether it was ever finished: a file can
        # carry the right key and still be short of its scene.
        try:
            with open(out + ".key", encoding="utf-8") as fh:
                cached = fh.read().strip()
        except OSError:
            cached = ""
            # The key says the inputs have not changed; it says nothing about
            # whether this file finished encoding. A slice that died mid-encode
            # left a short segment at the final path and the cache trusted it:
            # pipeline-basics p03 came out 27.63s against a planned 29.32s, the
            # mux assembled it without complaint, and only the media gate on the
            # finished film refused it (163.40s of video against 165.09s of
            # audio). Check the segment's own length before reusing it.
        if cached == key and _segment_is_sound(out, scene["duration"]):
            return out
    tmp = out + ".part.mp4"  # encode to a temp name so a killed run leaves no half file
    a, b = scene["a_png"], scene.get("b_png")
    dur = float(scene["duration"])
    reveal = float(scene.get("reveal_at") or 0)
    bar_h = 6

    # Half a frame of slack so the segment can actually reach its target frame
    # count: trim=-t at 30 fps otherwise truncates and the losses add up across
    # a video until the whole thing is short of its planned length.
    slack = 0.5 / fps
    dur_x = dur + slack

    inputs, filters = [], []
    if b and reveal > 0:
        reveal = min(max(reveal, CROSSFADE), dur - CROSSFADE)
        inputs += ["-loop", "1", "-framerate", str(fps), "-t", f"{reveal + CROSSFADE / 2:.3f}", "-i", a]
        inputs += ["-loop", "1", "-framerate", str(fps), "-t", f"{dur - reveal + CROSSFADE / 2:.3f}", "-i", b]
        filters.append(f"[0:v]fps={fps},format=yuv420p,trim=duration={reveal + CROSSFADE / 2:.3f},setpts=PTS-STARTPTS[a]")
        filters.append(f"[1:v]fps={fps},format=yuv420p,trim=duration={dur_x - reveal + CROSSFADE / 2:.3f},setpts=PTS-STARTPTS[b]")
        filters.append(f"[a][b]xfade=transition=fade:duration={CROSSFADE}:offset={reveal - CROSSFADE / 2:.3f}[base]")
    else:
        inputs += ["-loop", "1", "-framerate", str(fps), "-t", f"{dur_x:.3f}", "-i", a]
        filters.append(f"[0:v]fps={fps},format=yuv420p,trim=duration={dur_x:.3f},setpts=PTS-STARTPTS[base]")

    # A scene shorter than the dip would ask for a negative fade start, which
    # ffmpeg rejects outright; clamp the dip to the scene.
    dip = min(DIP, max(dur / 2, 0.02))
    filters.append(f"[base]fade=t=in:st=0:d={dip:.3f}:color={PAPER},"
                   f"fade=t=out:st={max(dur - dip, 0):.3f}:d={dip:.3f}:color={PAPER}[faded]")

    idx = 1 if not (b and reveal > 0) else 2
    inputs += ["-f", "lavfi", "-i", f"color=c={BAR}:s={size[0]}x{bar_h}:r={fps}:d={dur + 1:.2f}"]
    filters.append(f"[faded]drawbox=x=0:y={size[1] - bar_h}:w={size[0]}:h={bar_h}:color={BAR_TRACK}:t=fill[bg]")
    filters.append(f"[bg][{idx}:v]overlay=x='{size[0]}*(1-(t+{offset})/{total})':y={size[1] - bar_h}:"
                   f"shortest=1,format=yuv420p,"
                   # the overlay can end a frame or two before the target count;
                   # hold the last frame so -frames:v always reaches it
                   f"tpad=stop_mode=clone:stop_duration=1[vout]")

    graph = os.path.join(workdir, f"graph-{sid}.txt")
    with open(graph, "w", encoding="utf-8") as fh:
        fh.write(";\n".join(filters))

    cmd = (["ffmpeg", "-y", "-v", "error", *inputs,
            "-filter_complex_script", graph, "-map", "[vout]",
            *( ["-frames:v", str(frames)] if frames else ["-t", f"{dur:.3f}"] ),
            "-r", str(fps),
            "-c:v", "libx264", "-preset", PRESET, "-crf", str(crf),
            "-pix_fmt", "yuv420p",
            # A card sits still for 25 to 38 seconds, so a keyframe every two
            # seconds was paying for seekability this content never uses: on a
            # 4:50 lesson it was most of the bitrate. Eight seconds, with
            # scene-cut keyframes kept, halves the file and costs no picture.
            "-x264-params", KEYFRAMES, tmp])
    res = _run(cmd)
    if res.returncode != 0 or not os.path.exists(tmp):
        # A worker hit this three times with completely empty stderr, on a
        # different scene each run, and the segment was there and valid when it
        # resumed past it. So retry once from a clean temp file rather than
        # spending a worker's budget on a mystery, and if it fails again say what
        # the process actually returned instead of an empty tail.
        if os.path.exists(tmp):
            os.remove(tmp)
        res = _run(cmd)
    if res.returncode != 0 or not os.path.exists(tmp):
        detail = res.stderr.strip()[-1200:] or "(ffmpeg printed nothing)"
        raise SystemExit(f"encode failed for {sid}: ffmpeg exited {res.returncode}, "
                         f"temp file {'present' if os.path.exists(tmp) else 'missing'}\n{detail}")
    os.replace(tmp, out)
    with open(out + ".key", "w", encoding="utf-8") as fh:
        fh.write(key)
    if not _segment_is_sound(out, scene["duration"]):
        # Encoded once, renamed, and still short of its scene. Do not hand a short
        # segment to the mux where it will look finished and shift every later
        # scene; rebuild it once from a clean temp file, then refuse.
        os.remove(out)
        if os.path.exists(out + ".key"):
            os.remove(out + ".key")
        res = _run(cmd)
        if res.returncode == 0 and os.path.exists(tmp):
            os.replace(tmp, out)
            with open(out + ".key", "w", encoding="utf-8") as fh:
                fh.write(key)
        if not _segment_is_sound(out, scene["duration"]):
            measured = _segment_seconds(out) if os.path.exists(out) else None
            raise SystemExit(
                f"segment {sid} measures {measured}s against a scene of "
                f"{float(scene['duration']):.3f}s after two encodes; a short "
                f"segment splices cleanly and shows up only as a film that runs "
                f"short of its audio")
    return out


def measure_loudness(audio, true_peak=-2.0):
    res = _run(["ffmpeg", "-v", "info", "-i", audio, "-af",
                f"loudnorm=I=-16:TP={true_peak}:LRA=11:print_format=json", "-f", "null", "-"])
    match = res.stderr[res.stderr.rfind("{"):res.stderr.rfind("}") + 1]
    try:
        return json.loads(match)
    except json.JSONDecodeError:
        return {}


LIMITER_MARGIN_DB = 2.0
DELIVERED_PEAK_PASSES = 3
LOUDNESS_TARGET = -16.0
# The sample rate the mux delivers at, named once: the encode command and the stamp that
# records what the mux did both read it from here, so they cannot drift apart.
SAMPLE_RATE = 48000
# Room left under the standard when the level is raised back up: the raise is
# predicted, the overshoot it causes is not, so the prediction keeps a margin.
# 0.25 was too tight to be a margin: on hello-algo the raise consumed it exactly
# and delivered -2.00 dBTP, flush on the standard, passing by luck rather than by
# margin. 0.40 costs 0.15 dB of level on the lessons that raise.
RAISE_RESERVE_DB = 0.40
RAISE_MIN_DB = 0.05


def delivered_stats(path):
    """True peak and integrated loudness of the file as delivered, measured the
    way the audio gate measures them, so the mux and the gate cannot disagree."""
    stats = measure_loudness(path)
    try:
        return float(stats["input_tp"]), float(stats["input_i"])
    except (KeyError, TypeError, ValueError):
        return None, None


def delivered_true_peak(path):
    """The true peak of the file as delivered."""
    return delivered_stats(path)[0]


def audio_stream_sha256(path):
    """The hash of the audio stream as a viewer receives it.

    Taken from the delivered file, not from the narration mix: a re-mux that changes an
    encoder setting leaves the same narration and different bytes, and only the bytes a
    viewer gets can say so. Extraction is `-c copy`, so this is the stream itself and not
    a decode of it - two encodes of the same audio decode alike but hash apart, which is
    the whole point.
    """
    res = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-map", "0:a",
                          "-c", "copy", "-f", "adts", "-"], capture_output=True)
    if res.returncode != 0 or not res.stdout:
        raise SystemExit("cannot read the audio stream of %s:\n%s"
                         % (path, res.stderr.decode("utf-8", "replace")[-500:]))
    return hashlib.sha256(res.stdout).hexdigest()


def video_stream_sha256(path):
    """The hash of the picture stream as a viewer receives it.

    The card is the input and the picture is the output: the mux encodes the segments
    from the card PNGs at the build's own crf, so changing crf, preset, frame rate or the
    keyframe interval changes every picture rebuilt afterwards while the card PNG - and
    therefore the card hash - stays exactly the same. Extracted with -c copy, so this is
    the encoded stream and not a decode of it.
    """
    res = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-map", "0:v",
                          "-c", "copy", "-f", "h264", "-"], capture_output=True)
    if res.returncode != 0 or not res.stdout:
        raise SystemExit("cannot read the picture stream of %s:\n%s"
                         % (path, res.stderr.decode("utf-8", "replace")[-500:]))
    return hashlib.sha256(res.stdout).hexdigest()


def mux_video_settings(crf=18, fps=FPS):
    """What the mux did to the picture, as one short string with no spaces.

    Built from the same constants the encode command uses, so a change to the codec, the
    preset, the crf, the pixel format, the frame rate or the keyframe interval changes
    what every film built after it records.
    """
    return "h264%s/crf%g/yuv420p/%dfps/%s" % (PRESET, crf, fps, KEYFRAMES)


def mux_audio_settings(audio_kbps=96, true_peak=-2.0):
    """What the mux did to the audio, as one short string with no spaces.

    Built from the same constants the encode command uses, so changing the bitrate, the
    rate, the loudness target or the limiter margin changes what every film built after
    it records. The hash in the stamp says the audio moved; this says why.
    """
    return "aac%dk/%dk/I%g/TP%g/LRA11/lim%g" % (
        audio_kbps, SAMPLE_RATE // 1000, LOUDNESS_TARGET, true_peak, LIMITER_MARGIN_DB)


def stamp_delivered(path, comment, settings=None, audio_kbps=96, true_peak=-2.0,
                    crf=18):
    """Complete a finished film's stamp with the hash of the audio it actually carries.

    The hash can only be taken once the mux has finished, and the mux writes the stamp as
    it encodes. So a film is stamped twice: once with the card's identity at encode time,
    once here with the audio's. The second pass copies both streams rather than encoding
    them, and the copy is verified - if the audio bytes changed across the remux, the
    hash would describe a file that no longer exists, so this raises instead of writing
    it. Returns the full stamp value.
    """
    audio = audio_stream_sha256(path)
    video = video_stream_sha256(path)
    full = "%s audio=%s enc=%s video=%s venc=%s" % (
        comment, audio, settings or mux_audio_settings(audio_kbps, true_peak),
        video, mux_video_settings(crf))
    tmp = path + ".stamp.mp4"
    cmd = ["ffmpeg", "-y", "-v", "error", "-i", path, "-map", "0", "-c", "copy",
           "-metadata", "comment=%s" % full, "-movflags", "+faststart", tmp]
    res = subprocess.run(cmd, capture_output=True)
    if res.returncode != 0 or not os.path.exists(tmp):
        raise SystemExit("stamping %s failed:\n%s"
                         % (path, res.stderr.decode("utf-8", "replace")[-800:]))
    if audio_stream_sha256(tmp) != audio:
        os.remove(tmp)
        raise SystemExit("stamping %s changed its audio stream, so the hash it would "
                         "carry is not the hash of the file - refusing to write it" % path)
    if video_stream_sha256(tmp) != video:
        os.remove(tmp)
        raise SystemExit("stamping %s changed its picture stream, so the hash it would "
                         "carry is not the hash of the file - refusing to write it" % path)
    os.replace(tmp, path)
    return full


def concat_and_mux(segments, audio, out_mp4, workdir, total, audio_kbps=96,
                   true_peak=-2.0, metadata=None):
    listing = os.path.join(workdir, "segments.txt")
    with open(listing, "w", encoding="utf-8") as fh:
        for seg in segments:
            fh.write(f"file '{seg}'\n")
    measured = measure_loudness(audio, true_peak) if audio else {}
    if audio and str(measured.get("input_i", "")).strip().lstrip("-").startswith("inf"):
        raise SystemExit(
            "the narration track measures -inf LUFS: at least one clip is silent, "
            "so the mix has nothing to normalise. Name it with: "
            "python3 scripts/video/narrate.py --spec <spec> --out <audio-dir> --check")
    if audio:
        # loudnorm in linear mode does not enforce true peak; a clip whose peak
        # shape overshoots lands above the ceiling. The limiter after it is what
        # makes the target the number that is actually delivered.
        ln = f"loudnorm=I=-16:TP={true_peak}:LRA=11"
        if measured.get("input_i"):
            ln += (f":measured_I={measured['input_i']}:measured_TP={measured['input_tp']}"
                   f":measured_LRA={measured['input_lra']}:measured_thresh={measured['input_thresh']}"
                   f":offset={measured['target_offset']}")
        # The limiter has to leave the AAC encoder room: the encoder overshoots
        # whatever ceiling it is handed, so limiting to the true-peak target
        # itself delivers a file above it. How far it overshoots is not a
        # property of the pipeline: measured on four narrations it was 0.6, 1.6
        # and 2.1 dB, and the bitrate makes no difference. So the margin is a
        # starting point, not a guarantee, and what actually closes the gap is
        # the loop below: encode, measure the delivered file, and if it is over
        # the standard, take the measured excess plus 0.2 dB out of the gain and
        # encode the audio again. The picture is copied, never re-encoded, so a
        # pass costs seconds.
        limit = round(10 ** ((true_peak - LIMITER_MARGIN_DB) / 20), 4)

        def encode(filters, path):
            cmd = ["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0",
                   "-i", listing, "-i", audio, "-map", "0:v", "-map", "1:a",
                   "-c:v", "copy", "-af", filters, "-c:a", "aac",
                   "-b:a", f"{audio_kbps}k", "-ar", str(SAMPLE_RATE),
                   "-t", f"{total:.3f}", "-movflags", "+faststart"]
            for key, value in (metadata or {}).items():
                cmd += ["-metadata", f"{key}={value}"]
            cmd.append(path)
            res = _run(cmd)
            if res.returncode != 0 or not os.path.exists(path):
                raise SystemExit(f"mux failed:\n{res.stderr[-1200:]}")
            return path

        def chain(atten_db=0.0, raise_db=0.0):
            # Order matters. Attenuation goes before the limiter, where it is part
            # of the peak control. The raise goes after it: a raise in front of the
            # limiter is shaved straight back (measured: +1.05 dB there bought 0.59
            # dB of level and moved the peak by 0.02 dB), while after the limiter it
            # buys all of it. The limiter sits 2 dB under the standard, so the raise
            # has that much room before anything approaches full scale.
            pre = f",volume=-{atten_db:.2f}dB" if atten_db > 0.005 else ""
            post = f",volume={raise_db:+.2f}dB" if abs(raise_db) > 0.005 else ""
            return ln + pre + f",alimiter=limit={limit}:level=disabled" + post

        # A killed mux must not leave a complete-looking mp4 at the final path.
        # The raise below encodes a second file and renames it over the first; when
        # that second encode is interrupted, the pre-raise file stays behind
        # measuring about 0.2 dB quiet, which is inside the audio gate's band and
        # passes every other gate. It happened twice on mooc/part-8: the delivered
        # file read -16.17 LUFS where the raise had been aiming at -16.00, and the
        # build before it had looked finished. So the picture is encoded to a
        # temporary name and only renamed into place by the pass we mean to deliver.
        final = out_mp4 + ".part.mp4"
        atten, peak, level = 0.0, None, None
        for attempt in range(1, DELIVERED_PEAK_PASSES + 1):
            encode(chain(atten), final)
            peak, level = delivered_stats(final)
            if peak is None or peak <= true_peak:
                if atten > 0:
                    print(f"audio pass {attempt}: delivered {peak} dBTP after "
                          f"{atten:.2f} dB of gain reduction", flush=True)
                break
            excess = peak - true_peak
            print(f"audio pass {attempt}: delivered {peak} dBTP, {excess:.2f} dB over "
                  f"the {true_peak} standard, re-encoding", flush=True)
            atten += excess + 0.2
        else:
            print(f"audio pass {DELIVERED_PEAK_PASSES}: still over the standard, leaving "
                  f"{peak} dBTP for the audio gate to report", flush=True)
            os.replace(final, out_mp4)
            return out_mp4

        # The limiter costs integrated loudness: it shaves the peaks and the level
        # goes down with them (1.10 dB on a narration with a 19.4 dB crest). Handing
        # loudnorm a true peak below the standard does not fix that, it makes
        # loudnorm shave more: measured on the same mix at TP -2.0/-3.0/-4.0 the
        # delivered level was -17.10/-17.20/-17.51 LUFS. What does work is the gain
        # the file still has room for, so take it back up by the measured deficit,
        # as far as the standard allows, and keep the raise only if the delivered
        # file really is under the peak standard.
        if peak is not None and level is not None and level < LOUDNESS_TARGET:
            gain = min(LOUDNESS_TARGET - level, (true_peak - peak) - RAISE_RESERVE_DB)
            if gain >= RAISE_MIN_DB:
                raised = out_mp4 + ".raise.mp4"
                encode(chain(atten, gain), raised)
                peak2, level2 = delivered_stats(raised)
                if peak2 is not None and peak2 <= true_peak:
                    os.replace(raised, final)
                    print(f"audio level: {level:.2f} LUFS at {peak} dBTP, raised "
                          f"{gain:.2f} dB to {level2:.2f} LUFS at {peak2} dBTP",
                          flush=True)
                else:
                    if os.path.exists(raised):
                        os.remove(raised)
                    print(f"audio level: {level:.2f} LUFS at {peak} dBTP, raising "
                          f"{gain:.2f} dB would deliver {peak2} dBTP, left as it is",
                          flush=True)
        os.replace(final, out_mp4)
        return out_mp4
    cmd = ["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", listing,
           "-map", "0:v", "-c", "copy", "-t", f"{total:.3f}",
           "-movflags", "+faststart", out_mp4]
    res = _run(cmd)
    if res.returncode != 0 or not os.path.exists(out_mp4):
        raise SystemExit(f"mux failed:\n{res.stderr[-1200:]}")
    return out_mp4


POSTER_SETTLE = 0.6     # a beat past the reveal, so the state is fully drawn
POSTER_FADE_CLEAR = 0.15  # how far outside the blend a poster must sit to be the card


def poster_sample_at(poster_cfg, reveal_at, duration=None):
    """Where in its scene to grab the poster -> (seconds, too_late).

    The poster is the frame a reader meets at thumbnail size, and the reveal only
    adds text: a lede and two stats that reduce to three grey lines under a title
    that still reads. Ruled on 17 Dec by looking at both at both sizes - the
    first state is the one that does not look damaged when it is small.

    So the moment is the frame before the reveal, which is also stable: measured
    on a real card, every frame from 1.5s to the reveal is pixel-identical, so
    the exact offset matters only for a reveal so early that the floor is what
    keeps the sample off the opening fade. An explicit at that lands after the
    reveal is reported instead of obeyed in silence.
    """
    cfg = poster_cfg or {}
    reveal = float(reveal_at or 0)
    at = cfg.get("at")
    if at is None or at == "auto":
        want = round(max(0.5, reveal - POSTER_SETTLE), 3) if reveal > 0 else 1.5
    else:
        want = round(float(at), 3)
    moved = want
    if reveal > 0:
        want = clear_of_fade(want, reveal, duration)
    if duration:
        # The frame has to exist: a scene shorter than the moment would sample
        # the next card instead of this one.
        want = round(min(want, max(float(duration) - 0.2, 0.1)), 3)
    # A sample moved past the blend on purpose is not the late sample this reports:
    # the card fades in too early to sample ahead of it, and the finished state is
    # the legible one there. "Before the reveal" was a proxy for a stable frame, and
    # the blend is what it was standing in for.
    moved_after = want != moved and want > reveal
    return want, bool(reveal > 0 and want >= reveal and not moved_after)


def fade_window(reveal_at):
    """(from, to) of the A-to-B blend, in the scene's own seconds.

    encode_segment centres the crossfade on the reveal: A is held to reveal +
    CROSSFADE/2 and B is held from reveal - CROSSFADE/2, so the blend occupies
    half a crossfade either side of the reveal and nowhere else.
    """
    reveal = float(reveal_at or 0)
    half = CROSSFADE / 2
    return round(reveal - half, 3), round(reveal + half, 3)


def in_fade(at, reveal_at):
    """Is this moment inside the blend, where a frame shows half-drawn items?"""
    from_s, to_s = fade_window(reveal_at)
    return from_s <= float(at) <= to_s


def clear_of_fade(want, reveal_at, duration=None):
    """The nearest sample time outside the blend, preferring the one before it.

    Before the blend is the card's first state, the one measured to read at
    thumbnail size. After it is the finished card, acceptable where the card
    fades in too early to sample ahead of it. Inside is the only moment that is
    never acceptable: the items are half-drawn and the frame is a blend of two
    states rather than a card.
    """
    if not in_fade(want, reveal_at):
        return round(float(want), 3)
    from_s, to_s = fade_window(reveal_at)
    before = round(from_s - POSTER_FADE_CLEAR, 3)
    if before >= 0.5:
        return before
    after = round(to_s + POSTER_FADE_CLEAR, 3)
    if duration and after <= float(duration) - 0.2:
        return after
    return max(before, 0.1)


def poster(video, at, out_jpg):
    res = _run(["ffmpeg", "-y", "-v", "error", "-ss", f"{at:.3f}", "-i", video,
                "-frames:v", "1", "-q:v", "2", out_jpg])
    if res.returncode != 0:
        raise SystemExit(f"poster failed:\n{res.stderr[-600:]}")
    return out_jpg


def build(scenes, audio, out_mp4, workdir, poster_scene=None, poster_at=1.5,
          crf=18, audio_kbps=96, true_peak=-2.0, metadata=None):
    """scenes: [{id, a_png, b_png, duration, reveal_at}] in play order."""
    os.makedirs(workdir, exist_ok=True)
    total = round(sum(float(s["duration"]) for s in scenes), 3)
    offset, segments = 0.0, []
    cum_frames = 0
    cum_time = 0.0
    for scene in scenes:
        cum_time = round(cum_time + float(scene["duration"]), 3)
        want = round(cum_time * FPS) - cum_frames
        cum_frames += want
        segments.append(encode_segment(scene, workdir, total, offset, frames=want,
                                       crf=crf))
        offset = cum_time
    concat_and_mux(segments, audio, out_mp4, workdir, total, audio_kbps=audio_kbps,
                   true_peak=true_peak, metadata=metadata)

    poster_path = None
    if poster_scene is not None:
        start = sum(float(s["duration"]) for s in scenes[:poster_scene])
        poster_path = poster(out_mp4, start + poster_at, os.path.join(workdir, "poster.jpg"))
    return {"video": out_mp4, "duration": total, "poster": poster_path, "segments": segments}
