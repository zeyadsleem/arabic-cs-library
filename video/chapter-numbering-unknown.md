# A closing card carries no chapter number anywhere

Written 21 Dec 2026. It replaces the record of an earlier rule, which asked which closing
cards carried a chapter claim in their *byline* - the second line of a closing card, under
the headline - and which books could confirm the number. That line no longer exists on any
card, so the rule it described has nothing left to check. What follows is the rule that
replaced it.

## The rule

A closing card names the destination and nothing else. It has one large Arabic line, and
that line is the destination page's own name. It carries no chapter number, no lecture
number, no section number, no volume marker, anywhere on the card: the running head does
not open with one, the byline that used to sit under the headline is removed, and the
headline itself does not open with one.

Where a destination page's own title opens with a claim - "الفصل 26: التزامن: مقدمة" - the
card takes what follows it, "التزامن: مقدمة". A shortened form of the page's title is what
the gate accepts. Where the claim is the whole title, it stays: mooc part-13-4 is called
"الجزء 14" and nothing else, and a card with no name is worse than one named by its number.

## What was removed, and why

The byline repeated what the card already said. It was the destination's name printed
again four lines under the headline that named it; or the book's name, which the running
head reads; or a position - "المجلد الأول · الفصل الثاني", "الفيديو الثالث عشر" - that the
destination page prints for itself. Once the chapter number came off the byline, what was left named the destination a second
time. The exceptions were cards whose headline named something *else*: there the byline was
carrying the destination on its own, which is a headline to fix rather than a byline to
keep. Nineteen such headlines were set to their page's own title and their bylines removed.

The populations, measured on the tree at the time:

- 2,647 closing cards.
- 2,602 carried a byline. 2,531 of those had a written title and lost the line outright.
- 26 carry no written title; their byline is lifted into the headline slot by the template,
  so the line stays and only its redundant label went - "الفصل التالي · ", "القسم التالي · ",
  "الفيديو الأول · ".
- 8 keep a byline because it states a volume or a part and shares no word with the title.
- 2,318 headlines carry their page's title; 220 are shortened forms of it; 26 name the page
  in their own words and are the gate's baseline.

## What checks it

- `check_closing_headline.py` compares each card's headline against the title its page
  prints, and fails on a claim at the front of a headline unless the claim is the whole
  headline. It reads the line the card draws, not the field: a card whose byline is
  promoted into the headline slot is judged on that byline.
- `check_closing_destination.py` keeps the card pointing somewhere the reader has not just
  come from.
- `check_wave_recut.py` checks a wave's own report against the films themselves. A "wave"
  is one batch run that re-cuts a set of films and writes a tab-separated ledger; the
  report can claim anything, so this reads each film's container timestamp or the runner's
  recorded mux time and fails any film older than the wave's start.
- `check_spec_stem.py` holds a book's spec file names to one form, against a baseline that
  may only fall. Its limit is recorded in the check: a book that uses three name forms on
  purpose - mit-6100l's index, notes and exercises pages - has one counted as the
  deviation, so most of its 51 findings are the rule's own fault.

## How these rules changed, on 21 Dec 2026

Every number that was wrong that day was wrong about which object it described: a scan of
the tree standing in for the tree itself; a single letter standing in for a word when two
strings were compared; a card's *specification* standing in for the card that gets drawn;
and a developer's local copy of the repository, which had commits main never received,
standing in for main. The rules were mostly right the first time.
What changed them was rendering the thing and looking at it - the card that printed the
destination's name twice, the promoted Latin headline that fell to the left margin, the
cue that broke where the voice never stopped.
