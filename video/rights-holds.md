# Rights holds

What the pipeline must not publish, and what the registry records that no hold
covers. A hold is a stop on publishing, not a takedown of what is already served.
Per-book licence facts come from `video/licences.tsv`; what is actually served
comes from `src/lib/video-map.json`. Counts below are as of 19 Dec 2026.

**Held rather than published: 0 of the 552 map rows.** The map total in that
sentence is written from `src/lib/video-map.json` by
`scripts/video/rights_holds_counts.py`, never typed here; `--check` on that
script fails when the file and the map disagree. The user lifted the 18 Dec
use-the-index-luke freeze on 19 Dec, and his instruction was broader than the
one book: open it, do not freeze anything, and keep that as the rule. The
NoDerivatives books and the no-licence books publish on his permission of 16
Dec; the NC section below is a constraint on how content is used, not a hold
on publishing, so it is counted separately.

## Holds

### use-the-index-luke: no longer frozen

Frozen by his 18 Dec instruction and lifted by his 19 Dec answer, which was wider
than the book: do not freeze anything, and keep that as the rule. Its 28 served
films stay served, its 11 unbuilt specs return to the queue in their place in the
career path, and four served films still have no subtitle track - that is now a
backlog item rather than a decision.

He wrote it on 19 Dec at 15:43, in his own words:

> افتح متقفلش حاجة و خليك فاكر

That message is Telegram conversation 841022001, message 183206982, received
19 Dec 2026 at 15:43. The Telegram bridge is not in this agent's observation
scope, so the message is cited as main relayed it rather than from a stored row.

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
that class. The scope acted on is main's reading of the reply, taken on 19 Dec:
the exception item and these rows publish normally, and the freeze below stays.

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
