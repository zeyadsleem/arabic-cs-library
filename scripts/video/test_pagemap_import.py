"""check_spec must import in both the forms it is used in, not only the one that runs locally.

On 18 Dec, 0020 moved the page-to-row rule into pagemap.py and put `import pagemap` above
`sys.path.insert(0, dirname(__file__))`. Run as a script - `python3 scripts/video/check_spec.py`,
which is how the chain calls the gate, and how everyone tried it - that works, because Python
puts the script's own directory on sys.path. Imported as a package module, which is what
scripts/check-spec-pages.py does through check_spec_against_film, it fails:

    File "scripts/video/check_spec.py", line 39, in <module>
        import pagemap
    ModuleNotFoundError: No module named 'pagemap'

So the chain went red on a step that the local trial never ran, and the fault was invisible to
the form the author was testing. These cases pin both forms, each in a fresh interpreter with a
known environment, so an import that only works one way fails here instead of in CI.

Run from the repo root: python3 -m unittest scripts.video.test_pagemap_import
"""
import os
import subprocess
import sys
import unittest

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
VIDEO = os.path.join(REPO, "scripts", "video")


def run(args, env_extra=None, drop_pythonpath=True):
    env = dict(os.environ)
    if drop_pythonpath:
        env.pop("PYTHONPATH", None)
    env.update(env_extra or {})
    return subprocess.run([sys.executable] + args, cwd=REPO, capture_output=True, text=True, env=env)


class BothImportForms(unittest.TestCase):
    def test_imported_as_a_package_module_the_way_check_spec_pages_does(self):
        """The form that shipped red: no PYTHONPATH, cwd is the repo root.

        The probe is the consumer, not a symbol picked from check_spec: on 19 Dec the
        byline rewrite deleted strict_base() from check_spec and this test was moved to
        another of its symbols, so it passed while check_spec_against_film still imported
        the deleted name and the chain died on ImportError. Importing the consumer asks
        the question the test exists for - can the module that imports check_spec still
        import? - and it cannot be satisfied by choosing a different symbol.
        """
        res = run(["-c", "from scripts.video import check_spec_against_film; print('ok')"])
        self.assertEqual(res.returncode, 0, res.stderr)

    def test_the_consumer_runs_as_a_script_the_way_the_chain_calls_it(self):
        """check_spec_against_film is a chain step (check:spec-artefact); it must import there."""
        res = run([os.path.join(VIDEO, "check_spec_against_film.py"), "--help"])
        self.assertEqual(res.returncode, 0, res.stderr)

    def test_run_as_a_script_the_way_the_chain_calls_the_gate(self):
        """The form that always worked: the script's own directory is sys.path[0]."""
        res = run([os.path.join(VIDEO, "check_spec.py"), "--help"])
        self.assertEqual(res.returncode, 0, res.stderr)

    def test_imported_with_the_video_directory_on_the_path(self):
        """The form the suite uses: PYTHONPATH=scripts/video, bare `import check_spec`."""
        res = run(["-c", "import check_spec; print('ok')"], env_extra={"PYTHONPATH": VIDEO},
                  drop_pythonpath=False)
        self.assertEqual(res.returncode, 0, res.stderr)

    def test_the_queue_imports_the_same_helper(self):
        """spec_queue is the other caller, and it must not grow its own copy again."""
        res = run([os.path.join(VIDEO, "spec_queue.py"), "--limit", "1"])
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertIn("already have their row", res.stdout)

    def test_the_gate_and_the_queue_resolve_the_same_page(self):
        """One rule, two callers: a published page is wired for both, and neither disagrees."""
        code = (
            "import sys; sys.path.insert(0, %r)\n" % VIDEO
            + "import pagemap, spec_queue\n"
            + "rows = pagemap.load_rows()\n"
            + "page = 'content/sicp/c3-modularity-objects-and-state--3-5.md'\n"
            + "assert pagemap.row_for_page(page, rows), 'the gate cannot see a published row'\n"
            # build_queue has grown twice (it now returns queued, no_page, wired, carded,
            # excluded), so index it rather than unpacking. A page is wired either by its
            # own row or by its book's landing-page card, and either answer counts as
            # wired; what must never happen is the queue calling a published page work
            # outstanding.
            + "lists = spec_queue.build_queue()\n"
            + "queued = lists[0]\n"
            + "elsewhere = lists[2] + lists[3]\n"
            + "assert not [e for e in queued if e['page'] == page], 'the queue calls it unpublished'\n"
            + "assert [e for e in elsewhere if e['page'] == page], 'the queue lists it nowhere as wired'\n"
            + "print('agree')\n"
        )
        res = run(["-c", code])
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertIn("agree", res.stdout)


if __name__ == "__main__":
    unittest.main()
