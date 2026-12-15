"""The headline band measurer, on frames built by hand.

The eight calibration numbers against the pass's own tsv live in the module's
docstring; they need Chrome to reproduce and so are not a unit test. What is
tested here is the measuring itself: where the band starts and ends, that a
short line and a tall line are told apart, and that an empty frame reports none.
"""

import unittest

from scripts.video import headline_band as hb


def frame(rows):
    """A gray frame with ink on the given (top, bottom) rows."""
    g = bytearray([255]) * (hb.WIDTH * hb.HEIGHT)
    for top, bottom in rows:
        for y in range(top, bottom + 1):
            for x in range(hb.WIDTH // 2, hb.WIDTH - 100):
                g[y * hb.WIDTH + x] = 20
    return bytes(g)


class HeadlineBand(unittest.TestCase):

    def test_a_band_is_its_ink_rows(self):
        self.assertEqual(hb.headline_band(frame([(400, 493)]))[2], 94)

    def test_the_tallest_run_wins(self):
        # a thin rule above the headline must not be read as the headline
        b = hb.headline_band(frame([(300, 301), (400, 500)]))
        self.assertEqual((b[0], b[1], b[2]), (400, 500, 101))

    def test_an_empty_frame_has_no_band(self):
        self.assertIsNone(hb.headline_band(frame([])))

    def test_the_left_third_is_ignored(self):
        g = bytearray(frame([]))
        for y in range(200, 300):
            for x in range(10, hb.WIDTH // 4):
                g[y * hb.WIDTH + x] = 20
        self.assertIsNone(hb.headline_band(bytes(g)))


if __name__ == "__main__":
    unittest.main()
