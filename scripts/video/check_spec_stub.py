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
import os
import sys

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(REPO, "scripts"))

from video.check_posters import key_for_page  # noqa: E402

HALF = 0.5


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
        yield path, key, film, (total if dated else None), dated, len(scenes)


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--specs", default=os.path.join(REPO, "video/specs"))
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args(argv)

    stubs, compared, undated = [], 0, []
    for path, key, film, total, dated, scenes in rows(args.specs):
        rel = os.path.relpath(path, REPO)
        if total is None:
            undated.append({"spec": rel, "page": key, "film_s": film, "scenes": scenes})
            continue
        compared += 1
        if total < film * HALF:
            stubs.append({"spec": rel, "page": key, "scenes_s": round(total, 2),
                          "film_s": film, "ratio": round(total / film, 3),
                          "dated": dated, "scenes": scenes})
    if args.json:
        print(json.dumps({"compared": compared, "stubs": stubs, "undated": undated},
                         ensure_ascii=False, indent=1))
    for s in stubs:
        # A stub and a spec nobody has filled in yet read the same in a sum and are
        # different jobs: the first needs a film or a rewrite, the second needs its scenes
        # timed. One column separates them.
        print("STUB  %s  scenes %.1fs against a film of %.0fs (%.0f%% of it)  durations %d of "
              "%d scene(s)  %s"
              % (s["spec"], s["scenes_s"], s["film_s"], 100 * s["ratio"], s["dated"],
                 s["scenes"], s["page"]), flush=True)
    print("spec-stub: %d spec(s) with a film compared, %d stub(s); a spec under half its "
          "film's length is a stub, and this gate has no baseline" % (compared, len(stubs)),
          flush=True)
    return 1 if stubs else 0


if __name__ == "__main__":
    sys.exit(main())
