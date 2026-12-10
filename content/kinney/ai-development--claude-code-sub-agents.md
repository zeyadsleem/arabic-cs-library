---
title: "الوكلاء الفرعيون"
lang: ar
source: "https://stevekinney.com/courses/ai-development/claude-code-sub-agents"
---

[Claude Code subagents](https://code.claude.com/docs/en/sub-agents) **agents (وكلاء)** لهم **own context (سياقهم)** وأدواتهم و**model (نموذجهم)** وصلاحياتهم و**optional memory (ذاكرتهم الاختيارية)** الخاصة. وهم مفيدون عندما يمكن **isolate (عزل)** جزء من الـ task عن **main conversation (المحادثة الرئيسية)**.

أستخدمهم عندما يجعل الـ **isolation (العزل)** الـ **main thread (الخيط الرئيسي)** أبسط، لا عندما أريد أن تبدو الـ task أكثر تقدّمًا مما هي عليه.

## Built-in agents (الوكلاء المدمجون)

يتضمن Claude Code **built-in agents (وكلاء مدمجين)** مثل Explore و Plan و general-purpose. و Explore مفيد لـ**read-only investigation (التحقيق للقراءة فقط)**. و Plan مفيد لـ**design (التصميم)**. ويستطيع وكيل general-purpose تولّي عمل أوسع عندما تحتاج **helper (مساعدًا)** له **tool access (وصول إلى الأدوات)**.

اختر الـ agent حسب **job (المهمة)** لا حسب **novelty (الجِدّة)**.

## Custom agents (الوكلاء المخصّصون)

يمكن أن يسكن **project agents (وكلاء المشروع)** في `.claude/agents/`:

```markdown
---
name: regression-finder
description: Find the closest missing regression test for a described bug.
tools:
  - Read
  - Grep
  - Glob
model: sonnet
permissionMode: plan
---

Inspect the changed files and closest tests. Return missing coverage with file
references. Do not edit files.
```

ويمكن أن تتحكم **agent frontmatter (ترويسة الوكيل)** أيضًا بـ**disallowed tools (الأدوات الممنوعة)** و**MCP servers (خوادم MCP)** والـ hooks و**maximum turns (الحد الأقصى للأدوار)** والـ skills والـ effort و**background behavior (السلوك في الخلفية)** والـ isolation.

## Background subagents (الوكلاء الفرعيون في الخلفية)

الـ **background subagents (الوكلاء الفرعيون في الخلفية)** مفيدون لـ**independent research (البحث المستقل)**. ويعرض Claude Code الحالي **background subagent permission prompts (طلبات صلاحيات الوكلاء الفرعيين في الخلفية)** في الـ **main session (الجلسة الرئيسية)**، ما يجعل **their actions (أفعالهم)** أسهل في التدقيق.

أعطِ **background agents (وكلاء الخلفية)** **tight return contract (عقد إعادة صارمًا)**:

```
Return only confirmed findings, file references, and whether the main task
should stop.
```

## Agent memory (ذاكرة الوكيل)

يستطيع الـ subagents الاحتفاظ بـ**memory (ذاكرة)**. استخدم ذلك لـ**repeated specialist behavior (السلوك المتخصص المتكرر)**، لا لـ**facts (الحقائق)** التي ينبغي إيداعها في الـ repository. وإذا أثّرت الـ memory في الـ **correctness (الصحة)** مستقبلًا، فانقلها إلى rule أو skill أو test أو **documentation file (ملف توثيق)**.
