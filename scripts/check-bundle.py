#!/usr/bin/env python3
"""Refuse a bundle that was cut against a tree this repository does not have.

Three times in one night a patch or bundle arrived cut against a base that was
not on main: a builder's clone 171 commits behind, a licence pass's clone at
14f406b6, and a bundle whose prerequisite commit did not exist here at all. Each
one was caught by hand, and each time the cost was a round trip. The failure has
one shape - the author cut against the tree it held rather than the tree that
exists - so it has one check:

  * the bundle verifies on its own (git bundle verify)
  * every prerequisite it names resolves in this repository
  * every prerequisite is an ancestor of origin/main
  * the tip it carries is not already contained in origin/main

Exit 0 when all four hold, 1 otherwise, and the message names the sha that is
missing and the head to re-cut against. Run it before git fetch, on the file as
it arrived.

Usage:
    python3 scripts/check-bundle.py /downloads/bundleNN.bundle [more.bundle ...]
    python3 scripts/check-bundle.py --head <sha> /downloads/bundleNN.bundle
"""
import argparse
import os
import re
import subprocess
import sys

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def git(*args):
    return subprocess.run(["git"] + list(args), cwd=REPO, capture_output=True, text=True)


def resolves(rev):
    return git("cat-file", "-e", rev + "^{commit}").returncode == 0


def is_ancestor(a, b):
    return git("merge-base", "--is-ancestor", a, b).returncode == 0


def check(path, head):
    problems = []
    verify = git("bundle", "verify", path)
    verify_text = (verify.stdout or "") + (verify.stderr or "")
    if verify.returncode != 0:
        # git names a missing prerequisite in "not our ref <sha>" and again after
        # "Repository lacks these prerequisite commits:". Take the shas it names
        # rather than its sentences, so the message can say which commit is absent.
        for sha in sorted(set(re.findall(r"[0-9a-f]{40}", verify_text))):
            if not resolves(sha):
                problems.append("prerequisite %s does not resolve in this repository" % sha)
        if not problems:
            problems.append("git bundle verify failed: %s" % verify_text.strip().splitlines()[-1][:120])
    heads = git("bundle", "list-heads", path)
    tip = None
    for line in heads.stdout.splitlines():
        parts = line.split()
        if len(parts) >= 2 and parts[1] in ("HEAD", "refs/heads/main"):
            tip = parts[0]
    required = []
    for line in (verify.stdout + verify.stderr).splitlines():
        line = line.strip()
        if len(line) == 40 and all(c in "0123456789abcdef" for c in line):
            required.append(line)
    for rev in required:
        if not resolves(rev):
            problems.append("prerequisite %s does not resolve in this repository" % rev)
        elif head and not is_ancestor(rev, head):
            problems.append("prerequisite %s is not an ancestor of %s" % (rev, head))
    if tip and head and resolves(tip) and is_ancestor(tip, head):
        problems.append("tip %s is already contained in %s: nothing to apply" % (tip, head))
    return tip, required, problems


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("bundles", nargs="+")
    ap.add_argument("--head", default=None,
                    help="the commit the bundle must be based on (default: HEAD)")
    args = ap.parse_args()
    head = args.head or git("rev-parse", "HEAD").stdout.strip()
    bad = 0
    for path in args.bundles:
        tip, required, problems = check(path, head)
        name = os.path.basename(path)
        if problems:
            bad += 1
            print("REFUSE %s" % name)
            for p in problems:
                print("  %s" % p)
            if any("does not resolve" in p or "not an ancestor" in p for p in problems):
                print("  re-cut against %s (%s)"
                      % (head, git("log", "-1", "--format=%s", head).stdout.strip()))
        else:
            print("OK     %s  tip %s  prerequisite(s) %s"
                  % (name, (tip or "?")[:12], ", ".join(r[:12] for r in required) or "none"))
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
