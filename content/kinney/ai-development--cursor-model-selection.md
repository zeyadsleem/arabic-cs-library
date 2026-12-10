---
title: "استراتيجية اختيار النموذج"
lang: ar
source: "https://stevekinney.com/courses/ai-development/cursor-model-selection"
---

تغيّر [Cursor](https://cursor.com/) **model menu (قائمة النماذج)** بتكرار. واعتبارًا من 23 يونيو 2026، يسرد **model documentation (توثيق النماذج)** الرسمي **families (عائلات)** حالية من [Anthropic](https://www.anthropic.com/) و[OpenAI](https://openai.com/) و[Google](https://deepmind.google/). عامل **model availability (توفّر النماذج)** الدقيق والـ **pricing (التسعير)** و**provider routing (توجيه المزوّد)** كأمور **volatile (متقلّبة)**.

والـ **durable skill (المهارة الدائمة)** هي اختيار **class of model (فئة النموذج)** الصحيحة للعمل.

## Start with Auto (ابدأ بوضع Auto)

يوجّه **Auto mode (وضع Auto)** في Cursor العمل عبر النماذج بناءً على **capability (القدرة)** والـ **cost (الكلفة)** و**reliability (الموثوقية)**. استخدمه لـ**ordinary implementation (التنفيذ العادي)** و**refactoring (إعادة الهيكلة)** و**bug fixing (إصلاح الأخطاء)** حتى تتوفر لديك أدلة على أن نموذجًا معيّنًا أفضل للمهمة الحالية.

و Auto أيضًا **default (إعداد افتراضي)** جيد للتعليم لأنه يبقي الدرس مركّزًا على **workflow (سير العمل)** لا على **model trivia (تفاصيل النماذج)**.

## Escalate for hard reasoning (صعّد للاستدلال الصعب)

اختر **explicit model (نموذجًا صريحًا)** أقوى عندما تكون للمهمة إحدى هذه **traits (السمات)**:

- **Ambiguous architecture decisions (قرارات معمارية غامضة)**.
- **Large cross-file refactors (عمليات إعادة هيكلة كبيرة بين الملفات)**.
- **Security-sensitive code (شيفرة حساسة أمنيًا)**.
- **Complex migrations (ترحيلات معقّدة)** بـ**edge cases (حالات حافة)** كثيرة.
- **Reviews (مراجعات)** تكون فيها **false confidence (الثقة الكاذبة)** مكلفة.

اطلب **plan (خطة)** أولًا، ثم قرّر هل تبرّر الـ plan النموذج الأبطأ أو الأكثر كلفة.

## Use Max Mode deliberately (استخدم Max Mode عن قصد)

يمنح Max Mode Cursor وصولًا إلى **larger context window (نافذة السياق الأكبر)** للنموذج و**premium reasoning path (مسار الاستدلال المتميّز)**. وهو مفيد عندما تعتمد المهمة فعلًا على **broad slice (شريحة واسعة)** من الـ repository. وهو إسراف عندما تحتاج المهمة ثلاثة files وtestًا.

يعمل **Cloud Agents (وكلاء السحابة)** دائمًا مع تفعيل Max Mode، لذا اكتب **cloud prompts (طلبات السحابة)** بالانضباط نفسه الذي تستخدمه لجلسة محلية مكلفة: **exact scope (نطاق دقيق)**، و**acceptance criteria (معايير قبول)**، وverification commands.

## Keep model claims dated (أبقِ ادّعاءات النماذج مؤرَّخة)

إذا كتبت rule أو درسًا أو **team process (عملية فريق)** تسمّي نموذجًا، فأرّخ الـ **claim (الادّعاء)**:

```
As of 2026-06-23, use Cursor Auto for default implementation work and escalate to
the strongest available reasoning model for architecture reviews.
```

تصمد هذه **phrasing (الصيغة)** أمام تغيّرات القائمة. أما «استخدم النموذج X دائمًا» فلا تصمد عادةً.
