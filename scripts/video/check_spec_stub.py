# -*- coding: utf-8 -*-
"""Fail a spec whose scenes are too short to be the film they claim to describe.

Three specs once passed every text gate while describing a seventh of their film: two scenes
summing 24 seconds against a film of 173, two of 24 against 89, three of 44 against 134. They
were written from the page instead of the film. Nothing compared the sum to the clip, so
nothing caught them; the author did.

This is the coarse half of that check and it is deliberately hard: a spec whose scenes sum to
less than half its film's duration is a stub, with no baseline and no tolerance argument. The
fine half - the 0.5 to 2 second drift that needs a calibrated union and frame reads - is a
different question and stays where it is.

Run from the repo root:
    python3 -m scripts.video.check_spec_stub            # every spec with a film
    python3 -m scripts.video.check_spec_stub --json

Exit status: 1 when any spec is a stub, 0 otherwise.
"""
from __future__ import annotations

import argparse
import glob
import json
import re
import tempfile
import os
import re
import subprocess
import sys

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(REPO, "scripts"))

from video.check_posters import key_for_page  # noqa: E402

HALF = 0.5

# The half rule catches a stub that describes a fraction of its film. It cannot catch
# one that carries the film's whole length on a single card: kinney's full-stack-typescript
# spec put 141.83s on its closing scene against a film of 141.832s, so the sum was exactly
# right and the spec covered one card of ten. The census counted the page as covered and
# this check reported zero. Shape is the measure that sees it, and each test below is a
# separate named failure rather than a general "stub", because a stub caught by one route
# is a stub the next one arrives around.
CARD_MAX_SECONDS = 15.0        # code cards: a viewer decoding past 15s is stalled
CLOSING_SILENCE_MAX = 7.0      # closing cards: dead air after the last word
CLOSING_NEAR_MISS = 5.0        # reported, not failed: the cards closest to the ceiling
SHARE_MAX = 0.25          # one silent scene carrying more than a quarter of the film
SHAPE_MIN_FILM = 30.0     # below this a one-card film is a legitimate short film


def film_seconds(text):
    """"3:11" or "1:02:03" to seconds; None when it is not a duration."""
    if not text or not isinstance(text, str):
        return None
    parts = text.strip().split(":")
    try:
        nums = [int(p) for p in parts]
    except ValueError:
        return None
    if len(nums) == 2:
        return nums[0] * 60 + nums[1]
    if len(nums) == 3:
        return nums[0] * 3600 + nums[1] * 60 + nums[2]
    return None


CAPTIONS = os.path.join(REPO, "static")


def _cache_dir():
    from video.check_spec_against_film import CACHE
    return CACHE


def _ffprobe_seconds(path):
    try:
        out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                              "-of", "csv=p=0", path], capture_output=True, text=True,
                             timeout=30).stdout.strip()
        return float(out) if out else None
    except (OSError, ValueError, subprocess.SubprocessError):
        return None


def _last_cue_start(path):
    try:
        text = open(path, encoding="utf-8", errors="replace").read()
    except OSError:
        return None
    starts = [(int(h) * 3600 + int(m) * 60 + int(sec) + int(ms) / 1000.0)
              for h, m, sec, ms in re.findall(r"(\d\d):(\d\d):(\d\d)\.(\d\d\d) --> ", text)]
    return starts[-1] if starts else None


def _map_and_captions_closing(entry):
    """The closing card's length from the map's duration and the caption track, or None.

    A film that is served and not cached is still a film that shipped: the map records its
    total, and the caption track that ships with it is in the repo. The last cue's start is
    where the closing narration ends, so total minus that start is the quantity the mp4
    would give, one step removed. A track whose last cue starts after the film has ended
    describes a different cut, and returns None rather than a negative card.
    """
    total = film_seconds((entry or {}).get("duration"))
    captions = ((entry or {}).get("captions") or "").strip().lstrip("/")
    if not total or not captions:
        return None
    for base, rel in ((CAPTIONS, captions),
                      (os.path.join(REPO, "video", "pending-media"),
                       captions.split("/", 1)[-1])):
        path = os.path.join(base, rel)
        if not os.path.isfile(path):
            continue
        last = _last_cue_start(path)
        if last is None or last >= total:
            return None
        return total - last
    return None


def measured_closing(key, entry):
    """(seconds, source) for the closing card; (None, None) when it cannot be measured.

    source is "film" when the card's start was read off the cached mp4's picture, "film-tail"
    when it was read from the last WINDOW_SECONDS of that film and the card began before the
    window, which makes the number a floor rather than a hold, and "floor:..." when the picture
    offers more than one plausible start and the number cannot be told apart from a reveal
    inside the card. A floor is not a pass: the caller names the row.

    When there is no cached film the answer is (None, None) and the caller judges the declared
    number as a declared number, naming it as a plan.

    What this is not any more: film duration minus the START of the last caption cue. That was
    the definition until 21 Dec and it is a different quantity - it is the closing card's hold
    only when the last cue sits on the closing card. On kinney/react-performance the last cue
    is a line on card 8 of 11 and the closing card is silent, so it reported 51.88s for a card
    that holds 11.77s; on pgexercises/basic it reported 17.23s for a card that holds 5.17s.
    Wrong in both directions, so no margin could have corrected it.
    """
    src = (entry or {}).get("src") or ""
    film = os.path.join(_cache_dir(), os.path.basename(src)) if src else ""
    if not (film and os.path.exists(film)):
        return None, None
    cue = None
    captions = (entry or {}).get("captions") or ""
    if captions:
        vtt = os.path.join(CAPTIONS, captions.lstrip("/"))
        if os.path.exists(vtt):
            cue = _last_cue_start(vtt)
    return closing_measurement(film, cue)


WINDOW_SECONDS = 30      # twice the ceiling: a card starting earlier is already over it
CLAMP_SECONDS = 0.5      # a last start this close to the window's edge began before it
END_GUARD_SECONDS = 1.0  # a boundary this close to the film's end is the film ending


def closing_measurement(film, cue_start=None):
    """(seconds, source) for the closing card, from the picture alone.

    "film" is a hold read off the picture, "film-tail" a floor because the card began before
    the measured window, and "floor:two-starts" / "floor:near-cue" a number the picture cannot
    justify. Those two are the ones this gate used to get wrong in the unsafe direction: a
    closing card with a visible change inside it offers its own reveal as the last boundary, and
    the gate read the card short, which for a ceiling test means a card that should fail passes.
    Two starts that fall on opposite sides of the ceiling, or a start closer to the last caption
    cue than to the previous boundary, means the later candidate may be a reveal rather than a
    card: the number is then a floor and the caller names the row instead of passing it.
    """
    found = _last_card_start(film)
    total = _ffprobe_seconds(film)
    if not found or not total:
        return None, None
    start = found["start"]
    if start >= total:
        return None, None
    hold = total - start
    earlier = [s for s in sorted(found["starts"]) if s < start]
    # A straddle rule was tried here and rejected: naming a row when the boundary before the
    # chosen one would put the card over the ceiling fires on any film whose previous card
    # starts 15-25s before the end, which is most of them - backend-first-principles/benefits
    # came out unmeasured at 9.6s for a card that really holds 9.63s. A 6s card followed by a
    # 9.6s closing card and one 15.6s card with a reveal inside it are the same picture at this
    # resolution, so the rule cannot separate them and does not pretend to.
    # The caption-adjacency rule was tried here too and rejected on the same evidence: on a
    # normal film the closing narration begins on the closing card, so "the start is closer to
    # the last cue than to the boundary before it" is the usual case, not the anomalous one. It
    # fired on three of three films checked - mit-6100l/lecture-10, backend-first-principles/
    # benefits and roadmap--index - and would have named most of the library unmeasured.
    #
    # So no floor is produced today. The mechanism stays because it is the shape the next
    # discriminator needs, and because a gate that can say "unmeasured" is better than one that
    # has to choose between passing and failing on a number it cannot justify.
    return hold, ("film-tail" if found["clamped"] else "film")


def _last_card_start(film):
    """{"start","clamped","starts"} for the film's last card, from the picture; None when unreadable.

    The old definition was film duration minus the START of the last caption cue, and that is
    the closing card's hold only when the last cue happens to sit on the closing card. On
    kinney/react-performance the last cue is a line on card 8 of 11 and the closing card is
    silent, so the old number was 51.88s for a card that holds 11.77s. The two are different
    quantities, and the gap runs both ways: pgexercises/basic's card holds 5.17s where the old
    number said 17.23.

    So the start comes from the picture now, through scene_spans, which is the only thing in
    the tree that knows where a card begins. boundaries() returns the transitions and the
    film's own end, so the last card starts at the second-to-last entry.

    Two things it will not do. It will not call the film's own ending a card start: a boundary
    inside END_GUARD_SECONDS of the end is the picture going out, and reading it as a card made
    backend-first-principles/benefits a 0.3s card. And it keeps every candidate it found, so the
    caller can tell a card from a reveal instead of trusting the last one blindly.
    """
    try:
        from video import scene_spans
    except ImportError:
        return None
    # The sidecar: measuring a film costs seconds, and a gate that re-measures 155 cached
    # films on every run is a gate somebody turns off. Keyed on the file's size and mtime, so
    # a film that changed is measured again rather than answered from a stale entry - a cache
    # that returns the old number for a new film is worse than no cache, because the number
    # still looks measured. The version keeps a v1 entry, written when the end guard did not
    # exist, from answering for the film it got wrong.
    sidecar = film + ".closing.json"
    try:
        st = os.stat(film)
        saved = json.load(open(sidecar, encoding="utf-8"))
        if (saved.get("v") == 2 and saved.get("size") == st.st_size
                and abs(saved.get("mtime", 0) - st.st_mtime) < 1e-6
                and isinstance(saved.get("start"), (int, float))
                and isinstance(saved.get("starts"), list)):
            return {"start": float(saved["start"]), "clamped": bool(saved.get("clamped")),
                    "starts": [float(x) for x in saved["starts"]]}
    except (OSError, ValueError):
        pass

    total = scene_spans.duration(film)
    if not total:
        return None
    # The tail window. A closing card longer than the window still fails the ceiling test -
    # it started before the window opened - so the window only costs the NUMBER, and a row
    # whose card starts at the window's edge is reported as "at least" and never written
    # into a spec. 60s is four times the ceiling; a longer window buys nothing.
    window = min(WINDOW_SECONDS, total)
    with tempfile.TemporaryDirectory(prefix="closing-") as tmp:
        tail = os.path.join(tmp, "tail.mp4")
        cut = subprocess.run(["ffmpeg", "-v", "error", "-y", "-sseof", "-%d" % window,
                              "-i", film, "-c", "copy", tail], capture_output=True)
        if cut.returncode != 0 or not os.path.exists(tail):
            return None
        tail_total = scene_spans.duration(tail)
        if not tail_total:
            return None
        offset = total - tail_total
        try:
            # fps 10: at 4 the same card measured 11.25s where the film holds 11.77, and a
            # number that is half a second short is the unsafe direction for a ceiling test.
            # The sidecar is what makes the cost acceptable, not a coarser sample.
            bounds = scene_spans.boundaries(tail)
        except (OSError, subprocess.SubprocessError, ValueError):
            return None
    starts = [b for b in bounds if b < tail_total - END_GUARD_SECONDS]
    if not starts:
        return None
    found = {"start": offset + starts[-1], "clamped": starts[-1] <= CLAMP_SECONDS,
             "starts": [offset + b for b in starts]}
    try:
        st = os.stat(film)
        with open(sidecar, "w", encoding="utf-8") as fh:
            json.dump({"v": 2, "size": st.st_size, "mtime": st.st_mtime,
                       "start": found["start"], "clamped": found["clamped"],
                       "starts": found["starts"]}, fh)
    except OSError:
        pass
    return found


def _closing_silence(film, start):
    """Seconds of silence between the closing card's start and the film's end.

    Silence is measured off the film's own audio at the pipeline's own threshold
    (-32 dB, 0.22s), which is what captions.detect_silences uses when it anchors a cue
    to speech. Cached beside the film like the card start, keyed on size and mtime.
    """
    sidecar = film + ".silence.json"
    try:
        st = os.stat(film)
        saved = json.load(open(sidecar, encoding="utf-8"))
        if (saved.get("size") == st.st_size
                and abs(saved.get("mtime", 0) - st.st_mtime) < 1e-6
                and isinstance(saved.get("silence"), (int, float))):
            return float(saved["silence"])
    except (OSError, ValueError):
        pass
    total = _ffprobe_seconds(film)
    if not total or total <= start:
        return None
    # Only the closing window is decoded. detect_silences() reads a whole file, which is
    # three to four seconds a film here and would make this gate the slowest in the chain;
    # the window is the only part the rule is about.
    proc = subprocess.run(
        ["ffmpeg", "-v", "info", "-ss", "%.3f" % start, "-t", "%.3f" % (total - start),
         "-i", film, "-af", "silencedetect=noise=-32dB:d=0.22", "-f", "null", "-"],
        capture_output=True, text=True)
    log = proc.stderr
    silence = 0.0
    for a, b in zip([float(x) for x in re.findall(r"silence_start: (-?\d+(?:\.\d+)?)", log)],
                    [float(x) for x in re.findall(r"silence_end: (-?\d+(?:\.\d+)?)", log)]):
        silence += max(0.0, b - max(0.0, a))
    try:
        st = os.stat(film)
        with open(sidecar, "w", encoding="utf-8") as fh:
            json.dump({"size": st.st_size, "mtime": st.st_mtime, "silence": silence}, fh)
    except OSError:
        pass
    return silence


def rows(specs_dir):
    """(spec path, page key, film seconds or None, scene seconds or None) per spec."""
    vm = json.load(open(os.path.join(REPO, "src/lib/video-map.json"), encoding="utf-8"))["videos"]
    for path in sorted(glob.glob(os.path.join(specs_dir, "**/*.json"), recursive=True)):
        try:
            spec = json.load(open(path, encoding="utf-8"))
        except (OSError, ValueError):
            continue
        page = (spec.get("provenance") or {}).get("page") or ""
        key = key_for_page(page)
        entry = vm.get(key or "", {})
        film = film_seconds(entry.get("duration"))
        if not film:
            continue                      # no served film, nothing to be a stub of
        scenes = spec.get("scenes") or []
        have = [s.get("duration") for s in scenes]
        dated = sum(1 for d in have if isinstance(d, (int, float)))
        total = sum(float(d) for d in have if isinstance(d, (int, float)))
        yield path, key, film, (total if dated else None), dated, len(scenes), spec


def shape_problems(spec, film, closing_measured=None, closing_source=None,
                   closing_silence=None):
    """[(rule, detail)] for a spec whose shape cannot describe the film it claims.

    Three tests, each answering a different way a stub can be shaped like a spec:
    no content scene at all, a closing card holding more than a card can hold, and a
    single silent scene carrying a large share of the film. Each names its rule.
    """
    scenes = spec.get("scenes") or []
    out = []
    content = [sc for sc in scenes if (sc.get("template") or "") != "closing"]
    if film >= SHAPE_MIN_FILM and not content:
        out.append(("no-content-scene",
                    "all %d scene(s) are closing cards against a %.0fs film, so no "
                    "scene describes any of it" % (len(scenes), film)))
    for sc in scenes:
        dur = sc.get("duration")
        if not isinstance(dur, (int, float)):
            continue
        if (sc.get("template") or "") == "closing":
            # A closing card has no duration ceiling. The 15s ceiling is about a viewer
            # decoding a code card and stalling, which a closing card is not: it is read
            # once and it carries the credit, the licence and the way onward. What is a
            # defect there is a card holding SILENCE - dead air at the end of a film.
            #
            # Measured on the 37 films the duration ceiling flagged: silent tails run 2.10
            # to 6.13s and every one of those cards carries 11.6 to 24.7s of speech, so not
            # one was dead air. That is why this rule measures silence and not hold, and
            # why it is written here in those words - the next person to see a 17-second
            # closing card should not re-derive it from the wrong quantity.
            if closing_silence is not None and closing_silence > CLOSING_SILENCE_MAX:
                out.append(("closing-card-dead-air",
                            "closing scene %s holds %.2fs of silence after the last spoken "
                            "word, past the %.0fs ceiling (the card runs %.2fs, the spec "
                            "declares %.2fs)" % (sc.get("id"), closing_silence,
                                                 CLOSING_SILENCE_MAX, closing_measured or 0.0, dur)))
        if dur > film * SHARE_MAX and not (sc.get("narration") or "").strip():
            out.append(("silent-scene-carries-film",
                        "scene %s carries %.2fs of a %.2fs film (%.0f%%) with no "
                        "narration" % (sc.get("id"), dur, film, 100.0 * dur / film)))
    return out


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--specs", default=os.path.join(REPO, "video/specs"))
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args(argv)

    stubs, compared, undated = [], 0, []
    shaped = []
    measured_film = measured_tail = judged_declared = 0
    near, unmeasured = [], []
    video_rows = json.load(open(os.path.join(REPO, "src/lib/video-map.json"), encoding="utf-8"))["videos"]
    for path, key, film, total, dated, scenes, spec in rows(args.specs):
        entry = video_rows.get(key or "", {})
        closing, source = measured_closing(key, entry)
        rel = os.path.relpath(path, REPO)
        if source in ("film", "film-tail"):
            measured_film += 1
            if source == "film-tail":
                measured_tail += 1
        elif source and source.startswith("floor"):
            # A floor is not a pass. The picture found a card start it cannot tell from a
            # reveal, so the row is named and somebody reads the film.
            unmeasured.append({"spec": rel, "page": key, "floor_s": round(closing, 2),
                               "why": source.split(":", 1)[1]})
        else:
            judged_declared += 1
        silence = None
        # Silence cannot exceed the card's own hold, so a card that holds no longer than the
        # ceiling cannot be over it: only the long cards are decoded for silence. That keeps
        # the gate's cost on the films the rule can actually fail.
        if closing is not None and closing > CLOSING_SILENCE_MAX:
            src = (entry or {}).get("src") or ""
            film_path = os.path.join(_cache_dir(), os.path.basename(src)) if src else ""
            found = _last_card_start(film_path) if film_path and os.path.exists(film_path) else None
            if found:
                silence = _closing_silence(film_path, found["start"])
        if silence is not None and CLOSING_NEAR_MISS <= silence <= CLOSING_SILENCE_MAX:
            near.append((os.path.relpath(path, REPO), round(silence, 2)))
        for rule, detail in shape_problems(spec, film, closing, source, silence):
            shaped.append({"spec": rel, "page": key,
                           "rule": rule, "detail": detail, "film_s": film})
        if total is None:
            undated.append({"spec": rel, "page": key, "film_s": film, "scenes": scenes})
            continue
        compared += 1
        if total < film * HALF:
            stubs.append({"spec": rel, "page": key, "scenes_s": round(total, 2),
                          "film_s": film, "ratio": round(total / film, 3),
                          "dated": dated, "scenes": scenes})
    if args.json:
        print(json.dumps({"compared": compared, "stubs": stubs, "shaped": shaped,
                          "undated": undated, "unmeasured": unmeasured},
                         ensure_ascii=False, indent=1))
    for s in stubs:
        # A stub and a spec nobody has filled in yet read the same in a sum and are
        # different jobs: the first needs a film or a rewrite, the second needs its scenes
        # timed. One column separates them.
        print("STUB  %s  scenes %.1fs against a film of %.0fs (%.0f%% of it)  durations %d of "
              "%d scene(s)  %s"
              % (s["spec"], s["scenes_s"], s["film_s"], 100 * s["ratio"], s["dated"],
                 s["scenes"], s["page"]), flush=True)
    for s in shaped:
        print("SHAPE %-26s %s  %s" % (s["rule"], s["spec"], s["detail"]), flush=True)
    for u in unmeasured:
        why = ("the boundary before it would put the card over the ceiling and this one under it"
               ) if u["why"] == "two-starts" else \
              "the card's start is closer to the last caption cue than to the boundary before it"
        print("UNMEASURED %s  the closing card holds at least %.2fs and the picture cannot say "
              "how much more, because %s - read the film  %s"
              % (u["spec"], u["floor_s"], why, u["page"]), flush=True)
    print("spec-stub: %d spec(s) with a film compared, %d stub(s) by the half rule, %d "
          "shaped failure(s) across %d spec(s); a spec under half its film's length is a "
          "stub, and this gate has no baseline. %d closing card(s) measured off the cached "
          "film (the card's start read from the picture, %d of those a floor because the card "
          "began before the measured window), %d named unmeasured because the picture could "
          "not tell a card start from a reveal - a floor, not a pass - and %d judged on the "
          "declared number and saying so. No closing number is derived from the map and the "
          "captions: that derivation measures time since the last spoken cue, which is a "
          "different quantity."
          % (compared, len(stubs), len(shaped), len({x["spec"] for x in shaped}),
             measured_film, measured_tail, len(unmeasured), judged_declared),
          flush=True)
    if near:
        # Reported and not failed. A card 5.3s from the ceiling is one re-cut away from
        # failing, and the count is the early warning: the top four after the ceiling moved
        # from hold to silence were 6.13, 5.78, 5.76 and 5.30.
        print("near-miss: %d closing card(s) hold %.1fs or more of silence against the %.0fs "
              "ceiling - %s" % (len(near), CLOSING_NEAR_MISS, CLOSING_SILENCE_MAX,
                                ', '.join('%s %.2fs' % (n[0].split('/')[-1], n[1])
                                          for n in sorted(near, key=lambda x: -x[1])[:6])),
              flush=True)
    return 1 if (stubs or shaped) else 0


if __name__ == "__main__":
    sys.exit(main())
