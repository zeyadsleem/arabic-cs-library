---
title: "Notepads Migration (ترحيل الدفتر)"
lang: ar
source: "https://stevekinney.com/courses/ai-development/cursor-notepads"
---

أُهملت [دفاتر Cursor](https://forum.cursor.com/t/deprecating-notepads-in-cursor/138305) من Cursor في 2025. لا تُدخل الدفاتر في سير عمل حالي. وإذا وجدت واحدًا في دورة أقدم أو عملية فريق أو إعداد شخصي، فرحّل المحتوى إلى مصدر دائم يطابق طريقة استخدام المعلومة.

تُبقي هذه الصفحة المسار القديم حيًّا لأن الروابط الخارجية قد لا تزال تشير هنا. والدرس الحالي هو الترحيل، لا الاستخدام.

## Where Notepad Content Should Go Now (أين ينبغي أن يذهب محتوى الدفتر الآن)

استخدم هذا التعيين:

- الإرشاد السلوكي المتكرر يصير قاعدة مشروع في `.cursor/rules/*.mdc`.
- سير العمل متعدد الخطوات يصير مهارة في `.cursor/skills/<name>/SKILL.md`.
- التفضيلات الشخصية التي لا ينبغي أن تسكن في المستودع تصير ذكريات Cursor أو قواعد مستخدم.
- الشروح الطويلة وملاحظات المعمارية ومواد الإعداد تصير ملفات Markdown عادية في المستودع.
- سياسة الفريق بأكملها تنتمي إلى قواعد الفريق أو توثيق مملوك للمستودع.

العادة القديمة كانت «احزم كل ما أحتاجه لاحقًا». والعادة الحالية ينبغي أن تكون «ضع المعلومة حيث تكون الملكية والمراجعة واضحتين».

## Migration Example (مثال ترحيل)

قد يحتوي دفتر قديم على هذا:

```
When editing API routes, use zod validation, return typed errors, update tests,
and run bun test:unit.
```

ينبغي أن يصير قاعدة مشروع مُنطَّقة:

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

وإذا تضمّن الدفتر أيضًا قائمة تحقق للإصدار، فانقل تلك القائمة إلى مهارة بدلًا من إطالة القاعدة.

## What Not to Migrate (ما لا يجب ترحيله)

لا تحافظ على محتوى دفتر بائد لمجرد أنه كان موجودًا. احذف الطلبات المؤقتة، وتوصيات النماذج القديمة، والتوثيق المنسوخ، والملاحظات التي لم تعد تطابق المستودع. فترحيل السياق السيّئ يمنحه مجلدًا جديدًا فقط.
