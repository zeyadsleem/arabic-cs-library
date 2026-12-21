# The cards that pass the chapter-number rule by not knowing anything

Written 20 Dec 2026, when the closing-name rule started reading `video/chapter-numbering.tsv`
instead of deriving a chapter number from the site's own ordering.

Of the 2538 closing cards, 190 carry a chapter claim. Their destination books, by the table:

- 184 point at a book the table calls **numbered**. The card is checked against the number the
  page prints, and a mismatch fails.
- 6 point at a book the table calls **not-numbered**. The book prints no chapter numbers, so a
  card that prints one invents it, and that fails.
- 129 point at a book the table calls **unknown**, or has no row for. Nothing objects: the card
  is reported as unconfirmable and passes.

That third number is the hole. A rule that passes 129 cards because it knows nothing about their
books looks like coverage on a dashboard and is not. The concentration:

- **dive-into-systems**: its whole run of chapter cards ("الفصل الثاني عشر · تحسين الشيفرة",
  "الفصل الثالث عشر · نظام التشغيل", and the rest of the series) points at a book with no
  confirmed numbering row.
- **aosabook**: the volume-and-chapter cards ("المجلد الأول · الفصل الثاني"), which need both a
  volume row and a chapter row to be checkable.

Filling those rows is a builder's read of each book's own contents, which is what the table's
header asks for ("confirmed by that book's own builder from that book's own contents"). It is not
a sweep and not something to guess at from a page title.

## The number comes off the byline, and the populations that decision does and does not cover

**State as of 21 Dec 2026: the rule is approved and NOT YET APPLIED.** Nothing in the tree has
been changed by it. The first application is crafting-interpreters' 35 specs; that patch is
prepared and verified against the widened gate but not landed. Read the rest of this section as
the decision and its prices, not as a description of the tree.

Ruled by the user on 21 Dec 2026, after the same question had been answered three different ways
from three different populations in one day. The rule: **no closing byline carries a chapter
ordinal.** The section title stays; the ordinal goes; a byline that was only a label and a number
loses the whole line, because the Next block above it already names the destination in both
languages and the byline's only remaining job was the number.

**Byline population, measured from the tree rather than from a sample or a scan:**

- **342 closing cards** in `video/specs/**` whose byline carries an ordinal word, across 18 books -
  hello-algo 110, ostep 47, mooc 43, crafting-interpreters 27, dive-into-systems 17, hpbn 17,
  mathematics-for-cs 14, xv6 13, database-foundations 11, network-security 9, and the rest.
- **197 served films** carry such a card today. That is the re-cut cost if the change went out
  now; the 342 is what the library will carry as the remaining films are cut. Anyone quoting one
  number without the other is wrong about the cost - crafting-interpreters is the illustration,
  27 specs against 1 served film.
- **16 cards** have a byline that is nothing but a label and a number (xv6 8, and the rest across
  mathematics-for-cs, hpbn, open-data-structures and others). Those lose the line entirely.

**The head is out of scope, and here is the price that keeps it out.** 1,414 of the 2,642 closing
cards carry a number in `head_right` - the running head, one line above the byline, in English and
Arabic ("Chapter one (الفصل الأول)") - and 24 carry one in `head_left`. By book: kinney 403,
mathematics-for-cs 214, backend-first-principles 136, mooc 78, mit-6100l 74, ostep 56, and the
rest. **The head is on every card of a film, not only the last one, so removing the number there
is a 1,414-film change rather than a 197-film one.** That is a decision with a price the user has
not seen; it is recorded here so the next person finds the number before proposing the change.

**Two traps this decision walked into, both worth keeping.**

- **A map label is not a card string.** The plan was briefly built on `الفيديو الأول · Insertion
  Sort`, which appears on no card at all - it is `video-map.json`'s label for the film. The card's
  own byline was already `القسم التالي · الترتيب بالإدراج`, changed by the `au-recut-2` patch the
  same morning. Rendering the card, rather than reading the table, is what caught it.
- **A token that starts with waw is not always the conjunction.** The same shape appeared in the
  narration queue: `وحدة` ("unit") counted as a clitic waw opening, along with `وضع`, `وُلد`,
  `وُصف` and eight others. The queue is built on a conjunction class (851 of 878 و-initial
  scenes), not on the letter.

**The two traps are one shape, and it is the shape of the day: a number read off a table about
the thing is not a number read off the thing.** 295 against 342 came from a scan standing in for
the tree; 842 against 851 came from a letter standing in for a word; and the plan that rested on
`الفيديو الأول · Insertion Sort` rested on a label standing in for a card. Each was caught by
going to the thing itself, and none by re-reading the table more carefully.

## Dropped: the check that a closing line names its destination

Proposed twice, dropped twice. It reports 138 findings in 642 judged cards and in almost every
one the closing line paraphrases the destination rather than contradicting it. A check that
cannot tell a paraphrase from a contradiction is a report wearing a gate's name, and tuning it
further spends a day to produce a list nobody can act on. Recorded so it is not proposed a third
time: if it comes back it needs a mechanism that distinguishes the two, and there is none here
that is not a reader.
