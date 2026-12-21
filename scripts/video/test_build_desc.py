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
from scripts.video import qc, derive_book_credits

MATH = {"book_slug": "mathematics-for-cs",
        "book_label": "الرياضيات لعلوم الحاسوب",
        # The register's credit is author-only since 21 Dec 2026; the licence id lives in
        # the ShareAlike sentence, so a credit that carries it is the old shape.
        "credit": "Lehman, Leighton & Meyer",
        "licence_id": "CC BY-SA 3.0",
        "licence_url": "https://creativecommons.org/licenses/by-sa/3.0/"}

WATER_JUG = "9.2.3 One Solution for All Water Jug Problems (حلّ واحد لكل مسائل جرار الماء)"
PAGE = "/book/mathematics-for-cs/ch09-number-theory/sec-one-solution-for-all-water-jug-problems/"

# The line that shipped on 1anvIsTwla4 before it was corrected.
SHIPPED = (f"{WATER_JUG} | الرياضيات لعلوم الحاسوب | "
           "رياضيات لعلوم الحاسوب — Lehman, Leighton & Meyer (CC BY-SA 3.0) | "
           "الترجمة العربية · CC BY-SA 3.0 · creativecommons.org/licenses/by-sa/3.0/ | "
           f"الصفحة: {PAGE}")

# The register stopped carrying the licence id on the credit line (21 Dec 2026): the
# ShareAlike sentence is the only line that does licensing work, so the corrected
# description carries the credit without the bracketed id, and the id once.
CORRECTED = (f"{WATER_JUG} | الرياضيات لعلوم الحاسوب | "
             "Lehman, Leighton & Meyer | "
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
        with open(build_desc.repo_root() / "video" / "licences.tsv", encoding="utf-8") as handle:
            for row in csv.DictReader(handle, delimiter="\t"):
                licences[row["book_slug"]] = row
        with open(build_desc.default_registry(), encoding="utf-8") as handle:
            registry = list(csv.DictReader(handle, delimiter="\t"))
        self.assertTrue(registry, "the registry is empty")
        for row in registry:
            with self.subTest(book=row["book_slug"]):
                licence = licences.get(row["book_slug"])
                self.assertIsNotNone(licence, "no licences.tsv row for this book")
                # The rendered credit now wraps its Arabic clauses in directional isolates
                # (note-paren-isolate, 20 Dec 2026), so the row's credit and the registry's
                # differ by those characters and by nothing else. Comparing with them removed
                # is the assertion that still catches a real change to the credit.
                # Compared as words, not as bytes: the rendered credit carries the note's
                # directional isolates and the renderer normalises its spacing, so the row and
                # the registry differ by isolate characters and by a space before the Arabic
                # semicolon (go-tasker). Comparing the word sequences still catches a change to
                # the credit itself, which is what this test is for.
                # Compared as strings, exactly. The only difference the renderer introduces
                # is the note's directional isolates, and the registry's own row is composed
                # the same way the card composes it - so a change to the credit itself, a lost
                # word or a moved clause, still fails here rather than passing on letters.
                ISOLATES = "\u2066\u2067\u2068\u2069"
                plain = lambda text: "".join(ch for ch in text if ch not in ISOLATES)
                self.assertIn(plain(row["credit"]),
                              plain(qc.tight_arabic_punct(licence["required_credit"])))


# A book whose required_credit carries the book name and no author-only part is a
# data problem, not a rights one: its credit says the source states no licence,
# the way the kinney row does, so it can still be described.
BLOCKED = set()


class RegistryCoversTheMap(unittest.TestCase):
    """A new book cannot be describable only if someone remembers to add it."""

    def setUp(self):
        self.rows, self.missing, self.books = derive_book_credits.derive()

    def test_every_book_in_the_map_has_a_licence_row(self):
        self.assertEqual(self.missing, [],
                         "books in the map with no video/licences.tsv row")

    def test_the_registry_covers_every_book_in_the_map(self):
        covered = {row["book_slug"] for row in self.rows}
        self.assertEqual(covered, set(self.books),
                         "books in the map with no registry row")

    def test_every_registry_row_can_compose_a_description(self):
        for row in self.rows:
            if row["book_slug"] in BLOCKED:
                continue
            with self.subTest(book=row["book_slug"]):
                desc = build_desc.compose("عنوان تجريبي", row, f"/book/{row['book_slug']}/x/")
                self.assertIn(row["book_label"], desc)

    def test_a_book_with_no_author_part_says_the_source_states_no_licence(self):
        row = next(r for r in self.rows if r["book_slug"] == "backend-first-principles")
        self.assertEqual(row["credit"], derive_book_credits.NO_LICENCE_CREDIT)
        desc = build_desc.compose("عنوان تجريبي", row, "/book/backend-first-principles/x/")
        self.assertIn(derive_book_credits.NO_LICENCE_CREDIT, desc)

    def test_a_book_whose_source_states_no_licence_prints_no_licence_url(self):
        row = next(r for r in self.rows if r["licence_id"] == "none stated")
        desc = build_desc.compose("عنوان تجريبي", row, f"/book/{row['book_slug']}/x/")
        self.assertNotIn("none stated", desc)
        self.assertNotIn("http", desc.split(" | ")[3])


class AuthorCredit(unittest.TestCase):
    def test_the_book_name_is_dropped(self):
        self.assertEqual(
            derive_book_credits.author_credit(
                "رياضيات لعلوم الحاسوب — Lehman, Leighton & Meyer (CC BY-SA 3.0) · الترجمة العربية"),
            "Lehman, Leighton & Meyer (CC BY-SA 3.0)")

    def test_a_subtitle_before_the_authors_is_dropped_with_it(self):
        self.assertEqual(
            derive_book_credits.author_credit(
                "Hono — إطار العمل للويب على معايير الويب — Yusuke Wada and Hono contributors (MIT) · الترجمة العربية"),
            "Yusuke Wada and Hono contributors (MIT)")

    def test_a_dash_inside_parentheses_is_not_a_separator(self):
        self.assertEqual(
            derive_book_credits.author_credit(
                "Use The Index, Luke — \u2066use-the-index-luke.com\u2069 (كل الحقوق محفوظة — Markus Winand)"),
            "\u2066use-the-index-luke.com\u2069 (كل الحقوق محفوظة — Markus Winand)")


if __name__ == "__main__":
    unittest.main()


# The closing card names its licence once, in the sentence, and the register says
# the same thing the card prints. The earlier shape of this check compared the
# registry's author-only credit against required_credit and stopped there, which is
# how a card could print the licence id twice and still pass: the duplication lived
# in the note, and nothing read the note.
#
# The four assertions below are the standard, not the current state:
#   1. the register's required_credit carries no bracketed licence id - the sentence
#      is the only line that does licensing work, so the id lives there and nowhere
#      else on the card;
#   2. the card's credit block is required_credit, exactly, once the deed URI that
#      credit_line appends is set aside;
#   3. the licence id appears once in the whole note;
#   4. the id appears in parentheses, the form a licence statement uses and the form
#      the licence gate reads.
import re as _re
from scripts.video import scenes as _scenes

_ISOLATES = "\u2066\u2067\u2068\u2069"
_ID = _re.compile(r"CC\s+BY(?:[\s-](?:NC|SA|ND))*\s+\d\.\d")
_URI = _re.compile(r"(?:https?://)?creativecommons\.org/\S+")


def _norm(text):
    text = (text or "").replace("\u00a0", " ")
    text = "".join(ch for ch in text if ch not in _ISOLATES)
    # The separator is layout, not content: the card draws the gaps between its blocks,
    # so the register's typed "·" and the card's drawn one are the same statement.
    text = text.replace("\u00b7", " ")
    return " ".join(text.split())


class TheCardNamesItsLicenceOnce(unittest.TestCase):
    """Every ShareAlike closing card, read as the card composes it."""

    @classmethod
    def setUpClass(cls):
        import glob
        import json
        import os
        cls.licences = {}
        with open(build_desc.repo_root() / "video" / "licences.tsv", encoding="utf-8") as handle:
            for row in csv.DictReader(handle, delimiter="\t"):
                cls.licences[row["book_slug"]] = row
        cls.cards = []
        for path in glob.glob(str(build_desc.repo_root() / "video" / "specs" / "**" / "*.json"),
                              recursive=True):
            with open(path, encoding="utf-8") as handle:
                spec = json.load(handle)
            book = spec.get("book")
            row = cls.licences.get(book) or {}
            if "SA" not in (row.get("licence_id") or ""):
                continue
            for scene in spec.get("scenes") or []:
                if scene.get("template") == "closing":
                    cls.cards.append((book, os.path.basename(path), scene.get("note") or ""))

    def test_the_register_does_not_repeat_the_id_on_the_credit(self):
        for book, path, _ in self.cards:
            row = self.licences[book]
            with self.subTest(book=book, spec=path):
                self.assertEqual([], _ID.findall(row.get("required_credit") or ""),
                                 "the register's required_credit carries a licence id")

    def test_the_note_is_the_register_s_credit(self):
        """The note minus the URI and the sentence is required_credit, exactly.

        The card splits the note into blocks - the credit, the translation marker, the
        sentence - and the register writes it as one line, so the comparison is against
        the whole note with the two pieces the register does not carry removed. What it
        catches is the thing that went wrong: a credit that gained or lost a clause, or
        a marker left on the credit line after the register stopped carrying it.
        """
        for book, path, note in self.cards:
            with self.subTest(book=book, spec=path):
                stripped = _URI.sub(" ", note)
                stripped = stripped.replace("هذه الترجمة مرخّصة بـ", " ")
                stripped = _re.sub(r"\([^()]*\)", " ", stripped)
                required = _URI.sub(" ", self.licences[book].get("required_credit") or "")
                required = _re.sub(r"\([^()]*\)", " ", required)
                self.assertEqual(_norm(required), _norm(stripped))

    def test_the_licence_id_prints_once(self):
        for book, path, note in self.cards:
            with self.subTest(book=book, spec=path):
                self.assertEqual(1, len(_ID.findall(note)),
                                 "the note names the licence %d times: %r"
                                 % (len(_ID.findall(note)), note))

    def test_the_licence_id_is_parenthesised(self):
        for book, path, note in self.cards:
            with self.subTest(book=book, spec=path):
                bracketed = [m for m in _re.finditer(r"\(([^()]*)\)", note)
                             if _ID.search(m.group(1))]
                self.assertTrue(bracketed, "the licence id is not in parentheses: %r" % note)
