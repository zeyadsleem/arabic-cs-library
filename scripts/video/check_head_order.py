# -*- coding: utf-8 -*-
"""The running head's order is settled in the template, and this holds it there.

The served films drew the Arabic parenthetical first - "‏(الفصل الرابع والعشرون: رسم
النماذج) Chapter 24 · Drawing models" - because the head was one string in an RTL
paragraph and the bidi algorithm moved the parenthetical to the visual left. The
logical line is Latin first. theme.page wraps each head field in <bdi dir="ltr">,
which is the whole fix: the field is one left-to-right run, the parenthetical inside
it stays its own right-to-left run, and the order is what the string says.

Since 21 Dec a head also carries no chapter claim: theme.without_chapter_number()
strips it inside theme.page(), because the card's headline already names the chapter
in the same language four lines above.

This check renders the head through theme.page() rather than assembling the string it
expects. A fixture that builds its own head drifts from the renderer silently, and
this one drifted into a ValueError the first time the renderer changed: it searched
for a chapter number the rule had just removed. So the first assertion here is that
the rendered head still carries the shape being tested, and it fails with that
sentence instead of raising.

Exit 1 on any problem, 0 otherwise.
"""
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import theme  # noqa: E402

# What the specs carry, so the check exercises the same path the cards do.
HEAD = "Chapter 24 · Drawing models (الفصل الرابع والعشرون: رسم النماذج)"
ARABIC = "(الفصل الرابع والعشرون: رسم النماذج)"
LATIN = "Drawing models"


def rendered_head():
    page = theme.page("<div></div>", "A", head_left=HEAD, head_right="Arabic CS Library")
    return page


def main():
    page = rendered_head()
    problems = []
    if ARABIC not in page or LATIN not in page:
        # The subject of this check is gone: say so and fail, do not search for it.
        print("head-order: the head no longer carries the shape this check tests - the rendered "
              "head has no %s" % ("Arabic parenthetical" if ARABIC not in page else "Latin title"))
        return 1
    if page.index(LATIN) > page.index(ARABIC):
        problems.append("the Arabic parenthetical is written before the Latin phrase")
    # The claim is the ordinal in front of the dot. The Arabic parenthetical keeps the
    # chapter's name because the page's own title does - that is the title, not a claim.
    if "Chapter 24" in page or re.search(r'>\s*الفصل\s+الرابع\s+والعشرون\s*[·:]', page):
        problems.append("the head still opens with a chapter claim")
    if not re.search(r'<bdi dir="ltr">[^<]*%s' % re.escape(LATIN), page):
        problems.append("the head field is not isolated as one left-to-right run")
    for p in problems:
        print("head-order: " + p)
    print("head-order: %s" % ("ok" if not problems else "%d problem(s)" % len(problems)))
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
