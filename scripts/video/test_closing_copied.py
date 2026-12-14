"""The closing card's byline is checked on every card, and its ordinal against the page.

Two changes, both narrow:

* gate_closing_byline judged only bylines opening with الفصل or الفيديو, so
  الصفحة التالية · <name>, the commonest form in the library, was never examined.
* a card may claim a chapter or video ordinal, but the destination page must print
  that same number. A card claiming an ordinal for a page whose title prints none is
  not reported: that number is the book's chapter number and there is nothing in the
  tree to check it against.

The narration gate is main's, root-based, and untouched here; the last class guards
that it still passes a card naming its subject in another grammatical form.

Run from the repo root: python3 -m unittest scripts.video.test_closing_copied
"""

import unittest

from scripts.video import qc

URL = "/book/utl/join-hash/index/"
PAGE = "دمج الترتيب"


def card(byline, title=PAGE, url=URL):
    return {"scenes": [{"id": "close", "template": "closing", "title": title,
                        "byline": byline, "url": url}]}


def titles(title=PAGE):
    return {qc.page_key(URL): title}


class WidenedByline(unittest.TestCase):
    def test_a_next_page_byline_is_now_judged(self):
        found = qc.gate_closing_byline(
            card("الصفحة التالية · ربط الدمج بالترتيب"), titles())
        self.assertEqual(len(found), 1)
        self.assertIn("ربط الدمج بالترتيب", found[0])

    def test_a_next_page_byline_that_names_the_page_passes(self):
        self.assertEqual(
            qc.gate_closing_byline(card("الصفحة التالية · دمج الترتيب"), titles()), [])

    def test_a_byline_with_no_name_after_a_dot_is_left_alone(self):
        self.assertEqual(qc.gate_closing_byline(card("الصفحة التالية"), titles()), [])


class OrdinalDrift(unittest.TestCase):
    def test_a_number_spelled_out_for_a_page_that_prints_digits_fails(self):
        page = "Chapter 26 Concurrency (الفصل 26: التزامن: مقدمة)"
        found = qc.gate_closing_ordinal_drift(
            card("الفصل السادس والعشرون · التزامن: مقدمة"), {qc.page_key(URL): page})
        self.assertEqual(len(found), 1)
        self.assertIn("السادس والعشرون", found[0])

    def test_the_pages_own_number_in_the_pages_own_form_passes(self):
        page = "Chapter 50 The Andrew File System (الفصل 50: نظام ملفات أندرو)"
        self.assertEqual(
            qc.gate_closing_ordinal_drift(card("الفصل 50 · نظام ملفات أندرو"),
                                          {qc.page_key(URL): page}), [])

    def test_arabic_indic_digits_are_the_same_number(self):
        self.assertTrue(qc._same_ordinal("57", "٥٧"))

    def test_a_page_that_prints_no_ordinal_is_not_reported(self):
        self.assertEqual(
            qc.gate_closing_ordinal_drift(card("الفصل الخامس · نموذج البيانات"), titles()), [])

    def test_a_byline_with_no_ordinal_is_never_checked(self):
        self.assertEqual(
            qc.gate_closing_ordinal_drift(card("القسم التالي: دمج الترتيب"), titles()), [])


class ExactRulesOffByDefault(unittest.TestCase):
    def test_the_exact_byline_gate_reports_a_composed_name(self):
        found = qc.gate_closing_byline_exact(card("الصفحة التالية · ربط الدمج بالترتيب"),
                                             titles())
        self.assertEqual(len(found), 1)

    def test_the_exact_byline_gate_passes_the_copied_name(self):
        self.assertEqual(
            qc.gate_closing_byline_exact(card("الصفحة التالية · دمج الترتيب"), titles()), [])

    def test_the_heading_drops_the_ordinal_phrase(self):
        self.assertEqual(
            qc.heading_of_page_title("المحاضرة 2: النصوص، والإدخال/الإخراج، والتفرّع"),
            "النصوص، والإدخال/الإخراج، والتفرّع")

    def test_a_heading_that_keeps_the_ordinal_is_reported(self):
        page = "المحاضرة 2: النصوص، والإدخال/الإخراج، والتفرّع"
        found = qc.gate_closing_heading(card("المحاضرة 2 · " + page, page),
                                        {qc.page_key(URL): page})
        self.assertEqual(len(found), 1)

    def test_the_heading_without_its_ordinal_passes(self):
        page = "المحاضرة 2: النصوص، والإدخال/الإخراج، والتفرّع"
        self.assertEqual(
            qc.gate_closing_heading(
                card("المحاضرة 2 · " + page, "النصوص، والإدخال/الإخراج، والتفرّع"),
                {qc.page_key(URL): page}), [])


class NarrationStaysMain(unittest.TestCase):
    def test_a_card_naming_its_subject_in_another_form_still_passes(self):
        spec = {"scenes": [
            {"id": "s1", "template": "section",
             "narration": "ثم نتحدث عن التجمّع في البيانات هنا."},
            {"id": "close", "template": "closing", "title": "تجميع البيانات", "narration": ""}]}
        self.assertEqual(qc.gate_closing_narration(spec), [])

    def test_a_card_naming_another_subject_still_fails(self):
        spec = {"scenes": [
            {"id": "s1", "template": "section",
             "narration": "ثم نتحدث عن التجمّع في البيانات هنا."},
            {"id": "close", "template": "closing", "title": "الفهرسة المتوازية", "narration": ""}]}
        self.assertEqual(len(qc.gate_closing_narration(spec)), 1)


if __name__ == "__main__":
    unittest.main()
