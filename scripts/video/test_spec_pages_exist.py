# -*- coding: utf-8 -*-
"""A spec that points at a page nobody can open has to fail, and say which one.

The gate's whole value is that it fires on every build and names the affected specs, so
these tests hold both halves: the judgement (a page the build emits passes, a source
fragment or a page that was never built fails) and the report (the spec, the page it
claims, and the route that page would be are all in the output).

They also hold the two ways this check could go green while judging nothing: a manifest
with no sections, and a specs directory with no specs. Both fail.
"""
import contextlib
import io
import json
import os
import shutil
import sys
import tempfile
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import check_spec_pages_exist as gate  # noqa: E402


class SpecPagesExistTest(unittest.TestCase):

    def setUp(self):
        self.root = tempfile.mkdtemp(prefix="spec-pages-")
        self.addCleanup(shutil.rmtree, self.root, ignore_errors=True)
        self.write_manifest([
            {"book": "sicp", "chapter": "c1-abstractions", "slug": "index"},
            {"book": "sicp", "chapter": "c1-abstractions", "slug": "1-2"},
        ])

    def write_manifest(self, sections):
        path = os.path.join(self.root, "src", "lib", "generated", "manifest.json")
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "w", encoding="utf-8") as fh:
            json.dump({"sections": sections}, fh)

    def write_spec(self, name, page, book="sicp"):
        path = os.path.join(self.root, "video", "specs", book, name)
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "w", encoding="utf-8") as fh:
            json.dump({"id": "%s/%s" % (book, name[:-5]), "book": book,
                       "provenance": {"page": page}, "scenes": []}, fh)
        return path

    def write_baseline(self, rows):
        path = os.path.join(self.root, "video", "spec-pages-baseline.tsv")
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "w", encoding="utf-8") as fh:
            fh.write("# test baseline\n")
            for spec, page in rows:
                fh.write("%s\t%s\n" % (spec, page))
        return path

    def run_main(self):
        """main()'s exit code, with its report kept out of the test output."""
        with contextlib.redirect_stdout(io.StringIO()):
            return gate.main(["--root", self.root])

    def run_gate(self):
        return gate.judge(self.root,
                          os.path.join(self.root, gate.SPECS),
                          os.path.join(self.root, gate.MANIFEST),
                          os.path.join(self.root, gate.BASELINE))

    def test_a_page_the_build_emits_passes(self):
        self.write_spec("1-2.json", "content/sicp/c1-abstractions--1-2.md")
        lines, failures, new, stale, judged, resolved = self.run_gate()
        self.assertEqual(failures, {})
        self.assertEqual((judged, resolved), (1, 1))

    def test_a_source_fragment_fails_and_names_the_page_that_carries_it(self):
        self.write_spec("1-1.json", "content-src/sicp/c1-abstractions/1-1.md")
        lines, failures, new, stale, judged, resolved = self.run_gate()
        self.assertEqual(list(failures), [os.path.join("video", "specs", "sicp", "1-1.json")])
        text = "\n".join(lines)
        self.assertIn("content-src/sicp/c1-abstractions/1-1.md", text)
        self.assertIn("source fragment", text)
        self.assertIn("/book/sicp/c1-abstractions/index/", text)

    def test_a_page_that_was_never_built_fails_with_its_route(self):
        self.write_spec("1-9.json", "content/sicp/c1-abstractions--1-9.md")
        lines, failures, new, stale, judged, resolved = self.run_gate()
        self.assertEqual(len(failures), 1)
        self.assertIn("/book/sicp/c1-abstractions/1-9/", "\n".join(lines))
        self.assertEqual(self.run_main(), 1)

    def test_the_library_page_is_a_page(self):
        self.write_spec("overview.json", os.path.join("content", "library.json"))
        lines, failures, new, stale, judged, resolved = self.run_gate()
        self.assertEqual(failures, {})
        self.assertEqual(resolved, 1)

    def test_a_baseline_row_that_resolves_now_is_stale(self):
        self.write_spec("1-2.json", "content/sicp/c1-abstractions--1-2.md")
        self.write_baseline([("video/specs/sicp/1-2.json", "content/sicp/c1-abstractions--1-2.md")])
        lines, failures, new, stale, judged, resolved = self.run_gate()
        self.assertEqual(stale, ["video/specs/sicp/1-2.json"])
        self.assertEqual(self.run_main(), 1)

    def test_a_known_failure_passes_and_still_prints(self):
        self.write_spec("1-1.json", "content-src/sicp/c1-abstractions/1-1.md")
        self.write_baseline([("video/specs/sicp/1-1.json", "content-src/sicp/c1-abstractions/1-1.md")])
        self.assertEqual(self.run_main(), 0)

    def test_a_manifest_with_no_sections_fails(self):
        self.write_manifest([])
        self.write_spec("1-2.json", "content/sicp/c1-abstractions--1-2.md")
        lines, failures, new, stale, judged, resolved = self.run_gate()
        self.assertEqual(judged, 0)
        self.assertIn("cannot have judged anything", "\n".join(lines))
        self.assertEqual(self.run_main(), 1)

    def test_a_tree_with_no_specs_fails(self):
        os.makedirs(os.path.join(self.root, gate.SPECS), exist_ok=True)
        lines, failures, new, stale, judged, resolved = self.run_gate()
        self.assertEqual(judged, 0)
        self.assertIn("cannot have judged anything", "\n".join(lines))
        self.assertEqual(self.run_main(), 1)


if __name__ == "__main__":
    unittest.main()
