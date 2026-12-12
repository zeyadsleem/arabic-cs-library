"""The two card-text defects that reached rendered frames.

Run from the repo root: python3 -m unittest scripts.video.test_text_gates
"""

import unittest

from scripts.video import qc, scenes


def items(*texts):
    return {"scenes": [{"id": "s1", "items": list(texts)}]}


class GluedLatin(unittest.TestCase):
    def test_waw_at_the_start_of_an_item_is_caught(self):
        found = qc.gate_text(items("\u0648safeParse"))
        self.assertEqual(len(found), 1)
        self.assertIn("glues Arabic", found[0])

    def test_waw_in_the_middle_of_an_item_is_caught(self):
        # The rule used to look at text[0] and text[1] only, so this shape,
        # which is the common one, reached a rendered card and read
        # "hono/adapterg".
        found = qc.gate_text(items("\u0627\u0633\u062a\u062e\u062f\u0645 \u0648hono/adapter \u0647\u0646\u0627"))
        self.assertEqual(len(found), 1)
        self.assertIn("glues Arabic", found[0])

    def test_the_tatweel_prefix_is_caught_too(self):
        # "\u0644\u0640C" draws the lam and its tatweel against the C and reads
        # as "CJ" on the card; a space after the tatweel is the fix.
        found = qc.gate_text(items("\u0644\u0640C"))
        self.assertEqual(len(found), 1)
        self.assertIn("glues Arabic", found[0])

    def test_a_space_between_them_passes(self):        self.assertEqual(qc.gate_text(items("\u0648 hono/adapter")), [])

    def test_an_arabic_letter_next_to_arabic_is_fine(self):
        self.assertEqual(qc.gate_text(items("\u0648\u0633\u0627\u0626\u0644 \u0627\u0644\u0625\u0631\u062c\u0627\u0639")), [])


class Backtick(unittest.TestCase):
    def test_a_backtick_in_an_item_is_caught(self):
        found = qc.gate_text(items("\u062b\u0645 `hono/adapter` \u0645\u0628\u0627\u0634\u0631\u0629"))
        self.assertEqual(len(found), 1)
        self.assertIn("backtick", found[0])

    def test_the_renderer_prints_no_tick(self):
        html = scenes.esc_mixed("\u062b\u0645 `hono/adapter` \u0645\u0628\u0627\u0634\u0631\u0629")
        self.assertNotIn("`", html)
        # The token is still isolated, so it keeps its own direction.
        self.assertIn('<bdi dir="ltr">hono/adapter</bdi>', html)


if __name__ == "__main__":
    unittest.main()
