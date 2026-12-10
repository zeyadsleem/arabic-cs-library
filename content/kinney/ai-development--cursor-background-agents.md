---
title: "وكلاء السحابة"
lang: ar
source: "https://stevekinney.com/courses/ai-development/cursor-background-agents"
---

[Cursor Cloud Agents](https://cursor.com/docs/cloud-agent) هم الشكل الحالي لما كانت المواد الأقدم تسمّيه **Background Agents (وكلاء الخلفية)**. يعملون في **isolated cloud environments (بيئات سحابية معزولة)**، ويستنسخون الـ repository، وينشئون **own branch (فرعهم الخاص)**، ويستطيعون مواصلة العمل بينما تستخدم المحرّر لشيء آخر.

الـ Cloud Agents مفيدون عندما تكون المهمة واضحة بما يكفي لتشغيلها بعيدًا عن **local machine (جهازك المحلي)**. وهم **poor fit (غير مناسبين)** لـ**vague product decisions (قرارات المنتج الغامضة)** أو للعمل الذي يحتاج **constant taste-level feedback (تغذية راجعة مستمرة على مستوى الذوق)**.

## What the cloud environment contains (ما الذي تتضمنه البيئة السحابية)

يستطيع **Cloud Agent (وكيل السحابة)** استخدام:

- **Cloned repository (مستودع مستنسخ)** من **supported version control provider (مزوّد تحكم بالإصدارات مدعوم)**.
- **Installed dependencies (اعتماديات مثبَّتة)** و**setup commands (أوامر تهيئة)**.
- **Secrets (أسرار)** تقدّمها صراحةً.
- **MCP servers (خوادم MCP)** مهيّأة للبيئة.
- **Command-based hooks (خطّافات قائمة على الأوامر)**.
- **Browser (المتصفح)** والـ **terminal (الطرفية)** و**screenshots (لقطات الشاشة)** و**videos (الفيديو)** و**logs (السجلات)** وغيرها من **artifacts (المخرجات)**.

يمكن أن تسكن **environment setup (تهيئة البيئة)** في `.cursor/environment.json`. أبقِها مملّة. فـ**repeatable environment (البيئة القابلة للتكرار)** تتفوق على **clever prompt (الطلب الذكي)** في كل مرة.

## Prompt shape (شكل الطلب)

استخدم **cloud prompts (طلبات سحابية)** تحدّد **scope (النطاق)** والـ verification و**stop conditions (شروط التوقف)**:

```
Update the invite-token validation path only.

Acceptance criteria:
- Expired tokens return the same public error shape as revoked tokens.
- A regression test fails before the implementation and passes afterward.
- Run bun test:unit -- src/lib/server/invitations.test.ts and bun run lint.

Stop and report the blocker if dependency installation fails or if an unrelated
test failure appears.
```

يمكن الحكم على هذا الـ prompt من **branch diff (فرق الفرع)** و**command output (مخرَج الأوامر)**. أما «حسّن تدفق المصادقة» فلا يمكن.

## Handoff back to the editor (التسليم مرة أخرى إلى المحرّر)

افحص **Cloud Agent branch (فرع وكيل السحابة)** قبل **merging (الدمج)** أو المتابعة محليًا. راجع الـ diff والـ artifacts والـ command output وأي **created pull request (طلب سحب منشأ)**. وإذا تابعت محليًا، فعامل الفرع كـ**untrusted work (عمل غير موثوق)** من **another developer (مطوّر آخر)**: شغّل الـ tests مرة أخرى واقرأ الـ **changed files (الملفات المتغيّرة)**.

الـ Cloud Agents **execution surface (سطح تنفيذ)**. وهم لا يعفونك من **review responsibility (مسؤولية المراجعة)**.
