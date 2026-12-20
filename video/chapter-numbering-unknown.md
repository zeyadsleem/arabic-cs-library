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
