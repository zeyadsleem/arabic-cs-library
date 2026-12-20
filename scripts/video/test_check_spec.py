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
        # --no-heads on purpose: these cases judge text rules, and without it the
        # running-head probe decides the exit code. That probe needs a browser, so on
        # a runner without one every case here returned 2 - "could not do its job" -
        # and these assertions read that as the rule failing. The probe has its own
        # case below, which says what exit 2 means instead of hiding it.
        out = io.StringIO()
        with redirect_stdout(out):
            code = check_spec.main(["--no-heads", write(spec)])
        return code, out.getvalue()

    def test_a_run_that_cannot_probe_heads_says_so_with_exit_2(self):
        # Exit 2 is the command saying it could not do its job, and it is the right
        # answer when the head probe has no browser to ask. This case asserts that
        # contract where it applies and names it where it does not, rather than
        # letting an exit-2 be read as a pass or a rule failure.
        out = io.StringIO()
        with redirect_stdout(out):
            code = check_spec.main([write({"id": "d/s", "scenes": [
                {"id": "s1", "items": ["استخدم hono/adapter هنا"]}]})])
        if code == 2:
            self.assertIn("needs a browser", out.getvalue())
        else:
            self.skipTest(f"a browser answered the head probe here (exit {code}), so the "
                          f"no-browser path cannot be exercised on this machine")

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

    def test_an_unknown_template_fails_before_the_build_can_refuse_it(self):
        # The code card is the section template with a code field. Writing
        # template "code" passed every other check and failed at the build, after
        # the clips were voiced: six scenes across five specs on 20 Dec.
        code, out = self.run_on({"id": "d/s", "scenes": [
            {"id": "s1", "template": "code", "code": "npm test"}]})
        self.assertEqual(code, 1)
        self.assertIn("s1", out)
        self.assertIn("not one the renderer knows", out)

    def test_every_template_the_renderer_knows_passes(self):
        from scripts.video import scenes
        code, out = self.run_on({"id": "d/s", "scenes": [
            {"id": "s1", "template": name, "title": "x"} for name in sorted(scenes.TEMPLATES)]})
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


class ChapterOrdinalWords(unittest.TestCase):
    """Words are numbers, including the compound the forties and up need.

    ostep chapter 46's cards print الفصل السادس والأربعون and the parser read that
    as 6, so two correct cards were reported as class A contradictions. The tens
    table stopped at الثلاثون and every compound from 41 up lost its second half.
    """

    def test_forties_compounds(self):
        import qc
        self.assertEqual(qc.chapter_ordinal("الفصل السادس والأربعون")[0], 46)
        self.assertEqual(qc.chapter_ordinal("الفصل السابع والأربعون")[0], 47)
        self.assertEqual(qc.chapter_ordinal("الفصل الحادي والأربعون")[0], 41)
        self.assertEqual(qc.chapter_ordinal("الفصل الرابع والأربعين")[0], 44)

    def test_fifties_to_nineties(self):
        import qc
        self.assertEqual(qc.chapter_ordinal("الفصل الخامس والأربعون")[0], 45)
        self.assertEqual(qc.chapter_ordinal("الفصل الثالث والخمسون")[0], 53)
        self.assertEqual(qc.chapter_ordinal("الفصل التاسع والتسعون")[0], 99)

    def test_low_compounds_still_parse(self):
        import qc
        self.assertEqual(qc.chapter_ordinal("الفصل الثاني والثلاثون")[0], 32)
        self.assertEqual(qc.chapter_ordinal("الفصل الثالث والعشرون")[0], 23)


class DurationBaseline(unittest.TestCase):
    def test_accepts_existing_count_fails_growth_and_reports_improvement(self):
        from unittest.mock import patch

        with tempfile.TemporaryDirectory() as root:
            path = os.path.join(root, 'baseline.json')
            with open(path, 'w', encoding='utf-8') as f:
                json.dump({'specs_without_durations': 1, 'specs_at_measurement': 2,
                           'measured_at': '2026-12-15'}, f)
            tree = os.path.join(root, 'specs')
            nested = os.path.join(tree, 'book', 'nested')
            os.makedirs(nested)

            def run(duration):
                for name, seconds in [('a', 0), ('b', duration)]:
                    with open(os.path.join(nested, name + '.json'), 'w', encoding='utf-8') as f:
                        json.dump({'id': name, 'scenes': [{'id': name + '-1', 'duration': seconds}]}, f)
                out = io.StringIO()
                with redirect_stdout(out):
                    code = check_spec.main(['--no-heads', '--duration-baseline', tree])
                return code, out.getvalue()

            with patch.object(check_spec, 'SPEC_ROOT', tree), patch.object(check_spec, 'DURATION_BASELINE', path):
                good, good_log = run(1)
                bad, bad_log = run(0)
                self.assertEqual(good, 0, good_log)
                self.assertIn('1 of 2 readable specs declare a duration on every scene', good_log)
                self.assertEqual(bad, 1, bad_log)
                self.assertIn('regressed by 1 spec(s)', bad_log)
                self.assertIn('nested/b.json', bad_log)
                ok, msg = check_spec.duration_baseline_status(0)
                self.assertTrue(ok)
                self.assertIn('consider lowering the baseline', msg)
