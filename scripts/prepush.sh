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
#
# The last check gates the push on the staged pages only: a Latin fragment
# welded to Arabic letters (no space between them) fails, because that is the
# shape a terminology pass leaves behind when it edits inside an Arabic
# sentence. Scoping to staged pages means a course's backlog cannot block
# another course's push.

set -euo pipefail

# Run from the repository root, wherever this file was invoked from. As a git hook
# it lives in .git/hooks, so `cd "$(dirname "$0")/.."` landed in .git and the script
# died at its own staging step - after printing two successful steps, which reads as
# a hook that ran. Ask git for the top of the work tree instead, and refuse loudly
# when there is not one: a hook that cannot find the repository must not look like a
# hook that passed.
if ! root="$(git rev-parse --show-toplevel 2>/dev/null)" || [ -z "$root" ]; then
  echo "prepush: not inside a git work tree (git rev-parse --show-toplevel failed); refusing to run" >&2
  exit 1
fi
cd "$root"

echo "==> pnpm install --frozen-lockfile"
pnpm install --frozen-lockfile

echo "==> npm run content (the full content build)"
npm run content

echo "==> npm run check:heavy (the slow and networked gates)"
# The content chain carries the fast offline gates so that a dev start stays quick.
# These are the ones that are slow or ask archive.org what it holds, and they belong
# here and at deploy rather than in front of every dev server.
npm run check:heavy

echo "==> staging src/lib/generated, content and content-src"
# content-src holds the authored side of every generated course. Staging only
# content/ and the artifacts leaves the translations behind, CI rebuilds the
# pages from unconverted sources, and the artifact check fails on a commit that
# looked complete locally.
git add -A src/lib/generated content content-src

echo "==> in-page anchors: every fragment must land on an element that exists"
# Library-wide on purpose. A dead in-page anchor is a footnote or cross-reference
# that jumps nowhere, and it is invisible to every other gate here: the build
# succeeds, the page renders, and only the reader who clicks finds out. The
# damage arrives with an import or a split, in a course the push did not touch,
# so scoping this to the touched courses would miss exactly the case it exists
# for. It reads the committed sections, which are staged above.
node scripts/check-anchors.mjs || exit 1

echo "==> heading gate (fatal for the courses this push touches)"
# The library still carries unswept courses, so the library total is reported,
# never enforced. What is enforced is that a course you touched does not get
# worse than it was on the base commit: a conversion that adds an Arabic-first
# heading, or a page edit that drops a heading's English half, stops the push.
# It compares against the base count rather than zero, so a course that starts
# with debt can still land progress, and it prints the headings that got worse
# with page and line so the fix is obvious.
base="$(git merge-base HEAD origin/main 2>/dev/null || git rev-parse HEAD)"
touched="$(git diff --cached --name-only | sed -n 's#^content/\([^/]*\)/.*#\1#p' | sort -u)"
# The library-wide run is a report, not a gate: `set -e` would otherwise end the
# script here on the unswept courses that still have Arabic-first headings, before
# the per-course comparison below ever runs.
node scripts/check-headings.mjs || true
if [ -n "$touched" ]; then
  tmp="$(mktemp -d)"
  git archive "$base" content 2>/dev/null | tar -x -C "$tmp"
  failed=0
  for course in $touched; do
    [ -d "$tmp/content/$course" ] || continue
    # check-headings exits non-zero while a course still has violations, which is
    # the normal case for a course that starts with debt, and the whole point of
    # this comparison. Only the violation lists matter here, so the exit status
    # must not end the script: under `set -e` with `pipefail` it did, and the
    # comparison and the validity checks after it never ran.
    node "$PWD/scripts/check-headings.mjs" --root "$tmp" "$course" 2>/dev/null \
      | sed -n 's/^     \(content\/.*\)$/\1/p' | sort > "$tmp/base.txt" || true
    # --against is what makes the comparison see a shortened Arabic: without it
    # the check only lists shape violations and a pass that trims an existing
    # heading to a word or two passes silently.
    node "$PWD/scripts/check-headings.mjs" --against "$base" "$course" 2>/dev/null \
      | sed -n 's/^     \(content\/.*\)$/\1/p' | sort > "$tmp/now.txt" || true
    worse="$(comm -13 "$tmp/base.txt" "$tmp/now.txt")"
    if [ -n "$worse" ]; then
      echo
      echo "FAIL $course: headings worse than $base:"
      printf '%s\n' "$worse"
      failed=1
    fi
  done
  rm -rf "$tmp"
  if [ "$failed" -ne 0 ]; then
    echo
    echo "Fix the headings above before pushing: each one is a heading whose English half is missing or whose Arabic half moved first."
    exit 1
  fi
fi

echo "==> collision gate (new shared Arabic names for the courses this push touches)"
# Two English terms under one Arabic name is the other half of the terminology
# rule, and it is how use-the-index-luke came to call both statement and clause
# جملة. The library carries a backlog, so this compares against the base commit
# and fails only a collision this push adds: a course with debt can still land
# progress, and the backlog line shows how much is left.
node scripts/check-term-collisions.mjs --all --against "$base" 2>/dev/null | tail -2 || true
for course in $touched; do
  # The checker exits 1 on exactly the collisions this push adds, so its status
  # is the gate; the lines above it name the term pair.
  if ! node scripts/check-term-collisions.mjs "$course" --against "$base"; then
    echo
    echo "FAIL $course: an Arabic name that is new to more than one English term (see the NEW lines above)"
    exit 1
  fi
done

echo "==> course validity checks for the courses this push touches"
# A heading conversion can push a page under its course's Arabic-ratio rule,
# which publishes that page in English instead of Arabic. The reader then loses
# the Arabic page entirely, and no heading count shows it. See
# docs/terminology-standard.md, "A conversion must not flip a page to English".
for course in $touched; do
  if [ -f "scripts/check-$course.mjs" ]; then
    echo "    check-$course"
    node "scripts/check-$course.mjs" || exit 1
  fi
done

echo "==> quiz quotes for the courses this push touches"
# A quiz that quotes a page is tied to that page's text, so a page edit that
# changes the quoted span breaks the quiz and nothing else notices: the build
# succeeds, the heading gate passes, and the quiz ships pointing at text that is
# no longer there. check-quiz exits non-zero only on errors, never on warnings,
# so a course's existing warnings do not block a push.
for course in $touched; do
  if ls static/quiz/quizzes/"$course"-*.json >/dev/null 2>&1; then
    echo "    check-quiz $course"
    node scripts/check-quiz.mjs "$course" || exit 1
  fi
done

echo "==> glossary slices: one English headword, one Arabic name"
# kinney's glossary is five files and each pass reads one, so the same English
# term can be named two ways in two files and whichever slice merges last decides
# what the course calls it. No page-level check can see that: both names sit in
# the glossary, not on a page. A course this push touches must not carry two
# names for one headword.
for course in $touched; do
  if ls content-src/"$course"-glossary*.json >/dev/null 2>&1; then
    echo "    check-glossary-slices $course"
    node scripts/check-glossary-slices.mjs "$course" || exit 1
  fi
done

echo
echo "==> damaged-token check for the courses this push touches"
# A rename that runs inside a word leaves a token that is not a word, and no
# other gate reads a token: swapping تابع for طريقة inside التابعة produced
# الطريقةة in kinney and every check passed it. Baseline mode, the same shape the
# collision gate uses: the course's existing damage prints as a backlog count and
# does not fail the push, and a token this branch introduces does.
for course in $touched; do
  if [ -d "content/$course" ] || [ -d "content-src/$course-translations" ]; then
    echo "    token-damage $course"
    node scripts/check-token-damage.mjs "$course" || exit 1
  fi
done

echo
echo "==> merge commit: run the library-wide sweeps, not only the touched courses"
# Everything above runs against the courses this push touches, which is right for a
# branch and wrong for a merge: a merge carries every page it moved from the other
# side, and a page whose quiz quote no longer matches it is invisible to a
# touched-course check. When HEAD is a merge commit, the whole library is the
# change, so the sweeps run whole.
parents="$(git rev-list --parents -n1 HEAD | wc -w)"
if [ "$parents" -gt 2 ]; then
  echo "    merge commit detected ($((parents - 1)) parents): checking every course"
  if [ -f scripts/check-quizzes.mjs ]; then
    node scripts/check-quizzes.mjs || exit 1
  fi
  node scripts/check-headings.mjs --all || exit 1
fi

echo
echo "==> staged by this script:"
git diff --cached --name-status

echo
echo "==> courses in this push:"
staged_courses="$(git diff --cached --name-only | sed -n 's#^\(content\|content-src\)/\([^/]*\)/.*#\2#p' | sed 's/-translations$//' | sort -u)"
for course in $staged_courses; do
  if [ -f "scripts/build-$course.mjs" ]; then
    echo "    $course (generated)"
    # A generated course is committed as its sources and its built pages together.
    if git diff --cached --name-only | grep -q "^content/$course/" \
      && ! git diff --cached --name-only | grep -q "^content-src/\($course\|$course-translations\)/"; then
      echo "      WARNING: its built pages are staged but no content-src change is: CI rebuilds from the sources and the pages will not match"
    fi
  else
    echo "    $course"
  fi
done

echo
echo "==> still modified but not staged (yours to judge):"
git diff --name-status

echo
echo "==> conflict markers: a committed one is valid text, so nothing else sees it"
node scripts/check-conflict-markers.mjs --self-test
node scripts/check-conflict-markers.mjs

echo "==> foreign-token gate: the shapes it must see and the ones it must leave alone"
node scripts/check-foreign-tokens.mjs --self-test

echo "==> foreign tokens on the staged pages (a welded fragment fails the push)"
node scripts/check-foreign-tokens.mjs --staged

echo "==> every video row resolves to a spec, so a gate has read its cards"
# A row in src/lib/video-map.json is a published video block. If no spec under
# video/specs claims that page, no gate has ever read the clip's closing card,
# byline, licence line or headings, and the library's "all specs clean" numbers
# quietly stop being statements about the site. Fatal, library-wide: a new row
# with no spec fails the push, and so does a stale entry in the recorded list,
# so the count can only be made true and never merely kept green.
python3 scripts/video/check_rows_have_specs.py || exit 1

cat <<'MSG'

Stopped before committing. Read the staged list above, commit it with your own
message, then push.

If the staged list holds a course you did not touch, that is the artifact drift
this script exists to catch: it is a real difference between your tree and the
lockfile's, so commit it rather than reverting it, and say so in the pull
request.
MSG
