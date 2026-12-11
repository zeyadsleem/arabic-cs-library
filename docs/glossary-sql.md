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
| null | لا شيء in prose, `NULL` as code | The keyword stays `NULL` in code and in inline code, never translated. In running prose that describes an absent value, لا شيء. |
| constraint | قيد | محدد in `use-the-index-luke` means "specific" (بترتيب محدد), not a constraint. |
| primary key | مفتاح أساسي | مفتاح رئيسي appears once in `use-the-index-luke`; retired. |
| foreign key | مفتاح أجنبي | |
| aggregate | دالة تجميع | The pages currently say دالة تجميعية in 7 places; this row retires that form. تجميع on its own is the operation (aggregation), not the function. |
| result set | مجموعة النتائج | نتيجة on its own is a result, not the set. |
| join | ربط | `database-foundations` says دمج in 14 places for the JOIN itself; retired. دمج stays correct where it means merging data. |
| index | فهرس | مؤشر in `use-the-index-luke` is a cursor. |
| function | دالة | وظيفة appears in 5 places across `use-the-index-luke` and `database-foundations`; retired. |
| subquery | استعلام فرعي | استعلام داخلي appears once in `select-star-sql`; retired. |
| schema | مخطط | |
| table | جدول | طاولة appears in 3 places in `database-foundations`; retired. |
| view | عرض | |
| expression | تعبير | |
| data type | نوع البيانات | Matches the `mooc` and `mit-6100l` glossaries. |

## Terms added here because the courses split on them

Each of these is used three or more different ways across the five courses.

| English | Arabic | evidence |
| --- | --- | --- |
| statement | عبارة | عبارة: 163 sites (pgexercises 54, select-star-sql 5, sql-mystery 1, use-the-index-luke 102, database-foundations 1). جملة: 182 sites (use-the-index-luke 148, database-foundations 34). بيان: 16 sites. The two leaders are close, so this is the one row worth a second opinion before it is applied to the two large courses; عبارة is kept because it is what `pgexercises` settled and what the standard's authored pages use for the SQL object. |
| clause | شرط | شرط: 65 sites (pgexercises 1, use-the-index-luke 45, database-foundations 19). The same courses also call a clause جملة ("جملة `select`", "جملة `where`"), which is the statement word doing double duty. A clause is شرط, a statement is عبارة. |
| string | سلسلة نصية | نصّ: 13 sites (pgexercises 3, sql-mystery 2, database-foundations 8). سلسلة: 46 sites (pgexercises 8, use-the-index-luke 23, database-foundations 15). Matches the `mooc` and `mit-6100l` glossaries; سلسلة alone is ambiguous with a chain or a series. |
| sort | ترتيب | ترتيب: 97 sites across all five courses. فرز: 38 sites, all in `use-the-index-luke`. ترتيب is also what ORDER BY is described with everywhere else. |
| transaction | معاملة | معاملة appears in `pgexercises` (2) and `use-the-index-luke` (1, already in that course's glossary); صفقة nowhere. عملية is an operation, and is used that way. |

## Words that look like disagreements and are not

These pairs were checked in context before being left alone. Retiring them would break correct Arabic, not fix it.

- محدد in `use-the-index-luke` is "specific" (بترتيب محدد), never "constraint".
- عدم is absence (عدم وجود سجلات); it is not the null value.
- فارغ is "empty", used for an empty string or result, not for null.
- دمج is merging (دمج البيانات), a different operation from a JOIN, except in the 14 `database-foundations` sites this file retires.
- مؤشر is a cursor, which is a different object from an index.
- سجل is a record, a row's worth of data in a form or a file, and stays.
- سؤال and طلب are a question and a request; استعلام is the SQL object.
- جملة is the ordinary Arabic word for a sentence and stays wherever a page means a sentence rather than a SQL statement.

## Applying this

One branch per course, cut after this file lands, so every course is measured against the same rows. Each course's pass writes its `content/<course>/glossary.json` rows for the terms it actually uses, regenerates the site glossary with the `content` script, and reports the sites changed per term. A course that uses a term this file does not settle leaves it as it is and says so, rather than choosing a name here.
