"""The closing note names its licence once, and its marker stands apart.

Run from the repo root: python3 -m unittest scripts.video.test_note_licence_line

Rendered with Chrome, because both faults are properties of the drawn line and
neither is visible in the string the spec carries:

  once    a book whose note states the translation's licence prints the licence id
          twice - the source's bracketed terms group on the credit line and the
          sentence's own "مرخّصة بـ CC BY-SA 4.0" one line below. devops-roadmap's
          card read "(CC BY-SA 4.0)" and then "CC BY-SA 4.0" again.
  apart   the marker "الترجمة العربية" and the sentence were joined with a run of
          no-break spaces, which is a gap and not a separator: the card printed
          "الترجمة العربية  هذه الترجمة مرخّصة بـ ..." and the marker read as the
          sentence's opening words.

The fixtures are the real notes from two books, one of each shape: devops-roadmap
carries the marker, hello-algo does not.
"""

import os
import re
import sys
import tempfile
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import render  # noqa: E402
import scenes  # noqa: E402
import theme  # noqa: E402

MARKER = "الترجمة العربية"
SENTENCE = "هذه الترجمة"

FIXTURES = {
    # devops-roadmap module-03's own note: marker, licence id twice, then the URI
    "marker": ("خارطة طريق DevOps الديناميكية — DevOps Hive (CC BY-SA 4.0) · الترجمة العربية · "
               "creativecommons.org/licenses/by-sa/4.0 · هذه الترجمة مرخّصة بـ CC BY-SA 4.0",
               "CC BY-SA 4.0"),
    # hello-algo chapter_data_structure's own note: no marker, licence id twice
    "no-marker": ("Hello Algo — krahets (CC BY-NC-SA 4.0) · "
                  "creativecommons.org/licenses/by-nc-sa/4.0 · هذه الترجمة مرخّصة بـ CC BY-NC-SA 4.0",
                  "CC BY-NC-SA 4.0"),
}

CARD = {"template": "closing", "id": "probe-licence-line", "title": "التوسّع: بناء القشرة",
        "title_en": "Expand: constructing a shell", "byline": "الوحدة الرابعة · التوسّع - بناء القشرة",
        "url": "/book/devops-roadmap/foundations/module-04/", "title_px": 88}


def _plain(text):
    return re.sub(r"\s+", " ", (text or "").replace("&nbsp;", " ").replace("\u00a0", " ")).strip()


class TheNoteNamesItsLicenceOnce(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.dir = tempfile.mkdtemp()
        cls.blocks = {}
        for name, (note, _) in FIXTURES.items():
            scene = dict(CARD, note=note)
            body = scenes.build(scene)
            page = theme.page(body, "A", "", "DevOps Roadmap", "Foundations · Module 4")
            png = os.path.join(cls.dir, name + ".png")
            probes = render.render(page, png, cls.dir, name)
            if probes.get("missing_probe"):
                raise AssertionError("the render produced no probe: %s" % probes)
            texts = [_plain(b.get("text")) for b in (probes.get("dirAuto") or [])]
            texts = [t for t in texts if t]
            # The probe reports the note's wrapper as well as the blocks inside it,
            # so a line's words appear twice in the list. Keep the innermost blocks:
            # drop any text that contains another one whole.
            cls.blocks[name] = [t for t in texts
                                if not any(o != t and o in t for o in texts)]

    def test_the_licence_id_prints_once(self):
        for name, (_, licence) in FIXTURES.items():
            text = " ".join(self.blocks[name])
            found = len(re.findall(re.escape(licence), text))
            self.assertEqual(found, 1,
                             "%s: the card prints %r %d times: %r" % (name, licence, found, text))

    def test_the_translation_marker_stands_apart(self):
        blocks = self.blocks["marker"]
        marker = [b for b in blocks if MARKER in b]
        sentence = [b for b in blocks if SENTENCE in b]
        self.assertTrue(marker, "no block carries the marker: %r" % blocks)
        self.assertTrue(sentence, "no block carries the sentence: %r" % blocks)
        for m in marker:
            for s in sentence:
                self.assertNotEqual(m, s,
                                    "the marker and the sentence share one line box: %r" % m)
