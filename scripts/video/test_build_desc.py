"""A description's credit line is author-only, and the builder refuses anything else.

video/licences.tsv carries a required_credit that deliberately begins with the book
name, because that is what the closing cards print. A description that composes the
title and then required_credit verbatim therefore names the book twice. Ten live
films shipped that way on 19 December 2026 (five mathematics, three Effective Go,
one Hono, one SICP), which is why build_desc exists and why these tests pin the
failure itself, not only the corrected form.

Run from the repo root: python3 -m unittest scripts.video.test_build_desc
"""

import contextlib
import csv
import io
import unittest

from scripts.video import build_desc

MATH = {"book_slug": "mathematics-for-cs",
        "book_label": "الرياضيات لعلوم الحاسوب",
        "credit": "Lehman, Leighton & Meyer (CC BY-SA 3.0)",
        "licence_id": "CC BY-SA 3.0",
        "licence_url": "https://creativecommons.org/licenses/by-sa/3.0/"}

WATER_JUG = "9.2.3 One Solution for All Water Jug Problems (حلّ واحد لكل مسائل جرار الماء)"
PAGE = "/book/mathematics-for-cs/ch09-number-theory/sec-one-solution-for-all-water-jug-problems/"

# The line that shipped on 1anvIsTwla4 before it was corrected.
SHIPPED = (f"{WATER_JUG} | الرياضيات لعلوم الحاسوب | "
           "رياضيات لعلوم الحاسوب — Lehman, Leighton & Meyer (CC BY-SA 3.0) | "
           "الترجمة العربية · CC BY-SA 3.0 · creativecommons.org/licenses/by-sa/3.0/ | "
           f"الصفحة: {PAGE}")

CORRECTED = (f"{WATER_JUG} | الرياضيات لعلوم الحاسوب | "
             "Lehman, Leighton & Meyer (CC BY-SA 3.0) | "
             "الترجمة العربية · CC BY-SA 3.0 · https://creativecommons.org/licenses/by-sa/3.0/ | "
             f"الصفحة: {PAGE}")


def quietly(fn, *args):
    out = io.StringIO()
    with contextlib.redirect_stdout(out):
        result = fn(*args)
    return result, out.getvalue()


class CreditIsAuthorOnly(unittest.TestCase):
    def test_a_credit_that_already_carries_the_book_name_is_refused(self):
        book = dict(MATH, credit="رياضيات لعلوم الحاسوب — Lehman, Leighton & Meyer (CC BY-SA 3.0)")
        with self.assertRaises(SystemExit):
            build_desc.compose(WATER_JUG, book, PAGE)

    def test_the_line_that_shipped_fails_the_check(self):
        code, output = quietly(build_desc.check, SHIPPED, MATH)
        self.assertEqual(code, 1, output)
        self.assertIn("book name occurrences: 2", output)

    def test_the_corrected_line_passes_and_matches_the_builder(self):
        code, output = quietly(build_desc.check, CORRECTED, MATH)
        self.assertEqual(code, 0, output)
        self.assertIn("matches builder output: yes", output)

    def test_the_builder_prints_the_book_name_once(self):
        desc = build_desc.compose(WATER_JUG, MATH, PAGE)
        self.assertEqual(desc.count(build_desc.core_name(MATH["book_label"])), 1)
        self.assertEqual(desc, CORRECTED)

    def test_a_title_that_already_carries_the_book_name_is_refused(self):
        with self.assertRaises(SystemExit):
            build_desc.compose("الرياضيات لعلوم الحاسوب 9.1 Divisibility", MATH, PAGE)


class Rebuild(unittest.TestCase):
    def test_rebuild_takes_everything_but_the_credit_from_the_description(self):
        rebuilt = build_desc.rebuild(SHIPPED)
        self.assertEqual(rebuilt, CORRECTED)

    def test_rebuild_refuses_a_description_with_no_page_field(self):
        with self.assertRaises(SystemExit):
            build_desc.rebuild("عنوان | الرياضيات لعلوم الحاسوب | Lehman, Leighton & Meyer (CC BY-SA 3.0)")


class RegistryMatchesLicences(unittest.TestCase):
    """Every registry row must still be backed by the licence table it came from."""

    def test_each_credit_is_the_author_part_of_required_credit(self):
        licences = {}
        with open(build_desc.REPO_ROOT / "video" / "licences.tsv", encoding="utf-8") as handle:
            for row in csv.DictReader(handle, delimiter="\t"):
                licences[row["book_slug"]] = row
        with open(build_desc.REGISTRY, encoding="utf-8") as handle:
            registry = list(csv.DictReader(handle, delimiter="\t"))
        self.assertTrue(registry, "the registry is empty")
        for row in registry:
            with self.subTest(book=row["book_slug"]):
                licence = licences.get(row["book_slug"])
                self.assertIsNotNone(licence, "no licences.tsv row for this book")
                self.assertIn(row["credit"], licence["required_credit"])
                self.assertNotIn(row["credit"], "")


if __name__ == "__main__":
    unittest.main()
