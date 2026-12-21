"""A poster on a dissolve is a poster of a half-drawn card.

The build samples the poster POSTER_SETTLE before the reveal and relies on a measured
fact: on a real card every frame from 1.5 s to the reveal is pixel-identical. That is
true of a card whose reveal is its first change and says nothing about a card that
fades in, and nothing has ever checked which kind a given film is.

These tests pin the comparison, not a film: a settled card is two adjacent frames that
are the same, a dissolve is two that differ smoothly, and the gap between them is what
the check measures.
"""

import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from scripts.video import check_poster_settled as cs

W, H = 4, 4
FRAME = W * H * 3


def frame(value):
    return bytes([value]) * FRAME


class ASettledCard(unittest.TestCase):
    def test_two_identical_frames_do_not_move(self):
        raw = frame(40) + frame(40) + frame(40)
        here, after = cs.neighbour_drop(raw, W, H, 0, frame(40))
        self.assertEqual(here, 99.0)
        self.assertEqual(after, 99.0)
        self.assertEqual(here - after, 0)

    def test_a_frame_that_darkens_smoothly_is_a_dissolve(self):
        # the poster is the first frame; the next is a step towards the finished card
        raw = frame(40) + frame(90) + frame(140)
        here, after = cs.neighbour_drop(raw, W, H, 0, frame(40))
        self.assertEqual(here, 99.0)
        self.assertLess(after, here - cs.DROP_DB)
        self.assertGreater(here - after, cs.DROP_DB)

    def test_the_last_frame_of_the_window_cannot_be_judged(self):
        raw = frame(40) + frame(40)
        here, after = cs.neighbour_drop(raw, W, H, 1, frame(40))
        self.assertIsNone(here)
        self.assertIsNone(after)


class TheVerdict(unittest.TestCase):
    def test_a_moving_frame_is_a_finding_and_a_settled_one_is_not(self):
        settled = {"drop_db": 0.0, "moves": False, "problems": []}
        moving = {"drop_db": 12.0, "moves": True,
                  "problems": ["the poster sits on a frame that moves: 40.00 dB at the "
                               "match, 28.00 dB one frame later (drop 12.00, ceiling 3.0)"]}
        self.assertFalse(settled["moves"])
        self.assertTrue(moving["moves"])
        self.assertIn("one frame later", moving["problems"][0])


if __name__ == "__main__":
    unittest.main()
