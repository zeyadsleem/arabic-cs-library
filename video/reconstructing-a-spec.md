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

Six mit-6100l lectures have now been reconstructed from their delivered files and
measured against them. The count of cards that do not reproduce under the
threshold grows with each lecture, and where the residual sits is the same
every time.

| lecture | cards | open | open cards' means | band the residual peaks in |
| --- | --- | --- | --- | --- |
| 03 | 9 | 5 | 2.69 to 6.96 | item rows (4 of 5), item rows 2 (1) |
| 10 | 10 | 5 | 2.09 to 2.65 | title band (5 of 5) |
| 11 | 10 | 3 | 2.34 to 5.21 | title (1), item rows (2) |
| 12 | 10 | 5 | 2.13 to 3.76 | title (2), item rows (3) |
| 13 | 9 | 5 | 2.23 to 4.33 | title (3), code block (1), item rows (1) |
| 14 | 11 | 8 | 2.07 to 5.13 | item rows (4), title (3), lower band (1) |

Lecture 03 and 10 predate the open-card paragraph, so their numbers were taken
again today from the committed specs against the delivered frames with the
current template; 11 through 14 carry the numbers recorded when they landed.

Two bands carry almost all of it. In the title band the mean sits at 5 to 7,
which is a few pixels of vertical offset on the title, and a card lands just
over the threshold at 2.0 to 2.4 when that is the only band that differs. In
the item band the mean runs 8 to 22, and those cards read 3.6 to 5.2 overall.
No field the template still carries moves either band: coordinate descent over
`title_px`, `item_px` and `item_pad` leaves them where they are, and probes of
the code block's font size, line height and top margin make every trial worse.
A card with no code block (lecture-14 p10) fails in the same item band, so the
code block is not the cause on its own.

The reading is that the delivered clips were drawn by a theme that no longer
exists, and the specs describe the delivered cards rather than the theme. So
from lecture-15 on the method is: transcribe the frame, measure once, record
every open card with its number, and move on. A title-size search is worth one
card only when that card stands out from its own lecture's pattern. Tuning each
card against a drifted template measures the drift again, not the card.
