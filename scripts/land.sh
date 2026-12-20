#!/usr/bin/env bash
# The documented way to land a change that a generator feeds on.
#
#   scripts/land.sh "the commit message"
#
# It stages everything, runs the content generators, stages what they wrote, and commits
# the two together, so a source edit and the artefacts it implies cannot land apart. This
# exists because the pre-commit hook cannot be relied on: this clone carries
# core.hooksPath=/dev/null, and a hook that is silently disabled is worse than no hook -
# it looks like protection. `bash scripts/install-hooks.sh` re-enables the hook for a
# clone that wants it, but this script is the path that always works.
#
# If the generator fails, nothing is committed.
set -euo pipefail

if [ $# -lt 1 ]; then
  echo "usage: scripts/land.sh \"commit message\"" >&2
  exit 2
fi

git add -A

if ! node scripts/build-content.mjs >/tmp/land-build-content.log 2>&1; then
  echo "land: scripts/build-content.mjs failed - nothing committed." >&2
  tail -20 /tmp/land-build-content.log >&2
  exit 1
fi

git add -A content src/lib/generated

if git diff --cached --quiet; then
  echo "land: nothing to commit"
  exit 0
fi

git commit -m "$1"
git show --stat --oneline HEAD | head -40
