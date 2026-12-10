---
title: "Modifying Data (تعديل البيانات)"
lang: ar
source: https://use-the-index-luke.com/sql/dml
---

حتى الآن لم نناقش سوى أداء الاستعلامات، لكن SQL ليست محصورة في الاستعلامات؛ فهي تدعم تعديل البيانات (data manipulation) أيضاً. وتشكّل الأوامر الخاصة بذلك — `insert` و`delete` و`update` — ما يُسمى **data manipulation language (لغة تعديل البيانات، DML)**، وهي قسم من معيار SQL. ويتأثر أداء هذه الأوامر في معظمه سلباً بالفهارس.

الفهرس **redundancy (تكرار محض)**؛ فهو لا يحتوي إلا على بيانات مخزّنة في الجدول أيضاً. وأثناء عمليات الكتابة، يجب على قاعدة البيانات أن تحافظ على اتساق هذه التكرارات. وبشكل محدد، يعني ذلك أن `insert` و`delete` و`update` لا تؤثر في الجدول فحسب، بل تؤثر أيضاً في الفهارس التي تحتفظ بنسخة من البيانات المتأثرة.

## Contents (المحتويات)

1. *[الإدراج](/book/use-the-index-luke/sql-dml-insert/index)* — لا يستفيد استفادة مباشرة من الفهارس
2. *[الحذف](/book/use-the-index-luke/sql-dml-delete/index)* — يستخدم الفهارس من أجل جملة `where`
3. *[التحديث](/book/use-the-index-luke/sql-dml-update/index)* — لا يؤثر في جميع فهارس الجدول
