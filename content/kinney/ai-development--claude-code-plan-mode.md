---
title: "وضع الخطة"
lang: ar
source: "https://stevekinney.com/courses/ai-development/claude-code-plan-mode"
---

**Plan mode (وضع الخطة)** في [Claude Code](https://code.claude.com/docs/en/permissions) هو **permission boundary (حدّ صلاحيات)**. فهو يتيح لـ Claude الفحص والاستدلال دون تعديل الـ files فورًا.

استخدمه عندما تكون الـ task **unclear (غير واضحة)** أو **risky (محفوفة بالمخاطر)** أو **broad (واسعة)**.

## What plan mode should produce (ما ينبغي أن ينتجه وضع الخطة)

تتضمن الـ **plan (الخطة)** المفيدة:

- الـ **files** التي فحصها Claude.
- **implementation options (خيارات التنفيذ)**.
- **chosen path (المسار المختار)** وسبب كونه الأصغر.
- الـ **files** المتوقع تغيّرها.
- **verification commands (أوامر التحقق)**.
- **stop conditions (شروط التوقف)**.

الـ **prompt (الطلب)**:

```
Enter plan mode. Research the smallest safe way to add refresh-token rotation.
Compare at most two implementation paths. Do not edit files.
```

## Approving the plan (الموافقة على الخطة)

قبل الانتقال من الـ **planning (التخطيط)** إلى الـ **implementation (التنفيذ)**، تحقّق من **file list (قائمة الملفات)** و**verification command (أمر التحقق)**. وإذا كان أحدهما **missing (مفقودًا)**، فالـ plan غير **ready (جاهزة)**.

**good handoff (تسليم جيد)**:

```
Implement option B only. Write the regression test first. Run the targeted test
and bun run lint. Stop on unrelated failures.
```

## Plan mode versus Opus plan (وضع الخطة مقابل خطة Opus)

تتحكم الـ plan mode بالـ **permissions (الصلاحيات)**. أما `opusplan` فيتحكم بـ**model routing (توجيه النموذج)**. وهما يجتمعان جيدًا للمهام المعقّدة، لكنهما يحلّان **different problems (مشكلتين مختلفتين)**. فـplan mode يقول «لا تعدّل بعد». و`opusplan` يقول «استخدم **stronger model (نموذجًا أقوى)** للـ planning».
