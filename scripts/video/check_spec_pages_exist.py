#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every spec must point at a page the build actually emits.

A spec's provenance.page is where its film is meant to sit. The pipeline built a film
for content-src/sicp/c1-building-abstractions-with-procedures/1-1.md and could not row
it, because that file is a source fragment: the site merges section x.1 into the
chapter index page, so /book/sicp/c1-building-abstractions-with-procedures/1-1/ has
never existed. Five sicp specs described pages of that shape, one film was already
built and uploaded, and no gate said anything. The class costs a film every time it
fires, so it is worth a check rather than a sweep.

The page set is the build's own: src/lib/generated/manifest.json lists one section per
page the site renders, and content/library.json is the library page itself. The check
reads that file and never the network, so it judges the same way on a laptop and in CI.

Two failure modes are the point of this file. A spec that resolves nowhere and is not
in the baseline fails, and the message names the spec, the page it claims and the route
that page would be, so the next person does not reconstruct the list. A baseline row
whose spec now resolves is stale and fails, so the list is a queue that empties rather
than an allowlist that grows.

    python3 scripts/video/check_spec_pages_exist.py
    python3 scripts/video/check_spec_pages_exist.py --update-baseline   # only to shrink it
"""
from __future__ import annotations

import argparse
import glob
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(HERE))
MANIFEST = os.path.join("src", "lib", "generated", "manifest.json")
SPECS = os.path.join("video", "specs")
BASELINE = os.path.join("video", "spec-pages-baseline.tsv")

# The library page is not a section: it is rendered from this file at "/".
LIBRARY_PAGES = {os.path.join("content", "library.json"): "/"}


def route_of(page):
    """The route a spec's page claims, and why not when it claims none."""
    page = (page or "").strip().lstrip("./")
    if not page:
        return None, "no page recorded in provenance"
    if page in LIBRARY_PAGES:
        return LIBRARY_PAGES[page], None
    if page.startswith("content-src/"):
        return None, "a source fragment, not a page: the site merges it into its chapter's index page"
    if page.startswith("content/"):
        if not page.endswith(".md"):
            return None, "not a markdown page"
        rest = page[len("content/"):-len(".md")]
        book, _, tail = rest.partition("/")
        if "--" not in tail:
            return None, "a file name the build does not derive a route from"
        chapter, slug = tail.split("--", 1)
        return "/book/%s/%s/%s/" % (book, chapter, slug), None
    parts = page.strip("/").split("/")
    if len(parts) == 3 and all(parts):
        return "/book/%s/%s/%s/" % tuple(parts), None
    return None, "not a page path the build emits"


def load_sections(path):
    """Every section the build emits, as routes. A missing or empty manifest is an error."""
    try:
        with open(path, encoding="utf-8") as fh:
            manifest = json.load(fh)
    except (OSError, ValueError) as exc:
        return set(), ["cannot read %s: %s" % (path, exc)]
    sections = manifest.get("sections") if isinstance(manifest, dict) else None
    if not isinstance(sections, list) or not sections:
        return set(), ["%s lists no sections - the check cannot have judged anything" % path]
    # The library page itself is emitted from content/library.json, not from a section.
    routes = {"/"}
    for section in sections:
        try:
            routes.add("/book/%s/%s/%s/" % (section["book"], section["chapter"], section["slug"]))
        except (KeyError, TypeError):
            return set(), ["%s has a section without book, chapter and slug" % path]
    return routes, []


def page_of(path, spec):
    """The page a spec claims: its own provenance.page, else the one its name implies."""
    page = ((spec.get("provenance") or {}).get("page") or "").strip()
    if page:
        return page
    book = spec.get("book") or os.path.basename(os.path.dirname(path))
    stem = os.path.basename(path)[:-5]
    return os.path.join("content", book, "%s.md" % stem)


def fragment_hint(page, routes):
    """For a content-src fragment, the chapter index route that carries it, when there is one."""
    parts = page.split("/")
    if len(parts) < 4 or parts[0] != "content-src":
        return None
    route = "/book/%s/%s/index/" % (parts[1], parts[2])
    return route if route in routes else None


def load_baseline(path):
    rows, problems = {}, []
    if not os.path.exists(path):
        return rows, problems
    with open(path, encoding="utf-8") as fh:
        for n, line in enumerate(fh, 1):
            line = line.rstrip("\n")
            if not line.strip() or line.startswith("#"):
                continue
            parts = line.split("\t")
            if len(parts) < 2 or not parts[1].strip():
                problems.append("line %d: not 'spec<TAB>page'" % n)
                continue
            rows[parts[0].strip()] = parts[1].strip()
    return rows, problems


def write_baseline(failures, path):
    with open(path, "w", encoding="utf-8") as fh:
        fh.write("# Specs whose page the build does not emit, and the page each claims.\n")
        fh.write("# A queue, not an allowlist: a row whose spec resolves is a stale row and fails.\n")
        fh.write("# Empty this list by fixing the page a spec points at, not by deleting rows.\n")
        for spec in sorted(failures):
            fh.write("%s\t%s\n" % (spec, failures[spec]))


def judge(root, specs_dir, manifest, baseline):
    """Every spec's page against the build's page set.

    Returns (report lines, failures, new, stale, judged, resolved), or a single error line
    in the report and judged=0 when the check could not have judged anything.
    """
    routes, errors = load_sections(manifest)
    if errors:
        return errors, {}, [], [], 0, 0
    files = sorted(glob.glob(os.path.join(specs_dir, "**", "*.json"), recursive=True))
    if not files:
        return (["no spec files under %s - the check cannot have judged anything" % specs_dir],
                {}, [], [], 0, 0)
    known, problems = load_baseline(baseline)
    if problems:
        return (["%s: %s" % (baseline, p) for p in problems], {}, [], [], 0, 0)

    lines, failures, resolved = [], {}, 0
    for path in files:
        rel = os.path.relpath(path, root)
        try:
            with open(path, encoding="utf-8") as fh:
                spec = json.load(fh)
        except (OSError, ValueError) as exc:
            failures[rel] = ""
            lines.append("%s: unreadable (%s)" % (rel, exc))
            continue
        page = page_of(path, spec)
        route, why = route_of(page)
        if route and route in routes:
            resolved += 1
            continue
        failures[rel] = page
        if route:
            lines.append("%s: claims %s, which would be %s - the build emits no such page"
                         % (rel, page, route))
        else:
            lines.append("%s: claims %s, which is %s" % (rel, page, why))
            hint = fragment_hint(page, routes)
            if hint:
                lines.append("    the page that carries it is %s" % hint)

    new = sorted(s for s in failures if s not in known)
    stale = sorted(s for s in known if s not in failures)
    return lines, failures, new, stale, len(files), resolved


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--root", default=REPO)
    ap.add_argument("--specs", default=None)
    ap.add_argument("--manifest", default=None)
    ap.add_argument("--baseline", default=None)
    ap.add_argument("--update-baseline", action="store_true",
                    help="rewrite the baseline from the tree (only to shrink it)")
    args = ap.parse_args(argv)

    root = args.root
    specs_dir = args.specs or os.path.join(root, SPECS)
    manifest = args.manifest or os.path.join(root, MANIFEST)
    baseline = args.baseline or os.path.join(root, BASELINE)

    lines, failures, new, stale, judged, resolved = judge(root, specs_dir, manifest, baseline)

    if args.update_baseline:
        if judged == 0:
            for line in lines:
                print("error: %s" % line, file=sys.stderr)
            print("spec pages: refusing to write a baseline from a failed scan", file=sys.stderr)
            return 1
        write_baseline(failures, baseline)
        print("spec pages: baseline rewritten with %d row(s)" % len(failures))
        return 0

    if judged == 0:
        for line in lines:
            print("error: %s" % line, file=sys.stderr)
        return 1

    for line in lines:
        print(line)
    for spec in stale:
        print("%s: in the baseline, but its page resolves now - drop the row" % spec)
    for spec in new:
        print("%s: not in the baseline and does not resolve" % spec)
    print()
    print("check_spec_pages_exist: %d spec(s), %d resolve to a page the build emits, "
          "%d known in %s, %d new, %d stale row(s)."
          % (judged, resolved, len(failures) - len(new), BASELINE, len(new), len(stale)))
    return 1 if new or stale else 0


if __name__ == "__main__":
    sys.exit(main())
