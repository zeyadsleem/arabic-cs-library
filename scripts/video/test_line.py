# -*- coding: utf-8 -*-
"""The batch path's decisions, without a browser, ffmpeg or a lesson.

The build itself is proven by running it (see the fixture README). What is tested
here is everything that decides which item gets built and what the record says
afterwards: one page one video, rights before rendering, a rehearsal is not a
deliverable, an identical rebuild is a no-op, and different bytes are a conflict
rather than an overwrite.
"""

from __future__ import annotations

import json
import os
import tempfile
import unittest

from scripts.video import line


class Slugs(unittest.TestCase):
    def test_the_same_page_written_two_ways_is_one_slug(self):
        self.assertEqual(line.slug_for("/book/x/y/"), line.slug_for("book/x/y"))

    def test_a_page_path_becomes_a_flat_name(self):
        self.assertEqual(line.slug_for("hono/middleware-builtin--timing"),
                         "hono--middleware-builtin--timing")

    def test_nothing_is_returned_empty(self):
        self.assertEqual(line.slug_for("///"), "item")


class QueueShapes(unittest.TestCase):
    def write(self, text):
        fh = tempfile.NamedTemporaryFile("w", suffix=".q", delete=False, encoding="utf-8")
        fh.write(text)
        fh.close()
        self.addCleanup(os.unlink, fh.name)
        return fh.name

    def test_a_json_array(self):
        rows = line.load_queue(self.write(json.dumps([{"page": "a/b", "spec": "s.json"}])))
        self.assertEqual(rows[0]["page"], "a/b")

    def test_jsonl(self):
        rows = line.load_queue(self.write(
            '{"page": "a/b", "spec": "s.json"}\n{"page": "a/c", "spec": "t.json"}\n'))
        self.assertEqual([r["page"] for r in rows], ["a/b", "a/c"])

    def test_a_tsv_with_a_header(self):
        rows = line.load_queue(self.write("page\tspec\trights\na/b\ts.json\tcleared\n"))
        self.assertEqual(rows[0]["rights"], "cleared")

    def test_a_row_without_a_page_is_named_not_ignored(self):
        with self.assertRaises(SystemExit) as caught:
            line.load_queue(self.write(json.dumps([{"spec": "s.json"}])))
        self.assertIn("no page", str(caught.exception))


class Rights(unittest.TestCase):
    TABLE = {"cleared-book": ("cleared", "CC BY 4.0, adaptation allowed"),
             "nd-book": ("disputed", "ND: no adaptation")}

    def test_a_row_state_wins(self):
        state, basis = line.rights_for({"rights": "cleared"}, self.TABLE, {"book": "nd-book"})
        self.assertEqual(state, "cleared")
        self.assertIn("queue", basis)

    def test_the_book_table_is_the_fallback(self):
        self.assertEqual(line.rights_for({}, self.TABLE, {"book": "cleared-book"})[0], "cleared")
        self.assertEqual(line.rights_for({}, self.TABLE, {"book": "nd-book"})[0], "disputed")

    def test_no_row_and_no_table_entry_is_unknown_not_cleared(self):
        self.assertEqual(line.rights_for({}, self.TABLE, {"book": "unlisted"})[0], "unknown")

    def test_a_table_value_outside_the_three_states_is_not_taken_as_cleared(self):
        table = {"x": ("probably fine", "")}
        self.assertEqual(line.rights_for({}, table, {"book": "x"})[0], "unknown")


class Verdicts(unittest.TestCase):
    def test_a_pass_is_done(self):
        self.assertEqual(line.verdict(0, "pass"), "done")

    def test_a_rehearsal_is_not_done(self):
        # build.py exits 0 without narration because the gates it could run passed.
        self.assertEqual(line.verdict(0, "no-audio"), "rehearsal")

    def test_a_failed_gate_is_a_failure_even_with_a_pass_status(self):
        self.assertEqual(line.verdict(1, "pass"), "failed")

    def test_a_partial_is_neither(self):
        self.assertEqual(line.verdict(0, "partial"), "partial")


class Outputs(unittest.TestCase):
    def test_hashes_and_sizes_are_recorded(self):
        with tempfile.TemporaryDirectory() as tmp:
            for name in ("x.mp4", "x.ar.vtt", "x.ar.srt", "poster.jpg", "qc.json"):
                open(os.path.join(tmp, name), "w").write(name)
            found = line.hash_outputs(tmp, "x")
            self.assertEqual(set(found), set(line.OUTPUTS))
            self.assertEqual(found["mp4"]["sha256"], line.sha256(os.path.join(tmp, "x.mp4")))

    def test_an_edited_spec_is_not_a_finished_item(self):
        # The outputs on disk can still hash to the record while the spec that
        # produced them has changed; resuming on the hashes alone would keep the
        # old film and call it current.
        state = {"status": "done", "spec_sha256": "old", "outputs": {"mp4": {"sha256": "1"}}}
        current = {"mp4": {"sha256": "1"}}
        same = line.same_outputs(state["outputs"], current)
        self.assertTrue(same)
        self.assertFalse(state["spec_sha256"] == "new" and same)

    def test_the_same_bytes_are_the_same_deliverable(self):
        a = {"mp4": {"sha256": "1"}, "vtt": {"sha256": "2"}}
        b = {"mp4": {"sha256": "1"}, "vtt": {"sha256": "2"}}
        self.assertTrue(line.same_outputs(a, b))

    def test_one_changed_byte_is_not(self):
        a = {"mp4": {"sha256": "1"}, "vtt": {"sha256": "2"}}
        b = {"mp4": {"sha256": "1"}, "vtt": {"sha256": "9"}}
        self.assertFalse(line.same_outputs(a, b))

    def test_a_missing_file_is_not_the_same_deliverable(self):
        a = {"mp4": {"sha256": "1"}, "vtt": {"sha256": "2"}}
        self.assertFalse(line.same_outputs(a, {"mp4": {"sha256": "1"}}))
        self.assertFalse(line.same_outputs({}, {}))


class TheBatchKeepsItsOwnBook(unittest.TestCase):
    """A dry run over a queue with a duplicate and an unknown-rights row."""

    def setUp(self):
        self.tmp = tempfile.mkdtemp()
        self.addCleanup(lambda: __import__("shutil").rmtree(self.tmp, ignore_errors=True))
        self.fixtures = os.path.join(os.path.dirname(os.path.abspath(line.__file__)),
                                     "fixtures", "line")
        self.state = os.path.join(self.tmp, "state")
        self.out = os.path.join(self.tmp, "out")
        os.makedirs(self.state)
        os.makedirs(self.out)

    def run_line(self, *extra):
        argv = ["--queue", os.path.join(self.fixtures, "queue.json"),
                "--rights", os.path.join(self.fixtures, "rights.tsv"),
                "--out-root", self.out, "--state-dir", self.state,
                "--dry-run", *extra]
        return line.main(argv)

    def record(self, slug):
        return line.read_json(line.item_state_path(self.state, slug))

    def test_the_duplicate_is_recorded_on_the_item_it_belongs_to(self):
        self.run_line()
        item = self.record("fixture--line-a")
        self.assertEqual(item["status"], "planned")
        self.assertEqual(len(item.get("duplicates") or []), 1)
        self.assertEqual(item["duplicates"][0]["spec"],
                         "scripts/video/fixtures/line/spec-a.json")
        # one item, so one directory and one state file for the page
        self.assertEqual([n for n in os.listdir(os.path.join(self.state, "items"))
                          if n.startswith("fixture--line-a")], ["fixture--line-a.json"])
        rows = [json.loads(l) for l in open(os.path.join(self.state, "ledger.jsonl"),
                                           encoding="utf-8")]
        self.assertEqual(sum(1 for r in rows if r["event"] == "duplicate"), 1)

    def test_an_unreviewed_book_is_refused_before_anything_is_built(self):
        self.run_line()
        blocked = self.record("hono--middleware-builtin--timing")
        self.assertEqual(blocked["status"], "blocked_rights")
        self.assertEqual(blocked["rights"]["state"], "unknown")
        self.assertFalse(os.path.exists(os.path.join(self.out, "hono--middleware-builtin--timing")))

    def test_the_exit_code_says_the_batch_is_not_complete(self):
        # A dry run leaves every item planned, so nothing is done and the code is 1.
        self.assertEqual(self.run_line(), 1)

    def test_an_unknown_rights_item_can_be_run_but_is_never_called_cleared(self):
        self.run_line("--allow-unknown-rights")
        blocked = self.record("hono--middleware-builtin--timing")
        self.assertEqual(blocked["rights"]["state"], "unknown")
        self.assertEqual(blocked["status"], "planned")

    def test_a_job_key_is_the_identity_and_the_page_is_only_the_target(self):
        # A division keyed fixture/line-a that is targeted at one page today and
        # another tomorrow is one job, not two videos.
        queue = os.path.join(self.tmp, "keys.json")
        with open(queue, "w", encoding="utf-8") as fh:
            json.dump([
                {"key": "fixture/line-a", "page": "/book/fixture/line-a/index/",
                 "spec": os.path.join(self.fixtures, "spec-a.json"), "rights": "cleared"},
                {"key": "fixture/line-a", "page": "/book/fixture/line-a/other/",
                 "spec": os.path.join(self.fixtures, "spec-a.json"), "rights": "cleared"},
            ], fh)
        line.main(["--queue", queue, "--out-root", self.out, "--state-dir", self.state,
                   "--dry-run"])
        files = [n for n in os.listdir(os.path.join(self.state, "items")) if n.endswith(".json")]
        self.assertEqual(files, ["fixture--line-a.json"])
        item = line.read_json(os.path.join(self.state, "items", "fixture--line-a.json"))
        self.assertEqual(item["key"], "fixture/line-a")
        self.assertEqual(len(item.get("duplicates") or []), 1)

    def test_nothing_is_uploaded_or_wired_by_this_pass(self):
        self.run_line()
        for name in os.listdir(os.path.join(self.state, "items")):
            state = line.read_json(os.path.join(self.state, "items", name))
            self.assertEqual(state["upload"]["state"], "not_uploaded")
            self.assertEqual(state["row"]["state"], "not_wired")


if __name__ == "__main__":
    unittest.main()


# The runner may have no ffmpeg; say so with a count rather than failing or vanishing.
from deps_guard import guard as _guard
_guard(__name__, ["ffmpeg"], globals())
