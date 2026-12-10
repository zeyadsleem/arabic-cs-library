---
title: "Working With Execution Plans in SQLBase (العمل مع خطط التنفيذ في SQLBase)"
lang: ar
source: https://use-the-index-luke.com/sql/explain-plan/sqlbase
---

يشرح هذا الملحق كيفية العمل مع خطط التنفيذ في Unify SQLBase من Gupta Technologies.

لاحظ أن SQLBase يبدو أنه يستخدم **plan cache (ذاكرة مؤقتة لخطط التنفيذ)** دون أي تقنيات لاستطلاع الوسائط أو تحسس المعاملات: فهو يعاني كلياً من عمى وسائط الربط (انظر «[تحويل وسائط الربط إلى ثوابت](http://support.guptatechnologies.com/Docs/SQLBaseDoc116/chpt18.html#830)» في دليل المواضيع المتقدمة).

## Contents (المحتويات)

1. *[الاسترجاع](/book/use-the-index-luke/sql-explain-plan-sqlbase-getting-an-execution-plan/index)*
2. *[العمليات](/book/use-the-index-luke/sql-explain-plan-sqlbase-operations/index)*
