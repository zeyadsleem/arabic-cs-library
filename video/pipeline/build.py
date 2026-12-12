# -*- coding: utf-8 -*-
"""Moved on 2026-12-12: the pipeline lives in scripts/video/ now.

This file exists so a command line written against the old path keeps working.
It runs the real build.py from its new home; nothing is implemented here.
"""

import pathlib
import runpy
import sys

TARGET = pathlib.Path(__file__).resolve().parents[2] / "scripts" / "video" / "build.py"
sys.argv[0] = str(TARGET)
runpy.run_path(str(TARGET), run_name="__main__")
