"""The splice budgets from the source timeline, not three rounded time spans."""
from fractions import Fraction as F
import unittest
from unittest.mock import patch

from scripts.video import replace_closing as splice


class FrameBudget(unittest.TestCase):
    def setUp(self):
        # A decode-order packet before the key at 30 is presented after it.
        # The key at 10 is safe. The source's tail has no packet-count slack.
        self.pts = list(range(90))
        self.pts[29:32] = [31, 30, 29]
        self.packets = [(p, p in (0, 10, 30)) for p in self.pts]

    def test_uses_earlier_clean_boundary_and_one_budget(self):
        plan = splice.plan_splice(self.packets, F(1, 30), F(30), F(151, 100))
        self.assertEqual((plan.head, plan.bridge, plan.card), (10, 35, 45))
        self.assertEqual(plan.frames, 90)

    def test_forced_safe_keyframe_has_no_bridge(self):
        plan = splice.plan_splice(self.packets, F(1, 30), F(30), F(1, 3), forced=True)
        self.assertEqual((plan.head, plan.bridge, plan.card), (10, 0, 80))

    def test_forced_time_without_keyframe_is_rejected(self):
        with self.assertRaisesRegex(ValueError, 'forced closing start'):
            splice.plan_splice(self.packets, F(1, 30), F(30), F(3, 2), forced=True)

    def test_duplicate_pts_on_boundary_forces_earlier_key(self):
        packets = [(p, p in (0, 10, 30)) for p in range(90)]
        packets[29] = (30, False)
        plan = splice.plan_splice(packets, F(1, 30), F(30), F(3, 2))
        self.assertEqual((plan.head, plan.bridge, plan.card), (10, 35, 45))

    def test_one_extra_frame_fails(self):
        with patch.object(splice, 'frame_count', return_value=91):
            with self.assertRaisesRegex(SystemExit, '91 video frames, expected exactly 90'):
                splice.assert_frames('test.mp4', 90)


if __name__ == '__main__':
    unittest.main()


class TheCutRefusesRatherThanGuesses(unittest.TestCase):
    """No measurement, no verdict, no cut.

    The anchor used to fall back to the served audio's pauses, which cut 4.976s and
    6.795s late on two films; the spec's arithmetic has been wrong in three
    directions on three books. Both are gone. A film whose closing card cannot be
    located is refused here, and check_stale_card reports the same film unjudged.
    """

    def test_a_measured_card_is_cut_on_the_measurement(self):
        from scripts.video import replace_closing
        start, anchor = replace_closing.choose_anchor(
            "film.mp4", measure=lambda p: {"start": 158.56, "earlier": [], "note": "ok"})
        self.assertEqual(start, 158.56)
        self.assertEqual(anchor, "picture")

    def test_a_film_with_no_locatable_card_is_refused(self):
        from scripts.video import replace_closing
        with self.assertRaises(SystemExit) as caught:
            replace_closing.choose_anchor(
                "film.mp4", measure=lambda p: {"start": None, "earlier": [],
                                               "note": "no plateau of 0.5s or more"})
        self.assertIn("no measurement, no verdict, no cut", str(caught.exception).lower())
        self.assertIn("no plateau", str(caught.exception))

    def test_a_film_already_showing_two_cards_is_refused(self):
        from scripts.video import replace_closing
        earlier = [(0.0, 1.0, 1.0, True)]
        with self.assertRaises(SystemExit) as caught:
            replace_closing.choose_anchor(
                "film.mp4", measure=lambda p: {"start": 100.0, "earlier": earlier,
                                               "note": "two cards"})
        self.assertIn("rebuild the film from its spec", str(caught.exception))

    def test_a_forced_start_is_taken_as_given(self):
        from scripts.video import replace_closing
        start, anchor = replace_closing.choose_anchor(
            "film.mp4", forced_start=120.5,
            measure=lambda p: {"start": 158.56, "earlier": [], "note": "ok"})
        self.assertEqual((start, anchor), (120.5, "forced"))
