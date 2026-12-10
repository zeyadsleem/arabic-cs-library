---
title: "الضغط (Compaction)"
lang: ar
source: "https://stevekinney.com/courses/ai-development/claude-code-compaction"
---

عندما تطول جلسة [Claude Code](https://code.claude.com/docs/en/overview) إلى حدّ لا يتذكّر فيه أحد أي **decision (قرار)** كان مهمًا، يبدأ الـ **compaction (الضغط)** يبدو جاذبًا. فهو يلخّص الـ session كي يستمر العمل بـ**less context (سياق أقل)**. وهذا يساعد، لكنه يبقى **compression (ضغطًا)**. وقد تضيع التفاصيل.

## What to preserve before compacting (ما يجب الحفاظ عليه قبل الضغط)

قبل أن تُضغط **long task (مهمة طويلة)**، تأكد من أن **important state (الحالة المهمة)** موجودة في **filesystem (نظام الملفات)**:

- الـ **plan (الخطة)** مكتوبة في ملف أو منعكسة في الـ tests.
- **branch diff (فرق الفرع)** متماسك.
- **verification commands (أوامر التحقق)** معروفة.
- **blockers (العوائق)** موثّقة مع **command output (مخرَج الأوامر)**.
- الـ **decisions** مسجّلة في `CLAUDE.md` أو الـ rules أو الـ skills أو **project documentation (توثيق المشروع)** حين تحتاج إلى البقاء.

وإذا احتاجت **future session (جلسة مستقبلية)** إلى تذكّر **subtle decision (قرار دقيق)**، فضع ذلك القرار في ملف قبل الـ compaction.

## Manual compaction (الضغط اليدوي)

استخدم الـ compaction عندما تظل الـ session على الهدف نفسه لكن الـ context يصير **noisy (مشوّشًا)**. وبعد الـ compaction، اطلب من Claude أن **restate (يعيد بيان)**:

```
Restate the goal, files changed, remaining tasks, and verification commands.
Do not edit files.
```

وقارن تلك الإجابة بـ `git diff` و**task plan (خطة المهمة)** قبل المتابعة.

## Hooks around compaction (الخطّافات حول الضغط)

يكشف Claude Code **hook events (أحداث خطّافات)** حول الـ compaction. استخدمها **sparingly (باعتدال)** لـ**auditing (التدقيق)** أو الحفاظ على الحالة، لا لإخفاء **critical project state (حالة مشروع حساسة)** في **invisible automation (أتمتة غير مرئية)**.

## Large context is not a replacement (السياق الكبير ليس بديلًا)

قد تقلّل **large-context model aliases (أسماء النماذج ذات السياق الكبير)** مثل [`sonnet[1m]`](https://code.claude.com/docs/en/model-config) و[`opus[1m]`](https://code.claude.com/docs/en/model-config) الحاجة إلى الـ compaction، لكنها لا تلغي الحاجة إلى **clean task state (حالة مهمة نظيفة)**. فـ**a million tokens (مليون رمز)** من **unclear conversation (محادثة غير واضحة)** يبقى غير واضح.
