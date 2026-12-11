#!/usr/bin/env bash
#
# Premerge: does the ref you are about to merge build its own content?
#
# tests/generated-content.test.mjs rebuilds every generated course and then asks
# git whether the rebuild dirtied the tree. That question only has a clean answer
# on a committed tree. Run it in the middle of an uncommitted merge and it answers
# a different one, because HEAD is still the pre-merge commit, so every file the
# incoming ref changed looks dirty after the rebuild. Three courses read as
# broken that way on a merge of a perfectly healthy main.
#
# So the order that matters is: commit the merge, then run the test, then push.
# This script is the other direction: check a ref you do not own before you merge
# it, in a throwaway worktree of that ref alone, where HEAD and the tree agree.
# Useful when a branch's sources and its built pages might not have landed
# together, which is how a course ends up with a repair in content/ that the next
# build reverts.
#
#   scripts/premerge-check.sh            # checks origin/main
#   scripts/premerge-check.sh 1a2b3c4d   # checks any commit
#
# Exit 0: the ref builds its own content. Exit 1: it does not, and merging it
# puts a drift in your tree that is not yours to repair.

set -euo pipefail

cd "$(dirname "$0")/.."

ref="${1:-origin/main}"
if ! git rev-parse --verify --quiet "$ref" >/dev/null; then
  echo "premerge: $ref does not exist; fetch first" >&2
  exit 2
fi

# The worktree has no node_modules of its own and the build scripts cannot run
# without one. Without this guard a fresh clone produces a fake red that looks
# exactly like a ref that does not build its own content, which is the one
# answer this script must never get wrong.
if [ ! -d node_modules ]; then
  echo "premerge: no node_modules in $(pwd). Run pnpm install --frozen-lockfile first; a worktree without dependencies fails every build and would read as a broken ref." >&2
  exit 2
fi

sha="$(git rev-parse --short "$ref")"
tree="$(mktemp -d "${TMPDIR:-/tmp}/premerge-XXXXXX")"
cleanup() {
  git worktree remove --force "$tree" >/dev/null 2>&1 || true
  rm -rf "$tree"
}
trap cleanup EXIT

git worktree add --detach "$tree" "$ref" >/dev/null 2>&1
# Point the worktree at this checkout's dependencies instead of installing a
# second copy: the test only reads the tree it is given, and the lockfile is the
# same one this checkout was installed from.
ln -s "$(pwd)/node_modules" "$tree/node_modules"
if [ ! -e "$tree/node_modules" ]; then
  echo "premerge: linking node_modules into $tree failed; refusing to report a verdict" >&2
  exit 2
fi

echo "==> $ref ($sha): do the generated pages match a build from their sources?"
if ( cd "$tree" && node --test tests/generated-content.test.mjs ); then
  echo "premerge: $sha is self-consistent, safe to merge"
  exit 0
fi

cat >&2 <<EOF

premerge: $sha does not build its own content. A repair has landed in content/
without its sources, or the sources without their rebuilt pages, so merging it
puts a drift in your tree that your course cannot repair. Wait for the next commit
on that ref and run this again, and do not "fix" the drift by running the build
yourself: the repair belongs in the sources.
EOF
exit 1
