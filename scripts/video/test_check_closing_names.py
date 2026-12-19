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
