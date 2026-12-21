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
  qc.py           the gates: render, media, audio, cuts, poster, captions
  voice.py        the seventh: the narrator the film actually carries
  build.py        the one command: render, narrate, assemble, caption, gate
  provenance.py   which page and which pipeline commit made a file
video/specs/      one JSON per video: the input half
video/fonts/      self-hosted woff2 + fonts.css, never the CDN
```

## What the chain may rely on

Exactly this, and nothing else:

    node and pnpm, the Python standard library, ffmpeg and ffprobe

No third-party Python package, ever. Installing one needs a workflow edit, and the
token that pushes this repository cannot make one, so a gate that imports numpy or
Pillow turns the chain red with an ImportError that reads like a content fault and
cannot be fixed from here.

That is not a preference, it is two failures in one evening:

  numpy    check_poster_from_film.py decoded its window with numpy. CI has no pip
           step, the build never ran, and the site sat a deploy behind for an hour.
  Pillow   the replacement used PIL for the same job. Pushed on the assumption that
           CI already had it because the gate used it - which was reasoning from the
           code rather than from the runner - and CI went red again twenty minutes
           later.

So the poster gate decodes with `ffmpeg -f rawvideo -pix_fmt rgb24` and does its
PSNR, its ink band and its contrast arithmetic over those bytes in plain Python.
The numbers it asserts are numbers it computed, not numbers a filter reported, and
that is deliberate: every wrong number this evening came from somewhere other than
the thing being judged.

If a script needs something outside that list, the answer is a different algorithm,
not a requirements file.

## The one command

```
python3 scripts/video/build.py \
  --spec video/specs/sicp/1-2-procedures.json \
  --out /tmp/video/sicp-1-2 \
  --audio-dir /tmp/vo/sicp-1-1
```

Exit status is the verdict: 0 when all seven gates pass, 1 when any fails, and the
failing gate prints what it caught. `--allow-fail` writes the outputs anyway for
inspection.

Next to each other in `--out`:

```
sicp-1-2-procedures.mp4      1920x1080 30fps H.264 yuv420p + AAC 48k mono
sicp-1-2-procedures.ar.vtt   captions for the web player
sicp-1-2-procedures.ar.srt   the same cues for YouTube
poster.jpg                 the poster frame
qc.json                    every gate, every measured number, the provenance
work/                      cards, segments, staged clips (safe to delete)
```

Without `--audio-dir` the picture is built and the visual gates still run; the
audio gates are reported as skipped, `qc.json` records the status as `no-audio`
rather than `pass`, and the build prints a line saying so. That is a rehearsal,
not a video, and a
scene whose `reveal_at` is `"auto"` has nothing to snap to, so it stays in state
A for its whole duration: the rehearsal shows titles and heads, not the finished
cards. A numeric `reveal_at` reveals normally, which is how to look at a card
without paying for narration.

## Inputs, and where each one comes from

| input | where it comes from | notes |
|---|---|---|
| the spec | `video/specs/<book>/<section>.json`, authored by hand from the lesson page | scenes in order, each with a template, its copy, the narration text and the reveal moment |
| spec text | `python3 scripts/video/check_spec.py <spec>` before you render or mux | exit 0, no glued letters, no backticks, no head that wraps (`--heads`, needs Chrome) |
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

A scene that runs long can be split into two or three without re-recording
anything. Every segment is encoded with a dip through the paper colour at both
ends, so a cut lands where the picture already goes blank; cut the clip at a
pause you measured rather than at a fixed second, and put the standard
inter-scene spacing between the halves, so the dip falls in silence instead of
mid-voice. A worker took one lesson from 8 scenes to 11 that way, splitting three
long examples into six at sentence pauses, and the joins are indistinguishable
from the authored ones. The alternative, a card that holds one idea for ninety
seconds, is the thing worth avoiding.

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
| a 4:38 ten-scene video, picture only: cards, ten segments, mux, all seven gates | 6m07s in total, about 1.3x the video's length: 40s of cards, 290s of x264, 37s of mux and gates |
| the same lesson with sound: 5m05.3 of video, 48 caption cues, 16.0 MB | 9m08s end to end, about 1.8x the video's length, all seven gates passing |

Both rows were measured with seven gates, before `complete` was added on 21 Dec; the
build runs eight now, and the eighth reads the finished film for its last scene and its
length, so it costs a duration probe rather than a pass over the frames.

Encode is the cost, not the cards: x264 at 1080p30 runs slower than realtime on
one core, so budget roughly twice the video's length per video on a box like
this one, and the number falls with cores.

Those figures are a box to itself. Under contention they stretch, and past a
point the shape changes rather than just the total: with five builders sharing
the one core (load average about 6), **a single 34 second 1080p30 scene took over
112 seconds to encode** - longer than one foreground command window. A run
started in the foreground therefore died mid-segment every time and threw away
its `.part`, and the mux restarted that scene from scratch on each attempt: six
segments finished, the seventh never did, and no number of retries converged.

A segment that outlasts the call it was started in cannot be finished from the
foreground. Start the stage detached, keep its log, and poll it from later
calls:

```
cd <repo> && setsid nohup python3 scripts/video/build.py --spec <spec> --out <out> \
  --audio-dir <dir> --stage mux --resume > /tmp/mux.log 2>&1 < /dev/null &
# later calls: tail /tmp/mux.log
```

The detached run outlives the call and keeps the segments it finishes, so the
next attempt resumes instead of restarting. Give the same treatment to any stage
whose slowest unit can exceed the call's time budget.

## File naming

| thing | convention | example |
|---|---|---|
| spec | `video/specs/<book>/<section>.json` | `video/specs/sicp/1-2-procedures.json` |
| spec id | `<book>/<section>` | `sicp/1-2-procedures` |
| scene id | `<book-slug>-<section>-p<NN>` | `sicp-1-1-p03` |
| narration clip | `<scene id>.wav` in `--audio-dir` | `sicp-1-1-p03.wav` |
| video | `<section>.mp4`, never a version suffix: the name has to survive a rebuild | `1-2-procedures.mp4` |
| captions | `<same stem>.ar.vtt`, `<same stem>.ar.srt` | `1-2-procedures.ar.vtt` |
| poster | `poster.jpg` in `--out` | `poster.jpg` |
| gate report | `qc.json` in `--out` | `qc.json` |
| work | `<out>/work/{png,clips}/`, `<out>/work/seg-<scene id>.mp4` | |

A local re-render lands on the same filename in `--out`, so keep a delivered file
before re-rendering it. A re-cut that goes to the archive takes a **new key** and
the map row is repointed: `-v2` for a content or card change, `-v3` for a second
rebuild, `-lufs1` for a loudness re-encode.

That is not a style choice. It was the rule that the name must survive because the
release asset was the host; the archive is the host now, and a key that has served
bytes can go on serving them after an overwrite. On 14 Dec a rebuilt clip went up
under the same name, the archive kept serving the older bytes, and every gate was
green. A new key cannot serve stale bytes because it never served anything else.
The old object stays behind as an orphan, which is the harmless side of the fork:
an orphan nobody points at costs nothing, a row pointing at bytes nobody gated
does. The spec's `version` is still recorded in `qc.json` as "which build is this".

## The gates

`qc.json` records every gate. A failing gate exits non-zero.

### Which gates run in CI, and which do not

The chain in CI runs the **spec-level** gates: the checks under `scripts/` and
`scripts/video/check_*.py` that read a spec, a page or a map row. It does not build films.

The **film-level** gates in the table below - render, media, audio, voice, cuts, poster,
captions, complete - live in `build.py` and run only when a film is built. **A green chain does
not say a film was rendered, narrated, muxed or listened to.** What it does say about a film is
narrow and worth knowing exactly: a row whose poster changed is judged against that film's own
frames (`check_posters`, `check_poster_settled` and `check_poster_from_film`, each `--changed`),
and every path the map names is a file the repo ships (`check_media_present`). The rest of it is
about the pages and the specs.

That is not a footnote. Eleven defects were found in the pipeline on 20-21 Dec and not one of them
was found by the chain: every one came from a person reading a frame, a builder measuring a clip,
or a check run by hand. Read a green chain as coverage of the tree, never of the films.

`scripts/video/film_gate_status.py` prints one line on every chain run saying which of the two it
is: `film gates: not run in CI (...)` when the tree holds no films, or the real voice verdicts when
it does. A line that is absent is indistinguishable from a pass, so the line is always printed.

| gate | catches |
|---|---|
| render | a font that did not load (silent fallback), text that leaves its box, a code line wider than its box (it clips sideways while the bottom edge looks fine), a painted background that leaves the frame, a block taller than its own box, painted content within 24 px of the bottom edge of the card, an HTML entity printed as text, box-drawing characters in a code card, an Arabic letter glued to a Latin token, a backtick in an item, a `?` in a bilingual head, a running head that wraps to a second line, a spec with no `provenance.page` |
| media | duration off the plan, wrong resolution or codec, audio not matching the picture, a code card on screen for under 15 seconds |
| audio | loudness off -16 LUFS, true peak above -2.0 dBTP, a track that is barely there, silence longer than 3s |
| voice | the film narrated in a voice the spec does not declare - measured from the film's own audio as median F0 and pitch spread against `video/voice-reference.json`, with `could not measure` reported as a failure and never as a pass |
| cuts | black frames that are not the intended dips, a scene whose first frame does not match its card (SSIM 0.90) |
| poster | a missing or flat poster frame, a poster sampled before its scene's reveal |
| captions | cues out of order, past the end, too long, or too fast to read |
| complete | a film that ends on a content card with its closing card missing, and a film shorter than the sum of its own scenes - both pass every other gate, because the frames it does have are right |

Two checks here run by hand and by no chain: `check_cue_silence.py`, which fails a caption
cue that sits entirely over silence, and `codewidth.py --changed=HEAD^`, which measures code width
against the previous commit. npm script `check:library:films` names both, and no chain calls it, so
a push runs neither. `video/gate-reachability.tsv` is where that is visible: it derives, for every
script that presents itself as a check or a gate, which of the three push chains reaches it, and 23
of the 104 at this tip have no chain at all. A gate with no chain is not a weaker gate, it is a
promise with nothing behind it - so a row that matters to a push belongs in a chain, and until it
is, it is run by hand and named here.

A scene runs for its clip plus the lead and the tail. The spec's `duration` is a
staging estimate for a rehearsal and the timeline never reads it, so a card whose
narration is 12.7s is on screen for 12.7s no matter what the spec says. A card
carrying code has to stay up at least fifteen seconds, reached by padding the
clip's tail with silence; the narration is not slowed down or cut. The media gate
reports a code card under that floor, and items-only cards follow their narration.

That floor yields to the dead-air gate, and the gate says so rather than leaving it
to whoever reads this. The floor itself is fixed, and that is what makes the pad
work at all: `gate_audio` refuses any one silence span over 3s, so a clip of 12s
or more reaches fifteen with a pad and a shorter clip cannot. Below 12s the gate
asks for more narration instead, with an estimate in words taken from that scene's
own speaking rate. Until 2026-12-13 the cap was `min(15, clip + 3)`, which no pad
could ever satisfy, because every second of padding raised the cap by a second too
and the card stayed 2.4s short however it was padded. Do not reintroduce a cap
that depends on the clip: it makes the gate's own advice impossible to follow.

A card prints one name, once. When a scene's `title_en` is the same string as
its `title` - a page called DevSecOps in both languages - the templates draw the
big line only and skip the grey one, because two identical lines are the template
repeating itself rather than a bilingual label. `qc.gate_english_line` skips that
card for the same reason, so the absent line is not read as the defect that gate
exists to catch. Do not invent an Arabic title for a page that has none: the book
calls DevSecOps DevSecOps everywhere.

Each exists because a real defect got through once: a narration track at half
length, a poster gate reading a statistic this ffmpeg does not emit, a title that
looked wrong at 100%.

The page check refuses the spec rather than recording the absence. A video with no
`provenance.page` still muxes and still passes every other gate; the only trace is
a line in `qc.json` reading `page (none declared)`, which is exactly the kind of
note nobody reads before an upload. The page is the one field that cannot be
recovered from the finished mp4, so a spec without it stops the build.

Before muxing, run `python3 scripts/video/check_spec.py <spec>` (add `--heads` to
include the running-head wrap, which needs a browser). It applies the same text
rules the build's render gate applies, exits non-zero, and names the scene and
the offending text, so a defect costs a spec edit instead of a re-render.

It also checks a closing card's `url` against `src/lib/generated/manifest.json`:
the url has to name a book, or a book/chapter/slug triple, that the site builds.
That check exists because the manifest's sections carry `chapter` and `slug` and
no path, so a worker assembling one can drop a segment. A repeated segment is not
itself a fault: sql-mystery's only chapter is literally named `index`, so
`/book/sql-mystery/index/index/` is that book's real URL, it returns 200 live, and
`/book/sql-mystery/index/` is the 404 (main, 14 Dec). The question is therefore
whether the path resolves in the build, never whether it looks odd. Two of the
2860 sections have that shape (sql-mystery and go-style), and nothing else in the
pipeline looks at a url, so the card renders, every gate passes, and a dead link
ships at the end of the video. Off-site links are left alone, and a spec checked
outside a full clone skips the rule rather than failing.

`node scripts/check-video.mjs` asks the same question of every closing card's
destination and prints the ones that do not resolve, as a list and never as a
failure: 399 destinations carry an on-site url at this tip and none of them fails
to resolve.

A closing card that leaves its book prints `كتاب آخر · <the destination page's own
heading>`, and never `الكتاب التالي`. The eyebrow above the title already reads
التالي in both languages, so a byline repeating it says nothing, and a byline
claiming a position in a series is the same claim the ordinals made: a page is not
"the next book" to a viewer who reached it from somewhere else. The name after the
dot is the label the destination page prints under its player - not the page's
heading, which is the book's title for the page (main, 17 Dec) - so the byline gate
reads this form exactly as it reads every other byline. Where the two disagree the
label wins, and 195 of the tree's 471 rows disagree: that split is correct, and
neither retitling the pages nor re-cutting the cards is worth its price.

`check_spec.py --bylines-exact` reports 203 findings against the label and 273
against the heading. It is a report wearing a gate's name, not a gate: the chain
does not run it, and a check red on more than half the tree teaches people to skip
the chain. Count with it; do not gate on it. pgexercises' timestamps card is the first
card in the tree to leave its book - it hands forward to sql-mystery - and main
ruled the form on 15 Dec. Copy this card's byline for the next one; do not invent a
second way of saying it.

The render gate also reads the spec's own text, before any pixels, because three
shapes got past every visual check and were caught by eye on real specs: a tree
diagram drawn with box-drawing characters (IBM Plex Mono has no glyph for them,
so it renders `|` and `=` and reads as a typo), an Arabic letter touching a Latin
token (`وsafeParse`, and the same glue anywhere in the sentence), and a `?` in a
bilingual running head (it reorders to the wrong end of the line). Each message
names the scene and quotes the offending line, so the fix needs no re-reading of
the spec.

A running head is measured for line count on the live page, by the top edge of
each text rect, because a second line does not clip: the box grows, the rule
runs through the text and the card is still "fine" to every other check. The
probe records its own version, so a card measured before a check existed is
rendered again rather than passing on a record that never looked for it.

The tatweel form passes on purpose. "بـJavaScript" is how the pages write a
one-letter Arabic prefix before a Latin word: the tatweel is what keeps the ب
connected, and a rendered poster carrying it reads correctly. Only a bare Arabic
letter with nothing between it and the token loses its joining form, so
"وJavaScript" fails and "بـJavaScript" does not.

The glue shape is worth knowing on sight, because the bidi algorithm is not what
breaks. The waw stays on the correct side of the token; it simply touches it, and
its final form reads as a Latin letter, so a card shows `hono/adapterg` for
`وhono/adapter` and `CJ` for `لـC`. One space fixes both (`و hono/adapter`,
`لـ C`), and the message says so. A backtick in an item is the other shape: card
text is not markdown, so the tick prints, and `esc_mixed` drops it as well as the
gate flagging it.

A full rebuild is reproducible: re-gating database-foundations/sql-pgadmin across a
probe-version bump re-rendered every card and every segment and produced a
bit-for-bit identical mp4 (same sha256, same 4,202,936 bytes, same captions). So a
rebuild that changes bytes is a real signal rather than noise, and a re-render that
comes back identical is evidence the change was cosmetic.

A sentence boundary is snapped onto a real pause only within a window of the
sentence's own share of the paragraph (max(0.4s, 0.45 of that share)), never the
paragraph's, and every sentence still to come keeps its floor, so one pause cannot
starve the cue after it. The gate then fails any cue above 24 characters a second.

Worked example, missing-semester/agentic-coding p06: three sentences of 92, 27
and 60 characters, the first read at 8.8 chars/sec against a share of 8.74s. Its
boundary ran late, which made the next target stale, and the pause the short
second sentence actually ended on sat 1.8s outside the window that sentence's own
share allowed, so the boundary stayed at the estimate: cue 18 took the 1.1s floor
at 24.5 chars/sec and cue 19 appeared while sentence two was still being spoken.
The splitter now widens the search for a pause when the boundary before it
already ran late, and refuses to emit any cue above 24 chars/sec by pulling the
boundary before it back. The build was fixed with a re-voice carrying audible
beats plus the punctuation split: four cues at 11.2, 8.9, 9.9 and 9.6, every
boundary inside a measured silence, no words changed. A boundary that lands off
every measured pause is now reported in `qc.json`'s `caption_notes`, because the
speed gate cannot see a cue that reads ahead of the voice.

A cue that still reads too fast is fixed by re-voicing the clip, not by
rewording it: the voice is given an audible beat at the sentence boundary, the
words stay exactly as they were, and the caption then splits on that pause.
Measured three times now, most recently hello-algo/chapter_hello_algo, whose
worst cue fell from 33.7 to 19.7 characters a second on identical text. Reword
only when the re-voice does not move it.

Narration is written in sentences of about seventy characters, and a sentence
that would run long is split rather than chained with a comma. The caption layout
gives every sentence the longer of the readable floor and its own characters over
twenty per second, and a comma-chained sentence longer than that leaves the
captions no room: the words are still delivered, but the reader gets one cue where
two were needed. The layout is the safety net, not the fix.

A number range never goes into an item as digit-dash-digit. This Chromium
reverses it inside an RTL paragraph: "10-20" can read "20-10" and "15–40" reads
"40–15", measured on rendered pixels. The guard fails the build on the shape, and
`esc_mixed` also wraps any range in `<bdi dir="ltr">` so a range that reaches a
card still reads in order. Write it with a word between the numbers ("بين 200
و300").

A comma list reverses the same way, and that one is worse because it still looks
like a list: "[10, 20, 30]" renders with 30 first, so a reader has no way to tell
it from one written backwards. Measured on a rendered card, then measured again
after the fix. `esc_mixed` now isolates a numeric run of either shape, so a list
reaches the card in its own order. Captions get the same treatment as characters
(LRI ... PDI, the character form of `bdi dir="ltr"`), because a cue cannot carry
markup the player is obliged to honour. A thousands separator inside one number
("299,792,458") matches the same shape and is isolated too, which changes nothing
on screen: one number has no order to lose.

A bilingual running head carries no Latin token inside an Arabic parenthetical.
The head is plain-escaped on purpose, so `فهرس SQL` inside `(الفصل الأول: ...)`
flips the brackets and the colon around the Latin run, exactly the way the item
guard was built to catch in a card's items. Put the Arabic phrase alone in the
head and the full name, Latin included, on the title card.

A code block clips sideways as well as downwards. A line wider than the box
leaves the element's bottom edge well inside the frame, so a check that only
looks at the bottom edge passes a video showing a truncated line; the probe
measures each line on its own and the gate quotes the one that does not fit.

A poster is the frame before the reveal of its first card. Ruled on 17 Dec 2026
by looking at both states at full and thumbnail size: the reveal adds text, and
text does not survive the reduction, so the finished card's items become three
grey lines under a title that still reads. Whitespace below a title looks
deliberate; a row of unreadable grey lines looks like a rendering fault.

The instant is derived, not hand-written. `poster_sample_at` in
`scripts/video/assemble.py` takes `max(0.5, reveal - POSTER_SETTLE)` with
`POSTER_SETTLE = 0.6`, clamps it to `duration - 0.2`, and uses 1.5 s when the
scene reveals nothing. The constant is 0.6, not 1.0: the build subtracts 0.6
from the reveal. It was quoted as `reveal - 1.0` three times on 17 Dec, which is
why the number is written here rather than left in a commit message. On a real
card every frame from about 1.5 s to the reveal is pixel-identical, so the offset
only decides anything for a reveal so early that the 0.5 s floor is what keeps
the sample off the opening fade.

Two gates cover this, and neither is silent about what it could not see.
`check_poster_follows_spec.py` fails a spec whose poster inputs moved without the
poster, comparing the base tree to HEAD. `check_poster_from_film.py` decodes the
poster and a window of its own film and says "not run" where ffmpeg is absent
rather than reporting a clean branch.

`check_poster_pre_reveal.py` used to sit beside them, failing a hand-written
`poster.at` at or after its reveal. It judged 0 of 419 specs - every reveal is
`auto`, whose moment only the renderer knows - and printed a green line anyway, so
it was deleted on 18 Dec with the reason in known-issues. If a numeric `poster.at`
comes back, the build's poster gate and the margin warning in `build.py` catch it.

### The mux publishes the poster. The caption belongs to the gates stage.

`publish_assets` in `build.py` runs at the end of the mux and copies the poster to
`static/media/<book>/<stem>-poster.jpg`: a rebuild that leaves the old poster beside
the new film cannot be produced. That is not a convenience. Eleven hono posters were
stale because the film had been rebuilt and the poster had not, and every gate was
green: a poster that no longer belongs to its film is a poster of an earlier cut.

The caption is not published there, and the omission is deliberate. `publish_assets`
is called before the vtt is written, so listing the caption would copy nothing today
and would start copying the moment someone reordered the stages - and what it would
then publish is a caption written after the mux. A condition that silently becomes
true is a decision nobody made. The caption track belongs to the gates stage, which
runs when the cues are complete; when the order changes so that the cues exist before
the mux, adding the caption back is two lines in `targets`.

The older `check_posters.py` and its `--retake` still implement the pre-17-Dec
convention: they take a frame past the reveal and fail a pre-reveal one. Do not
retake a poster with them until they are flipped. Nothing in either re-encodes a
video: the poster is a sidecar in the repo.

### A poster for a clip with no spec

Superseded in direction on 17 Dec 2026: the poster is now the frame before the
reveal, so the instant this section reasons towards (reveal + 0.6 s) is the old
convention. The derivation the build uses is the one stated above.
`poster_for_specless.py` still starts at 3.0 s and still reasons from the
revealed state; flip it before using it on a new clip.

A row can be wired from the archive with no spec in `video/specs`, and then no
poster instant is named anywhere. The instant is not guessed once and remembered:
it is taken and then checked, and the check names the truth.

Start at 3.0 s with `scripts/video/poster_for_specless.py`, then run
`python3 -m scripts.video.check_posters --only <page>`. That gate prints the
poster scene's own reveal, and a frame taken before reveal + 0.6 s is re-taken
past it. Three mathematics chapter overviews on 14 Dec 2026 show both halves of
the rule: chapter 3 (reveal 2.496) and chapter 4 (reveal 2.471) passed at 3.0 s,
and chapter 2 failed there because its statistics column counts up and the
revealed state is at 5.712, so its poster is taken at 6.4 s. The 1.5 s fallback
used for a spec's own scene is not a safe default here: at 1.5 s every one of the
three shows an empty statistics column, which is the pre-reveal poster this
pipeline has already shipped ten of.

The poster is taken a beat past the poster scene's own reveal (reveal + 0.6 s),
and at 1.5 s when that scene reveals nothing. A fixed default catches a revealing
title card before it completes and the poster shows an empty column where the
content will be: mooc/part-5/1-more-lists was sampled at 3.6 s against a reveal at
4.198 s, so the poster shipped the pre-reveal card and the worker re-took it at
5.6 s. `poster.at` still wins when a spec sets it, but one that lands before the
reveal fails the poster gate instead of being obeyed, and the sampled second is
recorded in `qc.json` next to the reveal it was derived from.

Two card defects reached a rehearsal before the gate could see them: a 96 px
Arabic title overflowed its column sideways, and a code card pushed a struct's
closing brace off the bottom of the frame. The first is caught by the overflow
probe. The second was not, and a third card shipped with the same shape: its code
block sat flush against the bottom edge, because the tan background is painted by
the `.code` wrapper while the probe measured the `pre` inside it, 22 px smaller.
Two checks close that now.

The probe measures every element that paints something of its own, a background
or a border, instead of a list of selectors a wrapper can fall outside of, and
fails one whose box leaves the frame. That still cannot see a wrapper that ends
at 1079 px: inside the frame, background clipped by the edge. So the render gate
also reads the card PNGs and finds the lowest painted row, on the pixels, and
fails a card whose content comes within 24 px of the bottom edge. Between 24 and
64 px it is reported in `qc.json` as `clearance_notes` and passes, because a card
that fills more of the frame than the zone allows is tight, not wrong; the card
zone itself keeps 104 px. Measured on real cards: twelve code lines end 79 px
above the edge, thirteen end 40 px (reported), fourteen end flush (failed). The
check runs on the revealed card, since the pre-reveal state has the second half
of the card hidden and nothing paints down there.

Font loading is reported, never enforced. The probe reads the families the page
actually applies and checks them at the weights the cards use (600, 500, 400);
a font result is a line in `qc.json` and the gate output, and the visual check is
what decides.

## Resumability, and the cache trap

Rendering and encoding resume: a killed run leaves the finished cards in
`work/png/` and the finished segments in `work/seg-*.mp4`, and the next run
continues from there. Narration already synthesised is not paid for twice.

The card cache is keyed on the card's own HTML: each PNG carries
`<png>.html.sha256`, and a build that finds different HTML re-renders the card and
deletes that scene's segment so the picture is re-encoded too. A spec or theme edit
therefore shows up in the next build, which is what the render gate needs, since it
compares the video against those PNGs. Verified both ways on a real spec: same spec
twice reuses the card, one edited title re-renders it and rebuilds the segment.

The manual delete is still the answer for a change the HTML does not capture - a
font file, or a different Chrome:

```
rm -rf <out>/work/png <out>/work/seg-*.mp4
```

### The interrupted mux: a film that is quietly wrong and passes every gate

A mux killed between the audio raise and the rename leaves three files: an mp4 at the
final path, and `<video>.raise.mp4` and `<video>.part.mp4` beside it. The mp4 at the
final path is the pre-raise file. It measures about **0.2 dB quiet**, it plays, and it
**passes all seven gates** - render, media, audio, voice, cuts, poster, captions - because every
one of them is asking a question the wrong file still answers.

Do not use loudness to work out which file is which. A detached mux in the
2026-12-21 wave finished its work and then left a `.part.mp4` beside the
finished film, and **both measured -16.0 LUFS and -2.8 dBTP** - identical to the
dB, so a level comparison called them the same file and would have kept the
wrong one. What separated them was the build refusing to gate on that state, and
the filename. Read the refusal, delete the leftovers, re-mux from the segments.

A leftover `.part.mp4` is not by itself proof that the file at the final path is
pre-raise, and the 0.2 dB above is a typical size, not a guaranteed one.

The build refuses to resume from that state and prints the recovery, rather than
carrying on: `--stage mux` exits with "left by an interrupted mux" and names the three
files. The recovery is to delete all three and resume from the segments, which are
already built:

```
rm <out>/<stem>.mp4 <out>/<stem>.mp4.raise.mp4 <out>/<stem>.mp4.part.mp4
python3 scripts/video/build.py --spec <spec> --out <out> --audio-dir <dir> --stage mux --resume
```

That re-muxes from the finished segments in about thirteen seconds. Twice now the
alternative - resuming, or trusting the mp4 because the gates were green - cost a
rebuild that began by debugging a poster or a level somewhere else entirely.

The general shape, worth recognising in any stage: **a leftover file that a check does
not look at is worse than a missing one.** A missing file fails loudly; a stale one
answers every question with yesterday's answer.

Staged clips under `work/clips/` and the narration WAVs can stay.

Third, two shapes that used to pass every gate while the video was wrong, both
now refused by the build rather than reported:

- A card whose `reveal_at` is `"auto"` cannot be built without its narration
  clip. Timed from a clip that is not there, the reveal became 0, no B state was
  rendered, nothing animated, and every gate passed because a card that never
  reveals has nothing wrong in it. `--stage cards` needs `--audio-dir` for those
  specs, and the build says so by scene id.
- The clip pass stages each raw clip into `work/raw-clips/` and deletes the
  processed clip in `work/clips/` before rebuilding it. A replacement clip copied
  over the previous raw file used to make ffmpeg fail on a source that is also
  its destination, and the old processed clip then stayed on disk for the mux to
  reuse: the audio gates passed on audio nobody recorded. `normalise_clip` now
  refuses the same-file case outright, and a failed normalise leaves nothing
  behind to be reused.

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
  "spec": "video/specs/sicp/1-2-procedures.json",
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

## Where the files live

One video per course, hosted in this repo so GitHub Pages serves it and the
lesson page plays it. Nothing goes to YouTube or an object store for this run.

| thing | path | served at |
|---|---|---|
| the video | `static/media/<book>/<chapter>--<slug>.mp4` | `/media/<book>/<chapter>--<slug>.mp4` |
| the poster | `static/media/<book>/<chapter>--<slug>-poster.jpg` | `/media/<book>/<chapter>--<slug>-poster.jpg` |
| the captions | `static/media/<book>/<chapter>--<slug>.ar.vtt` | `/media/<book>/<chapter>--<slug>.ar.vtt` |
| the record | `src/lib/video-map.json`, keyed by `/book/<book>/<chapter>/<slug>/` | read by the lesson page |

The stem is `<chapter>--<slug>` because a slug alone repeats inside a book
(`index` in every chapter). The map is keyed by the page's URL path, the same
way `src/lib/quiz-map.json` keys quizzes, so the embed appears without editing
markdown and cannot drift from the page it belongs to.

Two videos are book-level rather than lesson-level, named by the `video` block
in `content/library.json` rather than by `src/lib/video-map.json`, so
`check:video` does not size them. Both were brought to the same audio standard
by hand and their current bytes are what an upload pass should compare against:

| file | sha256 | audio |
|---|---|---|
| `static/media/sicp/overview.mp4` | `a1436e3bf829e777b2169cd45cfb6171846f5b63de165e2669fd9dd9a716b0e4` | -17.0 LUFS, -3.4 dBTP |
| `static/media/crafting-interpreters/scanning.mp4` | `6e367f3975ac02d1d6057bc3ccadb56bffdfa0d7cb22a2970f3eb3c03d83f36f` | -16.7 LUFS, -2.7 dBTP |

Uploads are paused, and when they resume the channel is rebuilt from the repo
rather than patched one video at a time, so these two are the files that pass
should publish, not the ones currently on YouTube or archive.org.

A book-level video takes two steps, not one. The `video` block goes in
`content/library.json`, and then the content build has to be re-run and its
output committed, because the book page reads `book.video` from
`src/lib/generated/manifest.json`. A block that is valid JSON, with
`check:video` passing and no player on the page, is the failure this line
exists to save someone an hour on: the page renders its header and footer and
nothing between them. Lesson videos are not affected, because those come from
`src/lib/video-map.json`, which is hand-maintained and needs no build step.

The block also carries `bytes`, and it is not decoration.
`scripts/video/check_archive_matches_map.py` asks a book video the same three questions
it asks a map row - the item has the file, the bytes are the ones recorded, the duration
still matches - and without `bytes` there is nothing to compare, so the entry is
reported as unverified and fails the run instead of skipping the size check. The number
is the archive's own size for the file the landing page was built for, read from the
item's metadata: not the size of a local copy, not a rounded figure. A book video is
still not a map row and must not become one (`known-issues.md`, "A book-level video is
not a map row"), so this is the only place its bytes are recorded and the only check
that can see them.

`src/lib/VideoPlayer.svelte` was already there for the book-level video and is
reused as is: RTL figure, poster, `<track>` captions in Arabic, a download
fallback. The lesson page renders it under the `<h1>` when the map has an entry.

An item also holds objects no row references, and they stay.
`arabic-cs-library-videos` carries `go-tasker--part1--index.mp4` (4,937,572 B,
sha1 `f89accabd662f3fa7fb7a4a03274de34fc29d78f`, written 12 Dec) beside the
`-v2` object its row points at: the name that film had before the suffix, left
behind when the card fix replaced it. No row names it, so
`check_archive_matches_map.py` never asks about it and a sweep will keep
finding it. An unreferenced object with an older mtime is archive history, not
a defect: deleting one cannot be undone, keeping it costs megabytes, and an
old link or a cached page may still ask for that name. Record one here when a
sweep turns it up; do not delete it to tidy a listing.

## Lesson labels

A label is `<ordinal> · <short title>`, and the ordinal is the number the page's
own heading gives it in its book. mit-6100l's lecture-01 reads الفيديو الأول
because its heading says Lecture 1, whatever position the manifest's chapters
array puts it in; where the two disagree it is because front matter sits ahead of
the lessons, and the heading wins. The array is a cross-check for pages that do
not state a number, never the source of the ordinal.

The style comes from the book's own existing entries, and for a book's first
video from the library's dominant form, `الفيديو <ordinal> · <title>`. A worker's
report is not evidence for either, and neither is a label handed down in a
message: on 2026-12-12 a mechanical reading of the array renumbered 47 labels,
and thirty single-video books picked up a number from a chapter they were the
only video of. Read the book, then label.

Several videos inside one chapter share that chapter's ordinal, and this is a
deliberate exception to "no book repeats an ordinal". mooc part 13 has three
videos (pygame, animation, and the section after it) and all three read الفيديو
الثالث عشر, because part 13 is chapter thirteen and the card the viewer is looking
at says so; the section title is what distinguishes them. Part 14 reads الرابع
عشر. Numbering them الثالث عشر, الرابع عشر and الخامس عشر counts videos in a book
whose chapters are the thing being counted, and the label then disagrees with the
card on screen. Where a book's chapters and its videos are the same count, the two
readings agree and this costs nothing; where they are not, the chapter wins.

One standing exception: a book whose only video covers a later chapter reads
الفيديو الأول, because there is no sequence for it to join. When that book's first
chapter gets a video, relabel the earlier one in the same commit and say so.

pgexercises spent that exception. Its joins video carried الفيديو الأول while it
was the book's only video; on 2026-12-12 basic, aggregates and updates were wired
and joins became الفيديو الثاني in the same commit as aggregates, so the book
never read الأول and الثالث side by side. A book with four videos is a sequence,
and its ordinals are its chapters'.

## Publishing one lesson video

```
node scripts/video-embed.mjs \
  --book sicp --chapter c1-building-abstractions-with-procedures --slug 1-2 \
  --mp4 /tmp/video/web/1-2-procedures-v2.mp4 \
  --poster /tmp/video/web/poster.jpg \
  --vtt /tmp/video/web/1-2-procedures-v2.ar.vtt \
  --label "الفيديو الأول · عناصر البرمجة" --duration 5:05
```

It refuses a lesson that does not exist in `content/library.json` (naming the
chapters and sections it does have), prints the size when a file is over the
10 MB line it used to cap at, copies the three files into place, and records the entry. Running it twice with the same
inputs writes nothing the second time, so `git status` stays clean; running it
with a new mp4 replaces that one lesson and leaves the rest alone. `--dry-run`
prints the plan and the entry without touching anything, `--remove` unpublishes.

`node scripts/check-video.mjs` (also `pnpm check:video`, and a CI step) fails on
an entry with no page, an entry naming a missing file, a poster over its cap, the
library over the 850 MB total, and any file under `static/media` that no entry
names. A video over 10 MB is printed as a note.

## The size budget

Quality leads. A lesson is encoded at CRF 18 with 96 kbps mono narration, and the
delivered true peak is closed on the -2.0 dBTP standard. Whatever that weighs is
what it weighs: the per-file size is printed by the build and by `check:video`,
and it never fails either of them. The total is what we watch.

| thing | value | why |
|---|---|---|
| one video | reported, never refused | the build and `check:video` both print it; the 5:05 SICP lesson is 9.84 MB at CRF 23 and 16.0 MB as a CRF 17 master, and the CRF 18 figure is printed on the build that makes it |
| one poster | 400 KB | a 1920x1080 JPEG at quality 2, about 90 KB in practice, and the only per-file number still enforced |
| all videos | 850 MB | GitHub Pages gives 1 GB for the whole published site, and that is a platform limit rather than a preference. At CRF 18 the 53 books land near 300 MB of media and the site near 750 MB, so it fits with room |

### Above 850 MB: archive.org, not a smaller encode

If the media total passes 850 MB the videos move to archive.org streaming, which
the owner already has an account for, and the site keeps the player pointed at it:
`video.src` takes any URL, so it is one line per book, and the repo keeps the
poster and the captions beside the page. That is the plan, so the ceiling is a
decision made once rather than a surprise at the end of the library.

The earlier rule capped a file at 10 MB and re-encoded at CRF 25 to fit, which
bought a size number with picture quality on the largest type in the library.
Quality first, the per-file size is reported, the total is what we watch.

Audio stays at 96 kbps across the whole library, never 64: a listener notices
64 kbps narration immediately, and one audio setting across every course is worth
more than a few hundred kilobytes on one file.

The audio gate measures the delivered file against the fixed -2.0 dBTP standard
and never against `--true-peak`. That is the rule worth keeping: an encode knob
that also moves the bar the file has to clear turns a size decision into a
silent quality regression, and it is how a file at -2.26 dBTP came to fail a
gate whose standard it met.

### Keyframes are the bigger lever

Segments are encoded with `keyint=250:min-keyint=25:scenecut=40`, so a keyframe
lands at most every 8 seconds and at every scene cut. A card sits still for 25
to 38 seconds; a two-second interval (`keyint=60`, the old default) was paying
for seekability this content never uses, and it was most of the bitrate. On two
segments of a 4:50 lesson at CRF 23, holding everything else, the change took
852,604 bytes to 357,248 and 1,097,421 to 430,559, about 60% off, with fine code
text clean at 2x and no ringing. That is a bigger lever than CRF: 11.0 MB
becomes about 6.4 MB at CRF 23, and it is what keeps a CRF 18 lesson in the tens
of megabytes rather than the hundreds.

The cost is seek granularity: inside one card, scrubbing lands on a keyframe up
to 8 seconds away. That is fine for lesson cards and wrong for fast motion, so
do not carry this interval to anything that moves.

This applies to renders from here on. The videos already integrated stay as they
are: re-encoding them would spend a second generation over the same text cards
for bytes the budget does not need.

CRF 18 is the default: the pilot lesson came out at 16.0 MB for 5:05 as a CRF 17
master and 9.84 MB at CRF 23 with the same 96 kbps audio. The CRF 18 figure is
printed by every build (`size:` in the output and `size_warning` in `qc.json`),
so the number in a report is the number of the file that shipped.
The audio track is 3.7 MB of that at 305 seconds, so the picture is what moves
with CRF. Mono narration is speech, so 96 kbps is transparent, and large type on
flat cards is what CRF 18 buys: the cleanest text the library can carry.

One trap that cost a build: the AAC encoder overshoots whatever ceiling the
limiter hands it, so limiting to the true-peak target itself delivers a file
above it. The limiter aims 2 dB below the -2.0 dBTP standard (-4.0 dBFS), but that number
is a starting point, not a guarantee: the overshoot is a property of the
narration, not of the pipeline. Measured on four mixes it was 0.6, 1.6, 1.9 and
2.1 dB, and the bitrate makes no difference (1.64 dB at both 96k and 128k).

So the mux closes the loop instead of predicting it. After the audio is encoded,
the delivered file is measured with the same meter the gate uses; if it is over
the standard, the measured excess plus 0.2 dB comes out of the gain and the audio
is encoded again, up to three passes. The picture is copied and never re-encoded,
so a pass costs seconds against a minutes-long video encode. The loop prints what
it did: "audio pass 1: delivered -1.64 dBTP, 0.36 dB over the -2.0 standard,
re-encoding", then "audio pass 2: delivered -2.12 dBTP after 0.56 dB of gain
reduction". If three passes cannot land it, the audio gate reports the file
rather than the build pretending it passed. The gate
always checks the delivered file against the fixed -2.0 dBTP standard, never
against the number the limiter was given, so lowering the encode target cannot
lower the bar the file has to clear.

The standard is a ceiling, not a band. -2.0 dBTP is the most a delivered file may
carry; there is no floor, and a file well under it is correct. Measured with the
gate's own meter on six recent deliveries, every one lands at -16.0 LUFS with a
true peak between -3.3 and -2.9 dBTP (caching -3.3, updates -3.2, part-9 -3.1,
part-12 -3.1, part-11 -3.0, recursive -2.9). The spread comes from the material:
the raise to -16.00 LUFS is fixed by the loudness standard, and where the peak
lands after it depends on the narration's crest. A report that expects -2.5 to
-1.9 dBTP is describing a different batch, not this one, and a window that tight
would fail five of those six correct files.

Every clip is normalised before it is joined: `loudnorm=I=-16:TP=-6:LRA=11`,
one rate and one crest per clip. The TTS can hand back audio clipped at digital
full scale, and one clipped batch costs about 4 dB of loudness on the lesson that
gets it: on discrete-math six of nine clips hit 32767, the joined track measured
+0.08 dBTP with an 18.7 dB crest, the first mux delivered +1.41 dBTP, and the
loop pulled 3.61 dB out, leaving the lesson at -20 LUFS with nothing left to
raise. Pre-normalised, the same clip goes from an 18.6 dB crest to 13.4 dB at
-5.98 dBTP. `qc.json` records the joined track's integrated level, true peak and
crest under `narration`, so a clipped batch is visible there instead of being
discovered by a failed gate.

Two traps in that path, both hit by workers writing their own local patches. The
first: **ffmpeg's `alimiter` takes `limit` as a linear amplitude, not dB.** Passing
`limit=-2.1dB` is not a limit at all, the true peak comes out above zero, and the
gain clamp then pulls the loudness down to compensate, so the file looks fixed and
the ceiling was never enforced. The pipeline passes `limit=0.631` for a -2.0 dBTP
ceiling, computed as `10 ** ((true_peak - 2.0) / 20)`; a bare number is the
amplitude, and a value with a `dB` suffix is wrong there. The second: a mux that
normalises in two passes must not leave the first pass at the final path. A run
killed during the raise left an mp4 measuring about a fifth of a dB quiet that
passed every gate, because the audio gate's band is ±1.5 dB wide; the picture now
goes to `<name>.part.mp4` and is renamed into place only by the pass that is
meant to be delivered.

The limiter costs integrated loudness, because it shaves the peaks and the level
goes down with them: on the 5:05 lesson, whose narration has a 19.4 dB crest, the
delivered file measured -17.10 LUFS when loudnorm aimed at -16. Handing loudnorm a
true peak below the standard does not fix that, it makes loudnorm shave more:
measured on the same mix at TP -2.0, -3.0 and -4.0 the delivered level was
-17.10, -17.20 and -17.51 LUFS. What works is the gain the file still has room
for, so the mux raises the level by the measured deficit, bounded by the peak the
file can still afford (0.40 dB of the standard kept in reserve: 0.25 dB was
consumed exactly on one lesson and left the file flush on the standard), and keeps the
raise only if the delivered file really is under it. The same lesson then lands
at -16.04 LUFS and -2.34 dBTP, every gate passing. The worked example from a
worker's build is hello-algo: first encode -17.05 LUFS at -2.67 dBTP, the loop
raised 0.42 dB, delivered -16.63 LUFS at -2.00 dBTP with no hand-tuning. The raise goes after the
limiter, not before it: in front of the limiter, +1.05 dB bought 0.59 dB of level
and moved the peak by 0.02 dB, because the limiter shaved it straight back.

The reserve has a cluster of evidence behind it now: three of the four builds
after it went in delivered -2.48, -2.53 and -2.54 dBTP with no re-encode pass
(aosabook, go-tasker, patterns-dev). If the constant is ever touched, that
cluster is what to check it against, together with hello-algo's -2.00 that
started the change.

If that margin ever moves again, two files are the ones to re-measure before
trusting it: missing-semester's course-shell and mooc's part 1, both at
-2.1 dBTP, the least room of the fifteen videos in the repo. Everything else sits
at -2.3 or lower.

If the library ever needs a video on every lesson rather than one per course,
in-repo stops working: 3,500 videos at 8 MB is 28 GB. That case wants an R2
bucket behind a custom subdomain (egress free, about $0.33/month at that size);
the player takes any URL in `video.src`, so it is a one-line change per book.

## Rebuilding after a visual change

Editing the theme or a spec and re-running reuses the old cards and segments, so
the video comes out byte-identical while every gate still passes. Delete the
cache (above) and re-run to see the change.

## Counting what is wired

`coverage.py` answers "how many videos on the archive does no page serve". It reads both
places a video can be wired: `src/lib/video-map.json` for a section page, and
`content/library.json` under a book's `video` for a book-level card. Reading only the map
reported the SICP overview as unwired for as long as it had been playing on its landing
page, so the count read both and is proved against the archive's own file listing:

    python3 scripts/video/coverage.py [--list] [--json]

It reports and never blocks, like `map_vs_archive.py`: the archive lags the pipeline's
queue while a batch uploads.

## Rebuilding one closing card on a served video

Use this when the narration is right and only the words on the last card changed: a
byline, the licence note, a forward pointer. The served MP4 already carries the audio
that the new card belongs over, so nothing is narrated and no clips are needed.

The tool is `replace_closing.py`. It renders the closing scene from the spec, copies
the served audio through with `-c copy`, copies the served picture up to the last
keyframe before the card, and re-encodes only that gap once. A card rebuilt ten times
costs one generation of picture in a couple of seconds of film, not ten of the body.

```
python3 scripts/video/replace_closing.py \
  --video /tmp/served/lecture-02--index.mp4 \
  --spec  video/specs/mit-6100l/lecture-02.json \
  --out   /tmp/out/l02/mit-6100l--lecture-02--index-v2.mp4 \
  --work  /tmp/out/l02/work
```

What a person needs on disk:

| thing | where it comes from |
| --- | --- |
| the served MP4 | `https://archive.org/download/arabic-cs-library-videos/<name>.mp4` |
| the spec | `video/specs/<book>/<lesson>.json`, on main |
| python3 + ffmpeg/ffprobe | the build's usual requirements, same as `build.py` |
| the headless Chrome the renderer uses | same as `build.py`; `render.py` finds it |

Order of work, and do not skip the fourth step:

1. Correct the spec: the closing scene's `byline`, `note`, `title`, `url`. Commit it.
2. Run `replace_closing.py` into a directory that holds no earlier build.
3. Gate it: `python3 scripts/video/qc.py` on the new file, and
   `python3 scripts/video/check_spec.py --spec ... --video ...` for the spec gates.
   A build that fails a gate is not delivered; `--allow-fail` is for looking, not shipping.
4. Read the delivered frame, do not trust the spec. Pull the last frames with
   `ffmpeg -sseof -2 -i new.mp4 -frames:v 1 closing.png` and read the running head
   left and right and the line beside each. The running head is what has been wrong
   on past builds and no gate looks at it.
5. Deliver under a name that has never been used: `--index-v2.mp4`, then `-v3`. Never
   write over a name a row already serves, and never upload: the row owner uploads.

Name the output `<book>--<lesson>--index-v<N>.mp4` and deliver the poster and the
`ar.vtt` beside it with the same stem. Captions do not change when only the closing
card does; re-emit them anyway so the three files share one stem, and check the last
cue still ends before the new picture does.
