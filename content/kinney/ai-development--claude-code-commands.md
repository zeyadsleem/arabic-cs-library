---
title: "أوامر Claude Code ومهاراته"
lang: ar
source: "https://stevekinney.com/courses/ai-development/claude-code-commands"
---

صارت [Claude Code Skills](https://code.claude.com/docs/en/skills) هي الطريقة الأساسية لـ**packaging (تغليف)** سير العمل القابل لإعادة الاستخدام. لا تزال **custom commands (الأوامر المخصّصة)** في `.claude/commands/*.md` تعمل، لكن سير العمل الجديد **substantial (الجوهري)** ينبغي أن يصير skill في العادة.

## What changed (ما الذي تغيّر)

غالبًا ما علّمت **older lessons (الدروس الأقدم)** الـ custom commands كـ**main extension point (نقطة التوسيع الرئيسية)**:

```
.claude/commands/review.md
```

لا يزال ذلك ينشئ **slash command (أمر شرطة مائلة)**. أما الـ **modern shape (الشكل الحديث)** فهو:

```
.claude/skills/code-review/
  SKILL.md
```

تستطيع الـ skills أن تتضمن الـ **frontmatter (الترويسة)** والـ instructions والـ scripts والـ references والـ assets و**allowed tools (الأدوات المسموح بها)** و**disallowed tools (الأدوات الممنوعة)** و**model preferences (تفضيلات النموذج)** والـ effort والـ hooks و**agent configuration (تهيئة الوكيل)**. وهذا يجعلها أفضل لسير العمل الذي يحتاج أكثر من **one Markdown file (ملف Markdown واحد)**.

## When a command is still fine (متى يظل الأمر كافيًا)

استخدم `.claude/commands` لـ**tiny slash command (أمر شرطة مائلة صغير)** هو في الأغلب **prompt shortcut (اختصار لطلب)**. وإذا نما ليشمل **steps (خطوات)** أو **examples (أمثلة)** أو **tool policy (سياسة أدوات)**، فانقله إلى skill.

## Built-in skills (المهارات المدمجة)

يشحن Claude Code **bundled skills (مهارات مرفقة)** مثل **code review (مراجعة الشيفرة)** و**batching (الدفعات)** و**debugging (التشخيص)** و**loops (الحلقات)** والعمل بـ [Claude API](https://docs.anthropic.com/en/api/overview). استخدم تلك قبل كتابة نسختك الخاصة. وتستحق **custom skill (المهارة المخصّصة)** العناء عندما تكون للـ repository **local conventions (أعراف محلية)** لا يستطيع المهارة المرفقة معرفتها.

## Migration pattern (نمط الترحيل)

عند ترحيل **command (أمر)**:

1. أنشئ `.claude/skills/<name>/SKILL.md`.
2. انقل **command instructions (تعليمات الأمر)** إلى الـ skill.
3. أضف scripts أو references بدلًا من إطالة **entrypoint (نقطة الدخول)**.
4. أبقِ **slash command name (اسم أمر الشرطة المائلة)** فقط إذا كان المستخدمون يعتمدون عليه بالفعل.
5. احذف **stale command files (ملفات الأوامر البالية)** بمجرد أن تغطي الـ skill سير العمل.

لا تُبقِ **two copies (نسختين)** من التعليمات نفسها. فـ**duplicate agent instructions (تعليمات الوكيل المكرّرة)** **drift (تنحرف)** سريعًا.
