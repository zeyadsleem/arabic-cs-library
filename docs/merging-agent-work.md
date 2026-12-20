# Merging another agent's work

Whoever holds the merge queue runs these three checks before applying a bundle or a patch. Each one exists because it failed once, and the failure cost a pass.

## 1. Is the bundle already in main?

```bash
git fetch /path/to/incoming.bundle 'refs/heads/*:refs/remotes/incoming/*'
git merge-base --is-ancestor <bundle-tip> origin/main && echo "already landed" || echo "new work"
```

If the tip is an ancestor of main, the work is in main and there is nothing to apply. Say so and stop. Do not rebase it onto main to see what happens: the rebase drops every commit as already upstream and leaves a branch with no commits on it, which reads like a clean merge and costs a full verification pass to disprove.

On 13 December a bundle cut the day before was forwarded as new work. All seven of its commits had been merged at 07:20 the previous morning. The ancestry check answers this in one command.

`git diff --stat <bundle-tip> origin/main` is the second opinion, not the first. It lists every later change on main, so it cannot tell you whether the bundle's own work landed, and a large diff reads as new work when it is mostly main moving on.

## 2. Does the bundle write the generated file or its source?

Run `git show --name-only <commit>` on each commit. For a course that has a generator, the edit belongs in `content-src/`, and an edit to `content/<course>/` alone is reverted by the next `pnpm content`. `docs/glossary-format.md` names the four generated glossaries; `tests/generated-content.test.mjs` covers every generator-owned course.

On 12 December three kinney bundles touched only `content/kinney/glossary.json`. The counts they reported were gone after one build, and the trees they were cut from had never been built.

## 3. Did the build reproduce the tree?

After applying anything: run `pnpm content`, confirm `git status --porcelain` is empty, then count. A number quoted before the build describes a tree that no longer exists. `pnpm check:generated` runs the check for every generator-owned course in about three seconds.

A bundle whose committed generated files already match a build is the normal case, not a lucky one: the author ran the build before committing. When a file under `content/` or `src/lib/generated/` changes under `pnpm content` after a merge, the merge brought a stale copy of a generated file, and the fix is to regenerate and commit that, never to hand-resolve it.

### Which build owns the file you touched

"Does a build now leave the tree clean" is only a check if the build you ran is
the one that writes the files you touched. `node scripts/build-content.mjs` reads
`content/` and writes `src/lib/generated/`; it does not write
`content/<book>-structure.json`. Those are written by each book's own builder -
`build-kinney.mjs` fills every section's `title` from the page translation,
`build-mooc.mjs` and `build-backend-first-principles.mjs` write theirs from their
sources - so a hand edit to a structure file survives `build-content` untouched
and a clean `git status` says nothing about it.

On 15 December a commit set kinney's tailwind chapter label and left the tailwind
page's own section title at the old Arabic, because the author could not run
`build-kinney` in a checkout without `static/media` and `build-content` never
looks at that field. The tree was clean twice in that checkout. The captain's
chain regenerated the file on the merged tree and the mismatch cost a second push.

So when the owning builder cannot be run, the file it owns is unverified, and the
commit has to say so. Either diff the hand edit against what the builder derives
it from, or name the file as unverified in the report. A clean status from a
different builder is not evidence about it.

## 4. Does the bundle delete a page nobody meant to delete?

```bash
git diff --diff-filter=D --name-only <base>..<bundle-tip>
```

Nothing under `content/` may appear there unless the bundle says which page it removes and why. A merge path should refuse a bundle that deletes a content page without that list.

This is not a formality. On 15 December a bundle of ten chapter-label edits also deleted 171 pages: 134 under `content/backend-first-principles/` and 37 under `content/go-production/`. The cause was an environment fact, not an edit. Several builders in the `content` chain (`build-backend-first-principles`, `build-go-production`, `build-mooc`, `build-kinney`, `build-hono`, `build-tanstack`, and the importers) empty their output directory and then republish only the pages that pass validation, and validation needs the screenshots under `static/media`. A checkout that does not carry `static/media` republishes nothing, so the chain leaves those courses' pages deleted in the working tree, and `git add -A content` commits the deletions.

The author of that bundle reverted the two courses they expected to break and committed the two they did not. A person cannot audit their own change for the damage they did not anticipate, which is why the check above is mechanical and belongs to the merge path, not to the author's judgement.

If a checkout cannot have `static/media`, do not run the import or build scripts at all: edit the sources and generate only what the edit needs, then say in the commit that the rest of the chain was not run. `node scripts/build-content.mjs` alone reads `content/` and writes `src/lib/generated/`; it does not delete a page.

## Release states and video handoffs

Name the state in each handoff. These four states are different:

- **Committed:** the change has a commit in the builder's checkout or branch.
- **Merged:** the change is in the intended integration tree; that tree may still be local.
- **Pushed:** the intended remote branch has been checked and contains the change. A local branch named `main` is not proof.
- **Deployed:** the published release has been checked and traced to the source commit. Do not call work live or done before that check unless the report explicitly says what remains.

Three rules follow from that, and this repository has broken each of them.

A clip is not handed over for rowing until the spec that reproduces its card is
on `main`. The spec patch and the row patch travel together, or the row waits.
Before handing a clip over, verify the spec at the verified remote tip,
including the page it claims, and include that tip, spec path and page in the
handoff. A commit on a builder's branch is not proof. If the spec is not on
`main`, hand over its patch for the current main first and hold the clip.

A builder hands a patch to the deploy agent and never describes a commit on
their own branch as available. The deploy agent is the only pusher, so "it is on
my branch" is the Committed state and nothing more. On 16 December the pipeline
owner rebuilt four specs from films and every one of them reached `main` as a
patch, which is the shape that works.

A served row must have a spec on `main` claiming its page, or be listed in
`video/rows-without-specs.tsv` with a reason. That list may only fall. It rises
only if someone knowingly breaks the rule above, and that is a defect to fix
rather than a state to record: if the spec is on `main` before a clip is handed
over, no new entry has a legitimate reason to appear. The entries on it are the
debt, and they fall as the specs are written. On 16 December four reconstructed
specs took the list from 56 to 52, and the rise that preceded it - 52 to 56 as
four films were wired ahead of their specs - is the thing the first rule now
prevents.

A passing row-to-spec check does not prove that the spec reproduces the served
clip; that is a separate comparison against the served bytes.

## When a patch does not apply

A patch cut against an older base usually applies anyway. If it does not, do not hand-resolve it into shape: ask the author for a patch cut against the current main, or apply it with `git am` and report the hunk that failed. A hand resolution of someone else's diff is a claim about their intent that you cannot check.

## Prove the local base before a rebase

Before a rebase, a cherry-pick or a bundle fetch, run `git fetch` and compare your local
pointer with `git ls-remote origin refs/heads/main`. Never act on a local pointer you have
not compared: a stale `main` makes `git rebase main` answer "Current branch is up to date"
and do nothing, which reads as a fact about the tree when it is a fact about your copy. On
16 December a stale local main turned a rebase of a 480-file deletion into a no-op; the
work landed only because the pointer was checked and the commit cherry-picked onto the
verified base instead.

## 4. If a builder could not run the generator, the patch carries no generated file

Three times on 20 Dec a builder's sandbox had no `node_modules` and no lockfile, so
`scripts/build-content.mjs` could not run there, and three times the patch arrived with a
hand-edited `src/lib/generated/...` claimed byte-identical to what a regeneration would write.
Two of those were fine and one was not, and in every case the merge queue had a box that could
run the generator in seconds.

So the rule for builders is the simple one: **do not hand-edit a generated file.** Leave it
out of the patch and say in the message that it is missing, because the build produces it -
and the build's own output is the only version that cannot disagree with the next deploy.
A hand-written copy is a claim; a build is the answer. If you do send one anyway, expect it to
be replaced by whatever `node scripts/build-content.mjs` writes, without discussion, and to be
told so.
