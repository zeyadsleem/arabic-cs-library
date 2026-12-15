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
  * the diff it carries deletes no content/**/*.md page that its own tree does not
    list in a content-deletions*.txt file

The last one exists because a builder's chain run deleted 171 pages - 134
backend-first-principles and 37 go-production - and the author, checking their own
work, found the two books they expected the import scripts to touch and missed the
two they did not. A person reading their own diff is not a check; a deletion that
nobody wrote down is a refusal, the same shape as the row-objects rule where an
exception has to be named to exist.

Exit 0 when all five hold, 1 otherwise, and the message names the sha that is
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


def deleted_content(base, tip):
    """The content pages a bundle removes that the tree it carries does not name.

    A content builder empties its output directory and republishes only what
    validates, so a checkout without static/media deletes pages and `git add -A
    content` commits the deletion. The list is the exception that has to be named.
    """
    out = git("diff", "--diff-filter=D", "--name-only", base, tip, "--", "content")
    deleted = [line.strip() for line in out.stdout.splitlines() if line.strip()]
    if not deleted:
        return []
    listed = set()
    for path in git("ls-tree", "-r", "--name-only", tip).stdout.splitlines():
        if re.match(r"^content-deletions.*\.txt$", os.path.basename(path)):
            for line in git("show", "%s:%s" % (tip, path)).stdout.splitlines():
                if line.strip():
                    listed.add(line.strip())
    return [d for d in deleted if d not in listed]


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
    if tip is None:
        problems.append("the bundle carries no HEAD or refs/heads/main ref, so there is no tip to "
                        "apply: cut it with the branch tip as a ref, not as a bare range")
    if tip and head and resolves(tip) and is_ancestor(tip, head):
        problems.append("tip %s is already contained in %s: nothing to apply" % (tip, head))
    if tip and resolves(tip):
        base = next((rev for rev in required if resolves(rev)), None)
        if base:
            unlisted = deleted_content(base, tip)
            if unlisted:
                problems.append(
                    "the diff deletes %d content page(s) and the commit lists none of them in a "
                    "content-deletions*.txt: %s%s"
                    % (len(unlisted), ", ".join(unlisted[:5]),
                       " and %d more" % (len(unlisted) - 5) if len(unlisted) > 5 else ""))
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
