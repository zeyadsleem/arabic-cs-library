"""Tests for qc.head_notes: figures and ordinals at the start of a card line.

The fault these cover is the one no string gate can see: the spec is right and the
rendered line is not. A head or a closing note that opens with a figure reorders in
the RTL container, so the check reports rather than fails.
"""
import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import qc  # noqa: E402


def spec(**kw):
    base = {"book": "500-lines", "head_left": "500 Lines or Less (خمسمئة سطر أو أقل)",
            "head_right": "Chapter 1", "scenes": []}
    base.update(kw)
    return base


def closing(note):
    return [{"id": "s9", "template": "closing", "title": "x", "url": "/a/", "note": note}]


class NoteDirectionIsolation(unittest.TestCase):
    """A note that opens with a digit is only a defect when nothing isolates it."""

    def _with_element(self, element):
        original = qc.note_element
        qc.note_element = lambda scene: element
        self.addCleanup(setattr, qc, "note_element", original)

    def test_a_plain_note_element_is_reported(self):
        self._with_element('<div style="font-size:20px">')
        notes = qc.head_notes({"scenes": closing("500 Lines or Less — Michael DiBernardo (CC BY)")})
        self.assertEqual(len(notes), 1)

    def test_a_note_element_with_dir_auto_is_quiet(self):
        self._with_element('<div dir="auto" style="font-size:20px">')
        notes = qc.head_notes({"scenes": closing("500 Lines or Less — Michael DiBernardo (CC BY)")})
        self.assertEqual(notes, [])


class HeadNotes(unittest.TestCase):
    def test_clean_spec_has_no_notes(self):
        self.assertEqual(qc.head_notes({"head_left": "Mathematics for Computer Science",
                                        "head_right": "Chapter 13 · Planar graphs",
                                        "scenes": closing("Hello Algo — krahets (CC BY-NC-SA 4.0)")}), [])

    def test_bilingual_head_opening_with_a_numeral(self):
        notes = qc.head_notes(spec())
        self.assertEqual(len(notes), 1)
        self.assertIn("head_left", notes[0])

    def test_arabic_only_head_opening_with_a_numeral_is_quiet(self):
        # A bare numeral in an Arabic-only line is the ordinary numeral case and
        # renders in place; only the bilingual head reorders.
        self.assertEqual(qc.head_notes({"head_left": "500 سطر أو أقل"}), [])

    def test_head_opening_with_a_figure_and_no_arabic(self):
        self.assertEqual(qc.head_notes({"head_right": "500 Lines or Less"}), [])

    def test_head_opening_with_a_figure_ordinal(self):
        notes = qc.head_notes({"head_right": "13th chapter"})
        self.assertEqual(len(notes), 1)
        self.assertIn("ordinal", notes[0])

    def test_head_opening_with_a_word_ordinal(self):
        notes = qc.head_notes({"head_left": "Third try"})
        self.assertEqual(len(notes), 1)
        self.assertIn("ordinal", notes[0])

    def test_arabic_ordinal_word_is_quiet(self):
        self.assertEqual(qc.head_notes({"head_right": "الفصل الثالث عشر: الرسوم المستوية"}), [])

    def test_closing_note_opening_with_a_digit_is_quiet_on_the_shipped_template(self):
        # scenes.closing puts dir="auto" on the note element, so the shipped template
        # isolates the note and the fault is gone from every card it draws. The fault
        # is still reported for an element without it: see NoteDirectionIsolation.
        self.assertEqual(qc.head_notes({"scenes": closing("500 Lines or Less — Michael DiBernardo (CC BY)")}), [])

    def test_closing_note_with_a_digit_inside_is_quiet(self):
        self.assertEqual(qc.head_notes({"scenes": closing("CC BY-NC-SA 4.0 — krahets")}), [])

    def test_closing_note_without_a_note_is_quiet(self):
        self.assertEqual(qc.head_notes({"scenes": closing("")}), [])

    def test_only_the_closing_scene_is_read(self):
        scenes = [{"id": "s1", "template": "takeaway", "note": "500 things"}]
        self.assertEqual(qc.head_notes({"scenes": scenes}), [])


class HeadClaimAgainstItsOwnPage(unittest.TestCase):
    """The head is the film's own page's title. A page that prints no number has no
    head that prints one, whatever book it belongs to."""

    def test_a_head_numbering_a_page_that_numbers_nothing_is_flagged(self):
        notes = qc.head_claim_notes({"book": "500-lines", "head_right": "Chapter 1 \u00b7 Blockcode (\u0627\u0644\u0641\u0635\u0644 \u0627\u0644\u0623\u0648\u0644)"},
                                    "Blockcode (\u0628\u0644\u0648\u0643 \u0643\u0648\u062f)")
        self.assertEqual(len(notes), 1)
        self.assertIn("page title prints no chapter number", notes[0])

    def test_a_page_that_prints_a_number_may_carry_it_in_the_head(self):
        self.assertEqual(qc.head_claim_notes({"book": "mathematics-for-cs",
                                              "head_right": "Chapter 13 \u00b7 Planar graphs"},
                                             "Chapter 13 \u00b7 Planar graphs"), [])

    def test_a_lecture_ordinal_is_a_number_the_page_must_print_too(self):
        notes = qc.head_claim_notes({"book": "kinney",
                                     "head_right": "Lecture 1 of 16 (\u0627\u0644\u0645\u062d\u0627\u0636\u0631\u0629 \u0661 \u0645\u0646 \u0661\u0666)"},
                                    "Claude Code Commands and Skills")
        self.assertEqual(len(notes), 1)
        self.assertIn("lecture", notes[0])

    def test_a_closing_byline_is_not_judged_against_this_page(self):
        # A closing card names the page it hands forward to, so its byline is the
        # destination's claim and belongs to the closing checks, not to this gate.
        notes = qc.head_claim_notes({"book": "hono", "scenes": [
            {"id": "c1", "template": "closing", "byline": "\u0627\u0644\u0641\u0635\u0644 \u0627\u0644\u0633\u0627\u062f\u0633 \u00b7 \u0627\u0644\u0623\u062f\u0644\u0629"}]}, "Notes")
        self.assertEqual(notes, [])

    def test_a_version_number_is_not_a_chapter_number(self):
        notes = qc.head_claim_notes({"book": "hono", "scenes": [
            {"id": "c1", "template": "closing", "byline": "\u0627\u0644\u0625\u0635\u062f\u0627\u0631 \u0627\u0644\u062e\u0627\u0645\u0633 \u00b7 \u0627\u0644\u0623\u062f\u0644\u0629"}]}, "Notes")
        self.assertEqual(notes, [])

    def test_a_plain_head_with_no_number_is_quiet(self):
        self.assertEqual(qc.head_claim_notes({"book": "hono", "head_right": "Routing"},
                                             "Routing"), [])


    def test_a_takeaway_card_pointing_forward_is_not_a_claim_about_this_page(self):
        # sicp 2-5 hands forward to chapter 3 with "إلى الفصل الثالث" and its closing
        # card is named after chapter 3. Both are right; neither is this page's number.
        spec = {"book": "sicp", "scenes": [
            {"id": "p10", "template": "takeaway", "eyebrow": "إلى الفصل الثالث"},
            {"id": "p11", "template": "closing", "eyebrow": "التالي",
             "title": "الوحدانية والكائنات والحالة"}]}
        self.assertEqual(qc.head_claim_findings(spec, "2.5 Generic Operations"), [])

    def test_a_head_that_contradicts_its_own_page_is_reported_as_contradicted(self):
        found = qc.head_claim_findings({"book": "x", "head_right": "Chapter 9"},
                                       "Chapter 2 \u00b7 Something")
        self.assertEqual(len(found), 1)
        self.assertEqual(found[0][0], "chapter")
        self.assertEqual(found[0][1], "contradicted")

    def test_a_page_number_is_its_leading_ordinal_not_a_phrase_in_its_name(self):
        self.assertEqual(qc.page_chapter_number("16. Appendix 1: Chapter 1 for Java Programmers"), 16)


    def test_a_page_that_prints_the_number_corroborates_the_card(self):
        # mathematics-for-cs prints "16 Generating Functions": the number is there,
        # with no separator after it, and a reader that needs "16." misses it.
        self.assertEqual(qc.head_claim_findings({"head_right": "Chapter 16"},
                                                "16 Generating Functions (\u0627\u0644\u062f\u0648\u0627\u0644 \u0627\u0644\u0645\u0648\u0644\u0651\u062f\u0629)"), [])

    def test_a_page_that_prints_a_different_number_contradicts_the_card(self):
        found = qc.head_claim_findings({"head_right": "Chapter 17"}, "16 Generating Functions")
        self.assertEqual(found[0][1], "contradicted")

    def test_a_book_title_starting_with_a_big_number_is_not_a_chapter(self):
        self.assertIsNone(qc.page_chapter_number("500 Lines or Less (\u062e\u0645\u0633\u0645\u0626\u0629 \u0633\u0637\u0631 \u0623\u0648 \u0623\u0642\u0644)"))


class CardOrdinalAgainstItsPage(unittest.TestCase):
    """Class A contradicts a number the book prints; class B prints one where it prints none."""

    structure = {"chapters": [{"key": "a"}, {"key": "b"}, {"key": "c"}, {"key": "d"}]}

    def classes(self, spec, titles=None, nav=None, numbers=False):
        return qc.card_ordinal_classes(spec, self.structure, ("x", "c", "index"), titles, nav, numbers)

    def test_a_head_agreeing_with_its_page_is_clean(self):
        class Titles:
            def get(self, key):
                return "Chapter 3 Something" if key else None
        spec = {"book": "x", "head_right": "Chapter three", "scenes": []}
        a, b, u = self.classes(spec, Titles())
        self.assertEqual((a, b), ([], []))

    def test_a_head_contradicting_its_page_is_class_a(self):
        class Titles:
            def get(self, key):
                return "Chapter 9 Something" if key else None
        spec = {"book": "x", "head_right": "Chapter three", "scenes": []}
        a, b, u = self.classes(spec, Titles())
        self.assertEqual(len(a), 1)
        self.assertIn("should print 9", a[0])

    def test_a_closing_byline_naming_the_destination_number_is_clean(self):
        class Titles:
            def get(self, key):
                return "Chapter 4 Destination" if key else None
        spec = {"book": "x", "scenes": [
            {"id": "s1", "template": "closing", "byline": "الفصل الرابع", "url": "/book/x/d/index/"}]}
        a, b, u = self.classes(spec, Titles())
        self.assertEqual((a, b), ([], []))

    def test_a_closing_byline_contradicting_the_destination_is_class_a(self):
        class Titles:
            def get(self, key):
                return "Chapter 4 Destination" if key else None
        spec = {"book": "x", "scenes": [
            {"id": "s1", "template": "closing", "byline": "الفصل الثاني", "url": "/book/x/d/index/"}]}
        a, b, u = self.classes(spec, Titles())
        self.assertEqual(len(a), 1)
        self.assertIn("should print 4", a[0])

    def test_an_ordinal_on_a_book_that_numbers_nothing_is_class_b(self):
        spec = {"book": "x", "head_right": "Chapter three", "scenes": []}
        a, b, u = self.classes(spec, None, None, False)
        self.assertEqual(a, [])
        self.assertEqual(len(b), 1)
        self.assertIn("numbers nothing", b[0])

    def test_a_page_without_a_number_in_a_numbered_book_is_unjudged(self):
        spec = {"book": "x", "head_right": "Chapter three", "scenes": []}
        a, b, u = self.classes(spec, None, None, True)
        self.assertEqual((a, b), ([], []))
        self.assertEqual(len(u), 1)

    def test_the_book_nav_decides_before_the_page_title(self):
        spec = {"book": "x", "head_right": "Chapter 0", "scenes": []}
        a, b, u = self.classes(spec, None, {"c": 0}, True)
        self.assertEqual((a, b), ([], []))

    def test_an_unresolved_referent_is_skipped_not_guessed(self):
        spec = {"book": "x", "head_right": "Chapter one", "scenes": []}
        a, b, u = qc.card_ordinal_classes(spec, self.structure, None, None, None, False)
        self.assertEqual((a, b, u), ([], [], []))
if __name__ == "__main__":
    unittest.main()
