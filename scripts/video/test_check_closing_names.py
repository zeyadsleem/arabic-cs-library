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
