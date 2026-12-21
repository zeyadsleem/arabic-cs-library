#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A card's running head carries no chapter number.

Ruled on 21 Dec 2026: no card makes a chapter claim, in the byline or in the head. The byline
rule removes the ordinal and keeps the title; this one removes it from the running head, at the
source, so every card built from now on comes out without one and the served films pick it up as
they are re-cut for other reasons.

The head keeps everything else it carries. A head that was a title keeps the title; a head that
was nothing but a chapter claim loses the claim and leaves the book name on the other side of the
band. A card whose head becomes empty on both sides would have lost its header, which is not what
was asked for, so the book name is checked here rather than assumed.
"""
import os
import sys
import unittest

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.dirname(os.path.dirname(HERE)))

import theme  # noqa: E402


def head_html(left=theme.DEFAULT_HEAD_LEFT, right=theme.DEFAULT_HEAD_RIGHT):
    html = theme.page("<p>body</p>", "B", head_left=left, head_right=right)
    return html[html.index('<div class="head">'):html.index('<div class="hrule">')]


class HeadChapterNumber(unittest.TestCase):
    def test_a_head_that_is_only_a_chapter_claim_loses_it(self):
        got = head_html(right="Chapter one (الفصل الأول)")
        self.assertNotIn("الفصل الأول", got)
        self.assertNotIn("Chapter one", got)

    def test_a_head_that_is_a_claim_and_a_title_keeps_the_title(self):
        # Heads are "English (عربي)" pairs, so a claim and a title are both bilingual.
        got = head_html(right="Chapter two (الفصل الثاني) · Network design "
                              "principles (مبادئ تصميم الشبكات)")
        self.assertNotIn("الفصل الثاني", got)
        self.assertNotIn("Chapter two", got)
        self.assertIn("Network design principles", got)
        self.assertIn("مبادئ تصميم الشبكات", got)

    def test_a_latin_claim_with_a_title_keeps_the_title(self):
        got = head_html(right="Chapter two: Insertion Sort (الترتيب بالإدراج)")
        self.assertNotIn("Chapter two", got)
        self.assertIn("Insertion Sort", got)

    def test_a_head_with_no_number_is_untouched(self):
        got = head_html(right="Insertion Sort (الترتيب بالإدراج)")
        self.assertIn("Insertion Sort", got)
        self.assertIn("الترتيب بالإدراج", got)

    def test_the_book_name_survives_when_the_chapter_side_empties(self):
        got = head_html(left="Algorithms Unplugged (الخوارزميات بدون حاسوب)",
                        right="Chapter one (الفصل الأول)")
        self.assertIn("Algorithms Unplugged", got)
        self.assertNotIn("الفصل الأول", got)

    def test_the_removal_does_not_take_a_number_that_is_part_of_a_title(self):
        # "Chapter 11" as a title of a book, not a claim about this film's position.
        got = head_html(right="Python 3 (بايثون ٣)")
        self.assertIn("Python 3", got)


if __name__ == "__main__":
    unittest.main()
