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


class LatePauseInALongParagraph(unittest.TestCase):
    """The p08 shape: a paragraph whose only real pause sits late in a long
    first sentence, which split_sentences has to cut at a comma.

    Measured on backend-first-principles/path scene p08: 18.6s of audio, pauses
    at 10.6-11.2s and 12.2-12.5s, and the boundary snapped onto the first of
    them, six seconds past its proportional target. The 62-character sentence
    after it was left 1.42s, 45.6 chars/sec, which the captions gate refuses at
    24. The floor of 1.1s that fixed the crafting-interpreters case does not
    bound this one, because the boundary is legal and only the cue after it is
    starved.
    """

    TEXT = ("والثالث أن الطريق طويل بثلاث مراحل لا بدرس واحد، وأن المرحلة "
            "الثالثة ليست ترفًا، بل هي الاختبار الحقيقي لما قبلها. في نهاية "
            "الطريق، إن استوعبت المفاهيم وبنيت المشاريع، تستطيع أن تسمّي نفسك "
            "مهندس خلفية.")
    SPAN = 18.6
    PAUSES = [(10.604, 11.226), (12.214, 12.465)]

    def setUp(self):
        self.cues = captions.build_cues([(0.0, self.SPAN, self.TEXT)], self.PAUSES)

    def test_no_cue_is_faster_than_the_gate_allows(self):
        for i, (start, end, text) in enumerate(self.cues, start=1):
            cps = len(text) / max(end - start, 0.001)
            self.assertLessEqual(cps, 24.0,
                                 f"cue {i} runs {cps:.1f} chars/sec: {text!r}")

    def test_every_cue_keeps_most_of_its_own_share(self):
        sentences = captions.split_sentences(self.TEXT)
        total = sum(len(s) for s in sentences)
        self.assertGreater(len(sentences), 2)
        self.assertEqual(len(self.cues), len(sentences))
        for sentence, (start, end, _) in zip(sentences, self.cues):
            share = self.SPAN * len(sentence) / total
            self.assertGreaterEqual(end - start, 0.6 * share - 1e-6,
                                    f"cue for {sentence!r} got {end - start:.2f}s "
                                    f"of its {share:.2f}s share")

    def test_cues_stay_in_order_and_cover_the_paragraph(self):
        self.assertAlmostEqual(self.cues[0][0], 0.0)
        self.assertAlmostEqual(self.cues[-1][1], self.SPAN)
        for before, after in zip(self.cues, self.cues[1:]):
            self.assertAlmostEqual(before[1], after[0])


if __name__ == "__main__":
    unittest.main()
