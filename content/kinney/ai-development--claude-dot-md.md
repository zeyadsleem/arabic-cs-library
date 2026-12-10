---
title: "ملف CLAUDE.md"
lang: ar
source: "https://stevekinney.com/courses/ai-development/claude-dot-md"
---

لدى [Claude Code](https://code.claude.com/docs/en/memory) نظاما **memory systems (ذاكرة)** واسعان: **human-written memory (ذاكرة يكتبها الإنسان)**، و**auto memory (ذاكرة تلقائية)** يكتبها Claude. وكلتاهما **context (سياق)** لا **enforcement (فرض)**. وإذا وجب فرض شيء، فشفّره في الـ tests أو **lint (الفحص)** أو الـ permissions أو الـ hooks أو **continuous integration (التكامل المستمر)**.

## CLAUDE.md

`CLAUDE.md` هو **main human-written project instruction file (ملف تعليمات المشروع الرئيسي الذي يكتبه الإنسان)**. ويمكن أن يسكن في **repository root (جذر المستودع)** أو تحت `.claude/`. ويمكن أن تسكن **user-level instructions (التعليمات على مستوى المستخدم)** في `~/.claude/CLAUDE.md`.

استخدم `CLAUDE.md` لـ**durable project guidance (الإرشاد الدائم بالمشروع)**:

```markdown
# Project Instructions

- Use Bun for package management.
- Run `bun run lint` and the closest test before reporting completion.
- Do not edit generated files directly.
```

أبقِه قصيرًا. واربط بـ**deeper documentation (توثيق أعمق)** بدلًا من تحويل الملف إلى **manual (دليل)**.

لا تعتمد على **local-only memory (ذاكرة محلية فقط)** لـ**shared project policy (سياسة مشروع مشتركة)**. وإذا احتاج **next person (الشخص التالي)** إلى التعليمة، فضعها في **versioned file (ملف مُصدَّر بإصدارات)**.

## Imports and AGENTS.md (الاستيراد و AGENTS.md)

يدعم Claude Code **imports (الاستيراد)** بمراجع `@path`. واعتبارًا من **current documentation (التوثيق الحالي)**، لا يقرأ Claude Code ملف [`AGENTS.md`](https://agents.md/) مباشرةً. وإذا استخدم repository `AGENTS.md`، فأنشئ `CLAUDE.md` يستورده:

```markdown
@AGENTS.md
```

يحافظ ذلك على **one shared instruction source (مصدر تعليمات مشترك واحد)** دون التظاهر بأن كل agent يكتشف الملفات بالطريقة نفسها.

## .claude/rules

**Rules (القواعد)** في `.claude/rules/*.md` مفيدة لـ**scoped context (السياق المُنطَّق)**. ويمكن أن تتضمن **frontmatter (ترويسة)** مثل `paths` كي ترتبط القاعدة بالملفات ذات الصلة.

استخدم الـ rules لـ**constraints (القيود)**:

```markdown
---
paths:
  - 'src/routes/api/**/*.ts'
---

API routes must validate input at the boundary and return the shared error
shape.
```

## Skills versus rules (المهارات مقابل القواعد)

استخدم **skills (المهارات)** لـ**task-specific workflows (سير العمل الخاص بمهمة)**. وإذا كانت التعليمة لها **phases (مراحل)** و**scripts (سكربتات)** و**references (مراجع)** و**assets (موجودات)**، فالأرجح أن موضعها `.claude/skills/<name>/SKILL.md` لا rule.

الـ rules تُشكّل **session (الجلسة)**. والـ skills تشغّل workflow.

## Auto memory (الذاكرة التلقائية)

الـ auto memory يكتبها Claude وقد تساعد في نقل **preferences (التفضيلات)** إلى الأمام، لكن ينبغي ألا تصير المكان الوحيد الذي يسكن فيه **important project behavior (سلوك مشروع مهم)**. وإذا التقطت auto memory **real team decision (قرارًا حقيقيًا للفريق)**، فانقل ذلك القرار إلى versioned file.
