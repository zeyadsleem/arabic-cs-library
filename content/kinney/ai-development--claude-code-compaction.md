---
title: "Compacting [الضغط (Compaction)]"
lang: ar
source: "https://stevekinney.com/courses/ai-development/claude-code-compaction"
---

عندما تطول جلسة [Claude Code](https://code.claude.com/docs/en/overview) إلى حدّ لا يتذكّر فيه أحد أي قرار كان مهمًا، يبدأ الضغط يبدو جاذبًا. فهو يلخّص الجلسة كي يستمر العمل بسياق أقل. وهذا يساعد، لكنه يبقى ضغطًا. وقد تضيع التفاصيل.

## What to Preserve Before Compacting (ما يجب الحفاظ عليه قبل الضغط)

قبل أن تُضغط مهمة طويلة، تأكد من أن الحالة المهمة موجودة في نظام الملفات:

- الخطة مكتوبة في ملف أو منعكسة في الاختبارات.
- فرق الفرع متماسك.
- أوامر التحقق معروفة.
- العوائق موثّقة مع مخرَج الأوامر.
- القرارات مسجّلة في `CLAUDE.md` أو القواعد أو المهارات أو توثيق المشروع حين تحتاج إلى البقاء.

وإذا احتاجت جلسة مستقبلية إلى تذكّر قرار دقيق، فضع ذلك القرار في ملف قبل الضغط.

## Manual Compaction (الضغط اليدوي)

استخدم الضغط عندما تظل الجلسة على الهدف نفسه لكن السياق يصير مشوّشًا. وبعد الضغط، اطلب من Claude أن يعيد بيان:

```
Restate the goal, files changed, remaining tasks, and verification commands.
Do not edit files.
```

وقارن تلك الإجابة بـ `git diff` وخطة المهمة قبل المتابعة.

## Hooks Around Compaction (الخطّافات حول الضغط)

يكشف Claude Code أحداث خطّافات حول الضغط. استخدمها باعتدال للتدقيق أو الحفاظ على الحالة، لا لإخفاء حالة مشروع حساسة في أتمتة غير مرئية.

## Large Context Is Not a Replacement (السياق الكبير ليس بديلًا)

قد تقلّل أسماء النماذج ذات السياق الكبير مثل [`sonnet[1m]`](https://code.claude.com/docs/en/model-config) و[`opus[1m]`](https://code.claude.com/docs/en/model-config) الحاجة إلى الضغط، لكنها لا تلغي الحاجة إلى حالة مهمة نظيفة. فمليون رمز من محادثة غير واضحة يبقى غير واضح.
