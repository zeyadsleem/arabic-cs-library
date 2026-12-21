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

    def test_a_position_only_head_keeps_its_position(self):
        # 403 kinney spec heads carry a position and no title. Stripping the label left
        # "of 16" on the frame: a fragment where the only copy of the position had been.
        got = head_html(right="Lecture 9 of 16 (المحاضرة 9 من 16)")
        self.assertIn("Lecture 9 of 16", got)
        self.assertIn("المحاضرة 9 من 16", got)

    def test_an_english_only_position_keeps_its_label(self):
        got = head_html(right="Lecture 12 of 16")
        self.assertIn("Lecture 12 of 16", got)
        self.assertNotIn(">of 16<", got)

    def test_a_claim_with_nothing_after_it_still_empties(self):
        # The predicate is "a position and not nothing": a claim-only head has no remainder,
        # so it keeps emptying rather than showing an Arabic-only claim in the band.
        got = head_html(right="Chapter 7 (الفصل 7)")
        self.assertNotIn("Chapter 7", got)
        self.assertNotIn("الفصل 7", got)

    def test_a_closing_cards_only_english_line_keeps_its_claim(self):
        """A closing card whose destination is the next part has "Part 14" and nothing else.

        Stripping the claim there leaves nothing to draw and the card prints a blank
        line, so the closing-card surface asks for the claim back. This is the
        mooc/part-13--4-more-pygame-techniques case, where the render gate failed with
        "should draw its English line 'Part 14' but the rendered card carries ['']".
        """
        self.assertEqual(theme.without_chapter_number("Part 14", keep_if_empty=True), "Part 14")

    def test_the_same_claim_still_empties_on_a_head(self):
        # On the head the position lives in another field, so the default keeps deleting it.
        self.assertEqual(theme.without_chapter_number("Part 14"), "")

    def test_a_claim_before_a_dot_title_still_drops_the_claim(self):
        # The must-not-change case: "From" is not a position fragment, and the title after
        # the dot is what the head keeps.
        got = head_html(right="Chapter 4 · From question to data (الفصل الرابع: من السؤال إلى البيانات)")
        self.assertNotIn("Chapter 4", got)
        self.assertIn("From question to data", got)


if __name__ == "__main__":
    unittest.main()
