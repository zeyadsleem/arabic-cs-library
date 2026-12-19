"""The card says the page is an Arabic translation when the register row carries one."""
import unittest

import qc

ROW = {"licence_id": "none stated", "marker_required": "",
       "required_credit": "Use The Index, Luke — x (كل الحقوق محفوظة — Markus Winand)",
       "translation_line": "هذه ترجمة عربية غير رسمية"}
SENT = "هذه ترجمة عربية غير رسمية"


class TranslationLine(unittest.TestCase):
    def test_an_empty_column_appends_nothing(self):
        row = dict(ROW, translation_line="")
        out = qc.card_note("use-the-index-luke", "Use The Index, Luke - x",
                           {"use-the-index-luke": row})
        # The terms group is a separate append (see test_register_terms); this asserts
        # the translation sentence specifically is absent when its column is empty.
        self.assertNotIn("ترجمة", out)

    def test_a_set_column_is_appended(self):
        out = qc.card_note("use-the-index-luke", "Use The Index, Luke - x",
                           {"use-the-index-luke": ROW})
        self.assertIn(SENT, out)

    def test_it_is_appended_once_even_when_the_note_already_carries_it(self):
        first = qc.card_note("use-the-index-luke", "Use The Index, Luke - x",
                             {"use-the-index-luke": ROW})
        again = qc.card_note("use-the-index-luke", first, {"use-the-index-luke": ROW})
        self.assertEqual(again.count(SENT), 1)

    def test_a_book_with_a_marker_gets_it_after_the_marker(self):
        row = {"licence_id": "CC BY-NC-SA 4.0", "marker_required": "(CC BY-NC-SA 4.0)",
               "required_credit": "Hello Algo — krahets (CC BY-NC-SA 4.0)",
               "translation_line": SENT}
        out = qc.card_note("hello-algo", "Hello Algo — krahets", {"hello-algo": row})
        self.assertTrue(out.index("(CC BY-NC-SA 4.0)") < out.index(SENT))


if __name__ == "__main__":
    unittest.main()
