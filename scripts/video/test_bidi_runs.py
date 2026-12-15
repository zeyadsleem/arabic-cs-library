# -*- coding: utf-8 -*-
"""The isolated Latin runs a card carries, and the page that keeps them whole.

An isolate pair fixes direction and says nothing about line breaking, so a run
like "Server-Timing" still splits at its hyphen. The builder marks the run and the
page decides whether it can stay on one line, because only the page knows how wide
the run is in the font that renders it. These tests pin both halves of that pair:
the marker the builder emits, and the resolver in the render probe. A builder
marker with no resolver is the bug back again, silently.
"""

from __future__ import annotations

import unittest

from scripts.video import render, scenes

LRI, PDI = "\u2066", "\u2069"


class IsolateBecomesMarkedBdi(unittest.TestCase):
    def test_a_run_loses_its_controls_and_keeps_its_text(self):
        html = scenes.esc_isolated(LRI + "Server-Timing" + PDI)
        self.assertEqual(html, '<bdi dir="ltr" data-keep-whole="1">Server-Timing</bdi>')
        self.assertNotIn(LRI, html)
        self.assertNotIn(PDI, html)

    def test_the_builder_takes_no_width_and_makes_no_fit_decision(self):
        # The decision belongs to the page. If a size ever comes back in here, the
        # guess that clipped at the column edge comes back with it.
        self.assertFalse(hasattr(scenes, "_run_em"))
        self.assertEqual(
            scenes.esc_isolated(LRI + "W" * 13 + PDI),
            '<bdi dir="ltr" data-keep-whole="1">' + "W" * 13 + "</bdi>")

    def test_text_without_controls_is_only_escaped(self):
        self.assertEqual(scenes.esc_isolated("a & b <c>"), "a &amp; b &lt;c&gt;")
        self.assertNotIn("<bdi", scenes.esc_isolated("plain Arabic نص"))

    def test_the_run_body_is_escaped(self):
        html = scenes.esc_isolated(LRI + "a<b&c" + PDI)
        self.assertIn(">a&lt;b&amp;c</bdi>", html)
        self.assertNotIn("<b&", html)

    def test_two_runs_are_both_marked(self):
        html = scenes.esc_isolated(LRI + "one" + PDI + " وسط " + LRI + "two" + PDI)
        self.assertEqual(html.count('data-keep-whole="1"'), 2)
        self.assertIn("one</bdi>", html)
        self.assertIn("two</bdi>", html)

    def test_an_unpaired_control_is_not_treated_as_a_run(self):
        html = scenes.esc_isolated("x " + LRI + "y")
        self.assertNotIn("<bdi", html)


class TemplatesCarryIt(unittest.TestCase):
    def test_the_closing_note_marks_its_deed_uri(self):
        note = "الرخصة " + LRI + "https://creativecommons.org/licenses/by-nc-sa/4.0/" + PDI
        html = scenes.closing({"title": "خاتمة", "title_en": "Closing", "byline": "b",
                               "url": "u", "note": note})
        self.assertIn('<bdi dir="ltr" data-keep-whole="1">https://creativecommons.org', html)
        self.assertNotIn(LRI, html)

    def test_the_title_card_marks_a_latin_run(self):
        html = scenes.title({"title": "لوحة " + LRI + "Server-Timing" + PDI, "title_en": "X",
                             "byline": "b", "lede": "l"})
        self.assertIn('<bdi dir="ltr" data-keep-whole="1">Server-Timing</bdi>', html)


class ThePageResolvesTheMarker(unittest.TestCase):
    def test_the_probe_measures_each_marked_run_and_records_it(self):
        js = render.PROBE_JS
        self.assertIn("bdi[data-keep-whole]", js)
        self.assertIn("whiteSpace = 'nowrap'", js)
        self.assertIn("data-kept", js)
        self.assertIn("kept", js.split("data-probe")[1])

    def test_a_run_that_does_not_fit_is_put_back_breakable(self):
        js = render.PROBE_JS
        self.assertIn("if (!fits) b.style.whiteSpace = 'normal';", js)

    def test_the_probe_version_moved_with_the_check(self):
        # Cards rendered before this probe never had a run measured; a stale probe
        # number would let them pass on a check that did not exist yet. It is 8
        # rather than 7 because main reached 7 first, for the running head's fit
        # (fbd09505), so a card cached at 7 has to be rendered again for this check.
        self.assertEqual(render.PROBE_VERSION, 8)


if __name__ == "__main__":
    unittest.main()
