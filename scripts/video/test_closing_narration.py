"""Tests for qc.gate_closing_narration: read the whole clip, not the last scene.

The check is a lead generator, never a verdict: a card is a signpost and speech
never matches it word for word. What it must not do is call a subject absent when
an earlier scene in the same clip says it, which is how it produced a finding that
was half true on a routing card whose closing scene named one of its three items.
"""
import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import qc  # noqa: E402


def spec(*scenes):
    return {"book": "b", "scenes": list(scenes)}


def scene(sid, template, narration="", title=""):
    return {"id": sid, "template": template, "narration": narration, "title": title}


class NarrationReadsTheWholeClip(unittest.TestCase):
    def test_a_subject_said_in_an_earlier_scene_is_not_flagged(self):
        clip = spec(
            scene("s1", "takeaway", "ويبقى في التوجيه ثلاثة أنواع: المعاملات والمسارات المتداخلة وتعدّد نسخ المسار."),
            scene("s2", "closing", "بدءًا من المعاملات التي تأتي بعد علامة الاستفهام.", "المعاملات والنسخ"),
        )
        self.assertEqual(qc.gate_closing_narration(clip), [])

    def test_a_subject_no_scene_says_is_flagged(self):
        clip = spec(
            scene("s1", "takeaway", "نتحدث عن الأقفال والمتغيرات الشرطية."),
            scene("s2", "closing", "وهذا ما نراه بعد قليل.", "الرسوم المستوية"),
        )
        found = qc.gate_closing_narration(clip)
        self.assertEqual(len(found), 1)
        self.assertEqual(found[0][3], "absent")
        self.assertIn("no scene in the clip", qc.narration_message(found[0]))

    def test_a_form_of_the_same_word_is_a_lead_and_not_an_absent(self):
        # The class that fired on correct ch15 clips: the card says التكرار and the
        # clip says تكرّر, one word in two shapes.
        clip = spec(
            scene("s1", "section", "ثم نتساءل: ماذا لو تكرّر العنصر في المتتالية؟"),
            scene("s2", "closing", "وهذا يقودنا إلى ما بعده.", "المتتاليات مع التكرار"),
        )
        found = qc.gate_closing_narration(clip)
        self.assertEqual([f[3] for f in found], ["form"])
        self.assertIn("same word", qc.narration_message(found[0]))

    def test_a_shorter_card_passes(self):
        clip = spec(scene("s1", "closing", "أي صفحة نُخرج حين يضيق المكان؟", "أي صفحة"))
        self.assertEqual(qc.gate_closing_narration(clip), [])

    def test_verb_inflection_is_a_known_false_positive(self):
        # تخرج against نُخرج: the card asks the same question as the narration and
        # the stems do not meet. That is the noise the docstring warns about, kept
        # here as a record rather than fixed, because the check is a lead generator.
        clip = spec(scene("s1", "closing", "أي صفحة نُخرج حين يضيق المكان؟", "أي صفحة تخرج؟"))
        self.assertEqual(len(qc.gate_closing_narration(clip)), 1)

    def test_a_clip_with_no_narration_is_quiet(self):
        self.assertEqual(qc.gate_closing_narration(spec(scene("s1", "closing", "", "عنوان"))), [])


if __name__ == "__main__":
    unittest.main()
