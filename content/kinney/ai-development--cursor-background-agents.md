---
title: "Cloud Agents (وكلاء السحابة)"
lang: ar
source: "https://stevekinney.com/courses/ai-development/cursor-background-agents"
---

[وكلاء سحابة Cursor](https://cursor.com/docs/cloud-agent) هم الشكل الحالي لما كانت المواد الأقدم تسمّيه وكلاء الخلفية (Background Agents). يعملون في بيئات سحابية معزولة، ويستنسخون المستودع، وينشئون فرعهم الخاص، ويستطيعون مواصلة العمل بينما تستخدم المحرّر لشيء آخر.

وكلاء السحابة مفيدون عندما تكون المهمة واضحة بما يكفي لتشغيلها بعيدًا عن جهازك المحلي. وهم غير مناسبين لقرارات المنتج الغامضة أو للعمل الذي يحتاج تغذية راجعة مستمرة على مستوى الذوق.

## What the Cloud Environment Contains (ما الذي تتضمنه البيئة السحابية)

يستطيع وكيل السحابة استخدام:

- مستودع مستنسخ من مزوّد تحكم بالإصدارات مدعوم.
- اعتماديات مثبَّتة وأوامر تهيئة.
- أسرار تقدّمها صراحةً.
- خوادم MCP مهيّأة للبيئة.
- خطّافات قائمة على الأوامر.
- المتصفح والطرفية ولقطات الشاشة والفيديو والسجلات وغيرها من المخرجات.

يمكن أن تسكن تهيئة البيئة في `.cursor/environment.json`. أبقِها مملّة. فالبيئة القابلة للتكرار تتفوق على الطلب الذكي في كل مرة.

## Prompt Shape (شكل الطلب)

استخدم طلبات سحابية تحدّد النطاق والتحقق وشروط التوقف:

```
Update the invite-token validation path only.

Acceptance criteria:
- Expired tokens return the same public error shape as revoked tokens.
- A regression test fails before the implementation and passes afterward.
- Run bun test:unit -- src/lib/server/invitations.test.ts and bun run lint.

Stop and report the blocker if dependency installation fails or if an unrelated
test failure appears.
```

يمكن الحكم على هذا الطلب من فرق الفرع ومخرَج الأوامر. أما «حسّن تدفق المصادقة» فلا يمكن.

## Handoff Back to the Editor (التسليم مرة أخرى إلى المحرّر)

افحص فرع وكيل السحابة قبل الدمج أو المتابعة محليًا. راجع الفرق والمخرجات ومخرَج الأوامر وأي طلب سحب منشأ. وإذا تابعت محليًا، فعامل الفرع كعمل غير موثوق من مطوّر آخر: شغّل الاختبارات مرة أخرى واقرأ الملفات المتغيّرة.

وكلاء السحابة سطح تنفيذ. وهم لا يعفونك من مسؤولية المراجعة.
