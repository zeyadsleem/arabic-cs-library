---
title: "السياق هو الملك"
lang: ar
source: "https://stevekinney.com/courses/ai-development/cursor-context"
---

[Cursor](https://cursor.com/) لا يكون مفيدًا إلا بقدر الـ **context (السياق)** الذي تعطيه له. والـ context الأكثر ليس أفضل تلقائيًا. فالهدف هو **relevant context (السياق ذو الصلة)**: الـ files والـ **constraints (القيود)** والـ **examples (الأمثلة)** والـ **tools (الأدوات)** التي تغيّر الإجابة.

## Context sources (مصادر السياق)

يستطيع Cursor أن يستمدّ من أماكن عدة:

- الـ open files، والـ selected code، والـ **recently edited files (الملفات المُعدَّلة حديثًا)**.
- الـ mentioned files والـ **folders (المجلدات)** والـ **symbols (الرموز)** والصور والـ **documentation (التوثيق)**.
- الـ **semantic repository search (البحث الدلالي في المستودع)**.
- **Project Rules (قواعد المشروع)**، و**User Rules (قواعد المستخدم)**، و**Team Rules (قواعد الفريق)**، وملف [`AGENTS.md`](https://agents.md/).
- الـ **Skills (المهارات)** في `.cursor/skills` أو `.agents/skills` أو `.claude/skills` أو `.codex/skills`.
- الـ **Memories (الذكريات)** التي تلتقط **reusable preferences (تفضيلات قابلة لإعادة الاستخدام)**.
- **MCP servers (خوادم MCP)** التي تكشف **external data (بيانات خارجية)** وأدوات خارجية.
- **web search (البحث في الويب)** والـ **fetched pages (الصفحات المجلوبة)** عند السماح.

غالبًا ما يجد الـ agent الـ **obvious files (الملفات الواضحة)** بنفسه. ومع ذلك ينبغي أن تسمّي أنت الـ files التي تحدّد الـ correctness.

## Tell Cursor what matters (أخبر Cursor بما يهمّ)

استخدم **context contract (عقد سياق)** قصيرًا في أعلى الـ **larger prompts (الطلبات الأكبر)**:

```
Relevant context:
- The public API is in @src/lib/server/invitations.ts.
- Existing validation tests are in @src/lib/server/invitations.test.ts.
- Follow @.cursor/rules/testing.mdc.

Goal:
Reject expired invite tokens with the same error shape used by revoked tokens.
```

يفعل ذلك شيئين. فهو يوفّر **search time (وقت البحث)**، ويخبر الـ **model (النموذج)** بالـ **evidence (الأدلة)** التي تتوقع أن يحترمها.

## Rules, skills, and Markdown references (القواعد والمهارات ومراجع Markdown)

استخدم أصغر **durable container (حاوية دائمة)** تناسب الـ task:

- استخدم **Rules (القواعد)** للسلوك الذي ينبغي أن ينطبق تلقائيًا.
- استخدم **Skills (المهارات)** لـ**reusable workflows (سير العمل القابل لإعادة الاستخدام)** بـ**instructions (تعليمات)** و**scripts (سكربتات)** و**references (مراجع)** و**assets (موجودات)**.
- استخدم ملفات Markdown العادية للشروح الأطول التي ينبغي أن يراجعها إنسان ويصدّرها بإصدارات.
- استخدم الـ Memories للتفضيلات المفيدة عبر الـ **sessions (الجلسات)** لكنها لا تنتمي إلى **source control (التحكم بالمصدر)**.

لا تُخفِ **architectural truth (الحقيقة المعمارية)** في **chat history (سجل المحادثة)**. وإذا احتاجها **future contributor (مساهم مستقبلي)**، فضعها في الـ repository.

## Avoid context rot (تجنّب تعفّن السياق)

الـ **stale context (السياق القديم)** أسوأ من الـ **missing context (السياق المفقود)** لأنه يبدو موثوقًا. وعندما يكرّر Cursor الـ **mistake (الخطأ)** نفسه مرتين، فأصلح **durable instruction source (مصدر التعليمات الدائم)** بدلًا من كتابة prompt أطول. وعندما تتوقف rule أو skill عن مطابقة الـ **codebase (الشيفرة)**، فاحذفها أو حدّثها في الـ **change (التغيير)** نفسه الذي يحدّث الشيفرة.

وفي **code review prompts (طلبات مراجعة الشيفرة)**، اطلب من Cursor أن يستشهد بالـ files التي فحصها. وإذا لم تذكر الإجابة الـ file الذي يحدّد الـ **behavior (السلوك)**، فـ**context set (مجموعة السياق)** ليست جيدة بما يكفي بعد.
