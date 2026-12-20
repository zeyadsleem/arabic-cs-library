# Course video assets

The code that builds a video now lives in [`scripts/video/`](../scripts/video/),
with its README: the command, the inputs, the models, the key, the measured cost
and the gates.

What stays in this directory is the material the pipeline reads:

```
specs/     one JSON per video: the scenes in order, each with a template, its
           copy, the narration text, and the reveal moment
fonts/     self-hosted woff2, never the CDN (a fallback font is silent)
fonts.css  the @font-face rules the cards link to
```

Specs are inputs, so they stay next to the book they belong to and are reviewed
like content. `scripts/video/build.py` takes a spec path and does not care where
it lives.

`pipeline/` holds two forwarders (`build.py`, `provenance.py`) so a command line
written before the move still runs. New work should call `scripts/video/`.

## What must not be published

[`rights-holds.md`](rights-holds.md) is the register: the NoDerivatives books,
the frozen use-the-index-luke rows, and the NonCommercial rule written down on
19 Dec after the description audit found NC films published with no recorded
constraint. Read it before adding a row or a card for a book whose licence you
have not checked in `licences.tsv`, and read it first if the library is ever
monetised.

## A stated licence carries its URI

Every closing card that names a licence prints that licence's own URL beside it -
`creativecommons.org/licenses/by-sa/4.0/`, `opensource.org/licenses/MIT` - and the URL is
isolated so it keeps its order inside the Arabic line. A licence name without its URI is
not the notice the licence asks for, and the video travels without the page: a viewer who
watches the film on its own sees the card and nothing else.

This is enforced rather than noted. `scripts/video/check_licence_per_video.py` walks the
rows the site serves, finds the spec that claims each page, reads that page's own closing
card as the renderer builds it, and fails when a card names a licence but prints no URI for
it. It is in `check:library` and reads 0 findings over 1399 cards.

This paragraph used to say the opposite: that the gate was not in the chain because 164
cards predated the rule and were queued for one rebuild wave. The queue is gone, and the
correction is worth keeping because a zero here is easy to read as more than it says. The
gate judges the card, which is what the renderer emits, not the frame already published on
archive.org. A green run says every card says what its book's licence requires. It does not
say every served film was rebuilt with that line: the use-the-index-luke re-cuts are the
standing example, and `rights-holds.md` carries their state.

## A gate is a promise about what the step has, not only about what it checks

Twice in one day, wiring a check into the chain took the site down or nearly did. The size guard
went into `check:library`, which runs at the content step, and it lstats `build/index.html`,
which the build makes several steps later: every push would have failed before the build that
would have created the file. Then the video unit modules went in the same place, and they shell
out to `ffmpeg`, which the CI runner does not have.

Both times the check was right and the position was wrong. Before wiring anything, ask what the
step it lands in actually has: source, the tree, the network, build output, or a binary. A gate
that needs something the runner lacks does not guard the site, it stops it deploying, which is
worse than the thing it was guarding against.

## A committed queue is regenerated in the same commit

Three files in this directory are generated from the tree and committed so a person can
read the work instead of rediscovering it:

  video/spec-duration-report.tsv   specs whose declared durations miss their film
  video/licence-credit-queue.tsv   cards whose credit the register does not cover
  video/licences.tsv               the register's two counted columns, specs and closing_cards

Each has a writer with a staleness mode (the register's writer rewrites only its two counted
columns and leaves every column a person wrote byte for byte as it was):

  python3 scripts/video/report_spec_durations.py            # write
  python3 scripts/video/report_spec_durations.py --check    # exit 1 when stale
  python3 scripts/video/report_licence_credits.py           # write
  python3 scripts/video/report_licence_credits.py --check   # exit 1 when stale
  python3 scripts/check-licences-table.py --write-derived   # rewrite the two counted columns
  python3 scripts/check-licences-table.py                   # exit 1 when a row disagrees

The mechanism is the chain, not memory: `pnpm content` runs `content:queues` before
the gates, which rebuilds both files and then asserts with `--check` that the rebuild
happened. A run therefore corrects a stale queue instead of failing on it, and
`--check` is the assertion that the regeneration ran rather than a red light for
someone to interpret at two in the morning.

The convention still stands on top of that, because a commit should carry the file it
changed: whoever commits a spec, a card, a register row or a video-map row
regenerates the queue it feeds in the same commit. The map row belongs in that list
because wiring a film gives a spec something to be measured against - three rows in
the duration queue arrived from one four-film wiring commit in which no spec changed.

The register's counted columns are in this list because they are derived facts and nothing
about them is a judgement: a row cannot be right about how many specs a book has in any way the
tree does not settle. Left to hand edits they drifted far - at 19 Dec 2026 fifteen rows disagreed
with the tree, kinney by 669 specs, and the gate that would have said so existed while nothing ran
it. So the chain runs the write and then the check, and the table cannot be stale at a commit that
ran the chain.

Why it took three passes to get right: these files went stale inside a push three
times in one evening, once because a spec commit was not followed by a regeneration,
once because the rule left out the map row, and once because the file had landed a
push behind. Every one was caught by running `--check`, and none by anyone
remembering a rule. That is the argument for making the correction automatic: a file
that is known stale at its own landing commit teaches the next person that the check
cries wolf, and after that nobody reads it.

## A verdict does not depend on where the gate was pointed

A gate that reads `git diff <base> HEAD` answers a different question on every checkout.
On a shallow clone it answers none: the diff exits 128, and a gate that reads that as
"nothing changed" reports a clean tree it never looked at. The byline gate did exactly
that on 984 specs, and it was green because it was blind, not because the cards were
right. Twice in one evening a red main traced back to the same shape.

So the byline rule reads the tree, not a range:

  video/byline-baseline.tsv   byline findings already counted, one row per finding
  python3 scripts/video/check_spec.py --no-heads --bylines --write-byline-baseline video/specs

Every spec handed to the run is judged, whatever the checkout depth. A finding listed in
the baseline is printed and allowed; a finding that is not listed fails the run; a row
whose finding is gone is reported STALE. The list is the backlog, so fixing a card means
deleting its line in the same commit - the same rule the other baselines here follow
(`closing-forward-baseline.tsv`, `label-baseline.tsv`, `closing-names-accepted.tsv`).
The closing-name list is a row per card rather than a number, because a number measured
against a population that then grew said nothing about which cards were new.

Two gates still read a diff, because they need something the tree does not carry: the
poster gates compare a branch against the tip that deployed, and judging a poster needs
its film. They cannot run whole-tree in a push. What they must do is say which base they
judged against in the same line as the verdict, so a green carries its own scope and
nobody has to reconstruct it from the log above.

## A whole-library gate is one process per book

`check_spec.py` walks what you hand it in series, so a single run over
`video/specs` takes long enough to be killed by a harness timeout, and the
obvious conclusion - "the checker is too slow to run over the library" - is
wrong. The cost is per process, not per spec: one run over the whole tree is one
process reading two thousand four hundred specs, while one process per book
directory, twelve of them in parallel, finishes the library in about thirty
seconds.

```
ls -d video/specs/*/ | xargs -P 12 -I{} python3 scripts/video/check_spec.py \
  {} --licences --closings --bylines --no-heads
```

Split by book, not by file: a book is the unit a finding belongs to, so a
per-book line can be read on its own and a failure names the book that owns it.
`--no-heads` is what makes the pass cheap, and it is the one gate left out -
the running-head render needs a browser and a card render, so heads stay a
per-batch check on the specs you are about to build rather than a library-wide
one.
