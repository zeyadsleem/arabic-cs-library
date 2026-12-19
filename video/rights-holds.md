# Rights holds

What the pipeline must not publish, and what the registry records that no hold
covers. Per-book licence facts come from `video/licences.tsv`; what is actually
served comes from `src/lib/video-map.json`. Counts below are as of 19 Dec 2026.

**Held rather than published: 97 of the 531 map rows.** 8 NoDerivatives, 28
use-the-index-luke frozen, 61 backend-first-principles held for stating no
licence. The NC section below is a constraint on how content is used, not a hold
on publishing, so it is counted separately.

## Holds

### NoDerivatives books: nothing new until the user decides

An Arabic translation of a NoDerivatives work is a derivative the licence
forbids, so no film, card, clip or row is produced for these books.

Seven books, all CC BY-NC-ND 4.0: crafting-interpreters, dive-into-systems,
game-programming-patterns, hpbn, introtcs, network-security, ocaml-cs3110.

Eight films from them are in the map and are served on the site. All eight were
added on 2026-12-12, before the hold of 16 Dec. They are a pre-existing state the
user has not ruled on, not permission for more: nothing new is built for these
books, and nobody should read their presence as a licence.

### use-the-index-luke: frozen

The user's instruction of 18 Dec: no cards, no clips, no rows, no captions,
nothing pulled, until he answers. 28 films are in the map. Four of them have no
subtitle track and stay that way; the freeze is the reason, not a backlog.

### backend-first-principles: held, the source states no licence

The registry records `none stated` for this book, with the credit
"المصدر لا يذكر ترخيصًا", and no permission from its author is on record. A source
that states no licence is all rights reserved, so a published Arabic translation
of it is a derivative nobody has granted, which puts it in the same class as the
NoDerivatives books rather than in the attribution-only class the rest of the
no-licence books sit in.

61 films are in the map and are served. They are a pre-existing state the user has
not ruled on, not permission for more: nothing new is built, described, published
to YouTube or sent to the archive for this book until he decides. The description
builder refuses it by design, because its required_credit has no author-only part,
and the test that asserts that refusal stays.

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

## Restrictions the registry records that no hold names

These are not new holds. They are recorded per book and need the user's ruling
before anything is built on them.

- **No licence stated at all: 15 books, 147 films**, once
  backend-first-principles is taken out of this list and held above. The
  registry's basis is attribution only, with the credit
  "المصدر لا يذكر ترخيصًا" printed on every card. Four of these state a reservation in the source's own words and are the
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
