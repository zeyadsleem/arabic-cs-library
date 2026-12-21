"""The scene-count refusal, on a film whose count is known by construction.

Run from the repo root: python3 -m unittest scripts.video.test_scene_spans

Two cases, and the second one is the one that matters as much as the first:

  a film with three scenes against a spec that declares four is refused, and the
  message says the counts disagree rather than mapping the text onto what was found

  a film with three scenes against a spec that declares three but gives them the
  wrong durations is NOT refused. The detector measures the film and cannot tell
  that the spec disagrees, and that is written down here so it is a known blind
  spot rather than an assumption that the check covers it.
"""

import json
import os
import subprocess
import tempfile
import unittest

from scripts.video import scene_spans


def three_scene_film(path):
    """A real film: three flat cards of 3s, 4s and 5s, encoded as one clip."""
    subprocess.run(["ffmpeg", "-v", "error", "-y",
                    "-f", "lavfi", "-i", "color=c=0xE8E4DA:s=1920x1080:d=3",
                    "-f", "lavfi", "-i", "color=c=0xC8D8E0:s=1920x1080:d=4",
                    "-f", "lavfi", "-i", "color=c=0xE0C8C8:s=1920x1080:d=5",
                    "-filter_complex", "[0:v][1:v][2:v]concat=n=3:v=1:a=0[v]",
                    "-map", "[v]", "-r", "10", path], check=True)
    return path


def spec_with(durations):
    return {"scenes": [{"duration": d} for d in durations]}


class TheSceneCountRefusal(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.dir = tempfile.mkdtemp()
        cls.film = three_scene_film(os.path.join(cls.dir, "three.mp4"))
        cls.spans = scene_spans.spans(cls.film)

    def test_it_measures_three_scenes(self):
        self.assertEqual(len(self.spans), 3, self.spans)

    def test_the_boundaries_are_within_a_quarter_second(self):
        starts = [s for s, _ in self.spans]
        for measured, truth in zip(starts[1:], (3.0, 7.0)):
            self.assertLess(abs(measured - truth), 0.25,
                            "measured %s against %s" % (measured, truth))

    def test_a_spec_with_four_scenes_is_refused(self):
        problems = scene_spans.count_problems(self.spans, spec_with([3, 4, 5, 2]))
        self.assertEqual(len(problems), 1)
        self.assertIn("3 scene(s)", problems[0])
        self.assertIn("declares 4", problems[0])

    def test_a_spec_with_two_scenes_is_refused(self):
        self.assertTrue(scene_spans.count_problems(self.spans, spec_with([3, 9])))

    def test_matching_counts_are_not_refused(self):
        self.assertEqual(scene_spans.count_problems(self.spans, spec_with([3, 4, 5])), [])

    def test_wrong_durations_are_not_caught_here(self):
        """The blind spot, asserted rather than hoped: counts agree, spans wrong."""
        self.assertEqual(scene_spans.count_problems(self.spans, spec_with([5, 5, 2])), [])


if __name__ == "__main__":
    unittest.main()


# The runner may have no ffmpeg; say so with a count rather than failing or vanishing.
from deps_guard import guard as _guard
_guard(__name__, ["ffmpeg"], globals())
