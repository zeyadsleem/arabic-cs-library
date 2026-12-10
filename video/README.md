# Course video pipeline

One section video in, one MP4 out: cards rendered as HTML, narrated by clips you
supply, assembled with ffmpeg, captioned, and checked against gates that fail
the build rather than shipping a defect.

The look is the library's own: the same paper, ink, rubric red and jade as
`src/app.css`, the same four type families, 1920x1080 at 30 fps.

```
pipeline/
  theme.py      design tokens, running head, the 1920x1080 page shell
  scenes.py     card templates: title, section, takeaway, closing
  render.py     headless Chrome render + font/overflow probe
  captions.py   Arabic captions: one cue per sentence, snapped to pauses
  assemble.py   stills -> MP4: reveals, dips, progress bar, audio
  qc.py         the gates
  build.py      the CLI that runs all of it for one spec
specs/          one JSON per video: scenes, copy, narration text
fonts/          self-hosted woff2, never the CDN (a fallback font is silent)
```

## The input contract, per video

Two things, and nothing else:

1. **A spec** (`specs/<book>/<section>.json`): the scenes in order, each with a
   template, its copy, the narration text, and the reveal moment.
2. **One WAV per scene**, named `<scene id>.wav`, in a directory you pass with
   `--audio-dir`.

Audio the pipeline accepts and fixes on its side: 24 kHz or 48 kHz, mono,
16-bit. Each clip is resampled to 48 kHz before concat (a 24 kHz clip joined
after a 48 kHz one is otherwise read at half speed and the track comes out at
half length - this bit us once), the track is normalised to -16 LUFS with a
-1.5 dBTP ceiling, and the picture is timed from the real clip durations, never
from an estimate.

The only thing worth insisting on: **one file per scene**, not one per section.
The scene boundary is the clip boundary, which is what makes a card land on the
frame the voice reaches it.

## Run it

```
python3 video/pipeline/build.py \
  --spec video/specs/sicp/1-1-elements.json \
  --out /tmp/pilot/1-1 \
  --audio-dir /tmp/pilot/1-1/vo
```

Outputs, next to each other: `<name>.mp4`, `<name>.ar.vtt`, `<name>.ar.srt`,
`poster.jpg`, and `qc.json`. Rendering and encoding are resumable: a killed run
leaves the finished cards and segments on disk and the next run continues from
there. That matters on a single core, where 1080p x264 runs at about 1x realtime.

## How a card is built

Every card renders twice: state **B** is the finished card, state **A** is the
same page with `.late` hidden by `visibility` (not `display`), so the reveal is a
crossfade over an identical frame instead of a jump. Chrome does the rendering
at 1.25x and ffmpeg downscales to 1080p; that supersampling is what keeps Arabic
crisp. Between scenes the picture dips through the paper colour: two blocks of
Arabic crossfading over each other look muddy, and a dip makes the join exact so
the audio cannot drift. The progress bar is an overlay of a colour strip, not a
`drawbox` - `drawbox`'s `t` is thickness, not time, so an animated drawbox draws
nothing at all.

## Captions

A paragraph SRT gives cues 20 seconds long, which native caption rendering puts
over half a phone screen. `captions.py` splits each paragraph at its sentences,
estimates each boundary by character share, then snaps it onto a real pause
found with `silencedetect` in the voice track. Long sentences are cut at a comma
or colon so a cue stays two lines wide on a phone. Output is both VTT (for the
web player) and SRT.

## The gates

`qc.json` records every gate. A failing gate exits non-zero; `--allow-fail`
writes the outputs anyway for inspection.

| gate | catches |
|---|---|
| render | a font that did not load (silent fallback), text that leaves its box |
| media | duration off the plan, wrong resolution or codec, audio not matching the picture |
| audio | loudness off -16 LUFS, true peak above -1.5 dBTP, a track that is barely there, silence longer than 3 s |
| cuts | black frames that are not the intended dips, a scene whose first frame does not match its card (SSIM) |
| poster | a missing or flat poster frame |
| captions | cues out of order, past the end, too long, or too fast to read |

Each one exists because a real defect got through: the halved narration track,
the poster gate reading a statistic ffmpeg does not emit, and a title that
looked wrong at 100%.

## Where the videos should live

Not in this repository. GitHub Pages caps a published site at 1 GB and a
repository at a recommended 1 GB, with a 100 GB/month soft bandwidth limit, and
the site's `static/` tree is already 387 MB. One 12.5 MB overview video fits;
3,500 of them do not.

**Recommendation: a Cloudflare R2 bucket behind a custom subdomain, with the
site staying on Pages.** R2 charges nothing for egress, which is the cost that
kills every other host at video scale.

Free tier (Cloudflare's published numbers): 10 GB-month of storage, 1 million
Class A operations, 10 million Class B operations, egress free. Beyond it:
$0.0185 per GB-month for new subscriptions from 1 January 2027 ($0.015 today),
$4.50 per million Class A, $0.36 per million Class B, egress still free.

At 3,500 videos of about 8 MB each (roughly 90 seconds at 1080p), that is 28 GB
stored: 18 GB billable, about **$0.33/month**, and reads are inside the free
Class B allowance for roughly a million video views a month. At the pilot's
5 minutes and 13.6 MB each, 47 GB stored, about **$0.70/month**. There is no
scenario in this project where the video bill is large; the storage is the whole
cost and egress is free.

Sources: <https://developers.cloudflare.com/r2/pricing/>,
<https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits>.

Alternatives, and why not first: Backblaze B2 (10 GB free, then $6/TB-month,
free egress only through Cloudflare) is fine but adds a second vendor for the
same result; Bunny Storage plus CDN is cheap but metered on delivery, which is
the number that grows with viewers; YouTube unlisted is free and unlimited but
puts the videos on someone else's player with their branding, and its upload
quota is a few videos a day, not thousands.

**Where the first video lives:** the SICP overview is already in the repo at
`static/media/sicp/overview.mp4` because one file fits and it needed to be live
today. The first *pipeline* video should go to the R2 bucket, and the player
already takes any URL in the book's `video.src`, so moving it later is a one-line
change per book, not a redesign.

## Rebuilding after a visual change

`build.py` caches rendered cards in `work/png/` and per-scene video segments in
`work/seg-<scene id>.mp4`. Editing the theme or a spec and re-running reuses the
old cards and segments, so the video comes out byte-identical while every gate
still passes: the render gate compares the video against the cached cards, so it
cannot see a stale card. After any change that alters how a card looks, delete
the cache first:

    rm -rf <out>/work/png <out>/work/seg-*.mp4 <out>/work/segments.txt

Narration clips under `work/clips/` and the staged WAVs can stay.

## The font half of the render gate (resolved 2026-12-10)

The probe used to report `Reem Kufi` and `IBM Plex Sans Arabic` as not loaded.
Two causes, both in the probe rather than in the fonts:

1. It asked for each family at the default 400 weight. The cards set Arabic at
   weight 600, the subsetted 400 face is never loaded, so the answer was for a
   weight nothing on the card uses.
2. The family list was hardcoded and included `Reem Kufi`, which fonts.css
   declares but no card applies, so it could never load and reported false
   forever.

The probe now reads the families from the computed style of the rendered page
and checks each at the weights the cards use (600, 500, 400). On a section card
it reports `IBM Plex Sans Arabic` and `IBM Plex Mono`, both loaded, and nothing
else.

The rule stays as it was: a font result is a line in the gate output and in
qc.json (`font_notes`), never a failure, because the visual check is what
decides. The overflow half stays enforced, and a card that was never checked at
all still fails.

Audio is normalised with `loudnorm` and then limited with `alimiter` at -1.5 dBFS.
`loudnorm` in linear mode does not enforce true peak, so a clip whose peak shape
overshoots lands above the ceiling; the limiter is what makes the -1.5 dBTP
number above the number that is actually delivered, and the gate checks the same
-1.5 rather than a looser one.

The media gate allows the muxed duration to drift from the planned total by one
frame per segment, because every segment rounds to the frame grid and those
roundings add up. Without that budget a correct twelve-scene render fails by
construction.

## Provenance: which page and which pipeline made this file

A delivered mp4 is only as fresh as the page text its cards were written from
and the pipeline code that drew and cut it. Both move, so every render records
both in `qc.json`:

    "provenance": {
      "spec": "video/specs/sicp/5-2-the-simulator.json",
      "spec_commit": "3c4527899...",
      "page": "content-src/sicp/c5-computing-with-register-machines/5-2.md",
      "page_commit": "19e30c6b0...",
      "narration_source": "Achird reading of the narration text in this spec; ...",
      "pipeline_commit": "3aa9c23cd...",
      "pipeline_dirty": false
    }

The spec declares the input half (`provenance.page` and
`provenance.narration_source`); `build.py` fills in the commit of that page at
render time, the pipeline commit, and whether `video/pipeline` had uncommitted
changes. `narration_source` is declared, not derived: the words come from
outside the repo, so the spec has to say where.

Ask the tree which renders are stale:

    python3 video/pipeline/provenance.py /tmp/pilot/*/
    python3 video/pipeline/provenance.py --json /tmp/pilot/5-2/

It reports a render as stale when the page has a newer commit than the one
recorded, or when anything under `video/pipeline` changed after the recorded
pipeline commit. A render whose `qc.json` predates this block reports "no
pipeline commit recorded" and should be treated as stale until re-rendered.
