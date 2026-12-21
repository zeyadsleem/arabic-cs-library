"""The retake must take the frame before the reveal, and the gate decides what a reveal is.

The numbers below are a real film's, measured on
/book/mathematics-for-cs/ch14-sums-asymptotics/sec-approximating-sums/ at main
e98a88f77b2: diff-count against the two rendered states, A = pre-reveal and
B = revealed. The pre-reveal card runs 0.50 to 1.25 s, the reveal is between
1.50 and 1.75, and every frame of the film sits about 230 pixels from the
rendered card it matches - which is the number that broke the old retake, because
it waited for a frame within REVEAL_MIN (25) of a rendered card.
"""
import os
import sys
import unittest
from unittest import mock

from scripts.video import check_posters as cp

A, B, POSTER = "A-rendered-pre-reveal", "B-rendered-revealed", "poster.jpg"

# t -> (pixels from A, pixels from B), measured on the film.
FRAMES = {
    "f0.25": (1076, 1507),
    "f0.50": (232, 663),
    "f1.25": (232, 659),
    "f1.50": (612, 518),
    "f1.75": (677, 234),
    "f3.50": (681, 238),
}
TIMES = {"f0.25": 0.25, "f0.50": 0.50, "f1.25": 1.25, "f1.50": 1.50,
         "f1.75": 1.75, "f3.50": 3.50}


WRITTEN = {}          # the jpg the retake wrote -> the frame it was made from


def written(name):
    return WRITTEN.get(os.path.basename(name), name)


def diff(a, b):
    a, b = written(a), written(b)
    if {a, b} == {A, B}:
        return 500
    if a in FRAMES and b == A:
        return FRAMES[a][0]
    if a in FRAMES and b == B:
        return FRAMES[a][1]
    if a == POSTER and b == A:
        return 232                     # what the frame written back reads as
    if a == POSTER and b == B:
        return 663
    if a in FRAMES and b in FRAMES:
        return abs(FRAMES[a][0] - FRAMES[b][0]) + abs(FRAMES[a][1] - FRAMES[b][1])
    return None


def sampled(names):
    return [(TIMES[n], n) for n in names]


class GateRule(unittest.TestCase):
    """The gate's rule is the one thing a retake fix must not move."""

    def test_the_rule_the_retake_has_to_meet_is_pinned(self):
        self.assertEqual(cp.verdict(500, 232, 663), "PRE-REVEAL")
        self.assertEqual(cp.verdict(500, 647, 232), "post-reveal")
        self.assertEqual(cp.verdict(10, 232, 663), "no reveal on this card")


class FindsTheReveal(unittest.TestCase):
    def test_the_reveal_is_found_at_a_real_films_noise_floor(self):
        # No frame comes within REVEAL_MIN of a rendered card, and the reveal is
        # still found: this is the case the old absolute search could never meet.
        with mock.patch.object(cp, "diff_count", side_effect=diff):
            hit = cp.reveal_frame(sampled(FRAMES), A, B)
        self.assertIsNotNone(hit)
        self.assertEqual(hit[0], 1.75)

    def test_no_state_change_is_no_reveal_rather_than_a_frame(self):
        flat = {"f0.25": (232, 663), "f0.50": (232, 663), "f1.25": (232, 663)}
        with mock.patch.object(cp, "diff_count", side_effect=diff):
            hit = cp.reveal_frame([(TIMES[n], n) for n in flat], A, B)
        self.assertIsNone(hit)


def record_write(argv, **kwargs):
    """ffmpeg is not run here: remember which frame the retake wrote as the poster."""
    WRITTEN[os.path.basename(argv[-1])] = argv[argv.index("-i") + 1]
    return None


class Retake(unittest.TestCase):
    def run_retake(self, names):
        spec = {"id": "t", "scenes": [{"duration": 34.153}], "poster": {"scene": 0}}
        WRITTEN.clear()
        with mock.patch.object(cp, "fetch_clip", return_value=None), \
             mock.patch.object(cp, "states", return_value=(A, B)), \
             mock.patch.object(cp, "frames", return_value=sampled(names)), \
             mock.patch.object(cp, "diff_count", side_effect=diff), \
             mock.patch.object(cp.subprocess, "run", side_effect=record_write), \
             mock.patch.object(cp.shutil, "copyfile", return_value=None):
            return cp.retake({"src": "https://example.invalid/f.mp4"}, spec, POSTER,
                             "/tmp/work", [])

    def test_the_poster_is_the_frame_before_the_reveal(self):
        # The defect this pins: the fallback used to walk back from the frame
        # furthest from the opening, and the absolute verify then rejected the
        # frame it had picked. Both are gone; the poster is 0.50s, pre-reveal.
        status, info = self.run_retake(list(FRAMES))
        self.assertTrue(status.startswith("re-taken"), status)
        self.assertEqual(info["at"], 0.50)
        self.assertEqual(info["wanted_at"], 1.15)

    def test_a_film_with_no_reveal_is_reported_not_retaken(self):
        status, info = self.run_retake(["f0.25", "f0.25", "f0.25"])
        self.assertEqual(status, "no reveal in the poster scene")


if __name__ == "__main__":
    unittest.main()


# The runner may have no ffmpeg; say so with a count rather than failing or vanishing.
from deps_guard import guard as _guard
_guard(__name__, ["ffmpeg"], globals())
