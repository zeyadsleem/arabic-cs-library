# Reconstructing a spec from a clip that already serves

When a row serves an MP4 and has no spec, the spec is read off the delivered
file, not off the page and not off the label. A spec written from the label
cannot disagree with the label, so a gate that compares them can never fail.

## 1. Fetch the file the row points at

Take the name from `src/lib/video-map.json`, never from a batch upload name:

```
https://archive.org/download/arabic-cs-library-videos/<stem>.mp4
```

Record the byte count and sha256 from
`https://archive.org/metadata/arabic-cs-library-videos`, and the length from
`ffprobe -show_entries format=duration`. The mp4's length is the truth; the
spec's duration fields are staging estimates and must agree with it.

## 2. Find the cuts

```sh
ffmpeg -v error -i CLIP.mp4 -vf "fps=10,scale=96:54,format=gray" -f rawvideo -
```

In numpy: mean absolute difference between consecutive frames. A cut is a frame
whose difference is above 0.9; merge cuts closer than 0.6 s apart. Boundaries
are 0, the merged cuts, and the file's duration, so the segment lengths sum to
the file's length. `check_spec` reports a declared set that does not.

Cross-check: the delivered `.vtt` cue starts land within 0.1 s of a cut. If a
cue start sits far from any cut, the cut detection is wrong, not the caption.

**A gate result is evidence about the frames it sampled, nothing more.** Three
mit-6100l clips have now lost a card to a detector that was working exactly as
written: lectures 03 and 15 changed cards without moving the whole frame enough
(the title band moved 1.85 where the frame moved 0.82), and lecture-17 changed from
its title card to its first section card as a slow crossfade over 8.3 to 8.9 s,
which moves the whole frame 1.14 and the title band 1.53 because both cards print a
large title in the same band. So a detector needs both bands, and it still cannot
see a fade. A fade and a reveal are told apart by where they sit relative to the
boundary, not by their shape: both are a ramp, and what separates them is whether
the card on the far side of it is the same card, which only the frames either side
can settle. Lecture-17 shows the cost of getting that wrong the other way round: one
scene there holds a fade at 8.3 s and a reveal at 11.4 s, and a reading that took
the reveal for the cut gave the title card 11.1 s where the file gives it 8.4.
Check for a fade, not only for a cut. The signal that a scene needs looking at is
its length: a scene that runs unusually long for its lecture is a scene to sample
frames inside, at a quarter and a half of the way through, and compare them. A
boundary the detector found is a claim about the frames it read, and the frames it
skipped are where the missing card is. The detector this section describes is
`scripts/video/find_merged_scenes.py`, and `video/finding-merged-scenes.md` carries
its thresholds and what a duration prefilter would miss.

## 3. Transcribe each card from its frame

```sh
ffmpeg -v error -ss <mid-scene> -i CLIP.mp4 -frames:v 1 -vf scale=960:540 frame.png
```

Read the image and copy the card's own words: the kicker, the English title
line, the Arabic title, every item, the code caption and the code. The page
tells you what the lesson is about; the frame tells you what the card says, and
the two are not always the same. Where they differ, the frame wins and the
difference goes in the report.

### The one line a frame may not authorise

A licence line is the exception to "the frame wins". Older builds sometimes print
a marker the book's own terms do not grant: several served ostep clips end on
"(CC BY)", while ostep's preface says the book is copyrighted with the usual
protections and is not open source. Transcribing that faithfully preserves a
record, but it also hands a false claim to whoever rebuilds the clip.

So for a licence line the two jobs are split:

- `scenes[n].note` carries the correct current form, taken from the book's own
  terms (`video/licences.tsv` and the evidence URL behind the row), because that
  field is what a rebuild reads.
- `provenance.observed_card_text` carries one sentence saying what the delivered
  frame actually printed, which scene it was on, and that the spec's note is not
  that text. Example shape: "The delivered closing card prints (CC BY) for
  ostep; the book grants no licence, so this spec's closing note is the credit
  alone and the marker in the frame is recorded here only."

A rebuild reads `note`. Nothing reads `observed_card_text`, and nothing should
copy it into a card.

### A line the card does not carry

The mit-6100l clips were built before the closing template drew an English
title line above the Arabic title, so their closing cards print the Arabic
alone. The frame wins here too: the spec leaves `title_en` off the closing
card, because a spec that prints a line the delivered card does not carry
describes a video nobody has watched, and the next rebuild from that spec
would ship a different last card. That is a card defect, not a spec defect,
and it belongs on the closing-card rebuild list rather than in the spec. It is
recorded once here because it is a class: every mit-6100l clip of that era
carries it, and thirteen provenance entries saying the same thing would be
noise.

`check_spec`'s closing-bilingual gate reports this as a spec problem. Same
gate, two dispositions: a spec that disagrees with the delivered card is a
spec defect and is fixed in the spec; a delivered card that lacks what the
template now draws is a card defect and is fixed by a rebuild. Read which one
the report describes before editing either.

## 4. Narration

If the clip carries delivered captions, each scene's narration is the cues whose
start falls inside that scene, joined in order. If it carries none, write the
narration and say so in `provenance.narration_source`, naming who wrote it. A
spec that pretends to be a transcript is worse than one that says it is a
reconstruction.

## 5. Re-render and compare

Build the card with `scenes.build(scene)`, wrap it in
`theme.page(body, "B", head_left=..., head_right=...)` (state `B` is the
revealed card), render it with `render.render`, and extract the delivered frame
at the same mid-scene time. Downscale both to 480x270, crop the bottom 20 px
(the delivered clip carries a progress bar there), and compare grayscale.

**A match is a mean absolute difference at or below 2.0 with no pixel differing
by more than 8.**

That number was measured, not chosen. A card rebuilt from its own spec against
its delivered frame reads 1.88 mean with zero pixels over 8. A card whose words
match but which was rendered by an older theme reads 6.5 to 8.0 and does not
improve for any item size or padding, so a mean above about 3 means either the
words differ or the theme did. Check the words first, then the theme.

A plausible mean is not evidence. Lecture-03's title card read 2.69 before and
2.69 after the clip was re-cut to its ten real scenes, because the old merged
scene's midpoint happened to fall inside that same card: the number was right
by luck while the scene was twice as long as the file's and a card was missing
from the spec entirely. A mean that lands near the same value twice is only
worth reading when each number came from a frame of the card it claims to
measure. Measure frame per card, and never one frame for two cards.

## 6. When the file cannot be reproduced

Leave the spec describing the delivered file, record the drift in `provenance`
with both numbers (the control card's mean and this card's), and do not rebuild
that clip to chase pixel identity. A false licence claim in a frame is not drift:
that one goes in `provenance.observed_card_text` and the note carries the correct
form, as above. A theme that no longer exists cannot be
matched by tuning a field.

## 7. What the gates will and will not tell you

`check_spec --bylines` checks the duration lead, the bylines and the closing
card against its destination page. It does not compare a card to the delivered
frame. That comparison is yours to take, and the number belongs in your report.

## 8. The drift is book-level, not per card

Nine mit-6100l lectures have now been reconstructed from their delivered files
and measured against them. The count of cards that do not reproduce under the
threshold grows with each lecture, and where the residual sits is the same
every time.

| lecture | cards | open | open cards' means | band the residual peaks in | type scale of the delivered cards |
| --- | --- | --- | --- | --- | --- |
| 03 | 10 | 6 | 1.27 to 7.73 | item rows (5 of 6), code or lower (1) | current |
| 10 | 10 | 5 | 2.09 to 2.65 | title band (5 of 5) | current |
| 11 | 10 | 3 | 2.34 to 5.21 | title (1), item rows (2) | current |
| 12 | 10 | 5 | 2.13 to 3.76 | title (2), item rows (3) | current |
| 13 | 9 | 5 | 2.23 to 4.33 | title (3), code block (1), item rows (1) | current |
| 14 | 11 | 8 | 2.07 to 5.13 | item rows (4), title (3), lower band (1) | current |
| 15 | 11 | 10 | 2.61 to 7.66 | title (6), item rows (4) | current |
| 16 | 11 | 11 | 3.44 to 7.66 | title (8), item rows (3) | about 0.78 of current |
| 17 | 11 | 11 | 3.25 to 7.27 | title (7), item rows (4) | about 0.78 of current |

Bands are read off the same 480x250 comparison image: rows 0 to 110 are the
title band, 110 to 180 the item rows, 180 to 250 the code block or the lower
part of the card. A card's peak band is where its largest mean sits. The rows
for 03, 15, 16 and 17 carry means and bands measured together today from the
committed specs against the delivered frames; 10 through 14 carry the numbers
recorded when they landed, whose bands were read the same way.

Two bands carry almost all of it. In the title band the mean sits at 5 to 10,
which is a few pixels of vertical offset on the title, and a card lands just
over the threshold at 2.0 to 2.4 when that is the only band that differs. In
the item band the mean runs 8 to 22, and those cards read 3.6 to 5.2 overall.
No field the template still carries moves either band: coordinate descent over
`title_px`, `item_px` and `item_pad` leaves them where they are, and probes of
the code block's font size, line height and top margin make every trial worse.
A card with no code block (lecture-14 p10) fails in the same item band, so the
code block is not the cause on its own.

The type-scale column is measured, not assumed. A lecture is marked current when
at least one of its cards reproduces under the threshold at the house values, so
its delivered cards were drawn at the size the templates still use; 03 keeps
four such cards and 15 keeps one. Lectures 16 and 17 keep none, and there the
failure is a different thing: the delivered cards print the same templates at
about 0.78 of the current type size in the same column. That was measured by
sweeping the size at house geometry, not inferred. Lecture-16's title card goes
from 5.87 at 92 px to 2.55 at 60 px and no further, and its memoization card
from 7.66 at 84/31 to 5.01 at 68/25. The stage is not the cause: the header rule
and both header strings match the delivered frame at 1:1 (mean 0.36 between the
frames of lectures 15 and 16, 1.04 between a render and its frame), and the card
column keeps the same width and the same baselines. Only the type inside the
column differs.

So the residual is a property of when the clip was built, which is what the
column is for. Read as a rebuild map: for 03 and 10 to 15 a rebuild would
reproduce the current templates and move a title by a few pixels and an item row
by a few more, so the delivered card and a rebuilt one are the same card at two
template versions; for 16 and 17 a rebuild would change the type size on screen
by about a fifth, which is a visible difference and a decision rather than a
correction. Neither is a reason to edit a spec.

From lecture-15 on the method is: transcribe the frame, measure once, record
every open card with its number, and move on. A title-size search is worth one
card only when that card stands out from its own lecture's pattern. Tuning each
card against a drifted template measures the drift again, not the card.

## Two specs, one page

A page can end up with two spec files, because a spec is named after the clip it
describes and clips get rebuilt under new names. The rule that settles it without
reading either file's cards: the spec that describes the file that serves stays,
and the other is withdrawn. If neither describes the served file, the served file
gets a new spec.

Settle it from evidence, not from the filename. Read the row's `src` in
`src/lib/video-map.json`, then compare each candidate's `provenance.page` and its
declared durations against that file's length. A spec whose scenes add up to a
different runtime is describing a different cut, and the file that serves wins
whatever the two files are called.

Four cases on 14 December 2026 were settled this way: mit-6100l lecture-01, 22 and
23, and better-auth getting-started. In the first three the spec already on main
described the served file; in the fourth the served file was a per-chapter build
made that day and the older spec described a two-day-old single-page clip that no
longer serves.

## Report the match per card, not per clip

"The spec reproduces the file" is not one property. On the eight ostep rows the
closing card compared at mean 1.03 while the ten cards before it read 5.9 to 7.6 on
the same files, because the closing template is the current one and the body cards
came from an older deck. A single number for the clip would have hidden that.

So the comparison is per card, and the count that matters is how many cards are over
the threshold, not the average: "10 of 10 match" and "1 of 11 matches, mean 3.2" are
different claims about the same spec.

Two deck-generation shapes found this way, both from the same era:

- The English line on a section or takeaway card sits at the LEFT margin of the text
  column, at roughly 0.4 x the title size, where the current theme draws it
  right-aligned. One line of `extra_css` per such card fixes it:
  `.title-en{text-align:left!important}`. On mit-6100l lecture-10 that took ten cards
  from 2.1 to 2.7 down to 1.05 to 2.07.
- An older theme also renders Arabic narrower at the same nominal size, on a warmer
  ground, with a small progress bar at the bottom left. On ostep that keeps a body
  card above the threshold at any type scale, so the card cannot be made to match and
  the divergence is recorded rather than chased.

## Take the frame at the end of the scene, not the middle

A section card builds up: kicker and title first, then the items, then the code block,
each on its own reveal. A frame taken at the scene's midpoint catches whichever state
the reveal had reached, so comparing it against a fully rendered card reports a
difference that is only timing. On mit-6100l lecture-16 that alone read 6.10 for a
card whose words and type were right.

Compare at the scene's end, a few tenths of a second before the cut, and render the
card with every reveal done. The same card then reads what the delivered card reads.
A card that still differs after that has a real difference in it.

## A mixed-script title and the renderer's base direction

A closing card whose title starts in Latin and continues in Arabic lays out in
whatever base direction its renderer declares. The kinney theme declares none and
relies on `dir="auto"`, so "TypeScript للويب الكامل" came out left to right and the
card read 5.52; `direction:rtl` on the title brought it to 1.18.

That is a property of the renderer, not of the card. The go-tour and ostep renderer
emits `<html dir="rtl" lang="ar">` with no `auto` anywhere, so the same title lays
out correctly there and needs no override. Check the base direction before adding
one, and do not carry the override to a deck that already declares RTL.
