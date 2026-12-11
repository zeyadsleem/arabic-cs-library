---
title: "Indexes and the cost of reading (الفهارس وثمن القراءة)"
lang: ar
source: "https://www.youtube.com/watch?v=F7Vwp2Xo5Do&t=7400s"
---

## When reading becomes the problem (حين تصير القراءة هي المشكلة)

كل ما بنيته حتى الآن يعمل على بيانات قليلة. والسؤال الذي يطرحه المؤلف: ماذا حين تكثر الصفوف؟ عندها لا يكفي أن يكون الاستعلام صحيحًا، بل يجب أن يكون سريعًا.

## What the index does (ما يفعله الفهرس)

الفهرس بنية إضافية تحفظ للقاعدة ترتيبًا على عمود، فتجد الصفوف التي تبحث عنها دون أن تقرأ الجدول كله. وثمنه أن الكتابة تصير أثقل قليلًا، وأن الفهرس يشغل مساحة. ولهذا لا تُفهرس كل شيء، بل ما تبحث به فعلًا.

```sql
CREATE INDEX idx_projects_organization_id ON projects (organization_id);
```

![عرض المؤلف لملف ترحيل ينشئ فهرسًا على عمود الربط بين المشاريع والمنظمات](/images/backend-first-principles/databases--indexes-and-performance--index.jpg)

## Measure before you add (قِس قبل أن تضيف)

ونصيحة المؤلف أن تراقب الأداء قبل أن تضيف فهرسًا: أن تعرف أي استعلام يتأخر، وعلى أي عمود يبحث. فالفهرس الذي يُضاف بلا قياس يبطّئ الكتابة ولا يحلّ شيئًا. وفي القاعدة أدوات تشرح لك خطة التنفيذ، فتقول لك: هل قرأت الجدول كله، أم استعملت فهرسًا؟

## References (المراجع)

- [الفيديو على يوتيوب](https://www.youtube.com/watch?v=F7Vwp2Xo5Do&t=7400s)
- [الفهارس في PostgreSQL](https://www.postgresql.org/docs/current/indexes.html)
- [توثيق PostgreSQL الرسمي](https://www.postgresql.org/docs/current/)
