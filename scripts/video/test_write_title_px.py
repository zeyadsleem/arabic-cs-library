"""A fitted headline size is kept only if writing it back is safe to repeat.

The fit loop steps a card's `title_px` down until the drawn headline fits, and
write_title_px keeps that measurement in the spec. The property that matters is
that a second build on the same spec writes nothing: the cards stage reuses cards
whose spec has not moved, so a write-back that always touched the file would throw
away every card and re-measure the same headline on every run - and on a book of
films that is the difference between a rebuild and a re-render of the library.

These tests pin the four things a re-read-and-rewrite can get wrong: touching a
scene that did not change, losing the file's indent, losing the trailing newline,
and writing when there is nothing to write.
"""

import json
import os
import sys
import tempfile
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from scripts.video import build as B

SPEC = {"id": "x", "scenes": [{"id": "p01", "title_px": 88},
                              {"id": "p02", "title_px": 72}]}


class AWriteBackThatIsSafeToRepeat(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.mkdtemp()
        self.path = os.path.join(self.dir, "s.json")
        with open(self.path, "w", encoding="utf-8") as fh:
            fh.write(json.dumps(SPEC, ensure_ascii=False, indent=1) + "\n")

    def read(self):
        return open(self.path, encoding="utf-8").read()

    def test_it_writes_the_size_that_changed(self):
        self.assertEqual(B.write_title_px(self.path, {"p01": 76}), 1)
        spec = json.loads(self.read())
        self.assertEqual(spec["scenes"][0]["title_px"], 76)
        self.assertEqual(spec["scenes"][1]["title_px"], 72, "an unchanged scene was rewritten")

    def test_the_second_write_changes_nothing(self):
        B.write_title_px(self.path, {"p01": 76})
        before = self.read()
        self.assertEqual(B.write_title_px(self.path, {"p01": 76}), 0)
        self.assertEqual(self.read(), before, "a repeated write rewrote the file")

    def test_the_indent_and_the_trailing_newline_survive(self):
        B.write_title_px(self.path, {"p01": 76})
        raw = self.read()
        self.assertTrue(raw.endswith("\n"), "the trailing newline was dropped")
        self.assertIn('\n "id": "x",', raw, "the file was re-indented")

    def test_nothing_to_write_leaves_the_file_alone(self):
        before = self.read()
        self.assertEqual(B.write_title_px(self.path, {}), 0)
        self.assertEqual(B.write_title_px(os.path.join(self.dir, "absent.json"), {"p01": 1}), 0)
        self.assertEqual(self.read(), before)


if __name__ == "__main__":
    unittest.main()
