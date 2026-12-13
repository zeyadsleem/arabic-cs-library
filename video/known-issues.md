# Known issues outside the pipeline

Content defects found while building videos, logged rather than fixed in the same
pass. Each names the page so whoever owns the content can find it.

## xv6, `content/xv6/unix--index.md`, a truncated code snippet

Line 140 opens `if(n` and the fence closes on the next line, so the snippet ends
mid-expression and the prose resumes underneath it. A code card built from that
snippet would show a broken line, so the lesson's cards use the page's other
snippets and avoid this one.

    $ sed -n '136,142p' content/xv6/unix--index.md
      if(n == 0)
        break;
      if(n
    ```

Reported by the worker that built /book/xv6/unix/index/, 2026-12-12.

## cryptopals, `content/cryptopals/set-1--index.md`, a stray CSS line where a data file belongs

Line 105 holds `li { padding-top: 1em; }` directly under the "Break repeating-key
XOR" heading, which is where challenge 6's base64 data file belongs. The paragraph
above says the file is there and it is not, so challenge 6 cannot be attempted from
the page as it stands. The lesson's cards avoid that spot.

    $ sed -n '104,106p' content/cryptopals/set-1--index.md
    ## Break repeating-key XOR (6. كسر XOR متكرر المفتاح)

    li { padding-top: 1em; }

Reported by the worker that built /book/cryptopals/set-1/index/, 2026-12-12, and
appended here because it could not write to this file from its own clone.

## crafting-interpreters, `static/media/crafting-interpreters/scanning.ar.vtt`, one squeezed cue

Cue 7 reads `فار لانغويج يساوي لوكس.` from 00:00:33.728 to 00:00:34.828: 1.10s
for 23 characters, 20.9 characters per second against a median of 8.6 for the
file. The cue before it, `خذ السطر.`, is also exactly 1.10s, so two neighbouring
cues sit on the floor.

Cause, measured on the shipped audio: `build_cues` snapped every sentence
boundary onto the nearest pause inside a generous window, and in a paragraph with
one real pause two boundaries both snapped onto it; the "never collapse a cue"
clamp then gave the sentence between them the 1.1s floor and the rest went to the
sentence after. Fixed in the pipeline (patch head 6e453462) by making a boundary
leave the floor for every sentence still to come.

The captions cannot be repaired from the shipped file: the paragraph cues the
build timed against are not in the single audio track, and seven different
paragraph spans reproduce the shipped cues while disagreeing on the repair. A
rebuild from the spec is the fix. Until then the map entry stays as it is, so the
page keeps playing from the archive.org copy; the GitHub release copy was deleted
with the other duplicated assets on 2026-12-13.

Measured 2026-12-12: 42 of 44 cue boundaries in the file sit within 0.05s of a
pause midpoint in the extracted audio, so the defect is local and the audio is
the one the captions were timed against.

## Five published videos show a glued Arabic prefix on a card

The render gate now fails a spec whose item glues an Arabic letter to a Latin
token (`وhono/adapter`, `لـC`). The waw keeps its place, but its final form reads
as a Latin letter, so the card shows `hono/adapterg` and `CJ`; one space fixes it.
Thirty-nine items in 29 specs were corrected to the spaced form on 2026-12-12.

These five are the only corrected specs whose video is on a page today. Their
frames were rendered before the fix, so the glue is still on screen. Each needs
one re-render and re-upload to match its spec; nothing else about the video is
wrong, and the debt is recorded here so the rebuild can be batched.

| book | page | asset | label |
| --- | --- | --- | --- |
| backend-first-principles | `/book/backend-first-principles/benefits/index/` | `backend-first-principles--benefits--index.mp4` | الفيديو الرابع · ما تكسبه من المبادئ الأولى |
| backend-first-principles | `/book/backend-first-principles/what-is-backend/index/` | `backend-first-principles--what-is-backend--index.mp4` | الفيديو الثالث · ما الخلفية وكيف يصل إليها الطلب |
| go-tour | `/book/go-tour/flowcontrol/index/` | `go-tour--flowcontrol--index.mp4` | الفيديو الأول · تعليمات التحكم في التدفق |
| hpbn | `/book/hpbn/primer-on-latency-and-bandwidth/index/` | `hpbn--primer-on-latency-and-bandwidth--index.mp4` | الفيديو الأول · زمن الانتقال وعرض النطاق |
| mit-6100l | `/book/mit-6100l/lecture-02/index/` | `mit-6100l--lecture-02--index.mp4` | الفيديو الثاني · السلاسل والتفرّع |

Two more things to know about the 29. `fullstack-open-ar`
(`0-b-fundamentals-of-web-apps`) was built and uploaded as
`fullstack-open-ar--0-b-fundamentals-of-web-apps.mp4`, but no page plays it, so
its spec fix lands before anything shows it. The other 23 corrected specs have no
asset in the release at all: 19 mathematics-for-cs lessons, ostep/cpu-api,
go-tour/basics and tanstack-form/index. They were fixed ahead of their first
build, so no video carries them.

Logged 2026-12-12.

## A mux cut off mid audio-raise leaves two files and no poster or captions

If the mux stage dies while it is raising the level, the output directory holds a
finished-looking `<lesson>.mp4` next to a partial `<lesson>.raise.mp4`, with no
poster and no captions. Do not try to resume from either: delete both files and
re-run the mux stage, since the segments are already on disk and the resume
cache will not redo them.

    $ rm <out>/<lesson>.mp4 <out>/<lesson>.raise.mp4
    $ python3 scripts/video/build.py --spec ... --out ... --stage mux --resume

The mux stage now refuses this state instead of leaving it to a gate: a leftover
`<video>.raise.mp4` stops the run before it reuses anything, and a mux that ends
without a poster fails at the mux. Both messages print the two files to delete
and the command to re-run.

Reported twice by the worker that built /book/mit-6100l/lecture-05 and
lecture-06, 2026-12-12.

## hono/guides, one caption cue sits about a second early at 15.1 chars/second

`/book/hono/guides/index/` ships captions where cue 17 runs at 15.1 chars/second
against the 24 ceiling, so the gate passes it. These clips speak at 10-11
chars/second, which means one cue probably starts about a second before its
words. That is under the ceiling, so it is not a caption-layout bug: the sentence
needs splitting at a clause in the spec and the clip re-voiced, and nobody is
spending a re-voice on it now. Recorded so the next pass over hono knows.

Measured 2026-12-12, after regenerating the four hono sidecars on main's caption
rule: concepts 21.1 -> 12.1 chars/second, middleware-builtin cue 11 starts 1.72s
later, helpers and guides came out byte-identical and were left alone.

## hono/api was rendered before its spec lost the glue

`hono--api--hono.mp4` (2:48, the App lesson) was built from a spec whose cards
carried two glued items, `وall` and `وVariables`. The spec is corrected now, so a
rebuild is clean, but the delivered frames still show the waw touching the Latin
token where it reads as part of it. Either re-render before wiring that page, or
accept two cards with the glue on screen and let the rebuild batch cover it.

## A video label is its position among the chapters that have one

Labels are ordinal + short title ("الفيديو الثالث · المجموعات"), and the ordinal
counts only the chapters that carry a video, in manifest order: a reader
scrolling the book meets الأول, الثاني, الثالث in the order the book reads. That
is why mathematics-for-cs reads 1.1 as الأول, 3.1 as الثاني and 4.1 as الثالث,
and why hello-algo's opening chapter took الأول from chapter_introduction when it
arrived. The cost is that inserting a video earlier in a book renumbers the ones
after it: 95 of 949 chapters have videos, so this will happen. When it does, fix
it with one relabel pass in manifest order, not with a second convention.

## A pre-raise mp4 left at the final path passes every gate

The mux normalises the narration in two passes: it encodes the picture with the
limited mix, measures the delivered file, and if the level is still under -16
LUFS it encodes a raised second file and renames it over the first. A mux killed
during that second encode used to leave the pre-raise file at the final path
measuring about a fifth of a dB quiet: mooc/part-8 delivered -16.17 LUFS where
the raise aimed at -16.00, the file before it looked complete, and the audio
gate's band is ±1.5 dB, so nothing refused it. The picture is now encoded to
`<name>.part.mp4` and renamed into place only by the pass that is meant to be
delivered, and a leftover `.part.mp4` or `.raise.mp4` fails the next run with
the paths to delete. If a worker reports a video a fifth of a dB quiet, that is
this signature rather than a narration problem.

## A frame sampled at a fixed second can catch a card before its reveal

The build derives `poster.at` from the reveal now, and fails an explicit one that
lands early, so this is about review frames pulled by hand rather than posters.

Cards with a reveal hold their second state back until the voice reaches it, so a
frame pulled at an arbitrary second can show a bare card that is complete in the
video. mit-6100l/lecture-09's list card is still pre-reveal at 95s. Sampling for
review should use the reveal moment (the pipeline's own probes render both states
and the gate checks both), not a fixed interval.

## kinney/react-performance, seven cues read faster than the 12 chars/second design

`/book/kinney/react-performance/index/` ships captions where seven of its 22 cues
run above 12 characters a second, the worst at 15.0, against a median of 11.0.
All are under the gate's 24 ceiling, so the build passes them; the design target
is 12, and these cues read ahead of the voice.

| cue | at | seconds | chars/sec | text |
| --- | --- | --- | --- | --- |
| 2 | 00:00:05.916 | 4.73 | 12.7 | القاعدة الأولى فيها أن الأداء يُقاس، ولا يُخمَّن من الإحساس. |
| 6 | 00:00:29.510 | 2.26 | 15.0 | ولكل واحد منها هدف واضح تسعى إليه. |
| 7 | 00:00:31.770 | 6.02 | 13.1 | المكوّن يعيد التصيير لثلاثة أسباب: تغيّرت حالته، أو صيّر أبوه، أو تغيّر السياق. |
| 11 | 00:00:54.170 | 8.02 | 12.3 | React تفرز العمل في مسارات، فما جاء من إدخال المستخدم عاجل، وما تعلنه أنت انتقالًا يستطيع الانتظار. |
| 13 | 00:01:05.210 | 5.99 | 13.2 | ثلاث أدوات للحفظ: مكوّن يتخطّى التصيير، وقيمة مكلفة تُخزَّن، ودالة يثبت مرجعها. |
| 15 | 00:01:14.690 | 5.40 | 14.3 | مُصرِّف React يطبّق معظم هذا الحفظ تلقائيًا، ويترك التحسين إذا شكّ في سلامته. |
| 20 | 00:01:40.445 | 3.17 | 12.0 | وأولوية واضحة لما يراه المستخدم أولًا. |

Cue 6 is the shape the pipeline's own notes describe: a short sentence given the
1.1 s floor plus whatever the neighbouring pause allowed, so it is squeezed.

**Retimed 2026-12-13, at the owner's request, without touching the narration or
the picture.** The captions were rebuilt from the delivered audio with the
splitter's own rate ceiling lowered from 24 to 12 chars/second, so every boundary
was pulled as far as the measured pauses allow. The mp4 is byte-identical to the
file that shipped (same sha256, 3,018,278 bytes) and the five gates that read the
video were re-run against it; the captions gate was then run on the rebuilt
sidecars, which is the order that matters, because the gates stage regenerates
captions and would otherwise overwrite them. The rebuilt cues carry one note the
original did not: cue 5 now ends 0.58 s away from any measured pause, which is the
cost of pulling cue 6 back to a readable rate.

Result: 3 of the 7 are fixed (cue 2 12.7 -> 12.0, cue 6 15.0 -> 12.0, cue 20
stays 12.0) and the worst cue in the file falls from 15.0 to 14.3. Four remain
above 12 and no retiming can move them: cues 7, 11, 13 and 15 read at 13.1, 12.3,
13.2 and 14.3 characters a second because the voice speaks those sentences with
contiguous speech on both sides, so a cue can neither start earlier nor end later
without running into words it does not carry. For those the only fix is the
re-voice, with an audible beat at the sentence boundary, of the scenes holding
cues 7, 13 and 15 (11 is a neighbour of 13). Still open for the final pass over
kinney. Measured 2026-12-13 on the delivered file, the same way the hono and
crafting-interpreters entries above were measured.
