---
title: "نقاط استعادة Cursor"
lang: ar
source: "https://stevekinney.com/courses/ai-development/cursor-checkpoints"
---

ينشئ [Cursor](https://cursor.com/) **checkpoints (نقاط استعادة)** أثناء عمل الـ agent. والـ checkpoint **recoverable snapshot (لقطة قابلة للاسترجاع)** لـ**workspace state (حالة مساحة العمل)** حول **agent turn (دور وكيل)**. وهي تمنحك **practical escape hatch (مخرجًا عمليًا)** عندما يسلك agent **wrong turn (طريقًا خاطئًا)**.

## What checkpoints are good for (ما الذي تجيده نقاط الاستعادة)

استخدم الـ checkpoints من أجل:

- **Compare the current result with an earlier step (مقارنة النتيجة الحالية بخطوة سابقة)**.
- **Restore a file or workspace state after a bad edit (استرجاع حالة ملف أو مساحة عمل بعد تعديل سيّئ)**.
- **Understand which prompt caused a change (فهم أي طلب تسبّب في تغيير)**.
- **Recover quickly from an agent loop (التعافي سريعًا من حلقة وكيل)**.

وهي مفيدة خصوصًا في **exploratory refactors (عمليات إعادة الهيكلة الاستكشافية)** لأنك تستطيع أن تدع الـ agent يجرّب مسارًا دون الالتزام به.

## What checkpoints are not (ما الذي ليست عليه نقاط الاستعادة)

الـ checkpoint ليست **code review (مراجعة شيفرة)** ولا **test run (تشغيل اختبارات)** ولا **version control strategy (استراتيجية تحكم بالإصدارات)**. يستطيع Cursor استرجاع **earlier state (حالة سابقة)**، لكنه لا يستطيع أن يخبرك هل كانت الحالة السابقة صحيحة.

واصل استخدام [Git](https://git-scm.com/) لـ**durable history (سجل دائم)**:

```bash
git status --short
git diff
bun run lint
bun run test:unit
```

تساعدك الـ checkpoints على التعافي داخل **agent session (جلسة وكيل)**. وتساعد **commits (الإيداعات)** فريقك على فهم **project history (تاريخ المشروع)**.

## A practical pattern (نمط عملي)

قبل **risky agent task (مهمة وكيل محفوفة بالمخاطر)**:

1. ابدأ من **clean working tree (شجرة عمل نظيفة)** حيث أمكن.
2. اطلب من Cursor **plan (خطة)** قبل التعديلات.
3. دع الـ agent ينفّذ **one bounded unit (وحدة محدودة واحدة)**.
4. افحص الـ diff.
5. شغّل الـ verification command.
6. أودع فقط بعد أن تصير النتيجة مفهومة دون **chat transcript (نصّ المحادثة)**.

وإذا أجرى الـ agent **broad, hard-to-review change (تغييرًا واسعًا صعب المراجعة)**، فارجع إلى الـ checkpoint واطلب **smaller unit of work (وحدة عمل أصغر)**.
