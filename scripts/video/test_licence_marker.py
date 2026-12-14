# -*- coding: utf-8 -*-
"""The marker is appended only to a credit that names no licence at all.

Three shapes, and the first two shipped a duplicate licence before this test existed:
a credit whose licence sits inside a longer bracket (Crafting Interpreters), a credit
that ends in the exact marker, and a credit that names no licence.
"""
import unittest

import qc

ROW = {"book_slug": "crafting-interpreters", "licence_id": "CC BY-NC-ND 4.0",
       "marker_required": "(CC BY-NC-ND 4.0)"}
NONE = {"book_slug": "ostep", "licence_id": "none stated", "marker_required": ""}


class MarkerAppendTest(unittest.TestCase):
    def test_bracket_that_continues_past_the_id_does_not_append(self):
        note = ("Crafting Interpreters — Robert Nystrom "
                "(CC BY-NC-ND 4.0 for the text / MIT for the code)")
        out = qc.card_note("crafting-interpreters", note, {"crafting-interpreters": ROW})
        self.assertEqual(out.count("CC BY-NC-ND 4.0"), 1, out)

    def test_credit_ending_in_the_exact_marker_does_not_append(self):
        note = "High Performance Browser Networking — Ilya Grigorik (CC BY-NC-ND 4.0)"
        out = qc.card_note("hpbn", note, {"hpbn": ROW})
        self.assertEqual(out.count("CC BY-NC-ND 4.0"), 1, out)

    def test_credit_with_no_licence_appends_once(self):
        note = "Some Book — An Author"
        out = qc.card_note("crafting-interpreters", note, {"crafting-interpreters": ROW})
        self.assertEqual(out.count("(CC BY-NC-ND 4.0)"), 1, out)
        self.assertIn("\u2066(CC BY-NC-ND 4.0)\u2069", out)

    def test_no_licence_book_is_left_alone(self):
        note = "The AHA Stack — Flavio Copes (المصدر لا يذكر ترخيصًا)"
        out = qc.card_note("ostep", note, {"ostep": NONE})
        self.assertIn("المصدر لا يذكر ترخيصًا", out)
        self.assertNotIn("CC BY", out)


if __name__ == "__main__":
    unittest.main()
