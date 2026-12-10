---
title: "مهارات Cursor"
lang: ar
source: "https://stevekinney.com/courses/ai-development/cursor-skills"
---

تُغلّف [Cursor Skills](https://cursor.com/docs/skills) **reusable agent behavior (سلوك الوكيل القابل لإعادة الاستخدام)**. استخدم skill عندما يحتاج workflow إلى أكثر من **short rule (قاعدة قصيرة)**: steps، وexamples، وscripts، وreferences، وassets.

## Folder shape (شكل الدليل)

يمكن لـ**project skill (مهارة مشروع)** أن تسكن تحت `.cursor/skills`:

```
.cursor/
  skills/
    release-check/
      SKILL.md
      scripts/
      references/
      assets/
```

يفهم Cursor أيضًا الـ skills في `.agents/skills` و`.claude/skills` و`.codex/skills`. وهذه **compatibility (التوافقية)** مهمة عندما يستخدم repository أكثر من agent.

## Minimal skill (مهارة دنيا)

```markdown
---
name: release-check
description: Verify package release readiness before publishing.
---

Read the package manifest, changelog, generated exports, and test commands.
Run the documented verification commands. Stop and report the exact blocker if a
command fails.
```

أبقِ **entrypoint (نقطة الدخول)** قصيرة. ضع الأمثلة الطويلة في `references/`، والـ **reusable commands (الأوامر القابلة لإعادة الاستخدام)** في `scripts/`، والـ **visual or binary inputs (المدخلات المرئية أو الثنائية)** في `assets/`.

## Rules versus skills (القواعد مقابل المهارات)

استخدم **Rules (القواعد)** لـ**constraints (القيود)**:

```
Always add regression tests for bug fixes.
```

استخدم **Skills (المهارات)** لـ**procedures (الإجراءات)**:

```
Run the release readiness process and produce the shipping checklist.
```

إذا كانت التعليمة لها **phases (مراحل)** وملفات لفحصها و**completion signal (إشارة إتمام)**، فالأرجح أنها skill.

## Skill hygiene (نظافة المهارات)

الـ Skills **executable context (سياق قابل للتنفيذ)**. عاملها كـ**source code (شيفرة مصدر)**:

- أبقِها **versioned (مُصدَّرة بإصدارات)**.
- أبقِها صغيرة بما يكفي لـ**review (المراجعة)**.
- احذف **stale commands (الأوامر البائدة)** عندما يتغيّر الـ repository.
- اجعل verification commands صريحة.
- تجنّب نسخ **vendor documentation (توثيق المورّد)** الذي **will drift (سينحرف)**.

ينبغي أن يستطيع الـ agent تشغيل الـ workflow من **filesystem (نظام الملفات)**، لا من **memory (ذاكرة)** محادثة سابقة.
