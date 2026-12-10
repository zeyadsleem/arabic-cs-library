---
title: "تهيئة بيئة Cursor"
lang: ar
source: "https://stevekinney.com/courses/ai-development/cursor-environment-configuration"
---

تحتاج [**Cursor Cloud Agents (وكلاء سحابة Cursor)**](https://cursor.com/docs/cloud-agent) إلى **reproducible environment (بيئة قابلة لإعادة الإنتاج)**. وإذا اعتمدت التهيئة على حاسوبك المحمول، فسيفشل وكيل السحابة أو يختلق **workaround (حلًا ملتويًا)**.

## What to configure (ما الذي يجب تهيئته)

استخدم `.cursor/environment.json` للتهيئة الخاصة بالسحابة. أبقِ هذه الشواغل صريحة:

- **Dependency installation (تثبيت الاعتماديات)**.
- **Build and test commands (أوامر البناء والاختبار)**.
- **Required system packages (حزم النظام المطلوبة)**.
- **Environment variables and secrets (متغيّرات البيئة والأسرار)**.
- **Startup commands for services (أوامر تشغيل الخدمات)**.
- **Repository-specific notes (ملاحظات خاصة بالمستودع)** يحتاجها وكيل السحابة قبل بدء العمل.

لا تضع الأسرار في المستودع. واستخدم **secret management (إدارة الأسرار)** في Cursor للقيم التي ينبغي أن تتاح للبيئة السحابية.

## Make setup verifiable (اجعل التهيئة قابلة للتحقق)

أفضل تهيئة بيئة تنتهي بأمر يثبت أن المستودع جاهز:

```bash
bun install
bun run content:validate
```

استخدم الأمر نفسه في الطلبات:

```
Before editing, verify the cloud environment by running bun run content:validate.
If setup fails, stop and report the failing command and output.
```

تمنع هذه التعليمة الوكيل من إهدار ساعة في تشخيص شيفرة داخل بيئة معطوبة.

## Keep local and cloud close (أبقِ المحلي والسحابي متقاربين)

ينبغي أن تحاكي التهيئة السحابية تهيئة المستودع المحلية المعتادة. فإذا استخدم التطوير المحلي [Bun](https://bun.sh/)، فهيّئ Bun في البيئة السحابية. وإذا احتاجت الاختبارات إلى قاعدة بيانات، فاستخدم **migration and seed path (مسار الترحيل والبذر)** نفسه الذي يستخدمه الفريق محليًا.

وعندما **diverge (تتباعد)** التهيئة المحلية والسحابية، يتعلم الوكلاء الدروس الخاطئة. فهم يصلحون البيئة التي يرونها، لا البيئة التي يستخدمها فريقك فعلًا.
