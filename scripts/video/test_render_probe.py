"""The probe's own record: what it measured, and when it is too old to trust.

Run from the repo root: python3 -m unittest scripts.video.test_render_probe
"""

import json
import os
import tempfile
import unittest

from scripts.video import qc, render


class HeadWrap(unittest.TestCase):
    def test_a_two_line_head_is_reported(self):
        probe = {"fonts": {}, "overflow": [], "headLines": [
            {"text": "Lecture 2 · Command Line Environment (بيئة سطر الأوامر)",
             "lines": 2}]}
        found = qc.gate_render({"s-01": probe})
        self.assertEqual(len(found), 1)
        self.assertIn("running head wraps to 2 lines", found[0])

    def test_a_one_line_head_passes(self):
        probe = {"fonts": {}, "overflow": [], "headLines": []}
        self.assertEqual(qc.gate_render({"s-01": probe}), [])


class ProbeVersion(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.mkdtemp()
        self.png = os.path.join(self.dir, "card.png")
        self.html = "<html><body>card</body></html>"
        with open(self.png, "wb") as fh:
            fh.write(b"x" * 25000)          # over the 20000-byte floor

    def _record(self, probe):
        with open(self.png + ".html.sha256", "w", encoding="utf-8") as fh:
            fh.write(render.card_hash(self.html))
        with open(self.png + ".probe.json", "w", encoding="utf-8") as fh:
            json.dump(probe, fh)

    def test_a_current_probe_is_reused(self):
        self._record({"probe": render.PROBE_VERSION, "fonts": {}, "overflow": []})
        self.assertFalse(render.card_is_stale(self.png, self.html))

    def test_a_probe_from_an_older_version_is_rendered_again(self):
        # A card measured before the head check existed has not been checked,
        # so it must not pass on the strength of its old record.
        self._record({"probe": render.PROBE_VERSION - 1, "fonts": {}, "overflow": []})
        self.assertTrue(render.card_is_stale(self.png, self.html))

    def test_a_probe_with_no_version_is_rendered_again(self):
        self._record({"fonts": {}, "overflow": []})
        self.assertTrue(render.card_is_stale(self.png, self.html))

    def test_a_different_html_is_rendered_again(self):
        self._record({"probe": render.PROBE_VERSION, "fonts": {}, "overflow": []})
        self.assertTrue(render.card_is_stale(self.png, self.html + "<!--x-->"))


if __name__ == "__main__":
    unittest.main()
