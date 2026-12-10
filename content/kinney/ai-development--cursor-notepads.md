---
title: "ترحيل الدفتر (Notepads)"
lang: ar
source: "https://stevekinney.com/courses/ai-development/cursor-notepads"
---

أُهملت [Cursor Notepads](https://forum.cursor.com/t/deprecating-notepads-in-cursor/138305) من Cursor في 2025. لا تُدخل الـ **Notepads (الدفاتر)** في workflow حالي. وإذا وجدت واحدًا في دورة أقدم أو **team process (عملية فريق)** أو **personal setup (إعداد شخصي)**، فرحّل المحتوى إلى **durable source (مصدر دائم)** يطابق طريقة استخدام المعلومة.

تُبقي هذه الصفحة **old route (المسار القديم)** حيًّا لأن **external links (الروابط الخارجية)** قد لا تزال تشير هنا. والدرس الحالي هو **migration (الترحيل)**، لا الاستخدام.

## Where notepad content should go now (أين ينبغي أن يذهب محتوى الدفتر الآن)

استخدم هذا **mapping (التعيين)**:

- **Repeated behavioral guidance (الإرشاد السلوكي المتكرر)** يصير **Project Rule (قاعدة مشروع)** في `.cursor/rules/*.mdc`.
- **Multi-step workflows (سير العمل متعدد الخطوات)** يصير **Skill (مهارة)** في `.cursor/skills/<name>/SKILL.md`.
- **Personal preferences (التفضيلات الشخصية)** التي لا ينبغي أن تسكن في الـ repository تصير **Cursor Memories (ذكريات Cursor)** أو **User Rules (قواعد مستخدم)**.
- **Long explanations (الشروح الطويلة)** و**architecture notes (ملاحظات المعمارية)** و**onboarding material (مواد الإعداد)** تصير ملفات Markdown عادية في الـ repository.
- **Team-wide policy (سياسة الفريق بأكملها)** تنتمي إلى **Team Rules (قواعد الفريق)** أو **repository-owned documentation (توثيق مملوك للمستودع)**.

الـ **old habit (العادة القديمة)** كانت «احزم كل ما أحتاجه لاحقًا». والـ **current habit (العادة الحالية)** ينبغي أن تكون «ضع المعلومة حيث تكون **ownership (الملكية)** والـ **review (المراجعة)** واضحتين».

## Migration example (مثال ترحيل)

قد يحتوي **old Notepad (دفتر قديم)** على هذا:

```
When editing API routes, use zod validation, return typed errors, update tests,
and run bun test:unit.
```

ينبغي أن يصير **scoped project rule (قاعدة مشروع مُنطَّقة)**:

```markdown
---
description: API route testing and validation expectations.
globs:
  - 'src/routes/api/**/*.ts'
alwaysApply: false
---

When editing API routes, validate inputs at the boundary, return the existing
typed error shape, update the closest regression test, and run the targeted unit
test command before reporting completion.
```

وإذا تضمّن الـ Notepad أيضًا **release checklist (قائمة تحقق للإصدار)**، فانقل تلك القائمة إلى skill بدلًا من إطالة الـ rule.

## What not to migrate (ما لا يجب ترحيله)

لا تحافظ على **stale Notepad content (محتوى دفتر بائد)** لمجرد أنه كان موجودًا. احذف **temporary prompts (الطلبات المؤقتة)**، و**old model recommendations (توصيات النماذج القديمة)**، والـ **copied documentation (التوثيق المنسوخ)**، والملاحظات التي لم تعد تطابق الـ repository. فترحيل **bad context (السياق السيّئ)** يمنحه مجلدًا جديدًا فقط.
