#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The closing note's atoms: no separator consumed, and no isolate left unpaired.

A note may wrap its URI in its own isolate pair - U+2066 around the URL - and the card
lifts the URI out of the note and prints it as its own nowrap atom. On 21 Dec a Crafting
Interpreters note came out with the opener stranded at the end of the credit line and the
closer gone: the URI pattern matches the URL and not the pair, so the opener stayed in the
credit text and the closer was swallowed by the greedy tail of the match and stripped with
the atom. A bidi isolate with no closer, at the end of a line, is the shape that puts a URI
at the wrong end of a line - which is the fault the pair was there to prevent.

The separator is a different matter and is not tested here: main's ruling of 20 Dec removed
every typed separator token from the note on purpose, and the gap between credit segments
is three non-breaking spaces by design. A test that demanded a '·' back would be testing
the design against itself.
"""
import os
import sys
import unittest

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.dirname(os.path.dirname(HERE)))

from scripts.video import scenes  # noqa: E402

ISOLATES = "\u2066\u2067\u2068\u2069"

# The shape that broke: the URI wrapped in an isolate pair, inside a note that also carries
# the Arabic translation marker, so the licence block exists and the credit is not the whole
# note.
CRAFTING = ("Crafting Interpreters - Robert Nystrom (CC BY-NC-ND 4.0 for the text / MIT "
            "for the code) \u00b7 \u2066creativecommons.org/licenses/by-nc-nd/4.0\u2069 "
            "\u00b7 \u0627\u0644\u062a\u0631\u062c\u0645\u0629 \u0627\u0644\u0639\u0631\u0628\u064a\u0629")


class NoteAtoms(unittest.TestCase):
    def test_a_wrapped_uri_leaves_no_isolate_in_the_credit(self):
        credit, licence, uri = scenes.note_blocks(CRAFTING)
        for name, value in (("credit", credit), ("licence", licence), ("uri", uri)):
            self.assertFalse(
                [c for c in value if c in ISOLATES],
                "the %s carries an isolate character (%r): the note's pair was split, so "
                "one half sits in a block where its partner is not" % (name, value))

    def test_the_uri_atom_is_the_url_and_nothing_else(self):
        _, _, uri = scenes.note_blocks(CRAFTING)
        self.assertEqual(uri, "creativecommons.org/licenses/by-nc-nd/4.0")

    def test_the_rendered_note_carries_no_stray_isolate(self):
        html = scenes.note_segments(CRAFTING)
        opens = sum(html.count(c) for c in ISOLATES[:3])
        closes = html.count(ISOLATES[3])
        self.assertEqual((opens, closes), (0, 0),
                         "the rendered note carries %d isolate opener(s) and %d closer(s); "
                         "a pair the note itself supplied was split across the credit and "
                         "the licence" % (opens, closes))


    def test_a_latin_credit_block_resolves_left_to_right(self):
        # The block's base direction decides where a trailing neutral clause lands. On an
        # all-Latin credit an rtl base put "(editors)" in front of the book title; the words
        # were right and the order was not. The block keeps its right alignment either way.
        html = scenes.note_segments(
            "Algorithms Unplugged \u2014 Berthold V\u00f6cking, Dorothea Wagner (editors)")
        self.assertIn('dir="ltr"', html)

    def test_an_arabic_credit_block_stays_right_to_left(self):
        html = scenes.note_segments(
            "Database Foundations \u2014 Steven Engels (\u0627\u0644\u0645\u0635\u062f\u0631 "
            "\u0644\u0627 \u064a\u0630\u0643\u0631 \u062a\u0631\u062e\u064a\u0635\u064b\u0627)")
        self.assertIn('dir="rtl"', html)

    def test_the_credit_still_ends_with_the_words_it_had(self):
        credit, _, _ = scenes.note_blocks(CRAFTING)
        self.assertTrue(credit.rstrip("\u00a0 ").endswith("MIT for the code)"),
                        "the credit ends %r" % credit[-30:])


if __name__ == "__main__":
    unittest.main()
