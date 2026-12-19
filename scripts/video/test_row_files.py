# -*- coding: utf-8 -*-
"""The two checks that keep a written number and a written hash honest."""

import json
import os
import shutil
import subprocess
import sys
import tempfile
import unittest

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)

import check_row_files  # noqa: E402
import rights_holds_counts  # noqa: E402


class RightsHoldsTotal(unittest.TestCase):
    """The map-row total in rights-holds.md is read from the map, not typed."""

    def setUp(self):
        self.tmp = tempfile.mkdtemp()
        self.map = os.path.join(self.tmp, "video-map.json")
        self.doc = os.path.join(self.tmp, "rights-holds.md")
        with open(self.map, "w", encoding="utf-8") as fh:
            json.dump({"videos": {f"/book/x/{i}/": {"sha256": "0" * 64} for i in range(3)}}, fh)
        with open(self.doc, "w", encoding="utf-8") as fh:
            fh.write("**Held rather than published: 0 of the 99 map rows.**\n")

    def tearDown(self):
        shutil.rmtree(self.tmp, ignore_errors=True)

    def run_script(self, *args):
        return subprocess.run(
            [sys.executable, rights_holds_counts.__file__, *args],
            capture_output=True, text=True,
            env={**os.environ, "RIGHTS_HOLDS_MAP": self.map, "RIGHTS_HOLDS_DOC": self.doc},
        )

    def test_check_fails_and_names_the_fix(self):
        res = self.run_script("--check")
        self.assertEqual(res.returncode, 1)
        self.assertIn("video/rights-holds.md disagrees with src/lib/video-map.json", res.stdout)
        self.assertIn("run scripts/video/rights_holds_counts.py", res.stdout)

    def test_rewrite_writes_the_map_count_and_then_agrees(self):
        res = self.run_script()
        self.assertEqual(res.returncode, 0, res.stdout)
        with open(self.doc, encoding="utf-8") as fh:
            text = fh.read()
        self.assertIn("0 of the 3 map rows", text)
        self.assertEqual(self.run_script("--check").returncode, 0)


class RowFiles(unittest.TestCase):
    """A row's film, when it is here, must carry the row's bytes and hash."""

    def setUp(self):
        self.tmp = tempfile.mkdtemp()
        self.films = os.path.join(self.tmp, "films")
        os.makedirs(self.films)
        self.film = os.path.join(self.films, "some-film.mp4")
        with open(self.film, "wb") as fh:
            fh.write(b"a film")
        self.map = os.path.join(self.tmp, "video-map.json")
        self.write_map(bytes_=os.path.getsize(self.film), sha=check_row_files.sha256_of(self.film))

    def tearDown(self):
        shutil.rmtree(self.tmp, ignore_errors=True)

    def write_map(self, bytes_, sha):
        with open(self.map, "w", encoding="utf-8") as fh:
            json.dump({"videos": {"/book/x/index/": {
                "src": "https://archive.org/download/item/some-film.mp4",
                "bytes": bytes_, "sha256": sha}}}, fh)

    def run_script(self, *args):
        return subprocess.run(
            [sys.executable, check_row_files.__file__, "--dir", self.films, *args],
            capture_output=True, text=True,
            env={**os.environ, "ROW_FILES_MAP": self.map},
        )

    def test_a_matching_row_passes(self):
        res = self.run_script()
        self.assertEqual(res.returncode, 0, res.stdout)
        self.assertIn("0 hash disagreement", res.stdout)

    def test_same_size_wrong_hash_fails(self):
        self.write_map(bytes_=os.path.getsize(self.film), sha="f" * 64)
        res = self.run_script()
        self.assertEqual(res.returncode, 1)
        self.assertIn("row-sha256", res.stdout)

    def test_different_size_is_a_note_not_a_failure(self):
        self.write_map(bytes_=99, sha=check_row_files.sha256_of(self.film))
        res = self.run_script()
        self.assertEqual(res.returncode, 0, res.stdout)
        self.assertIn("row-bytes-differ", res.stdout)

    def test_no_films_here_is_not_a_failure(self):
        res = subprocess.run(
            [sys.executable, check_row_files.__file__, "--dir", os.path.join(self.tmp, "absent")],
            capture_output=True, text=True,
            env={**os.environ, "ROW_FILES_MAP": self.map},
        )
        self.assertEqual(res.returncode, 0)
        self.assertIn("nothing compared", res.stdout)


if __name__ == "__main__":
    unittest.main()
