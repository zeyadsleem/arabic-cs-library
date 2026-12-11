---
title: "Normalization, enums and referential integrity (العلاقات وسلامة المراجع)"
lang: ar
source: "https://www.youtube.com/watch?v=F7Vwp2Xo5Do&t=4620s"
---

## A one-to-one relation (علاقة واحد بواحد)

لماذا يوضع ملف المستخدم في جدول آخر؟ لأن بيانات الملف الشخصي كثيرة، وتتغيّر كثيرًا، فتضخّم جدول المستخدمين وتجعل كل ترحيل عليه ثقيلًا. فيُفصل الجدول، ويُربط بعلاقة واحد بواحد: صفٌّ واحد هنا يقابله صفٌّ واحد هناك.

وفي هذا الجدول لا نكرّر المعرّف، بل نستعمل معرّف المستخدم مفتاحًا. ولهذا تظهر أعمدة قابلة للفراغ: لا كل مستخدم يريد أن يكتب نبذة عن نفسه.

```sql
CREATE TABLE user_profiles (
  user_id BIGINT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  bio     TEXT,
  phone   TEXT
);
```

## Bounded values and references (القيم المحدودة والمراجع)

وللحقول ذات القيم المعروفة نوع خاص: تعداد. وتُعطى قيمة افتراضية حتى لا تحتاج أن ترسلها في كل إدخال.

ثم يأتي أهم ما في الجدول: المفتاح الأجنبي. حقل `owner_id` في جدول المشاريع يشير إلى `users(id)`، فلا يوجد مشروع بلا مالك موجود. ويحدّد المؤلف سلوك الحذف: أن يُمنع الحذف إن كانت هناك صفوف تعتمد على الصف، أو أن تُحذف معه.

![رسم المؤلف لجداول المستخدم والملف الشخصي والمشروع وصلاتها](/images/backend-first-principles/databases--relations-and-integrity--relations.jpg)

## Why in the database and not in the code (لماذا في القاعدة لا في الشيفرة)

لأن الشيفرة يمكن أن تُتجاوز: سكربت، أو أداة، أو إصلاح طارئ. أما القيد في القاعدة فيسري على كل من يكتب، أيًّا كانت الطريقة.

## References (المراجع)

- [الفيديو على يوتيوب](https://www.youtube.com/watch?v=F7Vwp2Xo5Do&t=4620s)
- [القيود في PostgreSQL](https://www.postgresql.org/docs/current/ddl-constraints.html)
- [توثيق PostgreSQL الرسمي](https://www.postgresql.org/docs/current/)
