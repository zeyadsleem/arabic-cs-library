---
title: "إدارة الكلفة"
lang: ar
source: "https://stevekinney.com/courses/ai-development/cost-management"
---

**Cost management (إدارة الكلفة)** في [Claude Code](https://code.claude.com/docs/en/overview) هي في الأغلب **context management (إدارة سياق)**. فـ**expensive models (النماذج المكلفة)** و**large context windows (نوافذ السياق الكبيرة)** مفيدة، لكن ينبغي ربطها بـ**task value (قيمة المهمة)**.

## Spend on the hard part (أنفق على الجزء الصعب)

استخدم **stronger models (نماذج أقوى)** للـ**planning (التخطيط)** و**security review (المراجعة الأمنية)** و**migration design (تصميم الترحيل)** و**high-risk debugging (التشخيص عالي الخطورة)**. واستخدم **cheaper or default models (نماذج أرخص أو افتراضية)** لـ**routine implementation (التنفيذ الروتيني)** بمجرد أن تصير الـ plan واضحة.

الـ **alias (الاسم المستعار)** `opusplan` **good example (مثال جيد)**: أنفق أكثر على الـ plan، ثم نفّذ بـ**faster model (نموذج أسرع)**.

## Keep context small (أبقِ السياق صغيرًا)

قبل استخدام **one-million-token context alias (اسم مستعار بسياق مليون رمز)**، اسأل هل تعتمد الـ task فعلًا على هذا القدر من **input (المدخلات)**. فـ**targeted prompt (الطلب المركّز)** بـ**file references (مراجع الملفات)** أفضل في العادة:

```
Read @src/lib/server/invitations.ts and the closest tests. Do not scan unrelated
routes unless the implementation requires it.
```

ينبغي أن يحلّ الـ **large context (السياق الكبير)** **real evidence problem (مشكلة أدلة حقيقية)**، لا **prompting habit (عادةً في الطلب)**.

## Use plan mode before expensive edits (استخدم وضع الخطة قبل التعديلات المكلفة)

يستطيع **plan mode (وضع الخطة)** منع **wasted implementation turns (أدوار تنفيذ مهدورة)**. وإذا ذكرت الـ plan الملفات الخاطئة، فتوقف قبل أن تدفع ثمن **long edit loop (حلقة تحرير طويلة)**.

## Use fallbacks deliberately (استخدم الاحتياطات عن قصد)

تحسّن **fallback chains (سلاسل الاحتياط)** الـ **reliability (الموثوقية)**، لكنها قد تغيّر **capability (القدرة)** أيضًا. لا تدع **fallback (احتياطًا)** يضعف بصمت task تحتاج إلى **specific reasoning level (مستوى استدلال محدد)** أو **retention policy (سياسة احتفاظ)**.

## Measure by quality gates (قِس ببوابات الجودة)

**Cheapest agent run (أرخص تشغيل للوكيل)** هو الذي ينتهي بـ**passing targeted test (اختبار مركّز ناجح)** و**small diff (فرق صغير)**. أما **expensive run (التشغيل المكلف)** فهو الذي يعدّل على نطاق واسع، ويفشل في الـ **lint (الفحص)**، ويحتاج إنسانًا ليفكّ تشابكه.
