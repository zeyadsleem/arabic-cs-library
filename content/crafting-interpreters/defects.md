# crafting-interpreters — defects and known non-defects

## Known non-defects

- **lexer and scanner share one Arabic name on purpose.**
  `content/crafting-interpreters/a-map-of-the-territory--index.md:85` glosses
  scanner as المُحلِّل المعجمي, and
  `content/crafting-interpreters/inheritance--index.md:82` glosses lexer the same
  way. The source does the same thing: Crafting Interpreters renames one
  component between its two implementations, scanner in jlox and lexer in clox.
  One Arabic name is faithful to the book; a second name would invent a
  distinction the source never makes. `check-term-collisions` reports this pair
  every run; it is expected and is not to be fixed.

## Ambiguous sites left alone in the parameter pass

- `content/crafting-interpreters/functions--index.md:247` and `:248` — the arity
  passage calls it «عدد الوسائط» and then applies it to operators («فالعوامل
  الأحادية عدد وسائطها واحد»), where the count is of operands rather than
  parameters. The sentence carries two senses and is left as written.
- `content/crafting-interpreters/functions--index.md:596` — «قائمتي المعاملات
  والوسائط لهما» names two lists, but the surrounding code walks one list against
  the other; whether the second is arguments or a second copy of the parameters is
  not settled by the sentence. Left as written.

## Known non-defect: statement is not التصريحات

- `content/crafting-interpreters/the-lox-language--index.md:1096` and the other
  «التصريحات» sites gloss **declarations**, which the glossary carries as
  تصريح / تصريحات. Statement is جملة / جمل and the pages already agree. Turning
  التصريحات into الجمل would erase the declaration/statement distinction the book
  is built on.

## Garbled sentence: the arity challenge in calls-and-functions

- `content/crafting-interpreters/calls-and-functions--index.md:1266` — the line
  reads «ولكن يجب أن نفحقق: أستدعاء غير صحيح لملائم بالوسائط قد يُسببب أثر معامل
  الاحتياج خاطئ بحد الوسائط قد يُسبب قراءة ذاكرة غير مهيأة.» It is the same
  sentence twice, merged, with three misspellings (أستدعاء, يُسببب, لملائم) and
  «أثر معامل الاحتياج» where the source says the wrong argument count. Found while
  reading the site for the terminology pass; left as written, since fixing it is a
  sentence rewrite and not a term change.

## Corrections

- **`chunks-of-bytecode--index.md` title: «قطع الشيفرة بايت» -> «قطع شيفرة البايت».**
  The old construct left بايت indefinite after the construct state. The book's own
  term for bytecode is «شيفرة البايت»: 30 uses in that page alone, including the
  section heading «Bytecode? (شيفرة بايت؟)», 24 in jumping-back-and-forth, 16 in
  a-virtual-machine, 15 in calls-and-functions. The title now uses the book's term;
  the film's running head and the closing cards that name this page follow it.
  Corrected 20 Dec 2026.
