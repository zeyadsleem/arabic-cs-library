# Defects found while doing the terminology pass: patterns-dev

The terminology pass is a labelling pass, so these were recorded rather than fixed inside it.

One row so far.

| page | line | what the page said | why it is a defect |
| --- | --- | --- | --- |
| react--hoc-pattern | 183 | a bullet whose bold lead-in read **تستخدمه لمشاركة الحالة (state).** | the gloss for `state` is a clause, "you use it to share state", not a name. The gloss was replaced with الحالة, the course's name for the term; the sentence itself still needs a reader to repair it in the page's own words. |

Two more rows, found by check-spans after the terminology pass and repaired in place:

| page | line | what the page said | repair |
| --- | --- | --- | --- |
| react--react-2026 | 90 | العرض الأولي لـSSR للهTML | للهTML is لـ welded to HTML and mis-typed; now لـSSR وHTML |
| vue--state-management | 28 | كيفيةVERBirement **الخصائص** (props) مشاركة البيانات | an English fragment welded into the Arabic, leaving the sentence without a verb; now كيفية مشاركة **الخصائص** (props) البيانات |
