"""A closing card names a page the reader has not just finished.

Run from the repo root: python3 -m unittest scripts.video.test_closing_destination
"""

import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import check_closing_destination as check  # noqa: E402


class ADestinationIsAWayOnward(unittest.TestCase):
    def test_a_section_pointing_at_its_own_chapter_index_is_refused(self):
        why = check.destination_problems("/book/hono/getting-started/basic/",
                                         "/book/hono/getting-started/index/")
        self.assertIn("chapter index", why[0])

    def test_a_card_pointing_at_its_own_page_is_refused(self):
        why = check.destination_problems("/book/ostep/lab-projects-xv6/index/",
                                         "/book/ostep/lab-projects-xv6/index/")
        self.assertIn("the page it ends", why[0])

    def test_a_card_with_no_destination_is_refused(self):
        self.assertIn("names no page", check.destination_problems("/book/go-faq/faq/index/", "")[0])

    def test_the_next_page_passes(self):
        self.assertEqual([], check.destination_problems("/book/hono/getting-started/basic/",
                                                        "/book/hono/getting-started/cloudflare-workers/"))

    def test_an_external_destination_passes(self):
        self.assertEqual([], check.destination_problems("/book/effective-go/formatting/index/",
                                                        "https://go.dev/doc/effective_go"))

    def test_a_destination_the_site_does_not_build_is_refused(self):
        """The shape checks passed go-faq's /book/go-style/index/ for a day.

        The site builds (go-style, index, index), so the page is /book/go-style/index/index/
        and the bare one is a 404. A check that only looks at the shape cannot see it.
        """
        pages = {("go-style", "index", "index"), ("go-faq", "faq", "index")}
        why = check.destination_problems("/book/go-faq/faq/index/", "/book/go-style/index/",
                                         pages, {"go-style", "go-faq"})
        self.assertIn("names no page the site builds", why[0])
        self.assertEqual([], check.destination_problems(
            "/book/go-faq/faq/index/", "/book/go-style/index/index/", pages, {"go-style", "go-faq"}))

    def test_a_book_index_passes_when_the_manifest_has_the_book(self):
        pages = {("ostep", "lab-tutorial", "index")}
        self.assertEqual([], check.destination_problems(
            "/book/ostep/lab-tutorial/index/", "/book/ostep/", pages, {"ostep"}))
        self.assertIn("names no page the site builds", check.destination_problems(
            "/book/ostep/lab-tutorial/index/", "/book/nosuchbook/", pages, {"ostep"})[0])

    def test_the_provenance_page_maps_to_the_site_key(self):
        self.assertEqual("/book/hono/getting-started/basic/",
                         check.page_key("content/hono/getting-started--basic.md"))
