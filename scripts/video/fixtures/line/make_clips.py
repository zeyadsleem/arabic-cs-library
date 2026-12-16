# -*- coding: utf-8 -*-
"""Synthetic narration clips for the line fixture.

Not speech: a steady tone at -14 LUFS-ish after a short lead of silence, one file
per scene, named after the scene id the way narrate.py names them. It exists so the
line's audio, caption and mux stages run end to end without a TTS key and without
touching any lesson's narration. The clips are a fixture; the videos they produce
are fixture videos and the fixture says so.
"""

import json
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))


def clip_seconds(narration):
    words = max(1, len((narration or "").split()))
    return round(max(3.0, words * 0.45 + 1.2), 2)


def main(argv):
    out = argv[0] if argv else os.path.join(HERE, "audio")
    for name in ("spec-a.json", "spec-b.json", "spec-broken.json"):
        spec = json.load(open(os.path.join(HERE, name), encoding="utf-8"))
        target = os.path.join(out, name.replace(".json", ""))
        os.makedirs(target, exist_ok=True)
        for scene in spec["scenes"]:
            seconds = clip_seconds(scene.get("narration"))
            path = os.path.join(target, scene["id"] + ".wav")
            subprocess.run(
                ["ffmpeg", "-y", "-v", "error",
                 "-f", "lavfi", "-i", "sine=frequency=196:duration=%.2f" % seconds,
                 "-af", "volume=0.22,adelay=350:all=1", "-ar", "24000", "-ac", "1", path],
                check=True)
            print("clip", path, "%.2fs" % seconds)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
