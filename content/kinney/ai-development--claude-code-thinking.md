---
title: "تشجيع التفكير"
lang: ar
source: "https://stevekinney.com/courses/ai-development/claude-code-thinking"
---

الهدف ليس أن «يفكّر [Claude Code](https://code.claude.com/docs/en/overview) أعمق» بشكل مجرّد. الهدف أن يُظهر **reasoning (الاستدلال)** الذي يؤثر في **next action (الإجراء التالي)**.

## Use plan mode for real decisions (استخدم وضع الخطة للقرارات الحقيقية)

عندما يكون للمهمة عدة **plausible designs (تصاميم معقولة)**، ابدأ في **plan mode (وضع الخطة)**:

```
Plan the smallest change that adds account-level rate limits.
Compare middleware and service-layer implementations. Name the files each path
would touch. Do not edit files.
```

يدفع هذا الـ prompt الـ decision إلى العلن قبل بدء التعديلات.

## Use effort controls (استخدم ضوابط الجهد)

يدعم Claude Code **effort controls (ضوابط الجهد)** مثل `/effort`. ارفع الـ **effort (الجهد)** عندما تكون للمهمة **high reasoning cost (كلفة استدلال عالية)**: **architecture (المعمارية)**، أو **security (الأمان)**، أو **migration planning (تخطيط الترحيل)**، أو **review (المراجعة)**. واخفض الـ effort لـ**routine edits (التعديلات الروتينية)** حيث تكون **latency (الكمون)** أهم من **deep analysis (التحليل العميق)**.

الـ effort ليس بديلًا عن الـ context. فـ**high-effort model (النموذج عالي الجهد)** مع الملفات الخاطئة سيحلّ **wrong problem (المشكلة الخاطئة)** رغم ذلك.

## Use Opus planning deliberately (استخدم تخطيط Opus عن قصد)

يستخدم **alias (الاسم المستعار)** `opusplan` نموذج Opus لـ**planning (التخطيط)** و Sonnet لـ**implementation (التنفيذ)**. وهو **useful default (إعداد افتراضي مفيد)** لـ**larger changes (التغييرات الأكبر)** لأنه يصرف الـ **expensive reasoning (الاستدلال المكلف)** حيث يهمّ أكثر.

راجع الـ plan قبل الـ implementation:

```
Use opusplan. Produce the plan first and wait for approval before editing.
```

## Ask better tradeoff questions (اطرح أسئلة مقايضة أفضل)

**Weak (ضعيف)**:

```
Think carefully and make this better.
```

**Better (أفضل)**:

```
List the two smallest implementation paths, the failure modes of each, and the
verification command that would prove the chosen path works.
```

الـ prompt الثاني يمنح **thinking (التفكير)** **job (مهمة)**.
