# -*- coding: utf-8 -*-
"""The destination page is the card's only source of truth.

main's ruling of 14 Dec 2026: a closing card makes a claim about a page, so it is judged
against that page's own printed Arabic. Where a row's video label disagrees with its
page, the label is the artefact at fault and fails under its own check name
(gate_label_defects) - never the card, which follows the label it was built from.
"""
import unittest

import qc


class PageAuthority(unittest.TestCase):
    def case(self, card, latin, page, label=None, book_names=None, single_line=False):
        return qc._closing_distinct_case(card, latin, page, label,
                                         book_names=book_names, book="kinney",
                                         single_line=single_line)

    def test_a_card_printing_the_page_passes_where_the_label_differs(self):
        # mit-6100l lecture-02 in miniature: the label reads one thing, the page another.
        ok, why = self.case("النصوص والإدخال والإخراج", "Strings and input",
                            "Strings, input and output (النصوص، والإدخال والإخراج)",
                            "السلاسل والتفرّع")
        self.assertTrue(ok, why)

    def test_the_page_ordinal_is_the_pages_chrome_not_the_cards(self):
        ok, why = self.case("المتغيّرات الشرطية", "Condition Variables",
                            "Chapter 30 Condition Variables (الفصل 30: المتغيّرات الشرطية)")
        self.assertTrue(ok, why)

    def test_punctuation_alone_does_not_fail_a_card(self):
        ok, why = self.case("التوسّع: بناء القشرة", "Expand - Constructing a Shell",
                            "Module 4: Expand - Constructing a Shell (التوسّع - بناء القشرة)")
        self.assertTrue(ok, why)

    def test_a_name_the_page_does_not_print_fails(self):
        ok, why = self.case("العمل مع الطوابع الزمنية", "Working with Timestamps",
                            "Working with Timestamps (التعامل مع الطوابع الزمنية)")
        self.assertFalse(ok)
        self.assertIn("destination page", why)

    def test_the_label_is_still_read_when_the_page_is_not_on_disk(self):
        ok, why = self.case("المجموعات", "Sets", "", "الفيديو الأول · المجموعات")
        self.assertTrue(ok, why)


ROW = {"book_slug": "kinney"}


class LabelDefects(unittest.TestCase):
    PAGE = {"k": "Why backends lean on databases (لماذا تحتاج الخلفية إلى قاعدة بيانات)"}
    LABEL = {"k": "الفيديو الثاني عشر · قواعد البيانات"}

    class Titles(dict):
        pass

    def spec(self, url="/book/k/ch/s/"):
        return {"scenes": [{"id": "k-p05", "template": "closing", "url": url,
                            "title": "قواعد البيانات", "title_en": "Databases"}]}

    def gate(self, recorded=None, spec_path="video/specs/k.json"):
        titles = self.Titles({("k", "ch", "s"): self.PAGE["k"]})
        labels = self.Titles({("k", "ch", "s"): self.LABEL["k"]})
        return qc.gate_label_defects(self.spec(), titles, labels,
                                     spec_path=spec_path, recorded=recorded)

    def setUp(self):
        qc.LABEL_DEFECTS_SEEN.clear()

    def test_a_label_that_names_something_the_page_does_not_fails_under_its_own_name(self):
        problems, glosses = self.gate()
        self.assertEqual(len(problems), 1, problems)
        self.assertTrue(problems[0].startswith("label-disagrees-with-page: "), problems[0])
        self.assertIn("قواعد", problems[0])
        self.assertEqual(glosses, [])

    def test_a_recorded_label_defect_passes_and_is_counted_as_seen(self):
        recorded = {("video/specs/k.json", "k-p05"): "the label reads قواعد البيانات"}
        problems, _ = self.gate(recorded=recorded)
        self.assertEqual(problems, [])
        self.assertEqual(qc.LABEL_DEFECTS_SEEN, [("video/specs/k.json", "k-p05")])

    def test_the_recorded_list_must_carry_a_label_and_a_reason(self):
        import io
        import tempfile
        path = tempfile.mktemp()
        io.open(path, "w", encoding="utf-8").write(
            "# comment\nvideo/specs/k.json\tk-p05\tقواعد البيانات\tthe label reads it\n"
            "video/specs/k.json\tk-p06\t\tno reason at all\n")
        recorded, bad = qc.load_label_defects(path)
        self.assertEqual(list(recorded), [("video/specs/k.json", "k-p05")])
        self.assertEqual(len(bad), 1, bad)


if __name__ == "__main__":
    unittest.main()
