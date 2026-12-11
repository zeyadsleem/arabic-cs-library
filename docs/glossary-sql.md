# SQL vocabulary: one Arabic name per term

This file settles the database terms the SQL courses share, so five courses do not each pick their own Arabic word for the same English one. It covers `pgexercises`, `select-star-sql`, `sql-mystery`, `use-the-index-luke` and `database-foundations`.

The pairs themselves still live where the site reads them: `content/<course>/glossary.json`, one file per course, in the shape [glossary-format.md](glossary-format.md) defines, which `scripts/build-content.mjs` turns into the glossary page at `/book/<course>/glossary/`. This file is the cross-course record of the decisions and the evidence behind them; when a course's pages disagree with a row here, the pages change.

The renderings below are standard database Arabic, checked against the Arabic the five courses already use, not coined for this file. Where a course already had a form, that form won unless it named a different concept.

## Settled terms

| English | Arabic | note |
| --- | --- | --- |
| query | استعلام | استفسار and سؤال are questions, طلب is a request; neither is the SQL object. |
| row | صف | سطر is a typographic line; سجل is a record. |
| column | عمود | حقل is a field, and in `database-foundations` it also names a form field. |
| null | `NULL` in code, قيمة غير معروفة in prose | The keyword stays `NULL` in code and in inline code, never translated. In prose the value is unknown or absent, so the pair is written once at first mention as **NULL (قيمة غير معروفة)** and the keyword stays Latin after that. لا شيء was this row's word until it was retired: it says NULL means nothing, and a reader who takes it literally treats an empty column and a NULL one as the same thing. |
| constraint | قيد | محدد in `use-the-index-luke` means "specific" (بترتيب محدد), not a constraint. |
| primary key | مفتاح أساسي | مفتاح رئيسي appears once in `use-the-index-luke`; retired. |
| foreign key | مفتاح أجنبي | |
| aggregate | دالة تجميع | The pages currently say دالة تجميعية in 7 places; this row retires that form. تجميع on its own is the operation (aggregation), not the function. |
| aggregate function | دالة تجميع | Same row as aggregate, so the two English spellings cannot drift apart. |
| result set | مجموعة النتائج | نتيجة on its own is a result, not the set. |
| join | ربط | `database-foundations` says دمج in 14 places for the JOIN itself; retired. دمج stays correct where it means merging data. |
| index | فهرس | مؤشر in `use-the-index-luke` is a cursor. |
| function | دالة | وظيفة appears in 5 places across `use-the-index-luke` and `database-foundations`; retired. |
| subquery | استعلام فرعي | استعلام داخلي appears once in `select-star-sql`; retired. |
| schema | مخطط | |
| table | جدول | طاولة appears in 3 places in `database-foundations`; retired. |
| view | عرض | |
| expression | تعبير | |
| predicate | مسند | Matches the `aosabook` glossary; `use-the-index-luke` already writes مُسند وصول for access predicate. |
| data type | نوع البيانات | Matches the `mooc` and `mit-6100l` glossaries. |
| string | سلسلة نصية | The headword for the type, and it stays the headword even where a course writes the bare word in running prose. `database-foundations` glosses it once as **string (سلسلة نصية)** at its first mention and then says سلسلة (سلسلة من محرفين); `pgexercises` qualifies it as سلاسل محارف. نص is text as in the text of a problem, not a string. |

## Terms added here because the courses split on them

Each of these is used three or more different ways across the five courses.

| English | Arabic | evidence |
| --- | --- | --- |
| statement | جملة | جملة: 182 sites before this pass (use-the-index-luke 148, database-foundations 34). عبارة: 163 sites (pgexercises 54, select-star-sql 5, sql-mystery 1, use-the-index-luke 102, database-foundations 1). بيان: 16 sites. جملة wins on count and on the library's own rule elsewhere: a statement is جملة and a declaration is تصريح, settled in another course when one chapter had collapsed the two. بيان stays only where it means a report or a notice. Its parts are بنود (clause), which the row below now separates from it. |
| clause | بند | A clause is a part of a statement, and the statement is جملة; one word for both is the defect this row retires. It was retired after `use-the-index-luke` shipped with statement and clause both called جملة: a book whose subject is the structure of a statement and its clauses then cannot tell بند where from a statement, and its chapter on the distinction reads as if there were none. بند is the Arabic word for an item or article of a document. It is masculine where جملة was feminine, so the verbs and adjectives agreeing with it move: يحدّد بند `where`, بند `where` الخارجي, بأكمله. The plural بنود keeps feminine agreement as a non-human plural. First mention is written **clause (بند)**, matching the courses' English-first gloss convention. شرط stays a condition: شرط `where` in `use-the-index-luke`, normal-form conditions in `database-foundations`. `use-the-index-luke` now reads بند at 234 sites, with جملة kept for statements. `database-foundations` still gives both senses جملة and needs the same pass. |
| sort | فرز for the act, ترتيب for the order | فرز is sorting as an act (عملية فرز, خوارزمية الفرز/التجميع, فرز النتيجة) and ترتيب is the order or the ordering (ترتيب الفهرس, ترتيب تصاعدي, معيار الترتيب). A database book needs both senses side by side, so this row names the split instead of one word: collapse them and "sort" and "order" become the same term, which is the defect this file exists to prevent. `use-the-index-luke` now reads فرز 88 / ترتيب 208 on that split. |
| transaction | معاملة | معاملة appears in `pgexercises` (2) and `use-the-index-luke` (1, already in that course's glossary); صفقة nowhere. عملية is an operation, and is used that way. |

## Words that look like disagreements and are not

These were checked in context before being left alone. Retiring them would break correct Arabic, not fix it.

- شرط is a condition, not a clause: شرط `where` in `use-the-index-luke`, and the normal-form conditions in `database-foundations`.
- محدد in `use-the-index-luke` is "specific" (بترتيب محدد), never "constraint".
- عدم is absence (عدم وجود سجلات); it is not the null value.
- فارغ is "empty", used for an empty string or result, not for null.
- دمج is merging (دمج البيانات), a different operation from a JOIN, except in the 14 `database-foundations` sites this file retires.
- مؤشر is a cursor, which is a different object from an index.
- سجل is a record, a row's worth of data in a form or a file, and stays.
- سلسلة on its own is a chain: سلسلة عقد الأوراق (leaf node chain) in `use-the-index-luke`, سلسلة التوصيات (recommendation chain) in `pgexercises`. It is not the string word unless the page qualifies it.
- سؤال and طلب are a question and a request; استعلام is the SQL object.
- نص is the text of a problem or a document in `database-foundations`; only its "format string" sense in `pgexercises` is a string.
- بيان is a report or a notice; it is not the SQL statement word.

## Applying this

One branch per course, cut after this file lands, so every course is measured against the same rows. Each course's pass writes its `content/<course>/glossary.json` rows for the terms it actually uses, regenerates the site glossary with the `content` script, and reports the sites changed per term. A course that uses a term this file does not settle leaves it as it is and says so, rather than choosing a name here.
