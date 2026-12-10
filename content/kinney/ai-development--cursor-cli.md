---
title: "واجهة سطر أوامر Cursor"
lang: ar
source: "https://stevekinney.com/courses/ai-development/cursor-cli"
---

تستخدم [Cursor’s command line interface](https://cursor.com/docs/cli/overview) الأمر `agent`. وهي مفيدة عندما تنتمي الـ task إلى الـ **terminal (الطرفية)** أو عندما تريد **scriptable agent surface (سطح وكيل قابلًا للبرمجة النصية)**.

## Interactive sessions (الجلسات التفاعلية)

شغّل `agent` داخل repository:

```bash
agent
```

تدعم **terminal interface (واجهة الطرفية)** أوضاع Agent و Plan و Ask. وتستطيع **resume sessions (استئناف الجلسات)**، و**continue the latest session (متابعة أحدث جلسة)**، و**hand work to the cloud (تسليم العمل إلى السحابة)** عندما تسبق **agent request (طلب الوكيل)** بـ `&`:

```bash
& refactor the auth module
```

من **session commands (أوامر الجلسة)** المفيدة:

```bash
agent ls
agent resume
agent --continue
```

## Print mode (وضع الطباعة)

يشغّل [print mode](https://cursor.com/docs/cli/headless) **prompt (طلبًا)** ثم يخرج:

```bash
agent -p "Summarize the staged diff and list test gaps."
```

بشكل افتراضي، الـ print mode هو الأكثر أمانًا لـ**read-only work (العمل للقراءة فقط)**. وإذا سمحت بـ**file modification (تعديل الملفات)**، فافعل ذلك صراحةً بـ**documented flags (الأعلام الموثّقة)** وداخل **clean working tree (شجرة عمل نظيفة)** فقط.

## Automation pattern (نمط الأتمتة)

استخدم الـ print mode لـ**narrow checks (فحوص ضيقة)**:

```bash
agent -p "Review this diff for missing tests. Output only findings with file paths."
```

لا تبنِ **hidden release systems (أنظمة إصدار خفية)** من **agent prompts (طلبات الوكيل)**. وإذا وجب أن تعمل **step (خطوة)** دائمًا، فضعها في script أو **continuous integration (تكامل مستمر)**. واستخدم الـ agent للاستدلال على النتيجة.

## Local permissions still matter (الصلاحيات المحلية تبقى مهمة)

تستطيع الـ command line interface تشغيل **shell commands (أوامر الصدفة)** وتعديل الـ files. وتنطبق **approval rules (قواعد الموافقة)** نفسها كما في المحرّر: اعرف ما يُسمح للـ agent بفعله، وراجع الـ diff، وشغّل **verification command (أمر التحقق)** بنفسك قبل الـ **shipping (الشحن)**. <!-- EXC(a): noun for gerund slot -->
