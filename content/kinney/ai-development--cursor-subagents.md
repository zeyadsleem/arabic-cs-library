---
title: "Cursor Subagents (وكلاء Cursor الفرعيون)"
lang: ar
source: "https://stevekinney.com/courses/ai-development/cursor-subagents"
---

[الوكلاء الفرعيون في Cursor](https://cursor.com/docs/subagents) وكلاء متخصصون لهم سياقهم الخاص. ويستطيعون العمل في المحرّر وواجهة سطر الأوامر ووكلاء السحابة.

القيمة في العزل. يستطيع وكيل فرعي فحص شاغل واحد بعمق دون أن يلوّث سياق الوكيل الرئيسي بكل تفصيل وسيط.

## Built-In Subagents (الوكلاء الفرعيون المدمجون)

يتضمن Cursor وكلاء فرعيين مدمجين مثل Explore و Bash و Browser. وهم مفيدون للمهام المحدودة:

- Explore: فحص مستودع أو فضاء تصميم.
- Bash: تشغيل تحقيق كثيف الطرفية.
- Browser: فحص سلوك الويب أو التطبيق.

استخدمهم عندما يطابق شكل المهمة الأداة. لا تجزّأ العمل فقط لكي يبدو الطلب متطورًا.

## Custom Subagents (الوكلاء الفرعيون المخصّصون)

يسكن الوكلاء الفرعيون المخصّصون في `.cursor/agents/`:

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

يدعم Cursor أيضًا تعريفات وكلاء متوافقة من `.claude/agents` و`.codex/agents`، وهو مفيد في المستودعات المختلطة الوكلاء.

## Foreground and Background Work (العمل الأمامي والخلفي)

يمنع الوكيل الفرعي الأمامي المهمة الرئيسية حتى يعيد. ويستطيع الوكيل الفرعي في الخلفية المواصلة بينما يتقدّم الوكيل الرئيسي. والعمل في الخلفية مفيد للبحث المستقل، لكنه يحتاج صيغة إعادة حادة:

```
Return only: findings, file references, and whether the main task should stop.
```

دون عقد إعادة، كثيرًا ما ينشئ العمل المتوازٍ سياقًا أكثر مما ينشئ قيمة.

## When Not to Use a Subagent (متى لا تستخدم وكيلًا فرعيًا)

لا تستخدم الوكلاء الفرعيين للتعديلات الصغيرة أو إصلاحات الملف الواحد أو المهام التي يحتاج فيها مطوّر واحد إلى إبقاء النموذج الذهني كله أمامه. فالوكلاء الفرعيون وسيلة لتخفيف ضغط السياق، لا وسيلة للتهرب من التفكير.
