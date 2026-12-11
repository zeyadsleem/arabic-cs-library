---
title: "Postgres and the types that fit (الجداول والأنواع: اختيار الحقل الصحيح)"
lang: ar
source: "https://www.youtube.com/watch?v=F7Vwp2Xo5Do&t=1990s"
---

## The table first (الجدول أولًا)

كل قاعدة علائقية تبدأ من الجدول: أعمدة لكل منها نوع، وصفوف تُدخل فيها القيم. ويشرح المؤلف عمود المعرّف الذي يتولّد تلقائيًا، فتصير كل قيمة فيه أكبر من سابقتها بلا تدخّل منك.

```sql
CREATE TABLE users (
  id         BIGSERIAL PRIMARY KEY,
  email      TEXT NOT NULL UNIQUE,
  full_name  TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

## Types are not a detail (الأنواع ليست تفصيلًا)

ثم يمرّ على الأنواع الرقمية: أنواع الأعداد الصحيحة تتفاوت في سعة التخزين لا في السلوك، فتختارها بحسب ما تتوقع أن يصل إليه العدد. أما الأعداد العشرية فللعملات حكاية أخرى.

والقاعدة التي يعرضها: حين تكون الدقة مهمة، كسعر أو مبلغ مالي، فاستعمل النوع العشري المضبوط، لا النوع العائم. لأن العائم يمثّل الكسور تقريبًا، والتقريب لا يصلح لحساب المال.

## Text has types too (النصّ أيضًا له أنواع)

وللنصوص أنواع: نصّ محدود الطول، ونصّ غير محدود، ونصّ بلا حدّ أعلى. والاختيار بينها قرار تصميم لا ذوق، لأن كل نوع يحمل معه ما يقبله وما يرفضه.

![عرض المؤلف في محرّر الاستعلامات لجدول تجريبي يجمع أنواع Postgres: أعداد صحيحة وعشرية ونصوص وتواريخ ومعرّفات وصيغ JSON ومصفوفات](/images/backend-first-principles/databases--postgres-and-types--types.jpg)

## References (المراجع)

- [الفيديو على يوتيوب](https://www.youtube.com/watch?v=F7Vwp2Xo5Do&t=1990s)
- [توثيق PostgreSQL الرسمي](https://www.postgresql.org/docs/current/)
- [أنواع البيانات في PostgreSQL](https://www.postgresql.org/docs/current/datatype.html)
