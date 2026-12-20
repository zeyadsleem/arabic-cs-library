"""The derived closing-name test: the card carries the destination's name, or it does not.

The cases are the shapes the library actually produces, so a change to the rule has to
face them rather than only the one it was written for.
"""
import unittest

import check_closing_names as c


class Carries(unittest.TestCase):
    def test_label_with_chrome_matches_a_card_that_prints_it(self):
        self.assertTrue(c.carries("الفصل العاشر · البحث الثنائي", "الفصل العاشر · البحث الثنائي"))

    def test_bare_name_matches_a_labelled_card(self):
        self.assertTrue(c.carries("الفصل العاشر · البحث الثنائي", "البحث الثنائي"))

    def test_bare_ordinal_that_is_a_prefix_matches(self):
        self.assertTrue(c.carries("القسم ٢٫٣", "القسم ٢٫٣ · البيانات الرمزية"))

    def test_a_different_subject_fails(self):
        self.assertFalse(c.carries("القسم ٢٫٤", "القسم ٢٫٣ · البيانات الرمزية"))

    def test_a_topic_sentence_fails(self):
        self.assertFalse(c.carries("القسم التالي: الخيوط وما يفعله نظام التشغيل",
                                   "الفيديو الرابع · التزامن"))

    def test_nothing_to_compare_is_not_a_pass(self):
        self.assertFalse(c.carries("الفصل الأول · شيء", None))
        self.assertFalse(c.carries("", "شيء"))


class NameOf(unittest.TestCase):
    def test_takes_the_segment_after_the_last_separator(self):
        self.assertEqual(c.name_of("الفصل العاشر · البحث الثنائي"), "البحث الثنائي")
        self.assertEqual(c.name_of("البحث الثنائي"), "البحث الثنائي")


if __name__ == "__main__":
    unittest.main()


class CodeSpansInTheDestinationName(unittest.TestCase):
    """A card cannot print a backtick, so a code span never decides a name.

    On 20 Dec two real cards were on the baseline for exactly this: the label read
    "مساعد `Factory`" and "`unknown` مقابل `any`", and the card prints the same words
    without the ticks. The ticks come off both sides and nothing else does, so the
    difference the card cannot show stops failing it and a difference in words still
    fails.
    """

    def test_a_name_that_differs_only_by_its_code_spans_passes(self):
        self.assertTrue(c.judged("الصفحة التالية · مساعد Factory", "مساعد `Factory`"))

    def test_a_name_that_differs_in_words_still_fails(self):
        self.assertFalse(c.judged("الصفحة التالية · مساعد Factory", "مساعد `Router`"))

    def test_a_card_that_prints_the_ticks_is_judged_the_same_way(self):
        self.assertTrue(c.judged("القسم التالي · `unknown` مقابل `any`", "`unknown` مقابل `any`"))

    def test_the_number_clause_survives_the_unwrapping(self):
        self.assertTrue(c.judged("الفيديو الثالث · `flushSync` والـ DOM", "`flushSync` والـ DOM"))
        self.assertFalse(c.judged("الفيديو الثالث · `flushSync` والـ DOM", "الفيديو الرابع · flushSync والـ DOM"))

    def test_plain_leaves_every_other_character_alone(self):
        self.assertEqual(c.plain("الفيديو ٢ · `a b` و`c`"), "الفيديو ٢ · a b وc")


class CodeSpansInAName(unittest.TestCase):
    """A card cannot print a backtick, so a code span never decides a name.

    On 20 Dec this same defect had to be fixed twice: closing-names compared a card
    to a destination whose Latin identifier was a markdown code span, and card-titles
    still did the same thing an hour later. The rule now lives in qc.unspan, and both
    checkers compare through it, so a difference the card is not allowed to show stops
    failing it and a difference in words still fails.
    """

    def test_unspan_unwraps_a_code_span_and_leaves_the_rest_alone(self):
        from scripts.video import qc
        self.assertEqual(qc.unspan("`flushSync` والـ DOM"), "flushSync والـ DOM")
        self.assertEqual(qc.unspan("فهرسة `ASC` و`DESC`"), "فهرسة ASC وDESC")
        self.assertEqual(qc.unspan("plain"), "plain")

    def test_a_name_that_differs_only_by_its_code_spans_passes(self):
        self.assertTrue(c.judged("الصفحة التالية · مساعد Factory", "مساعد `Factory`"))

    def test_a_name_that_differs_in_words_still_fails(self):
        self.assertFalse(c.judged("الصفحة التالية · مساعد Factory", "مساعد `Router`"))

    def test_the_card_titles_check_compares_through_the_same_function(self):
        import os
        here = os.path.dirname(os.path.abspath(__file__))
        with open(os.path.join(here, "check_card_titles.py"), encoding="utf-8") as fh:
            source = fh.read()
        self.assertIn("qc.unspan(", source)


class LatinOnlyPageTitles(unittest.TestCase):
    """A page named only in Latin still has a name a card can print.

    page_title() kept only the parenthetical Arabic half, so a Latin-only page gave an
    empty target and no card pointing at it could ever pass. Fifteen of one author's
    twenty new aosabook cards were in that state on 20 Dec, and six cards of the same
    shape were already in the tree.
    """

    def test_a_latin_only_page_title_returns_the_latin_half(self):
        self.assertEqual(c.page_title("aosabook", "v1-graphite", "index"), "Graphite")

    def test_a_page_with_an_arabic_half_still_returns_that(self):
        title = c.page_title("ostep", "threads-cv", "index")
        self.assertTrue(title)
        self.assertFalse(title.strip().startswith("Chapter"))

    def test_a_card_naming_a_latin_only_page_passes(self):
        self.assertTrue(c.judged("الفيديو الأول · Graphite", "Graphite"))

    def test_a_card_naming_something_else_on_that_page_still_fails(self):
        self.assertFalse(c.judged("الفيديو الأول · nginx", "Graphite"))


class NormalisedNames(unittest.TestCase):
    """Two spellings of one name are one name.

    Fourteen cards were findings on 20 Dec 2026 whose names are the same name and differ
    only in the hamza, a diacritic or the separator between two halves.
    """

    def test_a_dash_and_a_colon_between_the_halves_match(self):
        self.assertTrue(c.judged("الوحدة الرابعة · التوسّع - بناء القشرة",
                                 "الفيديو الخامس · التوسّع: بناء القشرة"))

    def test_a_missing_hamza_matches(self):
        self.assertTrue(c.judged("الفصل الثالث عشر · خوارزمية التتبّع الرجعي",
                                 "الفصل الثالث عشر · خوارزمية التتبع الرجعي"))

    def test_an_arabic_comma_matches(self):
        self.assertTrue(c.judged("القسم التالي: سياق الطلب، ذاكرة تعيش بقدر الطلب",
                                 "الفيديو العاشر · سياق الطلب: ذاكرة تعيش بقدر الطلب"))

    def test_different_words_still_fail(self):
        self.assertFalse(c.judged("الوحدة الرابعة · التوسّع - بناء القشرة",
                                  "الفيديو الخامس · التحوّل: إتمام البنية"))


class UnitNumbers(unittest.TestCase):
    """A card that names the page by the book's own number names the page.

    The row labels a page "الفصل الأول · الجزء الثاني" by counting parts within the
    chapter; the card counts the book's own sections. Main's ruling of 20 Dec 2026: the
    card is right, and 121 failing cards were this shape and none of them was a finding.
    """

    def test_an_arabic_indic_section_number_is_read_as_one_number(self):
        self.assertEqual(c.number_claims("القسم ١٫١")[0], [("section", "1.1")])
        self.assertEqual(c.number_claims("القسم ٥٫١٫٣")[0], [("section", "5.1.3")])

    def test_an_ordinal_word_is_read(self):
        self.assertEqual(c.number_claims("الفصل الثالث")[0], [("chapter", 3)])
        self.assertEqual(c.number_claims("الفصل الثالث عشر")[0], [("chapter", 13)])
        self.assertEqual(c.number_claims("الفصل السابع والعشرون")[0], [("chapter", 27)])

    def test_a_volume_and_a_chapter_are_two_claims(self):
        self.assertEqual(c.number_claims("المجلد الأول · الفصل الثاني")[0],
                         [("volume", 1), ("chapter", 2)])

    def test_a_byline_with_a_name_left_over_is_not_a_number_only_byline(self):
        self.assertTrue(c.number_claims("الفصل الثالث · جداول الصفحات")[1])
        self.assertFalse(c.number_claims("الفصل الثالث")[1])

    def test_a_bare_number_is_a_section_claim(self):
        self.assertEqual(c.number_claims("5.5")[0], [("section", "5.5")])

    def test_the_page_prints_its_own_section_number(self):
        numbers = c.destination_numbers("mathematics-for-cs", "ch01-what-is-a-proof", "sec-propositions")
        self.assertIn("1.1", numbers["section"])

    def test_the_page_prints_its_own_chapter_number(self):
        numbers = c.destination_numbers("ostep", "threads-api", "index")
        self.assertIn(27, numbers["chapter"])

    def test_a_card_carrying_the_pages_number_passes(self):
        numbers = c.destination_numbers("mathematics-for-cs", "ch01-what-is-a-proof", "sec-propositions")
        self.assertTrue(c.judged("القسم ١٫١", "الفصل الأول · الجزء الثاني · المقولات", numbers))

    def test_a_card_carrying_another_number_fails(self):
        numbers = c.destination_numbers("mathematics-for-cs", "ch01-what-is-a-proof", "sec-propositions")
        self.assertFalse(c.judged("القسم ١٫٤", "الفصل الأول · الجزء الثاني · المقولات", numbers))

    def test_a_number_the_page_does_not_print_is_unverifiable_and_does_not_fail(self):
        # xv6's chapters print no number, so "الفصل الثالث" cannot be checked against
        # the page; it is reported and does not block.
        numbers = c.destination_numbers("xv6", "mem", "index")
        self.assertFalse(numbers["chapter"])
        self.assertTrue(c.judged("الفصل الثالث", "جداول الصفحات", numbers))

    def test_a_number_only_byline_with_nothing_to_compare_still_does_not_fail(self):
        self.assertTrue(c.judged("الفصل الثالث", "جداول الصفحات", {"volume": set(), "chapter": set(), "section": set()}))


class AcceptedList(unittest.TestCase):
    """The accepted list is a set of cards, and the gate fails on a new card and on a
    row whose card has stopped failing."""

    def test_the_file_is_a_set_of_card_identities(self):
        import os
        self.assertTrue(os.path.exists(c.ACCEPTED))
        accepted, header = c.read_accepted()
        self.assertTrue(accepted)
        self.assertTrue(any("population:" in line for line in header))


class ChapterNumbering(unittest.TestCase):
    """Whether a book numbers its chapters is the table's fact, not the page's.

    A card that says "الفصل الخامس" is checked against what the book prints. The table
    owns that fact (main, 20 Dec 2026), and a book it has no row for is reported as
    unconfirmable rather than silently falling back to the site's own ordering.
    """

    def test_a_book_the_table_calls_numbered_reads_as_numbered(self):
        self.assertEqual(c.numbering_state("xv6"), "numbered")

    def test_a_book_the_table_calls_unnumbered_reads_as_unnumbered(self):
        self.assertEqual(c.numbering_state("500-lines"), "not-numbered")

    def test_a_book_with_no_row_returns_nothing_rather_than_a_guess(self):
        self.assertIsNone(c.numbering_state("no-such-book-in-the-table"))

    def test_an_unnumbered_book_owns_no_chapter_number(self):
        numbers = c.destination_numbers("500-lines", "blockcode", "index")
        self.assertEqual(numbers["_state"], "not-numbered")
        self.assertFalse(numbers["chapter"])

    def test_a_chapter_claim_on_an_unnumbered_book_fails(self):
        numbers = c.destination_numbers("500-lines", "blockcode", "index")
        self.assertFalse(c.judged("الفصل الخامس", "Somewhere else entirely", numbers))
