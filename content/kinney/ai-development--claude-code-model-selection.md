---
title: "اختيار النموذج"
lang: ar
source: "https://stevekinney.com/courses/ai-development/claude-code-model-selection"
---

تتغيّر [Claude Code model configuration](https://code.claude.com/docs/en/model-config) بسرعة. واعتبارًا من 23 يونيو 2026، الـ **durable idea (الفكرة الدائمة)** المهمة هي استخدام **aliases (الأسماء المستعارة)** و**task shape (شكل المهمة)** بدلًا من **hardcoding (ترميز)** **exact model identifiers (معرّفات النماذج الدقيقة)** في كل مكان.

## Useful aliases (أسماء مستعارة مفيدة)

يدعم Claude Code **aliases (أسماء مستعارة)** مثل:

- `default`
- `best`
- `fable`
- `sonnet`
- `opus`
- `haiku`
- `sonnet[1m]`
- `opus[1m]`
- `opusplan`

واعتبارًا من **current documentation (التوثيق الحالي)**، يُقابل `opus` النموذج [Opus 4.8](https://code.claude.com/docs/en/model-config) على **Anthropic API**، بينما قد **resolve (يحلّ)** Claude Platform on AWS و[Amazon Bedrock](https://aws.amazon.com/bedrock/) و[Google Vertex AI](https://cloud.google.com/vertex-ai) و[Microsoft Foundry](https://azure.microsoft.com/products/ai-foundry/) الاسم المستعار نفسه بطريقة مختلفة. ويُقابل `sonnet` النموذج [Sonnet 4.6](https://code.claude.com/docs/en/model-config) على Anthropic API و Claude Platform on AWS، ويتاح [Fable 5](https://code.claude.com/docs/en/model-config) للاستخدام الصريح عندما يسمح الحساب و**retention policy (سياسة الاحتفاظ)** بذلك. تحقّق من **provider-specific model routing (توجيه النماذج الخاص بكل مزوّد)** قبل وضع **team-wide rule (قاعدة على مستوى الفريق)**.

## Defaults (الإعدادات الافتراضية)

تختلف **Claude Code defaults (إعدادات Claude Code الافتراضية)** حسب **account type (نوع الحساب)** والمزوّد. وهذا يعني أن «استخدم النموذج الافتراضي» **personal workflow (سير عمل شخصي)** معقول لكنه **weak reproducibility claim (ادّعاء ضعيف بقابلية إعادة الإنتاج)**. و**team processes (سير عمل الفريق)**، حدّد الاسم المستعار وأرّخ الإرشاد.

```
As of 2026-06-23, use `sonnet` for routine implementation and `opusplan` for
planning complex changes before execution.
```

## Opus plan (خطة Opus)

يستخدم `opusplan` نموذج Opus لـ**planning (التخطيط)** و Sonnet لـ**implementation (التنفيذ)**. وهو **good fit (مناسب)** عندما يكون الجزء الصعب هو التصميم لا كتابة الشيفرة. اطلب الـ plan أولًا وراجعها قبل السماح بـ**broad edits (تعديلات واسعة)**.

## Effort and context (الجهد والسياق)

يدعم Claude Code أيضًا **effort controls (ضوابط الجهد)** مثل `/effort` و**large-context aliases (الأسماء المستعارة ذات السياق الكبير)** مثل `sonnet[1m]` و`opus[1m]`. والـ **larger context (السياق الأكبر)** ليس أفضل تلقائيًا. فهو مفيد عندما تعتمد المهمة على **many files (ملفات كثيرة)** أو **long logs (سجلات طويلة)** أو **generated artifacts (مخرجات مولَّدة)**. وهو إسراف عندما يحدّد **targeted test (اختبار مركّز)** و**two source files (ملفَّا مصدر)** الإجابة.

## Fallback chains (سلاسل الاحتياط)

استخدم **fallback models (نماذج احتياطية)** من أجل **reliability (الموثوقية)**:

```bash
claude --model opus --fallback-model sonnet
```

الـ **fallbacks (الاحتياطات)** **operational policy (سياسة تشغيلية)**. وينبغي أن تحافظ على **intent (نية المهمة)**، لا أن تخفّض **security review (مراجعة أمنية)** بصمت إلى **cheap rewrite (إعادة كتابة رخيصة)**.
