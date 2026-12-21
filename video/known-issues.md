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
`fullstack-open-ar--0-b-fundamentals-of-web-apps.mp4`, and its book landing page
plays it through `content/library.json`'s `book.video`; what is still open is its
spec, which names `content/0/part0b.md`, a path the build does not emit (a row in
`video/spec-pages-baseline.tsv`). This paragraph said no page played it until 20
Dec, when the landing page had been playing it all along - a doc asserting a fixed
defect is how the next audit gets a false positive. The other 23 corrected specs have no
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

The exception, ruled 14 Dec: a chapter-level video on a book that has no ordinal to inherit
takes its card's title with no ordinal, and nothing invents one. hono's chapter-level
getting-started clip is the case that settled it: the book already gives its `basic/` page
الفيديو الأول, so the index could only take an ordinal by duplicating one or inventing one,
and an invented ordinal is a false claim about the book's structure while a missing one is
merely incomplete. Its label is البدء مع هونو.

The condition on an ordinal label (ruled 16 Dec): an ordinal label is allowed
only while it is identical to the chapter number and the book holds one film per
chapter. db-design is the book that meets both today: twelve chapters, one film
each, so الفيديو الثاني عشر and الفصل الثاني عشر are the same coordinate and
nothing is mislabelled. The first time a book gets a second film in one chapter,
that book's labels move to chapter coordinates and its captions are re-prefixed
in the same pass, not one row at a time. Books with pages that have no chapter
number at all (db-design's chapter-sql, chapter-sql-dml, appendix-a, appendix-b
and appendix-d) are the reason this is decided per book rather than for the
library: a coordinate convention needs an invented form for those pages, which is
worse than an ordinal that is currently correct.

One row in that book carries no label on purpose: `/book/devops-roadmap/general/faq/`. It is a
reference page rather than a step in the course, so an ordinal would tell a reader it sits in
the sequence when it does not, and its title is not ours to invent. A closing card that needs
to send a reader there names the page instead. (main, 14 Dec 14:07)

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

Observed once, 2026-12-17: a `--stage mux --resume` was killed by an external
100-second timeout, and the next run found
`mathematics-for-cs--ch10-directed-graphs--sec-equivalence-relations.mp4.part.mp4`
beside the final path and refused to continue, printing both files to delete and
the command to re-run. It was the guard working under the one condition that
creates the trap - a timeout outside the build, not a crash inside it - and the
recovered mux produced the film with all six gates green. No gate saw the .part
file; the mux stage is what caught it.

## Two page-key shapes in the video map

Map rows are keyed `/book/<book>/<chapter>/<slug>/` and usually the page file is
`content/<book>/<chapter>--<slug>.md`. Seven go-tour rows instead carry
`/book/<book>/<section>/index/` where the content file is
`content/<book>/<section>.md` (`/book/go-tour/basics/index/` is the example), and
`/book/0/part0b/index/` and `/book/database-foundations/model-logisch/index/` take
that shape too. A script that derives a key from the file name alone therefore
misses those rows and reports them as having no row at all.

The join that is correct for every spec is `provenance.page` in the spec, mapped
the way `specs_by_page()` in `check_poster_from_film.py` does it. On 17 Dec a
queue built from spec file names reported five published films as unpublished,
and a second attempt built the key from the file path and reported eleven. Both
times the films were already in the map. Use `provenance.page`, or ask the map.

## A frame sampled at a fixed second can catch a card before its reveal

The build derives `poster.at` from the reveal now, and fails an explicit one that
lands early, so this is about review frames pulled by hand rather than posters.

Cards with a reveal hold their second state back until the voice reaches it, so a
frame pulled at an arbitrary second can show a bare card that is complete in the
video. mit-6100l/lecture-09's list card is still pre-reveal at 95s. Sampling for
review should use the reveal moment (the pipeline's own probes render both states
and the gate checks both), not a fixed interval.

## A hot chapter is fixed upstream, not with pre-gain

A chapter whose source clips sit near full scale lands over the -2.0 dBTP true-peak
standard, and the mux's limiter then runs correction passes that pull the delivered
loudness below target. Measured on ostep/threads-intro, 2026-12-14: first delivery
was -17.0 LUFS at -2.4 dBTP after three limiter passes, a full LU under every other
chapter in the same book.

Attenuating the source clips by 1 dB changed nothing: loudnorm renormalises to its
target, so the mux still measured -1.77 dBTP on pass one and -1.82 on pass two. A
pre-gain moves level, not crest factor, and the crest factor is what pushes the peaks
into the limiter.

What worked: a light peak limiter on the source clips before the build
(`alimiter=level_in=1:limit=0.63`, about -4 dBFS), then the normal build. The mux
needed no correction pass and delivered -16.5 LUFS at -2.4 dBTP on the same content.
Do that for any chapter that comes in hot, and keep the voice as the only thing
touched: cards, spec and captions do not change.

## The running head names the chapter, the h1 names the card

The head's Arabic line and the row label both carry the chapter's Arabic
title; the h1 carries the card's own subject line. They must never disagree
about which chapter the frame belongs to, even when both are short enough to
fit. A head that reads `Chapter 29 · Lock-based Data Structures` on the Latin
side and `استخدام الأقفال` on the Arabic side tells an Arabic reader the
chapter is called something else than the Latin side does, and nothing on the
frame flags it. Closing cards already work this way: the teaser line and the
chapter title under it are separate fields.

The head is 23px and sits in a flex row with the book head, so a long chapter
title steals width from the Latin side and wraps both. Measure a candidate with
`check_spec.py --heads` before rendering cards; shortening the Latin side is
the usual fix, and dropping the repeated chapter number from the Arabic
parenthetical buys about 18 characters when the Latin side already says
`Chapter NN`.

## The page's own reference decides an asset's name, not the spec map

A builder that writes a file under a name the live page does not reference has
built a new asset, not a replacement, whatever its spec says. The hello-algo
build emitted `hello-algo--chapter_hello_algo--index-110d0b05.mp4` while the
page and the archive item both use `chapter_hello_algo--index.mp4`, and it
reported a clean overwrite. The check lives where the file arrives: the
delivered name is compared against the name the live page references, and for a
page not yet wired, against the name the video map gives it. The repo-side
counter that matters is the other one, whether every asset the map points at is
an asset the archive actually serves.

### An overwrite is silent when the replacement teaches the same lesson

mit-6100l lecture-01 is the case that makes this concrete, read 2026-12-14. Three
scripts for that one lecture exist on paper and none of them agree: the spec in the
tree carries eleven scenes and 556 words; the page's own captions describe a shorter
eight-scene cut that folds types, expressions and variables into one summary line and
ends at 4:07.67; and the 6:01 file that landed over the 4:08 at 12:15 measures twelve
scenes by its own dips. An overwrite that swaps a 4:08 file for a 6:01 file of the same
lecture still plays that lecture, still closes on a card pointing at lecture-02, and
still passes every gate, so nothing flagged it. What catches it is comparing the
served bytes with the row: the row said 7,986,728 bytes and sha 39f62dc0, the item
served 8,681,939 bytes with no sha recorded, and the item's own history would not
restore the older file. A caption file is the other tell, because it belongs to the
build that made it: these ended at 4:07.67 while the served picture ran 6:01.

The rebuild that follows has to start from the voice, not from the served file, since
the audio of the recorded build is what was lost. Keep each delivered video's per-scene
clips beside its mp4, named by spec id and scene id, so the next rebuild of a delivered
video costs one clip rather than a whole re-voice.

The recovery that works when a delivered video's clips are gone: its timeline is 0.45 s
of lead, then the clips back to back, then 1.10 s of tail, with no silence inserted
between scenes, so the scene boundaries are exactly the cumulative clip lengths and each
one shows in the picture as a dip to the paper colour. Cut the audio at the dip centres,
trim the lead off the first clip and the tail off the last, then check the recovered
clips against the spec's declared total before muxing; that check is what caught
lecture-06's recovered set summing to 158.32 s against 158.45 s expected, a 0.13 s
difference that comes from the first and last dip centres. When a spec declares no
durations the total is the only check there is, so report the difference in the build's
note rather than nudging the dip centres until the numbers agree.

## A card prints the licence its book's own front matter grants, nothing else

The marker on a closing card is the licence the source itself states, not what
a manifest row or a majority of cards says. OSTEP is the case that settled it:
its preface says free access "does not mean open source, and it does not mean
the book is not copyrighted with the usual protections - it is", and its landing
page states no licence, so its cards print the source and authors with no
marker. Sixteen of them printed "(CC BY)" and overstated a licence the authors
disclaim. A book's own front matter, with the URL it was read from, is the
reference; a survey of every book is being assembled and replaces the manifest.

## A new card prints the ordinal the way its destination prints it

ostep's cards spell numbers out while the pages print digits: الفصل السادس والعشرون
on a card closing onto a page titled الفصل 26, الفصل الخمسون onto الفصل 50. Both say
the same thing and neither misleads a reader, so the 38 cards that do it stay as they
are and the check reports the class as a LEAD.

The rule for cards built from here: the ordinal on a card is copied in the form the
destination page prints it. A card that says الفصل 26 where the page says الفصل 26
can never be read as a different number, which is what the drift looked like before
anyone opened the page.

A card that claims an ordinal its destination page does not carry at all is not
reported either, and the reason is not leniency: the number in that case belongs to
the book's chapter sequence, not to the page, and content/<book>-structure.json
carries chapter keys and titles but no numbers. There is nothing in the tree to check
it against, so a gate that fired on it would be inventing a fact. Where a page had
lost its own number, the fix belongs to that page's title.

## A new closing card names the destination's subject, not only its position

Some books write a closing byline as a position and nothing else: mooc's
"الجزء 1 · القسم الثاني · برمجة بايثون 2026", aosabook's "المجلد الأول · الفصل الثاني",
go-tasker's "الجزء الأول · الدرس الثاني", frontend-architecture's
"الأساسيات · الدرس الثالث من ٣٨", go-faq's "الصفحة نفسها · ثمانون سؤالًا آخر". A reader
knows where they are going and not what is there.

That form is a defect, not a house style, and it applies to cards that already exist
as much as to new ones. This entry used to grandfather the existing cards on the
reading that re-rendering twenty-odd videos was not worth a byline change. Main
corrected that on 14 Dec 12:49: the library sweep found eight of these cards and
they are being fixed by the builders that own them, so the examples above are what
was wrong, not a licence to leave the rest alone.

Every card built from here names the destination's subject as well as its place.
A card that names only a part and a section reads as a table of contents entry, and
the reader has to open the page to find out what it is about.

`check_spec.py` reports the class as a LEAD rather than a problem, because the same
gate cannot tell a byline that names the chapter instead of the chapter's landing
page from one that names nothing. go-tour's "الوحدة الرابعة · البنى والشرائح والخرائط"
for a page titled المؤشرات is correct: the card names the chapter, the page is that
chapter's first topic. Judging that as a defect would be blaming the card for the
gate reading the wrong name.

## A closing card's title line is a signpost, not a copy of the page title

A shorter or plainer name than the page's own title is fine, and re-rendering
those cards makes the library worse: "From types to flow control" pointing at a
page called "For" is doing its job. What is not fine is naming a different
subject, or contradicting the words spoken over the card. Chapter 15 part 2
printed "Repetition and division / التكرار والقسمة" over narration that said
المتتاليات مع التكرار, so the card named a subject the audio never mentions.
The mechanical checks are the narration check and the printed-number check, not
a comparison of the card's title against the page's title, which flags signposts
as defects.

## A closing card's byline uses the destination chapter's own title

A closing card sends the viewer to the next chapter, so its byline names that
chapter. Use the destination chapter's own Arabic title from its page
(`content/<book>/<chapter>--<slug>.md` frontmatter, the Arabic half of the
title string), not a synonym and not a transliteration. A shortening of the
same name is fine: `متغيّرات الشرط` against `المتغيّرات الشرطية` is the same
name shorter. `السيمافورات` against `الإشارات` is a different word, and the
viewer meets the wrong one first because it sits on the card that sends them
there. Check the chapter number in the byline against the destination page's
own title too, since the numbers drift: `dialogue-persistence` is Chapter 35,
and Chapter 34 is the concurrency summary dialogue.

A closing card's destination and the chapter number printed on it must agree,
and that is checkable from the spec alone, without a browser: read the `url`,
find the destination page's own title in `content/<book>/<chapter>--<slug>.md`
frontmatter, and compare its chapter number and its Arabic name with the
byline. The render and the gates cannot see this defect. A card that skips a
chapter is internally consistent, points at a real page, and is simply about
the wrong one, which is how a card sending viewers to `dialogue-persistence`
called حوار في الحفظ passed every check while chapter 34 was the concurrency
summary dialogue. Run that comparison over the whole spec whenever a closing
card is added or its destination changes.

## A page's title comes from its section file, never from the structure file

`src/lib/generated/manifest.json` carries each chapter's `titleAr` from the
course's structure file (`content/<book>-structure.json`), and that file holds
short forms. `threads-locks-usage` reads `بنى بيانات مقفلة` there, while the
page itself is titled `الفصل 29: بنى بيانات متزامنة قائمة على الأقفال`. A check
that compares a card against the manifest is comparing it against a short form
and will call a correct card wrong, or a wrong one correct. The page's own
title is the `title` field of `src/lib/generated/sections/<book>__<chapter>--<slug>.json`,
which is the frontmatter title of the content file and carries the printed
chapter number. The two are never compared.

## origin/main is stale here, so never diff a branch against it

Every push in this repo goes to an explicit URL, so the push never moves the
`origin/main` tracking ref. A `git diff origin/main <branch>` then invents
deletions: the branch appears to drop `scripts/video/qc.py`, the video tests
and half of `static/media`, because the ref is simply older than the work on
main. Nothing is wrong with the branch. Compare a branch against `HEAD`, or
fetch origin first and use the refreshed ref, and treat a diff that deletes the
gates as a stale ref until proven otherwise.

## No push from this side can touch `.github/workflows/`

Both tokens in the vault are refused by GitHub when a push carries a change to a
workflow file:

    ! [remote rejected] HEAD -> main (refusing to allow a Personal Access Token to
    create or update workflow `.github/workflows/ci.yml` without `workflow` scope)

The refusal is at the remote, not at anything held locally: the repo token and the
agent-account PAT are refused identically, and no push from this side can carry such
a change until someone mints a token with the Workflows permission. That permission
is wider than this job needs, because it can rewrite any workflow in the repo,
including the ones that decide what runs. Do not mint one to make a line of a build
log easier to read. Put the check where CI already looks instead: `check:row-objects`
sits at the end of the `content` chain, which CI runs twice per build, once in the
rebuild step and again inside `pnpm build`, so a wrong-page row fails the run on
every push and every pull request.

A rejected push leaves nothing behind. The remote ref stays where it was and the
rejected commit can be reset away locally, which is cheaper than carrying a commit
that cannot be delivered.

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

## --closings reports a card whose Arabic is a different form of the page's word

`check_spec.py --closings` runs `gate_closing_title`, which asks whether a closing card's
two title lines name anything the destination page does not, comparing words by stem. It
is opt-in because over the whole library it reports about 136 lines and many of them are
signposts a card is entitled to print: "State and sessions" for a page called "Cookies,
stateful and stateless auth, and API keys" is a signpost, not a defect. A builder should
run it on its own batch, where the output is a handful of lines, and read each one.

The stemmer does not know Arabic broken plurals. Chapter 36's closing card printed
القرص الصلب against a page titled الفصل 37: محرّكات الأقراص الصلبة, and the gate reported
that قرص appears nowhere on the page. The conclusion was right, the reason was not:
أقراص is the broken plural of قرص, so the word is there in another number. The defect was
that the card's Arabic was singular where the page's is plural, and a reader who trusted
the reason would have learned the wrong lesson from a true finding.

So read each line by asking whether the card's Arabic is the page's own word in the page's
own number, not by asking whether the gate fired. A "nowhere on that page" line may be the
stemmer failing on a broken plural rather than a genuinely foreign word. Do not rewrite a
good card to satisfy the stemmer, and do not wave a real defect through as stemming noise.
The singular-against-plural comparison between the Arabic and English headline is a human
read; there is no lexicon here and there should not be one.

## The spec committed is the spec the build used

A spec in `video/specs` that no build was made from is a claim, not a record. Two of them
were stale enough to matter tonight: pgexercises/date--index.json and
sql-mystery/walkthrough.json both carried bylines and eyebrows the delivered cards do not
print, and the pgexercises copy was missing all four card fixes of the render it sat next
to. Every lint finding those two produced was a phantom, and the count of them was quoted
to main as if it were live.

So the rule, for builders and for the captain: the spec a builder hands the pipeline is
the spec that gets committed, and the captain commits the delivered file rather than a
hand-edited repo copy. The commit message carries the mp4 sha and duration so the spec can
be traced to the build it produced. A repo spec with no matching delivered build is
unverified, and a lint finding that comes only from an unverified spec is not a finding.

This does not apply where no build exists: a book whose specs are being authored has no
delivered video to compare against, and there the spec is the source of truth.

## A closing card's byline names the destination, never the page the clip lives on

A closing card sends the reader forward, so its byline and its title name the page it points
at. That means neither can tell you where the clip belongs. Two ostep rows went to the wrong
pages tonight for exactly this reason: the chapter-18 clip's closing headline had been fixed
to ترجمات أسرع, which is chapter 19's own word for the page it points at, and the clip was
routed to chapter 19's page. The chapter-24 clip's closing card named chapter 25's subject
and it was routed to chapter 25's page.

The hosting page comes from two places and from nowhere else: the spec's provenance path,
content/<book>/<page>--index.md, and the clip's own head card, whose running head names the
chapter the clip is about. Checking the byline against the live destination title proves the
destination is right; it says nothing about the routing, and it is the check that passes
while the routing is wrong. Read the provenance path before a row is keyed, not after.

## The destination check reads the destination page's own title, including its number

A closing card is verified against the page it points at, and against that page's own live
title, never against the card's own wording or the map's label. A card that prints a chapter
number carries a second claim that has to be checked the same way: a byline naming
الفصل الأربعون is only verified when the page it points at, /book/ostep/file-implementation/,
answers with chapter 40 in its own title, "Chapter 40 File System Implementation (الفصل 40:
تنفيذ نظم الملفات)". A number that matches the neighbouring card's number is not evidence; the
destination page's title is.

This is the hosting-page rule above seen from the other side: the byline proves the destination
and nothing else, so the destination has to be read rather than inferred. The title comes from
src/lib/generated/sections/<book>__<chapter>--<slug>.json, whose `title` field carries the
printed chapter number.

## A head that has to be shortened shortens both halves the same way

The render gate refuses a running head that wraps to a second line. When a page's full name
will not fit, both halves are shortened to the same part of the name, never one half only.
Chapter 42's page is "Crash Consistency: FSCK and Journaling (الفصل 42: الاتساق بعد الانهيار:
FSCK والسجلّات)" and its head reads "Crash Consistency and Journaling (الاتساق بعد الانهيار
والسجلّات)", with FSCK dropped from both; the full name stays on the page itself and on chapter
41's closing card, so nothing is lost from the book.

What stays forbidden is a head where the Latin names the whole chapter and the Arabic names
part of it. An Arabic reader would be told the chapter is called something else than the Latin
side says, and nothing on the frame flags it. The running head is 23px in a flex row with the
book head, so measure a candidate with check_spec --heads before rendering; shortening the
Latin side alone is the fix that creates this defect, not the fix for it.

## A closing byline names the destination by its video label, not by its heading

A page carries two names: its heading, which is the page's own title, and the label printed
under the video on that page. They can disagree, and the closing byline takes the label.
select-star-sql's beazley page is the worked case: the heading is التصريح الأخير لبيزلي and the
video label is الفصل الثاني · قضية بيزلي. A card that sends the reader there must print the
label.

The label is what a reader sees attached to the video they are about to watch, so a card
carrying the heading sends them to a video with a different name on it. It is the routing error
from the entry above, one level down: the page is right and the name on the thing they land on
is not the name they were given.

Nothing is re-scanned for this tonight. When a book's spec is next opened, its closing bylines
check against the destination page's video label, which is the `label` field of that page's row
in src/lib/video-map.json.

A label is the site's own name for the video that page carries, and a page heading never
overwrites it. A heading is what the page calls itself in its own navigation; the label is what a
reader sees attached to the clip they are about to play. Where the two disagree the label stands,
and a closing card prints the destination's label verbatim. (main, 14 Dec 13:31)

`gate_label_disagrees` compares a label against a page title as a lead only, never as an error.
It cannot tell a good label from a bad one: a label that names its page in shorter words, or
translates its keyword, reads to the gate exactly like a label naming something else. Its output
is a question to be answered from the video's own title card, never a verdict.

The four rows changed by d6060abb81f are the worked example of getting this backwards. That
commit read each label against the title of the page the video sits on and "corrected" the four
that disagreed, on the premise that the page heading was the authority. All four were wrong: the
frames at 2.0 s print الفصل الثاني · قضية بيزلي, تعليمات التحكم في التدفق, مزيد من الأنواع and
الطرق والواجهات, which are the names that commit replaced. All four are reverted.

This replaces a paragraph written at 12:49 that said a label wins over the heading only when the
label itself came from the page, so that a label taken from a card was evidence of nothing. That
test cannot be applied, since every label is written by us and where it came from settles
nothing, and it was the premise the four wrong corrections rested on.

## A teaser headline is allowed, a byline that names only an ordinal is not

A title card may carry a teaser headline instead of the page's name, and that is deliberate: the
headline makes the argument the clip will make, and the byline underneath it does the naming. The
allowance covers the headline only. A byline that names only an ordinal - "Steve Kinney · الدورة
الثامنة في هذا الكتاب" - names nothing a reader can use, because someone who lands on the video
cannot tell what it is about, and the ordinal is the one part of the line that is not the video's
subject. The byline names the page's own label; the headline is free. Read the teaser allowance as
permission to move the subject, never as permission to drop it. (main, 14 Dec 13:37, after the
kinney rows python-ai, react-performance and react-typescript showed the shape)

## A dialogue chapter's cards put the speaker in the kicker, and ostep 46 is the case

A chapter written as a dialogue carries the speaker in each content card's kicker, with the
headline left as the content name: أول ما تعلّمه الطالب, ما عدّه الطالب رائعًا, ما أعجبه من
الأنظمة, سؤال الطالب وجواب الأستاذ. The takeaway card carries neither, because by then the
argument is the chapter's rather than one speaker's. ostep chapter 46 is the worked case.

## A closing card that ends on its own takeaway is deliberate, and beazley is the case

select-star-sql's beazley clip ends on its own takeaway, صفًا صفًا, which is the argument the
clip has just made. Its closing card carries neither a byline nor a url and that is the
delivered design, ruled twice by main: adding a destination would mean writing new Arabic
narration for a page that is already correct, and the page's own chrome carries the navigation
for a reader on the site. Do not re-open it, and do not raise it as a missing destination.
## A label's prefix word is chrome, and the closing checks read the label

A page's video label opens الفيديو <ordinal> wherever the label generator has run, and the card
inside the same video spells that ordinal with الفصل. Two pieces of text doing two different
jobs, so a label saying الفيديو where its own card says الفصل is not a mismatch. What is a
defect is a label whose name does not match its page, or an ordinal that is not that book's own.
(main, 14 Dec 06:23)

The rule, stated as the test to apply: the NAME a closing byline prints must be the name in the
destination page's own video label, and the leading chrome word may differ freely among الفصل,
الفيديو and الصفحة التالية when the name and the number are the same. Chrome alone is not a
defect and never justifies a rebuild. A byline that prints only an ordinal and no name is not
chrome: it names nothing, so it is a finding, and it is the largest single class in the library.
(main, 14 Dec 12:31, after the library-wide sweep)

The sweep that settled it, 14 Dec 12:31, read-only: 308 closing cards across 51 books, 99 of
them disagreeing with the label of the page they point at. 26 were form only (chrome word, or a
shortened tail on the same name) and are not defects. 73 named something the label does not
say, and those went to the builders that own each book. 149 of the destinations have no video
yet, print no label, and so cannot be checked at all: that is the honest edge of the sweep, not
a clean result. 34 books came back clean.

Because the label is the name a page prints, `check_spec.py --closings` and `--bylines` resolve
a destination's name from `src/lib/video-map.json` first and fall back to the page's own title
only for a page that has no video. A card that names the heading of a page whose label reads
something else is a finding.

The gate does not yet encode the chrome exemption: it compares the byline to the page's name as
one string, so a card that is right on the name still shows up when only its chrome word
differs. Read its output with this rule in hand, and do not rebuild a card on a chrome-only
line.

Two exemptions belong beside that one, both ruled on 14 Dec and both about a card that is right
rather than a gate that is wrong:

A card may use a different unit noun in front of the ordinal - فصل, محاضرة, وحدة, الجزء or
الفصل التالي where the label says فيديو. The card tells a reader where in the book the next
lesson sits; the label tells them which video the page carries. Two true statements, not one
wrong one. A card may also drop a trailing qualifier the label adds (RAID on file-raid,
متقدّم on threads-events, استراحة on threads-api), because narrowing a name does not mislead
about which item arrives.

A destination that prints a Latin-only name has nothing for the card's Arabic line to differ
from, so a card naming it may print that name in both lines. kinney's visual-studio-code and
tailwind pages are the case: their own titles are Latin-only, so الفيديو الخامس عشر ·
Visual Studio Code is the whole of what the card can honestly say. Do not invent Arabic for a
page that has none, and do not fail a build on the two lines matching when the destination
gave the card only one name to print.
## A number can be true and still be wrong, when the page shows a different one

The truth test says a chapter number is navigation when it equals the true position of its
referent and is consistent with every other card in the book. Four cards passed nothing and
failed this: ahastack astro, effective-go formatting, game-programming-patterns command and
db-design chapter-1. Main read the four books' own contents pages: every entry in all four
prints 01 as its chapter count (sixteen entries in effective-go, twenty-six in
game-programming-patterns, twenty-four in ahastack, nineteen in db-design). None of the four
numbers its chapters anywhere, and the chrome beside the destination prints 01.

So a card printing الفصل الثاني there is not merely unsupported, it is contradicted by the page
the reader lands on. The number is dropped rather than corrected, and the byline becomes the
destination's own label with the number taken off: Astro; التنسيق: نترك الآلة تضبط الشكل;
الأمر: ضبط الإدخال; قبل ظهور أنظمة قواعد البيانات. A separate headline may keep the chapter's
argument as a teaser, because a teaser is allowed when the byline names the page; it is the
byline that changes. This is card text, so it is a re-render and not a re-voice.

## Beazley's card carries no licence line, and that is an accepted gap

A licence line rides on the attribution line, and beazley's closing card has no attribution
line because it is the takeaway ending ruled deliberate. Its five siblings from the same book
carry the credit and the book's page carries the source, so the marker's absence there is
structural rather than unfinished. Ruled three times by main, the third and last at 06:27 on
14 Dec. Do not count it as outstanding licence work.
## A number may ride with a name only where the destination's label shows that number

pgexercises' closing card says الفصل الثالث and the page it points at prints الفيديو الثالث, so
the three is corroborated by the page and stays. The four cards in the section above pointed at
pages whose contents print 01 while the cards said two, three and one, so those numbers had
nothing behind them and went. The test is the destination's own label, not the card's internal
consistency: a card can be consistent with itself and still name a number the page contradicts.

## A link form is judged by requesting it, not by matching another page's form

A chapter index answers 200 at both /book/<book>/<chapter>/index and
/book/<book>/<chapter>/index/; only the bare /book/<book>/<chapter> 404s. select-star-sql
questions' closing card carries the first form and was reported as a dead link because it
did not match the form other pages use. It answers. Request the path before calling it dead:
two forms can both answer, and a 404 on a third tells you nothing about the other two.

## use-the-index-luke numbers its chapters, not its videos

Its labels read الفيديو الأول to الفيديو الثامن عشر with no gaps, and that
sequence is ours: a running count over the clips we wired, not a number the book
prints. What the book prints is chapter numbers beside chapter titles, recorded in
video/chapter-numbering.tsv with the figure numbers agreeing.

So a section landing page in this book has no ordinal to carry. Two of them serve
and stay unwired for that reason: sql-where-clause-obfuscation--index and
sql-where-clause-searching-for-ranges-index-merge-performance--index. Both sit
inside chapter 2, «بند WHERE», by the book's own URL tree and the parent page's
contents list, and the book numbers neither the page nor its section. Label them
الفصل ٢ and the number is the parent chapter's, shared by two pages that the
reader is meant to tell apart by name; label them الفيديو and the number is ours
invented for a page that is not a video in the sequence.

Read the numbering from the book before wiring either. If the book ever prints a
number for these pages, the label takes it and the row is a one-line change.
## A book-level video is not a map row

The SICP overview is wired through `content/library.json` (`book.video`), not through
`src/lib/video-map.json`, and the landing page has rendered it from there all along.
`scripts/check-video.mjs` says so in a comment; nothing else does, so on 14 Dec I read
`sicp--overview.mp4` as an unmatched clip, wrote a `/book/sicp/` row, and taught the landing
template to render a book-root row before discovering the card was already on the page. Both
changes were reverted: a map row for a book root duplicates `book.video` and trips
`check_rows_have_specs.py`, which resolves every row through the section manifest.
Before wiring a clip to a book root, check `content/library.json` first. The entry needs
a `bytes` count, the archive's own size for that file: without it the archive check
reports the book video as unverified and fails the run, because a size check with nothing
to compare against is the defect it exists to catch. How to add one:
`scripts/video/README.md`, "A book-level video takes two steps, not one".
## Two books can number their videos and mean opposite things

A label's ordinal looks the same in both cases and is not. The question to ask is whether
the number is a fact about the source book or a consequence of the order we list the rows in.

`ostep` numbers by the book's own chapter: chapter 4 is cpu-intro and its label is الفيديو
الرابع, chapter 50 is dist-afs and its label is الفيديو الخمسون. Those numbers are facts and
they never move, no matter how many rows are added around them. Adding the four file chapters
at 39, 40, 41 and 44 moved nothing, because a chapter's number does not depend on our list.

`database-foundations` numbers by position in its own list: the first row is الفيديو الأول and
they run without a gap to the last. Those numbers are a consequence and they must move when the
order does. Inserting a row in the middle renumbers everything after it, and that is correct
behaviour rather than a regression, because a position count that does not match the position
is a number that lies about where the video sits.

Same for `go-tour`, which numbers the tour's own sections rather than its videos: welcome is 1
and flow control is 3, so the Packages page between them is 2 and fills a gap instead of moving
anything. `mathematics-for-cs` uses الفيديو <chapter number> from chapter 2 onward, which makes
it the first kind. `use-the-index-luke` numbers chapters and not videos, so its rows carry the
page title and no ordinal at all.

Before writing a label, find out which kind the book is by reading the rows already there. If
the existing numbers match the book's own chapter numbers, they are facts. If they run 1, 2, 3
without a gap, they are positions.
(main, 14 Dec 10:44)

## devops-roadmap, one word printed two ways, and how to read a card, 2026-12-14

Two failures of the same kind turned up on the SRE title card today, so both are
written here together.

The shadda. The chapter kicker is النموّ المهني, with the shadda on the waw; that
is the book's own form and the correct spelling. Strings written by hand this week
dropped it in some fields and kept it in others, which printed النموّ in the eyebrow
and النمو in the byline on the same card. The pipeline hardcodes no Arabic, so a
card prints exactly what the spec gives it: the drift was in the spec strings, not
the template, and the fix is in the strings. Standardised on النموّ.

Where the tree stands on it, read out of main at 7db5bdfdd: growth--cloud,
growth--devsecops, growth--platform, growth--mlops and growth--sre carry the shadda
in head_right and in their closing bylines, and growth--sre's own patch adds the two
strings its spec was still missing. growth--devops does not. Its delivered video
prints النموّ in head_right and in the title byline, but its spec on main prints
النمو in head_right and in the closing byline. That file was left exactly as main
holds it, on purpose: it also carries a later fix to the closing card's title, the
destination's own name, DevSecOps - متقدّم, and swapping in the older cut would have
undone it. The consequence is worth knowing before the next rebuild: growth--devops's
spec is behind its delivered video on those two strings, so the shadda should be
taken from the delivered frames rather than from the spec.

Reading a card. هندسة موثوقية الموقع and هندسة موثوقية السوق are four strokes
apart at the width these cards are looked at, and two of us read السوق off the
same 1429-pixel frame and called a defect on a card that had always been correct.
The rebuild that followed could only return the same bytes, and did. So: a claim
about a letter, a diacritic or a single word on a card is made from a 3x crop of
the delivered frame, never from the full-width render, and the crop is quoted or
attached with the claim. The same rule covers the shadda above: at full width it
is easy to see the word and miss the mark.

Ordinals in this book. The map's rows are the authority for a label, read out of
the map and never derived from content/devops-roadmap-structure.json; a derivation
from the structure file put platform after cloud and was wrong on three rows at
once. What the rows also show is that the book's twenty-one existing ordinals are
in publication order, not reading order. That was easy to miss while the growth
section was half built and is plain now that it is complete: the numbers run from
الأول to الحادي والعشرون with no gap and no duplicate, and they do not follow the
sequence the pages are read in.

The seven pages that now carry a video and had no row therefore take no ordinal at
all. Each takes the page's own printed name, which is the shape hono's
getting-started row uses, so the label a reader sees names the thing the video is
about. Appending seven fresh numbers in page order was the obvious move and it is
the wrong one: it would leave the book printing two systems at once, a run of
numbers in reading order bolted onto a run in publication order, and no reader
could tell which was which.

general/faq takes no label and stays that way, because it is a reference page
rather than a step in the sequence, and a card that points at it names the page
instead of a video. No spec in this book carries an ordinal; the number lives in
the row, so a renumbering never touches a spec.

A renumber pass that puts the whole book in reading order is a decision for the
owner, not a cleanup to be done quietly while a batch of rows is being written. If
it happens it should happen once, over every row, with the labels read out of the
map afterwards rather than reconstructed.

Reported by the worker that built the growth and interview lessons, 2026-12-14.

## Closing cards name their destination (2026-12-14)

A closing card must let a reader land on the page it names. The authority for the
destination's Arabic name is that page's own h1, not a translation of its English heading
and not a heading elsewhere on the page.

The test is whether a reader who follows the card lands on the page, not whether the two
strings match character for character. A missing diacritic, a backtick the card cannot
render, or a shortening of the same name all pass. A different word does not.

So: do not copy a page's missing shadda into a card, and do not rewrite a title to match a
typo. Do not churn renders for backtick differences. Do fix a card whose headline names
something the page does not call itself.

Where the destination page already prints a video label, that label outranks the heading;
where it prints none, the h1 is the only authority. Check which case you are in before
composing the card.
## A code card that reaches the bottom edge (2026-12-14)

When a section card's code block is long enough that its last line reaches the bottom
edge, the fix is the code type size in that scene's `extra_css`, stepped down until the
render gate reports clearance. Do not trim the code to fit: the code is the lesson.

Start a card of that shape at 19px rather than 22px. hono/middleware-builtin p04 was
22px and ran into the edge; 19px clears it with room, and shrinking further was rejected
on review because it costs legibility for no gain.
## A closing card's URL must be opened before it ships (2026-12-14)

A closing card's link is the one thing on it a reader acts on, and a 404 is worse than a
wrong word. Do not assemble a destination path from a pattern: open it.

better-auth's section pages do not take the `/index/` suffix that use-the-index-luke's do.
`/book/better-auth/concepts/cli/` serves the CLI page; `/book/better-auth/concepts/cli/index/`
returns 404. Both look correct written down, and only the live request tells them apart.

So: fetch the destination URL while composing the card, and if the spec's link checker
rejects a path, open both forms before changing the spec — the checker reads a manifest that
can be stale for a book that has not been rebuilt in this checkout.

## hono, `hono--api--hono.mp4`, a code card under the 15 s floor (accepted)

`/book/hono/api/hono/`'s p07 code card is on screen for 14.48 s, under the
pipeline's 15 s code-card floor (`CODE_DWELL = 15.0`, `scripts/video/qc.py`). The
card's length is its narration clip, `hono-api-p07.wav` at 14.480 s exactly, so
the card has no tail to give.

The published file was built before the current arithmetic. The floor constant and
the "is on screen for" check entered at 97274b35c (2026-12-12 19:26:30 +02), the
card-dwell accounting was reworked at db488611a (2026-12-13 14:49:45), and the
file reached the archive at 2026-12-12 20:20:47 +02. The served file measures
168.033 s, the same timeline to the millisecond as a rebuild from the clip set on
disk, so the published card has always been 14.48 s.

Measured 14.48 s against a 15.00 s threshold, accepted as-is by main on
2026-12-14: the timing is not padded and the clip is not re-voiced, and the
closing card was rebuilt around it. A future re-voice of p07 must clear 15 s.

## hono, `hono--agents--index.mp4`, a closing card with no byline (accepted)

`/book/hono/agents/index/`'s closing card points at `/book/hono/agents/cli/`, a page
that carries no video, so it has no row in `src/lib/video-map.json` and no label to
print. Every other hono closing card's byline is the destination's own video number
and name (getting-started prints الفيديو الثاني because it points at the second
video), so an ordinal here would be the current video's number, not the
destination's, and the page name alone would only repeat the headline.

Accepted by main on 2026-12-14: the byline is empty, and the card still carries the
eyebrow, the headline, the URL and the licence note. This closes by itself if
`agents/cli` ever gets a video: the label then exists and the card takes it.

## hono, `hono--helpers--index.mp4`, a code card under the 15 s floor (accepted)

`/book/hono/helpers/index/`'s p05 code card is on screen for 13.88 s, under the same
15 s floor as api--hono's p07. The card's length is its narration clip, so the card
has no tail to give. The served file measures 135.510 s, the same timeline as a
rebuild from the clip set on disk, so the published card has always been 13.88 s and
was built before the card-dwell arithmetic at db488611a (2026-12-13 14:49:45).

Measured 13.88 s against a 15.00 s threshold, accepted by the same ruling main gave
for api--hono on 2026-12-14: timing untouched, no pad, no re-voice, closing card
rebuilt around it. A future re-voice of p05 must clear 15 s.

## The whole-frame cut gate cannot see a card that moves only its title band (2026-12-14)

A card change that moves the title band but barely moves the whole frame is not a cut to
the whole-frame gate, so the two cards are counted as one scene and the first card's
seconds are given to the second. The gate takes the larger of the whole-frame move and the
title-band move for exactly this reason; these are the two files where the earlier
whole-frame-only reading cost a boundary.

- `/book/mit-6100l/lecture-22/index/`: the first 21.6 s read as one scene. The title band
  moves at 10.7 s and the frames either side of it are two different cards, a title card
  and the first section card. The clip is eleven scenes, not ten.
- `/book/mit-6100l/lecture-21/index/`: same pattern, boundary at 9.4 s.
- `/book/devops-roadmap/projects/release-automation/index/`: declared six scenes, detected
  five. The last detected segment runs 23.7 s against a median of about 11 s, and frames at
  51 s and 62 s are two different cards, p05 and p06. Found by the boundary sweep.
- `/book/devops-roadmap/growth/devsecops/index/`: declared nine, detected eight. Last segment
  23.8 s against the same median; frames at 85 s and 95 s are two different cards, p08 and a
  closing Next card. Found by the boundary sweep.

The signal that needs no download: a final detected segment roughly twice the clip's median
segment length is where this hides. Both sweep instances were found that way before a frame
was pulled.

Four instances now, two from the spec agent and two from the boundary sweep. The sweep's
purpose was boundary defects and it found these, which is the argument for continuing it.

Both found by the spec agent while writing the specs for those pages, 2026-12-14. The way
to see it without a frame: a missed title-card boundary sits inside the FIRST scene and the
declared card after it is a section card, whereas a merged pair of section cards can hide
anywhere and both sides are the same kind of card.

## A bilingual gloss fading in is read as a cut (2026-12-14)

The English gloss on a closing card fades in a second or two after the Arabic, which moves
the title band, so the detector takes a cut inside one card and reports one scene too many.
The shape is a +1 with a short final segment, which is the opposite of the blind spot above
and is worth checking first when a count comes back one high.

- `/book/database-foundations/sql-intro/index/`: segments 11 and 12 are the same closing
  teaser card. The gloss "From question to data" fades in at about 157 s. Frames at 154.5 s
  and 162.0 s show one card. Declared 11, detected 12.
- `/book/mit-6100l/lecture-09/index/`: declared ten scenes, detected eleven. Frames at
  143.1 s and 149.9 s are the same teaser card for lecture-10, with the gloss "Lists and
  mutability" fading in between them. The clip is right and the detector over-counts.

Sample the frames either side of the last boundary before calling a +1 a defect. On both
files the card was correct.

This blind spot and the title-band one above live in the same detector and were both found
on 2026-12-14. They are recorded as two sections because they fail in opposite directions,
and a reader who knows only one of them will misdiagnose the other.

## A closing card that points at its own page sends the reader nowhere (2026-12-14)

`/book/algorithms-unplugged/ch01_binary_search/index/` closes on a card that says Next,
الفصل الثاني: الترتيب بالإدراج (Chapter two: Insertion sort), and whose url is
`/book/algorithms-unplugged/ch01_binary_search/index/`, the page the reader is already on.
Its byline now names the clip's own label, الفيديو الأول · البحث الثنائي, so the card reads
as a signpost to the next chapter and lands back on the one just watched.

It is blocked rather than backlogged, and the reason is worth keeping. Chapter two does have
a page, `content/algorithms-unplugged/ch02_insertion_sort--index.md`, headed Chapter 2:
Insertion Sort (الفصل 2: الترتيب بالإدراج), but it carries no video row, and a closing
byline names its destination by that destination row's own label. With no row there is no
label to copy and no page for the card to point at. The unblocking condition is a row for
chapter two, not a card edit.

The general shape is the part to carry forward. A card that names the next chapter and points
at its own page is worse than a card with a vague label: a vague label leaves the reader
where they were, while a self-pointing one moves them and returns them, and they conclude the
site is broken rather than the card. So check a closing card's url against the page hosting
the clip before reading its wording. A match is a defect, never a deliberate loop.

Found by the pipeline owner during the closing-label sweep, 2026-12-14.

## No check compares a delivered card to its own narration (2026-12-14)

`gate_closing_narration` reads the spec's closing card against the spec's narration, and on
four devops-roadmap clips both of those agree while the delivered card disagrees with both.
So the gate stays green and the defect is invisible until somebody reads pixels.

The four, with the destination the voice names and the destination the card prints:

| clip | the voice says | the card prints |
| --- | --- | --- |
| growth/cloud p06 | back to the FAQ, `general/faq` | Platform Engineering, `growth/platform` |
| growth/devsecops p09 | an internal platform the developers use every day, `growth/platform` | Cloud Engineering, `growth/cloud` |
| growth/platform p06 | a next track that costs the cloud (FinOps), `growth/cloud` | Closing, End of the series, `/book/devops-roadmap/` |
| interview/common-questions p08 | the scenario questions follow, `interview/scenario-questions` | DevSecOps, `growth/devsecops` |

Three cards name a page further along than the voice does and one closes the series where the
voice promises a next page, so this is not an off-by-one and not a renderer that adds one. The
card's destination is being resolved from something other than the scene.

The specs are deliberately unchanged and the four scenes are queued in
`video/closing-card-rebuilds.tsv`. Correcting a spec to match its card would make the record
say the card is right, and the spec is the only evidence that the audio and the card disagree.

The check that would catch the next one does not need to read Arabic. The card prints its
destination as a URL on one line of Latin above the credit line, and the spec declares its
`url`: two strings, both machine-readable. `read_closing_card.py` already lands on that line
on this card generation, because its fixed credit band (0.680-0.748) crops the URL line on a
forward Next card, where the credit sits at 0.795-0.825. What is missing is a return value,
not a crop: `read_credit_line` deliberately skips that line to hunt the credit below it, so
the work is a sibling that returns the URL line from the same bands and compares it to the
spec's `url`.

Two rules for whoever builds it. The printed path is the full path, the same shape as the
spec's `url` on these cards, so no normalisation is needed for devops-roadmap; the `/index/`
segment that ostep needs is that book's own form and must not be assumed elsewhere. And a
frame where no band reads a URL is UNREAD, never a mismatch, because a garbled read and a
card that carries no URL look the same and the reader's rule is that an unread frame is an
error rather than a clean row.

Frames: `/downloads/card-cloud-bottom.png` and `/downloads/card-platform-bottom.png` carry
the two URL strings above at 2x, read 2026-12-14.

## The mathematics-for-cs and mit-6100l spec sets arrive twice, and the second copy is not wanted (2026-12-14)

Three branches sent specs for pages main already covers under another filename. They were
refused, and a later agent must not re-import them:

- `video/specs/mathematics-for-cs/5-0-overview.json` and its seventeen siblings (`5-2`,
  `5-3`, `6-0`, `6-3`, `6-4`, `7-0`, `7-3`, `7-5`, `7-6-3`, `8-0`, `8-1-4`, `8-3`, `9-0`,
  `9-2-1`, `9-6`, `9-11`, `9-12`) duplicate the `ch05-induction-1`, `ch06-state-machines-1`,
  `ch07-recursive-data-types-2`, `ch08-infinite-sets-1` and `ch09-number-theory-1` families
  that are already here.
- `video/specs/mit-6100l/lecture-22.json` and `lecture-23.json` duplicate
  `lecture-22-big-oh-and-theta.json` and `lecture-23-complexity-classes.json`;
  `lecture-02-strings-io-branching.json` carries the same spec id as `lecture-02.json`.
- `video/specs/use-the-index-luke/sql-anatomy-slow-indexes--index.json` and
  `sql-where-clause-the-equals-operator-primary-keys--index.json` duplicate the same names
  without the `--index` suffix.

The rule that settles it: the spec that stays is the one a live row already points at, and a
duplicate arriving from a branch has no row behind it. Replacing a spec a row points at is a
deliberate act with its own gate run, never something that rides in on an additions-only patch.

`check_spec_pages` is the check that sees it: applying those 26 files took the tree from 1 page
claimed twice to 23, and dropping them put it back. A future bundle from these branches will
carry them again, because the branches still have them; refuse them the same way rather than
resolving which copy is newer.

A second bundle from the same branch the same night (`3dfe15df6`, sha256
`479c999f9bcf4872aff107f45dfdce84a7a558bacc71bc68023a41a2064b7ca9`) carried the same 24
duplicates again plus five new hono specs. The five were taken
(`concepts--web-standard`, `getting-started--cloudbase`, `middleware-builtin--context-storage`,
`middleware-builtin--etag`, `middleware-builtin--method-not-allowed`); the 24 were refused a
second time by the same rule. Expect the third bundle to do the same, and refuse them again.

## mathematics-for-cs carries two label shapes, and that is decided (2026-12-14)

Its chapter landing pages and most inner pages read الفصل <n> · الجزء <m> · <title>, while
several section rows read الفيديو <chapter> · <title>: ch02's sec-well-ordering-proofs,
ch03's sec-propositions-from-propositions, ch04's sec-sets and ch15's
sec-sequences-with-repetitions all use the second form. The chapter-section videos added on
2026-12-14 continue whichever form their own chapter already prints, so ch03's three new
sections read الفيديو الثالث while the ch07 inner page reads الفصل السابع · الجزء الثاني.

This is a decision, not a defect: the nearest precedent in the same chapter decides, and the
book is not being relabelled to one shape. A later sweep that reads the two forms as drift
should stop at this note.

## Video labels versus page h1: chapter rows are expected to differ

A label check that compares every row's label to its page's own h1 will flag a
large minority of the map and almost none of it is a defect. Chapter-level rows
name the chapter's subject, not the page's title: backend-first-principles
`databases/index` reads `الفيديو الثاني عشر · قواعد البيانات` against the h1
`لماذا تحتاج الخلفية إلى قاعدة بيانات`, ostep chapter rows do the same, go-tour
`flowcontrol` reads `تعليمات التحكم في التدفق` against `For حلقة for`, and hono
`getting-started/basic` reads `أول تطبيق بـ Hono` against `Getting Started`. That
is the older convention for rows that introduce a chapter, not drift.

A label is a defect only when it claims a phrase that appears nowhere in the
page's own name, which means the label was written from a different source than
the page. Measured 2026-12-14 over 355 rows and 355 built pages: 113 labels are
not verbatim in their h1, and 101 of those share under a third of their words
with it. All but one are the chapter convention above.

The one real case, fixed the same day: `/book/kinney/openclaw/index/` carried
`الفيديو السابع · مساعدك الشخصي على جهازك` against an h1 of
`OpenClaw (OpenClaw: مساعدك الذكي الشخصي)`. The phrase `على جهازك` is in no part
of the page name. It now reads `الفيديو السابع · مساعدك الذكي الشخصي`. Its
closing card follows the label and needed no separate change.

When this check runs again, start from the rows whose label shares almost no
vocabulary with the h1, not from the full mismatch count.

## A cardless clip that needs a card built, not a spec corrected (15 Dec)

`/book/hono/getting-started/basic/` has a row, a spec and no closing card, and it
is the only row left in the per-video licence gate's "spec carries no closing
card at all" class once the twenty mathematics specs were merged. It is not a
hole of that kind. Read the last frame of the served clip,
`hono--getting-started--basic.mp4`, 4:32, 9360311 bytes,
d7d742c43ce17909e40b439e4a66e0f47925d35b117de12ee5f61fb26a144f51: it ends on a
takeaway card, "What stays with you / خلاصة الدرس / قالب واحد، ملف واحد", with
"التالي: صفحة المنصة التي تختارها" beneath it. There is no closing card and no
attribution surface anywhere on the clip, so the spec has no closing scene
because the clip has none. The spec is right and the delivered file is short a
card.

That makes it the pgexercises `basic` shape: a clip that ends on its takeaway,
served uncredited. It needs a closing card written and the clip re-cut, and
until that happens the row is genuinely uncredited on a book whose licence line
is MIT. It is deliberately not a row in `video/closing-card-rebuilds.tsv`,
because that table is keyed by spec path and scene id and there is no scene to
key on - a row there would have to name a scene the spec does not contain. It is
one page, so it is recorded here rather than in a new table with one row in it.

## One card names its subject in three fields, and nothing makes them agree (15 Dec)

A closing card can name the same thing in its header band, its headline and its byline, and no
check compares those three against each other. Two worked cases, both read from the delivered
frames at f06a2eb3:

kinney `figma--index` and `full-stack-typescript--index`. The header band prints
المحاضرة 5 من 16 and المحاضرة 6 من 16; the byline prints Steve Kinney · الدورة الخامسة في هذا
الكتاب and الدورة السادسة. One card calls the same unit a محاضرة and a دورة, two words for the
same thing, in two fields. A reader is left to work out whether the book is organised in lectures
or in courses.

database-foundations `model-logisch-oefeningen`. The headline prints النموذج المادي and the byline
prints الفيديو التاسع عشر · النموذج المادي للبيانات, so the page is named short in one field and
long in another, and the destination's own spec title is a third form, النموذج المادي للبيانات
(Physical data model).

The pattern is a field-level gap rather than a card-level fault, so it is recorded here as
mechanical-fields evidence and not put on the re-cut queue: a template that requires each field to
be filled cannot notice two of them naming one thing differently. (main, 15 Dec 02:57)

## check:video asks whether a row's object exists, never whether it belongs to that page (15 Dec)

`check:video` proves that the object a row names is in its item. A row that names another page's
object passes that check perfectly, because the object exists and it is in the right item. Nothing
in the gate compares the row's page against the object it points at, and a sha cannot do it - a sha
carries bytes, not a page.

The near miss: the captain's verification of the six database-foundations re-cuts came back with
correct byte counts and shas paired against the wrong pages. Its script took the label from the
second-to-last path segment, which is the literal word `index` for every page in that book, so it
printed six true numbers with no page names attached and the names were typed in afterwards from
another order. The rows were right throughout; the pairing was invented in a message.

The check that would have caught it is one line, because a row's object name carries its page:
for `/book/<book>/<chapter>/<slug>/` the object's filename must contain `<chapter>--<slug>`. Worth
adding to the gate as a name check, since the existing one cannot see this class at all. (main,
15 Dec 03:10)

## A closing card that leaves its book takes كتاب آخر, and names the destination by its heading (15 Dec)

A closing card whose url leaves its book cannot use الفصل or الصفحة: the destination is a different
book, not a position in this one. The relation word is كتاب آخر - the phrase the library's own pages
use when they point at another book - and the subject is the destination page's own heading, because
a page with no video has no video label to take: the label rule above needs a video, and
/book/sql-mystery/index/index/ carries none.

Worked case: pgexercises `date--index` points at that page and its served card printed an empty
byline slot, which is what an unset field looks like on a live card. Its re-cut prints
كتاب آخر · لغز جريمة SQL, read off the destination's own h1, "New to SQL? (لغز جريمة SQL)". The
eyebrow already reads التالي · Next, so الكتاب التالي would say the series claim twice and claim an
order the library does not make. A url to a site outside the library is a different case and takes
no relation word at all. (main, 15 Dec 06:54)

## pgexercises closing cards render at title_px 96, and a spec that says otherwise is the fault (15 Dec)

Five closing cards were serving in pgexercises before tonight's cuts, all rendered at 96; three of
their specs said 88, 88 and 80. The measurement is the headline glyph band on the delivered closing
frame against the same band on a re-render from the spec: joins 101 against 101, aggregates 95
against 95, updates 94 against 86, recursive 101 against 84, date 94 against 86. At 96 every one
reproduces. The band differs by string, so the band is not the constant and 96 is.

Two of five being right is why this survived: joins and aggregates reproduced their films exactly, so
the book looked honest while the other three could only ever produce a smaller card than the one they
replace. A re-cut therefore starts by measuring the served card's closing frame and rendering at the
spec before cutting, and if the two disagree the spec is wrong and the cut waits until it says what
the film says. (main, 15 Dec 06:56)

## The licence gate reads the film, not the spec (15 Dec)

`check-licences-table` compares the served card's closing line against the tree, and a
spec's `note` is not what it reads. So aggregates, joins and updates are green with the
CC BY-SA deed URI printed on the film and missing from the spec: any re-cut of those
three rebuilds the card from a spec that has no URI and drops the URI off a CC BY-SA
card while the gate stays green. A pass is patching those three specs, spec only, no
re-cut and no upload. The gap is worth knowing when the next licence cut is ordered:
green on this gate is a claim about the bytes that serve, not about the source that
would replace them. (main, 15 Dec 06:54)

## A record that describes the artefact while its source has drifted (15 Dec)

The class that pgexercises' timestamps card exposed twice tonight: the spec is the
source, and a spec that cannot rebuild the film it belongs to makes the film the only
copy of the truth. The served card's headline measures 94 px of glyph height and the
spec said `title_px` 88, so the spec could never have produced the film that serves,
and the first re-cut built at 88 came out visibly smaller than the card it replaces.
The same shape as the byline: the card printed a line the spec did not carry.

Watch this class in the duplicate and row-object checks. Those checks ask whether a
record describes the artefact, and a record can describe it perfectly while the source
that generates it has drifted, so the next re-cut quietly loses a field. A spec that
agrees with its delivered frame is the only version of the spec that is safe to
rebuild from, and the delivered frame is what says so. (main, 15 Dec 06:54)

## A check that measured nothing and reported success (15 Dec)

`check_labels.py` exits 0 and prints `447 rows: 0 agree, 0 differ, 0 no block, 447 no
page`. Every row found no page. It is not a pass and it is not a quiet failure: it is
a checker that measured nothing, and it reads exactly like a green gate in a chain
output. That is worse than a checker that does not exist, because a missing check is
visible and this one is the thing people point at.

It is not wired on any colour until someone has made it find a page it is supposed to
find and a page it is not. The same rule applies to any gate whose output counts what
it looked at: a zero is only evidence when the denominator is the thing you meant to
measure. (main, 15 Dec 07:26)

## Four of fifty-three: the gates were not in the build (15 Dec)

53 scripts under `scripts/` present themselves as a check, a gate or a build failure.
Four were reachable from `npm run content`, one from `npm run build`, one from
`npm run deploy`. Twenty-two had an npm script nobody chained and twenty-six had
nothing that ran them at all, including `check_licence_per_video.py` and
`check-bundle.py`. Every green reported for the library that night was one of four.

`video/gate-reachability.tsv` is the list, with reachability following imports as well
as command lines - which is the only reason `check-deploy-size` appears under deploy,
reached by import from `deploy-gh-pages.mjs`. `video/gate-colours.tsv` is the same set
run at 7b2ef779: 30 green, 6 red, 5 report-only, one that measured nothing.

Twenty-five of the green ones are wired into `npm run content` as `check:library` in
the next commit. The red ones are not wired and not fixed: a gate that is red on 300
rows is a report until the rows are worked down, and wiring it teaches everyone that
the chain fails. Each red one is its own line with a number. (main, 15 Dec 07:26)

## The strict base is the last deployed tip, not origin/main (15 Dec)

`check:specs` decides which specs are judged strictly by diffing against a base. That
base was `origin/main`, and the captain's checkout held an `origin/main` from the
previous day: the diff listed 152 specs nobody had touched, so the gate would have
gone strict on all of them, and on a refreshed ref it listed none. The same gate was
too strict or too quiet depending on how stale the ref was.

The base is now `deploy/last-deployed.json` -> `source_tip`, written by whoever
deploys with `node scripts/write-deploy-record.mjs --source-tip <sha> --gh-pages <sha>`
after the publishing push. It asks the question the gate should ask - what changed
since the last thing that shipped - and it cannot go stale, because a commit that
shipped is in history forever. It lags one deploy behind by construction.

`origin/main` stays as the fallback when the file is absent, and the fallback is loud:
the run prints the base it used and how many specs the diff held, so a silent empty
diff never reads as a clean tree. (main, 15 Dec 07:27)

## A row can contradict its own columns, and nothing reads both (15 Dec)

While rewriting the six rows whose note read "the source states no licence, so no
marker is due", one sentence was applied to all six. Three of the six are reserved
books - mckinsey-ar, postgres-internals, use-the-index-luke - and the sentence said
the no-licence statement is the required credit and every closing card must print it,
which is false for a reserved book. A false statement about rights went into the
table and sat there until someone went looking at the column for another reason.

Nothing checks a row's prose against its own columns. The same shape was already in
the table before that: all five reserved books carry
`required_credit = المصدر لا يذكر ترخيصًا`, which is the statement their own notes say
must never be printed on them. `check-licences-table` compares counts, not meanings,
so both survived.

What the column should mean, and does not yet (main, 15 Dec 08:13): `required_credit`
is the exact string the closing card prints, one per book - the credit with its
licence and deed URI for a named licence, the credit plus المصدر لا يذكر ترخيصًا for a
silent source, the bare credit for a reserved one. Today it means "the statement about
rights", which is why check_licence_per_video demands a statement on the five books
that must not print one, and why its 323 was never a real number.

Measured before changing anything: 45 of 52 books print one string across all their
cards. Seven do not, and they split in two. kinney's thirteen variants are legitimate -
each card names its own course - while hono (25 and 17), mooc (17 and 2),
mathematics-for-cs (46, 36 and 1), select-star-sql (4, 1 and 1), ostep (57 and 1) and
mit-6100l (23 and 1) print the same credit in two or three forms, which is a card-level
inconsistency and a re-cut list rather than a data edit. (15 Dec)

## The attribution gap is the deed URI, and it is wider than the six-book count (15 Dec)

Measured by string checks over the printed note - what qc.card_note produces, which is
what a card prints - across every book in the library whose source states a Creative
Commons licence, plus hono and ostep for comparison:

  book                          cards   names the credit   names the licence   carries a URI
  hono (MIT)                       42         42                 42             17
  mooc (CC BY-NC-SA 4.0)           20         20                 20              2
  mathematics-for-cs (SA 3.0)      83         83                 83             37
  mit-6100l (CC BY-NC-SA 4.0)      24         24                 24              0
  select-star-sql (SA 4.0)          6          6                  6              1
  devops-roadmap (SA 4.0)          28         28                 28              0
  missing-semester (NC-SA 4.0)     12         12                 12              0
  go-faq (BY 4.0)                   1          1                  1              0
  ostep (reserved)                 58         58            n/a by design      58 none, correct

No card in those books is missing the credit and no card is missing its licence. The
only element unevenly present is the URI. So the library's attribution is in better
shape than check-licence-cards' 358 at 7b2ef779 (257 at b21ccad6) and
check_licence_per_video's 323 suggested: those two read the spec's note rather than the
card, and neither distinguishes a missing element from a differently arranged one.

The count is 134 Creative Commons cards across seven books, not 92 across four. The
first pass took only the books whose cards disagree with each other, which finds a
card-level inconsistency and misses a gap every card in a book shares: devops-roadmap's
28, missing-semester's 12 and go-faq's 1 are uniform, so no card disagreed with another
and the book never came up. mooc also moves from 17 of 19 to 18 of 20, because
video/specs/mooc/part-4/1-vscode.json sits in a subdirectory that the first count did
not reach. The per-card list, one row each with the note the card prints and the URI its
licence requires, is video/cc-deed-uri-gap.tsv, written at b21ccad6.

The URI is required by the licence and not by house style, for the seven CC books:
CC BY-SA 4.0 Section 3(a)(1)(C) requires the sharer to "include the text of, or the URI
or hyperlink to, this Public License". MIT is not that: it requires the copyright and
permission notice, so hono's 25 cards without a link are correct and are on no list.

The 134 CC cards without a URI are on the queue and are held, not re-cut. The same
licence's Section 3(b)(2) requires the adapter's licence to be stated with its own URI,
and these cards are Arabic translations - Adapted Material - so a re-cut for the source
URI now would be repeated the moment the share-alike statement is decided. (main, 15
Dec 08:20)
the run prints the base it used and how many specs the diff held, so a silent empty
diff never reads as a clean tree. (main, 15 Dec 07:27)

## The two card templates disagree about where the English title line sits

`scripts/video/scenes.py` puts the English title line (`.title-en`) on a section
card where the flow puts it, which is the right edge of the card column: the
section card renders it flush right, ending at the same edge as the h1 under it.
The closing card was deliberately moved the other way and says so in its own
docstring: "It used to have no line at all, so every closing card read
Arabic-only; and when the line was added it defaulted to the left margin,
because `.title-en` is `direction:ltr` inside a stretched flex column, which left
it detached from the right-aligned column it belongs to."

The films do not agree with either of them consistently. Measured on the served
mp4s, 41 of 54 books (173 of 447 films) print that line flush to the column's
left edge, and 13 books (274 films) print it flush right. A reader who sees a
section card and then the closing card of the same film can see both alignments
in one video. Which one is right is a design decision for both templates at once,
not something to settle by editing one of them.

Evidence, one card per book, film frame against the card rendered from its spec at
state B, 480x270 less the bottom 20 px, grayscale, bands as rows 0-110 (title),
110-180 (item rows), 180-250 (lower):

    ahastack/astro, section card p03, 68.0 s of 194.851
        mean 1.72, worst pixel 144 (row 69), title 2.57, items 1.06, lower 1.03
    backend-first-principles/auth, section card p03, 52.5 s
        mean 1.53, worst pixel 137, title 2.12, items 1.11, lower 1.03

In both, the kicker, the words and the type size match, and the whole residual in
the title band is that one line's anchor. The frame test over all 54 books reads
the line's own ink span inside the 280 px card column: the left-printing films
start at x 177-179 of the column, the right-printing films end at x 447-455.

Whether that line's anchor can be used to sort a card by measurement: the title
band's mean does not separate the two, and the line's own ink span does. Over the
books measured for bands so far (five flush-left, four flush-right, one card each,
best match against that book's spec):

    flush-left title band   1.64, 1.86, 1.94, 2.12, 2.17   (largest 2.17)
    flush-right title band  1.06, 1.09, 1.10, 1.82         (smallest 1.06)

Those ranges overlap between 1.64 and 1.82 - one book, hono, whose code block sits
3 px high - so a card cannot be sorted into the class by a title-band mean alone:
the band also carries the header, the kicker and the h1, whose own rendering noise
is 1.0 to 1.2 on a card that matches. What does separate them is the ink span of the
title line inside the 280 px card column: flush-left films start at x 177-179,
flush-right films end at x 447-455, a gap of 268 px that no rendering noise
explains. Use the span as the test, not the mean.

Three rules the measurement had to learn, and the third is the one that cost an
hour. Compare at the film's own scene midpoints, not at a fixed fraction of its
length. Choose the card by the overall mean, not by the band about to be scored.
And refuse a page whose spec is ambiguous rather than taking the first: two specs
claim /book/mit-6100l/lecture-01/index/, and `video/specs/mit-6100l/lecture-01.json`
carries no `provenance.page` at all, so a page-to-spec map cannot reach it and the
other candidate wins by default. A comparison that took that default compared the
film against the wrong spec's cards and read 2.10 mean with a worst pixel of 218 on
a card that was never on screen; the reading was withdrawn, and the page now needs
an owner before either spec is trusted.

One card fails with a clean title band and is not this class and not a class at all:
use-the-index-luke `sql-anatomy-slow-indexes`, at 49.70 s of 2:22, is p04 by a wide
margin (its title band 1.09 against 5.0 to 6.3 for the page's other seven cards) and
still reads 2.27 overall with a worst pixel of 201, and the whole of it is in the item
rows: title 1.09, item rows 5.37, lower band 1.00. One card is a failure, not a
phenomenon.

Reported by the reconstruction worker, 15 Dec, from the served films.

## A pre-alignment film cannot be rebuilt without moving that line

`/book/ahastack/astro/index/` serves a film (194.851 s) whose cards print the
English title line flush left. Its spec, rebuilt to sum to the film exactly, now
renders that line flush right, so the spec can describe the film but a rebuild
from it would print a different card than the one a reader has seen. Nothing is
wrong with the served card: the words, the size and the kicker are right, and the
gate compares the closing frame, which reproduces at 1.04 mean with a worst pixel
of 4.

So this is the same shape as the byline debt, with one difference that matters:
no rebuild of this film should be taken as equivalent to what serves until the
line's alignment is decided for both templates at once (see the entry above).

Reported by the reconstruction worker, 15 Dec.

## A PUT to archive.org can return 200 and store nothing (15 Dec)

Twice tonight an upload reported success and left no object. `better-auth--getting-started--index-v6.mp4`
did it first, and a second PUT landed. `postgres-internals-pgsql01--index-v3.mp4` did it at 08:15:45
and again at 08:24:51 on 15 Dec: both PUTs returned http=200 from s3.us.archive.org, and the object
was still absent minutes later - the item's own `_files.xml` listed 1804 files with no
postgres-internals entry, and the node returned 404 for it while a known file on the same node
returned 200.

That on its own looks like item lag, which is ordinary. What ruled lag out was three 27-byte text
probes put at 08:26:55, 08:27:46 and 08:28:58, two into `arabic-cs-library-videos-2` and one into
`arabic-cs-library-videos`. All three returned http=200 with an ETag, and none of them was on its
node minutes later either. For that window every PUT was accepted and dropped, on both items, for a
27-byte file as readily as a 6 MB one. A 200 from the S3 endpoint is therefore not evidence that a
file exists; the only check is a GET of the object itself, at the size that was delivered.

The three probes may still land late. They are `probe-write-test-062655.txt`,
`probe-write-test-1-062746.txt` and `probe-write-test-0830.txt`, and they are to be deleted from
both items once the write path clears.

Checked during the same window: all 447 rows in `src/lib/video-map.json` point at an object their
item lists, and every row's `bytes` matches the listing (listings read at 08:26, 227 rows on
`arabic-cs-library-videos` and 220 on `arabic-cs-library-videos-2`). The outage has not orphaned a
row, so nothing in the library is broken for a reader today.

## A scan scoped by the anomaly cannot see the uniform case (15 Dec)

The deed-URI count moved from 92 to 134 because of the shape of the scan, not because the
library changed. The first pass took the books whose cards disagree with each other -
which is the right way to find a card-level inconsistency and the wrong way to find a gap
that every card in a book shares. devops-roadmap's 28, missing-semester's 12 and
go-faq's 1 are uniform, so no card disagreed with any other and none of the three ever
appeared in the result.

The same pass also counted mooc's cards by walking its directory, and mooc keeps one spec
in a subdirectory, video/specs/mooc/part-4/1-vscode.json, so its card total was short by
one.

Both mistakes have the same cure: enumerate the whole population first - every closing
card in every spec, recursively - and apply the test to all of it, rather than starting
from the cases that already look wrong. video/cc-deed-uri-gap.tsv is the enumeration that
was missing, and scripts/check-licence-cards.py now walks the whole tree the same way.

## The licence version can live in the link rather than the sentence (15 Dec)

Two books name their licence in words without naming its version, and carry the
version in the URL beside it. 500-lines' LICENSE.md reads "Creative Commons
Attribution license" and links `http://creativecommons.org/licenses/by/3.0/`;
open-data-structures' COPYING reads "released under a Creative Commons Attribution
license" and then gives `http://creativecommons.org/licenses/by/2.5/ca/`. Both were
recorded as "version not established" by a reader who grepped the prose, and the
next step from there is a card that prints no deed at all.

A CC deed URL encodes the version and the port, so the link is the evidence, not a
footnote to it. Read the sentence and the link before calling a version unknown. The
reverse is also true: a deed cut from an unconfirmed version opens a licence the book
was not published under, which is why the version has to come from the source rather
than from the row's habit.

## A fetcher's silence is not the source's silence (15 Dec)

Six rows could not be read with a page fetcher. Two of them were ordinary pages that
had the answer: a YouTube playlist whose text arrives only once the shell renders, and
a Springer chapter behind a bot wall whose "Rights and permissions" section states
CC BY 4.0 in plain sight. Read in a browser, both answered in a minute.

So "the source says nothing about reuse" is a finding only when the reader could see
the page. Where a fetcher returns a stub, a truncated body or a bot wall, the honest
state is "not read yet", and the row's family cell stays empty. That distinction is
the whole value of an empty cell: it counts what nobody has read instead of quietly
treating an unread row as clean.

backend-first-principles is the worked case in the other direction. Its playlist page
was read in a browser and carries 3,138 characters of text - title, channel, view
count, one-sentence description - with no licence, copyright or © line anywhere, and
YouTube gives a channel no licence field to fill. That is evidenced silence, and the
54 cards printing المصدر لا يذكر ترخيصًا rest on it. The other nine silent books have
not had the same treatment.

## Old closing splices grew by frames (15 Dec)

Read the actual row objects and previous objects, not their rounded duration labels.
At 398c052e the postgres-internals pgsql01 v3 file has 6,472 video frames, against
6,467 in v2 (previous row at 242b0398), an extra five frames or about 0.166 s.
Beazley v2 has 5,926 against 5,923 in its predecessor (previous row at 0085e2cc),
three extra frames or 0.100 s. All four files were matched to their row hashes.
These totals do not prove that each extra frame is a duplicate image. The current
Postgres object does have duplicate packet PTS at 207.716667 s; Beazley has a
packet before the chosen key packet in decode order that presents after the key.
No re-cut is due for this alone.

A second local run with the previous tool against those current files added three
and two more frames respectively. The copy budget inferred from keyframe time
could pick up frames on the wrong side of the boundary, and the bridge and card
were rounded independently. The 0.2 s output guard allowed both. The replacement
budgets the head, bridge and card from one source timeline, copies only to a
keyframe with no presentation overlap, and refuses any change in frame count.
If a timing gap survives a matching count, the duration check still refuses a
shift of half a frame or more. The audio and copied head are stream copies.

## video-map, `/book/ahastack/astro/index/`, a duration a second under its served object

The map prints `"duration": "3:14"` for the film at
`https://archive.org/download/arabic-cs-library-videos/ahastack-astro--index-v2.mp4`,
whose body probes at 194.969987 s. The rule the map writes this field by is `mmss()` in
`scripts/video/wire_map.py`: round the seconds to the nearest whole second, then print
m:ss. That object would print 3:15. The stored value therefore came from a measurement
about half a second shorter than the body, so this field has been fed by more than one
source over time. Left as it stands rather than hand-corrected, so that a sweep against
served objects finds this row and any siblings instead of one row being quietly fixed.

    $ ffprobe -v error -show_entries format=duration -of csv=p=0 ahastack-astro--index-v2.mp4
    194.969987

Checked 2026-12-16 while repointing seven rows to their -v2 objects. The bytes agree with
the map (4,646,612); only the duration disagrees.

## Cards sit low: 90px of air under the running head, an open question for a wave

Not a defect, and not settled. Every card in the library begins its body at `top: 196px`
while the hairline under the running head is at `106px`, so there are 90px of empty band
between the rule and the eyebrow on every card the generator writes:

```
scripts/video/theme.py
  .head   top 56px
  .hrule  top 106px
  .cbody  top 196px
```

Raised on 2026-12-17 by lecture 19's seventh card, whose code block ran 5px past the
bottom edge. The cheap fix inside the scene was to drop the blank line between a class
attribute and its method, which bought 36px and was taken; the alternative was to take
40px from the band above, which would have moved the eyebrow, title, items and code up on
every card in the library at once.

Ruled: keep the scene-level fix, do not change the shared rule inside one film's rebuild,
and do not add a per-scene offset field — an escape hatch that exists gets used, and in a
year nobody knows which of forty cards needed it or why.

So this is recorded as a question for a wave, with the evidence it needs: four cards
rendered today (lecture 19 p07-B at code_px 23 in both the dropped-blank-line and
restored-blank-line forms, and the two ch05 posters), all showing the same 90px band.
A wave that wants the cards tighter changes one number and re-renders; nothing else in
the pipeline depends on where the body starts.

## The poster rule costs some cards their best thumbnail, and that is the same question

The rule that a poster is the frame before the reveal was ruled on the ch05 card, whose
finished state puts three full sentences under the title: at thumbnail size they reduce to
three grey lines and read as a rendering fault. The same rule costs other cards something.

`backend-first-principles/auth` is the case to look at. Its finished state carries a left
rail of three large glyphs — «2», «ختم», «هاش», a handful of words each — which survives the
reduction and reads as structure. Its first state has a title, a lede and a byline on the
right and 900 pixels of emptiness on the left. As a thumbnail the finished card was better.

The rule that survives both is the one it was ruled with: never let the poster depend on
small text. A card whose reveal adds big glyphs loses a good thumbnail to it, and pays for
that in emptiness.

The instant that rule produces is derived, and the constant is easy to misremember. The
build takes `max(0.5, reveal - POSTER_SETTLE)` with `POSTER_SETTLE = 0.6` in
`scripts/video/assemble.py`, clamps it to `duration - 0.2`, and uses 1.5 s when the scene
reveals nothing. It is 0.6, not 1.0: it was quoted as `reveal - 1.0` three times on 17 Dec
before anyone checked the source. It is written here so the next reader gets it from the
rule rather than from someone's head.

That emptiness is the same emptiness recorded above as the 90px band: a body that starts at
196px under a hairline at 106px, with the title right-aligned and the left of the frame
unused. Two symptoms, one cause, and the cause is a layout question for a wave rather than
something a poster or a card can settle on its own.

## A spec voiced through the loop declares estimated durations, and the build writes them back

When a spec's clips come from the loop - narrate.py writes the per-scene text, the clips come
back named by scene id, --check passes them against the manifest - the clip's text is the
spec's text by construction. The failure the build's duration guard exists to catch, "the clip
is probably not the one this scene was written for", cannot occur in that loop: the only way
the words could differ is a synthesis misread, and the 0.6x-1.8x duration band is what trips
on that. So the declared durations in such a spec are estimates by construction, and the build
writing the measured lengths back is the normal outcome, not a retime that needs a decision.

Ruled 2026-12-17, narrowly. The rule does not cover a spec whose clips arrive any other way -
replaced takes, clips from another agent, clips found on disk. There the two-scene comparison
comes back: the recogniser's reading of the clip against the spec's narration for the worst
scenes, which is what separates a stale number from an older take. A spec written back under
this rule says so where a reader will find it, in its commit message: "the declared durations
were written back from clips voiced through the loop on <date>".

## A hand-written poster.at goes stale the moment anything moves the reveal

A spec that carries a hand-written `poster.at` is naming a second in the film, and a retime -
or any change that moves the reveal - makes that second point at a different frame. The poster
gate catches it without knowing `poster.at` exists: it reads the frame the poster actually
samples and describes what it shows ("the frame shows the card's finished state, which reduces
to unreadable text at thumbnail size"), then says where the reveal now is. That is why the
sweep number matters and why the sweep is not urgent - 419 specs still carry a hand-written
value, each one is caught the next time it is rebuilt, and the fix is to drop the literal and
let the build derive it from the scene rather than to tune the number.

Three cases on 2026-12-17: ch10's two films were serving posters sampled after their reveal,
and 9-7-1-ring-zn failed its poster gate the same way after its retime moved the reveal from
1.6s to 1.336s. All three were fixed by removing the literal and re-muxing, because
`poster_at` is part of the mux fingerprint.

## build-tanstack answers a missing screenshot by deleting pages

`scripts/build-tanstack.mjs` removed and recreated `content/<book>/` before it validated anything.
So a lesson whose screenshot is not in `static/images/` failed validation after the directory had
already been emptied, and the run left the tree smaller than it found it. Measured on a scratch
worktree at 7112cad7 with `static/images/tanstack-form/form--async-validations--async-error.png`
moved aside: exit 1, "1 lesson(s) missing or invalid", and
`content/tanstack-form/form--async-validations.md` gone — 21 pages became 20, a 146-line deletion —
while the exit code said only that something was wrong.

The failure was honest; the damage was not. The run is now two phases: every selected book is
validated with no writes at all, and the writes happen only when nothing is invalid. The same
scenario now exits 1 with the same message plus "refusing before writing — content/ and the
structure files are untouched", and the page count stays 21 with the moved image the only change in
the tree. The happy path still publishes 34/34 and 21/21.

That is the rule the other build steps should follow: answer a missing input with a refusal, not
with a partial result. `ensure-strict-base` already does.

## A committed poster could stop following the spec that produces it, and nothing said so

The build's poster gate judges the poster it has just cut from the film, and
`check_poster_pre_reveal.py` judges a numeric `poster.at` against a numeric `reveal_at`. Neither
sees the case that matters after a build: the spec is edited, the film is not rebuilt, and the
poster committed for that page is now the poster of a different film. `check_poster_from_film.py`
would catch it, but it needs the film, and the repo carries the poster, not the film.

`scripts/video/check_poster_follows_spec.py` closes that from git alone. For every spec that
changed since the deployed source tip it compares the poster inputs — every scene's duration,
the poster block, and the poster scene's own `reveal_at` — and requires the committed poster file
for that page to have changed in the same branch. A spec that changed without moving those inputs
(narration wording, a card item, a note) is counted as judged-and-clean, not skipped.

What it does not judge, and prints rather than passing: the 462 specs that did not change on the
branch. Their posters were judged when they were built and are judged again by
`check_poster_from_film.py` in the sweep, which reads films; this reads git. A spec whose page has
no row yet is named as unmapped rather than counted clean, because there is no committed poster to
compare.

Measured on 17 Dec: a branch that moved one duration without touching its poster exits 1 and names
both files; the same change with the poster also changed exits 0; a narration-only change exits 0
and is counted as changed-without-moving-it; a clean branch reports 0 judged and names the rest as
unjudged.

The margin is the alarm that stops the same trap repeating. A hand-written `poster.at` that sits
inside 1.0s of its reveal leaves less room than the derivation itself uses — the build samples a
derived poster at reveal − 0.6s — so a retime of that size crosses it with nothing else changing.
The build's poster gate now warns on it, naming the scene, the gap and the retime that would cross
it, and still passes the film: where a poster sits is a decision about the film, and a warning is
what stops a retime making that decision by accident. Measured on 17 Dec: 9-4-1-unique-factorization
warns at 1.6s against a reveal of 1.856s, a gap of 0.256s; 7-1-recursive-definitions, at 2.182s,
does not. The chain-level gate cannot measure this margin, because 418 of the specs carry
`reveal_at: "auto"` and the reveal is only known where the clip is — which is the build, so that is
where the warning lives.

## A closing card may hand forward past a dialogue or an interlude chapter

`gate_closing_chapter` refuses a card whose destination chapter is more than one ahead of the chapter
its running head names, because a card that sends a reader two chapters on is usually a card that
names the wrong page. ostep is the case where the skip is right: chapter 10 ends processor
scheduling and the next thing of substance is chapter 13, because chapters 11 and 12 are dialogues.
Its card says so in its own narration - "بهذا ينتهي كلامنا في جدولة المعالج. في الفصل التالي ننتقل
إلى القطاع الثاني: الذاكرة، ونبدأ بفضاء العناوين" - so the film, the card and the destination page
all agree and only the rule disagreed.

The gate now allows a destination more than one chapter ahead when every chapter it skips is a
dialogue or an interlude, read from the chapter titles in the generated sections for the spec's own
book. It is not a general licence to skip: a skip over a chapter of substance is still a problem,
and the check reads titles rather than a list of allowed numbers, so a book that adds a dialogue
later keeps working without an edit here.

Found on 18 Dec, while clearing the closing-card surface: ostep-cpu-sched-multi-p11 was the one card
in the ostep pass that a rename could not fix, and the reason was the rule rather than the card.

## check_poster_pre_reveal is deleted: it judged nothing and looked like coverage

The gate compared a spec's hand-written `poster.at` against its `reveal_at` and reported a poster
sampled at or after the reveal. It was honest about its own blindness - "This check judges nothing
today" - and still printed a green line in the chain on every push, because every spec that carried a
numeric `poster.at` had been fixed by deleting the number. What remains is 419 specs whose reveal is
`auto`, and an auto reveal's moment is resolved by the renderer at build time, so there is no
population the chain can judge. A gate that judges nothing every run is worse than no gate.

Deleted on 18 Dec with its wiring. The fault it existed for is still covered, twice, by gates that can
actually see: `check_poster_follows_spec` at chain time, which refuses a spec whose poster inputs
moved without the poster, and `check_poster_from_film`, which decodes the poster and the film's own
window and says "not run" rather than green where ffmpeg is absent. If a numeric `poster.at` ever
comes back, the build's poster gate and the margin warning in `build.py` are where it is caught.

## check_card_titles is an accepted population, not a queue: 95 of 504 cards differ

The check compares each closing card's headline to the destination page's own name. On the tip it
reads 504 cards with a destination: 399 agree, 95 differ, 10 unreadable, and 81 page titles carry more
than one parenthetical that the comparison cannot resolve.

The 95 are accepted as they stand, and the check stays a report. Most are teasers the library allows
on purpose: a headline that says what the chapter argues, over a byline that names the page. The two
failures that mattered when this was built were not separable by this comparison either - in both, the
byline was correct and only the headline was a paraphrase sitting where the page's name belongs. That
distinction is name-shaped versus claim-shaped, which is a judgement, and a count of 95 cannot make it.

What protects the delivered film is the builder reading the closing frame off the file before routing
it, which is how both were caught. So this check is a list for a person to read, and its number is
owned here rather than in a gate: if the 95 grows, the growth is visible in the report's own count.

## A local green is not evidence about CI, and the record was not being written (19 Dec)

The strict base rule above was right and was not being followed. `deploy/last-deployed.json`
sat at the 17 Dec deploy (`ada2dc7cb81e`) through eight deploys on the 19th, because
`write-deploy-record.mjs` is run by hand and nobody ran it. CI has no `origin/gh-pages` in
its clone, so every CI run fell back to that file: it diffed against a tip two days and about
1082 specs back while a local run, with `origin/gh-pages` present, diffed against the real
deploy and judged 0. A finding that printed as `note: LEAD` locally was a failure in CI, and a
tree that was green locally went red on `2211721fa4f` for a spec that had shipped two days
earlier. Neither number was wrong; they were answers to different questions.

Two rules from that:

- Read a CI red as a question, not a verdict: is this defect inside the window this run
  judged? Print the base line and the spec count with the failure. If the window is wider than
  one deploy, the run is not evidence about this push either way.
- A local green says nothing about CI's window. Before pushing, run the chain against the base
  CI will actually use: `SPEC_STRICT_BASE=$(jq -r .source_tip deploy/last-deployed.json) npm
  run --silent check:specs`. Same base, same answer, no guessing.

The record is now part of the deploy cycle, not a thing someone remembers: after the
publishing push, write it with the tip that shipped and the gh-pages head that build produced,
and commit it on its own. Record-only commits do not get their own record, so the window stays
"since the last content deploy" and does not creep. This closes the window without a workflow
change, so CI still cannot see `origin/gh-pages`, and the fallback stays the mechanism rather
than a stopgap. (deploy, 19 Dec)

## Two closing cards that no card can fix, and the slack that hides them (20 Dec)

`check_closing_names --gate` counts closing cards whose byline does not carry the destination's own
name, and holds that count to a baseline that may only fall. Two cards in the react-typescript
chapter fail it and cannot be made to pass:

- `kinney-react-typescript-compound-components-and-slots-typing-p05` -> `/book/kinney/react-typescript/forwardref-memo-and-displayname/`, whose name prints backticks around `forwardRef`, `memo` and `displayName`. A card may not print backticks.
- `kinney-react-typescript-rsc-server-actions-p05` -> `/book/kinney/react-typescript/edge-ssr-hydration/`, whose name carries a waw glued to a Latin token, which the bidi gate refuses.

Neither is excused. On the tip of 20 Dec the gate reads 360 against a baseline of 361, so those two
are tolerated only by one card of slack left over from other fixes. Add one more failing card
anywhere and the gate goes red naming a card that cannot be fixed, and the honest reading of that red
is that it is not about the new card at all. The durable fix is an exemption list that
`check_closing_names` actually reads, keyed the way `video/closing-card-known-failures.tsv` is. That
file is not the place for these two: it is read by `gate_closing_distinct` in `scripts/video/qc.py`,
both cards pass that gate, and a row for a passing card is reported STALE and red until its line is
deleted, so the entry would break `check:specs` and leave the failing gate untouched.

The part that will undo any later fix, found by the card author on 20 Dec: the verbatim byline passes
every gate today. `check_closing_names`, `check_spec` and the bidi gate all return 0 with the
destination's name printed exactly, because the glue rule in `qc.py` reads a scene's title and its
items and never its byline. What refuses the string is the card at render time: the ticks print
literally, and the waw takes its final form against the Latin token. So an editor who runs the gates,
sees both candidates pass and prints the ticks will have changed a deliberate fragment into a
rendering defect that no gate can see. The card carries the fragment on purpose. (video, 20 Dec)

**Resolved the same day by the rule, not by a list.** `check_closing_names` now compares the
destination's name with the row's chrome optional, and asks for the row's number only when a card
prints `الفيديو <number>` (20 Dec, `1e00a092afad`). Both cards pass on the bylines they already carry:
`القسم التالي · forwardRef` names the label's name, and so does `القسم التالي · وأنواع حمولات الترطيب`.
No exemption list was needed, and the backlog fell from 360 to 198 of 1474 cards in the same change,
so the one card of slack this entry was written about no longer exists to be spent.

The paragraph above still stands, and it is the reason not to print the ticks: nothing in the gates
would refuse the verbatim string, and the card would then carry a rendering defect that no gate can
see. The fragment is deliberate.

## kinney, `/book/kinney/self-testing-ai-agents/index/`, a closing card that prints five blocks where its film prints six (20 Dec)

The film and its spec show different cards. The served film
(`kinney--self-testing-ai-agents--index-v2.mp4`, built 2026-12-13) ends on six text blocks: the
eyebrow, the English line, a separate Arabic headline `بناء أنظمة التصميم في Storybook`, the byline
`الفصل التالي · بناء أنظمة التصميم في Storybook (Building Design Systems in Storybook)`, the URL and
the note. The spec renders five: the same card without the separate headline, because `scenes.py` drops
the headline when the byline already carries the title (`294aa7756a38`, 19 Dec, "a closing card reads
its own byline instead of trusting a flag"). The film predates that rule by six days, so it is the film
that is stale relative to the renderer, not the spec that is stale relative to the film.

Three things were measured, and together they rule out both cheap fixes:

- Reverting the byline to the film's own words does not restore agreement, because the missing block
  is the headline. `check_spec_against_film` still reports "the spec's card has 5 text block(s) where
  the film has 6" with the film's byline in place.
- The film's byline is itself refused by `check_spec --bylines`: it carries the destination's label
  plus a parenthetical, which is not a shortening of the label the destination page prints. Putting it
  back produces one new fatal, so the current byline stays.
- The headline-promotion guard (next entry) does not fire on this card: the current byline
  `الفيديو الثاني عشر · بناء أنظمة التصميم في Storybook` fits the headline slot on one line, so the
  card still drops its headline. The byline that wraps is the film's own, and the bylines gate refuses
  it.

`keep_headline: true` on the scene is what puts the sixth block back, and the difference it makes is
measurable: with the flag the block count matches, and `check_spec_against_film` drops to one
difference, block 5, the byline's own words ("ink centroid +73.6 px across and +0.4 px down ... carries
-21669 units of ink where the film carries 46000"). No spec sets that flag. The film is then the only
thing left to rebuild, because it prints the film's byline and the card would print the accepted one.
So the fix is the flag and a re-cut together, and a re-cut on its own makes the card worse: it would
bake the five-block card into a new film and lose the Arabic headline this one shows.

Until then `check_spec_against_film` reports this page and nothing else does.

    $ python3 scripts/video/check_spec_against_film.py --specs video/specs/kinney/self-testing-ai-agents--index.json

Found 20 Dec while reverting four bylines that had been edited to satisfy the closing-names gate; the
other three reverted cleanly and now agree with their films.

## A promoted byline that wraps keeps the card's own headline (20 Dec)

`scenes.closing` promotes the byline into the headline slot whenever the byline carries the
destination's name, and drops the card's own headline with it. That is right only when the promoted
line fits there. At display size (`_byline_px`: 56px under an 88px title, 54px under a 76px one) a
byline that is the destination's whole name plus a gloss wraps mid-name, and no gate could see it: the
card is the right height, nothing clips, and the probe's overflow check passes.

The guard is a measurement taken where the text is drawn. The probe reports the visual line count of
every `div[dir="auto"]` block as `dirAuto`; after a closing card renders, `build.py` looks up the
byline it drew and, when that line needed more than one, sets `keep_headline` on the scene, rebuilds
the card and renders it again. Cards that fit are not rebuilt, so the corpus pays three extra renders.

Measured at `f115eaf915e5` with one page carrying every promoted byline at its own card's byline size
in the card's 1728px column, Chrome once, line boxes counted by their top edge, then the three cards it
named rendered for real and the pixels read:

| cards | what happens |
| --- | --- |
| 1229 | closing cards promote a byline |
| 1226 | the promoted line fits on one line; the card renders exactly as before |
| 3 | the promoted line needs two lines; the card keeps its own headline |

The three:

| destination | scene | why it wraps |
| --- | --- | --- |
| `/book/kinney/aws/creating-and-securing-an-aws-account/` | `kinney-aws-p10` | the byline is the title plus "(Creating and Securing an AWS Account)" |
| `/book/kinney/aws/edge-compute-comparison/` | `kinney-aws--deploying-scratch-lab-p05` | a long title behind a `القسم التالي ·` prefix |
| `/book/kinney/aws/end-to-end-scratch-lab-api-exercise/` | `kinney-aws-secrets-in-lambda-solution-p05` | same shape |

The first is the card that shipped the wrapped line: `/book/kinney/aws/index/` is published and its
closing card reads `(Account` alone on the second line, which is the frame this guard was written
from. A spec may also set `keep_headline` itself, which is what the self-testing index above needs.

The tests are in `test_closing_byline.py`; two of them fail if the probe stops reporting `dirAuto` or
the build stops reading it, because a guard that silently never fires is worse than none.

## The card_titles baseline stands at 100, and the one card that put it there (20 Dec)

`check_card_titles` reads 100 differs against a baseline that was 99 until this commit. The card is
`kinney/react-performance--offscreen-canvas-webgl#kinney-react-performance--offscreen-canvas-webgl-p05`,
whose destination is `/book/kinney/react-performance/optimizing-server-side-rendering/`. The page
prints `Optimizing Server-Side Rendering [تحسين التصيير على الخادم (SSR)]`; the card's title field
carries `تحسين التصيير على الخادم (SSR)`, with the Latin name in `title_en`.

That is a contiguous run of what the page prints, and the card is right. The difference is
structural: the page prints Latin then Arabic, a closing card has one title field, and no card on
that page can be identical to the page's whole title. A Latin headline only passes on a page that
prints no Arabic at all, because the check returns early there. So the number rises to 100 in this
commit with the page named, and it is the only rise this file has taken: every other change to it
has been a fall after rows were fixed. (video, 20 Dec)
- `gen_closing_cards.credit_line()` wraps the licence URI in bidi isolates (U+2066/U+2069) when it composes a note, and no spec may carry an isolate: the isolates belong to render time (`qc.card_note` adds them). The 405 ShareAlike cards rewritten on 20 Dec took the sentence from that function and left the isolates out. Regenerating a spec with the generator as it stands would write them back in, so the function needs fixing before the next regeneration - found 20 Dec, not fixed.

## A head gate that measures width cannot see a head with no title (21 Dec)

The head is one flex row: the book head on the left, the page's own head on the right,
both 23px. The gate that guards it measures the row against the frame's width, so a
head whose Latin half carries only a counter passes: `Chapter 3` is inside the width
where `Chapter 3 · Counting` would not be, and nothing compares the Latin half against
the Arabic half that sits beside it. The frame that showed it was
`/book/discrete-math/ch_logic/index/`, whose head read `Chapter 1` on the Latin side
and `الفصل الأول · المنطق والبراهين` on the Arabic side: number on one side, title on
the other, all six gates green.

What catches it is reading the rendered frame at delivery scale, and reading every
spec in the book rather than a sample. All 44 discrete-math specs were read for it on
20-21 Dec and three kinds of the same fault turned up; the two chapter covers that
carried it, `ch_intro--index` and `ch_logic--index`, were re-cut so both halves name
the chapter, and their films were rebuilt from the corrected specs.

At the time of writing the book was split two and three: `ch_intro--index` and
`ch_logic--index` named their chapter on the Latin side, and three did not -
`ch_counting--index` (`Chapter 3`), `ch_graphtheory--index` (`Chapter 2`) and
`ch_sequences--index` (`Chapter 4`) - so the note is not hypothetical, and the three
are named here rather than described. Their films passed the gate for the reason above.
Those three specs were corrected and their films re-cut on 21 Dec, which ends the split.

A chapter cover names its chapter, decided 21 Dec: every section head carries its number
and its title on the Latin side, so a chapter cover carries them too rather than leaving
the Latin half as a bare counter.

## The poster moment is per film, and it is the frame where the card has finished drawing

`poster.at` is a derived value, not a setting, and it must be read from the film it
belongs to and written back to that film's own spec. The nine discrete-math re-cuts of
21 Dec landed at 1.801, 3.543, 2.985, 6.073, 3.307, 2.424, 2.23, 2.568 and 3.855
seconds: no two alike, because each card reaches its finished state at its own moment.
Carrying one value across a batch, or quoting a value from an earlier film in a commit
message, is the failure mode to watch for - the number is only meaningful next to the
spec it was read from.

What the pipeline does about it, read on the tip rather than remembered:
`check_poster_follows_spec` judges a poster against the frame the spec names and fails
when the poster is not that frame, but only where the frame can be judged; where it
cannot be compared - no ffmpeg, or the poster bytes unchanged - it reports the spec as
unjudged and does not fail. The separate rule about a poster within a second of its
reveal prints "warned, not failed" by design. So an explicit `poster.at` that lands
early is caught when the frame can be compared and not otherwise.

The same rule covers the head: a head string is per page. Both belong in the spec that
produced the film, and both were re-cut one film at a time for that reason.

## A green chain does not mean the probe ran (21 Dec)

The head-invariant probe speaks only when a card is rendered, and a cached tree renders none: a
full build of this branch finishes in 32 seconds and mentions the probe nowhere, because nothing
changed a card. So a green chain is not evidence that the probe looked at the tree and found it
clean - it is evidence that nothing asked it anything.

What proves the probe is the test: `test_a_rendered_card_carries_the_probe_and_the_head_rects`
renders a real card with a real head pair and asserts the probe version, both head rects and a row
width above zero, and `test_a_probe_that_throws_is_reported_not_defaulted` makes the load handler
throw the ReferenceError that caused the original defect and asserts the card is reported as
un-checked with the identifier in the message. The trigger for proving it on the chain is a spec
that changes a card.

## Two rows came out for the right reason and the wrong one was written down (21 Dec)

Commit c1625b1af4c took `/book/backend-first-principles/auth/oauth/` and
`/book/backend-first-principles/object-storage-part-2/cost-and-recap/` out of the map, and its
message says they are missing their takeaway card and the closing card after it. That reason is
wrong, and the rows are still right to be out.

What the objects say, downloaded and read on 21 Dec:

  auth--oauth.mp4                     1,454,041 bytes, 49.433s, sha256 6afbca24c422ce69...
  object-storage-part-2--cost-and-recap.mp4  1,469,469 bytes, 45.550s, sha256 c4a6e266332a0cc7...

Both sha256s and both byte counts are exactly what the rows recorded, so nothing in the archive is
truncated or stale. But 49 and 46 seconds cannot be a 162-second film with its last two cards cut:
the served films are different, much shorter cuts. What describes the longer film is the spec
(162s and 170s over seven scenes) and the caption track (cues running to ~158s), and that cut was
never built.

So the rows came out because a page must not play a film that is not the lesson - not because two
cards were missing from the film that plays. Anyone rebuilding these two is rebuilding a 158-second
film from a spec, not repairing a cut one.

This is also the case that shows the shape rules are one-sided: `check_spec_stub`'s half rule fails
a spec that is under half its film, and a spec three times its film's length passes every shape
test. Nothing in the tree catches a spec that describes a film nobody built.

## Eighty of the Mathematics for CS pages carry no heading the math check can see

`node scripts/check-mcs.mjs` exits 1 over the 219 pages of `content/mathematics-for-cs`: 139 ok,
80 failed, and all 80 fail for the same reason, `- no heading`. The check's job is the extraction
that seeded this book — KaTeX rendering, an Arabic declaration, Arabic prose — so a page with no
heading is not the failure it was written to catch. The first thing to settle is whether those 80
pages really carry no heading or whether the check reads headings from somewhere these pages do
not write them; the two answers lead to different work.

Counted at 89c0183e044, 21 Dec. A report, not a gate: 80 of 219 is a queue to work through, and
wiring it now blocks every build until the queue drains. The first five, for whoever picks it up:
ch01-what-is-a-proof--sec-axiomatic-method.md, ch01-what-is-a-proof--sec-predicates.md,
ch01-what-is-a-proof--sec-proof-by-contradiction.md, ch03-logical-formulas--sec-sat-problem.md,
ch04-math-data-types--sec-sequences.md.

## 110 glossary rows point at a page whose headword is a different word

`node scripts/check-glossary-pointers.mjs --all` exits 1 over 47 courses and 9,183 rows: no
firstPage 0, page missing 0, stub page 3, other number 110 (103 by skeleton), suspicious 16,
headword absent 22. The categories are kept apart on purpose — a row pointing at a page that does
not exist is a different defect from a page that exists and carries a different form of the word —
and 103 of the 110 are the skeleton form: a generated form standing where the page's own word
belongs, the same class the waw and closing-card work kept turning up.

Counted at 89c0183e044, 21 Dec. A report, not a gate: 110 findings across 9,183 rows is a queue.
The 3 stub pages cannot establish absence at all, so they are neither defect nor clearance until
the stub is filled.

## 138 tests do not run in CI for want of two dependencies

The runner has no ffmpeg and no Pillow. `check:video-tests` runs 681 tests there and 138 are
skipped, in the modules that decode audio, read a frame or render a card: test_build_guards (26),
test_line (26), test_render_probe (25), test_voice (12), test_film_stamp (11), test_head_invariant
(8), test_scene_spans (6), test_poster_gate_base (5), test_qc_frames (5), test_poster_retake (5),
test_note_wrap (4), test_poster_follows_spec_unchanged (3) and test_probe_reports (2). Chrome is
present on the runner; the render path fails for ffmpeg, not for a browser.

This was invisible until 21 Dec because the `content` script discarded the exit code of
content:blocking with a `;`, so CI was green on a chain that could not fail. The flip made it the
first red the chain ever reported, and it reported it three times, once per dependency.

Each module calls test_deps.guard() at the end of its file and prints its own line when a
dependency is absent:

  test-deps: test_voice: 12 test(s) do not run here - ffmpeg not on this runner

The fix, and it is the runner's, not the tests': install ffmpeg (apt) and Pillow (pip) in
.github/workflows/ci.yml. When the runner installs them
the guard stops firing, these tests run for real, and this entry goes - the counts printed by the
modules are the evidence that it is done, not this paragraph.

## Three diff-scoped gates see no diff in CI, and say so

CI checks out at depth 1, so `HEAD^` and `origin/main` do not exist there. Until the `content`
chain was flipped on 21 Dec this never mattered, because the chain's exit code was discarded;
the first honest run stopped at `check_posters: cannot read the diff against 'HEAD^'`.

Three gates degrade now, each printing what it could not see rather than passing quietly:

  check_posters --changed          no diff visible: git cannot resolve 'HEAD^' in this clone
                                   (fatal: bad revision 'HEAD^'), so 0 poster(s) were compared -
                                   this is not a pass.
  check_poster_settled --changed   the same, for the settled-frame judgement.
  check_poster_from_film --changed the diff could not be read for origin/main HEAD: fatal: bad
                                   revision 'origin/main' - nothing judged, and this is not a pass.

Two neighbours in the same class are already honest and need nothing: `ensure-strict-base.mjs`
fetches its base from origin ("fetched the strict byline base ... from origin"), and
`check_poster_follows_spec.py` falls back to `deploy/last-deployed.json`'s source_tip, loudly.

So CI currently judges three fewer things than a developer's clone, for one reason.

The stopgap's closure: `fetch-depth: 0` in `.github/workflows/ci.yml`, which nobody on this side
can push. The real fix is better than the stopgap and should not be skipped because the stopgap
works: these gates resolve a base from git history when what they want is "what changed since the
last deploy", and that is available without history from the deployed tip that
`check_served_build.py` reads. A gate that asks the deploy record instead of `HEAD^` works in a
shallow clone and in a full one, and then there is nothing to skip.

`check_poster_follows_spec` shows the cost of the stale record in the same breath: in a shallow
clone it falls back to `deploy/last-deployed.json`, whose source_tip is 285 commits behind main,
and then compares every spec since that tip - a much larger set than the diff it was written for.
