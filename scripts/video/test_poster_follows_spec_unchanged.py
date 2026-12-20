"""The rule: a poster that did not move is judged by the frame, not by the diff."""
import os
import sys
import unittest
from unittest import mock

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import check_poster_follows_spec as gate


class SameBytes(unittest.TestCase):
    """A spec whose poster inputs moved, with the poster file unchanged."""

    def run_gate(self, verdict):
        record = None if verdict is None else {"verdict": verdict,
                                               "problems": ["no frame of its own film matches it"]}
        with mock.patch.object(gate, "frame_verdict", return_value=(record, "why not")):
            with mock.patch.object(gate, "poster_files",
                                   return_value=({"/book/b/c/p/": "static/media/b/c--p-poster.jpg"},
                                                 {"/book/b/c/p/": {"src": "film.mp4"}})):
                def spec(at):
                    return {"scenes": [{"duration": 2}],
                            "poster": {"scene": 0, "at": at},
                            "provenance": {"page": "content/b/c--p.md"}}
                with mock.patch.object(gate, "read_at",
                                       side_effect=lambda rev, path: spec(1.6 if rev == "main" else 1.7)):
                    with mock.patch.object(gate, "changed_paths",
                                           return_value=(["video/specs/b/p.json"], None)):
                        with mock.patch.object(gate, "spec_count", return_value=1):
                            with mock.patch.object(gate, "margin_risks",
                                                   return_value=(0, 0, [])):
                                # This test judges the rule, not the repository it runs in:
                                # a pull_request checkout may hold neither a local main nor
                                # origin/main, and the base lookup must not decide the verdict.
                                with mock.patch.object(gate, "git",
                                                       return_value=mock.MagicMock(returncode=0)):
                                    return gate.main(["--base", "main"])

    def test_a_byte_identical_poster_that_is_the_right_frame_is_clean(self):
        self.assertEqual(self.run_gate("pass"), 0)

    def test_a_byte_identical_poster_that_is_the_wrong_frame_is_a_problem(self):
        self.assertEqual(self.run_gate("fail"), 1)

    def test_a_frame_that_could_not_be_judged_is_neither(self):
        # Nothing said the poster is wrong, and nothing said it is right. Failing here
        # would block a tree on a missing film; passing silently is what this gate keeps
        # being fixed for. It is reported as unjudged and does not fail.
        self.assertEqual(self.run_gate(None), 0)


if __name__ == "__main__":
    unittest.main()
