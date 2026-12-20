"""The closing card's tail, and the one place the number lives.

A closing card carries the credit, the licence line and the rights line, so it
holds longer than a narrated card: three seconds of silence after the narration
rather than the one-and-a-bit a narrated card gets. build.py owns that number.
qc.py used to carry a copy of the same two constants for its own message, which
is the shape that let the card zone and its gate drift apart.
"""
import unittest

from scripts.video import build, qc, theme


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

    def test_the_dead_air_cap_allows_the_builders_own_pad(self):
        # The pad and the clip's own tail merge into one span at the end of the
        # film, so the cap there has to be the dead-air limit plus the pad.
        self.assertEqual(qc.silence_cap(80.4, 80.4, build.CLOSING_TAIL),
                         qc.SILENCE_MAX + build.CLOSING_TAIL)

    def test_interior_dead_air_keeps_the_plain_cap(self):
        self.assertEqual(qc.silence_cap(40.0, 80.4, build.CLOSING_TAIL), qc.SILENCE_MAX)
        self.assertEqual(qc.silence_cap(80.4, 80.4, 0.0), qc.SILENCE_MAX)


class PaintedBand(unittest.TestCase):
    """The painted-card band is the theme's card zone, not a copy of it."""

    def test_the_band_is_the_gap_between_the_card_zone_and_the_frame(self):
        self.assertEqual(qc.PAINT_TIGHT, qc.STAGE[1] - theme.CARD_ZONE_BOTTOM)
        self.assertEqual(qc.STAGE, (theme.STAGE_W, theme.STAGE_H))

    def test_the_band_still_starts_above_the_floor(self):
        self.assertGreater(qc.PAINT_TIGHT, qc.PAINT_FLOOR)

    def test_the_probe_looks_at_least_as_far_up_as_the_band(self):
        self.assertGreaterEqual(qc.PAINT_TIGHT + qc.PAINT_FLOOR, qc.PAINT_TIGHT)


if __name__ == "__main__":
    unittest.main()
