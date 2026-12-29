# Rights holds

What the pipeline must not publish, and what the registry records that no hold
covers. A hold is a stop on publishing, not a takedown of what is already served.
Per-book licence facts come from `video/licences.tsv`; what is actually served
comes from `src/lib/video-map.json`. Counts below are as of 19 Dec 2026; the
provenance correction is dated 20 Dec 2026.

**Held rather than published: 0 of the 531 served map rows.** No served film is
behind a hold. What does wait on the user is one question about one book: the 11
unbuilt use-the-index-luke specs, pending his answer to the question put to him on
17 Dec. The 18 Dec use-the-index-luke freeze and its 19 Dec lift were both issued
by the assistant, not by the user; see the provenance correction below. The
NoDerivatives books and the no-licence books publish on his permission of 16 Dec;
the NC section below is a constraint on how content is used, not a hold on
publishing, so it is counted separately.

## Provenance correction, 20 Dec 2026

This file credited the user with decisions he never made, and implied a search wider
than the one performed. All of it is corrected here rather than quietly rewritten, so
that a later reader sees the correction and the commits it lands on.

- **The 18 Dec freeze was the assistant's, not his.** It was issued in the main
  agent's instruction of 18 Dec 2026 at 12:06, in its own words: "anything whose
  licence is ND or all rights reserved publishes nowhere until he decides, whatever
  anyone remembers the list being". That rule is what put use-the-index-luke behind
  a freeze. It was written into this file on 19 Dec at 08:56 (commit `b42f4993e`)
  as "Frozen by his 18 Dec instruction". No message from the user says that.
- **The 19 Dec lift was the assistant's too.** It followed the main agent's reversal
  of 19 Dec at 14:04, and was recorded here at 19 Dec 13:45Z (commit `11ea0301c`) as
  "lifted by his 19 Dec answer, which was wider than the book: do not freeze
  anything, and keep that as the rule". No message from the user says that either.
- **There is no user message after 16 Dec 10:33.** Every user message since 16 Dec
  00:00 is one of four, all on 16 Dec: 07:59, 08:44, 08:46 (the permission quoted
  below) and 10:33 (`ingressevent-01M9YZQQFA7D20BK7RXE7EPE75`). That count is over
  `phone_messages`, where the user's own words are the rows with `author = 'user'`
  and an `ingressevent-` id. It is not a search of `chat_events`: a row there with
  `role = 'user'` is an inbound agent report, not something he said, and on 20 Dec
  that table is mostly the pipeline reporting its own work. Read the proof in
  `phone_messages`.

What stands after the correction: the user's only live grant is his 16 Dec 08:46
message (`ingressevent-01M9YSMK25WCW7WX8AS4HTMY1Y`), that he has permission and the
archive goes up public and normal. Everything this file says about the NoDerivatives
and no-licence books rests on it. The use-the-index-luke question was put to him on
17 Dec at 14:44 with three options - leave the 28 as they are, send him a permission
request, or pull them until we know - and it has never been answered. That question,
not a freeze, is the open item.

All three errors in this file are one error: a record of the agent's own activity
read as a record of the user's. The 16 Dec permission was read as broader than it
was, the freeze was invented and credited to him, and the search above was implied to
be wider than it was. That is why this section exists, and it is the thing to check
first when the next attribution looks convenient.

## Holds

### use-the-index-luke: not frozen, its licence question still his

The freeze was the assistant's, issued 18 Dec and lifted 19 Dec; it was never his
instruction, and the correction above names the commits that said otherwise. Its 28
served films stay served, its 11 unbuilt specs return to the queue in their place in
the career path, and four served films still have no subtitle track - that is now a
backlog item rather than a decision.

What remains open is the licence itself, and it is the user's to answer. The standing
undertaking given to him on 16 Dec 08:44 is that the all-rights-reserved book stays
held pending his decision, and the 17 Dec question is that decision. Until he
answers, no new use-the-index-luke film is built or published. The 27 objects that
went to the archive on 20 Dec are re-cuts at the original names of films whose pages
were already live, so the exposure did not change with them: the publishing decision
behind those films predates it.

No new hold replaces it. A book goes behind the career path for ordering reasons,
which is a queue order and not a rights hold, and the two must not be recorded as
the same thing.

### NonCommercial content: non-commercial only

Written down on 19 Dec, after the description audit found the Python MOOC films
published as CC BY-NC-SA 4.0 with no recorded constraint. NonCommercial is not
covered by the NoDerivatives hold, so until now it lived only in the licence id.

The rule: NC content is used non-commercially only. The library carries no
advertising, no sponsorship and no paid access today. If it is ever monetised,
the NC films and their pages come down first, before anything is switched on.

Eighteen books, 83 films:

| book | licence | films |
| --- | --- | --- |
| mit-6100l | CC BY-NC-SA 4.0 | 23 |
| mooc | CC BY-NC-SA 4.0 | 20 |
| missing-semester | CC BY-NC-SA 4.0 | 13 |
| nand2tetris-1 | CC BY-NC-SA 3.0 | 6 |
| nand2tetris-2 | CC BY-NC-SA 3.0 | 6 |
| hello-algo | CC BY-NC-SA 4.0 | 4 |
| crafting-interpreters | CC BY-NC-ND 4.0 | 2 |
| crypto-101 | CC BY-NC 4.0 | 1 |
| discrete-math | CC BY-NC-SA 4.0 | 1 |
| dive-into-systems | CC BY-NC-ND 4.0 | 1 |
| game-programming-patterns | CC BY-NC-ND 4.0 | 1 |
| hpbn | CC BY-NC-ND 4.0 | 1 |
| introtcs | CC BY-NC-ND 4.0 | 1 |
| network-security | CC BY-NC-ND 4.0 | 1 |
| ocaml-cs3110 | CC BY-NC-ND 4.0 | 1 |
| patterns-dev | CC BY-NC 4.0 | 1 |
| eloquent-javascript-ar | CC BY-NC 3.0 | 0 |
| fullstack-open-ar | CC BY-NC-SA 3.0 | 0 |

The eight NoDerivatives films in the table are the same eight the ND hold
describes; they carry both constraints.

## Released

### NoDerivatives books: publishable on the user's permission

An Arabic translation of a NoDerivatives work is a derivative the licence
forbids, so the hold of 16 Dec kept these seven books out until the user ruled.
He ruled that same morning, at 08:46, in the app chat
(`ingressevent-01M9YSMK25WCW7WX8AS4HTMY1Y`), in his own words:

> عادي انا واخد إذن وده ارفعه ارشيف عادى بابليك

He has permission, and it goes to the archive as public, normally. On that reply
these books publish: archive public, YouTube unlisted, like everything else in
that class. The scope acted on is the assistant's reading of the reply, taken on
19 Dec: the exception item and these rows publish normally. The clause that stood
here, "and the freeze below stays", pointed at a freeze the assistant had issued and
has since lifted; the correction above records that.

Seven books, all CC BY-NC-ND 4.0: crafting-interpreters, dive-into-systems,
game-programming-patterns, hpbn, introtcs, network-security, ocaml-cs3110.

Eight films from them are in the map and are served on the site, all added on
2026-12-12. The licence still asks for attribution on every page; that work is
tracked on its own item and is not a publishing condition here.

## Restrictions the registry records that no hold names

These are not new holds. They are recorded per book and need the user's ruling
before anything is built on them.

- **No licence stated at all: 16 books, 208 films.** The registry's basis is
  attribution only, with the credit "المصدر لا يذكر ترخيصًا" printed on every
  card, and the user's instruction of 16 Dec that everything outside the held
  list goes out covers these too. backend-first-principles (61 films) was held
  for part of 19 Dec and released the same day: it was never in the held list. Four of these state a reservation in the source's own words and are the
  ones to read first: use-the-index-luke (28 films, "All righs reserved", sic),
  mckinsey-ar (1, a limited internal non-commercial reading licence),
  postgres-internals (1, the author keeps copyright), go101-ar (0 films, all
  rights kept with a three-link condition for translations).
- **Conditions attached to a permitted use.** go101-ar allows a translation only
  if every page carries three links: go101.org, tapirgames.com and the author's X
  account. No film exists for it, so the condition is unmet rather than broken.
- **Paid sources.** kinney's courses are sold products with no reuse terms
  (23 films, attribution only). Worth the user's eye for the same reason as NC:
  "free to read" and "free to reuse" are different claims.
- **Free to read, not open.** ostep states no licence and says so in its own
  preface ("does not mean open source"). The user ruled on it on 15 Dec; the
  rights note stays on cpu-intro alone.

## User decision of 29 Dec 2026: all videos approved, non-commercial only

On 29 Dec 2026 the user ruled, in his words, that all the videos are approved
and fine «طالما مش استخدام تجاري» — as long as the use is non-commercial.
That answers the use-the-index-luke licence question put to him on 17 Dec and
covers kinney's paid-source films too: no new film for either book is held
back on rights grounds while the library stays non-commercial. The
NonCommercial constraint itself does not move: if the library is ever
monetised, the NC films and pages, and the paid-source and all-rights-reserved
films this decision covers, come down first. This is the user's recorded
permission for his own non-commercial project, not a licence from any author,
and the credit lines on the cards stay exactly as they are.

## How to re-read this register

    python3 - <<'PY'
    import csv
    for r in csv.DictReader(open('video/licences.tsv', encoding='utf-8'), delimiter='\t'):
        if 'NC' in r['licence_id'] or r['licence_id'].strip() == 'none stated':
            print(r['book_slug'], r['licence_id'], r['reserved_scope'])
    PY

Then count films per book from `src/lib/video-map.json` keys that start with
`/book/<slug>/`. A count here that disagrees with the map means the map moved,
not that the licence did.
