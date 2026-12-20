"""The closing note has two forms: the source one a spec stores, the frame one a card prints.

An authoring script that writes a closing note must call card_note_plain. The isolates
card_note adds are a property of the rendered card - a Latin run inside a right-to-left
line moves under the bidi algorithm unless it is wrapped - and a spec that stores them
makes every later rebuild either reprint them or nest another pair. On 20 Dec the build
wrote its in-memory spec back over the file and 51 closing notes kept the pair; the
writer that caused it is fixed, and these tests keep the two forms from merging again.

Run from the repo root: python3 -m unittest scripts.video.test_card_note_forms
"""

import unittest

from scripts.video import qc

LRI = "\u2066"
PDI = "\u2069"
ISOLATES = (LRI, PDI)

LICENCES = {
    "plain": {"book_slug": "plain", "marker_required": "none stated"},
    "unchecked": {"book_slug": "unchecked", "marker_required": "UNVERIFIED"},
    "cc": {"book_slug": "cc", "marker_required": "(CC BY-NC-ND 4.0)",
           "licence_id": "CC BY-NC-ND 4.0"},
    "named": {"book_slug": "named", "marker_required": "(CC BY-SA 4.0)",
              "licence_id": "CC BY-SA 4.0"},
    "url": {"book_slug": "url", "marker_required": "",
            "required_credit": "A Book — Someone (CC BY) https://example.org/licence/"},
}


class TwoForms(unittest.TestCase):
    def cases(self):
        return [("plain", "A Book — Someone (CC BY)"),
                ("unchecked", "A Book — Someone (CC BY)"),
                ("cc", "A Book — Someone"),
                ("cc", "A Book — Someone (CC BY-NC-ND 4.0)"),
                ("named", "A Book — Someone (CC BY-SA 4.0)"),
                ("url", "A Book — Someone (CC BY) https://example.org/licence/")]

    def test_the_source_form_never_carries_an_isolate(self):
        for book, note in self.cases():
            out = qc.card_note_plain(book, note, LICENCES)
            for ch in ISOLATES:
                self.assertNotIn(ch, out, "%s %r leaked %r" % (book, note, ch))

    def test_the_rendered_form_is_the_source_form_plus_isolates(self):
        for book, note in self.cases():
            plain = qc.card_note_plain(book, note, LICENCES)
            rendered = qc.card_note(book, note, LICENCES)
            self.assertEqual(rendered.replace(LRI, "").replace(PDI, ""), plain)

    def test_the_marker_is_isolated_only_on_the_card(self):
        plain = qc.card_note_plain("cc", "A Book — Someone", LICENCES)
        rendered = qc.card_note("cc", "A Book — Someone", LICENCES)
        self.assertTrue(plain.endswith("(CC BY-NC-ND 4.0)"))
        self.assertIn(LRI + "(CC BY-NC-ND 4.0)" + PDI, rendered)

    def test_a_credit_that_already_names_the_licence_is_not_appended(self):
        plain = qc.card_note_plain("cc", "A Book — Someone (CC BY-NC-ND 4.0)", LICENCES)
        self.assertEqual(plain.count("CC BY-NC-ND 4.0"), 1)

    def test_an_unverified_row_prints_the_credit_alone_in_both_forms(self):
        for form in (qc.card_note_plain, qc.card_note):
            out = form("unchecked", "A Book — Someone (CC BY)", LICENCES)
            self.assertNotIn("UNVERIFIED", out)

    def test_a_url_in_the_credit_is_isolated_on_the_card_only(self):
        rendered = qc.card_note("url", "A Book — Someone (CC BY) https://example.org/licence/",
                                LICENCES)
        self.assertIn(LRI, rendered)
        plain = qc.card_note_plain("url", "A Book — Someone (CC BY) https://example.org/licence/",
                                   LICENCES)
        self.assertNotIn(LRI, plain)


if __name__ == "__main__":
    unittest.main()
