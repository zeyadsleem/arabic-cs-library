# The bare-waw re-voice queue, counted rather than assumed

The claim was 278 of 1,351 specs opening their narration on a clitic waw, all of them filmed.
Both halves are now measured, and the number is close: 276 served films carry at least one
narration scene that opens on the conjunctive waw, and 2 unvoiced specs do.

## What the count actually is

`video/waw-openings.tsv` is the authority: every distinct word a narration opens on that starts
with the letter waw, with a verdict read one word at a time. 380 words, 788 scenes.

- 368 words are the conjunctive waw - "وفي", "وما", "وبهذا", "ومن", "وبعد" - and account for
  762 scenes.
- 12 words are not: "وحدة" (unit), "وضع" (situation), "وسيطة" (middleware), "وراء" (behind),
  "وكلاء" (agents), "وضعان", "وقعت", "وصل", "وصلنا", "وقت", "وفق", "وجه". A regex cannot tell
  these from a conjunction, which is why the earlier count of 281 was wrong and why the library
  check that produced 278 has the same weakness.

Against the served video rows:

- **served: 276 films**, 760 clips that would need re-voicing - 25.3 minutes of voicing at two
  seconds a clip at four workers.
- **built but not live: 0.** No row in the map carries an empty src.
- **specced, not voiced: 2** - kinney/react-typescript--flushsync-and-imperative-dom ("وكلاهما")
  and kinney/self-testing-ai-agents--lint-and-types-as-guardrails ("وليس"). These cost nothing
  to fix before their first publish.

## The decision

No standalone waw re-cut. Voicing was never the cost; 276 rebuilds were. 63 of the 276 are
already in the ShareAlike re-cut queue and 21 in the label queue, so the union of all re-cut work
today is 445 films: 207 waw-only, 134 ShareAlike-only, 26 label-only. Folding the waw pass into
the re-cuts it overlaps saves 84 rebuilds, and a waw-only film waits for another reason to be
rebuilt rather than being rebuilt for the waw alone.

The 2 unvoiced are fixed in the spec now, which changes nothing a reader can see.

## Why it matters more at the point of writing than at the point of re-cutting

The caption pipeline splits a paragraph at sentence boundaries and times one cue per sentence
(`captions.build_cues`), so a waw opening lands on a cue start - where the caption changes and
the reader's eye resets. That makes the opening word more visible, not less, which puts the value
in fixing it when the spec is written. That is what several authors were already doing today
without being asked; this queue is the residue, not the backlog.
## The check this replaces, and the damage it is doing now

`qc.opens_on_clitic_waw` carries its own exclusion list in the check source: وفق، وقت، وسط،
وضع، وجه، وجود. Six words, hand-kept, and nothing verifies them against anything. The table above
finds twelve words that open a sentence and are not conjunctions; the check knows six of them and
misses وحدة، وراء، وكلاء، وضعان، وسيطة، وقعت، وصل، وصلنا. Those eight it hands on as glued waw.

That makes the check a live defect rather than a stale one. The likely consequence is the twenty
stale section files under `src/lib/generated/sections/`: a section-writer run that stripped the
opening letter from words the check called glued. So a section-writer re-run is the wrong repair
while the check still holds its own list - it would make the same twenty edits again. The repair
order is: the check reads `video/waw-openings.tsv`, then the sections are re-derived.

Not done here, because it is a code change and main is held. `video/waw-openings.tsv` is now the
single authority for the question; any check that answers it should read the file rather than
carry a list.
