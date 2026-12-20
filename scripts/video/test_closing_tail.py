"""The closing card's tail, and the one place the number lives.

A closing card carries the credit, the licence line and the rights line, so it
holds longer than a narrated card: three seconds of silence after the narration
rather than the one-and-a-bit a narrated card gets. build.py owns that number.
qc.py used to carry a copy of the same two constants for its own message, which
is the shape that let the card zone and its gate drift apart.
"""
import unittest

from scripts.video import build, qc


class ClosingTail(unittest.TestCase):
    def test_a_closing_scene_gets_the_longer_tail(self):
        self.assertEqual(build.tail_for({"template": "closing"}), 3.00)

    def test_a_narrated_scene_keeps_the_short_tail(self):
        self.assertEqual(build.tail_for({"template": "section"}), build.TAIL)
        self.assertEqual(build.tail_for({}), build.TAIL)

    def test_the_gate_asks_the_builder_instead_of_carrying_a_copy(self):
        lead, tail = qc.builder_pads({"template": "closing"})
        self.assertEqual(lead, build.LEAD)
        self.assertEqual(tail, build.CLOSING_TAIL)
        self.assertFalse(hasattr(qc, "TAIL"), "qc must not keep its own copy of the tail")
        self.assertFalse(hasattr(qc, "LEAD"), "qc must not keep its own copy of the lead")


if __name__ == "__main__":
    unittest.main()
