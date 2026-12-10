---
title: "كتاب وصفات الخطّافات"
lang: ar
source: "https://stevekinney.com/courses/ai-development/claude-code-hook-examples"
---

ينبغي أن تكون الـ hooks صغيرة بما يكفي لتشرحها في جملة واحدة. والأمثلة هنا **patterns (أنماط)**، لا **production policy (سياسة إنتاج)** جاهزة للنسخ واللصق.

## Block generated file edits (احجب تعديلات الملفات المولَّدة)

استخدم **pre-tool hook (خطّافًا قبل الأداة)** لرفض التعديلات تحت **generated directory (دليل مولَّد)**:

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Edit|Write|MultiEdit",
        "hooks": [
          {
            "type": "command",
            "command": "bun scripts/deny-generated-edits.ts"
          }
        ]
      }
    ]
  }
}
```

ينبغي أن يفحص الـ script **hook input (مدخل الخطّاف)** ويعيد **clear denial (رفضًا واضحًا)** عندما يكون الملف مولَّدًا. أبقِ **path policy (سياسة المسار)** في الـ script كي يمكن اختبارها.

## Warn on dangerous Bash commands (حذّر من أوامر Bash الخطيرة)

استخدم **permission or pre-tool hook (خطّاف صلاحيات أو خطّافًا قبل الأداة)** لاشتراط **approval (الموافقة)** على الأوامر التي تنشر أو تحذف أو **force-push (تدفع بالقوة)** أو تطبع الأسرار. وينبغي أن يحجب الـ hook الأمر ويخبر المستخدم بالسبب بدقة.

```
Denied: command matches a production deployment pattern. Ask the user for
explicit approval with the exact command.
```

## Preserve compaction state (حافظ على حالة الضغط)

يستطيع **pre-compact hook (خطّاف ما قبل الضغط)** أن يكتب **short status file (ملف حالة قصيرًا)**:

```
goal, changed files, completed checks, remaining checks, blockers
```

لا تستخدم هذا كـ**only state store (مخزن الحالة الوحيد)**. فهو **safety net (شبكة أمان)** لـ**long sessions (الجلسات الطويلة)**.

## Audit background subagents (دقّق الوكلاء الفرعيين العاملين في الخلفية)

يستطيع **subagent stop hook (خطّاف توقف الوكيل الفرعي)** أن يسجّل **subagent name (اسم الوكيل الفرعي)** والـ tools المستخدمة و**returned summary (الملخّص المُعاد)**. وهذا مفيد عندما يؤثر **background work (عمل في الخلفية)** على **main implementation (تنفيذ رئيسي)**.

أبقِ **audit logs (سجلات التدقيق)** محلية إلا إذا اتفق الفريق على **retention and privacy (الاحتفاظ والخصوصية)**.
