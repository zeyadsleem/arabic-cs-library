# -*- coding: utf-8 -*-
"""What a test module needs from the machine, and a loud skip when it is absent.

CI runs on a runner with neither ffmpeg nor Pillow. Until the flip of the `content`
chain those tests were failing on every run and nobody could see it, because the
chain's exit code was discarded; now that it blocks, the failures are visible - and
a test that cannot run must say so rather than either failing for a missing
dependency or vanishing quietly.

So a module calls guard() at the end of its file. When a dependency is absent it
prints one line naming the module, the dependency and how many tests it took out,
and marks each TestCase skipped. A silent skip is the defect this whole day was
about; a skip that prints its count and its reason is a report.

The count is why the call sits at the end of the file: by then every class is
defined, so the number is the number of tests that would have run.
"""
from __future__ import annotations

import importlib.util
import os
import shutil
import sys
import unittest


def missing(*needs):
    """The subset of `needs` this machine does not have.

    "ffmpeg" and "chrome" are programs on PATH; anything else is a Python module.
    """
    out = []
    for need in needs:
        if need == "ffmpeg":
            if not shutil.which("ffmpeg"):
                out.append("ffmpeg")
        elif need == "chrome":
            if not (shutil.which(os.environ.get("CHROME", "google-chrome"))):
                out.append("chrome")
        elif importlib.util.find_spec(need) is None:
            out.append(need)
    return out


def _cases(namespace):
    """The TestCase classes this module defines, never the base class it imported."""
    return [v for v in list(namespace.values())
            if isinstance(v, type) and issubclass(v, unittest.TestCase)
            and v is not unittest.TestCase]


def count_tests(namespace):
    """How many test methods this module defines, across every TestCase in it."""
    return sum(sum(1 for name in dir(cls) if name.startswith("test"))
               for cls in _cases(namespace))


def guard(module_name, needs, namespace):
    """Skip this module when a dependency is absent, loudly, naming the count."""
    absent = missing(*needs)
    if not absent:
        return
    total = count_tests(namespace)
    print("test-deps: %s: %d test(s) do not run here - %s not on this runner"
          % (module_name.split(".")[-1], total, " and ".join(absent)),
          file=sys.stderr, flush=True)
    reason = "%s not on this runner" % " and ".join(absent)
    # Decorating each class rather than raising at import: a module-level SkipTest
    # escapes unittest's loader as a traceback, which reads as a broken module - the
    # opposite of a skip that says why.
    for cls in _cases(namespace):
        unittest.skip(reason)(cls)
