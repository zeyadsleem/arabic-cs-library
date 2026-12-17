#!/usr/bin/env python3
"""Posters are the frame before the reveal, and this says so outside a build.

The build's own poster gate runs in its gates stage, so `npm run content` cannot
see a poster at all: a poster can be wrong on a live page and no push will ever
say so. This is the chain-level check that closes that hole, and it needs no clip.

The rule, ruled on 17 Dec by looking at both card states at both sizes: the reveal
adds text, text does not survive the reduction to a thumbnail, so a poster sampled
at or after the reveal shows the card's finished state reduced to grey lines under
a title that still reads. The poster belongs before it.

What it can judge is small and it says so: a scene is judged only when the spec
carries both a numeric poster.at and a numeric reveal_at. Most specs carry
reveal_at "auto", whose moment is resolved by the renderer at build time, so those
scenes are counted and named as unseen rather than passed in silence.
"""

import json
import os
import sys

SPECS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "video", "specs")


def numeric(value):
    if isinstance(value, bool):
        return None
    if isinstance(value, (int, float)):
        return float(value)
    return None


def main():
    report_only = "--report" in sys.argv[1:]
    findings = []
    judged = 0
    no_at = 0
    auto_reveal = 0
    no_scene = 0
    specs = 0
    for root, _dirs, files in os.walk(SPECS):
        for name in sorted(files):
            if not name.endswith(".json"):
                continue
            path = os.path.join(root, name)
            try:
                spec = json.load(open(path, encoding="utf-8"))
            except (OSError, ValueError):
                continue
            scenes = spec.get("scenes") or []
            if not scenes:
                continue
            specs += 1
            cfg = spec.get("poster") or {}
            at = numeric(cfg.get("at"))
            index = cfg.get("scene", 0)
            if not isinstance(index, int) or index >= len(scenes):
                no_scene += 1
                continue
            scene = scenes[index]
            if at is None:
                no_at += 1
                continue
            reveal = numeric(scene.get("reveal_at"))
            if reveal is None:
                auto_reveal += 1
                continue
            judged += 1
            if at >= reveal:
                findings.append(
                    f"{os.path.relpath(path, SPECS)}: poster.at {at:g}s is at or after the "
                    f"reveal at {reveal:g}s in scene {index} ({scene.get('id')}) - the poster "
                    f"shows the card's finished state, which reduces to unreadable text at "
                    f"thumbnail size. Drop poster.at and let the build derive it, or move it "
                    f"before the reveal.")

    for line in findings:
        print(f"  - {line}")
    print(f"poster-before-reveal: {judged} scene(s) judged, {len(findings)} at or after the "
          f"reveal; {auto_reveal} scene(s) not judged because reveal_at is auto, "
          f"{no_at} because poster.at is derived, {no_scene} because the poster scene is out "
          f"of range; {specs} spec(s) read.")
    if not judged:
        print("This check judges nothing today. No spec carries both a numeric poster.at and "
              "a numeric reveal_at, because the twenty that did were fixed by deleting the "
              "number, so a green line here means the next hand-written poster.at will be "
              "caught - not that the library's posters were checked.")
    if findings:
        print("A poster sampled at or after the reveal is a fault; the counts above are not "
              "coverage of the library.")
        if report_only:
            print("--report: counted, not failed. Twenty hand-written poster.at values sit at "
                  "or after their reveal and are a wave's work, not a push's.")
            return 0
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
