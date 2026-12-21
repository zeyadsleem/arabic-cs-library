#!/usr/bin/env python3
"""Check that what a reader sees is a build of the commit we think shipped.

CI green and a push that succeeded say nothing about the served site: Pages can be
serving a build from hours ago while every workflow is green, and a deploy record can
say one thing while the served HTML says another. This asks the served HTML.

    python3 scripts/check_served_build.py [--base URL] [--tip SHA] [--verbose]

How it decides:

1. The tip is the source sha named in the gh-pages head commit's message, or --tip when
   given. CI publishes gh-pages on every green push to main with the message
   "deploy: <sha>", so the thing that deploys writes it and it cannot go stale.
   deploy/last-deployed.json is the fallback for a clone that cannot see gh-pages: it is
   written by hand, and on 21 Dec it had not been written since the previous morning
   while 285 commits landed and every one of them deployed. When the two disagree the
   gh-pages head wins and the script says the record is behind.
2. It takes the OLDEST content change after that tip - a line added to a page - so any
   build of that tip or later has to carry it. A change that only deletes lines proves
   nothing about a build, so only additions are used.
3. It turns the page's path into the route the site generates and fetches that route,
   then looks for the added string in the served HTML.

A failure names the page, the route, the string it could not find and the tip it
expected, because "stale" is not a finding anybody can act on.

Exit 0 when the served page carries the change, 1 when it does not, 2 when there is
nothing to check (no content change after the tip) or the page cannot be fetched.
"""
import argparse
import json
import os
import re
import subprocess
import sys
import urllib.request

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RECORD = os.path.join(REPO, "deploy", "last-deployed.json")
DEFAULT_BASE = "https://zeyadsleem.github.io/arabic-cs-library"


def git(*args):
    out = subprocess.run(["git", "-C", REPO] + list(args), capture_output=True, text=True)
    if out.returncode != 0:
        return ""
    return out.stdout


def deployed_tip():
    """(tip, where) from the gh-pages head commit's message, or (None, why not).

    CI's publish step commits "deploy: <full sha>" for every green push to main, so this
    is written by the thing that deploys rather than by a person remembering to.
    """
    subject = git("log", "-1", "--format=%s", "origin/gh-pages").strip()
    if not subject:
        return None, "origin/gh-pages cannot be read in this clone"
    m = re.match(r"deploy:\s*([0-9a-f]{7,40})\s*$", subject)
    if not m:
        return None, "the gh-pages head is not a deploy commit: %r" % subject
    return m.group(1), "origin/gh-pages head: %s" % subject


def recorded_tip():
    try:
        data = json.load(open(RECORD, encoding="utf-8"))
    except (OSError, ValueError):
        return None, None
    return data.get("source_tip"), data.get("deployed_at")


def route_for(path):
    """The route the site generates for a content file, or None."""
    if not path.startswith("content/") or not path.endswith(".md"):
        return None
    rel = path[len("content/"):-3]
    parts = rel.split("/")
    if len(parts) == 1:
        return None
    book = parts[0]
    if len(parts) == 2 and "--" in parts[1]:
        chapter, slug = parts[1].split("--", 1)
        return "/book/%s/%s/%s/" % (book, chapter, slug)
    if len(parts) == 2:
        return "/book/%s/%s/index/" % (book, parts[1])
    return None


def first_added_line_after(tip):
    """(path, string) for the oldest added content line after tip, or (None, None)."""
    files = [f for f in git("diff", "--name-only", "--diff-filter=MARC", "%s..HEAD" % tip,
                            "--", "content/").split("\n") if f.endswith(".md")]
    files.sort(key=lambda f: git("log", "--format=%ct", "--reverse", "%s..HEAD" % tip,
                                 "--", f).split("\n")[0] or "9")
    for path in files:
        diff = git("diff", "%s..HEAD" % tip, "--", path)
        for line in diff.split("\n"):
            if not line.startswith("+") or line.startswith("+++"):
                continue
            text = line[1:].strip()
            # A string worth checking is one a reader could see and that is unlikely to
            # appear by accident: not frontmatter punctuation, not a bare marker.
            if len(text) < 12 or text.startswith(("---", "#", "|", ">", "```", "!")):
                continue
            text = re.sub(r"^title:\s*", "", text).strip().strip('"').strip("'")
            if len(text) < 12:
                continue
            return path, text
    return None, None


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "instinct-served-build-check"})
    with urllib.request.urlopen(req, timeout=30) as fh:
        return fh.read().decode("utf-8", "replace")


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--base", default=DEFAULT_BASE)
    ap.add_argument("--tip", default=None)
    ap.add_argument("--verbose", action="store_true")
    args = ap.parse_args(argv)

    recorded, deployed_at = recorded_tip()
    served, where = deployed_tip()
    if served and recorded and served[:12] != recorded[:12]:
        behind = git("rev-list", "--count", "%s..%s" % (recorded, served)).strip() or "?"
        print("served-build: deploy/last-deployed.json is behind the site: the record says "
              "%s, the gh-pages head says %s (%s commit(s) apart, record last written %s). "
              "The gh-pages head is used."
              % (recorded[:12], served[:12], behind, deployed_at or "at an unknown time"))
    tip = args.tip or served or recorded
    if not tip:
        print("served-build: no tip to check - the gh-pages head could not be read (%s), "
              "deploy/last-deployed.json has no source_tip, and none was given with --tip"
              % where)
        return 2

    head = git("rev-parse", "--short", "HEAD").strip()
    path, needle = first_added_line_after(tip)
    if not path:
        print("served-build: nothing to check - no content page gained a line after %s, so "
              "there is no reader-visible change to look for" % tip[:12])
        return 2

    route = route_for(path)
    if not route:
        print("served-build: nothing to check - %s does not map to a route" % path)
        return 2

    url = args.base.rstrip("/") + route
    try:
        html = fetch(url)
    except Exception as exc:  # network, 404, timeout: all mean "cannot confirm"
        print("served-build: CANNOT CONFIRM %s - fetching %s failed (%s). The tip in the "
              "record is %s%s." % (path, url, exc, tip[:12],
                                   ", the tree is at %s" % head if head != tip[:12] else ""))
        return 2

    if args.verbose:
        print("served-build: %s -> %s, looking for %r" % (path, url, needle))

    if needle in html:
        print("served-build: OK - %s carries the change made after %s, so the served build "
              "is at or past %s." % (url, tip[:12], tip[:12]))
        if recorded and deployed_at:
            print("  deploy record: source_tip %s, deployed %s" % (tip[:12], deployed_at))
        return 0

    print("served-build: STALE - %s does not carry the change made after %s." % (url, tip[:12]))
    print("  page:   %s" % path)
    print("  route:  %s" % url)
    print("  string: %r" % needle)
    print("  expected tip: %s%s" % (tip[:12], ", tree at %s" % head if head else ""))
    if recorded and deployed_at:
        print("  deploy record says source_tip %s shipped at %s. The live page does not "
              "carry a change from that tip, so either the record is wrong about what "
              "shipped or Pages is still serving an older build. The live page wins."
              % (tip[:12], deployed_at))
    print("  So a reader is seeing a build older than %s." % tip[:12])
    return 1


if __name__ == "__main__":
    sys.exit(main())
