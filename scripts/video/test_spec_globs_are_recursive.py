"""No loader may glob the spec tree one level deep.

video/specs/mooc/part-4/1-vscode.json sits at depth three, and it is the only spec on the
tree that does. Eight gates globbed `video/specs/*/*.json`, so none of them ever read it,
and every count they printed said the tree was covered. The first run after they were
made recursive found a real defect in that file - a closing card that prints no
ShareAlike statement - which had been invisible for as long as the file had been there.

A one-level glob is the same defect as a grep that cannot express its pattern and a
census that reads the wrong column: coverage that exists on paper and not in the gate. So
this test reads the scripts rather than the specs: any glob line that names the spec tree
with one directory level of stars, and does not ask for recursion, fails.

Run from the repo root: python3 -m unittest scripts.video.test_spec_globs_are_recursive
"""

import glob
import os
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SCRIPTS = os.path.join(ROOT, "scripts")

# The two shapes a one-level glob of the spec tree takes in this tree:
#   os.path.join(REPO, "video/specs/*/*.json")        - the whole path in one string
#   os.path.join(REPO, "video", "specs", "*", "*.json") - one segment per argument
ONE_STRING = 'specs/*/*.json'
ONE_SEGMENTS = ('"*", "*.json"', "'*', '*.json'", '"*",\n            "*.json"')


def offender_lines(text):
    out = []
    for number, line in enumerate(text.splitlines(), 1):
        if "specs" not in line and "args.specs" not in line:
            continue
        if "*.json" not in line or "glob" not in line:
            continue
        if line.lstrip().startswith("#"):
            continue
        if "recursive=True" in line or "recursive = True" in line or "**" in line:
            continue
        if ONE_STRING in line or any(seg in line for seg in ONE_SEGMENTS):
            out.append(number)
    return out


def script_paths():
    out = []
    for pattern in ("*.py", "*.mjs"):
        out.extend(glob.glob(os.path.join(SCRIPTS, "**", pattern), recursive=True))
    return out


class SpecGlobs(unittest.TestCase):
    def test_the_detector_catches_both_one_level_shapes(self):
        # The detector is the thing under test as much as the scripts are: a pattern that
        # silently matches nothing reports a clean tree, which is how the gates got here.
        old = ['for path in sorted(glob.glob(os.path.join(REPO, "video/specs/*/*.json"))):',
               "for p in glob.glob(os.path.join(REPO, 'video', 'specs', '*', '*.json')):",
               'for path in sorted(glob.glob(os.path.join(args.specs, "*", "*.json"))):']
        for line in old:
            self.assertEqual(offender_lines(line), [1], "missed: %s" % line)
        new = ['for path in sorted(glob.glob(os.path.join(REPO, "video/specs/**/*.json"), recursive=True)):',
               'for p in glob.glob(os.path.join(REPO, "video", "specs", "**", "*.json"), recursive=True):']
        for line in new:
            self.assertEqual(offender_lines(line), [], "false positive: %s" % line)

    def test_no_script_globs_the_spec_tree_one_level_deep(self):
        offenders = []
        for path in script_paths():
            if os.path.basename(path) == os.path.basename(__file__):
                continue
            with open(path, encoding="utf-8", errors="replace") as fh:
                text = fh.read()
            for number in offender_lines(text):
                offenders.append("%s:%d" % (os.path.relpath(path, ROOT), number))
        self.assertEqual(offenders, [],
                         "these glob the spec tree one level and cannot see a nested spec: %s"
                         % ", ".join(offenders))

    def test_the_nested_spec_is_actually_there(self):
        nested = os.path.join(ROOT, "video", "specs", "mooc", "part-4", "1-vscode.json")
        self.assertTrue(os.path.exists(nested),
                        "the depth-three spec moved; if it moved to the flat convention this "
                        "test and the comment above it are stale, not wrong")
