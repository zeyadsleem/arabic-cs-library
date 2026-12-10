---
title: "التطوير بأدوات الذكاء الاصطناعي"
lang: ar
source: "https://stevekinney.com/courses/ai-development"
---

عندما تمنح **agent (وكيلًا)** القدرة على تعديل الـ files وتشغيل الـ commands واستدعاء خوادم [MCP](https://modelcontextprotocol.io/) وإنشاء الـ branches ومراجعة الـ changes، لم يعد الجزء الصعب هو جعله يتصرّف. بل يصير الجزء الصعب هو إبقاءه موجّهًا إلى الهدف الصحيح. والـ **core tools (الأدوات الأساسية)** الحالية هي [Cursor](https://cursor.com/) و[Claude Code](https://code.claude.com/docs/en/overview).

حُدِّث الـ **course baseline (خط الأساس للدورة)** في 23 يونيو 2026 مقابل الـ **documentation (التوثيق)** والـ **changelogs (سجلات التغيير)** الرسمية لـ Cursor و Claude Code. وستستمر الـ **model menus (قوائم النماذج)** الدقيقة والـ **pricing (الأسعار)** والـ **version numbers (أرقام الإصدارات)** في التغيّر، لذا فكل **claim (ادعاء)** يخصّ نموذجًا بعينه مؤرَّخ أو مصوغ على أنه **volatile (متغيّر)**.

ستتغيّر الـ tools. أما الـ **habits (العادات)** التي تُبقيك بعيدًا عن المتاعب فهي أكثر دوامًا:

- امنح الـ agent الـ files والـ **rules (القواعد)** والـ **verification commands (أوامر التحقّق)** التي تحدّد الـ **correctness (الصحّة)**.
- استخدم الـ rules للقيود الدائمة والـ **skills (المهارات)** لـ**repeatable workflows (سير العمل القابل للتكرار)**.
- أبقِ الـ **permissions (الصلاحيات)** صريحة، خصوصًا لـ**shell commands (أوامر الصدفة)** والـ **MCP tools (أدوات MCP)** والـ **cloud agents (الوكلاء السحابيين)** والـ **automation (الأتمتة)**.
- راجع الـ **diffs (الفروق)** وشغّل الـ **quality gates (بوابات الجودة)** بنفسك قبل الـ **shipping (النشر)**. <!-- EXC(a): noun for gerund slot -->
- احفظ الـ **durable knowledge (المعرفة الدائمة)** في الـ **repository (المستودع)**، لا في **chat transcript (نص محادثة)**.

ينبغي أن تنهي هذه الدورة بـ**mental model (نموذج ذهني)** عامل لموعد استخدام الـ **inline edits (التعديلات المضمّنة)**، والـ **chat (المحادثة)**، والـ **local agents (الوكلاء المحليين)**، والـ cloud agents، والـ **subagents (الوكلاء الفرعيين)**، والـ **hooks (الخطّافات)**، والـ automation، و MCP، وتكاملات الـ **continuous integration (التكامل المستمر)**.
