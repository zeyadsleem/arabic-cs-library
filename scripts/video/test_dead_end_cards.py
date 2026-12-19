"""A closing card must hand the reader to a page that will have a film.

check_spec.py proves the route exists. It cannot prove a film will be there, and
until 19 Dec nothing did: two hello-algo cards pointed at pages on their own
skip list and at a chapter landing page with no film, and every gate passed them
because the page is real and the words on the card are right. A viewer following
that card lands on a real page with nothing to watch.

Run from the repo root: python3 -m unittest scripts.video.test_dead_end_cards
"""
import json
import os
import tempfile
import unittest

from scripts.video import check_closing_forward as fwd


def write(directory, name, page, url):
    spec = {
        "id": name[:-5],
        "provenance": {"page": page},
        "scenes": [
            {"template": "section", "id": name[:-5] + "-p01", "narration": "x"},
            {"template": "closing", "id": name[:-5] + "-p02", "url": url},
        ],
    }
    path = os.path.join(directory, name)
    with open(path, "w", encoding="utf-8") as fh:
        json.dump(spec, fh, ensure_ascii=False)
    return path


class DeadEnds(unittest.TestCase):
    def run_check(self, specs):
        with tempfile.TemporaryDirectory() as d:
            paths = [write(d, *s) for s in specs]
            return fwd.dead_end_cards(paths)

    def test_a_card_pointing_at_a_page_with_a_spec_is_not_a_dead_end(self):
        found = self.run_check([
            ("a.json", "content/book/ch01--one.md", "/book/book/ch01/two/"),
            ("b.json", "content/book/ch01--two.md", "/book/book/ch01/one/"),
        ])
        self.assertEqual(found, [])

    def test_a_card_pointing_at_a_page_with_no_spec_is_a_dead_end(self):
        found = self.run_check([
            ("a.json", "content/book/ch01--one.md", "/book/book/ch01/missing/"),
        ])
        self.assertEqual([f[2] for f in found], ["/book/book/ch01/missing/"])

    def test_a_chapter_landing_page_is_saved_by_its_own_sections(self):
        found = self.run_check([
            ("a.json", "content/book/ch01--one.md", "/book/book/ch02/index/"),
            ("b.json", "content/book/ch02--one.md", "/book/book/ch02/index/"),
        ])
        self.assertEqual(found, [])

    def test_a_chapter_landing_page_with_no_sections_at_all_is_a_dead_end(self):
        found = self.run_check([
            ("a.json", "content/book/ch01--one.md", "/book/book/ch09/index/"),
        ])
        self.assertEqual([f[2] for f in found], ["/book/book/ch09/index/"])

    def test_a_section_page_inside_a_covered_chapter_is_still_a_dead_end(self):
        found = self.run_check([
            ("a.json", "content/book/ch01--one.md", "/book/book/ch02/missing/"),
            ("b.json", "content/book/ch02--one.md", "/book/book/ch01/one/"),
        ])
        self.assertEqual([f[2] for f in found], ["/book/book/ch02/missing/"])


if __name__ == "__main__":
    unittest.main()
