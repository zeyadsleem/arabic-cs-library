---
title: "Transactions (المعاملات)"
lang: ar
source: "https://www.youtube.com/watch?v=F7Vwp2Xo5Do&t=6000s"
---

## What a transaction is (ما المعاملة)

المعاملة مجموعة أوامر تُنفَّذ كوحدة: إمّا وقعت كلها، وإمّا لم يقع منها شيء. تفتحها بـ`BEGIN` وتغلقها بـ`COMMIT`، وما بينهما إمّا يُثبَّت كله أو يُلغى كله. والفرق يظهر عند الفشل، لا عند النجاح.

## Atomicity and the partial write (الذرّية والكتابة الناقصة)

خذ مشروعًا وعضوًا يُكتبان في خطوتين. لو فشلت الثانية بلا معاملة، بقي المشروع في القاعدة وحده، والطلب الذي فشل لم يقصد أن يتركه. ثم يعيد المستخدم المحاولة، فيجد مشروعين.

```sql
BEGIN;

INSERT INTO projects (id, organization_id)
VALUES (7, 1);

INSERT INTO project_members (project_id, user_id)
VALUES (7, 999);          -- لا مستخدم بهذا المعرّف، فتفشل الجملة

ROLLBACK;                 -- ولا يبقى المشروع 7 أيضًا
```

![رسم يوضّح المعاملة: البيان الأول ينجح والثاني يفشل، والتراجع يمحو الاثنين](/images/backend-first-principles/databases--transactions--rollback.png)

بهذا تبقى القاعدة في حالة واحدة تعرفها: إمّا المشروع وعضوّه، وإمّا لا شيء. وهذا معنى الذرّية: لا خطوة وسطى يراها أحد.

## Isolation: two at once (العزل: معاملتان في وقت واحد)

والسؤال الثاني: ماذا يرى غيرك وأنت داخل معاملتك؟ العزل أن تعمل كل معاملة على صورة متّسقة، لا على كتابة نصف مكتملة. والصرامة تُشترى من التزامن: PostgreSQL يعمل افتراضيًا بمستوى `read committed`، ويشدّد إلى `repeatable read` أو `serializable` حين تحتاج قراءةً لا تتغيّر تحت يدك.

والفيديو في هذا القسم لا يعرض معاملة؛ الشرح هنا من توثيق PostgreSQL المذكور في المراجع.

## References (المراجع)

- [الفيديو على يوتيوب](https://www.youtube.com/watch?v=F7Vwp2Xo5Do&t=6000s)
- [المعاملات في PostgreSQL](https://www.postgresql.org/docs/current/tutorial-transactions.html)
- [مستويات العزل في PostgreSQL](https://www.postgresql.org/docs/current/transaction-iso.html)
- [توثيق PostgreSQL الرسمي](https://www.postgresql.org/docs/current/)
