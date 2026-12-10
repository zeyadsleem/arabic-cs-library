---
title: "Partial Indexes (الفهارس الجزئية)"
lang: ar
source: https://use-the-index-luke.com/sql/where-clause/partial-and-filtered-indexes
---

حتى الآن لم نناقش سوى *الأعمدة* التي تُضاف إلى الفهرس. ومع الفهارس **partial (الجزئية)** في PostgreSQL أو **filtered (المُرشَّحة)** في SQL Server، يمكنك أيضاً تحديد *الصفوف* التي تُفهرس.

#### Caution (تنبيه)

لقاعدة بيانات Oracle نهج فريد في الفهرسة الجزئية؛ ويشرحه [القسم التالي](/book/use-the-index-luke/sql-where-clause-null/index) بالبناء على هذا القسم.

ولا تدعم Db2 (LUW) الفهارس الجزئية، لكن يمكن [محاكاتها كما في قاعدة بيانات Oracle](https://use-the-index-luke.com/blog/2014-11/seven-surprising-findings-about-DB2#blog-db2intro-partialidx) عند استخدام ميزة `EXCLUDE NULL KEYS`.

يُفيد الفهرس الجزئي في شروط `where` الشائعة التي تستخدم قيماً ثابتة — مثل رمز الحالة في المثال التالي:

```sql
SELECT message
  FROM messages
 WHERE processed = 'N'
   AND receiver  = ?
```

الاستعلامات كهذا شائعة جداً في أنظمة الطوابير؛ إذ يجلب الاستعلام جميع الرسائل غير المعالَجة لمستلم معيّن. أما الرسائل التي عُولجت بالفعل فنادراً ما تُحتاج، وإذا احتيج إليها فالوصول إليها يكون عادةً بمعيار أكثر تحديداً مثل المفتاح الأساسي.

يمكننا تحسين هذا الاستعلام بفهرس من عمودين. وبالنظر إلى هذا الاستعلام وحده، لا يهم ترتيب الأعمدة لعدم وجود شرط نطاق.

```sql
CREATE INDEX messages_todo
          ON messages (receiver, processed)
```

يؤدي الفهرس غرضه، لكنه يشمل صفوفاً كثيرة لا يُبحث فيها أبداً، وهي جميع الرسائل التي عُولجت بالفعل. ومع ذلك يجعل الفهرس الاستعلام سريعاً جداً بفضل قابلية التوسع اللوغاريتمية، وإن كان يهدر مساحة قرص كبيرة.

ومع الفهرسة الجزئية يمكنك قصر الفهرس على الرسائل غير المعالَجة فقط. وصيغة ذلك بسيطة إلى حد مفاجئ: جملة `where`.

```sql
CREATE INDEX messages_todo
          ON messages (receiver)
       WHERE processed = 'N'
```

لا يحتوي الفهرس إلا الصفوف التي تستوفي جملة `where`. وفي هذه الحالة تحديداً، يمكننا حتى حذف العمود `PROCESSED` لأنه دائماً `'N'` على أي حال. ويعني ذلك أن الفهرس يقلّص حجمه في بُعدين: عمودياً لأنه يحتوي صفوفاً أقل، وأفقياً بسبب حذف العمود.

#### If you like this page, you might also like … (إن أعجبك هذا الموضوع، قد يعجبك أيضاً…)

… أن [تشترك في **القوائم البريدية**](https://winand.at/lists)، و[تحصل على **ملصقات مجانية**](https://use-the-index-luke.com/shop)، و[تشتري **كتابي**](https://sql-performance-explained.com/?utm_source=use-the-index-luke.com&utm_campaign=sec-partial-indexes&utm_medium=web)، أو [تنضم إلى **دورة تدريبية**](https://winand.at/sql-training/open-online-class).

لذلك يكون الفهرس صغيراً جداً. وفي حالة طابور، قد يعني ذلك حتى أن حجم الفهرس يبقى دون تغيير رغم نمو الجدول بلا حدود؛ فالفهرس لا يحتوي جميع الرسائل بل غير المعالَجة فقط.

ويمكن أن تصبح جملة `where` لفهرس جزئي معقدة اعتباطياً. والقيود الجوهرية الوحيدة تتعلق بالدوال: فلا يمكنك استخدام سوى **deterministic functions (الدوال الحتمية)** كما هو الحال في كل تعريف فهرس. غير أن لـSQL Server قواعد أكثر تقييداً و[لا تسمح بالدوال ولا بالمعامل `OR` في مُسندات الفهرس](https://learn.microsoft.com/en-us/sql/t-sql/statements/create-index-transact-sql?view=sql-server-ver16).

وتستطيع قاعدة البيانات استخدام فهرس جزئي كلما ظهرت جملة `where` في استعلام.

#### Think About It (فكّر في الأمر)

ما الخصوصية التي يمتلكها أصغر فهرس ممكن للاستعلام التالي:

```sql
SELECT message
  FROM messages
 WHERE processed = 'N'
```
