"""The card carries the terms group its register row requires."""
import unittest

import qc

LUKE = {"licence_id": "none stated", "marker_required": "",
        "required_credit": "Use The Index, Luke — \u2066use-the-index-luke.com\u2069 "
                           "(كل الحقوق محفوظة — Markus Winand)",
        "translation_line": "هذه ترجمة عربية غير رسمية"}
GROUP = "(كل الحقوق محفوظة — Markus Winand)"


class RegisterTerms(unittest.TestCase):
    def test_a_book_with_no_marker_still_gets_its_terms_group(self):
        out = qc.card_note("use-the-index-luke", "Use The Index, Luke — x",
                           {"use-the-index-luke": LUKE})
        self.assertIn(GROUP, out)

    def test_the_group_comes_before_the_translation_sentence(self):
        out = qc.card_note("use-the-index-luke", "Use The Index, Luke — x",
                           {"use-the-index-luke": LUKE})
        self.assertTrue(out.index(GROUP) < out.index("هذه ترجمة عربية غير رسمية"))

    def test_the_name_is_not_printed_twice(self):
        out = qc.card_note("use-the-index-luke", "Use The Index, Luke — x",
                           {"use-the-index-luke": LUKE})
        self.assertEqual(out.count("Use The Index, Luke"), 1)

    def test_it_is_appended_once(self):
        first = qc.card_note("use-the-index-luke", "Use The Index, Luke — x",
                             {"use-the-index-luke": LUKE})
        again = qc.card_note("use-the-index-luke", first, {"use-the-index-luke": LUKE})
        self.assertEqual(again.count(GROUP), 1)

    def test_a_card_that_already_carries_its_group_is_untouched(self):
        row = {"licence_id": "CC BY-NC-SA 4.0", "marker_required": "(CC BY-NC-SA 4.0)",
               "required_credit": "Hello Algo — krahets (CC BY-NC-SA 4.0)"}
        self.assertEqual(qc.card_note("hello-algo", "Hello Algo — krahets (CC BY-NC-SA 4.0)",
                                      {"hello-algo": row}),
                         "Hello Algo — krahets (CC BY-NC-SA 4.0)")

    def test_a_row_with_no_terms_group_is_untouched(self):
        row = {"required_credit": "Operating Systems: Three Easy Pieces — Remzi and Andrea"}
        self.assertEqual(qc.card_note("ostep", "Operating Systems: Three Easy Pieces — Remzi & Andrea",
                                      {"ostep": row}),
                         "Operating Systems: Three Easy Pieces — Remzi & Andrea")


if __name__ == "__main__":
    unittest.main()
