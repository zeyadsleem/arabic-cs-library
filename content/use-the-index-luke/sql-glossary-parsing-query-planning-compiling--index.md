---
title: "Parsing - Query Planning - Compiling (التحليل - تخطيط الاستعلام - الترجمة)"
lang: ar
source: https://use-the-index-luke.com/sql/glossary/parsing-query-planning-compiling
---

تصف مصطلحات *التحليل* (Parsing) في Oracle و*تخطيط الاستعلام* (Query Planning) في PostgreSQL و*الترجمة* (Compiling) في SQL Server عملية تحويل عبارة SQL إلى [خطة تنفيذ](/book/use-the-index-luke/sql-glossary-execution-plan-explain-plan/index).

ولقواعد البيانات التي تملك ذاكرة مؤقتة مشتركة لخطط التنفيذ مرحلتا تحليل:

**Hard Parsing (التحليل الصلب)**: التحليل الصلب هو بناء خطة تنفيذ انطلاقاً من عبارة SQL؛ وهو جهد كبير: فحص جميع أجزاء SQL، والنظر في جميع الفهارس، والنظر في جميع ترتيبات الربط، وهكذا. والتحليل الصلب مستهلك للموارد بشدة.

التحليل اللين (Soft Parsing)

التحليل اللين هو البحث عن خطة تنفيذ مخزنة مؤقتاً والعثور عليها واستخدامها؛ وتُجرى بعض الفحوصات الطفيفة، مثل حقوق الوصول، لكن يمكن إعادة استخدام خطة التنفيذ كما هي. وهذه عملية سريعة إلى حد ما.

ومفتاح الذاكرة المؤقتة هو أساساً سلسلة SQL الحرفية — وعادةً تجزئتها (hash). وإذا لم يوجد تطابق تام، يُشغَّل تحليل صلب. ولهذا تؤدي القيم الحرفية المضمّنة — خلافاً لوسائط الربط — إلى تحليل صلب ما لم تُستخدم قيم البحث نفسها مرة أخرى. وحتى في تلك الحالة، هناك احتمالات جيدة أن تكون خطة التنفيذ السابقة قد انتهت صلاحيتها في الذاكرة المؤقتة لأن خططاً جديدة ترد باستمرار.

#### Links (روابط)

- [استخدام وسائط الربط لتقليل كلفة التحليل](/book/use-the-index-luke/sql-where-clause-bind-parameters/index)
- [الملحق أ: الحصول على خطط التنفيذ وقراءتها](/book/use-the-index-luke/sql-explain-plan/index)
- مقال: «[التخطيط لإعادة الاستخدام](/book/use-the-index-luke/sql-where-clause-searching-for-ranges-greater-less-between-tuning-sql-access-filter-predicates/index)» حول تخزين خطط التنفيذ مؤقتاً
