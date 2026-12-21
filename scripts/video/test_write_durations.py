"""The build writes each scene's measured duration back into the spec.

The durations come from the narration clips at layout time and used to be thrown
away except for a total in qc.json, so a vtt had to be reconstructed from a
finished mp4 and 94 rows in four books still carry an authored round number the
delivered clip never had. These tests guard the write-back: it writes the
measurement, leaves a value that already matches, keeps the file's indent and
trailing newline, and does nothing when the scenes and the durations disagree in
count.

Run from the repo root: python3 -m unittest scripts.video.test_write_durations
"""

import json
import os
import tempfile
import unittest

from scripts.video import build

SPEC = {
    "id": "b/s",
    "book": "b",
    "scenes": [
        {"id": "p01", "template": "title", "duration": 22},
        {"id": "p02", "template": "section", "duration": 18.0},
        {"id": "p03", "template": "closing", "duration": None},
    ],
}


class WriteBack(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.mkdtemp()
        self.path = os.path.join(self.dir, "spec.json")

    def tearDown(self):
        for name in os.listdir(self.dir):
            os.unlink(os.path.join(self.dir, name))
        os.rmdir(self.dir)

    def write(self, spec=SPEC, indent=1, newline=True):
        with open(self.path, "w", encoding="utf-8") as fh:
            json.dump(spec, fh, ensure_ascii=False, indent=indent)
            if newline:
                fh.write("\n")

    def text(self):
        with open(self.path, encoding="utf-8") as fh:
            return fh.read()

    def read(self):
        with open(self.path, encoding="utf-8") as fh:
            return json.load(fh)

    def test_the_measurement_replaces_the_authored_number(self):
        self.write()
        changed = build.write_durations(SPEC, self.path, [21.437, 18.0, 7.18])
        self.assertEqual(changed, 2)
        got = self.read()
        self.assertEqual([s["duration"] for s in got["scenes"]], [21.437, 18.0, 7.18])

    def test_a_matching_value_is_left_alone(self):
        self.write()
        build.write_durations(SPEC, self.path, [21.437, 18.0, 7.18])
        before = self.text()
        changed = build.write_durations(SPEC, self.path, [21.437, 18.0, 7.18])
        self.assertEqual(changed, 0)
        self.assertEqual(self.text(), before)

    def test_the_refusal_names_both_suspects(self):
        """A refusal that reads as a build error sends the next person to the wrong file."""
        self.write()
        with self.assertRaises(SystemExit) as caught:
            build.write_durations(SPEC, self.path, [31.0, 18.0, 7.18])
        message = str(caught.exception)
        self.assertIn("not the one this scene was written for", message)
        self.assertIn("never measured", message)
        self.assertIn("--retime", message)

    def test_indent_and_trailing_newline_survive(self):
        self.write(indent=2)
        build.write_durations(SPEC, self.path, [21.437, 18.0, 7.18])
        raw = self.text()
        self.assertTrue(raw.endswith("\n"))
        self.assertIn('\n  "id"', raw)

    def test_a_count_mismatch_writes_nothing(self):
        self.write()
        before = self.text()
        self.assertEqual(build.write_durations(SPEC, self.path, [1.0, 2.0]), 0)
        self.assertEqual(self.text(), before)

    def test_a_wrong_file_is_still_refused(self):
        # The guard exists for this: a clip ten seconds shorter than the scene was
        # written for is not a re-voice, and writing it back would make the spec
        # describe a film nobody made.
        self.write()
        before = self.text()
        with self.assertRaises(SystemExit) as caught:
            build.write_durations(SPEC, self.path, [2.45, 18.0, 7.18])
        self.assertIn("refusing to write", str(caught.exception))
        self.assertEqual(self.text(), before)

    def test_a_re_voice_inside_two_seconds_writes(self):
        # 22.00 to 21.437 is a re-recorded take, which is the case the tolerance
        # exists to allow; at 0.5s it was refused and the test suite said so.
        self.write()
        changed = build.write_durations(SPEC, self.path, [21.437, 18.0, 7.18])
        self.assertEqual(changed, 2)

    def test_the_write_goes_through_the_guard_with_the_fields_a_retime_moves(self):
        """The one path that rewrites durations across whole books is not outside the guard.

        Same shape as any guard test: the file on disk is what the guard compares
        against, so a change that is not one of the declared fields is refused rather
        than written. Here the working spec changes a duration and a title, and only
        the duration is declared.
        """
        from scripts.video.spec_write import SpecWriteRefused, write_spec
        self.write()
        working = json.loads(self.text())
        working["scenes"][0]["duration"] = 21.437
        working["scenes"][0]["title"] = "a title the retime did not declare"
        with self.assertRaises(SpecWriteRefused) as caught:
            write_spec(self.path, working, allowed_fields=build.DURATION_WRITE_FIELDS)
        self.assertIn("scenes.0.title", str(caught.exception))

    def test_a_retime_still_writes_the_fields_it_declares(self):
        self.write()
        # 22.00 -> 19.00 is past the 2.0s tolerance, which is the case that keeps the
        # plan on the scene it overwrote.
        changed = build.write_durations(SPEC, self.path, [19.0, 18.0, 7.18], retime=True)
        self.assertEqual(changed, 2)
        written = json.loads(self.text())
        self.assertEqual(written["scenes"][0]["duration"], 19.0)
        self.assertEqual(written["scenes"][0]["duration_planned"], 22)

    def test_a_missing_spec_is_not_an_error(self):
        self.assertEqual(build.write_durations(SPEC, os.path.join(self.dir, "nope.json"), [1.0, 2.0, 3.0]), 0)


if __name__ == "__main__":
    unittest.main()
