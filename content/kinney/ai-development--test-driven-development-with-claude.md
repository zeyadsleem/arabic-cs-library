---
title: "التطوير الموجَّه بالاختبارات"
lang: ar
source: "https://stevekinney.com/courses/ai-development/test-driven-development-with-claude"
---

يكون [Claude Code](https://code.claude.com/docs/en/overview) في أقوى حالاته عندما يكون **definition of done (تعريف الإنجاز)** قابلًا للتنفيذ. ويمنح **test-driven development (التطوير الموجَّه بالاختبارات)** الـ agent **tight loop (حلقة محكمة)**: أعِد إنتاج العلّة، واجعل الـ test ينجح، ثم أعد الهيكلة فقط عند الحاجة.

## A good TDD prompt (طلب جيد للتطوير الموجَّه بالاختبارات)

```
Bug:
Expired invite tokens are accepted.

Task:
Write the failing regression test first in the closest test file. Then implement
the smallest production change that makes it pass.

Verification:
Run bun test:unit -- src/lib/server/invitations.test.ts and bun run lint.

Stop:
If either command fails for an unrelated reason, stop and report the failure
instead of editing unrelated files.
```

يمنح هذا الـ prompt Claude **behavior (سلوكًا)** لإعادة إنتاجه، و**scope boundary (حدًّا للنطاق)**، و**finish line (خط نهاية)**.

## Watch the first test (راقب الاختبار الأول)

لا تدع الـ agent يكتب **test (اختبارًا)** ينجح بالفعل. اطلب منه الإبلاغ عن **failing assertion (التحقّق الفاشل)** قبل التنفيذ:

```
After writing the regression test, run it and show the failing assertion before
changing production code.
```

تلك الجملة الواحدة تمنع كثيرًا من **fake coverage (التغطية الزائفة)**.

## Keep refactors separate (أبقِ إعادة الهيكلة منفصلة)

بعد نجاح الـ test، اسأل هل **refactor (إعادة الهيكلة)** ضرورية. كثير من **fixes (الإصلاحات)** أفضل أن تبقى صغيرة. وإذا كان الـ implementation واضحًا والـ tests تنجح، فتوقّف.

وعندما تكون إعادة الهيكلة **justified (مبرَّرة)**، شغّل **verification command (أمر التحقق)** نفسه بعدها. فـ**green test (الاختبار الأخضر)** قبل إعادة الهيكلة لا يثبت أن إعادة الهيكلة آمنة.
