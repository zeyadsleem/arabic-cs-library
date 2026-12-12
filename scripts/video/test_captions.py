"""Caption timing, on the shapes that bit us.

Run from the repo root: python3 -m unittest scripts.video.test_captions
"""

import unittest

from scripts.video import captions


class OneInternalPause(unittest.TestCase):
    """A paragraph with a single pause must not starve the sentence beside it."""

    TEXT = "الجملة الأولى هنا. الجملة الثانية هنا. الجملة الثالثة هنا."

    def cues(self, pauses):
        return captions.build_cues([(0.0, 9.0, self.TEXT)], pauses)

    def test_every_sentence_gets_its_own_time(self):
        cues = self.cues([(3.0, 3.4)])
        self.assertEqual(len(cues), 3)
        for start, end, _ in cues:
            self.assertGreaterEqual(end - start, 1.1 - 1e-6)
        # Both boundaries used to snap onto the one pause, and the sentence
        # between them was left with the 1.1s floor instead of its own speech.
        self.assertGreater(cues[1][1] - cues[1][0], 2.0)

    def test_cues_stay_in_order_and_cover_the_paragraph(self):
        for pauses in ([], [(3.0, 3.4)], [(2.9, 3.1), (5.9, 6.1)]):
            cues = self.cues(pauses)
            self.assertAlmostEqual(cues[0][0], 0.0)
            self.assertAlmostEqual(cues[-1][1], 9.0)
            for before, after in zip(cues, cues[1:]):
                self.assertAlmostEqual(before[1], after[0])

    def test_no_pause_is_shared_by_two_boundaries(self):
        cues = self.cues([(3.0, 3.4)])
        self.assertNotAlmostEqual(cues[0][1], cues[1][1])


if __name__ == "__main__":
    unittest.main()


class RunTogether(unittest.TestCase):
    """Two sentences spoken without a pause must not squeeze each other."""

    TEXT = ("هذه جملة طويلة نسبيًا تشرح الفكرة الأولى بوضوح. "
            "وهذه جملة ثانية طويلة أيضًا تشرح الفكرة الثانية.")

    def test_no_cue_exceeds_the_rate_limit(self):
        cues = captions.build_cues([(0.0, 11.0, self.TEXT)], [(6.6, 7.0)])
        self.assertEqual(len(cues), 2)
        for start, end, text in cues:
            self.assertLessEqual(len(text) / (end - start), 20.0 + 1e-6)
            self.assertGreaterEqual(end - start, 1.1 - 1e-6)

    def test_a_distant_pause_does_not_move_the_boundary(self):
        # The two sentences are the same length, so the boundary belongs near the
        # middle of the span. The pause sits at 6.8, more than a second past it,
        # and snapping to it used to drag the boundary into the second sentence.
        cues = captions.build_cues([(0.0, 11.0, self.TEXT)], [(6.6, 7.0)])
        boundary = cues[0][1]
        self.assertLess(abs(boundary - 5.5), 0.6)
        self.assertGreater(abs(boundary - 6.8), 1.0)

    def test_cues_still_tile_the_paragraph(self):
        cues = captions.build_cues([(0.0, 11.0, self.TEXT)], [(6.6, 7.0)])
        self.assertAlmostEqual(cues[0][0], 0.0)
        self.assertAlmostEqual(cues[-1][1], 11.0)
        self.assertAlmostEqual(cues[0][1], cues[1][0])
