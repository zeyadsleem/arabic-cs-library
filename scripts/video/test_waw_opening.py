"""A sentence opening on a waw is a defect only when the waw is the conjunction.

The gate used to test the letter alone, so every Arabic verb whose first radical is
waw - وقعت، وصل، وضع، وجد - was reported as opening on a bare waw. Two films were
refused by that before it was fixed. The test is what follows the waw: a closed list
of words a sentence continues with after a conjunction. These cases pin both sides.

It also has to leave alone the words whose own first letter is the waw. On 19 Dec it
fired on "وحدة التعبيرات النمطية" - وحدة is the noun "the unit", and the finding asked
the author to drop a letter and leave حدة, which is not a word. No test on the letters
that follow can tell وَ + حدة from وحدة, so the words themselves are a list, and the
cases here are the ones the tree turned up: وحدة، وسيطة، وراء، وقت. The other side of
that choice is measured in qc.WAW_WORD_INITIAL: 767 of the 834 findings in the tree
open on a genuine clitic, so a rule that fired only on a standalone waw token would
have gone quiet on almost every real one to clear four false ones.
"""
import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import qc  # noqa: E402


class WawOpening(unittest.TestCase):
    def test_the_conjunction_is_caught(self):
        for text in ("وفي الصفحة التالية شرح.",
                     "ومع ذلك نكمل.",
                     "وما يستحق أن يبقى.",
                     "ولا شيء يمنع ذلك.",
                     "وقد يصل الصوت بترميز لا يفهمه الطرف الآخر.",
                     "و SQL Server تعتمد الأعمدة المحسوبة."):
            self.assertTrue(qc.opens_on_clitic_waw(text), text)

    def test_a_waw_radical_is_not_caught(self):
        for text in ("وقعت جريمة قتل في مدينة SQL.",
                     "وصل القطار متأخرًا.",
                     "وضع الطالب الكتاب على الطاولة.",
                     "وجد الحل بعد ساعة.",
                     "وَلَدٌ صغير يلعب."):
            self.assertFalse(qc.opens_on_clitic_waw(text), text)

    def test_a_word_whose_first_letter_is_the_waw_is_not_a_conjunction(self):
        # The case that started this: وحدة is the noun, not وَ + حدة.
        self.assertFalse(qc.opens_on_clitic_waw(
            "وحدة التعبيرات النمطية فيها دالة تجيب سؤالًا واحدًا: هل يوجد في النص ما يطابق النمط؟"))
        for text in ("وسيطة Combine تدمج عدة دوال وسيطة في وسيط واحد.",
                     "وراء هذا الوهم طبقتان: آليات منخفضة المستوى وأخرى عالية.",
                     "وقت المشرفين مطالَب بشدة، فاحترمه.",
                     "وسط الصفحة شريط تنقّل."):
            self.assertFalse(qc.opens_on_clitic_waw(text), text)

    def test_a_standalone_waw_token_is_caught(self):
        # The bare waw is its own word and always the conjunction, whatever follows it.
        self.assertTrue(qc.opens_on_clitic_waw("و pass تملأ كتلة فارغة."))
        self.assertTrue(qc.opens_on_clitic_waw("و copy.deepcopy تنسخ كل شيء."))

    def test_other_openings_and_edge_cases(self):
        self.assertFalse(qc.opens_on_clitic_waw("جريمة وقعت في المدينة."))
        self.assertFalse(qc.opens_on_clitic_waw(""))
        self.assertFalse(qc.opens_on_clitic_waw("و"))


if __name__ == "__main__":
    unittest.main()
