---
title: "إدارة الجلسات"
lang: ar
source: "https://stevekinney.com/courses/ai-development/claude-code-session-management"
---

جلسات [Claude Code](https://code.claude.com/docs/en/overview) هي **working memory (ذاكرة عمل)** زائد **tool state (حالة الأدوات)**. عاملها كمفيدة لكن مؤقتة. فـ**durable project knowledge (المعرفة الدائمة بالمشروع)** تنتمي إلى ملفات مثل `CLAUDE.md` و`.claude/rules/*.md` والـ skills والـ tests والـ scripts.

## Start with orientation (ابدأ بالاستكشاف)

لـrepository جديد، ابدأ بـ**read-only request (طلب للقراءة فقط)**:

```
Read this repository and summarize the build, test, lint, and release commands.
Do not edit files. Cite the files you used.
```

يمنحك ذلك **quick signal (إشارة سريعة)** إلى ما إذا كان Claude يفهم **project shape (شكل المشروع)**. وإذا اختلق أوامر، فأصلح الـ context قبل أن تطلب منه تغيير الشيفرة.

## Keep sessions bounded (أبقِ الجلسات محدودة)

تتراكم **assumptions (الافتراضات)** في **long sessions (الجلسات الطويلة)**. وعندما تتغيّر الـ task، ابدأ **new session (جلسة جديدة)** أو **compact (اضغطها)** عن قصد. فـ**good session (الجلسة الجيدة)** لها **one goal (هدف واحد)** و**one verification path (مسار تحقق واحد)** و**one final diff (فرق نهائي واحد)**.

استخدم **continuation (المتابعة)** عندما تكون داخل الهدف نفسه. وابدأ من جديد عندما تغيّر الأهداف، أو تراجع **unrelated code (شيفرة غير ذات صلة)**، أو تنتقل بين **repositories (المستودعات)**.

## Surfaces (الأسطح)

Claude Code متاح في أماكن أكثر من الـ terminal: **IDE integrations (تكاملات بيئات التطوير)**، و**desktop (سطح المكتب)**، و**web (الويب)**، و**remote control workflows (سير عمل التحكم عن بعد)**، و**automation surfaces (أسطح الأتمتة)**. والـ **principle (المبدأ)** نفسه ينطبق في كل مكان: قد تساعدك الجلسة في العمل، لكن ملفات الـ repository يجب أن تبقى **source of truth (مصدر الحقيقة)**.

## Session handoff (تسليم الجلسة) {#session-handoff}

عندما تسلّم عملًا بين Claude Code وأداة أخرى، لخّص **filesystem state (حالة نظام الملفات)** لا المحادثة:

```bash
git status --short
git diff --stat
git diff
```

ينبغي أن تستطيع **next tool (الأداة التالية)** المتابعة من الفرع والـ tests والـ files. وإذا احتاجت إلى **chat transcript (نصّ المحادثة)** لفهم الـ correctness، فالعمل غير **packaged (مُحزَّم)** جيدًا بعد.
