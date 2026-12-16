"""A text the render gate refuses must never reach a voice.

db-design/chapter-11 was voiced with two narrations opening on a bare waw. The
render gate caught them, but only at the gates stage, after the clips existed and
after the film had been muxed: the whole build was spent on text that could not
ship. The same was true of the word for an anomaly. Both are readable from the
spec alone, so the cards stage refuses them first.
"""
import json
import os
import sys
import tempfile
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build  # noqa: E402
import qc  # noqa: E402


def spec_with(narration):
    return {
        "id": "probe/book--page",
        "book": "probe",
        "title": "عنوان",
        "head_left": "كتاب",
        "head_right": "فصلًا فصلًا",
        "fps": 30,
        "size": [1920, 1080],
        "provenance": {"page": "content/probe/page--index.md"},
        "scenes": [{
            "template": "section", "id": "probe-p01", "kicker": "الفصل 1",
            "kicker_en": "Chapter 1", "title": "عنوان", "title_en": "A title",
            "items": ["بند أول"], "reveal_at": 2.2,
            "narration": narration, "duration": 12.0,
        }],
    }


class TextGatesBeforeCards(unittest.TestCase):
    def test_opening_waw_is_refused_by_the_text_gates(self):
        problems = build.early_text_gates(spec_with("ومن هنا نبدأ الشرح."))
        self.assertTrue(any("bare waw" in p for p in problems), problems)

    def test_cards_stage_refuses_before_drawing_a_card(self):
        with tempfile.TemporaryDirectory() as tmp:
            spec_path = os.path.join(tmp, "spec.json")
            out = os.path.join(tmp, "out")
            json.dump(spec_with("ومن هنا نبدأ الشرح."),
                      open(spec_path, "w", encoding="utf-8"), ensure_ascii=False)
            code = build.main(["--spec", spec_path, "--out", out, "--stage", "cards"])
            self.assertEqual(code, 1, "the cards stage must refuse a refused text")
            pngs = []
            for root, _dirs, files in os.walk(out):
                pngs += [f for f in files if f.endswith(".png")]
            self.assertEqual(pngs, [], f"a card was drawn anyway: {pngs}")

    def test_a_clean_text_raises_no_waw_or_term_problem(self):
        problems = build.early_text_gates(spec_with("هنا نبدأ الشرح من أوله."))
        self.assertFalse([p for p in problems if "bare waw" in p or "شذوذ" in p], problems)


if __name__ == "__main__":
    unittest.main()
