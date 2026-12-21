"""write_spec refuses the two ways an authoring script damages a spec, and says which.

Run from the repo root: python3 -m unittest scripts.video.test_spec_write
"""

import json
import os
import shutil
import tempfile
import unittest

from scripts.video.spec_write import (SpecWriteRefused, _covered, bidi_violations,
                                      moved_fields, write_spec)

LRI = "\u2066"
PDI = "\u2069"

SPEC = {
    "id": "kinney/figma--index",
    "book": "kinney",
    "title": "Figma for Developers (Figma للمطوّرين)",
    "head_right": "Lecture 5 of 16 (المحاضرة 5 من 16)",
    "voice": {"name": "Achird", "register": "فصحى تعليمية"},
    "scenes": [
        {"id": "p01", "template": "title", "duration": 12.5, "narration": "أول مشهد."},
        {"id": "p02", "template": "closing", "duration": 9.0,
         "note": "A Book — Someone (CC BY)", "narration": "آخر مشهد."},
    ],
}


def fresh():
    return json.loads(json.dumps(SPEC))


class WriteSpec(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.mkdtemp(prefix="specwrite-")
        self.path = os.path.join(self.dir, "figma--index.json")
        with open(self.path, "w", encoding="utf-8") as fh:
            json.dump(SPEC, fh, ensure_ascii=False, indent=2)
            fh.write("\n")

    def tearDown(self):
        shutil.rmtree(self.dir, ignore_errors=True)

    def read(self):
        with open(self.path, encoding="utf-8") as fh:
            return fh.read()

    def test_an_identical_spec_is_not_rewritten(self):
        before = self.read()
        self.assertFalse(write_spec(self.path, fresh(), allowed_fields=("scenes.0.narration",)))
        self.assertEqual(self.read(), before)

    def test_a_declared_field_may_move(self):
        spec = fresh()
        spec["scenes"][0]["narration"] = "نص جديد."
        self.assertTrue(write_spec(self.path, spec, allowed_fields=("scenes.0.narration",)))
        self.assertEqual(json.loads(self.read())["scenes"][0]["narration"], "نص جديد.")

    def test_an_undeclared_field_refuses_and_leaves_the_file_alone(self):
        before = self.read()
        spec = fresh()
        spec["scenes"][1]["duration"] = 9.5
        with self.assertRaises(SpecWriteRefused) as caught:
            write_spec(self.path, spec, allowed_fields=("scenes.0.narration",))
        self.assertIn("scenes.1.duration", caught.exception.fields)
        self.assertEqual(self.read(), before)

    def test_a_whole_spec_rewrite_may_not_revert_a_duration(self):
        spec = fresh()
        spec["scenes"][0]["duration"] = 99.0
        spec["scenes"][0]["narration"] = "نص جديد."
        with self.assertRaises(SpecWriteRefused):
            write_spec(self.path, spec, allowed_fields=("scenes.0.narration",))

    def test_an_allowed_prefix_covers_every_field_beneath_it(self):
        spec = fresh()
        spec["scenes"][0]["duration"] = 13.0
        spec["scenes"][0]["narration"] = "نص جديد."
        self.assertTrue(write_spec(self.path, spec, allowed_fields=("scenes.0",)))

    def test_an_isolate_in_a_note_is_refused(self):
        spec = fresh()
        spec["scenes"][1]["note"] = "A Book — Someone %s(CC BY)%s" % (LRI, PDI)
        with self.assertRaises(SpecWriteRefused) as caught:
            write_spec(self.path, spec, allowed_fields=("scenes.1.note",))
        self.assertTrue(caught.exception.violations)

    def test_an_isolate_in_a_title_is_refused(self):
        spec = fresh()
        spec["title"] = "Figma %sfor Developers%s" % (LRI, PDI)
        with self.assertRaises(SpecWriteRefused):
            write_spec(self.path, spec, allowed_fields=("title",))

    def test_an_isolate_in_head_right_is_allowed(self):
        spec = fresh()
        spec["head_right"] = "Lecture 5 %sof 16%s (المحاضرة 5 من 16)" % (LRI, PDI)
        self.assertTrue(write_spec(self.path, spec, allowed_fields=("head_right",)))
        self.assertIn(LRI, json.loads(self.read())["head_right"])

    def test_an_embedding_override_counts_as_a_bidi_control(self):
        spec = fresh()
        spec["scenes"][1]["note"] = "A Book \u202bSomeone\u202c (CC BY)"
        with self.assertRaises(SpecWriteRefused):
            write_spec(self.path, spec, allowed_fields=("scenes.1.note",))

    def test_the_files_own_indentation_and_newline_survive(self):
        spec = fresh()
        spec["scenes"][0]["narration"] = "نص جديد."
        write_spec(self.path, spec, allowed_fields=("scenes.0.narration",))
        text = self.read()
        self.assertTrue(text.endswith("\n"))
        self.assertIn('\n  "id"', text)


class Helpers(unittest.TestCase):
    def test_moved_fields_names_the_leaf_that_moved(self):
        a = fresh()
        b = fresh()
        b["scenes"][1]["note"] = "different"
        self.assertEqual(moved_fields(a, b), ["scenes.1.note"])

    def test_moved_fields_sees_an_added_field(self):
        a = fresh()
        b = fresh()
        b["poster"] = {"scene": 0, "at": 2.5}
        self.assertEqual(moved_fields(a, b), ["poster.at", "poster.scene"])

    def test_a_star_names_one_segment(self):
        """`scenes.*.duration` names scenes.0.duration, and only that kind of field.

        A caller that does not already know the scene indices would otherwise have
        to diff the file to name them, which is the opposite of what a guard is for.
        """
        self.assertTrue(_covered("scenes.0.duration", ("scenes.*.duration",)))
        self.assertTrue(_covered("scenes.12.duration", ("scenes.*.duration",)))
        self.assertFalse(_covered("scenes.0.title", ("scenes.*.duration",)))
        self.assertFalse(_covered("duration", ("scenes.*.duration",)))
        self.assertFalse(_covered("scenes.0.duration", ("scenes.duration",)))

    def test_the_old_prefix_rule_still_holds(self):
        self.assertTrue(_covered("poster.at", ("poster",)))
        self.assertTrue(_covered("poster.at", ("poster.at", "durations_from")))
        self.assertFalse(_covered("poster.at", ("durations_from",)))

    def test_bidi_violations_ignores_head_right(self):
        spec = fresh()
        spec["head_right"] = "x %sy%s" % (LRI, PDI)
        self.assertEqual(bidi_violations(spec), [])


if __name__ == "__main__":
    unittest.main()
