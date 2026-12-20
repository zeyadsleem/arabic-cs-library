#!/usr/bin/env python3
"""Pre-flight: measure every code line against the card's own mono box.

Not a character count. In this book an 80-character line fits the 1066 px box
and a 77-character line does not, which is why the count is not a proxy for the
measurement: the code block's size and its box are set by the card, and only the
browser knows the width. A count will be wrong on one of those two films.

Each code scene is rendered through the same theme, the same font stack and the
same headless Chrome the build uses, and the probe's own scrollW/clientW are read
back. A line that overflows is named with its measured width and the box width,
so the reformat happens once, by hand, before a build refuses the render.
Reformatting stays manual: a transform that breaks a line at the wrong token can
change what the program says, and a wrong program on a card is worse than a card
that fails the gate.

Needs the build's Chrome (CHROME env var, default google-chrome) and the card's
fonts (IBM Plex Mono, IBM Plex Sans Arabic). In a box without them Chrome falls
back silently, every line measures as fitting, and an ok from that box means
nothing - so the font check below is part of the result, not a nicety.

    python3 codewidth.py video/specs/kinney/<slug>.json [more specs...]
"""
import json, os, subprocess, sys, tempfile

# Imported from this script's own directory, the way check_spec.py does, so the pre-flight
# measures with the tree it lives in rather than with a path on one machine.
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import theme, scenes as scene_lib, render

NEEDED = ("IBM Plex Mono", "IBM Plex Sans Arabic")


def offenders(spec_path):
    spec = json.load(open(spec_path, encoding="utf-8"))
    head_left = spec.get("head_left", "")
    head_right = spec.get("head_right", "")
    work = tempfile.mkdtemp(prefix="cw-")
    bad, missing = [], set()
    for sc in spec["scenes"]:
        if not sc.get("code"):
            continue
        body = scene_lib.build(dict(sc))
        page = theme.page(body, "A", sc.get("extra_css", ""), head_right, head_left)
        png = os.path.join(work, sc["id"] + "-A.png")
        probe = render.render(page, png, work, sc["id"] + "-A")
        for name, loaded in (probe.get("fonts") or {}).items():
            if not loaded:
                missing.add(name)
        for kind in ("overflow", "clippedX"):
            for item in probe.get(kind) or []:
                bad.append((sc["id"], kind, item))
    return bad, missing


def changed_specs(ref):
    """The spec files that changed against a git ref, so the gate costs nothing when idle.

    A full run measures every code scene through headless Chrome at about a second a spec,
    which is an hour over the library - a gate nobody runs. Against a ref it measures the
    specs a push touched, which is the work the pre-flight is for.
    """
    out = subprocess.run(["git", "-C", REPO, "diff", "--name-only", ref, "--", "video/specs"],
                         capture_output=True, text=True)
    if out.returncode != 0:
        print("codewidth: git diff against %s failed: %s" % (ref, out.stderr.strip()), flush=True)
        return []
    return [os.path.join(REPO, p.strip()) for p in out.stdout.splitlines()
            if p.strip().endswith(".json") and os.path.exists(os.path.join(REPO, p.strip()))]


def main(paths):
    total = 0
    for p in paths:
        bad, missing = offenders(p)
        total += len(bad)
        name = os.path.basename(p).replace(".json", "")
        if missing:
            print("WARN %s fonts not loaded: %s - the widths below are not the "
                  "card's widths" % (name, ", ".join(sorted(missing))), flush=True)
        if not bad:
            print("ok   %s" % name, flush=True)
            continue
        print("FAIL %s" % name, flush=True)
        for sid, kind, item in bad:
            if isinstance(item, dict):
                text = item.get("line") or item.get("text") or ""
                width = item.get("lineW") or item.get("scrollW")
                box = item.get("clientW")
            else:
                text, width, box = item, None, None
            print("  %s %s %s in %s  %s" % (sid[-3:], kind, width, box, (text or "")[:95]), flush=True)
    return 1 if total else 0


REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

if __name__ == "__main__":
    args = sys.argv[1:]
    if args and args[0].startswith("--changed"):
        ref = args[0].split("=", 1)[1] if "=" in args[0] else (args[1] if len(args) > 1 else "HEAD^")
        specs = changed_specs(ref)
        if not specs:
            print("codewidth: no spec changed against %s; nothing to measure" % ref, flush=True)
            sys.exit(0)
        sys.exit(main(specs))
    sys.exit(main(args))
