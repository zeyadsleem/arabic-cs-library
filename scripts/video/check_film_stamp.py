#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Read the card stamp out of a film and compare it to the spec that should have drawn it.

The mux writes the closing card's identity into the container (`card_stamp` in build.py):
a hash of the card's own fields, its url, and a hash of the spec file. This reads it back
with ffprobe - no frames, no OCR, a fraction of a second per film - and answers the one
question no spec-side check can: does this film still match the spec it was cut from?

It answers that question and no other. A film whose stamp disagrees with its spec was cut
from a different spec, or the spec was edited afterwards; either way the pair is out of
step and one of them is lying to a reader. A film whose stamp agrees proves only that both
came from the same fields. **A card rendered wrong by the renderer carries a stamp that
agrees with the spec**, because the stamp is built from the fields, not from the pixels.
Reading the frame is still the only thing that catches that, and this file says so in its
own output so nobody reads a green stamp as a green frame.

The stamp also carries the hash of each delivered stream - audio and picture - and the
encoder settings that produced them. That field answers a different question from the card's: not "is this the
card the spec draws" but "is this the audio the film had". A rebuild is deterministic - the
same mix and the same encoder settings give the same bytes - so a film rebuilt after a
setting changed carries a different audio hash, and nothing else in the chain can notice,
because a film is only ever compared to itself. The hash says the audio moved; the settings
string beside it says why.

A film with no stamp says "compared nothing" and exits 2. It is not a pass: the stamp
arrived on 21 Dec and every film cut before it is unstamped. A stamp that carries no audio or
picture hash predates that field, and that stream is likewise compared to nothing.
"""
import argparse
import hashlib
import json
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)


def parse_stamp(value):
    """The stamp as the mux writes it: one line in the mp4's comment tag."""
    if not value or not value.startswith("acsl1 "):
        return None
    out = {}
    for part in value[len("acsl1 "):].split():
        if "=" in part:
            k, v = part.split("=", 1)
            out[k] = v
    return out if {"card", "spec", "url"} <= set(out) else None


def tags_of(film):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format_tags",
                          "-of", "json", film], capture_output=True, text=True)
    if out.returncode != 0:
        raise SystemExit("cannot read %s:\n%s" % (film, out.stderr[-500:]))
    tags = (json.loads(out.stdout).get("format") or {}).get("tags") or {}
    return {k.lower(): v for k, v in tags.items()}


def expected(spec_path):
    import build  # noqa: E402  the writer and the reader must agree by construction
    with open(spec_path, encoding="utf-8") as fh:
        spec = json.load(fh)
    return build.card_stamp(spec, spec_path)


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--film", required=True)
    ap.add_argument("--spec", required=True)
    args = ap.parse_args(argv)

    tags = tags_of(args.film)
    stamp = parse_stamp(tags.get("comment"))
    if stamp is None:
        print("%s: no card stamp. compared nothing. This is not a pass - the film predates "
              "the stamp, so whether it matches its spec is unknown." % os.path.basename(args.film))
        return 2
    want = expected(args.spec)
    want = parse_stamp(want["comment"]) or {}
    problems = []
    for key in ("card", "url", "spec"):
        if stamp.get(key) != want.get(key):
            problems.append("%s: film %r, spec %r" % (key, stamp.get(key), want.get(key)))
    # The audio field is not compared to the spec - the spec says nothing about audio.
    # It is compared to the film's own stream, which is what makes it a claim about the
    # bytes a viewer gets rather than about the spec that asked for them.
    import assemble  # noqa: E402
    streams = {}
    for key, settings, measure in (
            ("audio", "enc", assemble.audio_stream_sha256),
            ("video", "venc", assemble.video_stream_sha256)):
        if key not in stamp:
            streams[key] = "uncompared"
            continue
        got = measure(args.film)
        streams[key] = "ok" if got == stamp[key] else "differs"
        if streams[key] == "differs":
            problems.append("%s: film carries %r, its stream hashes to %r (encoder "
                            "settings on the stamp: %s)" % (
                                key, stamp[key], got, stamp.get(settings, "-")))
    print("%s: stamped %s, card %s, url %s, spec %s, audio %s, video %s" % (
        os.path.basename(args.film),
        "matches" if not problems else "DOES NOT MATCH",
        "ok" if stamp.get("card") == want.get("card") else "differs",
        "ok" if stamp.get("url") == want.get("url") else "differs",
        "ok" if stamp.get("spec") == want.get("spec") else "differs",
        streams["audio"], streams["video"]))
    for p in problems:
        print("  FAIL " + p)
    print("  a matching stamp proves the film and the spec came from the same fields; "
          "it does not prove the card was drawn right")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
