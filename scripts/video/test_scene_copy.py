"""Card copy beside its narration: the one comparison the gates cannot make.

No judgement lives here. The field exists so a person reads a card's words against
the sentence under them once per film, which is how a card that named no left
child was found while its narration named it correctly.
"""
import unittest

from scripts.video import qc


SPEC = {"scenes": [
    {"id": "s-p01", "template": "section", "narration": "الابن الأيسر عند ضعفه زائد واحد",
     "title": "صيغة التعيين", "items": ["وابن الفهرس الأيسر", "وابن الفهرس الأيمن"],
     "duration": 12.5, "reveal_at": "auto"},
    {"id": "s-p02", "template": "closing", "narration": "في الصفحة التالية كذا",
     "title": "التالي", "url": "/book/x/y/", "duration": 7.0},
]}


class SceneCopy(unittest.TestCase):
    def test_every_scene_gets_one_entry_in_order(self):
        rows = qc.scene_copy(SPEC)
        self.assertEqual([r["id"] for r in rows], ["s-p01", "s-p02"])

    def test_the_card_carries_its_copy_and_not_its_timing(self):
        row = qc.scene_copy(SPEC)[0]
        self.assertIn("صيغة التعيين", row["card"])
        self.assertIn("وابن الفهرس الأيمن", row["card"])
        self.assertNotIn("12.5", row["card"])
        self.assertNotIn("s-p01", row["card"])
        self.assertNotIn("الابن الأيسر", row["card"])

    def test_the_narration_is_carried_whole(self):
        self.assertEqual(qc.scene_copy(SPEC)[0]["narration"],
                         "الابن الأيسر عند ضعفه زائد واحد")

    def test_a_scene_with_no_copy_still_gets_its_narration(self):
        rows = qc.scene_copy({"scenes": [{"id": "s", "narration": "كلام"}]})
        self.assertEqual(rows, [{"id": "s", "card": "", "narration": "كلام"}])


if __name__ == "__main__":
    unittest.main()
