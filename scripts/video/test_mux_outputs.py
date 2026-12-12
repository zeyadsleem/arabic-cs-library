"""What a finished mux has to have produced, and what a half-finished one leaves.

Run from the repo root: python3 -m unittest scripts.video.test_mux_outputs
"""

import os
import tempfile
import unittest

from scripts.video import build


class MuxOutputs(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.mkdtemp()
        self.video = os.path.join(self.dir, "lesson.mp4")
        self.poster = os.path.join(self.dir, "poster.jpg")
        with open(self.video, "wb") as fh:
            fh.write(b"x" * 20000)

    def test_a_video_with_its_poster_passes(self):
        with open(self.poster, "wb") as fh:
            fh.write(b"x" * 1200)
        build.assert_mux_outputs(self.video, self.poster)   # must not raise

    def test_a_video_with_no_poster_fails(self):
        with self.assertRaises(SystemExit) as caught:
            build.assert_mux_outputs(self.video, self.poster)
        message = str(caught.exception)
        self.assertIn("no poster", message)
        self.assertIn(f"rm {self.video}", message)
        self.assertIn("--stage mux --resume", message)

    def test_a_leftover_raise_is_named_so_both_files_get_deleted(self):
        leftover = self.video + ".raise.mp4"
        with open(leftover, "wb") as fh:
            fh.write(b"x" * 20000)
        with self.assertRaises(SystemExit) as caught:
            build.assert_mux_outputs(self.video, self.poster)
        message = str(caught.exception)
        self.assertIn("partial raise", message)
        self.assertIn(f"rm {self.video} {leftover}", message)


if __name__ == "__main__":
    unittest.main()


    def test_a_measured_spec_value_still_loses_to_the_clip(self):
        # The worker now writes measured durations into its specs, so the two
        # numbers can agree. When they do not, the clip is still the authority:
        # refresh_durations overwrites unconditionally rather than keeping the
        # stored value, so the spec can never mask a stale cache entry.
        built = [{"id": "s1", "duration": 175.0}]      # the spec's old estimate
        build.refresh_durations(built, [159.11])       # the measured clip
        self.assertEqual(built[0]["duration"], 159.11)

class MissingClips(unittest.TestCase):
    """A missing clip must stop the build, not lay the timeline out on a guess."""

    def setUp(self):
        self.dir = tempfile.mkdtemp()
        self.spec = {"scenes": [
            {"id": "s1", "duration": 12.0},
            {"id": "s2", "duration": 9.5},
        ]}

    def test_a_partial_clip_set_refuses_and_names_what_is_missing(self):
        open(os.path.join(self.dir, "s1.wav"), "wb").write(b"RIFF")
        with self.assertRaises(SystemExit) as caught:
            build.plan(self.spec, self.dir)
        message = str(caught.exception)
        self.assertIn("1 of 2 narration clips are missing", message)
        self.assertIn("s2", message)
        self.assertIn("8% high", message)

    def test_no_audio_dir_plans_from_the_spec(self):
        durations, clips, has_audio, clip_durations = build.plan(self.spec, None)
        self.assertEqual(durations, [12.0, 9.5])
        self.assertEqual(clips, {})
        self.assertFalse(has_audio)


class RefreshDurations(unittest.TestCase):
    """A reused card keeps its picture, never its old timing."""

    def test_stored_durations_are_replaced_by_the_clips(self):
        built = [{"id": "s1", "duration": 30.0}, {"id": "s2", "duration": 25.0}]
        build.refresh_durations(built, [12.5, 9.25])
        self.assertEqual([b["duration"] for b in built], [12.5, 9.25])

    def test_a_short_built_list_does_not_raise(self):
        built = [{"id": "s1", "duration": 30.0}]
        build.refresh_durations(built, [12.5, 9.25])
        self.assertEqual(built[0]["duration"], 12.5)


class GateCache(unittest.TestCase):
    """A cached gate verdict is only good for the files it looked at."""

    def setUp(self):
        self.dir = tempfile.mkdtemp()
        self.video = os.path.join(self.dir, "lesson.mp4")
        self.poster = os.path.join(self.dir, "poster.jpg")
        self.vtt = os.path.join(self.dir, "lesson.ar.vtt")
        for path, body in ((self.video, b"v1"), (self.poster, b"p1"), (self.vtt, b"w1")):
            with open(path, "wb") as fh:
                fh.write(body)

    def fingerprint(self):
        return build.gate_inputs(self.video, self.poster, self.vtt, "demo/lesson")

    def test_the_same_inputs_keep_the_cache(self):
        previous = {"gates": {"media": []}, "gate_inputs": self.fingerprint()}
        self.assertTrue(build.cached_gates_are_current(previous, self.fingerprint()))

    def test_a_rebuilt_video_drops_the_cache(self):
        previous = {"gates": {"media": []}, "gate_inputs": self.fingerprint()}
        with open(self.video, "wb") as fh:
            fh.write(b"v2")
        self.assertFalse(build.cached_gates_are_current(previous, self.fingerprint()))

    def test_new_captions_drop_the_cache(self):
        previous = {"gates": {"captions": []}, "gate_inputs": self.fingerprint()}
        with open(self.vtt, "wb") as fh:
            fh.write(b"w2")
        self.assertFalse(build.cached_gates_are_current(previous, self.fingerprint()))


    def test_the_theme_is_part_of_the_fingerprint(self):
        # A theme merge re-renders every card without changing the video's bytes,
        # so the fingerprint has to move with the stylesheet.
        before = self.fingerprint()
        original = build.theme.CSS
        try:
            build.theme.CSS = original + "\n/* a merged theme */"
            self.assertNotEqual(self.fingerprint(), before)
        finally:
            build.theme.CSS = original

    def test_a_report_with_no_fingerprint_drops_the_cache(self):
        self.assertFalse(build.cached_gates_are_current({"gates": {"media": []}}, self.fingerprint()))


class OutputStem(unittest.TestCase):
    """The name a build writes should be the name the map already points at."""

    def test_the_stem_carries_the_book_segment(self):
        spec = {"id": "mooc/part-2--1-programming-terminology",
                "provenance": {"page": "content/mooc/part-2--1-programming_terminology.md"}}
        self.assertEqual(build.page_stem(spec), "mooc--part-2--1-programming_terminology")
        self.assertIsNone(build.stem_note(spec, build.page_stem(spec)))

    def test_the_stem_keeps_a_multi_segment_path(self):
        # hono's pages sit two directories down, and its delivered names carry both.
        spec = {"id": "hono/api",
                "provenance": {"page": "content-src/hono/api/hono.md"}}
        self.assertEqual(build.page_stem(spec), "hono--api--hono")

    def test_the_stem_is_the_page_the_worker_had_to_rename(self):
        spec = {"id": "missing-semester/shipping-code",
                "provenance": {"page": "content/missing-semester/shipping-code--index.md"}}
        self.assertEqual(build.page_stem(spec),
                         "missing-semester--shipping-code--index")

    def test_no_page_falls_back_to_the_id_without_a_note(self):
        spec = {"id": "demo/lesson"}
        self.assertEqual(build.page_stem(spec), "")
        self.assertIsNone(build.stem_note(spec, "lesson"))

    def test_a_stem_that_disagrees_with_the_page_is_flagged(self):
        spec = {"id": "demo/lesson", "provenance": {"page": "content/demo/lesson--index.md"}}
        note = build.stem_note(spec, "lesson")
        self.assertIn("--stem demo--lesson--index", note)


class MuxFingerprint(unittest.TestCase):
    """A resumed mux must not reuse an mp4 whose cards changed under it."""

    def setUp(self):
        self.dir = tempfile.mkdtemp()

    def _card(self, name, body):
        path = os.path.join(self.dir, name)
        with open(path, "wb") as fh:
            fh.write(body)
        return path

    def test_a_changed_card_changes_the_fingerprint(self):
        a = self._card("s1-A.png", b"card one")
        first = build.mux_fingerprint([{"id": "s1", "a_png": a, "b_png": None}], 0, 3.0)
        self._card("s1-A.png", b"card one, redrawn")
        second = build.mux_fingerprint([{"id": "s1", "a_png": a, "b_png": None}], 0, 3.0)
        self.assertNotEqual(first, second)

    def test_the_same_cards_keep_the_fingerprint(self):
        a = self._card("s1-A.png", b"card one")
        b = self._card("s1-B.png", b"card one revealed")
        one = build.mux_fingerprint([{"id": "s1", "a_png": a, "b_png": b}], 0, 3.0)
        two = build.mux_fingerprint([{"id": "s1", "a_png": a, "b_png": b}], 0, 3.0)
        self.assertEqual(one, two)

    def test_a_changed_duration_changes_the_fingerprint(self):
        # A re-voiced clip makes its scene longer without touching a card, and a
        # mux that reused the old mp4 recorded a duration the file did not have.
        a = self._card("s1-A.png", b"card one")
        one = build.mux_fingerprint([{"id": "s1", "a_png": a, "b_png": None,
                                      "duration": 12.0}], 0, 3.0)
        two = build.mux_fingerprint([{"id": "s1", "a_png": a, "b_png": None,
                                      "duration": 14.53}], 0, 3.0)
        self.assertNotEqual(one, two)

    def test_moving_the_poster_moment_changes_the_fingerprint(self):
        a = self._card("s1-A.png", b"card one")
        one = build.mux_fingerprint([{"id": "s1", "a_png": a, "b_png": None}], 0, 1.5)
        two = build.mux_fingerprint([{"id": "s1", "a_png": a, "b_png": None}], 0, 3.0)
        self.assertNotEqual(one, two)
