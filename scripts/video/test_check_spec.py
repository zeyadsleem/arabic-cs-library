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


class ClosingLinks(unittest.TestCase):
    """A closing card's url must name a page the site builds.

    The manifest carries chapter and slug, not a path. Where the two are equal,
    joining them and dropping the repeat gives a path one segment short, and the
    card ships a dead link.
    """

    INDEX = ({( "sql-mystery", "index", "index"), ("pgexercises", "recursive", "index")},
             {"sql-mystery", "pgexercises"})

    def check(self, url):
        return check_spec.check_links(
            {"scenes": [{"id": "s1", "url": url}]}, self.INDEX)

    def test_the_real_page_passes(self):
        self.assertEqual(self.check("/book/sql-mystery/index/index/"), [])

    def test_a_missing_trailing_slash_still_passes(self):
        self.assertEqual(self.check("/book/pgexercises/recursive/index"), [])

    def test_a_collapsed_path_is_refused_with_the_page_it_meant(self):
        found = self.check("/book/sql-mystery/index/")
        self.assertEqual(len(found), 1)
        self.assertIn("/book/sql-mystery/index/index/", found[0])

    def test_an_unknown_book_is_refused(self):
        found = self.check("/book/not-a-book/")
        self.assertEqual(len(found), 1)
        self.assertIn("names no book", found[0])

    def test_an_off_site_link_is_left_alone(self):
        self.assertEqual(self.check("https://ocaml.org/manual/5.5/"), [])

    def test_a_book_landing_passes(self):
        self.assertEqual(self.check("/book/pgexercises/"), [])

    def test_no_manifest_means_no_check_rather_than_a_false_alarm(self):
        self.assertEqual(check_spec.check_links(
            {"scenes": [{"id": "s1", "url": "/book/nope/index/"}]}, None), [])


if __name__ == "__main__":
    unittest.main()
