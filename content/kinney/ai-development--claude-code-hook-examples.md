---
title: "Hook Cookbook (كتاب وصفات الخطّافات)"
lang: ar
source: "https://stevekinney.com/courses/ai-development/claude-code-hook-examples"
---

ينبغي أن تكون الخطّافات صغيرة بما يكفي لتشرحها في جملة واحدة. والأمثلة هنا أنماط، لا سياسة إنتاج جاهزة للنسخ واللصق.

## Block Generated File Edits (احجب تعديلات الملفات المولَّدة)

استخدم خطّافًا قبل الأداة لرفض التعديلات تحت دليل مولَّد:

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

ينبغي أن يفحص السكربت مدخل الخطّاف ويعيد رفضًا واضحًا عندما يكون الملف مولَّدًا. أبقِ سياسة المسار في السكربت كي يمكن اختبارها.

## Warn on Dangerous Bash Commands (حذّر من أوامر Bash الخطيرة)

استخدم خطّاف صلاحيات أو خطّافًا قبل الأداة لاشتراط الموافقة على الأوامر التي تنشر أو تحذف أو تدفع بالقوة أو تطبع الأسرار. وينبغي أن يحجب الخطّاف الأمر ويخبر المستخدم بالسبب بدقة.

```
Denied: command matches a production deployment pattern. Ask the user for
explicit approval with the exact command.
```

## Preserve Compaction State (حافظ على حالة الضغط)

يستطيع خطّاف ما قبل الضغط أن يكتب ملف حالة قصيرًا:

```
goal, changed files, completed checks, remaining checks, blockers
```

لا تستخدم هذا كمخزن الحالة الوحيد. فهو شبكة أمان للجلسات الطويلة.

## Audit Background Subagents (دقّق الوكلاء الفرعيين العاملين في الخلفية)

يستطيع خطّاف توقف الوكيل الفرعي أن يسجّل اسم الوكيل الفرعي والأدوات المستخدمة والملخّص المُعاد. وهذا مفيد عندما يؤثر عمل في الخلفية على تنفيذ رئيسي.

أبقِ سجلات التدقيق محلية إلا إذا اتفق الفريق على الاحتفاظ والخصوصية.
