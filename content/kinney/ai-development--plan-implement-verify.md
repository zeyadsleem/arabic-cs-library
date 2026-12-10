---
title: "نمط الطلب: خطّط → نفّذ → تحقّق"
lang: ar
source: "https://stevekinney.com/courses/ai-development/plan-implement-verify"
---

لا يزال أبسط **agent workflow (سير عمل الوكيل)** موثوق هو:

1. **plan (خطّط)**.
2. **implement (نفّذ)**.
3. **verify (تحقّق)**.

والمقصود ليس الـ **ceremony (الشكليات)**، بل جعل الـ agent يُظهر فهمه قبل أن يغيّر الـ files، وجعل النجاح قابلًا للفحص آليًا بعد ذلك.

## The pattern (النمط)

```
Goal:
Add validation for expired invite tokens.

Plan:
First inspect the token validation path and the closest tests. Summarize the
smallest implementation path before editing.

Implement:
Write the failing regression test first. Then make the smallest production
change that passes it.

Verify:
Run bun test:unit -- src/lib/server/invitations.test.ts and bun run lint.

Stop:
If a command fails for an unrelated reason, stop and report the command, output,
and likely cause instead of changing unrelated files.
```

وهذا يعمل في **agent mode (وضع الوكيل)** في [Cursor](https://cursor.com/) و**Cursor Cloud Agents (وكلاء Cursor السحابيين)** و[Claude Code](https://code.claude.com/docs/en/overview) ومعظم **command-line agent workflows (سير عمل وكلاء سطر الأوامر)**.

## Why it works (لماذا ينجح)

يَكتشف الـ **planning (التخطيط)** سوء الفهم بينما تكون الكلفة منخفضة. ويُبقي الـ **implementation (التنفيذ)** الـ agent داخل الـ **task (المهمة)**. ويحوّل الـ **verification (التحقق)** عبارة «يبدو جيدًا» إلى فحص ثنائي.

والـ **stop condition (شرط التوقف)** لا يقل أهمية عن الـ **success condition (شرط النجاح)**. فبدونه، كثيرًا ما يلتفّ الـ agents حول الـ **failures (الإخفاقات)** بتعديل **adjacent code (شيفرة مجاورة)**، أو إضعاف الـ **tests (الاختبارات)**، أو ادّعاء **partial success (نجاح جزئي)**.

## When to skip the full pattern (متى تتجاوز النمط الكامل)

في الـ **inline edit (التعديل المضمّن)** الصغير جدًا، تكون الـ **full plan (الخطة الكاملة)** مبالغة. استخدم الـ pattern عندما تكون الـ task:

- تمسّ أكثر من file واحد.
- تحمل خطرًا أمنيًا أو متعلّقًا بالـ data أو مواجهًا للمستخدم.
- تتطلّب الـ tests أو **generated artifacts (مخرجات مولَّدة)**.
- يمكن حلّها بأكثر من طريقة معقولة.
- ستُشغَّل في سياق سحابي أو في الـ command line أو سياق **automated (مؤتمت)**.

وإذا لم تستطع تسمية الـ **verification command (أمر التحقق)**، فالأرجح أنك لا تملك مهمة مكتملة بعد.
