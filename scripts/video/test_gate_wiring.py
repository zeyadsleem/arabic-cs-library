# -*- coding: utf-8 -*-
"""The three caption checks are called by the build, on the numbers the build has.

An unwired gate is the same shape as a red check that stops nothing: it exists, it passes its
own tests, and no film ever meets it. These tests go through the build's own gate functions
rather than through the captions module, so removing the call is a failure here.

Run from the repo root: python3 -m unittest scripts.video.test_gate_wiring
"""

import unittest

from scripts.video import build


class CaptionCoverageIsWired(unittest.TestCase):
    def test_a_track_that_stops_a_quarter_in_is_a_problem(self):
        # mathematics-for-cs numbers: 51.2s of track against a film that declares 165s
        cues = [(0.0, 4.0, "a"), (4.0, 51.2, "b")]
        found = build.caption_coverage_gate(cues, 165.0, closing_pad=3.0)
        self.assertEqual(len(found), 1)
        self.assertIn("stops at 51.2s of a 165.0s film", found[0])

    def test_a_track_that_reaches_the_end_is_silent(self):
        cues = [(0.0, 4.0, "a"), (4.0, 117.69, "b")]
        self.assertEqual(build.caption_coverage_gate(cues, 120.70, closing_pad=3.0), [])


class ShortClipsAreWired(unittest.TestCase):
    def spec(self, durations, chars=None):
        chars = chars or [100] * len(durations)
        return {"scenes": [{"id": "p%02d" % (i + 1), "narration": "x" * chars[i]}
                           for i in range(len(durations))]}

    def test_a_clip_at_two_thirds_of_its_expected_length_is_a_problem(self):
        # 18-5 the-law-of-total-probability: 245 characters against 16.5s of audio
        spec = self.spec([10.6, 10.7, 16.5, 10.5], chars=[100, 100, 245, 100])
        clips = {"p01": 10.6, "p02": 10.7, "p03": 16.5, "p04": 10.5}
        found = build.short_clip_gate(spec, clips)
        self.assertEqual(len(found), 1)
        self.assertIn("scene 3", found[0])
        self.assertIn("truncated", found[0])

    def test_a_film_whose_clips_match_their_text_is_silent(self):
        spec = self.spec([10.6, 10.7, 10.5, 10.6])
        clips = {"p01": 10.6, "p02": 10.7, "p03": 10.5, "p04": 10.6}
        self.assertEqual(build.short_clip_gate(spec, clips), [])

    def test_a_scene_with_no_clip_is_not_judged(self):
        spec = self.spec([10.6, 10.7, 10.5])
        clips = {"p01": 10.6, "p02": 10.7}
        self.assertEqual(build.short_clip_gate(spec, clips), [])


class TheGateLoopStopsTheFilm(unittest.TestCase):
    def test_the_build_exits_non_zero_when_a_gate_reports(self):
        src = open(build.__file__, encoding="utf-8").read()
        self.assertIn("return 0 if (not failures or args.allow_fail) else 1", src)
        self.assertIn("failures = {k: v for k, v in gates.items() if v}", src)
        self.assertIn("caption_coverage_gate(cue_list, total)", src)
        self.assertIn("short_clip_gate(spec, clip_durations)", src)


if __name__ == "__main__":
    unittest.main()
