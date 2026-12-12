# -*- coding: utf-8 -*-
"""Moved on 2026-12-12: provenance.py lives in scripts/video/ now.

Forwarder for old command lines; the implementation is
scripts/video/provenance.py.
"""

import pathlib
import runpy
import sys

TARGET = pathlib.Path(__file__).resolve().parents[2] / "scripts" / "video" / "provenance.py"
sys.argv[0] = str(TARGET)
runpy.run_path(str(TARGET), run_name="__main__")
