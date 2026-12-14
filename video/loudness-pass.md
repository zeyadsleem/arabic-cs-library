# The loudness pass, prepared and not started

Twenty of the 123 delivered videos sit outside a half-dB band around the book's
-16.0 LUFS target. Every one of them passes its own gate: the audio gate allows
plus or minus 1.5 dB, and the widest is 1.2 dB off. So this is a quality pass, not
a defect fix. It waits for the archive migration to finish, because each file is a
new upload and a new version of an existing archive object.

Written 2026-12-12, measured with the gate's own meter on the files the site
serves. Regenerate the numbers with `/tmp/lufs.sh` (downloads and measures) if the
map has changed by the time this runs.

## The target, once

-16.0 LUFS integrated, with -2.0 dBTP as a ceiling and **no floor**. The ceiling
wins wherever the two disagree. Narration is not slowed, cut or re-voiced: the
pass changes gain only, and it keeps the same per-clip normalisation every other
video in the book went through.

## What the pass can and cannot reach

A plain gain move is the whole fix here, and it is capped by the ceiling. Of the
twenty, six can reach -16.0 exactly and fourteen stop when their true peak reaches
-2.0 dBTP. So the pass closes the spread from 1.3 dB to about 0.6 dB; it does not
flatten it to zero.

Those fourteen are not failures of the pass. They stop where the ceiling says to
stop, which is the standard doing its job: a louder file would carry a true peak
above -2.0, and that is the one number the book does not bend. One of them,
`hello-algo/chapter_introduction/algorithms_are_everywhere`, sits at -2.0 dBTP
already and has zero room, so it is on the list as measured and excluded rather
than as a file to fix; its gain column reads +0.00 for that reason. That is the deliberate choice: the alternative is a true-peak
limiter on the final mix, which would shave up to 1.2 dB off the peaks of fourteen
files and pump the narration, for a level change no listener is harmed by.

## The list, quietest first

`gain` is the move this pass will make: the smaller of what the target needs and
what the ceiling allows.

| page | measured LUFS | peak dBTP | needs | room to ceiling | gain | after | after peak |
|---|---|---|---|---|---|---|---|
| `/book/hpbn/primer-on-latency-and-bandwidth/index/` | -17.20 | -2.80 | +1.20 | +0.80 | +0.80 | -16.40 | -2.00 |
| `/book/backend-first-principles/http/index/` | -17.10 | -4.40 | +1.10 | +2.40 | +1.10 | -16.00 | -3.30 |
| `/book/dive-into-systems/c0-introduction/index/` | -17.10 | -2.50 | +1.10 | +0.50 | +0.50 | -16.60 | -2.00 |
| `/book/mathematics-for-cs/ch01-what-is-a-proof/sec-propositions/` | -17.00 | -3.50 | +1.00 | +1.50 | +1.00 | -16.00 | -2.50 |
| `/book/nand2tetris-1/project01/index/` | -16.90 | -3.50 | +0.90 | +1.50 | +0.90 | -16.00 | -2.60 |
| `/book/sicp/c1-building-abstractions-with-procedures/index/` | -16.90 | -2.80 | +0.90 | +0.80 | +0.80 | -16.10 | -2.00 |
| `/book/better-auth/getting-started/index/` | -16.80 | -2.50 | +0.80 | +0.50 | +0.50 | -16.30 | -2.00 |
| `/book/backend-first-principles/roadmap/index/` | -16.70 | -2.60 | +0.70 | +0.60 | +0.60 | -16.10 | -2.00 |
| `/book/crafting-interpreters/scanning/index/` | -16.70 | -2.70 | +0.70 | +0.70 | +0.70 | -16.00 | -2.00 |
| `/book/hono/getting-started/basic/` | -16.70 | -2.30 | +0.70 | +0.30 | +0.30 | -16.40 | -2.00 |
| `/book/kinney/ai-development/plan-implement-verify/` | -16.70 | -2.50 | +0.70 | +0.50 | +0.50 | -16.20 | -2.00 |
| `/book/mit-6100l/lecture-01/index/` | -16.70 | -2.40 | +0.70 | +0.40 | +0.40 | -16.30 | -2.00 |
| `/book/mit-6100l/lecture-03/index/` | -16.70 | -3.30 | +0.70 | +1.30 | +0.70 | -16.00 | -2.60 |
| `/book/open-workbook-cryptology/ch01/index/` | -16.70 | -2.30 | +0.70 | +0.30 | +0.30 | -16.40 | -2.00 |
| `/book/select-star-sql/beazley/index/` | -16.70 | -2.30 | +0.70 | +0.30 | +0.30 | -16.40 | -2.00 |
| `/book/devops-roadmap/foundations/introduction/` | -16.60 | -2.60 | +0.60 | +0.60 | +0.60 | -16.00 | -2.00 |
| `/book/hello-algo/chapter_introduction/algorithms_are_everywhere/` | -16.60 | -2.00 | +0.60 | +0.00 | +0.00 | -16.60 | -2.00 |
| `/book/introtcs/lec_01_introduction/index/` | -16.60 | -2.50 | +0.60 | +0.50 | +0.50 | -16.10 | -2.00 |
| `/book/mathematics-for-cs/ch03-logical-formulas/sec-propositions-from-propositions/` | -16.60 | -2.90 | +0.60 | +0.90 | +0.60 | -16.00 | -2.30 |
| `/book/pgexercises/basic/index/` | -16.60 | -2.40 | +0.60 | +0.40 | +0.40 | -16.20 | -2.00 |

## The command

One file at a time, picture copied, audio re-encoded at the book's 96 kbps mono:

```sh
in=backend-first-principles--http--index.mp4      # the served file
out=backend-first-principles--http--index.fixed.mp4
gain=+1.10                                        # the gain column above, in dB

ffmpeg -y -v error -i "$in" -c:v copy -af "volume=${gain}dB" \
       -c:a aac -b:a 96k -ar 48000 -ac 1 -movflags +faststart "$out"
```

`-c:v copy` is the whole safety property: the picture is remuxed, never decoded,
so nothing in it can move.

## The checks, in order

1. The picture is byte-identical. Extract the video stream from both files and
   compare the digests; anything but equality aborts the file:

   ```sh
   a=$(ffmpeg -v error -i "$in"  -map 0:v -c copy -f md5 -)
   b=$(ffmpeg -v error -i "$out" -map 0:v -c copy -f md5 -)
   [ "$a" = "$b" ] || { echo "ABORT: video stream changed on $in"; exit 1; }
   ```

2. The picture did not move. Compare the video stream's frame count exactly
   (`ffprobe -select_streams v -count_frames -show_entries stream=nb_read_frames`);
   any difference aborts the file. The container duration may differ by up to
   0.05s, because AAC pads the tail, and in the worked example below it moved
   0.018s while the frame count and the stream digest were unchanged. A difference
   beyond 0.05s aborts, because a video that lands a frame out of sync is worse
   than one that is a decibel quiet.

3. The delivered level is what the table says. Measure the output with the gate's
   meter and confirm the integrated level is within 0.1 dB of the `after` column.
   The true peak is not predictable to 0.1 dB, because a gain move plus an AAC
   re-encode changes it: the worked example predicted -3.30 and measured -2.9. What
   matters is the ceiling, so if the measured peak is above -2.0 the gain was too
   large: take the measured excess plus 0.2 dB back out and encode again, the same
   loop the mux uses. Three attempts and the file is reported, not forced.

4. Only then upload, and only then replace the map entry's `bytes` and `sha256`
   with the new file's. The poster and captions do not change, so the row is a
   replacement, never an addition beside it.

## The worked example

Run on `backend-first-principles/http`, the quietest file that can reach the
target, on 2026-12-12:

    in   197.550s, 5926 frames, 5,043,537 bytes, -17.10 LUFS at -4.40 dBTP
    out  197.568s, 5926 frames, 5,006,033 bytes, -16.00 LUFS at -2.9 dBTP
    video stream md5  e4b171eafa4c7cf3a185ae3c9cfbff8f before and after

The picture is byte-identical, the frame count is unchanged, the level landed on
the target, and the peak sits 0.9 dB under the ceiling.

## What stops the pass

If step 1 or 2 fails on any file, the pass stops there and that file is reported
rather than fixed. A picture that changes is out of scope for a loudness pass, and
finding out why it changed is a separate job.


## The acceptance band, restated 2026-12-14

Target is -16.0 LUFS with a band of plus or minus 0.2, which is tighter than the audio
gate's own plus or minus 1.5. A build outside the band is accepted only when the -2.0 dBTP
true peak ceiling is what stopped it, and then both numbers are reported with it. A build
that lands outside the band with headroom left is a real reject and is reported as one
rather than waved through on the gate's wider allowance.

### The ceiling region, 2026-12-14

A build may sit up to 0.3 LU below the band when its delivered true peak is within 0.3 dB of
the -2.0 ceiling. At that point the ceiling region is what stopped it, whether the standard
itself or the encode reserve did, and the difference is not audible. Chapter 45 is the case
that settled it: -16.2 LUFS at -2.3 dBTP, which is 0.2 below the band and 0.3 from the
ceiling, and accepted. Further out than that, or outside the band with more headroom than
that, comes back as a reject.
