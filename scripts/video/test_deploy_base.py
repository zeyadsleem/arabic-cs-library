# -*- coding: utf-8 -*-
"""The gates' base is the gh-pages head commit, and the record is only a fallback.

deploy/last-deployed.json is written by hand, and on 19 Dec it had not been written
since 17 Dec while six deploys went out: check:specs was diffing two days of commits
and the poster gate was judging 84 posters. These tests pin the order that replaced
it, and pin the loud fallback, because a silent fallback is the same bug again.
"""

from __future__ import annotations

import json
import os
import subprocess
import tempfile
import unittest

from scripts.video import deploy_base


class DeployBase(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.TemporaryDirectory()
        self.root = self.dir.name
        self.git("init", "--quiet")
        self.git("config", "user.email", "f@x")
        self.git("config", "user.name", "fixture")
        self.shipped = self.commit("a page")
        self.git("branch", "-M", "main")
        self.head = self.commit("a later change")
        os.makedirs(os.path.join(self.root, "deploy"), exist_ok=True)
        with open(os.path.join(self.root, "deploy", "last-deployed.json"), "w", encoding="utf-8") as handle:
            json.dump({"source_tip": self.head}, handle)

    def tearDown(self):
        self.dir.cleanup()

    def git(self, *args):
        return subprocess.run(["git", "-C", self.root] + list(args), check=True,
                              capture_output=True, text=True).stdout

    def commit(self, message):
        path = os.path.join(self.root, "page.txt")
        with open(path, "a", encoding="utf-8") as handle:
            handle.write(message + "\n")
        self.git("add", "-A")
        self.git("commit", "-m", message, "--quiet")
        return self.git("rev-parse", "HEAD").strip()

    def deploy(self, tip):
        """A gh-pages commit whose message is what the deploy writes."""
        tree = self.git("rev-parse", "HEAD^{tree}").strip()
        out = subprocess.run(["git", "-C", self.root, "commit-tree", tree, "-p", "HEAD", "-m", f"deploy: {tip}"],
                             check=True, capture_output=True, text=True).stdout.strip()
        self.git("update-ref", "refs/remotes/origin/gh-pages", out)
        return out

    def test_the_gh_pages_head_wins_over_the_record(self):
        self.deploy(self.shipped)
        tip, why = deploy_base.resolve(self.root)
        self.assertEqual(tip, self.shipped,
                         "the base must be what gh-pages last deployed, not what the record says")
        self.assertIn("origin/gh-pages head", why)
        self.assertNotIn("FALLBACK", why)

    def test_the_record_is_read_only_when_gh_pages_is_unreadable(self):
        tip, why = deploy_base.resolve(self.root)
        self.assertEqual(tip, self.head, "with no gh-pages ref the record is still a witness")
        self.assertIn("FALLBACK", why,
                      "the fallback must say so in the gate's own output, not happen silently")

    def test_a_gh_pages_head_that_names_a_missing_commit_falls_back(self):
        self.deploy("0" * 40)
        tip, why = deploy_base.resolve(self.root)
        self.assertEqual(tip, self.head)
        self.assertIn("not in this clone", why)

    def test_nothing_readable_is_reported_as_nothing(self):
        os.remove(os.path.join(self.root, "deploy", "last-deployed.json"))
        tip, why = deploy_base.resolve(self.root)
        self.assertIsNone(tip)
        self.assertTrue(why, "a refusal must carry the reason it could not answer")


if __name__ == "__main__":
    unittest.main()
