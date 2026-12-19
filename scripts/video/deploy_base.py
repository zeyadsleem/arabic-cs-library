# -*- coding: utf-8 -*-
"""The commit the diff-scoped gates compare against.

The answer comes from the gh-pages head commit, whose message the deploy writes
itself: "deploy: <sha>". That is the one record of what shipped that cannot drift,
because the thing that ships writes it, and it cannot be forgotten by whoever
deploys.

deploy/last-deployed.json was the source of truth until 19 Dec. It is written by
hand (scripts/write-deploy-record.mjs), and by 19 Dec it had not been written since
17 Dec while six deploys went out - so check:specs was diffing two days of commits
(984 specs, 850 bylines moved) and the poster gate was judging 84 posters instead
of a push's handful. A gate that depends on a human habit is the shallow-clone
failure wearing a different hat.

The file is kept as a second witness: it is read only when gh-pages cannot be read
at all, and the gate says so loudly when it falls back. A silent fallback would be
the same bug again.
"""

from __future__ import annotations

import json
import os
import re
import subprocess

RECORD = os.path.join("deploy", "last-deployed.json")
GH_PAGES_REFS = ("origin/gh-pages", "refs/remotes/origin/gh-pages", "gh-pages")
SHA = re.compile(r"^[0-9a-f]{7,40}$")


def _git(args, root):
    return subprocess.run(["git", "-C", root] + list(args), capture_output=True, text=True)


def resolve(root):
    """(tip, why) for the commit that last shipped, or (None, why not).

    'why' is written into the gate's own output, so a fallback or a failure is
    visible in the log rather than inferred from a number that looks plausible.
    """
    root = root or os.getcwd()
    tried = []
    for ref in GH_PAGES_REFS:
        res = _git(["log", "-1", "--format=%s", ref], root)
        if res.returncode != 0:
            tried.append(f"{ref}: not in this clone")
            continue
        subject = res.stdout.strip()
        if not subject.startswith("deploy:"):
            tried.append(f"{ref}: head is not a deploy commit ({subject[:60]!r})")
            continue
        tip = subject.split(":", 1)[1].strip()
        if not SHA.match(tip):
            tried.append(f"{ref}: deploy commit names {tip!r}, which is not a sha")
            continue
        if _git(["rev-parse", "--verify", f"{tip}^{{commit}}"], root).returncode != 0:
            tried.append(f"{ref}: deploy commit names {tip}, which is not in this clone")
            continue
        return tip, f"{ref} head: {subject}"
    try:
        with open(os.path.join(root, RECORD), encoding="utf-8") as handle:
            tip = (json.load(handle) or {}).get("source_tip")
        if tip and _git(["rev-parse", "--verify", f"{tip}^{{commit}}"], root).returncode == 0:
            return tip, ("FALLBACK to " + RECORD + " source_tip, because gh-pages could not "
                         "be read: " + "; ".join(tried))
    except (OSError, ValueError) as exc:
        tried.append(f"{RECORD}: {exc}")
    return None, "; ".join(tried) if tried else "no gh-pages ref and no deploy record"
