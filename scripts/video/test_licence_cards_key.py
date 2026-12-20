# -*- coding: utf-8 -*-
"""The card gate's credit comparison must not fail on the renderer's own joiner.

qc.card_note joins the credit, a book's rights group and the translation sentence with
" · ", while required_credit in video/licences.tsv carries the same content without that
separator. Comparing the raw strings failed every use-the-index-luke card - 27 of them -
on the joiner alone, and the wave budget then hid the failures. These tests hold the
normalisation and the case that must still fail: a card that does not print the credit.
"""
import importlib.util
import os
import sys
import unittest

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)

import qc  # noqa: E402

_spec = importlib.util.spec_from_file_location(
    "check_licence_cards", os.path.join(REPO, "scripts", "check-licence-cards.py"))
cards = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(cards)

LUKE_CREDIT = ("Use The Index, Luke — \u2066use-the-index-luke.com\u2069 "
               "(كل الحقوق محفوظة — Markus Winand)")


class CardKeyTest(unittest.TestCase):

    def rendered(self, stored="Use The Index, Luke — use-the-index-luke.com"):
        licences = {"use-the-index-luke": {"required_credit": LUKE_CREDIT,
                                           "marker_required": "", "licence_id": "none stated"}}
        return cards.norm(qc.card_note("use-the-index-luke", stored, licences))

    def test_the_joiner_is_read_as_whitespace(self):
        printed = self.rendered()
        self.assertIn(" · ", printed, printed)
        self.assertIn(cards.card_key(LUKE_CREDIT), cards.card_key(printed))

    def test_the_raw_comparison_would_have_failed_it(self):
        printed = self.rendered()
        self.assertNotIn(cards.norm(LUKE_CREDIT), printed)

    def test_a_card_without_the_rights_group_still_fails(self):
        printed = cards.norm("Use The Index, Luke — use-the-index-luke.com")
        self.assertNotIn(cards.card_key(LUKE_CREDIT), cards.card_key(printed))

    def test_a_card_for_another_book_still_fails(self):
        printed = cards.norm("كتاب آخر — other.example.org · (كل الحقوق محفوظة — Someone)")
        self.assertNotIn(cards.card_key(LUKE_CREDIT), cards.card_key(printed))


if __name__ == "__main__":
    unittest.main()
