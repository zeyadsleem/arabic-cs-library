# -*- coding: utf-8 -*-
"""The running head's invariant is that its halves never intersect, not that it holds one line.

Wrap mode deliberately puts the book name on its own second line with the chapter head whole
beside it, so "one line" refuses the card the layout exists to produce. The relaxation is held
by two guards - a three-line cap and no break inside a parenthetical pair - and by a refusal for
a chapter head wider than the row it sits in, which the flex layout would otherwise answer by
giving the book name a zero-width column and painting it over the head.

Run from the repo root: python3 -m unittest scripts.video.test_head_invariant
"""

import os
import tempfile
import unittest

try:
    from PIL import Image
except ImportError:  # the runner may have no Pillow
    # The guard at the end of this file prints the count and skips the module.
    Image = None

from scripts.video import build, qc

PAPER = (245, 239, 227)
INK = (23, 26, 31)


def probe(left, right, row=1728, lines=(), broken=None, row_lines=None):
    """A probe payload shaped like the page's, for one card."""
    halves = [{"half": "head_left", "left": left[0], "right": left[1],
               "top": 56, "bottom": 56 + left[2], "width": left[1] - left[0]},
              {"half": "head_right", "left": right[0], "right": right[1],
               "top": 56, "bottom": 56 + right[2], "width": right[1] - right[0]}]
    head_lines = []
    for i, n in enumerate(lines):
        head_lines.append({"text": "The OCaml Manual (دليل اللغة)", "lines": n,
                           "pitch": 30, "half": "head_left",
                           "broken": (broken or []) if i == 0 else []})
    return {"headRects": halves, "headRow": row, "headLines": head_lines}


def card(path, ink_row):
    im = Image.new("RGB", (1920, 1080), PAPER)
    px = im.load()
    for x in range(200, 1700):
        px[x, ink_row] = INK
    im.save(path)
    return path


class HeadHalves(unittest.TestCase):
    def test_halves_painted_over_each_other_fail(self):
        # the builder's frame 1: the book name's column collapsed to zero
        # RTL: head_left (the book name) sits at the right edge, head_right at the left
        p = probe(left=(1000, 1359, 30), right=(96, 1045, 30))
        found = qc.gate_render({"s-01-A": p})
        self.assertEqual(len(found), 1)
        self.assertIn("painted over each other", found[0])
        self.assertIn("1000-1359", found[0])
        self.assertIn("96-1045", found[0])

    def test_a_wrapped_book_name_beside_a_whole_head_passes(self):
        # two lines, own column, clear of the chapter head: what wrap mode is for
        p = probe(left=(1400, 1728, 60), right=(96, 900, 30), lines=(2,))
        self.assertEqual(qc.gate_render({"s-01-A": p}), [])

    def test_a_chapter_head_wider_than_the_row_fails(self):
        p = probe(left=(1900, 1920, 30), right=(96, 1896, 30), row=1728)
        found = qc.gate_render({"s-01-A": p})
        self.assertEqual(len(found), 1)
        self.assertIn("1800px wide in a 1728px row", found[0])

    def test_three_lines_pass_and_four_fail(self):
        three = probe(left=(1400, 1728, 90), right=(96, 900, 30), lines=(3,))
        self.assertEqual(qc.gate_render({"s-01-A": three}), [])
        four = probe(left=(1400, 1728, 120), right=(96, 900, 30), lines=(4,))
        found = qc.gate_render({"s-01-A": four})
        self.assertEqual(len(found), 1)
        self.assertIn("takes 4 lines", found[0])

    def test_a_line_that_breaks_inside_a_paren_pair_fails(self):
        p = probe(left=(1400, 1728, 60), right=(96, 900, 30), lines=(2,),
                  broken=["The OCaml Manual (دليل اللغة"])
        found = qc.gate_render({"s-01-A": p})
        self.assertEqual(len(found), 1)
        self.assertIn("parenthetical pair", found[0])


class PaintedNamesTheHead(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.mkdtemp(prefix="head-painted-")
        self.png = card(os.path.join(self.dir, "s-03-A.png"), 1070)

    def test_a_wrapped_head_is_named_in_the_painted_failure(self):
        problems, _ = qc.gate_painted([("s-03-A", self.png)],
                                      heads={"s-03-A": {"lines": 2, "pitch": 30}})
        self.assertEqual(len(problems), 1)
        self.assertIn("wrapped to 2 lines", problems[0])
        self.assertIn("band grew 30px", problems[0])
        self.assertIn("9px clear", problems[0])

    def test_no_head_note_when_the_head_did_not_wrap(self):
        problems, _ = qc.gate_painted([("s-03-A", self.png)],
                                      heads={"s-03-A": {"lines": 1, "pitch": 30}})
        self.assertNotIn("wrapped", problems[0])


class TheRunnerPassesTheHeadThrough(unittest.TestCase):
    def test_build_hands_the_gate_the_worst_head_per_card(self):
        # the wiring, not the verdict: a card whose probe wrapped must reach the gate with it
        with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "build.py"),
                  encoding="utf-8") as fh:
            src = fh.read()
        self.assertIn("qc.gate_painted(cards, heads=heads)", src)


if __name__ == "__main__":
    unittest.main()


# The runner may have no Pillow; say so with a count rather than failing at import.
from deps_guard import guard as _guard
_guard(__name__, ["PIL"], globals())
