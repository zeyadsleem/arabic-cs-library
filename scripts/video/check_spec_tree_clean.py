#!/usr/bin/env python3
"""Refuse to let a build leave specs rewritten in the working tree.

`pnpm content` composes a card's note and writes its in-memory spec back over the source
file. On 20 Dec 2026 a content run was killed part-way and left 50 go-tasker specs
overwritten - notes of 133 characters in the file, 269 written back - and a commit made
after that would have carried silent spec edits no gate can catch, because a spec that
agrees with the build always passes.

    python3 scripts/video/check_spec_tree_clean.py --snapshot   # before the build
    python3 scripts/video/check_spec_tree_clean.py              # after it

The set of dirty spec files is recorded before the build and compared after. A file that was
already dirty before is the author's own edit and is left alone; a file that became dirty
during the build is named and the run fails. Run the restore it prints, read the build's own
error first, and fix the caller that wrote where it should not have.
"""
from __future__ import annotations

import argparse
import os
import subprocess
import sys

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SNAPSHOT = os.path.join(REPO, "video", ".spec-tree-before-build.txt")


def dirty_specs():
    out = subprocess.run(["git", "-C", REPO, "status", "--porcelain", "--", "video/specs"],
                         capture_output=True, text=True)
    if out.returncode != 0:
        return None
    return sorted(line[3:].strip() for line in out.stdout.splitlines() if line.strip())


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--snapshot", action="store_true")
    args = ap.parse_args(argv)

    current = dirty_specs()
    if current is None:
        print("spec-tree: not a git checkout; nothing to compare", flush=True)
        return 0
    if args.snapshot:
        with open(SNAPSHOT, "w", encoding="utf-8") as fh:
            fh.write("\n".join(current) + ("\n" if current else ""))
        print("spec-tree: %d spec file(s) already modified before the build" % len(current),
              flush=True)
        return 0
    if not os.path.exists(SNAPSHOT):
        print("spec-tree: no snapshot; run with --snapshot before the build", flush=True)
        return 0
    before = set(open(SNAPSHOT, encoding="utf-8").read().split())
    new = [p for p in current if p not in before]
    if not new:
        print("spec-tree: the build left no spec file modified", flush=True)
        os.unlink(SNAPSHOT)
        return 0
    print("spec-tree: FAIL - the build rewrote %d spec file(s) in place:" % len(new), flush=True)
    for path in new[:40]:
        print("  %s" % path, flush=True)
    if len(new) > 40:
        print("  ... and %d more" % (len(new) - 40), flush=True)
    print("spec-tree: restore them, then fix the caller that wrote them:\n"
          "  git checkout -- video/specs", flush=True)
    return 1


if __name__ == "__main__":
    sys.exit(main())
