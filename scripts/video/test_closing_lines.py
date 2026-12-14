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

    def test_a_listed_failure_is_suppressed_and_counted(self):
        # The backlog file is not an exemption: the card is still a known failure, it
        # is only not red, and the count is how main watches the list shrink.
        known = {("video/specs/x/y.json", "close"): "shortens the page's printed Arabic"}
        qc.CLOSING_KNOWN_SEEN.clear()
        found = qc.gate_closing_distinct(
            closing("RSA", "RSA"), None, known, "video/specs/x/y.json")
        self.assertEqual(found, [])
        self.assertEqual(qc.CLOSING_KNOWN_SEEN, [("video/specs/x/y.json", "close")])

    def test_an_unlisted_failure_is_red_and_says_so(self):
        known = {("video/specs/x/y.json", "other"): "some other card"}
        found = qc.gate_closing_distinct(
            closing("RSA", "RSA"), None, known, "video/specs/x/y.json")
        self.assertEqual(len(found), 1)
        self.assertIn("is not in video/closing-card-known-failures.tsv", found[0])

    def test_a_listed_card_that_now_passes_is_a_stale_row(self):
        known = {("video/specs/x/y.json", "close"): "shortens the page's printed Arabic"}
        found = qc.gate_closing_distinct(
            closing("آلات الحالة", "State machines"), None, known, "video/specs/x/y.json")
        self.assertEqual(len(found), 1)
        self.assertIn("STALE ROW", found[0])

    def test_a_row_without_a_reason_is_malformed(self):
        import tempfile, os
        path = os.path.join(tempfile.mkdtemp(), "list.tsv")
        open(path, "w", encoding="utf-8").write(
            "# a comment\nvideo/specs/x/y.json\tclose\tshortens\t\n")
        known, bad = qc.load_closing_known(path)
        self.assertEqual(known, {})
        self.assertEqual(len(bad), 1)
        self.assertIn("no reason", bad[0])

    def test_a_row_carrying_a_reason_is_read(self):
        import tempfile, os
        path = os.path.join(tempfile.mkdtemp(), "list.tsv")
        open(path, "w", encoding="utf-8").write(
            "video/specs/x/y.json\tclose\tshortens\tthe page prints something longer\n")
        known, bad = qc.load_closing_known(path)
        self.assertEqual(bad, [])
        self.assertEqual(known[("video/specs/x/y.json", "close")],
                         "the page prints something longer")

    def test_a_bilingual_closing_card_missing_its_english_line_is_a_spec_defect(self):
        spec = {"scenes": [
            {"id": "s1", "template": "section", "title": "أ", "title_en": "A"},
            {"id": "close", "template": "closing", "title": "ب", "title_en": ""}]}
        defects, queued = qc.gate_closing_bilingual_split(spec, "video/specs/x/y.json", {})
        self.assertEqual(len(defects), 1)
        self.assertEqual(queued, [])

    def test_the_same_card_queued_for_rebuild_is_not_a_defect(self):
        spec = {"scenes": [
            {"id": "s1", "template": "section", "title": "أ", "title_en": "A"},
            {"id": "close", "template": "closing", "title": "ب", "title_en": ""}]}
        rebuilds = {("video/specs/x/y.json", "close"): "the delivered build prints no English line"}
        defects, queued = qc.gate_closing_bilingual_split(spec, "video/specs/x/y.json", rebuilds)
        self.assertEqual(defects, [])
        self.assertEqual(len(queued), 1)
        self.assertIn("queued for rebuild", queued[0])

    def test_a_rebuild_row_without_a_reason_is_malformed(self):
        import tempfile, os
        path = os.path.join(tempfile.mkdtemp(), "q.tsv")
        open(path, "w", encoding="utf-8").write("# c\nvideo/specs/x/y.json\tclose\t\n")
        rows, bad = qc.load_closing_rebuilds(path)
        self.assertEqual(rows, {})
        self.assertEqual(len(bad), 1)


    def _label_case(self, label, page_title):
        titles = {("b", "c", "s"): page_title}
        labels = {("b", "c", "s"): label}
        spec = {"scenes": [{"id": "close", "template": "closing",
                            "title": "x", "title_en": "x",
                            "url": "/book/b/c/s/"}]}
        return qc.gate_label_disagrees_split(spec, titles, labels)

    def test_a_label_that_adds_a_latin_gloss_is_not_a_defect(self):
        problems, glosses = self._label_case(
            "الفيديو الثالث عشر · الاستثناءات (Exceptions) والتأكيدات (Assertions)",
            "Exceptions and assertions (الاستثناءات (Exceptions) والتأكيدات)")
        self.assertEqual(problems, [])
        self.assertEqual(len(glosses), 1)
        self.assertIn("not a defect", glosses[0][2])

    def test_a_label_with_different_arabic_is_a_defect(self):
        problems, glosses = self._label_case(
            "الفيديو السادس · بند الشرط", "The where clause (بند where)")
        self.assertEqual(len(problems), 1)
        self.assertEqual(glosses, [])



if __name__ == "__main__":
    unittest.main()
