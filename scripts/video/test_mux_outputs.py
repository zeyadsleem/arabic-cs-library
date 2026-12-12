"""What a finished mux has to have produced, and what a half-finished one leaves.

Run from the repo root: python3 -m unittest scripts.video.test_mux_outputs
"""

import os
import tempfile
import unittest

from scripts.video import build


class MuxOutputs(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.mkdtemp()
        self.video = os.path.join(self.dir, "lesson.mp4")
        self.poster = os.path.join(self.dir, "poster.jpg")
        with open(self.video, "wb") as fh:
            fh.write(b"x" * 20000)

    def test_a_video_with_its_poster_passes(self):
        with open(self.poster, "wb") as fh:
            fh.write(b"x" * 1200)
        build.assert_mux_outputs(self.video, self.poster)   # must not raise

    def test_a_video_with_no_poster_fails(self):
        with self.assertRaises(SystemExit) as caught:
            build.assert_mux_outputs(self.video, self.poster)
        message = str(caught.exception)
        self.assertIn("no poster", message)
        self.assertIn(f"rm {self.video}", message)
        self.assertIn("--stage mux --resume", message)

    def test_a_leftover_raise_is_named_so_both_files_get_deleted(self):
        leftover = self.video + ".raise.mp4"
        with open(leftover, "wb") as fh:
            fh.write(b"x" * 20000)
        with self.assertRaises(SystemExit) as caught:
            build.assert_mux_outputs(self.video, self.poster)
        message = str(caught.exception)
        self.assertIn("partial raise", message)
        self.assertIn(f"rm {self.video} {leftover}", message)


if __name__ == "__main__":
    unittest.main()
