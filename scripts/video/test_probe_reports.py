# -*- coding: utf-8 -*-
"""The probe must be seen to have run, on a real card, before anything trusts it.

The head-invariant probe once threw inside its async load handler, set no data-probe attribute,
and every card came back with the empty default {"fonts": {}, "overflow": []}. The gate saw an
empty payload and reported nothing, and the suite was green because it tested the gate.

Run from the repo root: python3 -m unittest scripts.video.test_probe_reports
"""

import json
import os
import tempfile
import unittest

from scripts.video import qc, render, theme


def card(work):
    html = theme.page('<div class="card"><h1>x</h1></div>', "A",
                      head_left="The OCaml Manual (دليل اللغة)",
                      head_right="Chapter 27 · The Tail Modulo Constructor (الفصل السابع والعشرون)")
    return render.render(html, os.path.join(work, "c.png"), work, "c-A")


class TheProbeIsSeenToHaveRun(unittest.TestCase):
    def test_a_rendered_card_carries_the_probe_and_the_head_rects(self):
        work = tempfile.mkdtemp(prefix="probe-")
        got = card(work)
        self.assertEqual(got.get("probe"), render.PROBE_VERSION)
        self.assertFalse(got.get("missing_probe"))
        halves = {r["half"] for r in (got.get("headRects") or [])}
        self.assertEqual(halves, {"head_left", "head_right"})
        self.assertGreater(got.get("headRow") or 0, 0)

    def test_a_probe_that_throws_is_reported_not_defaulted(self):
        work = tempfile.mkdtemp(prefix="probe-boom-")
        saved = render.PROBE_JS
        # keep the rejection listener, make the load handler throw at its first line
        render.PROBE_JS = saved.replace(
            "window.addEventListener('load', async () => {",
            "window.addEventListener('load', async () => { throw new ReferenceError("
            "'headLines is not defined');", 1)
        try:
            got = card(work)
        finally:
            render.PROBE_JS = saved
        self.assertTrue(got.get("missing_probe"))
        self.assertIn("headLines is not defined", got.get("probe_error") or "")
        problems = qc.gate_render({"c-A": got})
        self.assertTrue(any("was not checked" in p and "headLines" in p for p in problems), problems)


if __name__ == "__main__":
    unittest.main()


# The runner may have no ffmpeg; say so with a count rather than failing or vanishing.
from deps_guard import guard as _guard
_guard(__name__, ["chrome", "ffmpeg"], globals())
