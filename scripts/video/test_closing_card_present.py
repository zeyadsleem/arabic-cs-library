"""A film cannot ship without the card it ends on.

Run from the repo root: python3 -m unittest scripts.video.test_closing_card_present

Six published films end on a content card with no closing card at all. Every other
gate passed them, because each one asks a question about the frames that exist: the
render is right, the audio is right, the poster is right, and the caption track
covers the picture it has. None of them asks whether the last card is the card the
film was supposed to end on.

Two checks, and the third test records what they do NOT catch, because the pair is
easy to mistake for full coverage:

  ending_problem(spec)      refuses a spec whose last scene is not a closing card, so
                            a cardless film is never built from one.
  completeness_problem(...) refuses a film that does not contain all of the scenes
                            its spec declares - a dropped scene in the mux.

What they do not catch, measured on the real cases: five sicp films whose specs have
since grown a closing card they were not built with. Their films are LONGER than the
specs say, so no comparison of the film against its spec can see the missing card.
Those need the film's own last frame read, which is the audit, not the gate.
"""

import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import build  # noqa: E402


class ACardlessFilmIsRefused(unittest.TestCase):
    def test_a_spec_that_ends_on_a_content_card_is_refused(self):
        # database-foundations/model-data's real shape: the last scene is a takeaway.
        why = build.ending_problem({"scenes": [{"template": "section"}, {"template": "takeaway"}]})
        self.assertIn("takeaway", why)
        self.assertIn("closing card", why)

    def test_a_spec_that_ends_on_its_closing_card_passes(self):
        self.assertIsNone(build.ending_problem({"scenes": [{"template": "section"},
                                                           {"template": "closing"}]}))

    def test_a_spec_with_no_scenes_is_refused(self):
        self.assertIn("no scenes", build.ending_problem({"scenes": []}))

    def test_a_film_short_of_its_own_scenes_is_refused(self):
        why = build.completeness_problem(100.0, 107.0)
        self.assertIn("107.00s", why)
        self.assertIsNone(build.completeness_problem(107.0, 107.0))

    def test_an_unmeasurable_film_is_not_a_pass(self):
        self.assertIn("could not be measured", build.completeness_problem(None, 107.0))

    def test_the_sicp_films_are_not_caught_by_duration(self):
        """The blind spot, pinned so nobody reads the duration check as coverage.

        c2/2-2's served film runs 222.07s against a spec that declares 214.73s: the
        spec grew a closing card after the film was built, so the film is longer than
        its spec and the closing card is still absent. A duration comparison cannot
        see that, and this test says so out loud.
        """
        self.assertIsNone(build.completeness_problem(222.07, 214.73))


class AnUnfinishedEncodeIsRefused(unittest.TestCase):
    """The other artifact that passes every gate while being wrong."""

    def test_a_part_file_at_the_final_path_is_refused(self):
        why = build.unfinished_artifact_problem("/out/lesson.mp4.part.mp4")
        self.assertIn("unfinished encode", why)
        self.assertIn("rm /out/lesson.mp4.part.mp4", why)

    def test_a_finished_film_is_not_refused(self):
        self.assertIsNone(build.unfinished_artifact_problem("/out/lesson.mp4"))
        self.assertIsNone(build.unfinished_artifact_problem(""))
