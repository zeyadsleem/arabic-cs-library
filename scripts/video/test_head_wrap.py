# -*- coding: utf-8 -*-
"""The head's wrap rungs, proved on constructed strings rather than on a card.

A defensive branch that has never run is a branch nobody has tested, and the failure
mode of an untested refusal is that it starts refusing real cards the first time it
fires. So the two rungs below are exercised here with the measurement stubbed: the
fit is told, in as many words, that the pair does not fit and that the gloss is wider
than its column, and what is asserted is what the page then does with the text.
"""
import sys, os, unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import theme  # noqa: E402


class HeadWrapRungs(unittest.TestCase):
    def setUp(self):
        self._fit = theme.fit_head
        theme._FIT_CACHE.clear()

    def tearDown(self):
        theme.fit_head = self._fit
        theme._FIT_CACHE.clear()

    def _stub(self, gloss_w, col_w):
        def fit(left, right, start=23, floor=17, gutter=38):
            return (floor, False, 2, 25, gloss_w, col_w)
        theme.fit_head = fit

    def test_every_pair_is_one_atom_and_breaks_fall_between_them(self):
        left = ("Production Ready Task Management Backend in Go (خدمة مهام) "
                "(الطبعة الثانية) (مع الأدوات)")
        out = theme._wrap_breaks(left)
        self.assertEqual(out.count('<span class="gloss-atom">'), 3)
        # every pair is whole: an opening paren never appears outside a span
        self.assertNotIn("(خدمة مهام)", out.split('<span class="gloss-atom">')[0])
        # four atoms (the Latin name and three pairs) means three break points
        self.assertEqual(out.count("<wbr>"), 3)

    def test_a_gloss_wider_than_its_column_breaks_between_pairs(self):
        self._stub(gloss_w=900, col_w=600)
        left = ("Production Ready Task Management Backend in Go (خدمة مهام) "
                "(الطبعة الثانية) (مع الأدوات)")
        html = theme.page("<div></div>", "A", "", "Part 2 · x (الجزء الثاني · س)", left)
        self.assertIn('<span class="gloss-atom">', html)
        self.assertIn(".head .gloss{white-space:normal}", html)

    def test_a_single_pair_wider_than_its_column_is_refused_with_both_numbers(self):
        self._stub(gloss_w=900, col_w=600)
        left = "Production Ready Task Management Backend in Go (خدمة إدارة المهام بكل تفاصيلها)"
        with self.assertRaises(SystemExit) as caught:
            theme.page("<div></div>", "A", "", "Part 2 · x (الجزء الثاني · س)", left)
        message = str(caught.exception)
        self.assertIn("900", message)
        self.assertIn("600", message)


if __name__ == "__main__":
    unittest.main()
