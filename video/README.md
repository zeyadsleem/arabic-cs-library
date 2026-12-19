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
card, and fails when a card names a licence but prints no URI for it. It is not yet in
`check:library`, because 164 cards predate this rule and are queued for one rebuild wave;
until that wave lands the check runs by hand.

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

Two files in this directory are generated from the tree and committed so a person can
read the work instead of rediscovering it:

  video/spec-duration-report.tsv   specs whose declared durations miss their film
  video/licence-credit-queue.tsv   cards whose credit the register does not cover

Each has a writer with a staleness mode:

  python3 scripts/video/report_spec_durations.py            # write
  python3 scripts/video/report_spec_durations.py --check    # exit 1 when stale
  python3 scripts/video/report_licence_credits.py           # write
  python3 scripts/video/report_licence_credits.py --check   # exit 1 when stale

The rule: whoever commits a spec, a card or a register row regenerates the queue it
feeds in the same commit. Neither check is in the chain yet, and the convention is
what keeps the files true until they are. It is the same rule that applies to a
map-touching patch: derive the number at the tip you are committing on, and say
which tip that was.

The reason it matters more than tidiness: the first version of the duration queue
landed one push out of date, because the specs it describes were measured in the
same push. A file that is known stale at the commit it landed on teaches the next
person that the check cries wolf, and after that nobody reads it.
