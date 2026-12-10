---
title: "Bugbot والمراجعة الأمنية"
lang: ar
source: "https://stevekinney.com/courses/ai-development/cursor-bugbot-and-security-review"
---

يضيف [Cursor Bugbot](https://cursor.com/docs/bugbot) و[Cursor Security Agents](https://cursor.com/docs/security-agent) **automated review surfaces (أسطح مراجعة آلية)** حول **code changes (تغييرات الشيفرة)**. وهي مفيدة لأنها تنظر إلى الـ diff بـ**different set of eyes (عينين مختلفتين)**. لكنها ليست بديلًا عن **ownership (الملكية)**.

## Bugbot

يراجع Bugbot الـ changes ويشير إلى **likely defects (العيوب المحتملة)**. استخدمه كـ**second reviewer (مراجع ثانٍ)** لـ**pull requests (طلبات السحب)**، خصوصًا عندما يمسّ **change (تغيير)** **edge cases (حالات حافة)** أو **error handling (معالجة أخطاء)** أو **cross-file behavior (سلوكًا بين الملفات)**.

**Bugbot follow-up (المتابعة مع Bugbot)** الجيدة تطلب **evidence (دليلًا)**:

```
For each Bugbot finding, verify whether the issue is real by reading the changed
code and the closest tests. Fix only confirmed issues. If a finding is invalid,
explain why with file references.
```

لا تقبل **bot finding (نتيجة روبوت)** بشكل أعمى. ولا تتجاهلها بشكل أعمى أيضًا.

## Security review (المراجعة الأمنية)

يركّز Security Agents على **risk (المخاطر)**: **secrets (الأسرار)**، و**authorization (التفويض)**، و**injection (الحقن)**، و**dependency surface (سطح الاعتماديات)**، و**dangerous commands (الأوامر الخطيرة)**، وما شابه. وهم أكثر قيمة عندما يسمّي الـ prompt **threat model (نموذج التهديد)**:

```
Review this pull request for authorization bypasses and secret exposure.
Ignore style issues. Cite exact files and propose the smallest fix for confirmed
security issues.
```

## Security and MCP (الأمان و MCP)

يمكن أن تكشف **MCP servers (خوادم MCP)** أدوات وبيانات قوية. وينبغي أن يعامل **review agent (وكيل المراجعة)** **MCP configuration (تهيئة MCP)** كجزء من **application surface (سطح التطبيق)**، لا كزينة للمحرّر. ابحث عن **untrusted servers (خوادم غير موثوقة)**، و**broad permissions (صلاحيات واسعة)**، و**environment variable leaks (تسرّبات متغيّرات البيئة)**، وأدوات تستطيع الكتابة إلى **external systems (أنظمة خارجية)**.

## Merge discipline (انضباط الدمج)

**Automated review output (مخرَج المراجعة الآلية)** هو **input (مُدخَل)**. ويبقى **merge decision (قرار الدمج)** لإنسان. وقبل الدمج، تأكد من حلّ **findings (الملاحظات)**، ونجاح **tests (الاختبارات)**، وأن **final diff (الفرق النهائي)** مفهوم دون **bot conversation (محادثة الروبوت)**.
