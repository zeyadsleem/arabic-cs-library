---
title: "التكامل مع GitHub Actions"
lang: ar
source: "https://stevekinney.com/courses/ai-development/integrating-with-github-actions"
---

يستطيع [Claude Code GitHub Actions](https://code.claude.com/docs/en/github-actions) و[Cursor](https://cursor.com/docs/integrations/github) إدخال الوكلاء في **workflows (سير عمل)** [GitHub](https://github.com/). والنمط الشائع بسيط: يمنح **event or comment (حدث أو تعليق)** الوكيل **bounded task (مهمة محدودة النطاق)**، ثم يعود الوكيل بالتقرير عبر **pull request or comment (طلب سحب أو تعليق)**.

## GitHub Actions integration (التكامل مع إجراءات GitHub Actions في Claude Code)

تُبنى إجراءات GitHub Actions في Claude Code على [Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview). ويستخدم سير العمل الحالي [`@anthropics/claude-code-action@v1`](https://github.com/anthropics/claude-code-action)، و`prompt`، و`claude_args` الاختياري. ولا ينبغي نسخ أنماط `mode` التجريبية القديمة إلى دروس جديدة.

استخدم `/install-github-app` لـ**guided setup (الإعداد الموجّه)** عندما يكون ذلك ممكنًا. وفي **manual setup (الإعداد اليدوي)**، أبقِ مفتاح Anthropic API في GitHub Secrets وحدّد **repository permissions (صلاحيات المستودع)** بضيق.

## Cursor review and automation (مراجعة Cursor والأتمتة)

يستطيع Cursor المشاركة في GitHub عبر **Cloud Agents (الوكلاء السحابيين)** و**automations (الأتمتات)** وBugbot و**Security Agents (وكلاء الأمان)**. ويمكن أن تشمل **GitHub triggers (محفّزات GitHub)** تعليقات القضايا، وتعليقات مراجعة طلبات السحب، والمراجعات المُرسَلة، وتحديثات خيوط المراجعة، واكتمال تشغيل سير العمل.

استخدم هذه التكاملات للأعمال محدودة النطاق:

```
When CI fails, inspect the failing job. Open a pull request only if the fix is
confined to test configuration. Otherwise, comment with the diagnosis and the
failing command.
```

## Security boundaries (حدود الأمان)

تحتاج سير عمل الوكلاء في GitHub إلى عناية خاصة:

- لا تعرّض **broad secrets (أسرارًا واسعة)** لسير عمل طلبات السحب القادمة من **forks (التفريعات)**.
- أبقِ **write permissions (صلاحيات الكتابة)** ضيقة.
- اشترط **human review (مراجعة بشرية)** لطلبات السحب المُولَّدة.
- عامل خوادم MCP والأدوات الخارجية كجزء من **trusted computing base (قاعدة الحوسبة الموثوقة)** لسير العمل.
- **Pin (ثبّت)** إصدارات الإجراءات (actions) وفقًا لسياسة الأمان في المستودع.

## Completion criteria (معايير الإكمال)

لا يُعدّ طلب السحب المدعوم بالوكيل منتهيًا عندما ينشر **bot (الروبوت)** تعليقًا، بل يكون منتهيًا عندما يُراجَع **diff (الفرق)**، وتُحلّ التعليقات، ويصبح **continuous integration (التكامل المستمر)** أخضر، ويظل الفرع يُدمج بسلاسة مع **base branch (الفرع الأساسي)**.
