---
title: "خطّافات Claude Code"
lang: ar
source: "https://stevekinney.com/courses/ai-development/claude-code-hooks"
---

ألجأ إلى [Claude Code hooks](https://code.claude.com/docs/en/hooks) عندما أكون قد أخبرت agent بـ**safety rule (قاعدة أمان)** واحدة مرتين وأريد أن يفرضها الـ repository في المرة الثالثة. تتيح لك الـ hooks تشغيل **command, HTTP, LLM prompt, or agent hooks (خطّافات أوامر أو HTTP أو طلبات LLM أو خطّافات وكلاء)** حول **session lifecycle (دورة حياة الجلسة)**. وهي قوية لأنها تستطيع التأثير في **tool use (استخدام الأدوات)** والـ decisions. وهذا أيضًا ما يجعلها محفوفة بالمخاطر.

## Common events (الأحداث الشائعة)

يكشف Claude Code **many hook events (أحداث خطّافات كثيرة)**، منها:

- بداية الـ session ونهايتها.
- **User prompt submission and expansion (إرسال طلب المستخدم وتوسيعه)**.
- **Pre-tool and post-tool use (الاستخدام قبل الأداة وبعدها)**.
- **Permission requests and denials (طلبات الصلاحيات ورفضها)**.
- **Tool failure (فشل الأداة)**.
- **Subagent start and stop (بدء الوكيل الفرعي وتوقفه)**.
- **Task creation and completion (إنشاء المهمة وإتمامها)**.
- **Pre-compact and post-compact (ما قبل الضغط وما بعده)**.
- **File changes (تغييرات الملفات)**.
- **Working directory changes (تغييرات دليل العمل)**.
- **Configuration changes (تغييرات التهيئة)**.

استخدم **narrowest event (أضيق حدث)** يناسب الحاجة. فـ**broad hook (الخطّاف الواسع)** الذي يُطلق عند كل **tool call (نداء أداة)** ينبغي أن يكون صغيرًا جدًا وسريعًا جدًا.

## Hook locations (مواضع الخطّافات)

يمكن أن تأتي الـ hooks من **user, project, local, managed, plugin, skill, and agent configuration (تهيئة المستخدم والمشروع والمحلي والمُدار والإضافة والمهارة والوكيل)**. وهذا يعني أن hook قد يكون **inherited (موروثًا)** من مكان غير الـ repository الذي تقرأه الآن.

وعند **diagnosing (تشخيص)** **surprising behavior (سلوك مفاجئ)**، افحص **hook sources (مصادر الخطّافات)** قبل أن تلوم الـ model.

## Good hook uses (استخدامات الخطّافات الجيدة)

**Good hooks (الخطّافات الجيدة)** **deterministic (حتمية)**:

- احجب التعديلات على الـ generated files.
- أضف **required instruction (تعليمة مطلوبة)** عند لمس **file pattern (نمط ملف)**.
- سجّل **tool use (استخدام الأدوات)** للـ local audit.
- ارفض shell commands التي تستهدف الـ production.
- شغّل **fast formatter check (فحص تنسيق سريعًا)** بعد **specific tool action (إجراء أداة محدد)**.

أما **bad hooks (الخطّافات السيئة)** فتحاول تشغيل عملية التطوير كلها بشكل **invisible (غير مرئي)**. فضع **real quality gates (بوابات الجودة الحقيقية)** في الـ scripts و**continuous integration (التكامل المستمر)**.
