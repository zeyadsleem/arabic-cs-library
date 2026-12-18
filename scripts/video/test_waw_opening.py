"""A sentence opening on a waw is a defect only when the waw is the conjunction.

The gate used to test the letter alone, so every Arabic verb whose first radical is
waw - وقعت، وصل، وضع، وجد - was reported as opening on a bare waw. Two films were
refused by that before it was fixed. The test is what follows the waw: a closed list
of words a sentence continues with after a conjunction. These cases pin both sides.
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
                     "ولا شيء يمنع ذلك."):
            self.assertTrue(qc.opens_on_clitic_waw(text), text)

    def test_a_waw_radical_is_not_caught(self):
        for text in ("وقعت جريمة قتل في مدينة SQL.",
                     "وصل القطار متأخرًا.",
                     "وضع الطالب الكتاب على الطاولة.",
                     "وجد الحل بعد ساعة.",
                     "وَلَدٌ صغير يلعب."):
            self.assertFalse(qc.opens_on_clitic_waw(text), text)

    def test_other_openings_and_edge_cases(self):
        self.assertFalse(qc.opens_on_clitic_waw("جريمة وقعت في المدينة."))
        self.assertFalse(qc.opens_on_clitic_waw(""))
        self.assertFalse(qc.opens_on_clitic_waw("و"))


if __name__ == "__main__":
    unittest.main()
