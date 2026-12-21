# Writing a spec

A spec is the text one film is built from. It is authored from a page of the
library, by hand, before anything is voiced or rendered. This file is what a
second author needs; it is written so that two authors can work at the same time
without touching the same file.

## One spec, one page, one file

    video/specs/<book>/<slug>.json

`<slug>` is yours to choose but must be unique inside the book, and
`provenance.page` must name the content page the film is about:

    "provenance": {"page": "content/<book>/<file>.md", "narration_source": "..."}

Two authors on two different books never write the same path, because the book is
a directory. That is the whole concurrency story: no shared file, no lock, no
claim list, as long as each author owns whole books rather than sections of one.

An author does **not** write `src/lib/video-map.json` (the row is written by the
pipeline owner after the film is uploaded and verified), does not touch
`static/media/`, and does not number batches. Those are the only shared things.

## Shape

Five scenes: four that teach, one closing card.

    scene 1..4   template "section", reveal_at "auto"
    scene 5      template "closing"

A teaching scene carries `kicker` (where you are: "القسم 14.2 · الفصل 14"),
`title` (Arabic), `title_en`, three `items` (short Arabic phrases, no full
sentences), and `narration`. The closing card carries `eyebrow` "التالي",
`title`/`title_en` of the **destination page**, `byline` (that page's own section
label, e.g. "القسم ١٤٫٣"), `url` (its live route), and `note` (the licence line).

Every scene also declares `duration`, and a closing card's duration is derived
from its own narration, never set to a constant. The pace the published cards
run at is about 1.1 words a second, so a card with ten words runs about nine
seconds and a card with five runs about four and a half. A constant in the
template is not a harmless placeholder: the builder's write-back compares the
declared duration against the clip it has just voiced and refuses the film when
they disagree, which is what it should do, and on 19 Dec a 14.00 s placeholder
rode into every hello-algo card and stopped seven films at once.

## Narration

Written from the page's own Arabic content, not summarised from the English.
Thirty to seventy words a scene, spoken register, no formulae read aloud: the
card shows the formula, the voice says what it means. Open a scene on the idea,
not on "in this section we will".

### A scene is heard alone, so it may not open on a clitic

A clip is watched by itself. A narration that opens on a waw - "وحين لا توجد
صيغة مغلقة..." - starts on a conjunction with nothing to join, and a listener
meeting the scene cold hears a sentence that began before they arrived. Drop
the waw: "حين لا توجد...". If the drop leaves something that is not a sentence
start, rewrite the clause rather than keeping the conjunction.

The same applies to card items: never set a bare waw against a Latin token
("و O الكبيرة"), because in an RTL line the waw is drawn after the Latin run and
reads as part of it. Start the line on the Latin token or on the Arabic noun.

This is not one book's problem. It is what happens when an author writes each
scene as a continuation of the one before, which reads correctly on a page and
fails the moment a clip is watched alone; hello-algo, mooc and mit-6100l made
the same mistake independently. Write every narration as if it is the first
thing the viewer hears, because it is.

And a mechanical strip is the other way to fail: the waw belongs to the word in
وفق، وقت، وسط، وضع، وجه، وجود, so dropping the first letter there leaves a
non-word. On 19 Dec a sweep turned "وفق قواعد الشطرنج" into "فق قواعد الشطرنج".
Ask whether what remains is a word before you drop anything.

Both rules are refused by the build and by check_spec.py, which call the same
function, and after the voice pass a fix is a re-recorded clip rather than an
edit.

## The closing card points at the next page that teaches

Not the next page in reading order: the next page a reader should open after
this one. Its route must exist. Its byline is that page's own label, so take it
from the page, never from memory.

## The licence line

Per book, composed from that book's own row in `video/licences.tsv`
(`required_credit`), never from a template and never from another book. A book
that states no licence prints the no-licence statement.

## Before you send it

    python3 scripts/video/check_spec.py video/specs/<book>/<slug>.json --no-heads

Exit 1 means the spec is not ready. It catches a Latin token glued to Arabic, a
closing card pointing at a page the site does not build, a byline that is not the
destination's own label, a bilingual head that would swap, a number range, and a
missing duration. Add `--licences` to check the credit line against the register.

The checker cannot tell you whether the narration is any good. Three things it
cannot see, and a reviewer will: a scene that repeats the card's items word for
word, a scene whose narration describes a different page, and a closing card
that points somewhere true but not useful.

## The per-scene pixel knobs

Five fields set the size of what a scene paints, and they are per scene, not per
book: `title_px` (the card's own line), `item_px` and `item_pad` (the three
items and the space between them), `note_px` (the credit line) and `code_px` (a
code listing). Nothing validates a value except the render gate measuring the
painted card, which is the right coverage: it refused a `code_px` of 25, 21 and
19 and passed at 18, because the question is whether the longest line fits, not
whether the number is in a range.

`code_px` exists as a knob at all because a listing's longest line is the page's,
not ours - the comment on `code_html` in `scenes.py` says so - and it is set on
one spec by convention rather than by a rule.

A scene can also carry fields that `check_spec.py` never names, so no gate knows
their meaning: `kicker` and `kicker_en`, `eyebrow` and `eyebrow_en`, `title_en`,
`title_dir`, `items`, `note`, `keep_headline`, `lede`, `rail`, `stats`,
`code_caption` and `latin_title_only`. The render gate covers what they paint,
not what they mean - `latin_title_only`, for instance, changes which string
becomes the h1. The authoritative list of what a scene may carry is
`grep -oE "scene(\.get\(|\[)[\"'][a-z_]+[\"']" scripts/video/scenes.py`; do
not census the specs tree by hand, it is too large for a grep to answer
honestly.

## The running head

The head says where you are in the book and what you are watching. `head_right`
is the section's own line, not a bare counter:

    "Lesson 22 · Loading Data in Parallel: Single Blog Post Page (الدرس الثاني والعشرون: التحميل المتوازي: صفحة التدوينة المفردة)"

A chapter cover keeps the book's own counter convention instead. When a page's
own Arabic title nests a Latin gloss that the English side already says - the
Arabic of "Installation (التثبيت (Installation))" - print the Arabic without its
inner parenthetical: "الدرس الثاني: التثبيت". A Latin term that is part of the
name rather than a gloss stays, as in "التحقّق من معاملات البحث بـZod".

mathematics-for-cs is a recorded exception: all of its films carry the
chapter-only head, "Chapter 10 · Directed Graphs (الفصل العاشر: الرسوم البيانية
الموجّهة)", because the 133 films cut before the rule and the 78 cut under it
would otherwise read as two different books. Re-heading that book is one pass
across all 211, films and specs together.

## mathematics-for-cs: the 12.0-second closing default

Every spec in that book once declared 12.0 s for its closing scene. That was a
template default, not a measurement, and it contradicts "Shape" above: a closing
card's duration is derived from its own narration. The measured values are
written back into the specs now and they run 5.5 to 9.4 s, so the constant is
gone from the tree. Do not reintroduce it on a new page of that book, and read a
12.0 s closing scene anywhere in it as an unauthored estimate.
