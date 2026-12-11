---
title: "Partial Results (النتائج الجزئية)"
lang: ar
source: https://use-the-index-luke.com/sql/partial-results
---

قد لا تحتاج أحياناً إلى النتيجة الكاملة لاستعلام SQL بل إلى الصفوف الأولى فقط — مثلاً لعرض أحدث عشر رسائل. وفي هذه الحالة، من الشائع أيضاً إتاحة تصفح الرسائل الأقدم للمستخدمين، إما عبر تنقّل تقليدي بين الصفحات أو عبر الصيغة الأحدث «**infinite scrolling (التمرير اللانهائي)**». غير أن استعلامات SQL المرتبطة بهذه الوظيفة قد تسبّب مشكلات أداء خطيرة إذا وجب ترتيب *جميع* الرسائل للعثور على الأحدث منها. ولذلك فإن [`order by` المتدفق](/book/use-the-index-luke/sql-sorting-grouping-indexed-order-by/index) وسيلة تحسين قوية جداً لمثل هذه الاستعلامات.

لا يقتصر استخدام `order by` المتدفق على توفير جهد ترتيب النتيجة، بل يتجاوز ذلك إلى إرجاع النتائج الأولى دون قراءة جميع الصفوف وترتيبها؛ أي إن **startup costs (كلفة بدء التشغيل)** منخفضة جداً. ومن ثمّ يمكن إيقاف التنفيذ بعد جلب بضع صفوف دون إهدار الجهود المبذولة لتحضير النتيجة النهائية.

#### If you like this page, you might also like … (إن أعجبك هذا الموضوع، قد يعجبك أيضاً…)

… أن [تشترك في **القوائم البريدية**](https://winand.at/lists)، و[تحصل على **ملصقات مجانية**](https://use-the-index-luke.com/shop)، و[تشتري **كتابي**](https://sql-performance-explained.com/?utm_source=use-the-index-luke.com&utm_campaign=ch-partial&utm_medium=web)، أو [تنضم إلى **دورة تدريبية**](https://winand.at/sql-training/open-online-class).

يعرض هذا الفصل كيفية استخدام `order by` المتدفق لاسترجاع نتائج جزئية بكفاءة. ومع أن صيغة هذه الاستعلامات تختلف من قاعدة بيانات إلى أخرى، فإنها تنفّذ الاستعلامات بطريقة شديدة التشابه. وهذا يوضح مرة أخرى أنها جميعاً تلبس بنطالها رجلاً واحداً في كل مرة.

## Contents (المحتويات)

1. *[اختيار صفوف Top-N](/book/use-the-index-luke/sql-partial-results-top-n-queries/index)* — إذا كنت تحتاج الصفوف الأولى فقط
2. *[جلب الصفحة التالية](/book/use-the-index-luke/sql-partial-results-fetch-next-page/index)* — مقارنة طريقتي الإزاحة والبحث بالمفتاح
3. *[دوال النوافذ](/book/use-the-index-luke/sql-partial-results-window-functions/index)* — الترقيم باستخدام الاستعلامات التحليلية
