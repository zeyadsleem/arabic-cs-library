# -*- coding: utf-8 -*-
"""A refused card's frame is kept, so the number the gate printed can be checked again.

The cards are rendered into a work tree that is thrown away. Without the copy, a gate's number
is the only thing that survives it, and a number nobody can re-measure is a number nobody can
audit or argue with.

Run from the repo root: python3 -m unittest scripts.video.test_qc_frames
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

PAPER = (245, 239, 227)          # the theme's card paper
INK = (23, 26, 31)


def card(path, ink_row, width=1920, height=1080):
    """A card-shaped frame: paper everywhere, one row of ink from x=200 to x=1700."""
    im = Image.new("RGB", (width, height), PAPER)
    px = im.load()
    for x in range(200, 1700):
        px[x, ink_row] = INK
    im.save(path)
    return path


class PaintedFailures(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.mkdtemp(prefix="qc-frames-test-")
        # 1080-1-1070 = 9px clear, under the 24px floor
        self.failing = card(os.path.join(self.dir, "s-03-A.png"), 1070)
        # 1080-1-1020 = 59px clear, well past the floor
        self.passing = card(os.path.join(self.dir, "s-04-A.png"), 1020)

    def test_only_the_failing_card_is_listed(self):
        bad = qc.painted_failures([("s-03-A", self.failing), ("s-04-A", self.passing)])
        self.assertEqual([(n, c) for n, _, c in bad], [("s-03-A", 9)])

    def test_the_gate_and_the_runner_name_the_same_cards(self):
        cards = [("s-03-A", self.failing), ("s-04-A", self.passing)]
        problems, _ = qc.gate_painted(cards)
        self.assertEqual(len(problems), len(qc.painted_failures(cards)))
        self.assertTrue(problems[0].startswith("s-03-A:"))

    def test_an_unreadable_card_is_not_a_failure(self):
        missing = os.path.join(self.dir, "not-rendered.png")
        self.assertEqual(qc.painted_failures([("s-05-A", missing), ("s-06-A", None)]), [])


class KeepFailingCards(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.mkdtemp(prefix="qc-frames-test-")
        self.out = os.path.join(self.dir, "out")
        os.makedirs(self.out)
        self.failing = card(os.path.join(self.dir, "s-03-A.png"), 1070)
        self.passing = card(os.path.join(self.dir, "s-04-A.png"), 1020)

    def test_the_refused_frame_lands_beside_the_output(self):
        kept = build.keep_failing_cards(
            [("s-03-A", self.failing), ("s-04-A", self.passing)], self.out)
        self.assertEqual(kept, [os.path.join(self.out, "qc-frames", "s-03-A.png")])
        self.assertTrue(os.path.exists(kept[0]))
        # the kept file is the frame, not a placeholder
        self.assertEqual(os.path.getsize(kept[0]), os.path.getsize(self.failing))

    def test_the_passing_card_is_not_copied(self):
        kept = build.keep_failing_cards([("s-04-A", self.passing)], self.out)
        self.assertEqual(kept, [])
        self.assertFalse(os.path.exists(os.path.join(self.out, "qc-frames")))


if __name__ == "__main__":
    unittest.main()


# The runner may have no Pillow; say so with a count rather than failing at import.
from deps_guard import guard as _guard
_guard(__name__, ["PIL"], globals())
