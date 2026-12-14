#!/usr/bin/env python3
"""Every static path the video map names must be a file this repo ships.

check-links.mjs catches this only after a full build, and only for pages that
happened to render the reference; a push then fails in CI after the deploy step
is already skipped. The map is the contract, so the check is made against the
map: any value that starts with a slash is a path under static/, and the file
must exist there and be non-empty.

Read only. Nothing here builds or edits anything.

Usage: python3 scripts/video/check_media_present.py [--quiet]
"""
import argparse
import json
import os
import sys

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
MAP = os.path.join(REPO, "src", "lib", "video-map.json")


def walk(node, path=""):
    if isinstance(node, dict):
        for key, value in node.items():
            yield from walk(value, f"{path}/{key}")
    elif isinstance(node, list):
        for index, value in enumerate(node):
            yield from walk(value, f"{path}[{index}]")
    elif isinstance(node, str):
        yield path, node


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--quiet", action="store_true")
    args = ap.parse_args(argv)

    with open(MAP, encoding="utf-8") as handle:
        data = json.load(handle)

    checked = 0
    problems = []
    for where, value in walk(data):
        if not value.startswith("/") or value.startswith("//"):
            continue
        checked += 1
        target = os.path.join(REPO, "static", value.lstrip("/"))
        if not os.path.exists(target):
            problems.append((where, value, "missing"))
        elif os.path.getsize(target) == 0:
            problems.append((where, value, "empty"))

    for where, value, why in problems:
        print(f"{why.upper()} {where} -> {value}")
    print(f"{len(problems)} problem(s); {checked} static path(s) named by the map, "
          f"{checked - len(problems)} present")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
