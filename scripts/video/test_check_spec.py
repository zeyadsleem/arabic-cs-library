"""The pre-mux check a worker runs on a spec, and what it has to catch.

Run from the repo root: python3 -m unittest scripts.video.test_check_spec
"""

import io
import json
import os
import tempfile
import unittest
from contextlib import redirect_stdout

from scripts.video import check_spec


def write(spec):
    path = os.path.join(tempfile.mkdtemp(), "spec.json")
    with open(path, "w", encoding="utf-8") as fh:
        json.dump(spec, fh, ensure_ascii=False)
    return path


class CheckSpec(unittest.TestCase):
    def run_on(self, spec):
        out = io.StringIO()
        with redirect_stdout(out):
            code = check_spec.main([write(spec)])
        return code, out.getvalue()

    def test_a_glued_waw_fails_and_names_the_scene(self):
        code, out = self.run_on({"id": "d/s", "scenes": [
            {"id": "s1", "items": ["استخدم \u0648hono/adapter هنا"]}]})
        self.assertEqual(code, 1)
        self.assertIn("s1", out)
        self.assertIn("glues Arabic", out)

    def test_a_backtick_fails(self):
        code, out = self.run_on({"id": "d/s", "scenes": [
            {"id": "s1", "items": ["ثم `npm` مباشرة"]}]})
        self.assertEqual(code, 1)
        self.assertIn("backtick", out)

    def test_a_clean_spec_passes(self):
        code, out = self.run_on({"id": "d/s", "scenes": [
            {"id": "s1", "items": ["استخدم \u0648 hono/adapter هنا"]}]})
        self.assertEqual(code, 0)
        self.assertIn("0 with problems", out)

    def test_an_unreadable_spec_is_a_problem_not_a_crash(self):
        out = io.StringIO()
        with redirect_stdout(out):
            code = check_spec.main(["/nonexistent/spec.json"])
        self.assertEqual(code, 1)
        self.assertIn("cannot read the spec", out.getvalue())


if __name__ == "__main__":
    unittest.main()
