# -*- coding: utf-8 -*-
"""The film's report says whether the spec it measured is the spec the branch has.

Run from the repo root: python3 -m unittest scripts.video.test_spec_commit_note
"""

import os
import subprocess
import tempfile
import unittest

from scripts.video import build


def git(repo, *args):
    return subprocess.run(["git", "-C", repo, *args], capture_output=True, text=True)


class SpecCommitNote(unittest.TestCase):
    def setUp(self):
        self.repo = tempfile.mkdtemp(prefix="specnote-")
        git(self.repo, "init", "-q")
        git(self.repo, "config", "user.email", "t@example.com")
        git(self.repo, "config", "user.name", "t")
        self.spec = os.path.join(self.repo, "video", "specs", "book", "s.json")
        os.makedirs(os.path.dirname(self.spec))
        self.write('{"scenes": [{"duration": 21.0}]}')
        git(self.repo, "add", "-A")
        git(self.repo, "commit", "-qm", "spec")

    def write(self, text):
        with open(self.spec, "w", encoding="utf-8") as fh:
            fh.write(text)

    def test_a_committed_spec_is_silent(self):
        self.assertIsNone(build.spec_commit_note(self.spec, repo=self.repo))

    def test_a_write_back_left_in_the_working_tree_is_reported(self):
        self.write('{"scenes": [{"duration": 33.4}]}')
        note = build.spec_commit_note(self.spec, repo=self.repo)
        self.assertIsNotNone(note)
        self.assertIn("differs from the commit", note)
        self.assertIn("s.json", note)

    def test_a_tree_where_git_cannot_answer_is_not_a_silent_pass(self):
        # not a git repo: the check could not run, and that must not read as a match
        plain = tempfile.mkdtemp(prefix="norepo-")
        spec = os.path.join(plain, "s.json")
        with open(spec, "w", encoding="utf-8") as fh:
            fh.write("{}")
        note = build.spec_commit_note(spec, repo=plain)
        self.assertIsNotNone(note)
        self.assertIn("could not ask git", note)
        self.assertIn("unverified", note)

    def test_an_untracked_spec_is_reported(self):
        other = os.path.join(self.repo, "video", "specs", "book", "new.json")
        self.write('{"scenes": []}')
        with open(other, "w", encoding="utf-8") as fh:
            fh.write('{"scenes": []}')
        note = build.spec_commit_note(other, repo=self.repo)
        self.assertIsNotNone(note)
        self.assertIn("not tracked", note)


if __name__ == "__main__":
    unittest.main()
