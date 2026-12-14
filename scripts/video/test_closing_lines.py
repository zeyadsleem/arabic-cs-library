"""A closing card's two lines must not be the same string.

The RSA card in mathematics-for-cs shipped with "RSA" on the Latin line and
"RSA" on the Arabic line, because the scheme's name was pasted into the field
the Arabic page title belongs in. Each line was present and each was
individually correct, so every gate passed.

Run from the repo root: python3 -m unittest scripts.video.test_closing_lines
"""

import unittest

from scripts.video import qc


def closing(title, title_en, scene_id="close"):
    return {"scenes": [{"id": scene_id, "template": "closing", "title": title, "title_en": title_en}]}


class ClosingLines(unittest.TestCase):
    def test_the_same_word_in_both_lines_fails(self):
        found = qc.gate_closing_distinct(closing("RSA", "RSA"))
        self.assertEqual(len(found), 1)
        self.assertIn("close", found[0])
        self.assertIn("RSA", found[0])

    def test_a_case_and_space_near_copy_fails(self):
        found = qc.gate_closing_distinct(closing("Shapley  and Gale", "  shapley and gale "))
        self.assertEqual(len(found), 1)

    def test_two_different_lines_pass(self):
        self.assertEqual(
            qc.gate_closing_distinct(closing("التشفير وكسره", "RSA")), [])

    def test_a_latin_title_beside_its_arabic_translation_passes(self):
        self.assertEqual(
            qc.gate_closing_distinct(closing("آلات الحالة", "State machines")), [])

    def test_a_closing_card_with_no_latin_line_is_left_to_the_other_gate(self):
        # gate_closing_bilingual owns the missing-line case; this gate must not
        # report it twice.
        self.assertEqual(qc.gate_closing_distinct(closing("المجموعات غير المنتهية", "")), [])

    def test_the_same_title_on_a_body_card_is_allowed(self):
        spec = {"scenes": [{"id": "s1", "template": "section",
                            "title": "State machines", "title_en": "State machines"}]}
        self.assertEqual(qc.gate_closing_distinct(spec), [])

    def test_a_spec_with_no_scenes_passes(self):
        self.assertEqual(qc.gate_closing_distinct({}), [])


if __name__ == "__main__":
    unittest.main()
