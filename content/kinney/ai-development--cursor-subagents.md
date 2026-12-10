---
title: "وكلاء Cursor الفرعيون"
lang: ar
source: "https://stevekinney.com/courses/ai-development/cursor-subagents"
---

[Cursor subagents](https://cursor.com/docs/subagents) **specialized agents (وكلاء متخصصون)** لهم **own context (سياقهم الخاص)**. ويستطيعون العمل في المحرّر وواجهة سطر الأوامر و**Cloud Agents (وكلاء السحابة)**.

القيمة في **isolation (العزل)**. يستطيع **subagent (وكيل فرعي)** فحص **one concern (شاغل واحد)** بعمق دون أن يلوّث سياق **main agent (الوكيل الرئيسي)** بكل **intermediate detail (تفصيل وسيط)**.

## Built-in subagents (الوكلاء الفرعيون المدمجون)

يتضمن Cursor **built-in subagents (وكلاء فرعيين مدمجين)** مثل Explore و Bash و Browser. وهم مفيدون لـ**bounded tasks (المهام المحدودة)**:

- Explore: فحص repository أو **design space (فضاء تصميم)**.
- Bash: تشغيل **terminal-heavy investigation (تحقيق كثيف الطرفية)**.
- Browser: فحص سلوك الويب أو التطبيق.

استخدمهم عندما يطابق **task shape (شكل المهمة)** الأداة. لا تجزّأ العمل فقط لكي يبدو الـ prompt **sophisticated (متطورًا)**.

## Custom subagents (الوكلاء الفرعيون المخصّصون)

يسكن **custom subagents (الوكلاء الفرعيون المخصّصون)** في `.cursor/agents/`:

```markdown
---
name: test-auditor
description: Find missing regression coverage for a described bug.
model: auto
readonly: true
---

Inspect the changed files and closest tests. Report missing coverage with file
references. Do not edit files.
```

يدعم Cursor أيضًا **compatible agent definitions (تعريفات وكلاء متوافقة)** من `.claude/agents` و`.codex/agents`، وهو مفيد في **mixed-agent repositories (المستودعات المختلطة الوكلاء)**.

## Foreground and background work (العمل الأمامي والخلفي)

يمنع الـ **foreground subagent (الوكيل الفرعي الأمامي)** الـ **main task (المهمة الرئيسية)** حتى يعيد. ويستطيع الـ **background subagent (الوكيل الفرعي في الخلفية)** المواصلة بينما يتقدّم الـ main agent. والعمل في الخلفية مفيد لـ**independent research (البحث المستقل)**، لكنه يحتاج **crisp return format (صيغة إعادة حادة)**:

```
Return only: findings, file references, and whether the main task should stop.
```

دون **return contract (عقد إعادة)**، كثيرًا ما ينشئ **parallel work (العمل المتوازٍ)** سياقًا أكثر مما ينشئ قيمة.

## When not to use a subagent (متى لا تستخدم وكيلًا فرعيًا)

لا تستخدم الـ subagents لـ**tiny edits (التعديلات الصغيرة)** أو **single-file fixes (إصلاحات الملف الواحد)** أو المهام التي يحتاج فيها **one developer (مطوّر واحد)** إلى إبقاء **whole mental model (النموذج الذهني كله)** أمامه. فالـ subagents وسيلة لـ**reducing context pressure (تخفيف ضغط السياق)**، لا وسيلة للتهرّب من التفكير.
