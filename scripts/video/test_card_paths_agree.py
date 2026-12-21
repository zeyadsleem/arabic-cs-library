"""A re-cut card and a freshly built card are the same card.

Run from the repo root: python3 -m unittest scripts.video.test_card_paths_agree

Two code paths draw a closing card from the same spec: `build.py` builds the scene
and lets `scenes` compose the note, and `replace_closing.py` re-cuts a card onto a
film whose clips are gone. The re-cut path used to pass the note through
`qc.card_note` first, which wraps the licence in directional isolates and turns its
spaces into no-break spaces - so the two paths drew different cards from the same
spec and nothing compared them. That is why a correct fix to the note composition
changed nothing on a re-cut and looked like a cache problem.

The property is that the card is invariant to the preprocessing: whatever a caller
does to the note on the way in, the card a reader sees is the one the spec describes.
"""

import csv
import json
import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import qc  # noqa: E402
import replace_closing  # noqa: E402
import scenes  # noqa: E402

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

# One ShareAlike card with the translation marker, one whose note carries the licence
# sentence without the marker, and one whose book states no licence at all.
SPECS = [
    "video/specs/devops-roadmap/foundations--module-03.json",
    "video/specs/hello-algo/chapter_data_structure--index.json",
    "video/specs/kinney/figma--variants.json",
]


class TheRecutCardIsTheBuiltCard(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.licences = qc.load_licences()

    def closing_scene(self, relative):
        with open(os.path.join(REPO, relative), encoding="utf-8") as handle:
            spec = json.load(handle)
        for scene in reversed(spec.get("scenes") or []):
            if scene.get("template") == "closing":
                return spec.get("book"), dict(scene)
        raise AssertionError("no closing scene in %s" % relative)

    def test_the_card_is_the_same_through_the_recut_path(self):
        for relative in SPECS:
            book, scene = self.closing_scene(relative)
            with self.subTest(spec=relative):
                fresh = scenes.build(dict(scene))
                recut = scenes.build(dict(scene, note=replace_closing.note_for_card(scene)))
                self.assertEqual(fresh, recut,
                                 "the re-cut path draws a different card from the same spec")
