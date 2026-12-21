"""The voice gate, on signals whose narrator is known by construction.

Run from the repo root: python3 -m unittest scripts.video.test_voice

The gate's whole job is to tell two narrators apart from the film alone, and a
test that only ever feeds it one of them proves nothing. So these synthesise
both: a narrow-pitch voice with a small vibrato, which is what a small VITS
model sounds like, and a wide-pitch voice with a large slow one, which is what
the library's narrator sounds like. Each is judged against both declarations, so
the pass and the failure are both exercised.
"""

import math
import os
import random
import struct
import tempfile
import json
import unittest
import wave

from scripts.video import voice


def write_tone(path, f0, depth, seconds=3.0, rate=voice.RATE, vibrato=5.0):
    """A voiced tone: a harmonic-rich sawtooth with a vibrato on its pitch."""
    random.seed(11)
    frames = bytearray()
    phase = 0.0
    for i in range(int(seconds * rate)):
        t = i / rate
        pitch = f0 + depth * math.sin(2 * math.pi * vibrato * t)
        phase += 2 * math.pi * pitch / rate
        sample = 0.0
        for h in range(1, 9):
            sample += math.sin(h * phase) / h
        sample = sample / 3.0 * 20000 + random.gauss(0, 120)
        frames += struct.pack("<h", max(-32768, min(32767, int(sample))))
    with wave.open(path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(rate)
        w.writeframes(bytes(frames))


class TwoNarrators(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.mkdtemp()
        self.narrow = os.path.join(self.dir, "narrow.wav")
        self.wide = os.path.join(self.dir, "wide.wav")
        self.short = os.path.join(self.dir, "short.wav")
        write_tone(self.narrow, f0=112, depth=14)     # piper's shape
        write_tone(self.wide, f0=145, depth=48)       # the library narrator's shape
        write_tone(self.short, f0=145, depth=48, seconds=0.3)

    def signature(self, path):
        sig, err = voice.signature(path, start=0.0, seconds=3.0)
        self.assertEqual(err, "", err)
        self.assertIsNotNone(sig)
        return sig

    def test_the_narrow_voice_is_the_declared_piper_voice(self):
        sig = self.signature(self.narrow)
        self.assertEqual(voice.judge(sig, "ar_JO-kareem-medium"), [])

    def test_the_narrow_voice_is_refused_when_the_spec_declares_achird(self):
        sig = self.signature(self.narrow)
        problems = voice.judge(sig, "Achird")
        self.assertEqual(len(problems), 1, problems)
        self.assertIn("ar_JO-kareem-medium", problems[0])
        self.assertIn("re-narrate", problems[0])

    def test_the_wide_voice_passes_as_achird(self):
        sig = self.signature(self.wide)
        self.assertEqual(voice.judge(sig, "Achird"), [])

    def test_the_wide_voice_is_refused_when_the_spec_declares_piper(self):
        sig = self.signature(self.wide)
        self.assertTrue(voice.judge(sig, "ar_JO-kareem-medium"))

    def test_the_two_voices_are_separated_by_the_measurement(self):
        narrow, wide = self.signature(self.narrow), self.signature(self.wide)
        self.assertLess(narrow["f0"], wide["f0"])
        self.assertLess(narrow["spread"], wide["spread"])

    def test_a_film_too_short_to_measure_is_not_a_pass(self):
        sig, err = voice.signature(self.short, start=0.0, seconds=3.0)
        self.assertIsNone(sig)
        self.assertTrue(err)
        problems = voice.gate(self.short, {"voice": {"name": "Achird"}})
        self.assertTrue(problems, "a film that could not be measured passed the gate")
        self.assertIn("could not measure", problems[0])

    def test_a_spec_with_no_voice_block_is_not_judged(self):
        self.assertEqual(voice.gate(self.narrow, {"voice": None}), [])

    def test_an_unknown_declared_voice_asks_for_a_reference(self):
        sig = self.signature(self.wide)
        problems = voice.judge(sig, "SomeVoiceNobodyMeasured")
        self.assertEqual(len(problems), 1)
        self.assertIn("voice-reference.json", problems[0])


class TheClosedExemptionList(unittest.TestCase):
    """The list records what predates the gate. It is not a licence for a book."""

    def setUp(self):
        self.dir = tempfile.mkdtemp()
        self.narrow = os.path.join(self.dir, "narrow.wav")
        write_tone(self.narrow, f0=112, depth=14)
        self.exempt = os.path.join(self.dir, "exempt.json")
        with open(self.exempt, "w", encoding="utf-8") as fh:
            json.dump({"date": "2026-12-21", "count": 1,
                       "books": {"kinney": {"count": 1,
                                            "pages": ["/book/kinney/react-performance/index/"]}}}, fh)
        self._saved = voice.EXEMPT_PATH
        voice.EXEMPT_PATH = self.exempt

    def tearDown(self):
        voice.EXEMPT_PATH = self._saved

    def spec(self, page):
        return {"voice": {"name": "Achird"}, "provenance": {"page": page}}

    def test_a_listed_page_is_exempt_for_the_voice_question_only(self):
        """The list excuses the declared-voice judgement, and not the piper band.

        A listed page is a film that predates the gate; building it again is a
        choice made now, and a piper film is not re-published as piper. Measured on
        the served kinney/react-performance/index film, which is on the list.
        """
        problems = voice.gate(self.narrow, self.spec("/book/kinney/react-performance/index/"))
        self.assertTrue(problems, "an exempt page re-built in the piper voice passed")
        self.assertIn("piper voice's band", problems[0])

    def test_a_new_film_in_an_exempt_book_still_fails(self):
        problems = voice.gate(self.narrow, self.spec("/book/kinney/react-performance/brand-new-topic/"))
        self.assertTrue(problems, "a new piper film passed because its book was listed")
        self.assertIn("ar_JO-kareem-medium", problems[0])

    def test_the_note_states_the_count_and_the_date(self):
        note = voice.exemption_note()
        self.assertIn("1 films exempt", note)
        self.assertIn("2026-12-21", note)

    def test_an_empty_list_says_nothing(self):
        voice.EXEMPT_PATH = os.path.join(self.dir, "absent.json")
        self.assertEqual(voice.exemption_note(), "")


if __name__ == "__main__":
    unittest.main()


# The runner may have no ffmpeg; say so with a count rather than failing or vanishing.
from deps_guard import guard as _guard
_guard(__name__, ["ffmpeg"], globals())
