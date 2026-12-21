"""A poster gate that cannot read its diff must refuse, not report a clean branch.

CI on 18 Dec ran both poster gates on a shallow checkout, where there is no merge base
and `git diff base...HEAD` exits 128 with empty stdout. Both gates read that empty
stdout as "no poster changed on this branch" and went green: a green line that had
looked at nothing. The same shape as the byline gate's unreadable base, and the same
answer - say so and refuse.

Three cases, each in a throwaway repository so the real tree and its history are
untouched:

  * a normal repository whose last commit changes a poster: the diff is read, the
    poster is returned, and no error is reported;
  * a shallow clone, with the base commit fetched but its history not: the two-dot
    comparison still sees the changed poster, because both trees are there even though
    the merge base is not;
  * a comparison that genuinely cannot be read: an error, never an empty change set,
    and the gate refuses with the line that says nothing was judged;
  * the frame gate with no ffmpeg on the machine: a not-run line and exit 0, rather
    than the FileNotFoundError CI got on 18 Dec.

Run from the repo root: python3 -m unittest scripts.video.test_poster_gate_base
"""

import contextlib
import io
import os
import shutil
import subprocess
import tempfile
import unittest
from unittest import mock

from scripts.video import check_poster_follows_spec as gate

POSTER = "static/media/sicp/c3--3-5-poster.jpg"


def run(cwd, *args):
    res = subprocess.run(["git", "-C", cwd] + list(args), capture_output=True, text=True)
    if res.returncode != 0:
        raise SystemExit(f"git {' '.join(args)} failed in {cwd}: {res.stderr.strip()}")
    return res.stdout.strip()


class PosterGateBase(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.mkdtemp()
        self.repo = os.path.join(self.dir, "repo")
        os.makedirs(os.path.join(self.repo, "static/media/sicp"))
        os.makedirs(os.path.join(self.repo, "video/specs/sicp"))
        run(self.repo, "init", "-q")
        run(self.repo, "config", "user.email", "fixture@local")
        run(self.repo, "config", "user.name", "fixture")
        self.write_poster("one")
        with open(os.path.join(self.repo, "video/specs/sicp/s.json"), "w", encoding="utf-8") as fh:
            fh.write('{"id": "sicp/s", "scenes": []}\n')
        run(self.repo, "add", "-A")
        run(self.repo, "commit", "-qm", "first")
        self.first = run(self.repo, "rev-parse", "HEAD")
        self.write_poster("two")
        run(self.repo, "add", "-A")
        run(self.repo, "commit", "-qm", "second")

    def tearDown(self):
        shutil.rmtree(self.dir, ignore_errors=True)

    def write_poster(self, body):
        path = os.path.join(self.repo, POSTER)
        with open(path, "w", encoding="utf-8") as fh:
            fh.write(body)

    def test_a_readable_diff_returns_the_poster_and_no_error(self):
        with mock.patch.object(gate, "REPO", self.repo):
            paths, error = gate.changed_paths("HEAD~1")
        self.assertIn(POSTER, paths)
        self.assertIsNone(error)

    def shallow(self, name):
        clone = os.path.join(self.dir, name)
        subprocess.run(["git", "clone", "-q", "--depth", "1", "file://" + self.repo, clone],
                       check=True, capture_output=True, text=True)
        # The base commit is fetched but its history is not, which is the CI condition:
        # the tree is there, the merge base is not.
        subprocess.run(["git", "-C", clone, "fetch", "-q", "--depth", "1", "origin", self.first],
                       check=True, capture_output=True, text=True)
        return clone

    def test_a_shallow_clone_still_judges_the_changed_poster(self):
        clone = self.shallow("shallow-judges")
        with mock.patch.object(gate, "REPO", clone):
            paths, error = gate.changed_paths(self.first)
        self.assertIn(POSTER, paths, "the two-dot comparison must see the change in a shallow clone")
        self.assertIsNone(error)

    def test_an_unreadable_comparison_is_an_error_not_an_empty_change_set(self):
        clone = self.shallow("shallow-unreadable")
        with mock.patch.object(gate, "REPO", clone):
            paths, error = gate.changed_paths("0" * 40)
        self.assertEqual(paths, [])
        self.assertTrue(error, "a diff that cannot be read must come back as an error")

    def test_the_gate_refuses_when_neither_comparison_can_be_read(self):
        clone = self.shallow("shallow-refuses")
        err = io.StringIO()
        with mock.patch.object(gate, "REPO", clone), \
             mock.patch.object(gate, "default_base", return_value="0" * 40), \
             mock.patch.object(gate.sys, "argv", ["check_poster_follows_spec.py"]), \
             contextlib.redirect_stderr(err):
            code = gate.main()
        self.assertEqual(code, 2)
        self.assertIn("nothing judged, and this is not a pass", err.getvalue())

    def test_the_frame_gate_says_not_run_without_ffmpeg(self):
        from scripts.video import check_poster_from_film as frame
        err = io.StringIO()
        with mock.patch.object(frame.shutil, "which", return_value=None), \
             mock.patch.object(frame.sys, "argv", ["check_poster_from_film.py", "--changed"]), \
             contextlib.redirect_stderr(err):
            code = frame.main()
        self.assertEqual(code, 0)
        self.assertIn("not run - ffmpeg is not installed here", err.getvalue())


if __name__ == "__main__":
    unittest.main()


# The runner may have no ffmpeg; say so with a count rather than failing or vanishing.
from deps_guard import guard as _guard
_guard(__name__, ["ffmpeg"], globals())
