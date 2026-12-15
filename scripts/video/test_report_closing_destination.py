"""The order the destination report reads cards against.

The bug these exist for: the first version of the report built each chapter's
order from the markdown contents list, which does not list the chapter's own
index page. Every card on an index page was then reported as pointing outside
the order, confidently, and the mathematics count read 39 instead of 28. The
site's own order comes from the manifest, which does include the index page, so
that is what a card has to match.

Run from the repo root: python3 -m unittest scripts.video.test_report_closing_destination
"""

import os
import unittest

from scripts.video import report_closing_destination as report


class TheIndexPageIsAPage(unittest.TestCase):
    def setUp(self):
        self.cache = {}

    def test_a_chapter_index_page_has_a_next_page(self):
        parts = ("mathematics-for-cs", "ch08-infinite-sets", "index")
        order, at, nxt = report.order_for(parts, self.cache)
        self.assertIsNotNone(at, "the chapter index is not in the order at all")
        self.assertEqual(nxt, "/book/mathematics-for-cs/ch08-infinite-sets/sec-infinite-cardinality/")

    def test_a_one_page_chapter_still_orders_its_index(self):
        # getting-started carries an index page and one section, detailed-index.
        parts = ("devops-roadmap", "getting-started", "index")
        order, at, nxt = report.order_for(parts, self.cache)
        self.assertIsNotNone(at)
        self.assertEqual(nxt, "/book/devops-roadmap/getting-started/detailed-index/")

    def test_the_last_page_of_a_chapter_points_into_the_next_chapter(self):
        parts = ("mathematics-for-cs", "ch08-infinite-sets", "sec-large-infinities-in-computer-science")
        order, at, nxt = report.order_for(parts, self.cache)
        self.assertEqual(nxt, "/book/mathematics-for-cs/ch09-number-theory/index/")

    def test_no_chapter_index_is_missing_from_the_order(self):
        # The general form of the bug: an index page absent from the order is
        # reported as unplaceable, which reads as a card defect.
        rows = report.findings()
        unplaced = [r for r in rows if r["verdict"] == "not-in-order"]
        self.assertEqual(unplaced, [], "pages the report cannot place in any order")


if __name__ == "__main__":
    unittest.main()
