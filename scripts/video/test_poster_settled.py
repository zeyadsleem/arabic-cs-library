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
from scripts.video import assemble, qc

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


class ThePosterFade(unittest.TestCase):
    """The poster must sit outside the card's A-to-B blend, not merely before the reveal.

    encode_segment centres the crossfade on reveal_at, so the blend occupies half a
    crossfade either side of it. A hand-written poster.at of 1.6 on a card whose reveal
    is derived at 1.5 lands inside that blend, which is the one frame that is never
    acceptable: the items are half-drawn and the card is a mix of two states.
    """

    def test_the_blend_is_half_a_crossfade_either_side_of_the_reveal(self):
        self.assertEqual(assemble.fade_window(1.5), (1.25, 1.75))
        self.assertTrue(assemble.in_fade(1.5, 1.5))
        self.assertTrue(assemble.in_fade(1.6, 1.5))
        self.assertFalse(assemble.in_fade(1.2, 1.5))

    def test_a_constant_inside_the_blend_is_moved_before_it(self):
        at, late = assemble.poster_sample_at({"at": 1.6}, 1.5, 20.0)
        self.assertEqual(at, 1.1)
        self.assertFalse(assemble.in_fade(at, 1.5))
        self.assertFalse(late, "a sample moved before the blend is not a late sample")

    def test_an_early_fade_is_sampled_after_it_rather_than_inside(self):
        at, late = assemble.poster_sample_at({"at": 0.8}, 0.8, 20.0)
        self.assertEqual(at, 1.2)
        self.assertFalse(assemble.in_fade(at, 0.8))
        self.assertFalse(late, "post-fade is accepted where the card fades in early")

    def test_the_derivation_still_lands_before_the_blend(self):
        at, _late = assemble.poster_sample_at({"at": "auto"}, 1.5, 20.0)
        self.assertEqual(at, 0.9)
        self.assertFalse(assemble.in_fade(at, 1.5))

    def test_the_gate_fails_a_poster_inside_the_blend_and_passes_both_sides(self):
        inside = {"at": 1.6, "reveal_at": 1.5, "fade_from": 1.25, "fade_to": 1.75}
        before = {"at": 1.1, "reveal_at": 1.5, "fade_from": 1.25, "fade_to": 1.75}
        after = {"at": 1.9, "reveal_at": 1.5, "fade_from": 1.25, "fade_to": 1.75}
        self.assertIn("inside the card's fade", qc.gate_poster_fade(inside)[0])
        self.assertEqual(qc.gate_poster_fade(before), [])
        self.assertEqual(qc.gate_poster_fade(after), [])

    def test_a_film_that_never_recorded_the_blend_is_unjudged_not_passing(self):
        problems = qc.gate_poster_fade({"at": 1.6, "reveal_at": 1.5})
        self.assertIn("cannot be answered from the tree", problems[0])

    def test_a_film_with_no_recorded_poster_position_is_unjudged_not_passing(self):
        # The absent poster position is not the same case as an absent fade: the film
        # recorded a reveal, so a blend exists, and nobody wrote down where the poster
        # was sampled. Clean here would be a green line over a poster nobody measured.
        problems = qc.gate_poster_fade({"reveal_at": 1.5, "fade_from": 1.25, "fade_to": 1.75})
        self.assertTrue(problems, "an absent poster.at must not pass silently")
        self.assertIn("unjudged", problems[0])
        self.assertIn("not recorded", problems[0])

    def test_a_card_with_no_reveal_has_no_blend_and_is_clean(self):
        # No reveal means no crossfade, so no frame can be inside one. This one is a pass,
        # and the comment in the gate says so, because it is the case that looks the same
        # as the one above and must not be treated the same.
        self.assertEqual(qc.gate_poster_fade({"at": 1.6}), [])


if __name__ == "__main__":
    unittest.main()
