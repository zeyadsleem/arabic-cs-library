# -*- coding: utf-8 -*-
"""The card gate judges the card that ships, not the note the spec stores.

The renderer is what adds a book's rights group and its licence marker to a closing
card, so a comparison against the stored note fails every card of a book whose rights
group lives in the register - which is what happened to all 34 luke films while 27 of
them were excused by a debt list. These tests hold the three things that made the
difference: the rendered note is what is compared, the renderer's " · " separator is
not a difference in content, and a card that genuinely omits the credit still fails.
"""
import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import check_licence_per_video as gate  # noqa: E402
import qc  # noqa: E402

LUKE_CREDIT = ("Use The Index, Luke — \u2066use-the-index-luke.com\u2069 "
               "(كل الحقوق محفوظة — Markus Winand)")


class RenderedCardTest(unittest.TestCase):

    def licences(self, credit=LUKE_CREDIT):
        return {"use-the-index-luke": {"required_credit": credit, "marker_required": "",
                                       "licence_id": "none stated"}}

    def test_the_stored_note_alone_does_not_print_the_required_credit(self):
        """The note a luke spec stores carries no rights group; that is the defect."""
        stored = "Use The Index, Luke — use-the-index-luke.com"
        self.assertFalse(gate.prints_credit(LUKE_CREDIT, gate.norm(stored)))

    def test_the_rendered_card_does_print_it(self):
        stored = "Use The Index, Luke — use-the-index-luke.com"
        rendered = gate.norm(qc.card_note("use-the-index-luke", stored, self.licences()))
        self.assertIn("Markus Winand", rendered)
        self.assertTrue(gate.prints_credit(LUKE_CREDIT, rendered))

    def test_the_renderers_separator_is_not_a_difference_in_content(self):
        # The card joins the credit, the rights group and the translation sentence with
        # " · "; required_credit carries the same content without it.
        rendered = gate.norm("Use The Index, Luke — use-the-index-luke.com · "
                             "(كل الحقوق محفوظة — Markus Winand) · هذه ترجمة عربية غير رسمية")
        self.assertFalse(gate.credit_key(LUKE_CREDIT) in gate.credit_key(rendered))
        self.assertTrue(gate.prints_credit(LUKE_CREDIT, rendered))

    def test_a_card_that_omits_the_credit_still_fails(self):
        rendered = gate.norm("بعض الكتاب — كتاب آخر (كل الحقوق محفوظة — Someone Else)")
        self.assertFalse(gate.prints_credit(LUKE_CREDIT, rendered))

    def test_a_card_that_omits_the_rights_group_still_fails(self):
        rendered = gate.norm("Use The Index, Luke — use-the-index-luke.com")
        self.assertFalse(gate.prints_credit(LUKE_CREDIT, rendered))

    def test_no_required_credit_is_not_a_pass(self):
        self.assertFalse(gate.prints_credit("", gate.norm("anything at all")))


if __name__ == "__main__":
    unittest.main()
