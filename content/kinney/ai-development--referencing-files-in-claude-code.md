---
title: "الإشارة إلى الملفات"
lang: ar
source: "https://stevekinney.com/courses/ai-development/referencing-files-in-claude-code"
---

يستطيع [Claude Code](https://code.claude.com/docs/en/overview) البحث في الـ repository، لكن **explicit file references (الإشارات الصريحة إلى الملفات)** ما زالت مفيدة؛ فهي تخبر Claude أي الملفات تحدّد الـ **correctness (الصواب)**، لا مجرد أي الملفات تصادف وجودها قريبًا.

## Use @path references (استخدم إشارات @path)

استخدم `@` للإشارة إلى الـ files والـ **directories (المجلدات)**:

```
Read @src/lib/server/invitations.ts and
@src/lib/server/invitations.test.ts. Add the missing expired-token regression
test before editing production code.
```

واستخدم الـ directories عندما يهمّ **pattern (النمط)**:

```
Inspect @src/routes/api/ for existing error response conventions.
```

لا تُرفق الـ repository بأكمله حين يكفي **two files (ملفان)** و**one test (اختبار واحد)** لتحديد الـ task.

## Imports in memory files (الاستيرادات في ملفات الذاكرة)

يستطيع `CLAUDE.md` استيراد ملفات أخرى بـ**@path references (إشارات @path)**:

```markdown
@AGENTS.md
@docs/testing.md
```

استخدم الـ imports لإبقاء **shared instructions (التعليمات المشتركة)** في مكان واحد. ولا تكرّر **long guidance (الإرشادات الطويلة)** عبر `CLAUDE.md` والـ rules والـ skills.

## Images and non-code context (الصور والسياق غير البرمجي)

يستطيع Claude Code العمل بالصور و**other context (سياق آخر)** عندما يدعم **tool surface (سطح الأداة)** ذلك. استخدم ذلك لـ**user interface bugs (علل واجهة المستخدم)** و**diagrams (المخططات)** و**visual regression work (أعمال الانحدار البصري)**، لكن اربط الـ request دائمًا بالـ files والـ verification:

```
Compare this screenshot to @src/lib/components/checkout-form.svelte.
Fix the spacing regression and run the component test.
```

## Ask for citations (اطلب الاستشهادات)

في **investigation work (أعمال التحقيق)**، اشترط **file references (إشارات الملفات)**:

```
Explain where billing webhooks are handled. Cite the files and functions you
used. Do not edit files.
```

وإذا لم تستطع الإجابة الاستشهاد بالـ **relevant files (الملفات المعنية)**، فالخطوة التالية هي **more context (مزيد من السياق)** لا **implementation (التنفيذ)**.
