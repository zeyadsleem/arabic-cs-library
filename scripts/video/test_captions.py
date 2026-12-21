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
        # Two cues, not three: a boundary now needs a measured pause, and this
        # paragraph has one. Both boundaries used to snap onto it; the rule that
        # replaced the snap is stricter, not looser - the second sentence keeps
        # its speech because the track is not broken where the voice does not
        # stop. What the old assertion protected, no cue starved by a shared
        # boundary, is asserted below on the cue that remains.
        cues = self.cues([(3.0, 3.4)])
        self.assertEqual(len(cues), 2)
        for start, end, _ in cues:
            self.assertGreaterEqual(end - start, 1.1 - 1e-6)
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
        self.assertGreater(len(sentences), 2)
        # The comma split inside sentence one now merges back: its boundary was
        # an estimate in the middle of a sentence, and merge_mid_sentence moves
        # it to the sentence's end where the voice pauses. So the cues number
        # fewer than the parts, and every cue covers a whole sentence.
        self.assertLessEqual(len(self.cues), len(sentences))
        for start, end, text in self.cues:
            self.assertGreaterEqual(end - start, 1.1 - 1e-6,
                                    f"cue {text!r} got {end - start:.2f}s")

    def test_no_cue_ends_inside_a_sentence_off_a_pause(self):
        for i, (start, end, text) in enumerate(self.cues, start=1):
            if captions.ends_sentence(text):
                continue
            self.assertTrue(
                captions.on_pause(end, self.PAUSES),
                f"cue {i} ends {end:.2f}s inside a sentence and off every pause: {text!r}")

    def test_the_comma_split_merged_back(self):
        parts = captions.split_sentences(self.TEXT)
        self.assertLess(len(self.cues), len(parts))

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

class OneUnbrokenSentence(unittest.TestCase):
    """The breaking-turings-code-v2 p05 shape: one sentence over the gate's ceiling.

    Cue 3 of that film ran 132 characters with no comma in it, so there was no
    sentence boundary and no clause to split on: the gate refused the cue and the
    paragraph was one long line over the picture. The wrap happens at a word
    boundary inside the sentence's own span.
    """

    TEXT = ('لكن وعلى نحو مذهل منحت هذه الممارسة البريطانيين ميزة حاسمة في المعركة البحرية في المحيط الأطلسي خلال عام ألف وتسعمائة وواحد وأربعين.')
    SPAN = 13.75

    def cues(self, span=None):
        return captions.build_cues([(0.0, span or self.SPAN, self.TEXT)], [])

    def test_the_cue_is_long_enough_to_need_wrapping(self):
        # The wrap happens at the readability target, not at the gate ceiling, so
        # this fixture only has to be longer than the target. It was written as a
        # MAX_CHARS check when both numbers were 130 and the ceiling moved to 140
        # on the refusal evidence, which is what this assertion was really about.
        self.assertGreater(len(self.TEXT), captions.CUE_TARGET_CHARS)

    def test_no_cue_exceeds_the_ceiling(self):
        cues = self.cues()
        self.assertGreaterEqual(len(cues), 2)
        for _, _, text in cues:
            self.assertLessEqual(len(text), captions.MAX_CHARS)

    def test_the_words_survive_the_wrap(self):
        cues = self.cues()
        self.assertEqual(" ".join(t for _, _, t in cues), self.TEXT)

    def test_the_cues_still_cover_the_sentence(self):
        cues = self.cues()
        self.assertAlmostEqual(cues[0][0], 0.0)
        self.assertAlmostEqual(cues[-1][1], self.SPAN)
        for before, after in zip(cues, cues[1:]):
            self.assertAlmostEqual(before[1], after[0])
        for a, b, _ in cues:
            self.assertGreaterEqual(b - a, 1.1 - 1e-6)

    def test_the_gate_accepts_the_wrapped_cues(self):
        cues = self.cues()
        self.assertEqual(captions.qc_cues(cues, self.SPAN), [])

    def test_a_short_sentence_is_left_alone(self):
        short = "جملة قصيرة هنا."
        cues = captions.build_cues([(0.0, 3.0, short)], [])
        self.assertEqual(cues, [(0.0, 3.0, short)])

    def test_no_room_for_the_floor_still_covers_the_span(self):
        cues = self.cues(span=1.4)
        self.assertAlmostEqual(cues[0][0], 0.0)
        self.assertAlmostEqual(cues[-1][1], 1.4)
        for a, b, _ in cues:
            self.assertGreater(b, a)

class TailHold(unittest.TestCase):
    """The closing card's hold must not be swallowed by the last cue.

    Measured on kinney/react-performance--animation-performance: cue 18 ran
    146.70-159.29s with the voice stopping at 155.94s, so the caption sat over
    3.35s of silence. The index film's last cue did the same for 3.22s.
    """

    TEXT = "جملة أولى قصيرة هنا. جملة ثانية تقول الشيء نفسه بصياغة أخرى أطول قليلًا."
    PAUSES = [(4.0, 4.4), (11.0, 14.0)]     # the last silence is the film's hold

    def test_the_last_cue_stops_at_the_end_of_the_voice(self):
        cues = captions.build_cues([(0.0, 14.0, self.TEXT)], self.PAUSES)
        self.assertLessEqual(cues[-1][1], 11.0 + 0.35,
                             "the last cue ran into the closing hold: %.2f" % cues[-1][1])
        self.assertGreater(cues[-1][1], 11.0 - 0.35,
                           "the last cue was cut before the voice stopped: %.2f" % cues[-1][1])

    def test_no_cue_is_left_empty_or_overlapping(self):
        cues = captions.build_cues([(0.0, 14.0, self.TEXT)], self.PAUSES)
        for i, (a, b, text) in enumerate(cues, start=1):
            self.assertGreater(b - a, 0.15, f"cue {i} is {b - a:.2f}s")
            if i > 1:
                self.assertAlmostEqual(a, cues[i - 2][1], places=3)


if __name__ == "__main__":
    unittest.main()


class BoundaryNotesMeasureToPauseEdges(unittest.TestCase):
    """A cue is anchored when it ends at the edge of a silence, not near its midpoint.

    Measured to the midpoint, a long pause reports every correctly placed cue: a pause of
    median length leaves a good cue about half the pause from the midpoint. Measured to the
    edges, a long pause reports nothing until the cue is actually far from the silence.
    """

    def test_a_cue_half_a_second_past_a_pause_edge_is_reported(self):
        pauses = [(10.0, 10.4)]
        cues = [(8.0, 10.9, "a"), (10.9, 12.0, "b")]
        notes = [n for n in captions.boundary_notes(cues, pauses) if "cue 1" in n]
        self.assertEqual(len(notes), 1)
        self.assertIn("0.50s", notes[0])

    def test_a_cue_ending_at_the_edge_of_a_long_pause_is_silent(self):
        # 3.2s hold: the midpoint rule put this 1.6s away and reported it
        pauses = [(10.0, 13.2)]
        cues = [(8.0, 10.0, "a"), (13.2, 15.0, "b")]
        self.assertEqual(captions.boundary_notes(cues, pauses), [])

    def test_a_cue_ending_inside_a_long_pause_is_silent(self):
        pauses = [(10.0, 13.2)]
        cues = [(8.0, 11.6, "a"), (13.2, 15.0, "b")]
        self.assertEqual(captions.boundary_notes(cues, pauses), [])

    def test_a_long_pause_does_not_widen_the_tolerance(self):
        # a tolerance that grows with the pause would swallow this: 0.5s past a 3.2s pause
        pauses = [(10.0, 13.2)]
        cues = [(8.0, 13.7, "a"), (13.7, 15.0, "b")]
        notes = [n for n in captions.boundary_notes(cues, pauses) if "cue 1" in n]
        self.assertEqual(len(notes), 1)
        self.assertIn("0.50s", notes[0])

    def test_the_gap_is_zero_inside_and_the_edge_distance_outside(self):
        self.assertEqual(captions.pause_gap(11.0, 10.0, 13.2), 0.0)
        self.assertAlmostEqual(captions.pause_gap(13.7, 10.0, 13.2), 0.5)
        self.assertAlmostEqual(captions.pause_gap(9.4, 10.0, 13.2), 0.6)


class CaptionCoverage(unittest.TestCase):
    """The track against the film, and nothing else - no spec, no declared duration."""

    def test_a_track_that_stops_at_a_quarter_of_the_film_is_reported(self):
        cues = [(0.0, 4.0, "a"), (4.0, 51.2, "b")]
        why = captions.coverage_problem(cues, 165.0)
        self.assertIsNotNone(why)
        self.assertIn("51.2s of a 165.0s film", why)
        self.assertIn("31%", why)

    def test_a_track_that_reaches_the_end_is_silent(self):
        cues = [(0.0, 4.0, "a"), (4.0, 51.19, "b")]
        self.assertIsNone(captions.coverage_problem(cues, 51.199))

    def test_a_track_that_stops_at_the_closing_pad_is_silent(self):
        # crafting-interpreters: 117.69 of 120.70 is 3.01s of pad, and it is correct
        cues = [(0.0, 60.0, "a"), (60.0, 117.69, "b")]
        self.assertIsNone(captions.coverage_problem(cues, 120.70))

    def test_the_pad_does_not_swallow_a_quarter_of_the_film(self):
        cues = [(0.0, 4.0, "a"), (4.0, 51.2, "b")]
        self.assertIsNotNone(captions.coverage_problem(cues, 165.0))

    def test_the_pad_constant_is_builds_closing_tail(self):
        from scripts.video import build
        self.assertEqual(build.CLOSING_TAIL, captions.DEFAULT_CLOSING_PAD)

    def test_a_track_running_past_the_film_is_reported(self):
        cues = [(0.0, 60.0, "a")]
        why = captions.coverage_problem(cues, 51.199)
        self.assertIsNotNone(why)
        self.assertIn("past the end", why)

    def test_an_empty_track_is_reported(self):
        self.assertEqual(captions.coverage_problem([], 51.199), "the caption track is empty")


class ShortClips(unittest.TestCase):
    """Text against audio at the film's own pace - the pair that can see a truncated clip."""

    def scenes(self, rates):
        # 100 characters each, so a duration in seconds sets the rate directly
        return [("x" * 100, dur) for dur in rates]

    def test_a_clip_at_63_percent_of_its_expected_length_is_reported(self):
        # five scenes at ~9.4 chars/s, one cut to 63% - the mathematics-for-cs case
        scenes = self.scenes([10.6, 10.7, 10.5, 6.7, 10.6])
        found = captions.short_clip_problems(scenes)
        self.assertEqual(len(found), 1)
        self.assertIn("scene 4", found[0])
        self.assertIn("truncated", found[0])

    def test_a_film_that_speaks_slowly_is_not_a_defect(self):
        # a whole film at 6 chars/s: every clip is uniform, so nothing is an outlier
        self.assertEqual(captions.short_clip_problems(self.scenes([16.7, 16.8, 16.6, 16.7])), [])

    def test_a_fast_book_is_not_penalised_either(self):
        self.assertEqual(captions.short_clip_problems(self.scenes([7.7, 7.6, 7.8, 7.7])), [])

    def test_the_track_against_the_film_is_not_the_test(self):
        # a truncated clip and its track agree perfectly; only text-against-audio sees it
        scenes = self.scenes([10.6, 10.7, 10.5, 6.7])
        self.assertEqual(len(captions.short_clip_problems(scenes)), 1)


class ASentenceThatEndsOnNoPause(unittest.TestCase):
    """A full stop in the text is not a beat in the voice.

    classes-and-instances, cue 126.39-128.69: 52 characters in a 2.30s window, 22.6
    chars/sec against the film's own 9.0, with the next cue starting the instant this
    one ended. The sentence is a lesson about a period character, and the splitter
    read that character as a sentence boundary. It sat under the 24 cps cap, which is
    why the cap never caught it.

    A boundary belongs where the voice stops. A sentence that ends on no measured
    pause is not a place to break the track, so it takes the next one.
    """

    TEXT = ("تعبير على اليسار يُقيَّم فينتج نسخة، ثم نقطة ثم اسم. "
            "ثم نمضي إلى السطر التالي لنرى كيف يعمل هذا في المثال.")
    SPAN = 9.0
    PAUSES = [(8.4, 9.0)]

    def setUp(self):
        self.cues = captions.build_cues([(0.0, self.SPAN, self.TEXT)], self.PAUSES)

    def tearDown(self):
        # build_cues leaves the module's boundary notes behind for the next reader;
        # a test that builds a track must not hand its notes to the next test.
        captions.EXTENSION_NOTES.clear()

    def test_the_sentence_with_no_pause_after_it_does_not_become_its_own_cue(self):
        self.assertEqual(len(self.cues), 1,
                         f"the track broke on a boundary that sits on no pause: {self.cues}")

    def test_no_cue_runs_faster_than_the_films_own_speech_rate_allows(self):
        film_cps = len(self.TEXT) / self.SPAN
        for i, (start, end, text) in enumerate(self.cues, start=1):
            cps = len(text) / max(end - start, 0.001)
            self.assertLessEqual(
                cps, film_cps * 2.0,
                f"cue {i} runs {cps:.1f} chars/sec against the film's {film_cps:.1f}: {text!r}")
