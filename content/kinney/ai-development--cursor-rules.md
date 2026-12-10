---
title: "قواعد Cursor"
lang: ar
source: "https://stevekinney.com/courses/ai-development/cursor-rules"
---

[Cursor Rules](https://cursor.com/docs/rules) **system-level instructions (تعليمات على مستوى النظام)** لوكيل Cursor. وهي المكان الصحيح للسلوك الذي ينبغي أن ينطبق قبل وجود **specific prompt (طلب محدّد)**.

أضيف الـ rules عندما يكرّر Cursor الـ mistake نفسه مرتين. فالمرة الأولى **prompt problem (مشكلة طلب)**. والمرة الثانية **repository problem (مشكلة مستودع)**.

## Rule types (أنواع القواعد)

يدعم Cursor أربعة **instruction sources (مصادر تعليمات)** عملية:

- **Project Rules (قواعد المشروع)** تسكن في `.cursor/rules/*.mdc` وتنتمي إلى الـ repository.
- **User Rules (قواعد المستخدم)** تسكن في إعدادات Cursor وتتبع **developer (مطوّرًا)** واحدًا عبر **projects (المشاريع)**.
- **Team Rules (قواعد الفريق)** تُدار مركزيًا للفرق.
- ملفات **[AGENTS.md](https://agents.md/)** يمكن أن تقدّم أيضًا **repository instructions (تعليمات المستودع)**.

تستخدم Project Rules الـ Markdown مع **frontmatter (ترويسة)**. و**file extension (امتداد الملف)** مهم: `.mdc` هو **Cursor rule format (صيغة قاعدة Cursor)**. أما ملفات `.md` العادية في `.cursor/rules` فلا تُعامل كـ**project rules (قواعد مشروع)**.

## Application modes (أوضاع التطبيق)

يمكن أن تنطبق **project rule (قاعدة المشروع)** بطرق مختلفة:

- **Always apply (تنطبق دائمًا)**.
- **Apply intelligently (تنطبق بذكاء)** عندما يطابق وصفها الـ task.
- تنطبق على **specific file globs (أنماط ملفات محددة)**.
- **Apply only when manually referenced (تنطبق فقط عند الإشارة إليها يدويًا)**.

استخدم أضعف **mode (وضع)** يبقى موثوقًا. فـ**always-on rules (القواعد الدائمة)** مكلفة وقد تنشئ **conflicting instructions (تعليمات متعارضة)** عندما تحاول وصف كل **possible task (مهمة ممكنة)**.

## A small useful rule (قاعدة صغيرة مفيدة)

```markdown
---
description: Testing expectations for server-side TypeScript changes.
globs:
  - 'src/**/*.ts'
alwaysApply: false
---

When changing server-side TypeScript, update or add the closest unit test before
implementation. Run the targeted test command and the repository lint command
before reporting completion.
```

هذه محدّدة بما يكفي للعمل بها وصغيرة بما يكفي لتدقيقها.

## Rules versus skills (القواعد مقابل المهارات)

استخدم **rule (قاعدة)** لِـ**constraint (قيد)**. واستخدم **skill (مهارة)** لـ**workflow (سير عمل)**.

على سبيل المثال، «فضّل **typed errors (الأخطاء المُنمَّطة)** في شيفرة الخادم» قاعدة. أما «شغّل **release checklist (قائمة تحقق الإصدار)**، وحدّث **changelog (سجل التغييرات)**، وابنِ **packages (الحزم)**، وتحقق من **generated exports (الصادرات المولَّدة)**» فمهارة لأنها تحتاج **steps (خطوات)** و**references (مراجع)** وأرجح **scripts (سكربتات)**.

يستطيع Cursor قراءة الـ skills من `.cursor/skills` و`.agents/skills` و`.claude/skills` و`.codex/skills`، لذا يمكن لمهارة مكتوبة جيدًا أن تخدم أكثر من agent.

## Maintenance (الصيانة)

أبقِ الـ rules تحت نحو بضع مئات من **lines (الأسطر)** وقسّمها حسب **concern (الشاغل)**. واحذف **obsolete rules (القواعد المهجورة)** في **pull request (طلب السحب)** نفسه الذي يجعلها مهجورة. فـ**stale rule (القاعدة البائدة)** ليست **documentation (توثيقًا)** غير ضار؛ إنها **active instruction (تعليمة نشطة)**.
