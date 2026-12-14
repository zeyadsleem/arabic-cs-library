"""split_page_title must find the Arabic half of a page title, whatever brackets it carries.

The Arabic half is the first parenthetical group containing Arabic, read left to right at
the top level. Both other readings are wrong on real titles in this library: the first
bracket reads a Latin bracket like "(Summary)" as the Arabic half, and the last bracket
reads a bracket nested inside the Arabic half as if it were the whole of it.

The test walks every generated page title, so the rule is pinned by the library's own
cases rather than by hope.
"""
import glob
import json
import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import qc  # noqa: E402

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SECTIONS = os.path.join(REPO, "src", "lib", "generated", "sections")


def has_arabic(text):
    return any("\u0600" <= ch <= "\u06FF" for ch in text or "")


OPEN = {"(": ")", "[": "]"}
CLOSE = {")", "]"}


def has_arabic_in_a_group(text):
    """True when some top-level bracketed group of the title contains Arabic.

    Round and square brackets both count: the library uses both for the Arabic half, and a
    square bracket on the Latin side must not be mistaken for the start of one.
    """
    stack = []
    start = None
    for i, ch in enumerate(text or ""):
        if ch in OPEN:
            if not stack:
                start = i
            stack.append(OPEN[ch])
        elif ch in CLOSE and stack:
            stack.pop()
            if not stack and start is not None:
                if has_arabic(text[start + 1:i]):
                    return True
                start = None
    return False


class SplitPageTitle(unittest.TestCase):
    def test_named_shapes(self):
        cases = [
            ("Chapter 24 Dialogue: Virtual Memory (Summary) (الفصل 24: حوار: الذاكرة الافتراضية، خلاصة)",
             "Chapter 24 Dialogue: Virtual Memory (Summary)",
             "الفصل 24: حوار: الذاكرة الافتراضية، خلاصة"),
            ("Scanning (فيديو الفصل · الفحص (التحليل المعجمي))",
             "Scanning",
             "فيديو الفصل · الفحص (التحليل المعجمي)"),
            ("The Search Tree (B-Tree) Makes the Index Fast (شجرة البحث (شجرة B) تجعل الفهرس سريعاً)",
             "The Search Tree (B-Tree) Makes the Index Fast",
             "شجرة البحث (شجرة B) تجعل الفهرس سريعاً"),
            ("Chapter 4 The Abstraction: The Process (الفصل 4: التجريد: العملية)",
             "Chapter 4 The Abstraction: The Process",
             "الفصل 4: التجريد: العملية"),
            ("Plain Latin Title", "Plain Latin Title", ""),
            ("Latin (Bracketed) Only", "Latin (Bracketed) Only", ""),
            ("Exclusive or [الأو الحصري (XOR)]", "Exclusive or", "الأو الحصري (XOR)"),
            ("Minimum Spanning Trees (Sometimes Greed Pays Off . . . ) "
             "[أشجار الامتداد الدنيا (أحيانًا يثمر الجشع . . .)]",
             "Minimum Spanning Trees (Sometimes Greed Pays Off . . . )",
             "أشجار الامتداد الدنيا (أحيانًا يثمر الجشع . . .)"),
            ("Asymmetric [Public-Key] Cryptosystems "
             "(أنظمة التشفير غير المتماثلة [المفتاح العام])",
             "Asymmetric [Public-Key] Cryptosystems",
             "أنظمة التشفير غير المتماثلة [المفتاح العام]"),
        ]
        for title, want_latin, want_arabic in cases:
            got = qc.split_page_title(title)
            self.assertEqual(got, (want_latin, want_arabic), title)

    def test_every_library_title(self):
        """Every page title that carries Arabic must yield an Arabic half that carries it.

        The Arabic half is not asserted to be "the last" or "the first" bracket: it is
        asserted to be the one that contains Arabic, and to be the whole of that group,
        which is the property the closing-card checks depend on.
        """
        files = sorted(glob.glob(os.path.join(SECTIONS, "*.json")))
        self.assertGreater(len(files), 300, "expected the generated sections to be present")
        checked = 0
        for path in files:
            title = json.load(open(path, encoding="utf-8")).get("title") or ""
            latin, arabic = qc.split_page_title(title)
            if has_arabic_in_a_group(title):
                self.assertTrue(has_arabic(arabic),
                                "%s: %r yielded no Arabic half" % (os.path.basename(path), title))
                self.assertFalse(has_arabic(latin),
                                 "%s: %r left Arabic in the Latin half" % (os.path.basename(path), title))
                checked += 1
            else:
                self.assertEqual(arabic, "",
                                 "%s: %r invented an Arabic half" % (os.path.basename(path), title))
        self.assertGreater(checked, 300, "expected most titles to carry Arabic")


if __name__ == "__main__":
    unittest.main()
