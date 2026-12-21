"""The probe's own record: what it measured, and when it is too old to trust.

Run from the repo root: python3 -m unittest scripts.video.test_render_probe
"""

import json
import os
import subprocess
import tempfile
import shutil
import unittest

from scripts.video import assemble, qc, render


class HeadWrap(unittest.TestCase):
    """How many lines a head may take, which is three - not one.

    The rule used to be a one-line proxy, and it became false when the layout changed to put the
    book name on its own second line beside a whole chapter head: the renderer was made to produce
    exactly what the check refused. The cap moved to three lines, and the guards that keep the
    relaxation from opening a hole - a head wider than its row, halves painted over each other, a
    line breaking inside a parenthetical pair - are tested alongside it.
    """

    def test_a_three_line_head_passes(self):
        probe = {"fonts": {}, "overflow": [], "headLines": [
            {"half": "head_right", "text": "Lecture 2 · Command Line Environment (بيئة سطر الأوامر)",
             "lines": 3}]}
        self.assertEqual(qc.gate_render({"s-01": probe}), [])

    def test_a_four_line_head_is_reported(self):
        probe = {"fonts": {}, "overflow": [], "headLines": [
            {"half": "head_right", "text": "Lecture 2 · Command Line Environment (بيئة سطر الأوامر)",
             "lines": 4}]}
        found = qc.gate_render({"s-01": probe})
        self.assertEqual(len(found), 1)
        self.assertIn("three is the cap", found[0])

    def test_a_line_breaking_inside_a_parenthetical_pair_is_reported(self):
        probe = {"fonts": {}, "overflow": [], "headLines": [
            {"half": "head_right", "text": "Lecture 2 · Command Line Environment (بيئة سطر الأوامر)",
             "lines": 4, "broken": ["(بيئة سطر الأوامر"]}]}
        found = qc.gate_render({"s-01": probe})
        self.assertEqual(len(found), 2)
        self.assertTrue(any("parenthetical pair" in f for f in found), found)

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


class PaintedBoxes(unittest.TestCase):
    """A wrapper paints past the frame while the text inside it fits, so the
    box the probe used to watch measured clean on a card whose background was
    cut off by the edge."""

    def test_a_background_past_the_frame_is_reported(self):
        probe = {"fonts": {}, "overflow": [], "painted": [
            {"tag": "div", "cls": "code", "what": "background",
             "top": 481, "bottom": 1085, "left": 96, "right": 1800}]}
        found = qc.gate_render({"s-01-A": probe})
        self.assertEqual(len(found), 1)
        self.assertIn("painted box leaves the frame", found[0])
        self.assertIn("class=\"code\"", found[0])

    def test_a_block_taller_than_its_box_is_reported(self):
        probe = {"fonts": {}, "overflow": [], "clippedY": [
            {"tag": "pre", "cls": "", "scrollH": 640, "clientH": 560}]}
        found = qc.gate_render({"s-01-A": probe})
        self.assertEqual(len(found), 1)
        self.assertIn("taller than its box", found[0])

    def test_a_card_that_paints_nothing_odd_passes(self):
        probe = {"fonts": {}, "overflow": [], "painted": [], "clippedY": []}
        self.assertEqual(qc.gate_render({"s-01-A": probe}), [])


@unittest.skipUnless(shutil.which("ffmpeg"),
                     "ffmpeg is not installed here; these cases paint and read real frames")
class PaintedClearance(unittest.TestCase):
    """Measured on the PNG, so a padded background counts even when the text
    inside it fits the frame."""

    def setUp(self):
        self.dir = tempfile.mkdtemp()

    def _card(self, name, bar_top, bar_h=40):
        out = os.path.join(self.dir, name)
        subprocess.run(
            ["ffmpeg", "-y", "-v", "error", "-f", "lavfi", "-i",
             f"color=c=0xf5efe3:s=1920x1080,drawbox=x=100:y={bar_top}:w=800:h={bar_h}:"
             f"color=0x171a1f:t=fill", "-frames:v", "1", out], check=True)
        return out

    def test_a_background_flush_with_the_edge_fails(self):
        png = self._card("flush.png", 1080 - 40 - 4)
        self.assertEqual(qc.painted_bottom(png), 1075)
        problems, notes = qc.gate_painted([("s-01-A", png)])
        self.assertEqual(len(problems), 1)
        self.assertIn("runs into the bottom edge", problems[0])
        self.assertIn("4px", problems[0])

    def test_a_tight_card_is_reported_and_passes(self):
        png = self._card("tight.png", 1080 - 40 - 40)
        problems, notes = qc.gate_painted([("s-01-A", png)])
        self.assertEqual(problems, [])
        self.assertEqual(len(notes), 1)
        self.assertIn("40px", notes[0])

    def test_a_clear_card_passes_silently(self):
        png = self._card("clear.png", 600)
        self.assertEqual(qc.gate_painted([("s-01-A", png)]), ([], []))

    def test_an_empty_card_reports_nothing(self):
        png = self._card("empty.png", 0, bar_h=1)
        png2 = os.path.join(self.dir, "blank.png")
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "lavfi", "-i",
                        "color=c=0xf5efe3:s=1920x1080", "-frames:v", "1", png2],
                       check=True)
        self.assertIsNone(qc.painted_bottom(png2))
        self.assertEqual(qc.gate_painted([("s-01-A", png2)]), ([], []))


class PosterTiming(unittest.TestCase):
    """The poster is the first frame a reader sees; it must not photograph a
    card whose second state is still hidden."""

    def test_a_derived_moment_sits_before_the_reveal(self):
        # The rule changed on 17 Dec: the poster belongs BEFORE the reveal, because
        # the reveal only adds text that does not survive the reduction to a
        # thumbnail. The old assertion here expected reveal + 0.6 and called that
        # correct, which is the rule this file was written under and no longer is.
        at, late = assemble.poster_sample_at({}, 4.198, 20)
        self.assertAlmostEqual(at, 3.598)
        self.assertFalse(late)

    def test_no_reveal_keeps_the_old_default(self):
        self.assertEqual(assemble.poster_sample_at({}, 0, 20), (1.5, False))

    def test_an_explicit_at_after_the_reveal_is_reported(self):
        # An explicit moment is obeyed, and reported: a hand-written 5.6 against a
        # reveal at 4.198 photographs the card's finished state.
        self.assertEqual(assemble.poster_sample_at({"at": 5.6}, 4.198, 20), (5.6, True))

    def test_an_explicit_at_before_the_reveal_is_not_reported(self):
        at, late = assemble.poster_sample_at({"at": 3.6}, 4.198, 20)
        self.assertEqual(at, 3.6)
        self.assertFalse(late)

    def test_the_sample_stays_inside_the_scene(self):
        at, _ = assemble.poster_sample_at({}, 9.5, 10)
        self.assertLessEqual(at, 9.8)


class PosterCheck(unittest.TestCase):
    """A poster must show the revealed state of its first card."""

    def test_a_poster_matching_the_revealed_card_passes(self):
        from scripts.video import check_posters as cp
        self.assertEqual(cp.verdict(400, 600, 12), "post-reveal")

    def test_a_poster_matching_the_pre_reveal_card_fails(self):
        from scripts.video import check_posters as cp
        self.assertEqual(cp.verdict(400, 6, 173), "PRE-REVEAL")

    def test_a_card_with_no_reveal_is_not_judged(self):
        from scripts.video import check_posters as cp
        self.assertEqual(cp.verdict(3, 2, 2), "no reveal on this card")

    def test_a_poster_that_matches_neither_state_is_unclear(self):
        from scripts.video import check_posters as cp
        self.assertEqual(cp.verdict(400, 93, 61), "unclear")

    def test_the_map_key_comes_from_the_page_path(self):
        from scripts.video import check_posters as cp
        self.assertEqual(cp.key_for_page("content/missing-semester/shipping-code--index.md"),
                         "/book/missing-semester/shipping-code/index/")
        self.assertEqual(cp.key_for_page("content-src/hono/api/hono.md"),
                         "/book/hono/api/hono/")
        self.assertIsNone(cp.key_for_page(""))


# The runner may have no ffmpeg; say so with a count rather than failing or vanishing.
from deps_guard import guard as _guard
_guard(__name__, ["ffmpeg"], globals())
