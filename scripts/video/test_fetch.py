"""A downloaded file is checked against the size the server declared, before any
tool reasons about its contents.

The class that matters is ShortDownload: a file shorter than the declared length
must never be left where a whole file belongs, and the error must name the file
and the two sizes rather than leaving the caller to guess at the artefact.

Run from the repo root: python3 -m unittest scripts.video.test_fetch
"""

import http.server
import os
import shutil
import tempfile
import threading
import unittest

from scripts.video import fetch as fetchmod

BODY = b"\x00" * 200000


class _Handler(http.server.BaseHTTPRequestHandler):
    """Serves BODY. mode "ok" is honest, "short" declares more than it sends,
    "flaky" is short on the first request and honest afterwards."""

    mode = "ok"
    seen = 0

    def log_message(self, *a):
        pass

    def _headers(self, length, head):
        self.send_response(200)
        self.send_header("Content-Type", "video/mp4")
        self.send_header("Content-Length", str(length))
        self.end_headers()

    def do_HEAD(self):
        if self.path.endswith(".missing"):
            self.send_error(404)
            return
        length = len(BODY) + (7 if self.mode == "short" else 0)
        self._headers(length, head=True)

    def do_GET(self):
        type(self).seen += 1
        if self.path.endswith(".missing"):
            self.send_error(404)
            return
        short = self.mode == "short" or (self.mode == "flaky" and self.seen == 1)
        if short:
            self._headers(len(BODY) + 7, head=False)
            self.wfile.write(BODY[: len(BODY) // 2])
            return
        self._headers(len(BODY), head=False)
        self.wfile.write(BODY)


class FetchGuard(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), _Handler)
        cls.thread = threading.Thread(target=cls.server.serve_forever, daemon=True)
        cls.thread.start()
        cls.base = "http://127.0.0.1:%d/clip.mp4" % cls.server.server_address[1]

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()

    def setUp(self):
        self.work = tempfile.mkdtemp()
        self.path = os.path.join(self.work, "clip.mp4")
        _Handler.mode = "ok"
        _Handler.seen = 0

    def tearDown(self):
        shutil.rmtree(self.work, ignore_errors=True)

    def test_a_complete_download_lands(self):
        path, expected = fetchmod.fetch(self.base, self.path, timeout=30)
        self.assertEqual(path, self.path)
        self.assertEqual(expected, len(BODY))
        self.assertEqual(os.path.getsize(self.path), len(BODY))

    def test_a_short_download_is_refused_and_leaves_nothing(self):
        _Handler.mode = "short"
        with self.assertRaises(fetchmod.ShortDownload) as ctx:
            fetchmod.fetch(self.base, self.path, timeout=30)
        self.assertEqual(ctx.exception.expected, len(BODY) + 7)
        self.assertLess(ctx.exception.got, ctx.exception.expected)
        self.assertIn(self.path, str(ctx.exception))
        self.assertFalse(os.path.exists(self.path))
        self.assertFalse(os.path.exists(self.path + ".part"))

    def test_a_short_first_attempt_is_refetched(self):
        _Handler.mode = "flaky"
        path, _ = fetchmod.fetch(self.base, self.path, timeout=30)
        self.assertEqual(os.path.getsize(path), len(BODY))
        self.assertEqual(_Handler.seen, 2)

    def test_a_missing_file_is_not_reported_as_a_short_one(self):
        with self.assertRaises(fetchmod.BadStatus) as ctx:
            fetchmod.fetch(self.base + ".missing", self.path, timeout=30)
        self.assertEqual(ctx.exception.status, "404")
        self.assertFalse(os.path.exists(self.path))

    def test_a_ranged_head_reports_the_total_not_the_part(self):
        head = (
            "HTTP/1.1 206 Partial Content\r\n"
            "Content-Length: 100\r\n"
            "Content-Range: bytes 0-99/4434103\r\n\r\n"
        )
        self.assertEqual(fetchmod.expected_size(head), 4434103)

    def test_the_last_redirect_hop_wins(self):
        head = (
            "HTTP/1.1 302 Found\r\nContent-Length: 0\r\n\r\n"
            "HTTP/1.1 200 OK\r\nContent-Length: 4434103\r\n\r\n"
        )
        self.assertEqual(fetchmod.expected_size(head), 4434103)

    def test_no_declared_length_is_none_not_zero(self):
        self.assertIsNone(fetchmod.expected_size("HTTP/1.1 200 OK\r\n\r\n"))


if __name__ == "__main__":
    unittest.main()
