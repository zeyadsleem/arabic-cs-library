# -*- coding: utf-8 -*-
"""A book video is checked beside the rows, and never reported as one.

A landing page plays its film from content/library.json's book.video, so three served
films were outside check_archive_matches_map entirely: no row, no check, no line. These
tests hold the judgement (bytes, duration, and the case with nothing to compare against)
and the separation the report depends on - a book video that fails must not be able to
read as a row, because a row for a book root is a thing this repository has already
ruled out.
"""
import json
import os
import shutil
import sys
import tempfile
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import check_archive_matches_map as gate  # noqa: E402


class BookVideoTargetTest(unittest.TestCase):

    def test_an_archive_download_url_gives_its_item_and_file(self):
        target, why = gate.book_video_target(
            "https://archive.org/download/arabic-cs-library-videos/sicp--overview.mp4")
        self.assertIsNone(why)
        self.assertEqual(target, ("arabic-cs-library-videos", "sicp--overview.mp4"))

    def test_a_url_that_is_not_a_download_is_not_a_target(self):
        target, why = gate.book_video_target("https://example.org/watch/overview.mp4")
        self.assertIsNone(target)
        self.assertIn("no archive download URL", why)


class CompareBookVideoTest(unittest.TestCase):

    def entry(self, **kw):
        base = {"duration": "3:52", "bytes": 12564024}
        base.update(kw)
        return base

    def found(self, **kw):
        base = {"size": "12564024", "length": "232.3"}
        base.update(kw)
        return base

    def test_a_matching_film_agrees(self):
        problems, unverified = gate.compare_book_video(self.found(), self.entry())
        self.assertEqual((problems, unverified), ([], []))

    def test_different_bytes_are_a_problem(self):
        problems, unverified = gate.compare_book_video(self.found(size="9257207"), self.entry())
        self.assertEqual(unverified, [])
        self.assertEqual(len(problems), 1)
        self.assertIn("bytes", problems[0])
        self.assertIn("12564024", problems[0])

    def test_a_duration_that_moved_is_a_problem(self):
        problems, _ = gate.compare_book_video(self.found(length="265.2"), self.entry())
        self.assertEqual(len(problems), 1)
        self.assertIn("duration", problems[0])

    def test_a_second_of_drift_is_not_a_problem(self):
        problems, unverified = gate.compare_book_video(self.found(length="233.0"), self.entry())
        self.assertEqual((problems, unverified), ([], []))

    def test_no_recorded_bytes_is_unverified_not_a_pass(self):
        problems, unverified = gate.compare_book_video(self.found(), self.entry(bytes=None))
        self.assertEqual(problems, [])
        self.assertEqual(len(unverified), 1)
        self.assertIn("no recorded bytes", unverified[0])


class BookVideosTest(unittest.TestCase):

    def test_only_books_with_a_video_are_returned(self):
        root = tempfile.mkdtemp(prefix="book-videos-")
        self.addCleanup(shutil.rmtree, root, ignore_errors=True)
        path = os.path.join(root, "library.json")
        with open(path, "w", encoding="utf-8") as fh:
            json.dump({"books": [
                {"id": "sicp", "video": {"src": "https://archive.org/download/x/sicp--overview.mp4"}},
                {"id": "hello-algo"},
                {"id": "quiet", "video": {"poster": "/media/quiet/poster.jpg"}},
            ]}, fh)
        videos = gate.book_videos(path)
        self.assertEqual([v["book"] for v in videos], ["sicp"])


if __name__ == "__main__":
    unittest.main()
