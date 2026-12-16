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

    def test_a_space_between_them_passes(self):        self.assertEqual(qc.gate_text(items("\u0648 hono/adapter")), [])

    def test_an_arabic_letter_next_to_arabic_is_fine(self):
        self.assertEqual(qc.gate_text(items("\u0648\u0633\u0627\u0626\u0644 \u0627\u0644\u0625\u0631\u062c\u0627\u0639")), [])

    def test_the_tatweel_prefix_passes_on_purpose(self):
        # "بـJavaScript" is the page's own convention: the tatweel keeps the ب
        # connected before a Latin glyph, and a rendered poster carrying it reads
        # correctly. Do not "fix" this gap: only a bare Arabic letter loses its
        # joining form.
        for text in ("\u0628\u0640JavaScript", "\u0628\u0640 JavaScript",
                     "\u0627\u0644\u0639\u0645\u064a\u0644 \u0628\u0640JavaScript\u060c \u0648\u0627\u0644\u062e\u0627\u062f\u0645 \u0628\u0640Rust"):
            self.assertEqual(qc.gate_text(items(text)), [], text)

    def test_a_bare_waw_still_fails(self):
        found = qc.gate_text(items("\u0648JavaScript"))
        self.assertEqual(len(found), 1)
        self.assertIn("glues Arabic", found[0])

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


class ProvenanceGate(unittest.TestCase):
    """A spec with no page would ship an orphan video."""

    def test_a_spec_with_a_page_passes(self):
        from scripts.video import qc
        self.assertEqual(qc.gate_provenance(
            {"provenance": {"page": "content/demo/lesson--index.md"}}), [])

    def test_a_spec_with_no_page_is_refused(self):
        from scripts.video import qc
        found = qc.gate_provenance({"id": "demo/lesson"})
        self.assertEqual(len(found), 1)
        self.assertIn("no provenance.page", found[0])


class NumericListIsolation(unittest.TestCase):
    """A comma list of numbers reverses in an RTL card unless it is isolated."""

    def test_a_comma_list_gets_its_own_direction(self):
        from scripts.video import scenes
        html = scenes.esc_mixed("القيم [10, 20, 30] في السجل")
        self.assertIn('<bdi dir="ltr">10, 20, 30</bdi>', html)

    def test_a_signed_coordinate_pair_is_isolated_with_its_sign(self):
        from scripts.video import scenes
        html = scenes.esc_mixed("من (0,0) إلى (-1,1)")
        self.assertIn('<bdi dir="ltr">-1,1</bdi>', html)

    def test_a_version_number_is_not_a_list(self):
        from scripts.video import scenes
        html = scenes.esc_mixed("بايثون 3.11 أسرع")
        self.assertNotIn("bdi", html)


class CodeCardDwell(unittest.TestCase):
    """A code card must stay up long enough to read, and the timeline is the clip."""

    def test_a_short_code_card_is_reported(self):
        from scripts.video import qc
        spec = {"scenes": [{"id": "p01", "code": "print(1)"}]}
        found = qc.gate_code_dwell(spec, [12.7])
        self.assertEqual(len(found), 1)
        self.assertIn("12.70s", found[0])

    def test_a_padded_code_card_passes(self):
        from scripts.video import qc
        spec = {"scenes": [{"id": "p01", "code": "print(1)"}]}
        self.assertEqual(qc.gate_code_dwell(spec, [15.0]), [])

    def test_an_items_card_follows_its_narration(self):
        from scripts.video import qc
        spec = {"scenes": [{"id": "p01", "items": ["نقطة"]}]}
        self.assertEqual(qc.gate_code_dwell(spec, [4.0]), [])


class CodeCardDwellFix(unittest.TestCase):
    """The floor is fixed, so padding can reach it; a clip too short cannot."""

    def gate(self, dur, clip, narration=None):
        from scripts.video import qc
        scene = {"id": "p01", "code": "print(1)"}
        if narration:
            scene["narration"] = narration
        notes = []
        found = qc.gate_code_dwell({"scenes": [scene]}, [dur], {"p01": clip}, notes)
        return found, notes

    def test_a_short_card_asks_for_narration_not_padding(self):
        # 11.56s plus the 3s the dead-air gate allows is 14.56s, still short
        found, notes = self.gate(11.56, 11.56)
        self.assertEqual(len(found), 1)
        self.assertIn("more narration", found[0])
        self.assertIn("only reaches 14.56s", found[0])
        self.assertEqual(notes, [])

    def test_a_card_whose_clip_can_be_padded_is_told_to_pad(self):
        # 13.0s plus 3s reaches 16s, so the pad is the fix here
        found, _ = self.gate(13.6, 13.0)
        self.assertEqual(len(found), 1)
        self.assertIn("Pad up to 3s of silence into the clip's tail", found[0])

    def test_the_word_estimate_uses_the_scenes_own_rate(self):
        # 25 words in 10s is 2.5 words a second, so 5s short is about 13 words
        found, _ = self.gate(10.0, 10.0, " ".join(["كلمة"] * 25))
        self.assertIn("more words", found[0])
        self.assertIn("2.5 words a second", found[0])

    def test_a_card_that_reaches_the_floor_passes_silently(self):
        found, notes = self.gate(15.0, 13.0)
        self.assertEqual((found, notes), ([], []))


class ClosingCardBilingual(unittest.TestCase):
    """The closing card drew no title_en line, so it read Arabic-only."""

    def spec(self, closing_en=None, lesson_en=True):
        scenes_ = [
            {"id": "p01", "template": "title", "title": "الوراثة"},
            {"id": "p02", "template": "closing", "title": "من الواجهة إلى الآلية",
             "eyebrow": "التالي", "eyebrow_en": "Next"},
        ]
        if lesson_en:
            scenes_[0]["title_en"] = "Inheritance"
        if closing_en is not None:
            scenes_[1]["title_en"] = closing_en
        return {"scenes": scenes_}

    def test_a_bilingual_lesson_without_the_line_is_reported(self):
        found = qc.gate_closing_bilingual(self.spec())
        self.assertEqual(len(found), 1)
        self.assertIn("title_en", found[0])

    def test_the_line_passes(self):
        self.assertEqual(qc.gate_closing_bilingual(self.spec("From API to mechanism")), [])

    def test_an_arabic_only_lesson_is_left_alone(self):
        self.assertEqual(qc.gate_closing_bilingual(self.spec(lesson_en=False)), [])

    def test_the_card_renders_the_english_line(self):
        html = scenes.closing(self.spec("From API to mechanism")["scenes"][1])
        self.assertIn('class="title-en"', html)
        self.assertIn("From API to mechanism", html)

    def test_the_card_without_the_line_renders_no_english_div(self):
        html = scenes.closing(self.spec()["scenes"][1])
        self.assertNotIn('class="title-en"', html)


class NoLicenceLine(unittest.TestCase):
    """A phrase saying there is no licence is the opposite of a claim."""

    LICENCES = {"nolic": {"marker": "", "status": "source states nothing"},
                "licensed": {"marker": "(CC BY 3.0)", "status": "agrees"}}

    def closing(self, book, note):
        return {"book": book,
                "scenes": [{"id": "s1", "template": "closing", "note": note}]}

    def test_ruled_no_licence_line_passes(self):
        found = qc.gate_licence_line(
            self.closing("nolic", "Steve Kinney — \u0627\u0644\u0645\u0635\u062f\u0631 \u0644\u0627 \u064a\u0630\u0643\u0631 \u062a\u0631\u062e\u064a\u0635\u064b\u0627 \u00b7 \u062a\u0631\u062c\u0645\u0629"), self.LICENCES)
        self.assertEqual(found, [])

    def test_short_no_licence_form_passes(self):
        found = qc.gate_licence_line(
            self.closing("nolic", "Cryptopals \u2014 \u0628\u0644\u0627 \u062a\u0631\u062e\u064a\u0635"), self.LICENCES)
        self.assertEqual(found, [])

    def test_no_licence_line_beside_a_real_marker_still_fails(self):
        found = qc.gate_licence_line(
            self.closing("nolic", "\u0627\u0644\u0645\u0635\u062f\u0631 \u0644\u0627 \u064a\u0630\u0643\u0631 \u062a\u0631\u062e\u064a\u0635\u064b\u0627 \u00b7 CC BY-NC-ND 4.0"), self.LICENCES)
        self.assertEqual(len(found), 1)
        self.assertIn("claims a licence", found[0])

    def test_a_licensed_book_cannot_print_the_no_licence_line(self):
        found = qc.gate_licence_line(
            self.closing("licensed", "\u0627\u0644\u0645\u0635\u062f\u0631 \u0644\u0627 \u064a\u0630\u0643\u0631 \u062a\u0631\u062e\u064a\u0635\u064b\u0627 \u00b7 (CC BY 3.0)"), self.LICENCES)
        self.assertEqual(len(found), 1)
        self.assertIn("no-licence line does not belong", found[0])

    def test_a_licensed_book_still_needs_its_marker(self):
        found = qc.gate_licence_line(self.closing("licensed", "Michael DiBernardo"), self.LICENCES)
        self.assertEqual(len(found), 1)
        self.assertIn("belongs on the card", found[0])


class GateBidiTests(unittest.TestCase):
    """Latin inside an RTL line reorders, and no gate saw either shape until a
    3x crop of a delivered film did. db-design chapter 8 shipped "1:M and 1:1"
    drawn as "M and 1:1:1" and the waw before a Latin token drawn after it."""

    def spec(self, **scene):
        scene.setdefault("id", "x")
        return {"scenes": [scene]}

    def test_a_colon_after_a_digit_is_refused(self):
        found = qc.gate_bidi(self.spec(kicker_en="1:M and 1:1"))
        self.assertEqual(len(found), 1)
        self.assertIn("colon after a digit", found[0])

    def test_a_colon_after_a_letter_is_fine(self):
        self.assertEqual(qc.gate_bidi(self.spec(kicker_en="M:N")), [])

    def test_a_bare_waw_before_a_latin_token_is_refused(self):
        found = qc.gate_bidi(self.spec(items=["\u0648 n-ary: \u062c\u062f\u0627\u0648\u0644"]))
        self.assertEqual(len(found), 1)
        self.assertIn("bare waw against a Latin token", found[0])

    def test_a_waw_between_two_latin_tokens_is_fine(self):
        self.assertEqual(
            qc.gate_bidi(self.spec(items=["EID \u0648 SIN \u0645\u0631\u0634\u0651\u062d\u0627\u0646"])), [])

    def test_a_clip_may_not_open_on_a_conjunction(self):
        for opening in ("\u0648\u0645\u062a\u0639\u062f\u062f\u0629 \u0627\u0644\u0642\u064a\u0645", "\u0648 \u0645\u062a\u0639\u062f\u062f\u0629"):
            found = qc.gate_bidi(self.spec(narration=opening + " \u0633\u0645\u0629."))
            self.assertEqual(len(found), 1, opening)
            self.assertIn("opens on a bare waw", found[0])

    def test_a_clip_may_open_on_a_word_that_is_not_a_conjunction(self):
        self.assertEqual(
            qc.gate_bidi(self.spec(narration="\u0633\u0645\u0629 \u0645\u062a\u0639\u062f\u062f\u0629 \u0627\u0644\u0642\u064a\u0645.")), [])

    def test_a_latin_full_stop_inside_an_arabic_indic_number_is_refused(self):
        spec = self.spec()
        spec["head_right"] = "Chapter 15 \u00b7 section 15.6 (\u0627\u0644\u0641\u0635\u0644 \u0627\u0644\u062e\u0627\u0645\u0633 \u0639\u0634\u0631 \u00b7 \u0627\u0644\u0642\u0633\u0645 \u0661\u0665.\u0666)"
        found = qc.gate_bidi(spec)
        self.assertEqual(len(found), 1)
        self.assertIn("Latin full stop inside an Arabic-Indic number", found[0])

    def test_the_arabic_decimal_separator_inside_an_arabic_indic_number_is_fine(self):
        spec = self.spec()
        spec["head_right"] = "Chapter 15 \u00b7 section 15.6 (\u0627\u0644\u0641\u0635\u0644 \u0627\u0644\u062e\u0627\u0645\u0633 \u0639\u0634\u0631 \u00b7 \u0627\u0644\u0642\u0633\u0645 \u0661\u0665\u066b\u0666)"
        self.assertEqual(qc.gate_bidi(spec), [])
