---
title: "Sample data, parameterised queries, pagination and filtering (بيانات تجريبية واستعلامات تُكتب ببارامترات، مع الترقيم والتصفية)"
lang: ar
source: "https://www.youtube.com/watch?v=F7Vwp2Xo5Do&t=6000s"
---

## Fill the database before you build on it (املأ القاعدة قبل أن تبني عليها)

قبل أن تكتب واجهة، تحتاج بيانات تُجرّب عليها. والطريقة التي يعرضها: ترحيل خاص بالبيانات التجريبية، لا إدخال يدوي في أداة رسومية.

```sql
INSERT INTO users (email, full_name)
VALUES ('jane@example.com', 'Jane'),
       ('john@example.com', 'John')
RETURNING id, email;
```

ولاحظ الإرجاع: الاستعلام يعيد المعرّفات والبريد، فتستطيع أن تبني بها صفوفًا في جدول آخر في الخطوة التالية، بدلًا من البحث عنها مرة أخرى.

## Parameters, not strings (البارامترات لا النصوص)

وفي بناء الاستعلامات، القاعدة التي تحمي من الحقن: لا تُلصق قيمة العميل في نصّ الاستعلام. مرّرها بارامتر، ودع المكتبة تتولى التهريب.

```sql
SELECT id, email FROM users
WHERE full_name ILIKE $1 || '%'
ORDER BY created_at DESC
LIMIT $2 OFFSET $3;
```

## The list as it will be used (القائمة كما ستُستعمل)

الاستعلام أعلاه ليس مثالًا مجرّدًا: فيه تصفية بحرف البداية، وترتيب، وتقطيع إلى صفحات. وهي الأشياء الثلاثة نفسها التي تحتاجها كل واجهة قائمة، ولهذا يبنيها المؤلف هنا على بيانات حقيقية ثم يربطها بالواجهة.

![عرض المؤلف لجدول المستخدمين بعد تعبئته ببيانات تجريبية، وفوقه معاملات الاستعلام: الصفحة والحد وحرف البداية والترتيب](/images/backend-first-principles/databases--transactions-and-queries--params.jpg)

## References (المراجع)

- [الفيديو على يوتيوب](https://www.youtube.com/watch?v=F7Vwp2Xo5Do&t=6000s)
- [توثيق PostgreSQL الرسمي](https://www.postgresql.org/docs/current/)
- [الاستعلامات في PostgreSQL](https://www.postgresql.org/docs/current/queries.html)
