"""The stale-card selftest must not pass on cases that did not run.

On 21 Dec 2026 the selftest scored `len(CALIBRATION) - bad`, so a case whose film was
not on the box counted as a pass: with none of the nine films present it printed
"9 of 9 cases behaved as expected" and exited 0 having compared nothing. That green is
what a builder reads before trusting the check, so the counting is worth a test of its
own. The measurement is stubbed; what is under test is which cases count.
"""
from __future__ import annotations

import io
import os
import sys
import unittest
from contextlib import redirect_stdout

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import check_stale_card as gate  # noqa: E402

TOTAL = len(gate.CALIBRATION)
WINDOW = {path: (lo, hi) for path, (lo, hi), _what in gate.CALIBRATION}


def in_window(path):
    """A measurement that lands inside that case's own window, whatever it is."""
    lo, hi = WINDOW[path]
    return (lo, "a real window", 10.0) if lo == hi else (min(hi, max(lo, 3.0)), "a real window", 10.0)


def run(exists, judge):
    out = io.StringIO()
    with redirect_stdout(out):
        code = gate.selftest(exists=exists, judge=judge)
    return code, out.getvalue()


class SelftestCountsOnlyCasesThatRan(unittest.TestCase):
    def test_every_case_present_and_in_its_window_passes(self):
        code, out = run(lambda path: True, in_window)
        self.assertEqual(code, 0, out)
        self.assertIn("%d of %d case(s) ran, 0 skipped, 0 failed" % (TOTAL, TOTAL), out)
        self.assertIn("selftest passed", out)

    def test_no_film_on_the_box_fails_and_says_nothing_was_compared(self):
        code, out = run(lambda path: False, in_window)
        self.assertEqual(code, 1, out)
        self.assertIn("0 of %d case(s) ran, %d skipped" % (TOTAL, TOTAL), out)
        self.assertIn("no case could run, so nothing was compared", out)
        self.assertNotIn("selftest passed", out)

    def test_one_case_present_is_reported_as_one_case_not_as_all_of_them(self):
        only = gate.CALIBRATION[0][0]
        code, out = run(lambda path: path == only, in_window)
        self.assertEqual(code, 0, out)
        self.assertIn("1 of %d case(s) ran, %d skipped" % (TOTAL, TOTAL - 1), out)

    def test_a_case_outside_its_window_fails(self):
        code, out = run(lambda path: True, lambda path: (999.0, "a real window", 10.0))
        self.assertEqual(code, 1, out)
        self.assertIn("FAIL", out)
        self.assertIn("selftest FAILED", out)

    def test_a_case_that_cannot_be_judged_fails_rather_than_skipping(self):
        code, out = run(lambda path: True, lambda path: (None, "no picture", None))
        self.assertEqual(code, 1, out)
        self.assertIn("could not judge", out)


if __name__ == "__main__":
    unittest.main()
