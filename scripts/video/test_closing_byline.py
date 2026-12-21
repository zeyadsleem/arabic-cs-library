"""A closing card must name the chapter it hands forward to, and hand forward to that chapter.

Two defects the ostep cards carried, both invisible to every other gate:

- The byline named the destination chapter with words that page does not use.
  استخدام الأقفال reads fine on the card and points at a page titled
  بنى بيانات متزامنة قائمة على الأقفال.
- The card pointed at a chapter other than the one its running head names: the
  events card printed chapter 33 and pointed at chapter 35.

A shortening is allowed, so the byline is compared by stem and in order. The
pairs below are the argument for that: شرط against شرطي and بالاقفال against اقفال
are one stem at two lengths, while استخدام الأقفال shares no stem with the title.

Run from the repo root: python3 -m unittest scripts.video.test_closing_lines
"""

import json
import os
import unittest

from scripts.video import qc


def qc_sections():
    return os.path.join('src', 'lib', 'generated', 'sections')

CV_TITLE = "Chapter 30 Condition Variables (الفصل 30: المتغيّرات الشرطية)"
LOCKS_USAGE_TITLE = ("Chapter 29 Lock-based Concurrent Data Structures "
                     "(الفصل 29: بنى بيانات متزامنة قائمة على الأقفال)")


def closing_card(byline, url, head="Chapter 30 · Condition Variables"):
    return {"head_right": head,
            "scenes": [{"id": "close", "template": "closing",
                        "title": "المتغيّرات الشرطية", "title_en": "Condition Variables",
                        "byline": byline, "url": url}]}


class ClosingBylines(unittest.TestCase):
    def byline_problems(self, byline, url, title, head="Chapter 30 · Condition Variables"):
        return qc.gate_closing_byline(closing_card(byline, url, head), {qc.page_key(url): title})

    def test_a_shortened_byline_passes(self):
        found = self.byline_problems("الفصل الحادي والثلاثون · متغيّرات الشرط",
                                     "/book/ostep/threads-cv/index/", CV_TITLE)
        self.assertEqual(found, [])

    def test_a_byline_carrying_a_preposition_passes(self):
        found = self.byline_problems("الفصل التاسع والعشرون · بنى بيانات متزامنة بالأقفال",
                                     "/book/ostep/threads-locks-usage/index/", LOCKS_USAGE_TITLE)
        self.assertEqual(found, [])

    def test_a_byline_naming_something_else_fails(self):
        found = self.byline_problems("الفصل التاسع والعشرون · استخدام الأقفال",
                                     "/book/ostep/threads-locks-usage/index/", LOCKS_USAGE_TITLE)
        self.assertEqual(len(found), 1)
        self.assertIn("close", found[0])
        self.assertIn("استخدام الأقفال", found[0])

    def test_the_same_name_in_both_passes(self):
        found = self.byline_problems("الفصل الحادي والثلاثون · الإشارات",
                                     "/book/ostep/threads-sema/index/",
                                     "Chapter 31 Semaphores (الفصل 31: الإشارات)")
        self.assertEqual(found, [])

    def test_a_title_that_carries_the_name_inside_latin_text_passes(self):
        found = self.byline_problems("الفصل الثامن والعشرون · الأقفال",
                                     "/book/ostep/threads-locks/index/",
                                     "Chapter 28 Locks (الفصل 28: الأقفال)")
        self.assertEqual(found, [])

    def test_a_latin_byline_for_a_page_with_no_arabic_title_passes(self):
        # /book/hono/agents/cli/ has no Arabic title in the book source, so the card
        # carries the page's own Latin string. A byline that is exactly the
        # destination's title, in whatever script, is correct.
        found = self.byline_problems("\u0627\u0644\u0641\u0635\u0644 \u0627\u0644\u062b\u0627\u0645\u0646 \u00b7 Hono CLI",
                                     "/book/hono/agents/cli/", "Hono CLI")
        self.assertEqual(found, [])

    def test_a_descriptive_byline_is_not_a_chapter_byline(self):
        # Cards in other books put a sentence in the field. They are not claiming
        # to carry the destination's name, so this gate leaves them alone.
        found = self.byline_problems("القسم التالي: الحالة في الخادم",
                                     "/book/backend-first-principles/auth/index/",
                                     "Cookies, stateful and stateless auth (ملفات الارتباط)")
        self.assertEqual(found, [])


class ClosingChapterNumbers(unittest.TestCase):
    def drift(self, head, url, title):
        spec = closing_card("الفصل الخامس والثلاثون · حوار حول الاستمرارية", url, head)
        return qc.gate_closing_chapter(spec, {qc.page_key(url): title})

    def test_a_card_pointing_past_the_next_chapter_fails(self):
        found = self.drift("Chapter 33 · Event-based Concurrency",
                           "/book/ostep/dialogue-persistence/index/",
                           "Chapter 35 A Dialogue on Persistence (الفصل 35: حوار حول الاستمرارية)")
        self.assertEqual(len(found), 1)
        self.assertIn("chapter 33", found[0])
        self.assertIn("chapter 35", found[0])

    def test_a_card_pointing_at_the_next_chapter_passes(self):
        found = self.drift("Chapter 22 · Beyond Physical Memory: Policies",
                           "/book/ostep/vm-complete/index/",
                           "Chapter 23 Complete Virtual Memory Systems (الفصل 23: أنظمة ذاكرة)")
        self.assertEqual(found, [])

    def test_a_multi_video_chapter_closes_onto_its_own_next_part(self):
        found = self.drift("Chapter 10 · part 1 of 3",
                           "/book/mathematics-for-cs/ch10-directed-graphs/sec-partial-orders/",
                           "Chapter 10 Partial orders (الفصل 10: الترتيبات)")
        self.assertEqual(found, [])

    def test_a_destination_with_no_number_is_unchecked_not_clean(self):
        url = "/book/500-lines/ci/index/"
        spec = closing_card("الفيديو الثاني · نظام تكامل مستمر", url, "Chapter 1 · Block code")
        titles = {qc.page_key(url): "What is a Continuous Integration System? (نظام تكامل مستمر)"}
        self.assertEqual(qc.gate_closing_chapter(spec, titles), [])
        self.assertEqual(qc.closing_chapter_coverage(spec, titles), (0, 1))

    def test_a_card_with_no_chapter_number_in_its_head_is_unchecked(self):
        url = "/book/ostep/threads-cv/index/"
        spec = closing_card("الفصل الثلاثون · المتغيّرات الشرطية", url, "Condition Variables")
        titles = {qc.page_key(url): CV_TITLE}
        self.assertEqual(qc.gate_closing_chapter(spec, titles), [])
        self.assertEqual(qc.closing_chapter_coverage(spec, titles), (0, 1))


class RealSpecs(unittest.TestCase):
    """The two cards the check was written against, as they sit in the repo.

    threads-bugs prints chapter 32 and points at chapter 33: the shape that must
    pass. vm-beyondphys-policy prints chapter 22 and points at chapter 25, two
    chapters further on: the shape that must fail. A constructed pair proves the
    code; these prove the corpus.
    """

    def titles(self, *keys):
        out = {}
        for key in keys:
            p = os.path.join(qc_sections(), '%s__%s--%s.json' % key)
            with open(p, encoding='utf-8') as fh:
                out[key] = json.load(fh).get('title') or ''
        return out

    @unittest.skipUnless(os.path.isdir(qc_sections()), 'no generated sections here')
    def test_the_bugs_card_hands_forward_one_chapter(self):
        spec = json.load(open('video/specs/ostep/threads-bugs.json', encoding='utf-8'))
        titles = self.titles(('ostep', 'threads-events', 'index'))
        self.assertEqual(qc.gate_closing_chapter(spec, titles), [])

    def test_the_policy_card_shape_skips_two_chapters(self):
        # The live spec carried this: a chapter 22 head pointing at the chapter 25
        # dialogue, skipping vm-complete and vm-dialogue. Its 14 Dec rebuild repoints
        # it to chapter 23, so the failing pair is reconstructed here rather than read
        # from the file. A test that loaded the live spec would go green the moment the
        # bug left that file, which is not the same as the check working.
        spec = closing_card("\u0627\u0644\u0641\u0635\u0644 \u0627\u0644\u062e\u0627\u0645\u0633 \u0648\u0627\u0644\u0639\u0634\u0631\u0648\u0646 \u00b7 \u062d\u0648\u0627\u0631: \u0627\u0644\u062a\u0632\u0627\u0645\u0646",
                            "/book/ostep/dialogue-concurrency/index/",
                            "Chapter 22 \u00b7 Beyond Physical Memory: Policies")
        titles = {qc.page_key("/book/ostep/dialogue-concurrency/index/"):
                  "Chapter 25 Dialogue: Concurrency (\u0627\u0644\u0641\u0635\u0644 25: \u062d\u0648\u0627\u0631: \u0627\u0644\u062a\u0632\u0627\u0645\u0646)"}
        found = qc.gate_closing_chapter(spec, titles)
        self.assertEqual(len(found), 1)
        self.assertIn('chapter 22', found[0])
        self.assertIn('chapter 25', found[0])


class ClosingParts(unittest.TestCase):
    """A part that is not the last one closes inside its own chapter.

    mathematics chapter 15 is three parts. Part 2's card announced chapter 16 and its
    narration said the chapter was over, two minutes before part 3 arrived. The
    destination existed and the byline matched its title, so nothing else saw it.
    """

    def spec(self, head, url, page='content/mathematics-for-cs/ch12-simple-graphs--index.md'):
        return {"head_right": head,
                "provenance": {"page": page},
                "scenes": [{"id": "close", "template": "closing", "url": url}]}

    def test_a_middle_part_closing_onto_its_own_section_passes(self):
        spec = self.spec("Chapter 12 \u00b7 part 1 of 3",
                         "/book/mathematics-for-cs/ch12-simple-graphs/sec-partial-orders/")
        self.assertEqual(qc.gate_closing_part(spec), [])

    def test_a_second_part_closing_onto_its_own_section_passes(self):
        spec = self.spec("Chapter 12 \u00b7 part 2 of 3",
                         "/book/mathematics-for-cs/ch12-simple-graphs/sec-forests-and-trees/")
        self.assertEqual(qc.gate_closing_part(spec), [])

    def test_the_last_part_closing_onto_the_next_chapter_passes(self):
        spec = self.spec("Chapter 12 \u00b7 part 3 of 3",
                         "/book/mathematics-for-cs/ch13-planar-graphs/index/")
        self.assertEqual(qc.gate_closing_part(spec), [])

    def test_a_middle_part_closing_onto_the_next_chapter_fails(self):
        spec = self.spec("Chapter 15 \u00b7 part 2 of 3",
                         "/book/mathematics-for-cs/ch16-generating-functions/index/",
                         'content/mathematics-for-cs/ch15-cardinality-rules--index.md')
        found = qc.gate_closing_part(spec)
        self.assertEqual(len(found), 1)
        self.assertIn('part 2 of 3', found[0])

    def test_the_last_part_closing_inside_its_chapter_fails(self):
        spec = self.spec("Chapter 15 \u00b7 part 3 of 3",
                         "/book/mathematics-for-cs/ch15-cardinality-rules/sec-sums/",
                         'content/mathematics-for-cs/ch15-cardinality-rules--index.md')
        found = qc.gate_closing_part(spec)
        self.assertEqual(len(found), 1)

    def test_a_head_with_no_part_count_is_exempt(self):
        spec = self.spec("Chapter 22 \u00b7 Beyond Physical Memory: Policies",
                         "/book/ostep/vm-complete/index/",
                         'content/ostep/vm-beyondphys-policy--index.md')
        self.assertEqual(qc.gate_closing_part(spec), [])


class ClosingTitles(unittest.TestCase):
    def card(self, title, title_en, url):
        return {"scenes": [{"id": "close", "template": "closing", "title": title,
                            "title_en": title_en, "url": url}]}

    def test_a_title_that_matches_the_page_passes(self):
        url = "/book/ostep/threads-sema/index/"
        spec = self.card("\u0627\u0644\u0625\u0634\u0627\u0631\u0627\u062a", "Semaphores", url)
        titles = {qc.page_key(url): "Chapter 31 Semaphores (\u0627\u0644\u0641\u0635\u0644 31: \u0627\u0644\u0625\u0634\u0627\u0631\u0627\u062a)"}
        self.assertEqual(qc.gate_closing_title(spec, titles), [])

    def test_a_title_naming_something_else_fails_on_both_lines(self):
        url = "/book/mathematics-for-cs/ch12-simple-graphs/sec-forests-and-trees/"
        spec = self.card("\u0627\u0644\u062a\u0643\u0631\u0627\u0631 \u0648\u0627\u0644\u0642\u0633\u0645\u0629",
                         "Repetition and division", url)
        titles = {qc.page_key(url): "15.6 Sequences with Repetitions (\u0627\u0644\u0645\u062a\u062a\u0627\u0644\u064a\u0627\u062a \u0645\u0639 \u0627\u0644\u062a\u0643\u0631\u0627\u0631)"}
        found = qc.gate_closing_title(spec, titles)
        self.assertEqual(len(found), 2)

    def test_a_page_with_no_arabic_title_is_judged_on_latin_only(self):
        url = "/book/hono/api/hono/"
        spec = self.card("\u0627\u0644\u062a\u0637\u0628\u064a\u0642", "App - Hono", url)
        titles = {qc.page_key(url): "App - Hono"}
        self.assertEqual(qc.gate_closing_title(spec, titles), [])


class LicenceLines(unittest.TestCase):
    def card(self, note):
        return {"book": "ostep", "scenes": [{"id": "close", "template": "closing", "note": note}]}

    def test_a_missing_marker_fails_when_the_source_grants_one(self):
        licences = {"ostep": {"marker": "(CC BY-SA 3.0)", "status": "missing marker"}}
        found = qc.gate_licence_line(self.card("Mathematics for Computer Science - Lehman"), licences)
        self.assertEqual(len(found), 1)
        self.assertIn("(CC BY-SA 3.0)", found[0])

    def test_a_marker_the_source_does_not_grant_fails(self):
        licences = {"ostep": {"marker": "", "status": "prints ungranted marker"}}
        found = qc.gate_licence_line(
            self.card("Operating Systems: Three Easy Pieces - Remzi and Andrea Arpaci-Dusseau (CC BY)"),
            licences)
        self.assertEqual(len(found), 1)
        self.assertIn("claims a licence", found[0])

    def test_the_settled_string_passes_for_a_book_with_no_licence(self):
        licences = {"ostep": {"marker": "", "status": "prints ungranted marker"}}
        found = qc.gate_licence_line(
            self.card("Operating Systems: Three Easy Pieces - Remzi and Andrea Arpaci-Dusseau"), licences)
        self.assertEqual(found, [])

    def test_an_unverified_book_is_not_judged(self):
        licences = {"ostep": {"marker": "UNVERIFIED", "status": "licence unverified"}}
        self.assertEqual(qc.gate_licence_line(self.card("whatever"), licences), [])


class CoverageFloor(unittest.TestCase):
    def test_a_drop_fails_and_names_both_numbers(self):
        found = qc.coverage_floor_problem(17, 77)
        self.assertIsNotNone(found)
        self.assertIn('17', found)
        self.assertIn('77', found)

    def test_the_same_count_passes(self):
        self.assertIsNone(qc.coverage_floor_problem(77, 77))

    def test_a_rise_passes(self):
        self.assertIsNone(qc.coverage_floor_problem(80, 77))

    def test_no_recorded_floor_passes(self):
        self.assertIsNone(qc.coverage_floor_problem(17, None))


if __name__ == "__main__":
    unittest.main()


class BylineCarriesTheTitleItself(unittest.TestCase):
    """The promotion fills a missing headline; it does not replace a written one.

    A byline is the destination's own label, and for a book whose labels are the
    titles ("المحاضرة 19: الوراثة (Inheritance)") the byline carries the name too.
    The card used to drop its own headline in that case and draw the whole label -
    chrome and all - at display size: model-fysiek's spec says "عميل DBSchema" and
    the card printed "الفيديو العشرون · عميل DBSchema لـ PostgreSQL" as its title,
    which is not what the film prints. Main's ruling of 20 Dec 2026: 18 of the 39
    films in the re-render wave were in that state, and the promotion serves only a
    spec that has no headline of its own.
    """

    def card(self, **scene):
        from scripts.video import scenes
        base = {"template": "closing", "eyebrow": "التالي", "eyebrow_en": "Next", "title": "الوراثة",
                "title_en": "Inheritance", "id": "t-p01", "note": "x",
                "byline": "المحاضرة 19: الوراثة (Inheritance)", "url": "/x/"}
        base.update(scene)
        return scenes.build(base)

    def test_a_spec_with_its_own_headline_keeps_it_even_when_the_byline_carries_it(self):
        html = self.card()
        self.assertIn("<h1", html)
        self.assertIn("الوراثة", html)
        self.assertIn("المحاضرة 19", html)

    def test_a_spec_with_no_headline_gets_the_byline_in_the_headline_slot(self):
        from scripts.video import scenes
        html = self.card(title="")
        self.assertNotIn("<h1", html)
        self.assertIn("المحاضرة 19", html)
        self.assertIn('font-size:%dpx' % scenes._byline_px(112), html)

    def test_the_flag_no_longer_takes_a_written_headline_away(self):
        html = self.card(byline="القسم ١٩", byline_carries_name=True)
        self.assertIn("<h1", html)
        self.assertIn("القسم ١٩", html)

    def test_an_empty_byline_keeps_the_headline(self):
        html = self.card(byline="")
        self.assertIn("<h1", html)


class KeepHeadlineWhenThePromotionWraps(unittest.TestCase):
    """A promoted byline that wraps puts the card back on its own headline.

    The promotion is a claim about layout, and the byline is often the destination's
    whole name plus a gloss: at display size it wrapped mid-name and printed
    "(Account" alone on a second line, on a card that was the right height and clipped
    nothing, so no gate could see it. The build measures the drawn line with the probe
    and sets `keep_headline`; these tests pin the card's side of that contract, and the
    last two pin that the measurement still exists to be read.
    """

    def card(self, **scene):
        from scripts.video import scenes
        base = {"template": "closing", "eyebrow": "التالي", "eyebrow_en": "Next",
                "title": "إنشاء حساب AWS وتأمينه", "title_en": "Creating and Securing an AWS Account",
                "id": "t-p10", "note": "x", "url": "/book/kinney/aws/creating-and-securing-an-aws-account/",
                "byline": "القسم التالي · إنشاء حساب AWS وتأمينه (Creating and Securing an AWS Account)",
                "title_px": 88}
        base.update(scene)
        return scenes.build(base)

    def byline_size(self, html):
        import re
        # The direction is chosen from the byline's own script now (rtl when it carries Arabic,
        # auto when it does not), so this matches either: what these tests are about is the size
        # the byline is drawn at, and the fixture's byline is Arabic-first so it renders rtl.
        m = re.search(r'<div dir="(?:auto|rtl)" style="font-size:(\d+)px', html)
        self.assertIsNotNone(m, "no byline block in the card")
        return int(m.group(1))

    def test_a_title_less_card_is_promoted_and_measured(self):
        """The wrap guard needs a promoted card; promotion now means no headline."""
        from scripts.video import scenes
        html = self.card(title="")
        self.assertNotIn("<h1", html)
        self.assertEqual(self.byline_size(html), scenes._byline_px(88))

    def test_a_written_headline_is_not_promoted(self):
        html = self.card()
        self.assertIn("<h1", html)
        self.assertEqual(self.byline_size(html), 34)

    def test_keep_headline_puts_the_headline_back(self):
        html = self.card(keep_headline=True)
        self.assertIn("<h1", html)
        self.assertIn("إنشاء حساب AWS وتأمينه", html)

    def test_keep_headline_returns_the_byline_to_its_own_size(self):
        html = self.card(keep_headline=True)
        self.assertEqual(self.byline_size(html), 34)

    def test_the_probe_still_measures_the_promoted_line(self):
        """The build reads `dirAuto`; a probe without it makes the guard a no-op."""
        from scripts.video import render
        self.assertIn('dirAuto', render.PROBE_JS)
        self.assertIn('.zone div[dir="auto"]', render.PROBE_JS)

    def test_the_build_reads_the_measurement(self):
        here = os.path.dirname(os.path.abspath(__file__))
        with open(os.path.join(here, 'build.py'), encoding='utf-8') as fh:
            source = fh.read()
        self.assertIn('"dirAuto"', source)
        self.assertIn('scene["keep_headline"] = True', source)


class PromotedBylineSpeaksInTheCardsDirection(unittest.TestCase):
    """A byline promoted into the headline slot is the card's voice, not a quotation.

    aosabook's closing scenes carry no written title and put the destination's Latin
    name in `byline`. The promotion lifts it into the headline slot; drawn with its own
    direction it resolved LTR and sat at the left margin of a card that is right-aligned
    everywhere else, with the right half of the headline band empty - seen on the
    rendered card, not inferred. A note keeps the opposite rule: it quotes a foreign
    credit and follows its own content.
    """

    def card(self, **scene):
        from scripts.video import scenes
        base = {"template": "closing", "id": "t", "eyebrow": "التالي", "eyebrow_en": "Next",
                "title_en": "", "url": "/book/x/y/index/"}
        base.update(scene)
        return scenes.build(base)

    def test_a_latin_byline_with_no_title_is_drawn_right_to_left(self):
        html = self.card(title="", byline="Jitsi")
        line = [l for l in html.splitlines() if '>Jitsi<' in l][0]
        self.assertIn('dir="rtl"', line)
        self.assertIn("text-align:right", line)

    def test_an_arabic_byline_with_no_title_stays_right_to_left(self):
        html = self.card(title="", byline="إطار عمل الواجهات")
        line = [l for l in html.splitlines() if 'إطار عمل الواجهات' in l][0]
        self.assertIn('dir="rtl"', line)

    def test_a_byline_under_a_written_title_keeps_its_own_direction(self):
        html = self.card(title="العميل", byline="Better Auth — Bereket Engida")
        line = [l for l in html.splitlines() if 'Bereket' in l][0]
        self.assertNotIn('dir="rtl"', line)
        self.assertNotIn("text-align:right", line)
