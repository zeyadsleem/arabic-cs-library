"""A poster write-back must not rewrite the closing note.

apply_licence_line rewrites each closing scene's note in memory, wrapping Latin
URLs in bidi isolates for the card. write_poster_at used to serialise that same
in-memory spec, so a rebuild persisted the isolates into the source and the
attribution line on the page changed as a side effect of a timing write-back.
"""
import json
import os
import sys
import tempfile
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build  # noqa: E402

NOTE = "Hello Algo — krahets (CC BY-NC-SA 4.0) · creativecommons.org/licenses/by-nc-sa/4.0"


class WritePosterAtKeepsNote(unittest.TestCase):
    def test_note_survives_byte_identical(self):
        spec = {
            "id": "t",
            "poster": {"scene": 0, "at": 1.5},
            "scenes": [{"id": "p01", "template": "closing", "note": NOTE}],
        }
        with tempfile.TemporaryDirectory() as d:
            path = os.path.join(d, "t.json")
            with open(path, "w", encoding="utf-8") as fh:
                json.dump(spec, fh, ensure_ascii=False, indent=2)
                fh.write("\n")
            before = open(path, encoding="utf-8").read()
            # the build's own mutation, the one that used to leak to disk
            spec["scenes"][0]["note"] = "Hello Algo — krahets (CC BY-NC-SA 4.0) · \u2066creativecommons.org/licenses/by-nc-sa/4.0\u2069"
            self.assertTrue(build.write_poster_at(spec, path, 1, 0.75))
            after = open(path, encoding="utf-8").read()
            written = json.loads(after)
            self.assertEqual(written["scenes"][0]["note"], NOTE)
            self.assertEqual(written["poster"], {"scene": 1, "at": 0.75})
            self.assertNotIn("\u2066", after)
            self.assertEqual(after, before.replace('"scene": 0', '"scene": 1').replace('"at": 1.5', '"at": 0.75'))

    def test_no_write_when_already_current(self):
        spec = {"id": "t", "poster": {"scene": 1, "at": 0.75},
                "scenes": [{"id": "p01", "template": "closing", "note": NOTE}]}
        with tempfile.TemporaryDirectory() as d:
            path = os.path.join(d, "t.json")
            with open(path, "w", encoding="utf-8") as fh:
                json.dump(spec, fh, ensure_ascii=False, indent=2)
                fh.write("\n")
            before = open(path, encoding="utf-8").read()
            self.assertFalse(build.write_poster_at(spec, path, 1, 0.75))
            self.assertEqual(open(path, encoding="utf-8").read(), before)


if __name__ == "__main__":
    unittest.main()
