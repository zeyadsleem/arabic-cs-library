---
title: "The Join Operation (عملية الربط)"
lang: ar
source: https://use-the-index-luke.com/sql/join
---

```
An SQL query walks into a bar and sees two tables.
He walks up to them and asks “Can I join you?”
```

— المصدر: غير معروف

تحوّل **join operation (عملية الربط)** البيانات من نموذج مُطبَّع إلى صيغة غير مُطبَّعة تلائم غرضاً معالجاتياً محدداً. والربط حسّاس بوجه خاص لزمن استجابة البحث على القرص لأنه يجمع شذرات بيانات متفرقة. وتبقى الفهرسة السليمة أفضل حل لتقليل أزمنة الاستجابة. غير أن الفهرس الصحيح يعتمد على أي من **join algorithms (خوارزميات الربط)** الثلاث الشائعة تستخدمه العبارة.

#### If you like this page, you might also like … (إن أعجبك هذا الموضوع، قد يعجبك أيضاً…)

… أن [تشترك في **القوائم البريدية**](https://winand.at/lists)، و[تحصل على **ملصقات مجانية**](https://use-the-index-luke.com/shop)، و[تشتري **كتابي**](https://sql-performance-explained.com/?utm_source=use-the-index-luke.com&utm_campaign=ch-join&utm_medium=web)، أو [تنضم إلى **دورة تدريبية**](https://winand.at/sql-training/open-online-class).

غير أن هناك أمراً مشتركاً بين جميع خوارزميات الربط: أنها تعالج جدولين فقط في المرة الواحدة. فالاستعلام في SQL الذي يضم جداول أكثر يتطلب خطوات متعددة: بناء **intermediate result set (مجموعة نتائج وسيطة)** بربط جدولين أولاً، ثم ربط النتيجة بالجدول التالي، وهكذا.

## Pipelining Intermediate Results (تدفّق النتائج الوسيطة)

ومع أن النتائج الوسيطة تشرح الخوارزمية شرحاً جيداً، فهي لا تعني أن قاعدة البيانات يجب أن تجسّدها؛ فذلك يعني تخزين النتيجة الوسيطة للربط الأول قبل بدء الربط التالي. وبدلاً من ذلك، تستخدم قواعد البيانات [**pipelining (التدفّق)**](https://en.wikipedia.org/wiki/Pipeline_%28computing%29) لتقليل استهلاك الذاكرة؛ إذ يُمرَّر كل صف من النتيجة الوسيطة فوراً إلى عملية الربط التالية، ما يتجنّب الحاجة إلى تخزين مجموعة النتائج الوسيطة.

ومع أن ترتيب الربط لا يؤثر في النتيجة النهائية، فإنه يؤثر في الأداء. ولذلك سيقيّم **optimizer (المُحسِّن)** جميع تبديلات ترتيب الربط الممكنة ويختار أفضلها. ويعني ذلك أن مجرد تحسين عبارة معقدة قد يصبح مشكلة أداء؛ فكلما زاد عدد الجداول المطلوب ربطها، زادت صيغ خطط التنفيذ المطلوب تقييمها — رياضياً: n! ([**factorial growth (نمو مضروب)**](https://en.wikipedia.org/wiki/Factorial))، وإن لم يكن ذلك مشكلة عند استخدام [وسائط الربط](/book/use-the-index-luke/sql-where-clause-bind-parameters/index).

#### Important (مهم)

كلما زاد تعقيد العبارة، زادت أهمية [وسائط الربط](/book/use-the-index-luke/sql-where-clause-bind-parameters/index).

فعدم استخدام وسائط الربط كإعادة ترجمة برنامج في كل مرة.

## Contents (المحتويات)

1. *[الحلقات المتداخلة](/book/use-the-index-luke/sql-join-nested-loops-join-n1-problem/index)* — عن مشكلة الاستعلامات N+1 في ORM
2. *[الربط بالتجزئة](/book/use-the-index-luke/sql-join-hash-join-partial-objects/index)* — يتطلب نهج فهرسة مختلفاً تماماً
3. *[ربط الدمج بالترتيب](/book/use-the-index-luke/sql-join-sort-merge-join/index)* ‌— كسحّاب على مجموعتين مرتَّبتين
