#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""One claimant per spec, and every claim names a spec that exists.

video/claims.tsv is how two builders avoid filming the same page. Each row is a
spec id, the book, who took it, and when. The file is ordered by the queue, so a
builder's next page is the first unclaimed row of its own run.

What fails the chain:

  claim-unknown-spec    the spec id names no file under video/specs. A claim on a
                        page that does not exist spends a build on nothing.
  claim-two-claimants   one spec id, two different claimants. That is the defect
                        this file exists to stop: the second builder should have
                        moved on.
  claim-malformed       a row without the five columns, or a claimed_at that is
                        not a date.

What it only reports:

  claim-duplicate       the same claimant listed twice for one spec. Harmless, but
                        the file should hold one row per spec.
  claim-already-filmed  the page already has a row in src/lib/video-map.json, so
                        the claim is spent and can be dropped.

Usage:
  python3 scripts/video/check_claims.py [--json]
"""

from __future__ import annotations

import argparse
import glob
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
CLAIMS = os.environ.get("CLAIMS_FILE") or os.path.join(ROOT, "video", "claims.tsv")
MAP = os.environ.get("CLAIMS_MAP") or os.path.join(ROOT, "src", "lib", "video-map.json")
SPECS = os.environ.get("CLAIMS_SPECS") or os.path.join(ROOT, "video", "specs")
DATE = re.compile(r"^\d{4}-\d{2}-\d{2}$")


def read_claims(path):
    rows = []
    with open(path, encoding="utf-8") as fh:
        for n, line in enumerate(fh, 1):
            line = line.rstrip("\n")
            if not line.strip() or line.lstrip().startswith("#"):
                continue
            if line.split("\t")[0] == "spec_id":
                continue
            rows.append((n, line.split("\t")))
    return rows


def spec_ids(directory):
    ids = set()
    for path in glob.glob(os.path.join(directory, "*", "*.json")):
        try:
            with open(path, encoding="utf-8") as fh:
                ids.add(json.load(fh).get("id"))
        except (OSError, ValueError):
            continue
    return ids


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args(argv)

    if not os.path.exists(CLAIMS):
        print(f"claims: no file at {CLAIMS}, nothing to check")
        return 0

    known = spec_ids(SPECS)
    with open(MAP, encoding="utf-8") as fh:
        filmed = set(json.load(fh).get("videos", {}))

    problems, notes = [], []
    seen = {}
    for line_no, cols in read_claims(CLAIMS):
        if len(cols) < 4:
            problems.append({"kind": "claim-malformed", "line": line_no,
                             "detail": f"expected at least four columns, got {len(cols)}"})
            continue
        spec_id, _book, claimant, claimed_at = cols[0], cols[1], cols[2], cols[3]
        if not DATE.match(claimed_at or ""):
            problems.append({"kind": "claim-malformed", "line": line_no,
                             "detail": f"claimed_at {claimed_at!r} is not a date"})
        if spec_id not in known:
            problems.append({"kind": "claim-unknown-spec", "line": line_no,
                             "detail": f"{spec_id} names no spec under video/specs"})
        if spec_id in seen:
            first_line, first_claimant = seen[spec_id]
            if first_claimant != claimant:
                problems.append({"kind": "claim-two-claimants", "line": line_no,
                                 "detail": f"{spec_id} is claimed by {first_claimant} "
                                           f"(line {first_line}) and {claimant}"})
            else:
                notes.append({"kind": "claim-duplicate", "line": line_no,
                              "detail": f"{spec_id} is listed twice for {claimant}"})
        else:
            seen[spec_id] = (line_no, claimant)

    # A claim is spent once the page has a film. Match on the spec's page route.
    for path in glob.glob(os.path.join(SPECS, "*", "*.json")):
        try:
            with open(path, encoding="utf-8") as fh:
                spec = json.load(fh)
        except (OSError, ValueError):
            continue
        page = (spec.get("provenance") or {}).get("page") or ""
        if not page or spec.get("id") not in seen:
            continue
        base = os.path.basename(page)[:-3]
        chapter, _, slug = base.partition("--")
        route = f"/book/{page.split('/')[1]}/{chapter}/{slug}/"
        if route in filmed:
            notes.append({"kind": "claim-already-filmed", "line": seen[spec["id"]][0],
                          "detail": f"{spec['id']} has a film already; the claim is spent"})

    if args.json:
        print(json.dumps({"problems": problems, "notes": notes, "claims": len(seen)},
                         ensure_ascii=False, indent=1))
    else:
        for p in problems:
            print(f"{p['kind']}: line {p['line']} - {p['detail']}")
        for n in notes:
            print(f"note {n['kind']}: line {n['line']} - {n['detail']}")
        print(f"claims: {len(seen)} spec(s) claimed, {len(problems)} problem(s), "
              f"{len(notes)} note(s)")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
