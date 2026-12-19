# -*- coding: utf-8 -*-
"""The claim file: one claimant per spec, and every claim names a real spec."""

import json
import os
import shutil
import subprocess
import sys
import tempfile
import unittest

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import check_claims  # noqa: E402

HEADER = "# comment\nspec_id\tbook\tclaimant\tclaimed_at\tnote\n"


class Claims(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.mkdtemp()
        self.specs = os.path.join(self.tmp, "specs", "book")
        os.makedirs(self.specs)
        self.map = os.path.join(self.tmp, "video-map.json")
        self.claims = os.path.join(self.tmp, "claims.tsv")
        self.add_spec("book/a", "content/book/ch01--a.md")
        self.add_spec("book/b", "content/book/ch01--b.md")
        with open(self.map, "w", encoding="utf-8") as fh:
            json.dump({"videos": {}}, fh)
        self.write("book/a\tbook\tbuilder-b\t2026-12-19\trun 1\n")

    def tearDown(self):
        shutil.rmtree(self.tmp, ignore_errors=True)

    def add_spec(self, spec_id, page):
        slug = spec_id.split("/")[1]
        with open(os.path.join(self.specs, f"{slug}.json"), "w", encoding="utf-8") as fh:
            json.dump({"id": spec_id, "provenance": {"page": page}}, fh)

    def write(self, body):
        with open(self.claims, "w", encoding="utf-8") as fh:
            fh.write(HEADER + body)

    def film(self, route):
        with open(self.map, "w", encoding="utf-8") as fh:
            json.dump({"videos": {route: {"sha256": "0" * 64}}}, fh)

    def run_script(self):
        return subprocess.run(
            [sys.executable, check_claims.__file__],
            capture_output=True, text=True,
            env={**os.environ, "CLAIMS_FILE": self.claims, "CLAIMS_MAP": self.map,
                 "CLAIMS_SPECS": os.path.join(self.tmp, "specs")},
        )

    def test_one_claimant_passes(self):
        res = self.run_script()
        self.assertEqual(res.returncode, 0, res.stdout)

    def test_two_claimants_on_one_spec_fails(self):
        self.write("book/a\tbook\tbuilder-b\t2026-12-19\trun 1\n"
                   "book/a\tbook\tbuilder-c\t2026-12-19\trun 2\n")
        res = self.run_script()
        self.assertEqual(res.returncode, 1)
        self.assertIn("claim-two-claimants", res.stdout)

    def test_unknown_spec_fails(self):
        self.write("book/nope\tbook\tbuilder-b\t2026-12-19\trun 1\n")
        res = self.run_script()
        self.assertEqual(res.returncode, 1)
        self.assertIn("claim-unknown-spec", res.stdout)

    def test_bad_date_fails(self):
        self.write("book/a\tbook\tbuilder-b\tyesterday\trun 1\n")
        res = self.run_script()
        self.assertEqual(res.returncode, 1)
        self.assertIn("claim-malformed", res.stdout)

    def test_same_claimant_twice_is_a_note(self):
        self.write("book/a\tbook\tbuilder-b\t2026-12-19\trun 1\n"
                   "book/a\tbook\tbuilder-b\t2026-12-19\trun 1 again\n")
        res = self.run_script()
        self.assertEqual(res.returncode, 0, res.stdout)
        self.assertIn("claim-duplicate", res.stdout)

    def test_filmed_page_is_a_spent_claim_note(self):
        self.film("/book/book/ch01/a/")
        res = self.run_script()
        self.assertEqual(res.returncode, 0, res.stdout)
        self.assertIn("claim-already-filmed", res.stdout)


if __name__ == "__main__":
    unittest.main()
