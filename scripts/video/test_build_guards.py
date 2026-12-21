"""The two build hazards that let a wrong video pass every gate.

1. A clip replaced by copying it over the raw audio, then a re-run of the clip
   pass: ffmpeg refuses a source that is also its destination, the previous
   processed clip stays on disk, and the build reuses it. The audio gates then
   pass on audio nobody recorded, which is the worst failure mode because it
   looks like success.
2. The cards stage run without the clips: every reveal_at "auto" resolves to 0,
   no card ever reveals, and every gate passes because a card that never reveals
   has nothing wrong in it.

Run from the repo root: python3 -m unittest scripts.video.test_build_guards
"""

import json
import os
import shutil
import subprocess
import tempfile
import unittest

from scripts.video import build, qc

# A case that builds a real wav needs ffmpeg. On a machine without it these are a
# named skip, not an error: a suite that reports a missing tool as a broken library
# is a suite people stop running, and CI has no ffmpeg on the runner.
needs_ffmpeg = unittest.skipUnless(shutil.which("ffmpeg"),
                                   "ffmpeg is not installed here; these cases build real audio")


def a_wav(path, seconds=0.4, freq=220):
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "lavfi", "-i",
                    f"sine=frequency={freq}:duration={seconds}", "-ac", "1",
                    "-ar", "48000", path], check=True)
    return path


class RevealNeedsItsClip(unittest.TestCase):
    def test_an_auto_reveal_without_clips_is_refused(self):
        with self.assertRaises(SystemExit) as caught:
            build.require_reveal_audio({"id": "p03", "reveal_at": "auto"}, False)
        self.assertIn("reveal_at", str(caught.exception))
        self.assertIn("--audio-dir", str(caught.exception))

    def test_an_auto_reveal_with_clips_is_fine(self):
        build.require_reveal_audio({"id": "p03", "reveal_at": "auto"}, True)

    def test_an_explicit_reveal_needs_no_clip(self):
        build.require_reveal_audio({"id": "p03", "reveal_at": 2.5}, False)

    def test_a_card_with_no_reveal_needs_no_clip(self):
        build.require_reveal_audio({"id": "p03"}, False)


@needs_ffmpeg
class ClipPassStagesItsSource(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.mkdtemp(prefix="clip-pass-")
        self.raw = os.path.join(self.tmp, "raw")
        os.makedirs(self.raw)
        self.work = os.path.join(self.tmp, "work")
        os.makedirs(self.work)

    def tearDown(self):
        shutil.rmtree(self.tmp, ignore_errors=True)

    def test_the_same_file_is_refused_before_ffmpeg_runs(self):
        path = a_wav(os.path.join(self.raw, "p01.wav"))
        with self.assertRaises(SystemExit) as caught:
            build.normalise_clip(path, path)
        self.assertIn("both the source and the destination", str(caught.exception))

    def test_the_raw_clip_is_copied_out_and_the_processed_one_is_rebuilt(self):
        clips = {"p01": a_wav(os.path.join(self.raw, "p01.wav"), 0.4, 220),
                 "p02": a_wav(os.path.join(self.raw, "p02.wav"), 0.5, 330)}
        scenes = [{"id": "p01"}, {"id": "p02"}]
        # A leftover processed clip from an earlier run, with the wrong audio in it.
        processed = os.path.join(self.work, "clips")
        os.makedirs(processed)
        a_wav(os.path.join(processed, "p01.wav"), 1.5, 880)
        before = os.path.getsize(os.path.join(processed, "p01.wav"))

        build.narration_track(clips, scenes, [0.4, 0.5], self.work)

        self.assertTrue(os.path.exists(os.path.join(self.work, "raw-clips", "p01.wav")))
        self.assertNotEqual(os.path.getsize(os.path.join(processed, "p01.wav")), before)
        self.assertTrue(os.path.exists(os.path.join(self.work, "narration.wav")))

    def test_a_replacement_copied_over_the_raw_clip_still_builds(self):
        # This is the shape that failed: the new clip lands on the old raw path.
        path = a_wav(os.path.join(self.raw, "p01.wav"), 0.4, 220)
        scenes = [{"id": "p01"}]
        build.narration_track({"p01": path}, scenes, [0.4], self.work)
        a_wav(path, 0.6, 440)
        build.narration_track({"p01": path}, scenes, [0.6], self.work)
        self.assertTrue(os.path.exists(os.path.join(self.work, "narration.wav")))


class EnglishLineOnTheCard(unittest.TestCase):
    """Every card that draws the English title line: presence, then placement."""

    def spec(self, template="closing", title_en="State and sessions"):
        return {"scenes": [{"id": "p09", "template": template,
                            "title": "الحالة والجلسات", "title_en": title_en}]}

    def probe(self, right, text="State and sessions", h1_right=1826, field="titleEn"):
        return {"p09-A": {field: [{"text": text, "left": 98, "right": right}],
                          "h1Box": {"left": 1204, "right": h1_right}}}

    def test_a_card_without_the_line_fails_even_though_the_spec_has_it(self):
        found = qc.gate_english_line(self.spec(), {"p09-A": {"titleEn": [], "h1Box": {}}})
        self.assertEqual(len(found), 1)
        self.assertIn("no English line at all", found[0])

    def test_a_probe_that_never_recorded_the_field_fails(self):
        found = qc.gate_english_line(self.spec(), {"p09-A": {}})
        self.assertEqual(len(found), 1)

    def test_a_line_on_the_left_edge_fails_on_its_position(self):
        found = qc.gate_english_line(self.spec(), self.probe(right=516))
        self.assertEqual(len(found), 1)
        self.assertIn("x=516", found[0])
        self.assertIn("x=1826", found[0])

    def test_a_line_flush_right_passes(self):
        self.assertEqual(qc.gate_english_line(self.spec(), self.probe(right=1826)), [])

    def test_a_few_pixels_short_of_the_title_still_passes(self):
        self.assertEqual(qc.gate_english_line(self.spec(), self.probe(right=1800)), [])

    def test_a_record_with_no_position_cannot_vouch_for_placement(self):
        found = qc.gate_english_line(self.spec(), {"p09-A": {"titleEn": ["State and sessions"]}})
        self.assertEqual(len(found), 1)
        self.assertIn("placement was never checked", found[0])

    def test_every_card_type_that_draws_the_line_is_checked(self):
        for template in ("title", "section", "takeaway", "closing"):
            with self.subTest(template=template):
                found = qc.gate_english_line(self.spec(template), self.probe(right=516))
                self.assertEqual(len(found), 1)
                self.assertIn(template, found[0])

    def test_the_title_card_draws_it_on_its_own_element(self):
        probes = self.probe(right=1824, field="enLine")
        self.assertEqual(qc.gate_english_line(self.spec("title"), probes), [])

    def test_the_comparison_ignores_whitespace(self):
        self.assertEqual(
            qc.gate_english_line(self.spec(), self.probe(right=1826, text="State  and   sessions ")),
            [])


@needs_ffmpeg
class DeliveredDurationAgainstItsSpec(unittest.TestCase):
    """A delivered clip is measured before anything replaces it.

    The hazard this guards: a stage that finds a delivered file and rebuilds it
    from the spec, when the spec is the half that is wrong. On the twenty
    mathematics rows main's spec declared no closing scene while the served clip
    carried one, so a rebuild would have produced a cardless clip that every gate
    passes. Half a second of tolerance: a clip and its spec agree to the frame,
    and a re-voiced tail is allowed to move by less than that.
    """

    def setUp(self):
        self.tmp = tempfile.mkdtemp(prefix="delivered-")
        self.video = os.path.join(self.tmp, "lesson.mp4")
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "lavfi", "-i",
                        "color=c=black:s=64x64:d=2:r=10", "-c:v", "libx264",
                        "-pix_fmt", "yuv420p", self.video], check=True)

    def tearDown(self):
        shutil.rmtree(self.tmp, ignore_errors=True)

    def spec(self, *durations):
        return {"id": "mathematics-for-cs/x",
                "scenes": [{"id": "p%d" % i, "duration": d} for i, d in enumerate(durations)]}

    def test_a_delivered_clip_that_matches_is_returned(self):
        measured = build.guard_rebuild_over_delivered(self.video, self.spec(1.0, 1.0))
        self.assertIsNotNone(measured)
        self.assertAlmostEqual(measured, 2.0, delta=0.2)

    def test_half_a_second_either_way_is_still_a_match(self):
        build.guard_rebuild_over_delivered(self.video, self.spec(1.0, 1.4))
        build.guard_rebuild_over_delivered(self.video, self.spec(1.0, 0.6))

    def test_a_mismatch_refuses_and_names_the_file_and_both_numbers(self):
        with self.assertRaises(SystemExit) as caught:
            build.guard_rebuild_over_delivered(self.video, self.spec(1.0, 2.0))
        message = str(caught.exception)
        self.assertIn(self.video, message)
        self.assertIn("spec declares: 3.000s", message)
        self.assertIn("delivered: 2.", message)
        self.assertIn("refusing to rebuild", message)

    def test_no_delivered_file_has_nothing_to_compare(self):
        missing = os.path.join(self.tmp, "not-built.mp4")
        self.assertIsNone(build.guard_rebuild_over_delivered(missing, self.spec(1.0, 1.0)))


    def test_the_guard_does_not_assert_on_a_spec_a_build_wrote(self):
        """A measured spec's durations are the build's own output; comparing is circular."""
        measured = build.guard_rebuild_over_delivered(
            self.video, {"durations_from": "measured",
                         "scenes": [{"id": "a", "duration": 1.0},
                                    {"id": "b", "duration": 9.0, "duration_planned": 2.0}]})
        self.assertIsNotNone(measured)

    def test_the_guard_still_asserts_on_an_authored_spec(self):
        with self.assertRaises(SystemExit):
            build.guard_rebuild_over_delivered(self.video, self.spec(1.0, 2.0))


class RetimePassesInOneRun(unittest.TestCase):
    """A --retime run corrects the spec and then passes the guard on that spec.

    The guard compares a delivered file against the spec, and the write-back
    replaces the numbers it compares. Reading the copy loaded before the write
    refused every film once, which cost a whole build invocation per film and was
    a fifth of the line's throughput. The guard is not weakened here: the run that
    writes must be judged against what it wrote.
    """

    def test_the_reloaded_spec_carries_the_written_durations(self):
        tmp = tempfile.mkdtemp()
        try:
            path = os.path.join(tmp, "spec.json")
            spec = {"scenes": [{"id": "a", "duration": 14},
                               {"id": "b", "duration": 6.34}]}
            with open(path, "w", encoding="utf-8") as fh:
                json.dump(spec, fh)
            stale = json.loads(json.dumps(spec))
            build.write_durations(spec, path, [8.96, 6.34], retime=True)
            fresh = build.reload_spec(path, stale)
            self.assertAlmostEqual(20.34, build.declared_total(stale), places=2)
            self.assertAlmostEqual(15.30, build.declared_total(fresh), places=2)
        finally:
            shutil.rmtree(tmp)


    def test_a_retime_write_marks_the_spec_and_keeps_the_plan_it_overwrote(self):
        tmp = tempfile.mkdtemp()
        try:
            path = os.path.join(tmp, "spec.json")
            spec = {"scenes": [{"id": "a", "duration": 14},
                               {"id": "b", "duration": 6.34}]}
            with open(path, "w", encoding="utf-8") as fh:
                json.dump(spec, fh)
            build.write_durations(spec, path, [8.96, 6.34], retime=True)
            fresh = json.load(open(path, encoding="utf-8"))
            self.assertEqual("measured", fresh.get("durations_from"))
            self.assertAlmostEqual(14.0, fresh["scenes"][0]["duration_planned"], places=2)
            self.assertNotIn("duration_planned", fresh["scenes"][1])
        finally:
            shutil.rmtree(tmp)

    def test_a_write_without_the_flag_refuses_and_leaves_the_file_alone(self):
        tmp = tempfile.mkdtemp()
        try:
            path = os.path.join(tmp, "spec.json")
            spec = {"scenes": [{"id": "a", "duration": 14}]}
            with open(path, "w", encoding="utf-8") as fh:
                json.dump(spec, fh)
            before = open(path, encoding="utf-8").read()
            with self.assertRaises(SystemExit):
                build.write_durations(spec, path, [8.96])
            self.assertEqual(before, open(path, encoding="utf-8").read())
            self.assertNotIn("durations_from", json.load(open(path, encoding="utf-8")))
        finally:
            shutil.rmtree(tmp)

    def test_a_missing_file_falls_back_to_the_object_in_hand(self):
        spec = {"scenes": [{"id": "a", "duration": 3}]}
        self.assertIs(spec, build.reload_spec("/nonexistent/spec.json", spec))


# The runner may have no ffmpeg; say so with a count rather than failing or vanishing.
from deps_guard import guard as _guard
_guard(__name__, ["ffmpeg"], globals())
