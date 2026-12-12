"""Where a caption boundary is allowed to move, and how far.

Run from the repo root: python3 -m unittest scripts.video.test_caption_snap
"""

import unittest

from scripts.video import captions


class SnapWindow(unittest.TestCase):
    def setUp(self):
        # The shape hono/agents p05 reported: three sentences, the last one 58
        # characters, inside a 23.04-second paragraph.
        self.start, self.end = 78.0, 101.04
        self.text = " ".join(["أ" * 120 + ".", "ب" * 100 + ".", "ج" * 58 + "."])
        self.cue = (self.start, self.end, self.text)

    def cues(self, pauses):
        return captions.build_cues([self.cue], pauses, min_cue=1.1, max_cps=24.0)

    def proportional(self):
        return self.cues([])

    def test_a_pause_1_5s_past_the_boundary_is_ignored(self):
        # The window used to scale with the span: max(1.2, 0.35 * 23.04) = 8.06s
        # reached this pause and dragged the boundary with it. The rate floor
        # held the sentence's time, but the caption still appeared late over
        # speech that had moved on.
        target = self.proportional()[2][0]
        far = [(target + 1.5, target + 2.0)]
        self.assertEqual(self.cues(far), self.proportional())

    def test_a_pause_inside_the_window_is_still_used(self):
        target = self.proportional()[2][0]
        near = [(target + 0.3, target + 0.7)]
        moved = self.cues(near)[2][0]
        self.assertAlmostEqual(moved, target + 0.5, places=2)

    def test_a_4_7s_pause_cannot_squeeze_the_last_sentence(self):
        # The reported case: the nearest pause 4.7s from the target. Whatever
        # the window, the layout may not hand the sentence less than its own
        # characters at the ceiling.
        target = self.proportional()[2][0]
        far = [(target + 4.7, target + 5.2)]
        start, end, _ = self.cues(far)[2]
        self.assertLessEqual(58 / (end - start), 24.0)

    def test_the_window_does_not_grow_with_the_paragraph(self):
        self.assertEqual(captions.SNAP_WINDOW, 1.0)
        self.assertLess(captions.SNAP_WINDOW, 23.04 * 0.35)


if __name__ == "__main__":
    unittest.main()
