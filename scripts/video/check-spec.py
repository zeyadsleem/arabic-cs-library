# -*- coding: utf-8 -*-
"""Check a spec's text before you render or mux anything.

    python3 scripts/video/check-spec.py video/specs/mit-6100l/lecture-08.json
    python3 scripts/video/check-spec.py video/specs/**/*.json --heads

Runs the same rules the build's render gate runs, so a defect is caught on the
spec instead of on a rendered card that then has to be thrown away:

  text    an Arabic letter glued to a Latin token, a backtick in an item, box
          drawing in a code card, two Latin phrases that would swap, a number
          range, a digit pair separated by punctuation, a '?' in a bilingual head.
          Costs nothing: no browser, no ffmpeg.
  --heads a running head that wraps to a second line. This one needs a browser,
          because wrapping depends on the fonts and the width, so it is opt-in
          and costs one Chrome run per spec.

Exit status is 1 when anything is wrong, so a worker can gate on it.
"""

from __future__ import annotations

import argparse
import json
import os
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import qc        # noqa: E402
import render    # noqa: E402
import theme     # noqa: E402


def check_heads(spec, workdir, name):
    """Render just the running head and count its lines."""
    html = theme.page(
        '<div class="zone"></div>', "B",
        head_left=spec.get("head_left") or theme.DEFAULT_HEAD_LEFT,
        head_right=spec.get("head_right") or theme.DEFAULT_HEAD_RIGHT)
    probe = render.render(html, os.path.join(workdir, f"{name}-head.png"), workdir,
                          f"{name}-head")
    return [f"the running head wraps to {h.get('lines')} lines -> {h.get('text')!r}"
            for h in probe.get("headLines") or []]


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("specs", nargs="+", help="one or more spec files")
    ap.add_argument("--heads", action="store_true",
                    help="also render the running head and fail if it wraps (needs Chrome)")
    args = ap.parse_args(argv)

    problems, checked = {}, 0
    workdir = None
    for path in args.specs:
        try:
            spec = json.load(open(path, encoding="utf-8"))
        except (OSError, ValueError) as exc:
            problems[path] = [f"cannot read the spec: {exc}"]
            continue
        found = list(qc.gate_text(spec))
        if args.heads:
            workdir = workdir or tempfile.mkdtemp(prefix="check-spec-")
            found += check_heads(spec, workdir, os.path.basename(path).replace(".json", ""))
        checked += 1
        if found:
            problems[path] = found

    for path, found in problems.items():
        print(f"{path}")
        for line in found:
            print(f"  - {line}")
    print(f"{checked} spec(s) checked, {len(problems)} with problems")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
