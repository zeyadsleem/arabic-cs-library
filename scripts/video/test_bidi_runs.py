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


class SchemeInsideAnIsolatePair(unittest.TestCase):
    """A URI written with its scheme inside a note's own isolate pair keeps the scheme.

    No spec in the tree is shaped this way, which is why it would have bitten: the atom's
    pattern matched from the host name, so "https://" was left behind in the credit and the
    card drew a URL that was not the URL - and nothing objected, because nothing was shaped
    like it. The atom is the copyable thing, so it carries the whole URL, and it carries no
    isolate of the note's inside it.
    """

    def test_the_atom_carries_the_scheme(self):
        note = "الرخصة \u2066https://creativecommons.org/licenses/by-nc-sa/4.0/\u2069 الترجمة"
        html = scenes.closing({"title": "خاتمة", "title_en": "Closing", "byline": "b",
                               "url": "u", "note": note})
        start = html.index('data-note-atom="licence"')
        atom = html[start:html.index("</span>", start)]
        self.assertIn("https://creativecommons.org/licenses/by-nc-sa/4.0/", atom)
        for isolate in ("\u2066", "\u2067", "\u2068", "\u2069"):
            self.assertNotIn(isolate, atom)


class TemplatesCarryIt(unittest.TestCase):
    def test_the_closing_note_marks_its_deed_uri(self):
        # The deed URI is drawn as its own atom since licence-atoms-0001: a nowrap span with
        # its own direction, so it cannot be broken across a line or reordered by the Arabic
        # run beside it. This test's job is that the URI stays whole, and it does that job on
        # the markup that now exists rather than on the one that used to.
        note = "الرخصة creativecommons.org/licenses/by-nc-sa/4.0/ الترجمة العربية"
        html = scenes.closing({"title": "خاتمة", "title_en": "Closing", "byline": "b",
                               "url": "u", "note": note})
        self.assertIn('data-note-atom="licence"', html)
        self.assertIn('white-space:nowrap;direction:ltr;unicode-bidi:isolate', html)
        start = html.index('data-note-atom="licence"')
        atom = html[start:html.index("</span>", start)]
        self.assertIn("creativecommons.org/licenses/by-nc-sa/4.0/", atom)
        for isolate in (LRI, "\u2067", "\u202a", "\u202b", PDI):
            self.assertNotIn(isolate, atom)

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
        # The record the probe writes has to carry `kept`. Split on the record itself rather
        # than on the first mention of "data-probe": a comment that names the attribute moved
        # that split earlier and made this assertion read the listener instead of the record.
        self.assertIn("kept", js.split("setAttribute('data-probe', JSON.stringify({")[1].split("}))")[0])

    def test_a_run_that_does_not_fit_is_put_back_breakable(self):
        js = render.PROBE_JS
        self.assertIn("if (!fits) b.style.whiteSpace = 'normal';", js)

    def test_the_probe_version_moved_with_the_check(self):
        # Cards rendered before this probe never had a run measured; a stale probe
        # number would let them pass on a check that did not exist yet. It is 9
        # because the head invariant replaced the one-line proxy: a probe record
        # written at 8 carries headLines without the rects and the row the invariant
        # reads, so a card cached at 8 has to be rendered again for this check.
        self.assertEqual(render.PROBE_VERSION, 9)


if __name__ == "__main__":
    unittest.main()


class TheBidiBaselineAllowsOnlyWhatTheFilmCarries(unittest.TestCase):
    """A served film's findings are known; a new one fails, and a film-less spec refuses.

    On 20 Dec 294 served specs could not be rebuilt at all, because the bidi gate
    refuses before the cards and the defect it names lives in the audio, where no
    spec edit can reach it. The allowance is a file, not a switch: what the film
    already carries is recorded by page, scene and rule, so a finding that is not in
    it still fails.
    """

    def setUp(self):
        from scripts.video import bidi_baseline
        self.mod = bidi_baseline

    def spec(self, byline_scene, page):
        return {"provenance": {"page": page},
                "scenes": [{"id": byline_scene, "template": "section",
                            "narration": "والتفصيل في الصفحة التالية. ثم نعود."}]}

    def test_a_recorded_finding_on_a_served_page_is_allowed(self):
        problems = ["kinney-aws-p03: narration opens on a bare waw 'وأبقِ توثيق AWS'. The waw"]
        base = {"specs": {"/book/kinney/aws/index/": [self.mod.key(problems[0])]}}
        allowed, new, stale = self.mod.judge("/book/kinney/aws/index/", problems, base, True)
        self.assertEqual(len(allowed), 1)
        self.assertEqual(new, [])
        self.assertEqual(stale, [])

    def test_a_finding_that_is_not_recorded_fails_even_on_a_served_page(self):
        problems = ["kinney-aws-p02: narration opens on a bare waw 'والتفصيل'. The waw"]
        base = {"specs": {"/book/kinney/aws/index/": []}}
        allowed, new, stale = self.mod.judge("/book/kinney/aws/index/", problems, base, True)
        self.assertEqual(allowed, [])
        self.assertEqual(len(new), 1)

    def test_a_page_with_no_film_refuses_every_finding(self):
        problems = ["x-p01: narration opens on a bare waw 'والتفصيل'. The waw"]
        base = {"specs": {"/book/x/y/index/": [self.mod.key(problems[0])]}}
        allowed, new, stale = self.mod.judge("/book/x/y/index/", problems, base, False)
        self.assertEqual(allowed, [])
        self.assertEqual(len(new), 1)
        self.assertEqual(stale, [])

    def test_a_finding_that_has_been_fixed_is_reported_stale(self):
        recorded = self.mod.key("x-p01: narration opens on a bare waw 'والتفصيل'. The waw")
        base = {"specs": {"/book/kinney/aws/index/": [recorded]}}
        allowed, new, stale = self.mod.judge("/book/kinney/aws/index/", [], base, True)
        self.assertEqual((allowed, new), ([], []))
        self.assertEqual(len(stale), 1)

    def test_the_recorded_counts_agree_with_the_recorded_entries(self):
        """The per-book numbers are the file's audit trail, so they cannot drift."""
        base = self.mod.load()
        counted = {}
        for route, entries in (base.get("specs") or {}).items():
            counted[self.mod.book_of(route)] = counted.get(self.mod.book_of(route), 0) + len(entries)
        self.assertEqual(base.get("counts_by_book"), counted)

    def test_the_aws_page_records_the_four_findings_its_film_carries(self):
        base = self.mod.load()
        recorded = base["specs"]["/book/kinney/aws/index/"]
        self.assertEqual(sorted(e["scene"] for e in recorded),
                         ["kinney-aws-p03", "kinney-aws-p05", "kinney-aws-p06", "kinney-aws-p08"])
        self.assertEqual({e["rule"] for e in recorded}, {"narration_waw"})
