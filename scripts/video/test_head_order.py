# -*- coding: utf-8 -*-
"""The running head's order is settled in the template, and this holds it there.

The served films draw the Arabic parenthetical first - "‏(الفصل الرابع والعشرون: رسم
النماذج) Chapter 24 · Drawing models" - because the head was one string in an RTL
paragraph and the bidi algorithm moved the parenthetical to the visual left. The
logical line is Latin first. theme.page wraps each head field in <bdi dir="ltr">,
which is the whole fix: the field is one left-to-right run, the parenthetical inside
it stays its own right-to-left run, and the order is what the string says.

The closing note is a different case and gets a different treatment (scenes.note_segments):
it wraps across up to four lines, so where it may break has to be constrained, and the
head never wraps. A nowrap span on the head would add nothing and would risk splitting
the parenthetical from the sentence it belongs to.
"""
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import theme  # noqa: E402


def main():
    arabic = "(الفصل الرابع والعشرون: رسم النماذج)"
    left = "Chapter 24 · Drawing models " + arabic
    page = theme.page("<div></div>", "A", head_left=left, head_right="Arabic CS Library")
    problems = []
    if '<bdi dir="ltr">%s</bdi>' % left not in page:
        problems.append("the head field is not isolated as one left-to-right run")
    if page.index("Chapter 24") > page.index(arabic):
        problems.append("the Arabic parenthetical is written before the Latin phrase")
    # The isolate is the whole fix: the Arabic run must not carry a nowrap span of its
    # own, which is the note's treatment and would be wrong here.
    if re.search(r"<span[^>]*white-space:nowrap[^>]*>[^<]*%s" % re.escape(arabic), page):
        problems.append("the head is carrying the note's nowrap segment treatment")
    for p in problems:
        print("head-order: " + p)
    print("head-order: %s" % ("ok" if not problems else "%d problem(s)" % len(problems)))
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
