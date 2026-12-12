# Lesson video pipeline

One lesson in, one MP4 out: cards rendered as HTML in headless Chrome, narrated
by one clip per scene, assembled with ffmpeg, captioned, and checked against six
gates that fail the build instead of shipping a defect.

The look is the library's own: the same paper, ink, rubric red and jade as
`src/app.css`, the same four type families, 1920x1080 at 30 fps.

```
scripts/video/
  theme.py        design tokens, running head, the 1920x1080 page shell
  scenes.py       card templates: title, section, takeaway, closing
  render.py       headless Chrome render + font and overflow probe
  narrate.py      narration: text out per scene, one WAV back per scene
  captions.py     Arabic captions: one cue per sentence, snapped to pauses
  assemble.py     stills to MP4: reveals, dips, progress bar, audio
  qc.py           the six gates
  build.py        the one command: render, narrate, assemble, caption, gate
  provenance.py   which page and which pipeline commit made a file
video/specs/      one JSON per video: the input half
video/fonts/      self-hosted woff2 + fonts.css, never the CDN
```

## The one command

```
python3 scripts/video/build.py \
  --spec video/specs/sicp/1-1-elements.json \
  --out /tmp/video/sicp-1-1 \
  --audio-dir /tmp/vo/sicp-1-1
```

Exit status is the verdict: 0 when all six gates pass, 1 when any fails, and the
failing gate prints what it caught. `--allow-fail` writes the outputs anyway for
inspection.

Next to each other in `--out`:

```
sicp-1-1-elements.mp4      1920x1080 30fps H.264 yuv420p + AAC 48k mono
sicp-1-1-elements.ar.vtt   captions for the web player
sicp-1-1-elements.ar.srt   the same cues for YouTube
poster.jpg                 the poster frame
qc.json                    every gate, every measured number, the provenance
work/                      cards, segments, staged clips (safe to delete)
```

Without `--audio-dir` the picture is built and the visual gates still run; the
audio gates are reported as skipped. That is a rehearsal, not a video, and a
scene whose `reveal_at` is `"auto"` has nothing to snap to, so it stays in state
A for its whole duration: the rehearsal shows titles and heads, not the finished
cards. A numeric `reveal_at` reveals normally, which is how to look at a card
without paying for narration.

## Inputs, and where each one comes from

| input | where it comes from | notes |
|---|---|---|
| the spec | `video/specs/<book>/<section>.json`, authored by hand from the lesson page | scenes in order, each with a template, its copy, the narration text and the reveal moment |
| narration clips | `scripts/video/narrate.py --engine gemini`, or any TTS you trust, dropped in `--audio-dir` | one WAV per scene, named `<scene id>.wav`; 24 kHz or 48 kHz, mono |
| fonts | `video/fonts/*.woff2` through `video/fonts.css` | self-hosted on purpose: a CDN fallback font is silent and wrong |
| Chrome | `google-chrome` on `PATH` (`CHROME` overrides) | headless; renders at 1.25x and ffmpeg downscales, which is what keeps Arabic crisp |
| ffmpeg / ffprobe | `PATH` | 8.1 in this sandbox |

Nothing else is an input. The spec is the whole contract: if the picture is
wrong, the spec is wrong, and the render gate says where.

A spec declares `id` (`<book>/<section>`), `book`, `title`, `head_left` and
`head_right` (both must carry English, enforced: `English (عربي)`), `voice`,
`poster`, and `scenes[]`. Each scene has a `template` (`section`, `takeaway`,
`closing`, ...), its copy, `reveal_at` (a number of seconds, or `"auto"` for the
first real pause in that scene's clip), and `narration`. `provenance.page` and
`provenance.narration_source` are declared in the spec because neither can be
derived.

## Models and APIs

One model is called, and only when you ask `narrate.py` to synthesise:

| what | detail |
|---|---|
| model | Gemini 3.8 Flash TTS, `gemini-3.8-flash-tts` |
| endpoint | `POST https://generativelanguage.googleapis.com/v1beta/interactions`, one request per scene |
| output | unary requests return a complete 24 kHz mono 16-bit WAV; it is written straight to disk |
| voice | `voice.name` from the spec (`Achird` in every spec so far) |
| style | `voice.register` from the spec, passed as the turn's `speech_metadata.style` |
| key | `GEMINI_API_KEY`, or `GOOGLE_API_KEY` as a fallback, in the environment of whoever runs `narrate.py --engine gemini` |

No key is in the repository, and none is in the sandbox vault as of 2026-12-12.
Without it the narration half is the only missing input: `narrate.py --engine
staged` writes the exact text per scene as `<scene id>.txt` plus a manifest, and
`--check` verifies the clips that come back (names match scene ids, mono,
audible, within a sane range of the word-count estimate). A clip of pure digital
silence is refused before anything renders, by scene id, because loudnorm would
otherwise measure -inf and die inside ffmpeg with a message about loudness.

No other model is involved. The narration text is written by a person into the
spec; nothing in this pipeline generates prose, and nothing needs a model key to
render, assemble, caption or gate a video.

## Cost

Pricing read from Google's own page on 2026-12-12
(<https://ai.google.dev/gemini-api/docs/pricing>): output audio $9.00 per 1M
tokens, and audio runs at 25 tokens per second, which the page states as
$0.00225 per 10 seconds of audio. That is **$0.0135 per minute of narration**,
doubling to $0.027 on 2027-01-01. Input text is $0.50 per 1M tokens, which is
fractions of a cent for a lesson.

So a lesson is priced by its own length: a 4.5 minute video costs about $0.06 of
TTS today and about $0.12 from January. The rendering, encoding, captioning and
gates are free and local.

## Wall clock

Measured in this sandbox, which reports 1 vCPU and 2 GB of RAM (the pilot ran on
a 12-core box, so its numbers are not this box's):

| step | measured |
|---|---|
| 20 card states (10 scenes, A and B) | 29s, about 1.5s per card |
| a 5 second two-scene video, end to end | 16s |
| a 4:38 ten-scene video, picture only: cards, ten segments, mux, all six gates | 6m07s in total, about 1.3x the video's length: 40s of cards, 290s of x264, 37s of mux and gates |
| the same lesson with sound: 5m05.3 of video, 48 caption cues, 16.0 MB | 9m08s end to end, about 1.8x the video's length, all six gates passing |

Encode is the cost, not the cards: x264 at 1080p30 runs slower than realtime on
one core, so budget roughly twice the video's length per video on a box like
this one, and the number falls with cores.

## File naming

| thing | convention | example |
|---|---|---|
| spec | `video/specs/<book>/<section>.json` | `video/specs/sicp/1-1-elements.json` |
| spec id | `<book>/<section>` | `sicp/1-1-elements` |
| scene id | `<book-slug>-<section>-p<NN>` | `sicp-1-1-p03` |
| narration clip | `<scene id>.wav` in `--audio-dir` | `sicp-1-1-p03.wav` |
| video | `<section>.mp4`, or `<section>-v<N>.mp4` when the spec sets `version` | `1-1-elements.mp4` |
| captions | `<same stem>.ar.vtt`, `<same stem>.ar.srt` | `1-1-elements.ar.vtt` |
| poster | `poster.jpg` in `--out` | `poster.jpg` |
| gate report | `qc.json` in `--out` | `qc.json` |
| work | `<out>/work/{png,clips}/`, `<out>/work/seg-<scene id>.mp4` | |

A re-render must never land on the filename an uploader already holds, which is
what `version` is for: bump it and the file is obviously new.

## The six gates

`qc.json` records every gate. A failing gate exits non-zero.

| gate | catches |
|---|---|
| render | a font that did not load (silent fallback), text that leaves its box, a code line wider than its box (it clips sideways while the bottom edge looks fine), an HTML entity printed as text, box-drawing characters in a code card, an Arabic waw glued to a Latin token, a `?` in a bilingual head |
| media | duration off the plan, wrong resolution or codec, audio not matching the picture |
| audio | loudness off -16 LUFS, true peak above -1.5 dBTP, a track that is barely there, silence longer than 3s |
| cuts | black frames that are not the intended dips, a scene whose first frame does not match its card (SSIM 0.90) |
| poster | a missing or flat poster frame |
| captions | cues out of order, past the end, too long, or too fast to read |

Each exists because a real defect got through once: a narration track at half
length, a poster gate reading a statistic this ffmpeg does not emit, a title that
looked wrong at 100%.

The render gate also reads the spec's own text, before any pixels, because three
shapes got past every visual check and were caught by eye on real specs: a tree
diagram drawn with box-drawing characters (IBM Plex Mono has no glyph for them,
so it renders `|` and `=` and reads as a typo), an item whose first character is
Arabic and whose second is Latin (`وsafeParse`: the bidi algorithm sees one mixed
run and puts the waw on the wrong side), and a `?` in a bilingual running head
(it reorders to the wrong end of the line). Each message names the scene and
quotes the offending line, so the fix needs no re-reading of the spec.

A code block clips sideways as well as downwards. A line wider than the box
leaves the element's bottom edge well inside the frame, so a check that only
looks at the bottom edge passes a video showing a truncated line; the probe
measures each line on its own and the gate quotes the one that does not fit.

Font loading is reported, never enforced. The probe reads the families the page
actually applies and checks them at the weights the cards use (600, 500, 400);
a font result is a line in `qc.json` and the gate output, and the visual check is
what decides.

## Resumability, and the cache trap

Rendering and encoding resume: a killed run leaves the finished cards in
`work/png/` and the finished segments in `work/seg-*.mp4`, and the next run
continues from there. Narration already synthesised is not paid for twice.

Two traps. First, the render gate compares the video against the cached cards,
so it cannot see a card that is stale. After any change to the theme or to how a card
looks, delete the cache first:

```
rm -rf <out>/work/png <out>/work/seg-*.mp4
```

Staged clips under `work/clips/` and the narration WAVs can stay.

Second, segments cache by scene id, not by duration. A rehearsal built with
estimated durations and then re-run with real clips in the same `--out` reuses
the old segments and produces a video of the wrong length. The media gate catches
it, but the fix is to give a rehearsal its own `--out` and keep the real run's
directory clean.

## How many at once, and what actually limits it

Measured here on 1 vCPU, four runs of the same 5 second two-scene video:

| concurrent builds | wall clock each | throughput |
|---|---|---|
| 1 | 16s | 16s per video |
| 2 | 32s | 16s per video |
| 4 | 71s | 18s per video |

Throughput is flat and every run passed all six gates, so concurrent builds do
not corrupt each other as long as each one gets its own `--out` (they share
nothing else: cards, segments, staged clips and the QC report all live under
`--out`). But on one box they buy nothing either: the work is CPU, and one core
divides. **One sandbox renders one video at a time; scale comes from more
sandboxes, not from more processes in one sandbox.** Four concurrent builds on
2 GB of RAM were fine, so memory is not the ceiling at this size.

Per-account limits, from the providers' own pages:

- **Gemini API** (<https://ai.google.dev/gemini-api/docs/rate-limits>): limits are
  applied per project, not per key, measured as requests per minute, tokens per
  minute and requests per day, and they vary by model and tier (Free, Tier 1,
  Tier 2, Tier 3). There is also a spend-based limit per rolling 10 minutes: $10
  on Tier 1, $200 on Tier 2 and 3. The page publishes per-model TPM for TTS
  models (Gemini 2.5 Flash TTS is listed at 100,000 TPM) but no separate table
  for `gemini-3.8-flash-tts`. A lesson is about ten requests, so request rate is
  never the wall; the spend cap is the only one worth watching if a fleet of
  agents synthesises at once, and at $0.0135 per minute of narration it is far
  above anything this library will spend.
- **YouTube Data API** (<https://developers.google.com/youtube/v3/determine_quota_cost>):
  the default allocation is 100 `videos.insert` calls per day in their own
  bucket, plus 10,000 units per day for everything else, resetting at midnight
  Pacific. That caps uploads at about 100 videos a day per project, which is the
  second bottleneck after encoding, and the reason a whole-library run needs
  uploads paced across days.

## Provenance

A delivered MP4 is only as fresh as the page text its cards were written from
and the pipeline code that drew and cut it. Every render records both in
`qc.json`:

```
"provenance": {
  "spec": "video/specs/sicp/1-1-elements.json",
  "spec_commit": "…",
  "page": "content-src/sicp/…md",
  "page_commit": "…",
  "narration_source": "Achird reading of the narration text in this spec",
  "pipeline_commit": "…",
  "pipeline_dirty": false
}
```

Ask the tree which renders are stale:

```
python3 scripts/video/provenance.py /tmp/video/*/
python3 scripts/video/provenance.py --json /tmp/video/sicp-1-1/
```

It reports a render as stale when the page has a newer commit than the one
recorded, or when anything under `scripts/video` changed after the recorded
pipeline commit.

## Where the files should live

Not in this repository. GitHub Pages caps a published site at 1 GB and a
repository at a recommended 1 GB, with a 100 GB/month soft bandwidth limit, and
the site's `static/` tree is already 387 MB. One 12.5 MB overview video fits;
3,500 of them do not.

**Recommendation: a Cloudflare R2 bucket behind a custom subdomain, with the
site staying on Pages.** R2 charges nothing for egress, which is the cost that
kills every other host at video scale. Free tier: 10 GB-month of storage, 1M
Class A and 10M Class B operations, egress free. Beyond it: $0.0185 per GB-month
for new subscriptions from 2027-01-01 ($0.015 today), $4.50 per million Class A,
$0.36 per million Class B, egress still free. At 3,500 videos of about 8 MB
(roughly 90 seconds at 1080p) that is 28 GB stored, 18 GB billable, about
**$0.33/month**; at the pilot's 5 minutes and 13.6 MB each, 47 GB stored, about
**$0.70/month**.

Sources: <https://developers.cloudflare.com/r2/pricing/>,
<https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits>.

The player already takes any URL in a book's `video.src`, so where a file lives
is one line per book, not a redesign. The SICP overview sits in the repo at
`static/media/sicp/overview.mp4` because a single file fit and it needed to be
live that day.

## Rebuilding after a visual change

Editing the theme or a spec and re-running reuses the old cards and segments, so
the video comes out byte-identical while every gate still passes. Delete the
cache (above) and re-run to see the change.
