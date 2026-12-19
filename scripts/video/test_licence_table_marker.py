"""The licence table's marker pattern, proved on the shapes the tree actually prints.

scripts/check-licences-table.py asks one question of every closing card: does the card
print the licence the row requires? The pattern that answers it has to accept the two
forms the house uses - the bare marker, and the marker followed by where it comes from.
Its first version accepted only the bare form, so all 17 of hono's cards that print
"(MIT · github.com/honojs/hono/blob/main/LICENSE)" read as uncovered. A gate that
reports a credit which is printed is the same defect as one that misses a credit which
is not, and it is the worse one to fix by accident, because the change someone reaches
for is to widen the allowance instead of the pattern.

This is not test_licence_marker.py: that one proves qc.card_note appends a marker only
to a credit that names no licence. This one proves the table gate can see a marker that
is already there.

Run from the repo root: python3 -m unittest scripts.video.test_licence_table_marker
"""

import importlib.util
import os
import unittest

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SCRIPT = os.path.join(REPO, "scripts", "check-licences-table.py")


def load():
    spec = importlib.util.spec_from_file_location("check_licences_table", SCRIPT)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


MARKER = load().MARKER


class MarkerShapes(unittest.TestCase):
    def test_the_bare_marker_is_a_marker(self):
        for note in ("Hono — Yusuke Wada and Hono contributors (MIT)",
                     "Database Design — Adrienne Watt and Nelson Eng (CC BY 4.0)",
                     "Nand2Tetris Part I — Nisan & Schocken (CC BY-NC-SA 3.0)"):
            self.assertTrue(MARKER.search(note), note)

    def test_the_marker_with_its_source_after_a_separator_is_a_marker(self):
        # The shape hono prints, and the one the old pattern read as uncovered.
        self.assertTrue(MARKER.search(
            "Hono — Yusuke Wada and Hono contributors "
            "(MIT · github.com/honojs/hono/blob/main/LICENSE)"))
        self.assertTrue(MARKER.search("(CC BY-SA 4.0, creativecommons.org/licenses/by-sa/4.0)"))
        self.assertTrue(MARKER.search("(MIT - github.com/honojs/hono)"))

    def test_a_longer_name_is_not_the_marker(self):
        # "(MIT License)" is not the string the register requires and no separator follows
        # the id, so it is not the marker. The versioned ids are prefix-matched on purpose
        # and were before this change - "(Apache License 2.0)" carries its version inside
        # the paren - so only the bare forms are exact, and MIT is the one that matters.
        self.assertIsNone(MARKER.search("(MIT License)"))
        self.assertTrue(MARKER.search("(Apache License 2.0)"))

    def test_a_licence_named_in_prose_is_not_a_marker(self):
        self.assertIsNone(MARKER.search("Licensed under the MIT licence, see the repository."))
        self.assertIsNone(MARKER.search("No licence stated."))
        self.assertIsNone(MARKER.search(""))


if __name__ == "__main__":
    unittest.main()
