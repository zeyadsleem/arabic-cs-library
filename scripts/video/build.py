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
import signal
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import assemble          # noqa: E402
import captions as caps  # noqa: E402
import provenance        # noqa: E402
import qc                # noqa: E402
import render            # noqa: E402
import bidi_baseline  # noqa: E402
import scenes as scene_lib  # noqa: E402
import theme             # noqa: E402
import voice             # noqa: E402
import spec_write        # noqa: E402

LEAD = 0.45
TAIL = 1.10
# A closing card carries the credit, the licence line and the rights line, and a
# viewer needs time to read them with nothing competing. It therefore holds longer
# than a narrated card does. The number lives here and nowhere else: a gate that
# wants to talk about it asks this module rather than carrying its own copy.
CLOSING_TAIL = 3.00


def become_group_leader():
    """Put this process in its own process group, so its children can be killed with it.

    A driver that kills a build with `timeout` kills build.py and nothing else: the ffmpeg it
    started keeps running at about a core, and the next slice races it. One builder found 54
    orphans on a film that had spent ten slices building two segments - the film was never slow,
    the slices were competing with the encoders of their own dead predecessors.

    A killed wrapper leaving its worker alive is the same shape as a mux that exits clean without
    producing a film: the thing you killed is not the thing that was running.
    """
    try:
        os.setpgrp()
    except OSError:
        pass


def install_child_reaper():
    """On SIGTERM or SIGINT, take the whole process group down instead of only this process."""
    def handler(signum, _frame):
        try:
            os.killpg(os.getpgrp(), signal.SIGKILL)
        except OSError:
            pass
        os._exit(128 + signum)
    for sig in (signal.SIGTERM, signal.SIGINT):
        try:
            signal.signal(sig, handler)
        except (ValueError, OSError):
            pass


def tail_for(scene):
    """The silence the build appends after a scene when it is the last one."""
    return CLOSING_TAIL if (scene.get("template") or "") == "closing" else TAIL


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


def drop_scene_work(work, sid):
    """A changed card makes its segment stale, so delete the segment.

    Segments cache by scene id, so a re-rendered card would otherwise be spliced
    from a segment encoded from the old picture: the video would show the old
    card while the render gate compared it against the new PNG.
    """
    for name in (f"seg-{sid}.mp4", f"seg-{sid}.mp4.part.mp4", f"seg-{sid}.mp4.key",
                 f"graph-{sid}.txt"):
        path = os.path.join(work, name)
        if os.path.exists(path):
            os.remove(path)


CONTENT_ROOTS = ("content/", "content-src/")


def page_stem(spec):
    """The delivered name stem of the page this lesson belongs to, or "".

    The release asset is the page path under the content root with "/" turned
    into "--", so the book segment belongs in the stem: the basename alone gave
    missing-semester/shipping-code a stem of "shipping-code--index" while the map
    and the release hold "missing-semester--shipping-code--index", and a worker
    renamed by hand every time. Measured over the specs that carry a page and are
    wired, this rule reproduces 64 delivered names and the basename reproduces 3.
    Four delivered names are hand-named the other way, without the book prefix
    (mckinsey-ar's agents-robots-us, select-star-sql's longtail and questions, and
    hello-algo's chapter_hello_algo); those need --stem with the name the release
    holds. A pending row carries that name, so a worker building from a row should
    pass it rather than trust the derived stem.
    """
    page = ((spec.get("provenance") or {}).get("page") or "").strip()
    if not page.endswith(".md"):
        return ""
    rel = page[:-3]
    for root in CONTENT_ROOTS:
        if rel.startswith(root):
            rel = rel[len(root):]
            break
    return rel.replace("/", "--")


def stem_note(spec, stem):
    """A warning when the delivered name will not match the file we write.

    The output stem comes from the spec id, because that is stable and three mooc
    chapters are already wired against ids whose hyphens differ from the page's
    underscores. The map, the page and the release asset follow the page
    filename, so when the two disagree beyond the usual --index suffix the
    builder is told to pass --stem rather than renaming by hand afterwards.
    """
    page = page_stem(spec)
    if not page or page == stem:
        return None
    return (f"stem: this build writes {stem}*.mp4, and the delivered name is {page}: "
            f"the map's src and the release asset follow the page path. Pass "
            f"--stem {page} if the delivered name should match them; if the row's asset "
            f"was hand-made without the book prefix, pass that name instead.")


def mux_fingerprint(built, poster_scene, poster_at):
    """What the mux encoded: every card's own bytes, and where the poster came from.

    Read from the PNGs rather than from the spec, because the cards are what the
    segments are made of: a theme change or a re-render moves this even when the
    spec text and every duration are identical.
    """
    h = hashlib.sha256()
    for scene in built:
        h.update(str(scene.get("id")).encode("utf-8"))
        for key in ("a_png", "b_png"):
            path = scene.get(key)
            if path and os.path.exists(path):
                with open(path, "rb") as fh:
                    h.update(hashlib.sha256(fh.read()).digest())
        # The durations belong here as much as the pictures: a re-voiced clip
        # changes how long its scene holds, and a resumed mux that only compared
        # cards printed the new total and reused the old file. On
        # backend-first-principles/rest-design that read "121.00s muxed" over a
        # file still 118.47s long, and qc.json recorded a duration the delivered
        # mp4 did not have. Nothing but ffprobe would have caught it.
        h.update(f"dur={float(scene.get('duration') or 0):.3f}".encode("utf-8"))
    h.update(f"poster={poster_scene}@{poster_at}".encode("utf-8"))
    return h.hexdigest()


def render_key():
    """A fingerprint of what the cards are drawn with, not just what they say.

    A theme merge re-renders every card, so a video built minutes earlier is stale
    while its bytes are unchanged and its gates still pass: they compare the file
    against the spec's text, and nothing told them the picture moved. Hashing the
    stylesheet and the fonts' own CSS puts that in the same key as the bytes.
    """
    h = hashlib.sha256()
    h.update(theme.CSS.encode("utf-8"))
    fonts = os.environ.get("VIDEO_FONTS_CSS") or os.path.join(
        os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))),
        "video", "fonts.css")
    try:
        with open(fonts, "rb") as fh:
            h.update(fh.read())
    except OSError:
        h.update(b"no-fonts-css")
    return h.hexdigest()


# The files whose contents decide a verdict. A cached verdict is a claim about the
# gate as well as about the film, so the code that reaches the verdict is part of
# the key: build.py composes the gates and passes them the numbers, qc.py holds
# them, and theme.py declares the stage and the card zone they judge against.
GATE_MODULES = ("qc.py", "theme.py", "build.py")


def gate_code_key(here=None):
    """A fingerprint of the code that reaches the gate verdicts.

    A cache keyed on the film, the poster and the captions says nothing about the
    gate that judged them, so after a gate change the build finds a verdict about
    those exact inputs and reuses it. That is how a fixed silence cap went on
    failing the film it had just been fixed for, and it would have made every gate
    fix tonight inert on the next build.
    """
    here = here or os.path.dirname(os.path.abspath(__file__))
    h = hashlib.sha256()
    for name in GATE_MODULES:
        h.update(name.encode("utf-8"))
        try:
            with open(os.path.join(here, name), "rb") as fh:
                h.update(hashlib.sha256(fh.read()).digest())
        except OSError:
            h.update(b"missing")
    return h.hexdigest()


def gate_inputs(video_path, poster_path, vtt_path, spec_id):
    """What a cached gate verdict is a verdict about.

    A gate result is only good for the files it looked at. Keying the cache on
    nothing let a stale PASS survive a rebuild and hide a regression, which is the
    dangerous direction; the harmless one is a stale FAIL reprinted against a good
    file. Both go away when the inputs are part of the key.
    """
    h = hashlib.sha256()
    h.update(str(spec_id).encode("utf-8"))
    h.update(render_key().encode("utf-8"))
    h.update(gate_code_key().encode("utf-8"))
    for path in (video_path, poster_path, vtt_path):
        h.update(b"\0")
        try:
            with open(path, "rb") as fh:
                h.update(fh.read())
        except OSError:
            h.update(b"missing")
    return h.hexdigest()


def cached_gates_are_current(previous, inputs):
    """True only when the cached verdicts were reached on these exact inputs."""
    return bool(previous.get("gates")) and previous.get("gate_inputs") == inputs


def refresh_durations(built, durations):
    """Put this run's clip durations on the reused cards.

    The cards are cached; their timing is not. Duration comes from the narration
    clip, and a spec's per-scene duration is only a staging estimate, so a cached
    card must never keep the estimate it was first written with.
    """
    for i, entry in enumerate(built):
        if i < len(durations):
            entry["duration"] = durations[i]
    return built


def write_poster_at(spec, spec_path, scene_index, at):
    """Record the poster moment the build derived, so the spec and the cut agree.

    A spec that carries a poster.at from an earlier timing is a defect the build used
    to report and leave in place, which meant fixing it by hand on four films in one
    day. The mux knows the reveal it actually encoded; that is the value written here.
    """
    if not spec_path or not os.path.exists(spec_path):
        return False
    with open(spec_path, encoding="utf-8") as fh:
        original = fh.read()
    # The file is re-read and only poster is patched. The in-memory spec has been
    # through apply_licence_line, which wraps Latin URLs in bidi isolates for the
    # card; writing that object back persists a render-time decoration into the
    # source and rewrites the attribution line on every rebuilt film.
    fresh = json.loads(original)
    cfg = fresh.get("poster") or {}
    if isinstance(cfg, dict) and cfg.get("scene") == scene_index and cfg.get("at") == at:
        spec["poster"] = {"scene": scene_index, "at": at}
        return False
    fresh["poster"] = {"scene": scene_index, "at": at}
    spec["poster"] = {"scene": scene_index, "at": at}
    indent = 2 if original.lstrip().startswith("{\n  \"") else 1
    with open(spec_path, "w", encoding="utf-8") as fh:
        json.dump(fresh, fh, ensure_ascii=False, indent=indent)
        fh.write("\n")
    return True


def reload_spec(spec_path, fallback):
    """The spec as it is on disk now, or the object we already have.

    A write-back changes the file this process is building from, and the guards
    below compare a delivered film against the spec. Comparing against the copy
    loaded before the write compares the film to a number that no longer exists.
    """
    try:
        with open(spec_path, encoding="utf-8") as fh:
            return json.load(fh)
    except (OSError, ValueError):
        return fallback


# Exactly what a duration write-back legitimately moves, and nothing wider. A field
# outside this list moving during a retime is a bug, and the guard should say so
# rather than write it. `poster.at` is here because a retime may re-anchor the poster
# to a scene whose frame moved.
DURATION_WRITE_FIELDS = (
    "scenes.*.duration",
    "scenes.*.duration_planned",
    "durations_from",
    "poster.at",
)


def write_durations(spec, spec_path, durations, tolerance=2.0, retime=False):
    """Write each scene's measured duration back into the spec.

    The durations are measured from the narration clips at layout time and then
    thrown away except for the total in qc.json, so every caption track and every
    row has to be re-derived afterwards from the file. That is the gap behind the
    94 rows in the four books whose spec still carries an authored round number
    the delivered clip never had, and behind a vtt having to be reconstructed from
    a finished mp4.

    The file is re-read here rather than written from the in-memory spec, so a
    concurrent edit is not clobbered, and only a duration that actually differs is
    touched. Indent and trailing newline are preserved because the tree is read by
    people as well as by this program.

    A write-back is a guess about which clip is the right one, and a wrong guess is
    silent: a build handed the wrong audio rewrites the source of truth and the
    whole chain stays green with numbers no clip ever had. So a scene whose measured
    clip differs from the declared duration by more than `tolerance` refuses the run
    and names itself, and only --retime says the difference is the point. A re-voice
    moves a duration by a second or two and is the case this exists to allow; 13s
    becoming 2.45s is not a re-voice, it is the wrong file.

    The tolerance is 2.0s, not 0.5s, and the reason is that 0.5s refused the case the
    paragraph above says it exists to allow: a re-voice of 22.00s to 21.437s moved
    more than half a second and was stopped before it could be written, so the only
    way through a genuine re-voice was --retime, which is meant for "the difference is
    the point" rather than for "the voice was re-recorded". Two seconds still catches
    the wrong file by a wide margin - the case this guard was built for moves ten.
    """
    path = spec_path
    if not path or not os.path.exists(path):
        return 0
    raw = open(path, encoding="utf-8").read()
    fresh = json.loads(raw)
    scenes = fresh.get("scenes") or []
    if len(scenes) != len(durations):
        return 0
    changed = 0
    moved = []
    for scene, dur in zip(scenes, durations):
        try:
            have = float(scene.get("duration"))
        except (TypeError, ValueError):
            have = None
        if have is not None and abs(have - float(dur)) <= 0.001:
            continue
        if have is not None and abs(have - float(dur)) > tolerance:
            moved.append((scene.get("id") or "?", have, float(dur)))
            # The plan the measurement overwrites, kept on the scene that lost it. A spec
            # that says only "measured" tells the guard to be quiet; a spec that says
            # "measured, and this scene moved 3.44s from the plan" tells a reader which
            # films were retimed past a tolerance a person should look at. Only the scenes
            # that moved carry it, so a normal write-back adds nothing.
            if retime and have is not None:
                scene["duration_planned"] = round(have, 3)
        scene["duration"] = round(float(dur), 3)
        changed += 1
    if retime and changed:
        # Set here and nowhere else, because this is the only path that writes a duration
        # the plan did not have. A spec written without the flag stays unmarked, and that
        # combination - a duration that moved with no marker - is the alarm.
        fresh["durations_from"] = "measured"
    if moved and not retime:
        lines = "\n".join(
            f"  {sid}: spec declares {have:.2f}s, the clip measures {dur:.2f}s"
            for sid, have, dur in moved)
        raise SystemExit(
            f"refusing to write {len(moved)} scene duration(s) that move by more than "
            f"{tolerance:.1f}s:\n{lines}\n"
            f"  two things can produce this, and they are different jobs. Either the clip is "
            f"not the one this scene was written for - check the audio directory - or the "
            f"declared duration was never measured, an estimate in the spec rather than a "
            f"reading of the audio. When the clips are the right ones, the spec's numbers are "
            f"the suspect and --retime is the path: it writes what the clips measure instead "
            f"of refusing.")
    if moved and retime:
        print("  retime: %d scene(s) moved more than %.1fs from the plan: %s"
              % (len(moved), tolerance,
                 ", ".join("%s %.2f->%.2f" % (sid, have, dur) for sid, have, dur in moved)),
              flush=True)
    if not changed:
        return 0
    # The write goes through the same guard every other spec write uses. Without this,
    # the one path that systematically rewrites scenes[N].duration across whole books
    # was the one path outside the guard, so a change to anything else could ride along
    # in a retime commit and nothing would say so. write_spec re-reads the file, keeps
    # its indent and trailing newline, refuses a field outside DURATION_WRITE_FIELDS,
    # and writes beside the file so a reader never sees half a spec.
    spec_write.write_spec(path, fresh, allowed_fields=DURATION_WRITE_FIELDS)
    return changed


def write_title_px(spec_path, fitted):
    """Write each card's fitted headline size back into the spec.

    A headline that leaves its box is fixed by stepping the type down until it fits
    (see the fit loop in the cards stage). That size is a measurement of the drawn
    text, made in the browser that drew it, and if it is not kept the next card stage
    sees a card that no longer matches the spec, throws the cards away and measures
    the same thing again. Keeping it is what makes the fit stable rather than a
    re-render on every run.

    This is deliberately not the same kind of write-back as a poster position taken
    from the film's own poster. The render gate measures the drawn text on the
    rendered card afterwards, so this number cannot make its own check pass: it is
    an input that was measured, and the result is re-measured independently.

    The file is re-read here rather than written from the in-memory spec, and indent
    and trailing newline are preserved, for the same reasons write_durations does it.
    """
    if not spec_path or not os.path.exists(spec_path) or not fitted:
        return 0
    raw = open(spec_path, encoding="utf-8").read()
    fresh = json.loads(raw)
    changed = 0
    for scene in fresh.get("scenes") or []:
        px = fitted.get(scene.get("id"))
        if px is None:
            continue
        if int(scene.get("title_px") or 0) == int(px):
            continue
        scene["title_px"] = int(px)
        changed += 1
        print(f"spec: {scene.get('id')} title_px written back as {int(px)}px, the size its "
              f"headline was measured to fit at", flush=True)
    if not changed:
        return 0
    indent = 1
    for line in raw.splitlines()[1:]:
        stripped = len(line) - len(line.lstrip(" "))
        if stripped:
            indent = stripped
            break
    tmp = spec_path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as fh:
        json.dump(fresh, fh, ensure_ascii=False, indent=indent)
        if raw.endswith("\n"):
            fh.write("\n")
    os.replace(tmp, spec_path)
    return changed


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
    if audio_dir and not complete:
        # The timeline is built from the real clip lengths. Falling back to the
        # spec's planned duration for the scenes that are missing lays out the
        # picture on a guess, and the estimates have run 8% high twice: 153.0s
        # against 166s on mit-6100l lecture-07. Refuse instead.
        missing = [s["id"] for s in scene_list if s["id"] not in clips]
        raise SystemExit(
            f"{len(missing)} of {len(scene_list)} narration clips are missing from {audio_dir}: "
            f"{', '.join(missing[:6])}{', ...' if len(missing) > 6 else ''}\n"
            "Every scene's duration comes from its clip, so a missing clip cannot be laid out "
            "on the spec's planned duration: the estimate is only for staging work, and it has "
            "been 8% high twice. Make the clip and run again, or run with no --audio-dir for "
            "cards only.")
    durations = []
    clip_durations = {}
    for i, scene in enumerate(scene_list):
        if complete:
            dur = ffprobe_duration(clips[scene["id"]])
            clip_durations[scene["id"]] = dur
            if i == 0:
                dur += LEAD
            if i == len(scene_list) - 1:
                dur += tail_for(scene)
        else:
            dur = float(scene.get("duration") or 0)
        durations.append(round(dur, 3))
    return durations, clips, bool(complete), clip_durations


def normalise_clip(src, out, sr=48000):
    """One rate and one crest for every clip.

    One rate because the TTS emits 24 kHz and concatenating that after a 48 kHz
    file makes ffmpeg read it at the wrong rate, and the track comes out at half
    length.

    One crest because the TTS can hand back audio clipped at digital full scale.
    On discrete-math six of nine clips hit 32767, the concatenated narration
    measured +0.08 dBTP with an 18.7 dB crest, the first mux delivered +1.41
    dBTP, and the loop had to take 3.61 dB out: the lesson landed at -20 LUFS
    with no headroom left to raise. Pre-normalising each clip to -16 LUFS with
    6 dB of peak headroom keeps the crest near 13 dB and costs nothing audible,
    so the whole track reaches the mux with room to work.
    """
    if os.path.abspath(src) == os.path.abspath(out):
        # ffmpeg refuses a source that is also its destination, and a build that
        # swallowed that refusal would go on to reuse whatever processed clip was
        # already on disk: the gates then pass on audio nobody recorded. Stage the
        # raw clip somewhere else instead.
        raise SystemExit(
            f"normalise_clip: {src} is both the source and the destination. The "
            f"raw clip has to live outside the processed clip directory, because "
            f"ffmpeg cannot read and write the same file and the previous "
            f"processed clip would be reused silently.")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", src, "-ac", "1",
                    "-ar", str(sr), "-af", "loudnorm=I=-16:TP=-6:LRA=11",
                    "-c:a", "pcm_s16le", out], check=True)
    return out


def require_reveal_audio(scene, has_audio):
    """A card whose reveal is timed from the voice cannot be built without it.

    reveal_at "auto" is resolved from the pause in the scene's narration clip. Run
    the cards stage without --audio-dir and the reveal silently becomes 0: no B
    state is rendered, nothing animates, and every gate still passes, because a
    card that never reveals is a card with nothing wrong in it. It reached a
    delivered video that way, so the build refuses instead.
    """
    reveal = scene.get("reveal_at", 0)
    if reveal == "auto" and not has_audio:
        raise SystemExit(
            f"{scene.get('id', '?')}: reveal_at is 'auto', which is timed from the "
            f"narration clip, and no --audio-dir was given. Built without its clip "
            f"the card comes out with reveal_at 0, so nothing reveals and every gate "
            f"still passes. Run the cards stage with --audio-dir.")


def narration_track(clips, scene_list, durations, workdir):
    clip_dir = os.path.join(workdir, "clips")
    raw_dir = os.path.join(workdir, "raw-clips")
    os.makedirs(clip_dir, exist_ok=True)
    os.makedirs(raw_dir, exist_ok=True)
    parts = []
    lead = silence(LEAD, os.path.join(workdir, "lead.wav"))
    tail = silence(tail_for(scene_list[-1]), os.path.join(workdir, "tail.wav"))
    parts.append(lead)
    for scene in scene_list:
        sid = scene["id"]
        # The raw clip is staged into the work directory first, so a replacement
        # copied over the previous raw file can never also be the destination. The
        # processed clip is then deleted before it is rebuilt: a normalise pass that
        # fails must not leave the previous clip for the mux to reuse, because the
        # audio gates would pass on audio nobody recorded.
        staged = os.path.join(raw_dir, f"{sid}.wav")
        if os.path.exists(staged):
            os.remove(staged)
        shutil.copyfile(clips[sid], staged)
        out = os.path.join(clip_dir, f"{sid}.wav")
        if os.path.exists(out):
            os.remove(out)
        parts.append(normalise_clip(staged, out))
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


# Characters per second of Arabic speech, as the tree's own clips measure it.
# A piper synthesis killed by a tool timeout leaves a wav that is valid, decodes
# cleanly, is well over 1000 bytes, and is truncated: six clips came back at 4 to
# 11 seconds for text that runs 20 to 26. Every other check passes such a file -
# it is not empty, not silent, its header is fine - so the ratio of the text to
# the seconds is the only measure that sees it. The band is deliberately wider
# than the measured spread (263 staged clips ran 6.4 to 10.8 characters per second,
# counting spaces as written, median 9.0) but not so wide that it misses the failure:
# a 20 second line truncated to 11 lands near 18 a second and a 25 ceiling passed it.
# The ceiling is 14, main's ruling on 20 Dec 2026, and it does not widen without a
# measurement that says why.
CPS_MIN, CPS_MAX = 5.0, 14.0


def clip_cps(path, text):
    """(characters, seconds, ratio) for one clip against the words it should speak."""
    seconds = ffprobe_duration(path)
    if not seconds or seconds <= 0:
        return None
    chars = len((text or "").strip())
    return chars, seconds, chars / seconds


def check_clips(spec, audio_dir):
    """A staged clip whose name does not match a scene id is silent, not an
    error: every scene plans as zero seconds and the section renders wrong with
    nothing complaining. Refuse to start instead, and name the mismatches."""
    if not audio_dir:
        return
    scenes = spec["scenes"]
    by_id = {s["id"]: s for s in scenes}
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
        scene = by_id.get(stem) or {}
        text = (scene.get("narration") or "").strip()
        if text:
            cps = clip_cps(os.path.join(audio_dir, name), text)
            if cps:
                chars, seconds, ratio = cps
                if not CPS_MIN <= ratio <= CPS_MAX:
                    problems.append(
                        f"{stem}: clip {name} is {chars} characters in {seconds:.1f}s "
                        f"= {ratio:.1f} characters a second, outside the "
                        f"{CPS_MIN:.0f}-{CPS_MAX:.0f} band for Arabic speech: a clip "
                        f"this far from its own text is a truncated synthesis or the "
                        f"wrong scene's clip, and it plays as a short scene")
    if unmatched:
        problems.append("clips that match no scene id: " + ", ".join(unmatched))
    if missing:
        problems.append("scenes with narration but no clip: " + ", ".join(missing))
    if problems:
        raise SystemExit("narration is not usable for this spec:\n  "
                         + "\n  ".join(problems))


GATE_NAMES = ("render", "media", "audio", "voice", "cuts", "poster", "captions", "complete")

# How close a hand-written poster.at may sit to its reveal before the build warns.
# The derivation itself samples at reveal - 0.6s, so a literal inside this margin
# has less room than the rule it is standing in for.
POSTER_MARGIN = 1.0


DELIVERED_TOLERANCE = 0.5


def declared_total(spec):
    """The total length the spec itself asks for, in seconds.

    Not the sum of the clips: those are what the narration measures, and the
    question this answers is what the spec says the lesson should run to.
    """
    return round(sum(float(scene.get("duration") or 0) for scene in spec.get("scenes", [])), 3)


def card_stamp(spec, spec_path):
    """What the film should carry so a reader can tell whether it still matches its spec.

    A card is drawn from a spec, and the two can drift apart afterwards: a spec edited
    after its film was cut leaves a film that passes every spec-side check and prints
    something the spec no longer says. Nothing in the chain could see that until this.

    So the mux writes the card's own identity into the container, and a reader compares it
    to the spec without decoding a frame. The stamp proves what the film says about
    itself - NOT what a viewer sees. A card rendered wrong by the renderer carries a stamp
    that agrees with the spec, because both came from the same fields. That is the frame's
    job, and it is why this is prevention rather than verification.
    """
    scenes = spec.get("scenes") or []
    closing = None
    for scene in scenes:
        if (scene.get("template") or "") == "closing":
            closing = scene
    card = json.dumps(closing or {}, ensure_ascii=False, sort_keys=True).encode("utf-8")
    spec_bytes = b""
    if spec_path and os.path.exists(spec_path):
        with open(spec_path, "rb") as fh:
            spec_bytes = fh.read()
    # One supported mp4 key, not custom keys: the mov muxer silently drops metadata
    # names it does not know, and a stamp that is dropped is a stamp that reads as
    # "no stamp" - the failure this whole file exists to stop. `comment` is carried by
    # every mp4 reader, and the value says what it is.
    value = "acsl1 card=%s spec=%s url=%s" % (
        hashlib.sha256(card).hexdigest(),
        hashlib.sha256(spec_bytes).hexdigest() if spec_bytes else "-",
        (closing or {}).get("url") or "-")
    return {"comment": value}


def guard_rebuild_over_delivered(video_path, spec, tolerance=DELIVERED_TOLERANCE):
    """A resume guard: it fires only when a delivered film already sits at the output path.

    This is NOT a delivery check and it has never run on a delivered film. `build.py`
    writes to `<out>/<stem>.mp4`, so on a fresh build the file is absent, the function
    returns None at the first line, and nothing is compared. It fires in exactly one
    situation: a build whose output directory already holds the film from an earlier
    run, which is the resume case, where replacing the file from a spec that disagrees
    with it would silently swap what serves.

    The name it carried before, `guard_delivered_duration`, said the opposite: that
    every delivered film is measured against its spec. It is not, and the difference
    matters because the spec's scene sum is not a record of delivered length anywhere
    in the library - measured 21 Dec over 720 map rows matched to a spec, 382 disagree
    by more than 2s and 560 by more than the 0.5s tolerance, from -135s to +196s. A
    guard with that name reads as coverage of a question nothing here answers; the
    answer to "does this film match its spec" is the metadata stamp, not this.

    A delivered file is what serves, so a resume that finds one has two honest moves:
    proceed with it when it already runs to the spec's declared total, or stop and name
    both numbers when it does not. What it must never do is quietly cut a replacement
    from the spec, because the spec is the half in doubt: main's mathematics specs said
    no closing scene while every served clip carried one, and a rebuild from that spec
    produced a cardless clip that passes every gate, a check comparing a file to its
    spec being blind to a scene neither of them has.

    Returns the measured duration when the file matches, or None when there is no
    delivered file to compare. Raises SystemExit on a mismatch.
    """
    if not os.path.exists(video_path):
        return None
    measured = ffprobe_duration(video_path)
    declared = declared_total(spec)
    if (spec.get("durations_from") or "").strip() == "measured":
        moved = [(s.get("id"), s.get("duration_planned"), s.get("duration"))
                 for s in spec.get("scenes") or [] if s.get("duration_planned") is not None]
        print("  delivered-duration guard: this spec's durations were written back by a "
              "build, so comparing the film to them proves nothing - not asserted"
              + ("; %d scene(s) moved from the plan: %s" % (
                  len(moved), ", ".join("%s %.2f->%.2f" % (i, a, b) for i, a, b in moved))
                 if moved else ""), flush=True)
        return measured
    if abs(measured - declared) <= tolerance:
        return measured
    raise SystemExit(
        f"delivered duration does not match the spec: {video_path}\n"
        f"  delivered: {measured:.3f}s\n"
        f"  spec declares: {declared:.3f}s\n"
        f"  difference: {measured - declared:+.3f}s, tolerance {tolerance:.1f}s\n"
        f"  refusing to rebuild. One of these two is wrong and the file is the one "
        f"that serves, so settle which before either is replaced.")


def publish_assets(spec, poster_path, video_path):
    """Copy a rebuilt film's poster to where the site reads it.

    A rebuild that leaves the site's poster behind is not a rebuild. Eleven of hono's
    thirteen posters were stale tonight because the films had been rebuilt and the
    poster jpgs had not, and nothing compared a poster to a film until the gate did;
    the same gap put six ch05 films live with no poster at all this afternoon. So the
    mux writes it, and the commit that carries the film carries its poster.

    The mux publishes the poster and only the poster. The caption track belongs to
    the gates stage, because the mux runs before the cues exist: this function is
    called at the end of the mux and the vtt is written after it returns. Listing the
    caption here was inert only because the source did not exist yet, which is a
    guard that starts working the day someone reorders the stages - and what it would
    then publish is a caption written after the mux, the half-written track this whole
    stage order exists to avoid. When the caption is complete before the mux, adding
    it back is two lines, and the person adding them will be looking at the stage
    order they are changing.

    Only for a film the site already serves: a row in the map, or a poster already
    sitting at the target path. A brand-new film still gets its assets checked by the
    gates stage, which names both paths, rather than being written here blind.
    """
    book = (spec.get("book") or "").strip()
    if not book:
        return
    repo = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    site = os.path.join(repo, "static", "media", book)
    stem = os.path.basename(video_path)
    if stem.endswith(".mp4"):
        stem = stem[:-len(".mp4")]
    if stem.startswith(book + "--"):
        stem = stem[len(book) + 2:]
    targets = [(poster_path, os.path.join(site, "%s-poster.jpg" % stem))]
    if not os.path.isdir(site):
        return
    for src, dst in targets:
        if not (os.path.exists(src) and os.path.exists(dst)):
            continue
        shutil.copyfile(src, dst)
        print("assets: %s -> %s" % (os.path.basename(src),
                                    os.path.relpath(dst, repo)), flush=True)


def caption_coverage_gate(cue_list, total, closing_pad=TAIL):
    """Problems from a caption track that does not reach the end of its own film.

    Wired here because this is where both halves are in hand: the track was just written from
    the cues, and `total` is the film's measured duration. A gate that exists and is not called
    is the same shape as a red check that stops nothing.
    """
    why = caps.coverage_problem(cue_list, total, closing_pad=closing_pad)
    return [why] if why else []


def file_sha256(path):
    """The digest a gate run must leave alone."""
    h = hashlib.sha256()
    with open(path, "rb") as fh:
        for block in iter(lambda: fh.read(1 << 20), b""):
            h.update(block)
    return h.hexdigest()


def gates_stage_refusal(video_path, mux_record, cards_before, cards_now):
    """Why a gates-only run may not proceed, or None.

    A gate run reads. It used to mux, and the mux is where the audio is levelled and
    the picture re-encoded, so re-running the gates on a film re-levelled it by 0.60 dB
    and re-encoded it: six gates that had passed had passed on bytes that no longer
    existed. Two builders found that independently within an hour, which is what made
    it a property of the chain rather than of one film.

    So a gates run refuses rather than quietly becoming a mux. The refusal names the
    command that does build it.
    """
    if not os.path.exists(video_path):
        return (f"no film at {video_path} to gate.\n"
                f"  run --stage mux --resume first; a gates run does not build one")
    if cards_before != cards_now:
        return (f"{video_path} was built from different cards than the ones on disk now\n"
                f"  ({os.path.basename(mux_record)} does not match this run's cards).\n"
                f"  run --stage mux --resume first; a gates run does not re-encode one")
    return None


def artifact_moved(before, after, what):
    """Why a file the gates judged changed under them, or None."""
    if before == after:
        return None
    return (f"{what} changed while the gates ran: {before[:12]} -> {after[:12]}.\n"
            f"  A gate run must not write to what it judges, and a verdict about bytes\n"
            f"  that no longer exist is not a verdict. The run is void.")


def unfinished_artifact_problem(video_path):
    """Why this path is not a finished film, or None.

    A mux cut off mid-concatenation leaves <film>.mp4.part.mp4 AT the final path, not
    beside it. That file measures about 0.2 dB quiet and nothing else about it is
    wrong, so every gate passes it and a film built from it ships short and silent at
    the end. The name is the only thing that says the encode is unfinished, which is
    why the refusal is by name and runs before any gate reads the file.
    """
    if ".part." not in os.path.basename(video_path or ""):
        return None
    return (f"{video_path} is an unfinished encode, and its own name says so.\n"
            f"  rm {video_path}\n"
            f"  then rebuild the mux. A .part at the final path is a concatenation that\n"
            f"  stopped mid-stream; it passes the gates because they were written for a\n"
            f"  finished film, so nothing else will catch it.")


def completeness_problem(measured, declared, tolerance=DELIVERED_TOLERANCE):
    """Why a built film does not contain all of its own scenes, or None.

    A film that stops before its last scene passes every other gate: the frames it has
    are right, the audio is right, the poster is right, and the caption track covers
    the picture it has. Six published films are in exactly that state - the last card
    is a content card and the closing card is simply absent.
    """
    if measured is None:
        return "the film's duration could not be measured, so its completeness is unknown"
    if measured < declared - max(tolerance, 0.02 * declared):
        return ("the film runs %.2fs against %.2fs declared: %.2fs of its own scenes are not "
                "in it, which is how a film ends on a content card instead of its closing card"
                % (measured, declared, declared - measured))
    return None


def ending_problem(spec):
    """Why a spec's last scene is not the card the film should end on, or None."""
    scenes = spec.get("scenes") or []
    if not scenes:
        return "the spec has no scenes"
    last = (scenes[-1].get("template") or "").strip()
    if last == "closing":
        return None
    return ("the last scene is a %r card, not a closing card: the film would end without "
            "its credit and the way onward" % last)


def short_clip_gate(spec, clip_durations):
    """Problems from narration clips that are short for their own text at the film's pace.

    `clip_durations` is what the audio directory actually measures, so this runs on measurements
    by construction - the precondition short_clip_problems documents cannot be violated here.
    """
    scenes = []
    for scene in spec.get("scenes") or []:
        sid = scene.get("id")
        scenes.append(((scene.get("narration") or "").strip(), clip_durations.get(sid)))
    return caps.short_clip_problems(scenes)


def spec_commit_note(spec_path, repo=None):
    """A line when the spec on disk is not the spec in the commit, or None.

    The build writes measured durations back into the spec, and that write-back is a
    working-tree change. Unless the builder commits it, the branch keeps the estimates the
    build already overrode - and every check downstream then trusts numbers the pipeline
    itself replaced. react-19-compiler-guide shipped that way: the spec declared 23.8, 21.2,
    25.1 and 26.4 seconds for clips that measure 33.4, 36.2, 38.2 and 37.6.

    A number the pipeline measures should not depend on someone noticing it, so the film's
    own report says whether the two agree.
    """
    repo = repo or os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    rel = os.path.relpath(os.path.abspath(spec_path), repo)
    could_not_ask = ("spec: could not ask git whether %s matches the commit (%s), so this "
                     "film's numbers are unverified" % (rel, "%s"))
    try:
        tracked = subprocess.run(["git", "-C", repo, "ls-files", "--error-unmatch", rel],
                                 capture_output=True)
    except OSError as exc:
        return could_not_ask % (exc.strerror or exc)
    # 1 means "not tracked"; anything above that is git failing, and a silence there would be
    # the same defect this line exists to catch - a check that could not run reported as a pass.
    if tracked.returncode == 1:
        return ("spec: %s is not tracked by git, so this film's numbers live only on this box"
                % rel)
    if tracked.returncode != 0:
        return could_not_ask % ("git exited %d" % tracked.returncode)
    diff = subprocess.run(["git", "-C", repo, "diff", "--quiet", "HEAD", "--", rel],
                          capture_output=True)
    if diff.returncode == 1:
        return ("spec: %s differs from the commit - the build's write-back is in the working "
                "tree only, so commit it with the film or the branch keeps the estimates the "
                "build overrode" % rel)
    if diff.returncode != 0:
        return could_not_ask % ("git exited %d" % diff.returncode)
    return None


def assert_mux_outputs(video_path, poster_path):
    """A mux that produced a video without its poster did not finish.

    The audio raise runs after the picture is finished, so an interrupted mux
    leaves an mp4 that looks complete, a partial `<video>.raise.mp4` beside it and
    no poster. Left alone, the next stage reuses the truncated mp4 and the build
    reports a missing poster somewhere far from the cause. Fail here, where the
    recovery is one command: delete both files and re-run the mux, since the
    segments are already built and the resume cache will not redo them.
    """
    if os.path.exists(poster_path):
        return
    leftover = video_path + ".raise.mp4"
    files = f"{video_path} {leftover}" if os.path.exists(leftover) else video_path
    raise SystemExit(
        f"mux produced no poster for {video_path}: the run stopped before the "
        f"audio raise finished, so that mp4 is not a finished video."
        + (f" The partial raise is still there ({leftover})." if os.path.exists(leftover) else "")
        + f"\n  rm {files}\n  then --stage mux --resume  (the segments are already built)")


def keep_failing_cards(cards, out_dir):
    """Copy every card the painted gate refuses beside the run's output.

    The cards are rendered into the work tree, which is thrown away, so the frame a gate read
    its number off does not survive the run. A number that cannot be re-measured from a stored
    artifact cannot be audited or argued with: the next person gets the verdict and nothing to
    check it against. Copying only the failures keeps the output small - a clean run writes
    nothing - and the printed line says which card and which number, so the kept frame is
    findable from the run's own log.
    """
    bad = qc.painted_failures(cards)
    if not bad:
        return []
    dest = os.path.join(out_dir, "qc-frames")
    os.makedirs(dest, exist_ok=True)
    kept = []
    for name, png, clearance in bad:
        target = os.path.join(dest, f"{name}.png")
        shutil.copyfile(png, target)
        kept.append(target)
        print(f"qc-frames: {name} was refused with {clearance}px clear, so its frame is kept "
              f"at {target}", flush=True)
    return kept


def apply_licence_line(spec):
    """Set the closing card's licence line from video/licences.tsv, not from the spec.

    The spec's note is written from library.json, whose licence field is prose for
    several books. Printed verbatim it claims licences nobody established: sixteen
    OSTEP cards printed "(CC BY)" for a book whose preface reserves copyright, and
    the game-programming card printed an MIT half the table does not carry.
    qc.card_note reduces the prose to its credit and appends the table's marker, or
    nothing where the row says none stated. Doing it here, before any card is
    rendered or reused, means a rebuild cannot reprint the prose and undo a card
    that was corrected on the append path.
    """
    licences = qc.load_licences()
    for scene in spec.get("scenes", []):
        if scene.get("template") == "closing":
            scene["note"] = qc.card_note(spec.get("book"), scene.get("note"), licences)
    return spec


def early_text_gates(spec):
    """The gates that read only the spec's words, so they can run before a card.

    A narration that opens on a bare waw reached a voice pass before any gate saw
    it, on db-design/chapter-11: the render gate refused it, correctly, but by then
    two clips had been recorded from text that could never ship. The same was true
    of a wrong term for an anomaly. Both are readable from the spec alone, so the
    cards stage refuses them before a card is drawn and long before a voice is
    spent. The gates that need pictures or a file stay where they are.

    A spec whose page already carries a film is the exception on the bidi findings:
    that film's audio says the words it says, and a spec edited to satisfy a rule
    the recording predates describes a film that does not exist. The findings such a
    film already carries are recorded in video/bidi-baseline.json, counted and
    reported here, and do not refuse the build; one that is not in that file still
    fails, and a spec with no film refuses all of them.
    """
    known, bidi, stale = bidi_baseline.judge_spec(spec)
    if known:
        print("text: %d bidi finding(s) this film already carries are known and not "
              "refused; fix in a re-cut, never by editing the spec" % len(known), flush=True)
    if stale:
        print("text: %d bidi baseline entr(y/ies) for this page no longer found; drop them "
              "from video/bidi-baseline.json" % len(stale), flush=True)
    return (qc.gate_text(spec) + bidi + qc.gate_anomaly_term(spec)
            + qc.gate_closing_bilingual(spec) + qc.gate_closing_last(spec)
            + qc.gate_provenance(spec))


def main(argv=None):
    become_group_leader()
    install_child_reaper()
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--spec", required=True)
    ap.add_argument("--out", required=True, help="output directory")
    ap.add_argument("--audio-dir", help="directory of <scene id>.wav narration clips")
    ap.add_argument("--work", help="scratch directory (defaults to <out>/work)")
    ap.add_argument("--allow-fail", action="store_true", help="write outputs even if a gate fails")
    ap.add_argument("--crf", type=int, default=18,
                    help="x264 quality: 18 is the default, because quality leads "
                         "and the per-file size is reported rather than enforced")
    ap.add_argument("--audio-kbps", type=int, default=96,
                    help="AAC bitrate for the mono narration; 96 is the library "
                         "standard, 192 is a master")
    ap.add_argument("--true-peak", type=float, default=-2.0,
                    help="delivered true-peak ceiling in dBTP; the limiter aims 2 dB below it")
    ap.add_argument("--stage", choices=("all", "cards", "mux", "gates"), default="all",
                    help="all: everything; cards: only the card PNGs; mux: segments, "
                         "mux, poster and captions; gates: only the gates named by "
                         "--gates. A long lesson is cards, then mux, then gates in two "
                         "or three slices, with --resume between them.")
    ap.add_argument("--gates", default="",
                    help="comma list for --stage gates: " + ",".join(GATE_NAMES)
                         + " (default: every gate not already recorded in qc.json)")
    ap.add_argument("--stem", default="",
                    help="output filename stem (default: the page path under the content "
                         "root with / written as --, which is what the map's src and the "
                         "release asset use). Pass the row's asset name minus .mp4 when a "
                         "delivered name was hand-made without the book prefix")
    ap.add_argument("--no-write-durations", action="store_true",
                    help="do not write the measured scene durations back into the spec")
    ap.add_argument("--retime", action="store_true",
                    help="write back a duration that moves by more than 0.5s from the "
                         "declared one; without this the build refuses, because a big "
                         "move usually means the wrong clip")
    ap.add_argument("--resume", action="store_true",
                    help="reuse the cards and probes in <work>/built.json and "
                         "probes.json, the muxed file, and the gates already in qc.json")
    args = ap.parse_args(argv)

    # Printed at build start, not only inside the voice gate: the gate runs per film, and a
    # cached tree builds no films - so a count that only appears when something is built is a
    # count nobody sees on almost every run, which is the same as not printing it.
    _voice_note = voice.exemption_note()
    if _voice_note:
        print(_voice_note, flush=True)

    spec = json.load(open(args.spec, encoding="utf-8"))
    apply_licence_line(spec)
    check_clips(spec, args.audio_dir)
    if args.stage in ("cards", "all"):
        # Before a card is drawn and before any voice is spent: a text that the
        # render gate would refuse must not reach a microphone.
        early = early_text_gates(spec)
        if early:
            print(f"{spec.get('id')}: {len(early)} text problem(s); refusing before the cards",
                  flush=True)
            for problem in early:
                print(f"  - {problem}", flush=True)
            return 1
    out_dir = os.path.abspath(args.out)
    work = os.path.abspath(args.work or os.path.join(out_dir, "work"))
    png_dir = os.path.join(work, "png")
    os.makedirs(out_dir, exist_ok=True)
    os.makedirs(png_dir, exist_ok=True)

    scene_list = spec["scenes"]
    durations, clips, has_audio, clip_durations = plan(spec, args.audio_dir)
    total = round(sum(durations), 3)
    if has_audio and not args.no_write_durations:
        written = write_durations(spec, args.spec, durations, retime=args.retime)
        if written:
            print(f"spec: {written} scene duration(s) written back from the narration clips",
                  flush=True)
            # The guard further down measures the delivered file against this object,
            # and this object still holds the numbers the write-back has just replaced.
            # So a --retime run corrected the spec and then refused the film on the
            # stale copy of it, and every film needed a second invocation to pass a
            # guard that had already been answered. Reloading here is not a weaker
            # guard: it is the guard reading the file it is checking.
            spec = reload_spec(args.spec, spec)
            scene_list = spec["scenes"]

    head_left = spec.get("head_left", theme.DEFAULT_HEAD_LEFT)
    head_right = spec.get("head_right", theme.DEFAULT_HEAD_RIGHT)

    # The cards are the slow, serial part: one Chrome page per card state. Their
    # result is written down so a later stage, or a rerun after the 120 second
    # command window closed, does not pay for them again.
    built_path = os.path.join(work, "built.json")
    probes_path = os.path.join(work, "probes.json")
    built, probes, reused = [], {}, False
    if args.resume and os.path.exists(built_path) and os.path.exists(probes_path):
        built = json.load(open(built_path, encoding="utf-8"))
        probes = json.load(open(probes_path, encoding="utf-8"))
        reused = (len(built) == len(scene_list)
                  and all(os.path.exists(s["a_png"]) for s in built)
                  and all(s.get("b_png") is None or os.path.exists(s["b_png"]) for s in built))
        # built.json records where the cards are and what they were timed to, but
        # the timing is not the card's: it comes from the clips. A resumed mux that
        # kept the stored numbers ran every segment to a duration from an earlier
        # build (210.0s of picture against 165.4s of narration on
        # backend-first-principles/routing, where the first pass had no clips).
        # Refresh it from this run's clips, every time.
        refresh_durations(built, durations)
    if reused:
        # built.json records where the cards are, not what they say. A spec, theme
        # or font edit changes the HTML without changing the filename, so every
        # card is re-checked against the HTML this run would render before any of
        # them is trusted. On mit-6100l a spec edit after a first build left a
        # stale card in the mux and a stale verdict on disk.
        for i, scene in enumerate(scene_list):
            scene = dict(scene)
            require_reveal_audio(scene, has_audio)
            scene["duration"] = durations[i]
            spec_reveal = scene.get("reveal_at", 0)
            scene["reveal_at"] = built[i].get("reveal_at") or 0
            # A card recorded with reveal_at 0 while the spec asks for an automatic
            # reveal is the stale copy of a build that ran without its clips.
            if spec_reveal == "auto" and not built[i].get("reveal_at"):
                stale = True
            body = scene_lib.build(scene)
            page_a = theme.page(body, "A", scene.get("extra_css", ""), head_right, head_left)
            stale = render.card_is_stale(built[i]["a_png"], page_a)
            if not stale and built[i].get("b_png"):
                page_b = theme.page(body, "B", scene.get("extra_css", ""), head_right, head_left)
                stale = render.card_is_stale(built[i]["b_png"], page_b)
            if stale:
                print(f"cards: {scene['id']} no longer matches the spec; rebuilding all cards",
                      flush=True)
                reused = False
                break
    if reused:
        print(f"cards: {len(built)} reused from {built_path}", flush=True)
    else:
        built, probes = [], {}
        fitted = {}
        for i, scene in enumerate(scene_list):
            scene = dict(scene)
            scene["duration"] = durations[i]
            body = scene_lib.build(scene)
            a_png = os.path.join(png_dir, f"{scene['id']}-A.png")
            require_reveal_audio(scene, has_audio)
            reveal = scene.get("reveal_at", 0)
            if reveal == "auto" and has_audio:
                # The card completes on the first real pause after the voice starts.
                pauses = caps.detect_silences(clips[scene["id"]])
                mid = next(((a + b) / 2 for a, b in pauses if (a + b) / 2 > 1.2), None)
                reveal = round(min(max(mid or 2.2, 1.2), max(durations[i] - 1.0, 1.2)), 3)
            scene["reveal_at"] = reveal if reveal != "auto" else 0
            page_a = theme.page(body, "A", scene.get("extra_css", ""), head_right, head_left)
            b_png, page_b = None, None
            if float(scene.get("reveal_at") or 0) > 0:
                b_png = os.path.join(png_dir, f"{scene['id']}-B.png")
                page_b = theme.page(body, "B", scene.get("extra_css", ""), head_right, head_left)
            # The card's own HTML decides whether the cache still holds: a spec or
            # theme edit changes the HTML, not the filename.
            if render.card_is_stale(a_png, page_a) or (page_b and render.card_is_stale(b_png, page_b)):
                drop_scene_work(work, scene["id"])
            probes[f"{scene['id']}-A"] = render.render(page_a, a_png, work, f"{scene['id']}-A")
            if page_b:
                probes[f"{scene['id']}-B"] = render.render(page_b, b_png, work, f"{scene['id']}-B")
            # A closing card promotes its byline into the headline slot, and that is only
            # right when the promoted line fits there. Measure the line that was drawn and,
            # when it wrapped, rebuild the card on its own headline. The decision needs the
            # render: a byline is the destination's whole name plus a gloss often enough
            # that a character count says nothing about whether it fits, and this is the
            # one place the text is laid out. Cards that fit are not rebuilt.
            if (scene.get("template") == "closing" and not scene.get("keep_headline")
                    and scene_lib._byline_has_title(scene)):
                byline = " ".join(str(scene.get("byline") or "").split())
                drawn = next(
                    (b for b in ((probes.get(f"{scene['id']}-A") or {}).get("dirAuto") or [])
                     if " ".join(str(b.get("text") or "").split()) == byline), None)
                if drawn and drawn.get("lines", 1) > 1:
                    print(f"cards: {scene['id']} the promoted byline needs {drawn['lines']} "
                          f"lines; keeping the card's own headline", flush=True)
                    scene["keep_headline"] = True
                    body = scene_lib.build(scene)
                    page_a = theme.page(body, "A", scene.get("extra_css", ""), head_right, head_left)
                    if b_png:
                        page_b = theme.page(body, "B", scene.get("extra_css", ""), head_right, head_left)
                    drop_scene_work(work, scene["id"])
                    probes[f"{scene['id']}-A"] = render.render(page_a, a_png, work, f"{scene['id']}-A")
                    if page_b:
                        probes[f"{scene['id']}-B"] = render.render(page_b, b_png, work, f"{scene['id']}-B")
            # A headline that leaves its box has no fit path: the type is set once and the
            # words run past the edge, and the gate then refuses the whole film over a few
            # pixels. The running head solves the same problem by stepping its size down to a
            # floor (theme.fit_head); the card headline gets the same treatment here, where
            # the render has already measured the line that was drawn. The floor is
            # deliberate: below it the card stops looking like the rest of the book, so a
            # headline that still does not fit at the floor is left for the gate to refuse
            # rather than shrunk into something that no longer matches its neighbours.
            fit_defaults = {"section": 88, "takeaway": 92, "closing": 112}
            fit_floor = 56
            for _ in range(9):
                over = next((o for o in ((probes.get(f"{scene['id']}-A") or {}).get("overflow") or [])
                             if o.get("tag") == "h1"), None)
                if not over:
                    break
                px = int(scene.get("title_px") or fit_defaults.get(scene.get("template"), 88))
                if px <= fit_floor:
                    print(f"cards: {scene['id']} the headline still leaves its box at {px}px "
                          f"({over.get('scrollW')}>{over.get('clientW')}px); leaving it for the gate",
                          flush=True)
                    break
                scene["title_px"] = max(fit_floor, px - 4)
                fitted[scene["id"]] = scene["title_px"]
                print(f"cards: {scene['id']} the headline leaves its box at {px}px "
                      f"({over.get('scrollW')}>{over.get('clientW')}px); refitting at "
                      f"{scene['title_px']}px", flush=True)
                body = scene_lib.build(scene)
                page_a = theme.page(body, "A", scene.get("extra_css", ""), head_right, head_left)
                if b_png:
                    page_b = theme.page(body, "B", scene.get("extra_css", ""), head_right, head_left)
                drop_scene_work(work, scene["id"])
                probes[f"{scene['id']}-A"] = render.render(page_a, a_png, work, f"{scene['id']}-A")
                if b_png:
                    probes[f"{scene['id']}-B"] = render.render(page_b, b_png, work, f"{scene['id']}-B")
            built.append({"id": scene["id"], "a_png": a_png, "b_png": b_png,
                          "duration": durations[i], "reveal_at": scene.get("reveal_at") or 0,
                          "narration": scene.get("narration", "")})
        write_title_px(args.spec, fitted)
        json.dump(built, open(built_path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        json.dump(probes, open(probes_path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)

    if args.stage == "cards":
        print(f"{spec['id']}: {len(built)} card(s) in {png_dir}; next --stage mux")
        return 0

    # The site convention is <chapter>--<slug>.mp4 with no version suffix, so a
    # rebuild lands on the same name and the URL that already points at the file
    # survives it. The version is a record, not a filename: it goes in qc.json.
    stem = args.stem or page_stem(spec) or spec["id"].split("/")[-1]
    note = stem_note(spec, stem)
    if note:
        print(note, flush=True)
    version = spec.get("version")
    video_path = os.path.join(out_dir, f"{stem}.mp4")
    # Before any card, segment or mux is touched: a delivered clip that already
    # runs to the spec's declared total is what serves, and one that does not is
    # a disagreement to settle, not a rebuild to run.
    delivered = guard_rebuild_over_delivered(video_path, spec)
    if delivered is not None:
        print(f"delivered: {os.path.basename(video_path)} measures {delivered:.3f}s, "
              f"the spec declares {declared_total(spec):.3f}s", flush=True)
    poster_cfg = spec.get("poster") or {}
    poster_index = poster_cfg.get("scene", 0)
    poster_scene = built[poster_index] if poster_index < len(built) else (built[0] if built else {})
    # The poster is the frame a reader meets at thumbnail size, and the reveal only
    # adds text that does not survive the reduction - so the poster belongs BEFORE
    # the reveal, and one sampled at or after it is the fault. Ruled 17 Dec by
    # looking at both states at both sizes. An explicit poster.at after the reveal
    # is reported rather than obeyed.
    poster_at, poster_late = assemble.poster_sample_at(
        poster_cfg, poster_scene.get("reveal_at"), poster_scene.get("duration"))
    # The derivation is the rule, so the build takes it and records it, rather than
    # obeying a literal that a retime has since moved past the reveal. Four films on
    # 19 Dec failed this gate for that reason alone, each one a poster.at typed for an
    # earlier timing. A spec can no longer carry a moment that disagrees with its own
    # cut: the value the mux actually used is written back beside the durations.
    derived_at, _ = assemble.poster_sample_at({}, poster_scene.get("reveal_at"), poster_scene.get("duration"))
    derived_used = False
    if round(float(poster_at), 3) != round(float(derived_at), 3):
        print(f"  poster: the spec said {poster_at}s; this cut's reveal puts the poster at "
              f"{derived_at}s - using {derived_at}s", flush=True)
        poster_at = derived_at
        derived_used = True
        if args.stage != "gates" and write_poster_at(spec, args.spec, poster_index, derived_at):
            print("  spec: poster.at written back from the cut's own reveal", flush=True)
    poster_at, poster_late = assemble.poster_sample_at(
        {"scene": poster_index, "at": poster_at}, poster_scene.get("reveal_at"), poster_scene.get("duration"))
    poster_problems = []
    if poster_late:
        poster_problems.append(
            f"poster is sampled at {poster_at}s, at or after the reveal at "
            f"{float(poster_scene.get('reveal_at') or 0)}s in scene {poster_index} "
            f"({poster_scene.get('id')}): the frame shows the card's finished state, "
            f"which reduces to unreadable text at thumbnail size. Move poster.at "
            f"before the reveal, or drop it and let the build derive it.")
    # A hand-written poster.at that sits closer to its reveal than the derivation
    # itself uses (reveal - 0.6s) leaves no room: a retime of that size crosses it
    # and nothing else changes. 9-7-1-ring-zn shipped that way, at 1.6 against a
    # reveal of 1.336. Warned rather than failed, because where a poster sits is a
    # decision about the film, and this is the alarm that stops a retime making it
    # by accident.
    reveal_now = float(poster_scene.get("reveal_at") or 0)
    if (reveal_now > 0 and (poster_cfg.get("at") not in (None, "auto")) and not derived_used
            and round(float(poster_at), 3) != round(float(derived_at), 3)):
        gap = round(reveal_now - poster_at, 3)
        if 0 <= gap < POSTER_MARGIN:
            print(f"  risk: poster sampled at {poster_at}s, {gap:g}s before the reveal at "
                  f"{reveal_now}s in scene {poster_index} ({poster_scene.get('id')}) - a "
                  f"retime of {gap:g}s or more moves it past the reveal", flush=True)
    poster_path = os.path.join(out_dir, "poster.jpg")
    # A leftover raise file means an earlier mux died in the audio raise. The mp4
    # beside it looks complete and is not, so refuse to resume from it and say
    # what to delete. Twice now this cost a rebuild that started by debugging a
    # missing poster somewhere else.
    leftover = [p for p in (video_path + ".raise.mp4", video_path + ".part.mp4")
                if os.path.exists(p)]
    if leftover:
        raise SystemExit(
            f"{' and '.join(leftover)} left by an interrupted mux.\n"
            f"  rm {' '.join([video_path] + leftover)}\n"
            f"  then --stage mux --resume  (the segments are already built)\n"
            f"  A pre-raise file left at the final path measures about 0.2 dB quiet\n"
            f"  and passes every gate, so it is never resumed from.")
    if unfinished_artifact_problem(video_path):
        raise SystemExit(unfinished_artifact_problem(video_path))
    vtt_path = os.path.join(out_dir, f"{stem}.ar.vtt")
    srt_path = os.path.join(out_dir, f"{stem}.ar.srt")

    audio_path = narration_track(clips, scene_list, durations, work) if has_audio else None
    # The narration track's own numbers, recorded so a clipped batch of clips is
    # visible in qc.json instead of being discovered by a failed audio gate.
    narration = {"clips": len(clips)}
    if audio_path:
        stats = assemble.measure_loudness(audio_path)
        try:
            integrated = float(stats["input_i"])
            peak = float(stats["input_tp"])
            narration.update({"integrated": integrated, "true_peak": peak,
                              "crest_db": round(peak - integrated, 2)})
        except (KeyError, TypeError, ValueError):
            pass
    # A resumed mux used to reuse any mp4 that existed beside a reusable card set,
    # so a card rebuilt from an edited spec left its old frame in the video and
    # printed "mux: reused" over it: the reuse test asked whether the cards were
    # reused, never whether they were the same cards. The record below is what the
    # last mux actually encoded, and the mp4 is reused only while it still matches.
    cards_now = mux_fingerprint(built, poster_index, poster_at)
    mux_record = os.path.join(work, "mux-cards.sha256")
    cards_before = ""
    if os.path.exists(mux_record):
        with open(mux_record, encoding="utf-8") as fh:
            cards_before = fh.read().strip()
    muxed = (((args.resume and reused) or delivered is not None)
             and os.path.exists(video_path)
             and os.path.getsize(video_path) > 10000 and os.path.exists(poster_path)
             and cards_before == cards_now)
    if args.stage == "gates":
        refusal = gates_stage_refusal(video_path, mux_record, cards_before, cards_now)
        if refusal:
            raise SystemExit(refusal)
        print(f"mux: {video_path} reused (a gates run does not build one)", flush=True)
    elif muxed:
        print(f"mux: {video_path} reused", flush=True)
    else:
        if args.resume and reused and cards_before and cards_before != cards_now:
            print(f"mux: a card or the poster moment changed since {os.path.basename(video_path)} "
                  f"was built, so the mux runs again", flush=True)
        stamp = card_stamp(spec, args.spec)
        assemble.build(built, audio_path, video_path, work,
                       poster_scene=poster_index, poster_at=poster_at,
                       crf=args.crf, audio_kbps=args.audio_kbps, true_peak=args.true_peak,
                       metadata=stamp)
        # The stream hashes can only be taken once the mux has finished, and the mux
        # writes the stamp as it encodes, so the stamp is completed here by copying both
        # streams. A rebuild that changes an encoder setting changes one of these hashes,
        # which is the only thing that can see a film's streams move - a film is
        # otherwise only ever compared to itself.
        assemble.stamp_delivered(video_path, stamp["comment"],
                                 audio_kbps=args.audio_kbps, true_peak=args.true_peak,
                                 crf=args.crf)
        # The uploader wants the poster beside the video, not buried in work/.
        shutil.copyfile(os.path.join(work, "poster.jpg"), poster_path)
        with open(mux_record, "w", encoding="utf-8") as fh:
            fh.write(cards_now)

    # A mux that stops during the audio raise leaves a complete-looking mp4 and
    # no poster; say so here rather than letting a later gate find it.
    assert_mux_outputs(video_path, poster_path)
    if args.stage != "gates":
        publish_assets(spec, poster_path, video_path)

    # The paragraph span is the speech, not the scene. `durations` is the clip plus the
    # scene's hold (tail_for on the last scene, LEAD on the first), so spreading the
    # sentences across it put the closing sentence at the far end of the hold: on
    # mit-6100l lecture-03--notes the closing clip is 8.87s inside a 14.03s scene and its
    # cue landed at 156.63 to 157.905 over digital silence - every sample from 155.00 was
    # zeros. The cue was never late by accident; it was placed against the scene's length
    # by construction, and no clamp could see it because the clamp moves a cue's end.
    paragraphs, cursor = [], 0.0
    for i, (scene, dur) in enumerate(zip(scene_list, durations)):
        text = (scene.get("narration") or "").strip()
        lead = LEAD if i == 0 else 0.0
        speech = clip_durations.get(scene.get("id")) or dur
        if text:
            paragraphs.append((cursor + lead, cursor + lead + speech, text))
        cursor += dur
    pauses = caps.detect_silences(audio_path) if audio_path else []
    cue_list = caps.build_cues(paragraphs, pauses)
    if args.stage != "gates":
        open(vtt_path, "w", encoding="utf-8").write(caps.to_vtt(cue_list))
        open(srt_path, "w", encoding="utf-8").write(caps.to_srt(cue_list))

    if args.stage == "mux":
        print(f"{spec['id']}: {total:.2f}s muxed at {os.path.getsize(video_path) / 1e6:.1f} MB, "
              f"{len(cue_list)} cues; next --stage gates", flush=True)
        return 0

    starts, pngs, offset = [], [], 0.0
    for scene in built:
        starts.append(offset)
        pngs.append(scene["a_png"])
        offset += scene["duration"]

    report_path = os.path.join(out_dir, "qc.json")
    previous = {}
    if args.resume and reused and os.path.exists(report_path):
        try:
            previous = json.load(open(report_path, encoding="utf-8"))
        except ValueError:
            previous = {}
    judged_before = (file_sha256(video_path), file_sha256(args.spec)) if os.path.exists(video_path) else (None, None)
    gates = dict(previous.get("gates") or {})
    inputs = gate_inputs(video_path, poster_path, vtt_path, spec.get("id"))
    if gates and not cached_gates_are_current(previous, inputs):
        print(f"gates: the video, poster or captions differ from what {os.path.basename(report_path)} "
              f"recorded, so the {len(gates)} cached verdict(s) are dropped and every gate runs again",
              flush=True)
        gates = {}

    clearance_notes, caption_notes = [], []

    def run_gate(name):
        if name == "render":
            cards = [(f"{s['id']}-A", s["a_png"]) for s in built]
            cards += [(f"{s['id']}-B", s["b_png"]) for s in built if s.get("b_png")]
            heads = {}
            for cname, pr in probes.items():
                hl = (pr or {}).get("headLines") or []
                if hl:
                    worst = max(hl, key=lambda h: h.get("lines") or 1)
                    heads[cname] = {"lines": worst.get("lines") or 1,
                                    "pitch": worst.get("pitch") or 0}
            painted_problems, notes = qc.gate_painted(cards, heads=heads)
            clearance_notes.extend(notes)
            keep_failing_cards(cards, out_dir)
            return (qc.gate_text(spec) + bidi_baseline.judge_spec(spec)[1] + qc.gate_anomaly_term(spec)
                    + qc.gate_closing_bilingual(spec)
                    + qc.gate_closing_last(spec)
                    + qc.gate_provenance(spec)
                    + qc.gate_english_line(spec, probes)
                    + qc.gate_render(probes) + painted_problems)
        if name == "media":
            return (qc.gate_timeline(spec, built, total)
                    + qc.gate_media(video_path, total, total if has_audio else None,
                                  segments=len(built), size=spec.get("size"))
                    + qc.gate_code_dwell(spec, durations, clip_durations,
                                         clearance_notes))
        if name == "audio":
            # The gate compares the delivered file with the standard, not with
            # whatever ceiling the limiter was handed: lowering --true-peak must
            # not lower the bar the file has to clear.
            return ((qc.gate_audio(video_path,
                                   closing_pad=tail_for(spec["scenes"][-1]))
                     + short_clip_gate(spec, clip_durations))
                    if has_audio else [])
        if name == "voice":
            # The one gate that listens. It measures the narrator in the delivered
            # file against the voice the spec declares, because a film can pass
            # every other check while speaking in a voice nobody chose.
            if not has_audio:
                return []
            note = voice.exemption_note()
            if note:
                print(note, flush=True)
            return voice.gate(video_path, spec)
        if name == "cuts":
            return qc.gate_cuts(video_path, starts, pngs, work, intended_dips=len(built) - 1)
        if name == "poster":
            return qc.gate_poster(poster_path) + poster_problems
        if name == "complete":
            notes = [ending_problem(spec),
                     completeness_problem(ffprobe_duration(video_path), declared_total(spec))]
            return [n for n in notes if n]
        if name == "captions":
            caption_notes.extend(caps.boundary_notes(cue_list, pauses))
            return (qc.gate_captions(caps.qc_cues(cue_list, total))
                    + caption_coverage_gate(cue_list, total,
                                           closing_pad=tail_for(spec["scenes"][-1])))
        raise SystemExit(f"unknown gate {name!r}; pick from {', '.join(GATE_NAMES)}")

    if args.stage == "all":
        wanted = list(GATE_NAMES)
    elif args.gates.strip():
        wanted = [g.strip() for g in args.gates.split(",") if g.strip()]
    else:
        wanted = [g for g in GATE_NAMES if g not in gates]
    for name in wanted:
        print(f"gate {name}...", flush=True)
        gates[name] = run_gate(name)

    # The postcondition, and it covers both halves: the artifact and the spec. A gates
    # run used to be able to rewrite the spec's poster.at and then judge the spec it had
    # just edited - a guard on the artifact alone would let the quieter write through.
    if args.stage != "cards" and judged_before[0] is not None:
        moved = artifact_moved(judged_before[0], file_sha256(video_path), video_path)
        if moved:
            raise SystemExit(moved)
        moved = artifact_moved(judged_before[1], file_sha256(args.spec), args.spec)
        if moved:
            raise SystemExit(moved)

    pending = [g for g in GATE_NAMES if g not in gates]
    failures = {k: v for k, v in gates.items() if v}
    # A build whose gates failed does not deliver. --allow-fail relaxes the exit code
    # and nothing else, so until now a failing build dropped its mp4 into the delivered
    # directory, reported status: fail, and the next build refused to start because the
    # guard found a delivered file disagreeing with the spec - the guard was right and
    # the file was in the wrong place. The film is staged beside it under a name the
    # guard does not look for, because a builder needs the file to see what went wrong:
    # the wide code line, the clipped card, the wrong head (main, 20 Dec 2026).
    if failures and os.path.exists(video_path):
        staged = video_path[:-4] + ".failed.mp4"
        os.replace(video_path, staged)
        print(f"gate failure: the film is staged at {os.path.basename(staged)}, "
              f"not delivered; the report is {os.path.basename(report_path)}", flush=True)
        video_path = staged
    report = dict(previous)
    report.update({
        "spec": args.spec,
        "video": video_path,
        "duration": total,
        "has_audio": has_audio,
        "gates": gates,
        "gate_inputs": inputs,
        "pending": pending,
        "font_notes": qc.gate_fonts(probes),
        "head_notes": qc.head_notes(spec),
        "skipped": [] if has_audio else ["audio gates (no narration clips supplied)"],
        "captions": {"vtt": vtt_path, "srt": srt_path, "cues": len(cue_list)},
        "poster_frame": poster_path,
        "poster": {"scene": poster_index, "at": poster_at,
                   "reveal_at": float(poster_scene.get("reveal_at") or 0)},
        "clearance_notes": clearance_notes,
        "scene_copy": qc.scene_copy(spec),
        "caption_notes": caption_notes,
        "bytes": os.path.getsize(video_path),
        "size_warning": qc.size_warning(video_path),
        "narration": narration,
        "encode": {"crf": args.crf, "audio_kbps": args.audio_kbps,
                   "true_peak": args.true_peak},
        "sha256": sha256(video_path),
        # A build with no narration is a rehearsal, not a video: the audio gates
        # never ran, so "pass" would be a claim nothing checked. It reads
        # "no-audio" and the summary says so in as many words.
        "status": ("fail" if failures else
                   "no-audio" if not has_audio else
                   "pass" if not pending else "partial"),
    })
    report["provenance"] = provenance.collect(spec, args.spec)
    report["version"] = version or 1

    with open(report_path, "w", encoding="utf-8") as fh:
        json.dump(report, fh, ensure_ascii=False, indent=2)

    if not has_audio:
        print("no narration: this mp4 is silent and the audio gates did not run. "
              "It is a rehearsal, not a lesson video; qc.json says no-audio.",
              flush=True)
    print(f"{spec['id']}: {total:.2f}s, {report['bytes'] / 1e6:.1f} MB, "
          f"{len(cue_list)} cues, audio={'yes' if has_audio else 'none'}, "
          f"{report['status']}")
    for gate, problems in gates.items():
        print(f"  {gate}: {'pass' if not problems else 'FAIL'}")
        for problem in problems:
            print("    -", problem)
    if pending:
        print("  pending:", ", ".join(pending),
              "(run --stage gates --resume for the rest)")
    commit_note = spec_commit_note(args.spec)
    if commit_note:
        print("  " + commit_note)
    # The gates prove the film is internally correct. Nothing in them proves its
    # assets reached the site, and on 17 Dec six ch05 films were built, gated,
    # uploaded and unplayable for an afternoon because their poster and caption
    # had never been committed: the build wrote both into the out directory, and
    # the wiring step that copies them was not part of anything that runs.
    # Name the two site paths here, where the film is made, rather than leaving
    # it to check_media_present, which can only speak once a row exists.
    repo_root = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    site_dir = os.path.join(repo_root, "static", "media", (spec.get("book") or "").strip())
    missing_assets = []
    for label, name in (("poster", f"{stem}-poster.jpg"),
                        ("captions", f"{stem}.ar.vtt")):
        if not os.path.exists(os.path.join(site_dir, name)):
            missing_assets.append(label)
    if missing_assets:
        print("  assets: not under static/media yet (%s) - the row must not be "
              "written until they are: %s"
              % (", ".join(missing_assets),
                 os.path.relpath(site_dir, repo_root)), flush=True)
    if report["narration"].get("crest_db") is not None:
        print(f"  narration: {report['narration']['clips']} clips, "
              f"{report['narration']['integrated']:.2f} LUFS, "
              f"{report['narration']['true_peak']:.2f} dBTP, "
              f"crest {report['narration']['crest_db']:.1f} dB")
    if report["size_warning"]:
        print("  size:", report["size_warning"])
    for note in report["head_notes"]:
        print("  head:", note)
    if report.get("scene_copy"):
        print(f"  copy: {len(report['scene_copy'])} scenes carry card copy beside their "
              f"narration in qc.json - read them against each other")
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
    return gate_exit_code(failures, args.allow_fail)


def gate_exit_code(failures, allow_fail):
    """What the build exits with, given the gates that reported.

    Named rather than written inline at the end of main(), because a build that
    reports a failure and exits 0 is the defect this whole file exists to avoid,
    and a decision buried inside a function that renders films cannot be tested.
    --allow-fail relaxes the exit code and nothing else.
    """
    return 0 if (not failures or allow_fail) else 1


if __name__ == "__main__":
    sys.exit(main())
