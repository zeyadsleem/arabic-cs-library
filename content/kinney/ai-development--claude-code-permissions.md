---
title: "نظام صلاحيات Claude Code"
lang: ar
source: "https://stevekinney.com/courses/ai-development/claude-code-permissions"
---

تحدّد [Claude Code permissions](https://code.claude.com/docs/en/permissions) ما يستطيع الـ agent فعله دون سؤال. وهي من أهم أجزاء أي **safe setup (تهيئة آمنة)**.

## Permission outcomes (نتائج الصلاحيات)

تستطيع الـ **rules (القواعد)** أن **allow, ask, or deny (تسمح أو تسأل أو ترفض)**. والـ **deny (الرفض)** يتغلب على الـ **ask (السؤال)**، والـ ask يتغلب على الـ allow. وهذا يعني أن **broad allow rule (قاعدة سماح واسعة)** قد تظل مقيّدة بـ**narrower deny rule (قاعدة رفض أضيق)**.

وتستطيع الـ rules استهداف **tools (الأدوات)** و**parameters (الوسائط)**:

```
Bash(bun test:*)
Read(src/**)
Edit(src/**)
Agent(model:opus)
```

**Parameter-specific rules (القواعد الخاصة بوسيط معيّن)** مثل `Agent(model:opus)` هي لقواعد الرفض والسؤال، لا لـ**blanket allow rules (قواعد السماح الشاملة)**. فـ**allow rule (قاعدة سماح)** لـ**one parameter value (قيمة وسيط واحدة)** لا تثبت أن **whole tool call (نداء الأداة كله)** آمن.

استخدم **narrow rules (قواعد ضيقة)** حيث أمكن. فـ «اسمح بكل أوامر Bash» **policy (سياسة)** مختلفة تمامًا عن «اسمح بـ**targeted test command (أمر الاختبار المركّز)**».

## Permission modes (أوضاع الصلاحيات)

يدعم Claude Code **modes (أوضاعًا)** مثل:

- `default`
- `acceptEdits`
- `plan`
- `auto`
- `dontAsk`
- `bypassPermissions`

استخدم `plan` عندما تريد **research (بحثًا)** بلا تعديلات. واعتبارًا من 23 يونيو 2026، عامل `auto` كـ**research-preview mode (وضع معاينة بحثية)** وراجع سلوكه بعناية. واحفظ **bypass-style modes (الأوضاع ذات الطابع التجاوزي)** لـ**isolated environments (البيئات المعزولة)** حين تكون المخاطرة مفهومة.

## A practical team default (إعداد افتراضي عملي للفريق)

لمعظم الـ repositories:

- اسمح بـ**read-only inspection (الفحص للقراءة فقط)**.
- اسأل قبل تعديل الـ files.
- اسأل قبل تشغيل shell commands التي ليست **test or lint commands (أوامر اختبار أو فحص)**.
- ارفض **production deployment commands (أوامر النشر إلى الإنتاج)**.
- ارفض الأوامر التي تطبع **secrets (الأسرار)**.
- أبقِ **MCP write tools (أدوات الكتابة في MCP)** خلف **ask rules (قواعد السؤال)**.

ينبغي أن تطابق الـ permissions **blast radius (نطاق تأثير)** الـ repository. فلا ينبغي أن يكون لـ**personal toy project (مشروع شخصي صغير)** ولـ**payment system (منظومة مدفوعات)** الـ policy نفسها.
