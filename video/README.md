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
| audio | loudness off -16 LUFS, true peak clipping, a track that is barely there, silence longer than 3 s |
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

## Known limitation: the font half of the render gate

Unresolved as of 2026-12-10, bounded investigation stopped here on purpose.

Symptom: probing a card page written to a scratch directory reports
`Reem Kufi` and `IBM Plex Sans Arabic` as not loaded, while the same card
rendered through `build.py` reports both loaded. `Noto Naskh Arabic` and
`IBM Plex Mono` report loaded in both cases.

What was ruled out: it is not the viewport (reproduced at 800x600 and
1920x1080), not the virtual-time budget (reproduced at 2000, 4000 and 8000 ms),
not a missing font (video/fonts.css declares 8 faces for Reem Kufi and 12 for
IBM Plex Sans Arabic), and not the text sample passed to `document.fonts.check`
(Latin, Arabic and no sample all give the same answer).

The honest summary: the font probe does not work outside a build, and the visual
check does. A font result is therefore reported as a line in the gate output and
in qc.json (`font_notes`), never as a failure, and every section whose font map
comes back False gets that line in the message that accompanies the render, so
someone looks at the frames before the video goes near the site. The overflow
half of `gate_render` stays enforced: it has been verified both ways, a clean
card reports zero and a deliberately oversized card is caught. A card that was
never checked at all still fails, because that is a different thing from a check
that cannot tell. Never delete the check for a font that is present in
fonts.css; investigate the probe instead.
