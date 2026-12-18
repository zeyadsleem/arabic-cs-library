---
title: "Joins and what they cost (الربط بين الجداول وثمنه)"
lang: ar
source: "https://www.youtube.com/watch?v=F7Vwp2Xo5Do&t=6300s"
---

## Why a join at all (لماذا نحتاج الربط)

فُصل ملف المستخدم في جدول آخر، وبقي السؤال: كيف نعيد المستخدم وملفه في ردّ واحد؟ لو قرأت الجدولين بنداءين، صار للواجهة نداءان ولكل نداء زمنه. والربط يجمعهما في استعلام واحد.

## The left join (الربط الأيسر)

```sql
SELECT u.*, to_jsonb(up.*) AS profile
FROM users u
LEFT JOIN user_profiles up ON u.id = up.user_id
ORDER BY u.created_at DESC;
```

الربط الداخلي يشترط صفًّا في الجدولين، فيسقط من لم ينشئ ملفه بعد. والربط الأيسر يحفظ صفّ المستخدم ولو لم يكن له ملف، وهو ما نحتاجه: المستخدم موجود سواء كتب نبذة أم لم يكتب. و`to_jsonb` يحوّل صفّ الملف إلى عمود `profile` داخل صفّ المستخدم، فيصل الردّ كاملًا من قراءة واحدة.

![عرض المؤلف لاستعلام left join بين جدول المستخدمين وجدول ملفاتهم، وتحته الصفوف وفيها عمود profile بصيغة JSON](/images/backend-first-principles/databases--joins--left-join.jpg)

## What the join costs (ثمن الربط)

لكل صفّ في `users` تحتاج القاعدة أن تجد صفوفه في `user_profiles`. وبلا فهرس على `user_profiles.user_id` لا طريق مباشر: إمّا أن تقرأ جدول الملفات كله لكل مستخدم، وإمّا أن تبنيه في جدول تجزئة مرة واحدة. والفهرس يغني عن الاثنين حين تبحث عن ملفات مستخدم واحد، ولهذا يُفهرس عمود المفتاح الأجنبي، وهو موضوع الدرس التالي.

## References (المراجع)

- [الفيديو على يوتيوب](https://www.youtube.com/watch?v=F7Vwp2Xo5Do&t=6300s)
- [الربط بين الجداول في PostgreSQL](https://www.postgresql.org/docs/current/queries-table-expressions.html)
- [توثيق PostgreSQL الرسمي](https://www.postgresql.org/docs/current/)
