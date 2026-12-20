"""One declaration, many readers: the stage, the paper and the card zone.

Each of these numbers used to exist in several files at once, and every copy was
a place where a change could fail to arrive. They are declared in theme.py's CSS
and read from there; these tests are what keeps a copy from creeping back.
"""
import re
import unittest

from scripts.video import assemble, headline_band, qc, render, theme


class StageIsTheThemes(unittest.TestCase):
    def test_the_stage_is_parsed_from_the_css(self):
        m = re.search(r"html,body\{width:(\d+)px;height:(\d+)px", theme.CSS)
        self.assertIsNotNone(m)
        self.assertEqual((theme.STAGE_W, theme.STAGE_H),
                         (int(m.group(1)), int(m.group(2))))

    def test_every_reader_agrees_with_the_theme(self):
        want = (theme.STAGE_W, theme.STAGE_H)
        self.assertEqual(qc.STAGE, want)
        self.assertEqual(assemble.SIZE, want)
        self.assertEqual(render.STAGE, want)
        self.assertEqual((headline_band.WIDTH, headline_band.HEIGHT), want)


class PaperIsTheThemes(unittest.TestCase):
    def test_the_paper_is_parsed_from_the_css(self):
        m = re.search(r"body\{background:#([0-9a-fA-F]{6})", theme.CSS)
        self.assertIsNotNone(m)
        self.assertEqual(theme.PAPER_HEX, m.group(1).lower())
        self.assertEqual(theme.PAPER, "0x" + theme.PAPER_HEX)

    def test_the_assembler_fades_to_the_themes_paper(self):
        self.assertEqual(assemble.PAPER, theme.PAPER)

    def test_a_film_on_the_paper_passes_and_a_film_on_another_colour_does_not(self):
        self.assertIsNone(qc.paper_mismatch(theme.PAPER_RGB))
        self.assertIsNone(qc.paper_mismatch(tuple(max(0, c - 2) for c in theme.PAPER_RGB)))
        self.assertIsNotNone(qc.paper_mismatch((0, 0, 0)))
        self.assertIsNone(qc.paper_mismatch(None))


if __name__ == "__main__":
    unittest.main()
