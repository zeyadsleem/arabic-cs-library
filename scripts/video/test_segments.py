"""The segment cache key: what makes a cached segment still the right one.

Run from the repo root: python3 -m unittest scripts.video.test_segments
"""

import os
import tempfile
import unittest

from scripts.video import assemble


class SegmentKey(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.mkdtemp()
        self.png = os.path.join(self.dir, "s-A.png")
        with open(self.png, "wb") as fh:
            fh.write(b"x" * 30000)
        self.scene = {"id": "s", "a_png": self.png, "b_png": None,
                      "duration": 14.8, "reveal_at": 0}

    def key(self, **over):
        scene = dict(self.scene, **over)
        return assemble.segment_key(scene, frames=444, crf=18)

    def test_same_inputs_same_key(self):
        self.assertEqual(self.key(), self.key())

    def test_a_revoiced_clip_changes_the_key(self):
        # The kinney/aws case: same card, same id, a clip 2.5s longer.
        self.assertNotEqual(self.key(), self.key(duration=17.32))

    def test_a_different_reveal_changes_the_key(self):
        self.assertNotEqual(self.key(), self.key(reveal_at=4.2))

    def test_a_redrawn_card_changes_the_key(self):
        before = self.key()
        with open(self.png, "ab") as fh:
            fh.write(b"y" * 100)
        self.assertNotEqual(before, self.key())

    def test_a_different_crf_changes_the_key(self):
        self.assertNotEqual(self.key(),
                            assemble.segment_key(self.scene, frames=444, crf=23))

    def test_a_different_frame_count_changes_the_key(self):
        self.assertNotEqual(self.key(),
                            assemble.segment_key(self.scene, frames=445, crf=18))


if __name__ == "__main__":
    unittest.main()
