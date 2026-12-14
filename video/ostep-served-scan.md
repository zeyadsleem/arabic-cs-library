# Served ostep closing cards: the licence line read off the delivered files

**Finding: 8 of 61 served ostep closing cards print a licence marker. All eight print
`(CC BY)`, unversioned. OSTEP grants no Creative Commons licence, so those eight assert
a right the authors deny.**

Measured 2026-12-14 against main e279bb9d. Evidence rows: `ostep-served-scan.tsv`, one
row per served page.

## Population

Enumerated from `src/lib/video-map.json`, not from `video/specs/`. That distinction is
the whole of this file's history. An earlier scan walked the spec tree, kept the specs
whose last scene is a closing card, and reported 37 of them with no marker. It was
answering a question about delivered files with a count over specs. Nineteen served
ostep pages have no spec at all, and every false marker sits in that nineteen.

62 pages are served. 61 end on a closing card. `cpu-api` ends on a content card
(`Three system calls`) and has no closing card to read.

## Method

For each served page: download the file the map names, check its byte size against the
map's `bytes`, take the last frame at `-0.6s`, and read the grey credit line at
0.680 to 0.748 of frame height, upscaled 3x and binarised, with the right-hand end of
the line read again at 5x because the marker is the last thing a long-line OCR drops.

The crop is the second lesson: the line sits at about 0.71 of height, so a crop
starting at 0.72 grazes its top edge. That still returns a frame, and no marker, which
is why a reader that never checks a known positive can report zero and believe it.
`scripts/video/read_closing_card.py` carries the band as a constant for this reason.

Twelve frames did not read at that band on the last frame, because their closing card
had not finished fading in; each was re-read at `-2s`, `-4s` and `-7s` with the text
band found automatically, and eleven of the twelve read cleanly there. The eighth
positive and four negatives were read by eye on the frame itself, and the two pages
whose last frame is not a closing card were read by eye as well.

A no-marker row was only counted once its line had been re-read with the text band
found automatically. The fixed band alone is not sufficient: 51 of the 53 no-marker rows
read as garbage at the fixed band, and a garbled read and a genuine absence look identical
in a table. All 51 were re-read, and all 51 returned the credit line with no marker.

## The eight

| page | archive file | item |
| --- | --- | --- |
| cpu-mechanisms | ostep--cpu-mechanisms--index.mp4 | arabic-cs-library-videos |
| cpu-sched | ostep--cpu-sched--index.mp4 | arabic-cs-library-videos |
| cpu-sched-lottery | ostep--cpu-sched-lottery--index.mp4 | arabic-cs-library-videos |
| cpu-sched-mlfq | ostep--cpu-sched-mlfq--index.mp4 | arabic-cs-library-videos |
| cpu-sched-multi | ostep--cpu-sched-multi--index.mp4 | arabic-cs-library-videos |
| vm-api | ostep--vm-api--index.mp4 | arabic-cs-library-videos |
| vm-intro | ostep--vm-intro--index.mp4 | arabic-cs-library-videos |
| vm-mechanism | ostep--vm-mechanism--index.mp4 | arabic-cs-library-videos |

All eight are item `arabic-cs-library-videos`, all added 2026-12-13. All eight are among
the nineteen served ostep pages with no spec, so each needs a spec before it can be
rebuilt. The other eleven spec-less pages print the credit with no marker and are
correct as they stand.

The 43 ostep specs that do exist carry the credit with no marker on every one of their
42 closing cards, and `cpu-intro` carries the Arabic rights note the requester ruled to
keep. Those are not defects.

## Regenerated from the files, 2026-12-14

The table was re-read with a reader that names the band that produced each line. The
counts did not move: 8 of the 61 closing cards print a marker, the same eight, and
`cpu-api` still has no closing card. What changed is that every row now carries its
band, so the number can be re-derived from the files by anyone instead of resting on
this survey's ad hoc passes.

Getting there took three corrections to the reader, and the first two are why the
earlier passes read 51 rows by hand:

- One band was not enough. The credit line sits at about 0.71 of height on the older
  "In summary" card and at about 0.81 on the newer forward "Next" card.
- Neither fixed band covers the newer cards either. On 50 of the 62 served pages the
  line sits a few thousandths below the fixed band's bottom edge, so the band clips it
  and the OCR keeps "Operating Systems: Three" while turning the authors and the marker
  into noise. The reader now also finds the text band from the frame, which read those
  50 rows whole.
- A word count was not enough to call a read a line: "Operating Systems: Three . _
  ceetentsea . scp" passed it. A read now has to hold up at two scales, and a frame no
  band can read prints UNREAD in the marker column rather than none.

The earlier count above (37 over the spec tree) stays in this note as history, and it is
still wrong for the reason it gives.
