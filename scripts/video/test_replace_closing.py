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
