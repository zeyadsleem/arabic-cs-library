---
title: "بروتوكول سياق النموذج (Model Context Protocol)"
lang: ar
source: "https://stevekinney.com/courses/ai-development/mcp"
---

‏[Model Context Protocol](https://modelcontextprotocol.io/) **standard way (طريقة معيارية)** لربط الـ agents بالأدوات و**data sources (مصادر البيانات)**. فكّر فيه كـ**adapter layer (طبقة محوّل)** بين الـ agent والأنظمة التي يحتاج إلى فحصها أو تغييرها.

قد يعرّض **MCP server (خادم MCP)** ما يلي:

- **Database queries (استعلامات قواعد البيانات)**.
- **Browser automation (أتمتة المتصفح)**.
- **Issue tracker actions (إجراءات متتبّع القضايا)**.
- **Design files (ملفات التصميم)**.
- **Internal documentation search (البحث في التوثيق الداخلي)**.
- **Deployment status (حالة النشر)**.
- **Custom product tools (أدوات المنتج المخصّصة)**.

لا يحتاج الـ agent إلى **bespoke code (شيفرة مخصّصة)** لكل **integration (تكامل)**؛ فهو يقرأ **tool list (قائمة أدوات)** الخادم، ويطلب **permission (الإذن)** عند اللزوم، ويستدعي الأداة بـ**structured arguments (وسائط مُهيكلة)**.

## Transports (وسائل النقل)

تدعم **current agent tools (أدوات الوكلاء الحالية)** عمومًا:

- `stdio` لـ**local servers (الخوادم المحلية)** التي تُشغَّل كـ**subprocesses (عمليات فرعية)**.
- `http` لـ**remote servers (الخوادم البعيدة)**.
- `sse` للخوادم البعيدة الأقدم.

لـ**new remote integrations (التكاملات البعيدة الجديدة)**، فضّل HTTP عندما يدعمه **client (العميل)**. وعامل SSE كـ**compatibility path (مسار توافق)**، خصوصًا في Claude Code حيث يصنّف **documentation (التوثيق)** الآن SSE كـ**deprecated (مهجورة)**.

## Authentication (المصادقة)

يمكن لـ**remote MCP servers (خوادم MCP البعيدة)** استخدام [OAuth](https://oauth.net/2/). وهذا يجعل **security model (نموذج الأمان)** أشبه بـ**first-party application integration (تكامل تطبيق تابع لجهة أولى)** منه بإضافة محرّر محلية. راجع **scopes (النطاقات)** و**callback URL (عنوان URL للاستدعاء الراجع)** و**token storage (تخزين الرموز)** قبل تمكين خادم لفريق.

قد تسرّب **local servers (الخوادم المحلية)** الـ secrets أيضًا عبر **environment variables (متغيّرات البيئة)** والـ logs و**tool arguments (وسائط الأدوات)**. فعبارة «إنه يعمل على جهازي» ليست **security review (مراجعة أمنية)**.

## Tool user interfaces (واجهات مستخدم الأدوات)

قد تُعيد بعض **MCP integrations (تكاملات MCP)** **richer user interfaces (واجهات مستخدم أغنى)**، لا مجرد نص. ويوثّق Cursor **MCP Apps (تطبيقات MCP)** و**tool user interfaces (واجهات مستخدم الأدوات)** كجزء من دعمه لـ MCP. وهذا قوي لسير العمل الذي يحتاج فيه الـ agent إلى إنسان لفحص **structured results (نتائج مُهيكلة)**، أو اختيار خيار، أو **confirm an action (تأكيد إجراء)**.

وتنطبق القاعدة نفسها: كلما ازداد **tool surface (سطح الأداة)** جمالًا، ازدادت أهمية **permission boundary (حدّ الصلاحيات)** الكامن تحته.

## Course rule (قاعدة الدورة)

استخدم MCP عندما يحتاج الـ agent إلى **authoritative external context (سياق خارجي موثوق)** أو **real action (إجراء حقيقي)**. ولا تستخدم MCP لإخفاء **shell script (نص صدفي)** ينبغي أن يوجد في الـ repository، ولا تمكّن **broad write access (وصول كتابة واسعًا)** دون **review path (مسار مراجعة)**.
