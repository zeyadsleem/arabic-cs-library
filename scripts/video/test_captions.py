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


class SlowSentenceThenShort(unittest.TestCase):
    """The agentic-coding p06 shape: one sentence read far slower than its share.

    Measured on missing-semester/agentic-coding p06: three sentences of 92, 27
    and 60 characters, sentence one at 8.8 chars/sec (10.5s against a share of
    8.74s), sentence two 1.9s and sentence three 3.2s. The boundary after the
    short sentence two sat 1.8s from its real pause and the window its own share
    allowed was 1.06s, so it stayed at the proportional estimate: cue 18 took the
    1.1s floor at 24.5 chars/sec and cue 19 appeared while sentence two was still
    being spoken. The boundary now reaches the pause, which is legal and which
    leaves every later sentence its own floor.
    """

    S1 = "ا" * 91 + "."
    S2 = "ب" * 26 + "."
    S3 = "ج" * 59 + "."
    TEXT = f"{S1} {S2} {S3}"
    PAUSES = [(10.3, 10.7), (12.3, 12.5)]

    def setUp(self):
        self.cues = captions.build_cues([(0.0, 15.6, self.TEXT)], self.PAUSES)

    def test_the_short_sentence_keeps_its_own_speech(self):
        self.assertEqual(len(self.cues), 3)
        start, end, _ = self.cues[1]
        self.assertGreater(end - start, 1.7)
        self.assertLess(len(self.cues[1][2]) / (end - start), 24.0)

    def test_the_boundary_lands_in_the_pause_not_on_the_estimate(self):
        self.assertAlmostEqual(self.cues[1][1], 12.4, places=2)

    def test_the_cues_still_cover_the_paragraph(self):
        self.assertAlmostEqual(self.cues[0][0], 0.0)
        self.assertAlmostEqual(self.cues[-1][1], 15.6)
        for before, after in zip(self.cues, self.cues[1:]):
            self.assertAlmostEqual(before[1], after[0])

    def test_a_boundary_off_any_pause_is_reported(self):
        # With no pauses at all there is nothing to snap to, and the note says so
        # rather than the gate failing a cue that is merely unaligned.
        cues = captions.build_cues([(0.0, 15.6, self.TEXT)], [])
        notes = captions.boundary_notes(cues, [(0.0, 0.3)])
        self.assertTrue(notes)
        self.assertIn("away from any measured pause", notes[0])

    def test_a_boundary_inside_a_pause_is_not_reported(self):
        self.assertEqual(captions.boundary_notes(self.cues, self.PAUSES), [])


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


class NumericRuns(unittest.TestCase):
    """A numeric run in an RTL cue reads backwards unless it is isolated."""

    def test_a_comma_list_is_isolated(self):
        out = captions.to_vtt([(0.0, 2.0, "القيم [10, 20, 30] في السجل")])
        self.assertIn("\u206610, 20, 30\u2069", out)

    def test_a_range_is_isolated(self):
        out = captions.to_srt([(0.0, 2.0, "بين 10-20 عنصرًا")])
        self.assertIn("\u206610-20\u2069", out)

    def test_a_signed_pair_keeps_its_sign_inside_the_isolate(self):
        out = captions.to_vtt([(0.0, 2.0, "من (0,0) إلى (-1,1)")])
        self.assertIn("\u2066-1,1\u2069", out)

    def test_a_version_number_is_left_alone(self):
        out = captions.to_vtt([(0.0, 2.0, "بايثون 3.11 أسرع")])
        self.assertNotIn("\u2066", out)

    def test_text_without_numbers_is_unchanged(self):
        cue = (0.0, 2.0, "لا أرقام هنا")
        self.assertEqual(captions.to_vtt([cue]).split("\n")[4], "لا أرقام هنا")
