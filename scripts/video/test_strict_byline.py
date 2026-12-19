"""The byline gate's own decision, proved on a deliberately broken baseline.

main's ruling of 15 Dec: a byline finding is fatal for the work in front of you and
a report for the standing population, because re-cutting the whole backlog would
cost weeks. Until 19 Dec a git diff decided which specs were "in front of you", and
on a shallow checkout that diff reads empty - so the gate reported a clean tree it
never looked at, on 984 specs, which is the normal case in CI. The decision moved to
video/byline-baseline.tsv: every spec is judged, a listed finding is printed and
allowed, an unlisted one fails the run, and a row whose finding is gone is stale.

Everything that ruling protects rests on three small functions now, so this is their
fixture. No git repository, because the point of the change is that there is no git
in the decision:

  * a finding the baseline does not list is new, and new is fatal;
  * a finding the baseline does list is known, and known is allowed;
  * a row whose finding is gone is stale, but only for a spec this run judged;
  * a baseline that cannot be read is reported, never silently treated as empty.

Run from the repo root: python3 -m unittest scripts.video.test_strict_byline
"""

import os
import tempfile
import unittest

from scripts.video import check_spec


SPEC = "video/specs/demo/demo.json"
FINDING = ("demo-p10: the closing byline 'القسم الأول' is not a shortening of the "
           "label its destination page prints 'Second'.")
OTHER = ("demo-p11: the closing byline 'القسم الثاني' is not a shortening of the "
         "label its destination page prints 'First'.")


class BylineBaseline(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.TemporaryDirectory()
        self.path = os.path.join(self.dir.name, "byline-baseline.tsv")

    def tearDown(self):
        self.dir.cleanup()

    def write(self, text):
        with open(self.path, "w", encoding="utf-8") as handle:
            handle.write(text)

    # --- the decision ---------------------------------------------------------
    def test_an_unlisted_finding_is_new_and_fatal(self):
        baseline = {(SPEC, FINDING)}
        known, new = check_spec.byline_verdict([FINDING, OTHER], SPEC, baseline)
        self.assertEqual(known, [FINDING])
        self.assertEqual(new, [OTHER])

    def test_a_listed_finding_is_known_and_allowed(self):
        baseline = {(SPEC, FINDING)}
        known, new = check_spec.byline_verdict([FINDING], SPEC, baseline)
        self.assertEqual(known, [FINDING])
        self.assertEqual(new, [])

    def test_the_same_finding_on_another_spec_is_new(self):
        # The key is the spec and the finding, not the finding alone: two specs can
        # carry the same words and only one of them is backlog.
        baseline = {(SPEC, FINDING)}
        known, new = check_spec.byline_verdict(
            [FINDING], "video/specs/demo/other.json", baseline)
        self.assertEqual(known, [])
        self.assertEqual(new, [FINDING])

    def test_no_findings_is_clean_whatever_the_baseline_holds(self):
        known, new = check_spec.byline_verdict([], SPEC, {(SPEC, FINDING)})
        self.assertEqual((known, new), ([], []))

    def test_whitespace_around_a_row_does_not_make_a_new_finding(self):
        self.write(f"{SPEC}\t  {FINDING}  \n")
        baseline, bad = check_spec.load_byline_baseline(self.path)
        self.assertEqual(bad, [])
        known, new = check_spec.byline_verdict([FINDING], SPEC, baseline)
        self.assertEqual((len(known), len(new)), (1, 0))

    # --- staleness ------------------------------------------------------------
    def test_a_row_whose_finding_is_gone_is_stale(self):
        baseline = {(SPEC, FINDING), (SPEC, OTHER)}
        stale = check_spec.stale_baseline_rows(baseline, {SPEC}, {(SPEC, FINDING)})
        self.assertEqual(stale, [(SPEC, OTHER)])

    def test_a_row_for_a_spec_this_run_did_not_judge_is_not_stale(self):
        # A worker checking one spec must not be told the rest of the file is stale.
        baseline = {(SPEC, FINDING)}
        stale = check_spec.stale_baseline_rows(baseline, set(), set())
        self.assertEqual(stale, [])

    # --- reading the file -----------------------------------------------------
    def test_comments_and_blank_lines_are_not_rows(self):
        self.write("# a comment\n\n" + f"{SPEC}\t{FINDING}\n")
        baseline, bad = check_spec.load_byline_baseline(self.path)
        self.assertEqual(bad, [])
        self.assertEqual(list(baseline), [(SPEC, FINDING)])

    def test_a_row_with_one_field_is_reported_not_ignored(self):
        self.write(f"{SPEC}\n")
        baseline, bad = check_spec.load_byline_baseline(self.path)
        self.assertEqual(baseline, {})
        self.assertEqual(len(bad), 1)
        self.assertIn("spec<TAB>finding", bad[0])

    def test_a_missing_baseline_is_reported_and_every_finding_is_new(self):
        baseline, bad = check_spec.load_byline_baseline(
            os.path.join(self.dir.name, "absent.tsv"))
        self.assertEqual(baseline, {})
        self.assertEqual(len(bad), 1)
        self.assertIn("--write-byline-baseline", bad[0])
        known, new = check_spec.byline_verdict([FINDING], SPEC, baseline)
        self.assertEqual((known, new), ([], [FINDING]))


if __name__ == "__main__":
    unittest.main()
