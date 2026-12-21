"""A closing note wraps at its spaces, and nothing sits alone on a line.

Run from the repo root: python3 -m unittest scripts.video.test_note_wrap

This renders with Chrome, because the defect it guards was invisible to every
check that reads the string: _words() split the note on a run of three no-break
spaces, so the whole credit came out as one nowrap span, the line could not
break, and a long credit ran off both edges of the card with its tail clipped.
The fix was one split; this is the guard that keeps it fixed.

The assertion is structural and does not care how long the credit is: no line of
the note may consist of a single short box. An orphaned tail token, or a
separator left on a line of its own, is exactly that - one rect, narrow - so the
test catches the defect at the size it appears rather than at a character count.
"""

import os
import sys
import tempfile
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import render  # noqa: E402
import scenes  # noqa: E402
import theme  # noqa: E402

NOTE = ("ترجمة عربية داخل هذه المكتبة. المصدر لا يذكر ترخيصًا صريحًا؛ النص الأصلي منشور على موقع "
        "المؤلف، والترجمة أُعدّت للاستخدام التعليمي داخل هذه المكتبة، ولا تُستخدم تجاريًا، ويُنصح "
        "بمراجعة شروط المصدر قبل أي إعادة نشر — Boris Cherny, TypeScript Deep Dive, Chapter 12")

CARD = {"template": "closing", "id": "probe-note", "title": "القسم التالي · نظام الأنواع",
        "title_en": "Next: The Type System", "byline": "TypeScript Deep Dive — Boris Cherny",
        "url": "/book/kinney/react-typescript/typesafe-environment-variables/"}

NARROW = 40      # px; a single token narrower than this alone on a line is an orphan


class TheNoteWrapsAtItsSpaces(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.dir = tempfile.mkdtemp()
        cls.cards = {}
        for name, note in (("long", NOTE),
                           ("separator", "Production Ready Task Management Backend in Go — Sriniously "
                                         "؛ الترجمة العربية: المكتبة العربية لعلوم الحاسوب "
                                         "(المصدر لا يذكر ترخيصًا)")):
            scene = dict(CARD, note=note)
            body = scenes.build(scene)
            page = theme.page(body, "A", "", "Figma for Developers", "Lecture 5 of 16")
            png = os.path.join(cls.dir, name + ".png")
            probes = render.render(page, png, cls.dir, name)
            if probes.get("missing_probe"):
                raise AssertionError("the render produced no probe: %s" % probes)
            cls.cards[name] = (note, probes)

    def note_lines(self, name):
        note, probes = self.cards[name]
        needle = note.split(" — ")[0][:24]
        for block in probes.get("dirAuto") or []:
            if needle and needle in block.get("text", ""):
                return block.get("lineBoxes") or []
        self.fail("the note block was not found in the probe")

    def test_the_long_credit_wraps_onto_more_than_one_line(self):
        self.assertGreater(len(self.note_lines("long")), 1)

    def test_no_line_of_the_long_credit_is_a_lone_token(self):
        for line in self.note_lines("long"):
            self.assertFalse(line["rects"] == 1 and line["width"] < NARROW,
                             "a line of the note holds one narrow box: %s" % line)

    def test_the_note_with_a_separator_has_no_lone_token_either(self):
        for line in self.note_lines("separator"):
            self.assertFalse(line["rects"] == 1 and line["width"] < NARROW,
                             "a line of the note holds one narrow box: %s" % line)

    def test_the_note_is_drawn_right_to_left(self):
        """The paragraph direction comes from the card's language, not the credit."""
        html = scenes.build(dict(CARD, note=NOTE))
        self.assertIn('<div dir="rtl" style="font-size:', html)


if __name__ == "__main__":
    unittest.main()


# The runner has no chrome and no ffmpeg, and this module renders a card to judge it.
from deps_guard import guard as _guard
_guard(__name__, ["chrome", "ffmpeg"], globals())
