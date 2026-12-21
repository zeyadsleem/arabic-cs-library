"""A gate run reads, and nothing else.

Run from the repo root: python3 -m unittest scripts.video.test_gates_are_read_only

Two builders found this independently within an hour: re-running a film's gates
re-levelled its audio by 0.60 dB and re-encoded it, so six gates that had passed had
passed on bytes that no longer existed. The cause was reachability - the mux block
(and with it the audio raise, the poster write-back and the caption files) ran for
every stage except `cards`, so `--stage gates` re-entered it and quietly became a mux.

These tests pin the two decisions that stop it, as functions rather than as a run,
because the gate loop lives inside main() and a test that invokes main() builds a film:
a gates run with no artifact refuses and names the command that builds one, and a file
that changes under the gates voids the run and says which file it was.
"""

import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import build  # noqa: E402


class AGatesRunDoesNotBuild(unittest.TestCase):
    def test_no_artifact_is_a_refusal_that_names_the_mux_stage(self):
        why = build.gates_stage_refusal("/out/lesson.mp4", "/out/work/mux-cards.sha256", "a", "a")
        self.assertIn("no film at /out/lesson.mp4", why)
        self.assertIn("--stage mux --resume", why)

    def test_an_artifact_built_from_other_cards_is_a_refusal(self):
        # A real file, made here rather than named: the first version of this test
        # pointed at /tmp/hono-basic.mp4, so it passed on the machine that had built
        # that film and failed on every other, including CI. A test whose subject is
        # "the artifact exists but was built from other cards" has to make one.
        import tempfile
        with tempfile.NamedTemporaryFile(suffix=".mp4") as fh:
            why = build.gates_stage_refusal(fh.name, "/out/work/mux-cards.sha256",
                                            "cards-before", "cards-now")
        self.assertIn("different cards", why)
        self.assertIn("--stage mux --resume", why)

    def test_a_matching_artifact_is_not_refused(self):
        import tempfile
        with tempfile.NamedTemporaryFile(suffix=".mp4") as fh:
            self.assertIsNone(build.gates_stage_refusal(fh.name, "/out/work/mux-cards.sha256",
                                                        "same", "same"))


class AFileThatMovesUnderTheGatesVoidsTheRun(unittest.TestCase):
    def test_the_artifact_changing_is_reported_with_its_name(self):
        why = build.artifact_moved("a" * 64, "b" * 64, "/out/lesson.mp4")
        self.assertIn("/out/lesson.mp4", why)
        self.assertIn("not a verdict", why)

    def test_the_spec_changing_is_reported_too(self):
        why = build.artifact_moved("a" * 64, "b" * 64, "video/specs/x.json")
        self.assertIn("video/specs/x.json", why)

    def test_an_unchanged_file_is_not_a_finding(self):
        self.assertIsNone(build.artifact_moved("a" * 64, "a" * 64, "/out/lesson.mp4"))
