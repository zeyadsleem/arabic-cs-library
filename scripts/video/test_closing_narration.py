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

    def test_a_form_of_the_same_word_passes(self):
        # The class that fired on correct ch15 clips: the card says التكرار and the
        # clip says تكرّر, one word in two shapes. The root comparison hears it.
        clip = spec(
            scene("s1", "section", "ثم نتساءل: ماذا لو تكرّر العنصر في المتتالية؟"),
            scene("s2", "closing", "وهذا يقودنا إلى ما بعده.", "المتتاليات مع التكرار"),
        )
        self.assertEqual(qc.gate_closing_narration(clip), [])

    def test_the_head_of_the_phrase_is_enough(self):
        # The card carries the destination page's full title, the narration names the
        # subject and drops the modifiers: آثار حِمل النظام في الأداء against حِمل النظام.
        clip = spec(
            scene("s1", "closing", "ثم ننتقل إلى حِمل النظام في قواعد البيانات.", "آثار حِمل النظام في الأداء"),
        )
        self.assertEqual(qc.gate_closing_narration(clip), [])

    def test_the_subject_missing_is_absent_even_when_part_of_it_is_said(self):
        # براهين is spoken; توافقي, the subject, is not.
        clip = spec(
            scene("s1", "closing", "وهكذا تُعدّ الشيء الواحد بطريقتين مختلفتين.", "البراهين التوافقية"),
        )
        found = qc.gate_closing_narration(clip)
        self.assertEqual([f[3] for f in found], ["absent"])

    def test_a_shorter_card_passes(self):
        clip = spec(scene("s1", "closing", "أي صفحة نُخرج حين يضيق المكان؟", "أي صفحة"))
        self.assertEqual(qc.gate_closing_narration(clip), [])

    def test_verb_inflection_now_passes(self):
        # تخرج against نُخرج: the card asks the same question as the narration and the
        # exact stems do not meet. The root comparison does meet, which is the fix for
        # the class that fired three times on correct clips on 14 Dec.
        clip = spec(scene("s1", "closing", "أي صفحة نُخرج حين يضيق المكان؟", "أي صفحة تخرج؟"))
        self.assertEqual(qc.gate_closing_narration(clip), [])

    def test_a_clip_with_no_narration_is_quiet(self):
        self.assertEqual(qc.gate_closing_narration(spec(scene("s1", "closing", "", "عنوان"))), [])


if __name__ == "__main__":
    unittest.main()
