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


class HeadChapterInvention(unittest.TestCase):
    """Only a book the table says numbers nothing can have an invented chapter."""

    def test_not_numbered_book_with_a_chapter_head_is_flagged(self):
        notes = qc.head_chapter_notes({"book": "500-lines", "head_right": "Chapter 1 · Blockcode (الفصل الأول)"},
                                      "not-numbered")
        self.assertEqual(len(notes), 1)
        self.assertIn("invented", notes[0])

    def test_numbered_book_is_quiet(self):
        self.assertEqual(qc.head_chapter_notes({"book": "mathematics-for-cs",
                                                "head_right": "Chapter 13 · Planar graphs"},
                                               "numbered"), [])

    def test_unknown_book_is_quiet(self):
        self.assertEqual(qc.head_chapter_notes({"book": "somewhere", "head_right": "Chapter 4 · X"}, "unknown"), [])

    def test_a_book_with_no_row_is_quiet(self):
        self.assertEqual(qc.head_chapter_notes({"book": "somewhere", "head_right": "Chapter 4 · X"}, ""), [])

    def test_an_arabic_ordinal_in_a_closing_byline_is_flagged(self):
        notes = qc.head_chapter_notes({"book": "hono", "scenes": [
            {"id": "c1", "template": "closing", "byline": "الفصل السادس · الأدلة"}]}, "not-numbered")
        self.assertEqual(len(notes), 1)
        self.assertIn("byline", notes[0])

    def test_a_version_number_is_not_a_chapter_number(self):
        notes = qc.head_chapter_notes({"book": "hono", "scenes": [
            {"id": "c1", "template": "closing", "byline": "الإصدار الخامس · الأدلة"}]}, "not-numbered")
        self.assertEqual(notes, [])

    def test_partly_numbered_is_quiet(self):
        self.assertEqual(qc.head_chapter_notes({"book": "somewhere", "head_right": "Chapter 4 · X"},
                                               "partly-numbered"), [])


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
