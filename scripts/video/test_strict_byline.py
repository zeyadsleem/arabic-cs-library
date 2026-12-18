"""The byline gate's own decision, proved on a deliberately broken spec.

main's ruling of 15 Dec: a byline finding is fatal for the specs a bundle touches
and a report for the rest of the tree. Everything that ruling protects rests on one
function - strict_bylines - deciding which specs are "touched", and until now that
was proved only by use: a real patch moved seven bylines and the chain went red.
That is a good proof but not a repeatable one, so this is the fixture.

Two cases, both in a throwaway git repository, so neither the real tree nor its
history is touched:

  * a spec whose closing byline moved between the base and HEAD is returned, which
    is the case that makes the chain refuse a build;
  * a spec whose note moved and whose byline did not is not returned, which is the
    rule that keeps an attribution fix from carrying a re-cut with it.

Run from the repo root: python3 -m unittest scripts.video.test_strict_byline
"""

import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

from scripts.video import check_spec


SPEC = "video/specs/demo/demo.json"


def spec(byline, note="note one"):
    return {
        "id": "demo",
        "scenes": [
            {"id": "demo-p01", "template": "card", "narration": "one"},
            {"id": "demo-p02", "template": "closing", "byline": byline,
             "title": "t", "title_en": "T", "url": "/book/demo/x/", "note": note},
        ],
        "provenance": {"page": "content/demo/x.md"},
    }


class StrictByline(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.TemporaryDirectory()
        self.root = self.dir.name
        os.makedirs(os.path.join(self.root, "video/specs/demo"))
        subprocess.run(["git", "init", "--quiet"], cwd=self.root, check=True)
        self.write(spec("القسم ١٫١"))
        self.base = self.commit("base")

    def tearDown(self):
        self.dir.cleanup()

    def write(self, data):
        with open(os.path.join(self.root, SPEC), "w", encoding="utf-8") as handle:
            json.dump(data, handle, ensure_ascii=False, indent=2)

    def commit(self, message):
        env = dict(os.environ, GIT_AUTHOR_NAME="fixture", GIT_AUTHOR_EMAIL="f@x",
                   GIT_COMMITTER_NAME="fixture", GIT_COMMITTER_EMAIL="f@x")
        subprocess.run(["git", "add", "-A"], cwd=self.root, check=True, env=env)
        subprocess.run(["git", "commit", "-m", message, "--quiet"], cwd=self.root,
                       check=True, env=env)
        return subprocess.run(["git", "rev-parse", "HEAD"], cwd=self.root, check=True,
                              capture_output=True, text=True).stdout.strip()

    def strict_set(self):
        here = os.getcwd()
        os.chdir(self.root)
        try:
            return check_spec.strict_bylines(self.base)
        finally:
            os.chdir(here)

    def test_a_moved_byline_is_strict(self):
        self.write(spec("القسم ١٫٢"))
        self.commit("the byline now names the wrong page")
        self.assertEqual(self.strict_set(), {SPEC},
                         "a spec whose byline moved in the diff must be judged strictly")

    def test_a_moved_note_is_not_strict(self):
        self.write(spec("القسم ١٫١", note="note two"))
        self.commit("an attribution fix")
        self.assertEqual(self.strict_set(), set(),
                         "a spec whose byline did not move must stay a report")


def diff_requires_fixture():
    """Use the same deployed source tip the content chain makes reachable."""
    root = Path(__file__).resolve().parents[2]
    try:
        tip = json.loads((root / "deploy/last-deployed.json").read_text(encoding="utf-8"))["source_tip"]
        if not isinstance(tip, str) or not tip:
            raise ValueError("missing source_tip")
        result = subprocess.run(
            ["git", "diff", "--quiet", f"{tip}^{{commit}}", "HEAD", "--", "scripts/video/", "video/specs/"],
            cwd=root, check=False,
        )
    except (OSError, ValueError, KeyError, TypeError) as exc:
        print(f"strict-byline fixture: cannot read the deployed base: {exc}", file=sys.stderr)
        return 2
    if result.returncode == 0:
        print("strict-byline fixture: skipped (no committed changes in scripts/video/ or video/specs/)")
    elif result.returncode == 1:
        print("strict-byline fixture: running (scripts/video/ or video/specs/ changed)", flush=True)
    else:
        print("strict-byline fixture: git could not compare the deployed base with HEAD", file=sys.stderr)
        return 2
    return result.returncode


if __name__ == "__main__":
    if sys.argv[1:] == ["--changed"]:
        decision = diff_requires_fixture()
        if decision != 1:
            sys.exit(decision)
        unittest.main(argv=[sys.argv[0]])
    else:
        unittest.main()
