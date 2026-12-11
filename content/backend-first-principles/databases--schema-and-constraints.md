---
title: "Migrations, constraints and triggers (الترحيلات والقيود والمشغّلات)"
lang: ar
source: "https://www.youtube.com/watch?v=F7Vwp2Xo5Do&t=3330s"
---

## Do not change the table by hand (لا تعدّل الجدول بيدك)

الخطأ الشائع: أن تفتح أداة رسومية وتنفّذ `ALTER TABLE` مباشرة، فلا يبقى أثر لما فعلت، ولا يعرف زميلك لماذا تغيّر الجدول. والعلاج هو الترحيل: ملفات `SQL` مرقّمة تُطبَّق بالترتيب.

```text
db/migrations/
  001_create_users.sql
  002_create_projects.sql
  003_add_projects_status.sql
```

ولكل ملف قسمان: صاعد يطبّق التغيير، وهابط يرجعه. فإذا احتجت أن تعود خطوة إلى الوراء، عادت القاعدة معك.

## What the database carries for you (ما تحمله القاعدة عنك)

ثم يعرض ما يمكن أن تحمله القاعدة بدلًا من شيفرتك: القيود التي تمنع القيم الفارغة أو المكرّرة، والفهارس التي تسرّع القراءة، والمشغّلات التي تنفّذ عملًا تلقائيًا عند الإدخال أو التعديل، كتحديث حقل «آخر تعديل».

![عرض المؤلف لملفات الترحيل وللجدول الذي يتابع أرقام النسخ المطبّقة](/images/backend-first-principles/databases--schema-and-constraints--migrations.jpg)

## Migrations live with the code (الترحيلات مع الشيفرة)

والقاعدة الأخيرة: أن تُحفظ الترحيلات في المستودع نفسه مع الشيفرة، فتصير تاريخًا للقاعدة يمكن قراءته ومراجعته، لا خطوات متفرّقة في ذاكرة أحدهم.

## References (المراجع)

- [الفيديو على يوتيوب](https://www.youtube.com/watch?v=F7Vwp2Xo5Do&t=3330s)
- [القيود في PostgreSQL](https://www.postgresql.org/docs/current/ddl-constraints.html)
- [توثيق PostgreSQL الرسمي](https://www.postgresql.org/docs/current/)
