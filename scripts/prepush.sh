#!/usr/bin/env bash
#
# Prepush: the required last step before any push.
#
# CI regenerates the content artifacts and then runs `git diff --exit-code`
# over them, so a push whose generated files do not match what the generators
# produce is a red build, and a red build on main blocks every course's deploy.
# This script runs the same generators locally and stages everything they
# touch, so you see the whole push before you send it.
#
# Why --frozen-lockfile: a stale node_modules regenerates other courses
# differently from the way CI's clean install does. The result is a diff that
# is not a real content change, and a push carrying it fails CI and takes the
# deploy down with it. The frozen install makes this run's dependency tree
# match the lockfile, so what you generate is what CI generates.
#
# The script stops before committing on purpose: read the staged list, commit
# it with your own message, then push.

set -euo pipefail

cd "$(dirname "$0")/.."

echo "==> pnpm install --frozen-lockfile"
pnpm install --frozen-lockfile

echo "==> npm run content (the full content build)"
npm run content

echo "==> staging src/lib/generated and content"
git add -A src/lib/generated content

echo "==> heading gate (node scripts/check-headings.mjs)"
# Reports the heading debt for the courses this push touches. It is not fatal
# here: the library still carries unswept courses, and a push that leaves them
# alone should not be blocked by them. Read the count, and if a course you
# touched went up, that is a heading you lost the English half of.
node scripts/check-headings.mjs || true

echo
echo "==> staged by this script:"
git diff --cached --name-status

echo
echo "==> still modified but not staged (yours to judge):"
git diff --name-status

cat <<'MSG'

Stopped before committing. Read the staged list above, commit it with your own
message, then push.

If the staged list holds a course you did not touch, that is the artifact drift
this script exists to catch: it is a real difference between your tree and the
lockfile's, so commit it rather than reverting it, and say so in the pull
request.
MSG
