---
title: "أنماط مضادّة للوكلاء الفرعيين"
lang: ar
source: "https://stevekinney.com/courses/ai-development/subagent-anti-patterns"
---

يكون الـ subagents مفيدين عندما يقلّلون **context pressure (ضغط السياق)**، وضارّين عندما يخلقون **illusion of rigor (وهم الصرامة)** دون **clear owner (مالك واضح)**.

## Anti-pattern: splitting tiny work (نمط مضاد: تقسيم العمل الصغير جدًا)

لا تنشئ **subagent (وكيلًا فرعيًا)** لإعادة تسمية **function (دالة)**، أو تحديث **one test (اختبار واحد)**، أو قراءة **one file (ملف واحد)**؛ فـ**overhead (الكلفة الإضافية)** أكبر من الـ task.

استخدم subagent عندما يكون للعمل **natural boundary (حدّ طبيعي)**: **security review (مراجعة أمنية)**، أو **test audit (تدقيق اختبارات)**، أو **repository orientation (جولة تعريفية على المستودع)**، أو **browser reproduction (إعادة إنتاج في المتصفح)**، أو **release checklist (قائمة تحقق للإصدار)**.

## Anti-pattern: no return contract (نمط مضاد: غياب عقد الإرجاع)

**Bad (سيّئ)**:

```
Have a subagent look into this.
```

**Better (أفضل)**:

```
Ask a read-only subagent to inspect authentication tests. Return confirmed gaps
only, with file references and the exact regression each test should cover.
```

ينبغي أن يكون **subagent output (مخرج الوكيل الفرعي)** سهل القبول أو الرفض أو التحويل إلى task.

## Anti-pattern: parallelizing shared state (نمط مضاد: تشغيل الحالة المشتركة على التوازي)

كثيرًا ما يتصادم **two agents (وكيلان)** يعدّلان الملفات نفسها في الوقت نفسه. فشغّل **research (البحث)** على التوازي، لا **overlapping writes (الكتابات المتداخلة)**. وإذا احتاج **multiple agents (عدة وكلاء)** إلى التعديل، فامنح كل واحد **exclusive files (ملفات حصرية)** أو رتّب العمل تسلسليًا.

## Anti-pattern: treating subagents as review (نمط مضاد: معاملة الوكلاء الفرعيين كمراجعة)

يستطيع الـ subagent المساعدة في الـ **review (المراجعة)**، لكن الـ **main agent (الوكيل الرئيسي)** أو الإنسان يبقى **owner of the decision (مالك القرار)**. شغّل الـ tests، وافحص الـ diff، وحلّ **conflicts (التعارضات)** في مكان واحد.

**Best subagent output (أفضل مخرج لوكيل فرعي)** هو مخرج ضيّق بما يكفي ليحسّن **main workflow (سير العمل الرئيسي)** بدلًا من أن يصبح **second workflow (سير عمل ثانيًا)**.
