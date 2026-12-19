"""A closing card's licence line comes from video/licences.tsv, not from the spec.

The spec's note is written from library.json, whose licence field is prose. Printed
verbatim it claimed licences nobody established: sixteen OSTEP cards printed
"(CC BY)" for a book whose preface reserves copyright, and the game-programming card
printed an MIT half the table does not carry. build.apply_licence_line rewrites the
note through qc.card_note before any card is rendered, so a rebuild cannot reprint
the prose and undo a card that was corrected on the append path.

Run from the repo root: python3 -m unittest scripts.video.test_licence_line
"""

import unittest

from scripts.video import build, qc


def spec(book, note):
    return {"book": book,
            "scenes": [{"id": "close", "template": "closing", "note": note}]}


class CardNote(unittest.TestCase):
    licences = {"none-stated": {"book_slug": "none-stated", "marker_required": ""},
                "plain": {"book_slug": "plain", "marker_required": "none stated"},
                "unchecked": {"book_slug": "unchecked", "marker_required": "UNVERIFIED"},
                "cc": {"book_slug": "cc", "marker_required": "(CC BY-NC-ND 4.0)"}}

    def test_a_row_with_no_marker_prints_the_credit_alone(self):
        self.assertEqual(qc.card_note("plain", "A Book — Someone (CC BY)", self.licences),
                         "A Book — Someone")

    def test_an_unverified_row_prints_the_credit_alone(self):
        self.assertEqual(qc.card_note("unchecked", "A Book — Someone (MIT)", self.licences),
                         "A Book — Someone")

    def test_a_marker_row_prints_the_table_marker_not_the_specs(self):
        self.assertEqual(qc.card_note("cc", "A Book — Someone (MIT)", self.licences),
                         "A Book — Someone \u2066(CC BY-NC-ND 4.0)\u2069")

    def test_a_marker_row_adds_the_marker_when_the_spec_has_none(self):
        self.assertEqual(qc.card_note("cc", "A Book — Someone", self.licences),
                         "A Book — Someone \u2066(CC BY-NC-ND 4.0)\u2069")

    def test_a_note_that_already_carries_the_marker_is_not_doubled(self):
        self.assertEqual(qc.card_note("cc", "A Book — Someone (CC BY-NC-ND 4.0)", self.licences),
                         "A Book — Someone (CC BY-NC-ND 4.0)")

    def test_a_bracketed_part_of_the_credit_survives(self):
        self.assertEqual(qc.card_note("plain", "The Little Schemer (Second Edition)", self.licences),
                         "The Little Schemer (Second Edition)")

    def test_a_licence_bracket_that_is_not_the_tables_is_replaced(self):
        self.assertEqual(qc.card_note("cc", "A Book — Someone (CC BY)", self.licences),
                         "A Book — Someone \u2066(CC BY-NC-ND 4.0)\u2069")

    def test_a_book_missing_from_the_table_keeps_only_its_credit(self):
        self.assertEqual(qc.card_note("absent", "A Book — Someone (CC BY)", self.licences),
                         "A Book — Someone")


class ApplyLicenceLine(unittest.TestCase):
    def test_ostep_prints_its_credit_alone(self):
        out = build.apply_licence_line(
            spec("ostep", "Operating Systems: Three Easy Pieces — Remzi and Andrea "
                          "Arpaci-Dusseau (CC BY)"))
        self.assertEqual(out["scenes"][0]["note"],
                         "Operating Systems: Three Easy Pieces — Remzi and Andrea "
                         "Arpaci-Dusseau")

    def test_ocaml_keeps_its_table_marker(self):
        out = build.apply_licence_line(
            spec("ocaml-cs3110", "OCaml Programming — Michael R. Clarkson et al."))
        self.assertIn("CC BY-NC-ND", out["scenes"][0]["note"])

    def test_a_scene_that_is_not_the_closing_card_is_untouched(self):
        s = {"book": "ostep", "scenes": [
            {"id": "s1", "template": "section", "note": "A note (CC BY)"},
            {"id": "close", "template": "closing", "note": "B — C (CC BY)"}]}
        out = build.apply_licence_line(s)
        self.assertEqual(out["scenes"][0]["note"], "A note (CC BY)")


if __name__ == "__main__":
    unittest.main()


class LicenceGateExemption(unittest.TestCase):
    """A book marked unverified is exempted, and the exemption is recorded, not silent.

    qc.gate_licence_line skips the licence check for a row whose status or marker says
    unverified. That skip is right - an unknown stays visible as an unknown - but an
    exemption nobody can see is how a book stays unverified for years while every run
    reports clean. The gate records the book so check_spec can print it once per run.
    """

    def setUp(self):
        qc.UNVERIFIED_SEEN.clear()

    def test_an_unverified_status_is_recorded_and_not_judged(self):
        licences = {"b": {"book_slug": "b", "marker": "(MIT)", "status": "unverified"}}
        self.assertEqual(qc.gate_licence_line(spec("b", "no marker on this card"), licences), [])
        self.assertEqual(qc.UNVERIFIED_SEEN, ["b"])

    def test_the_marker_column_can_mark_a_row_unverified_too(self):
        licences = {"b": {"book_slug": "b", "marker": "UNVERIFIED", "status": ""}}
        self.assertEqual(qc.gate_licence_line(spec("b", "no marker on this card"), licences), [])
        self.assertEqual(qc.UNVERIFIED_SEEN, ["b"])

    def test_a_judged_row_is_not_recorded(self):
        licences = {"b": {"book_slug": "b", "marker": "(MIT)", "status": ""}}
        qc.gate_licence_line(spec("b", "no marker on this card"), licences)
        self.assertEqual(qc.UNVERIFIED_SEEN, [])

    def test_a_book_with_no_row_is_not_recorded(self):
        qc.gate_licence_line(spec("missing", "anything"), {})
        self.assertEqual(qc.UNVERIFIED_SEEN, [])
