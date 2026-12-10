---
title: "خطّافات Cursor"
lang: ar
source: "https://stevekinney.com/courses/ai-development/cursor-hooks"
---

تتيح لك [Cursor hooks](https://cursor.com/docs/hooks) تشغيل **logic (منطق)** حول **agent loop (حلقة الوكيل)**. ويمكنها مراقبة الـ **events (الأحداث)**، أو **inject guidance (حقن إرشاد)**، أو **block unsafe actions (حجب إجراءات غير آمنة)**.

استخدم الـ hooks لـ**small, deterministic guardrails (حواجز صغيرة حتمية)**. لا تستخدمها لإعادة تنفيذ **continuous integration system (نظام تكامل مستمر)** داخل المحرّر.

## Where hooks live (أين تسكن الخطّافات)

يدعم Cursor **project hooks (خطّافات المشروع)** و**user hooks (خطّافات المستخدم)**. ويستطيع الـ Cloud Agents تشغيل **command-based hooks (الخطّافات القائمة على الأوامر)** من `.cursor/hooks.json` عندما يكون **hook type (نوع الخطّاف)** مدعومًا في **cloud environment (البيئة السحابية)**.

الـ project hooks أفضل لـ**repository safety checks (فحوص أمان المستودع)**. والـ user hooks أفضل لـ**personal workflow preferences (تفضيلات سير العمل الشخصي)**.

## Hook types (أنواع الخطّافات)

يدعم Cursor **command hooks (خطّافات الأوامر)** و**prompt hooks (خطّافات الطلبات)**. وتستطيع الـ command hooks تشغيل **scripts (سكربتات)** واستخدام **exit codes (رموز الخروج)** للتأثير في الـ agent. و**command hook (خطّاف أمر)** يخرج بالرمز `2` يستطيع حجب إجراء غير آمن قبل وقوعه وإرجاع **reason (السبب)** إلى الـ agent.

من **use cases (حالات الاستخدام)** الجيدة للـ hooks:

- حجب التعديلات على الـ **generated files (الملفات المولَّدة)**.
- التحذير عندما يستهدف **command (أمر)** الـ **production (الإنتاج)**.
- إضافة **repository-specific context (سياق خاص بالمستودع)** عند **session start (بداية الجلسة)**.
- تسجيل **agent activity (نشاط الوكيل)** لـ**local audit (التدقيق المحلي)**.

## Keep hooks small (أبقِ الخطّافات صغيرة)

ينبغي أن يكون الـ hook سريعًا ومقروءًا وسهل التعطيل أثناء **diagnosis (التشخيص)**. وإذا احتاج الـ hook إلى **complex state (حالة معقّدة)**، فالأرجح أن موضعه **checked-in script (سكربت مُودَع)** مع tests.

على سبيل المثال، يمكن لخطّاف أن ينادي:

```bash
bun scripts/check-generated-file-edit.ts "$CURSOR_FILE"
```

السكربت يملك المنطق. والـ hook يملك **integration point (نقطة التكامل)**.

**Local and cloud support (الدعم المحلي والسحابي)** ليسا متطابقين. وإذا وجب أن يعمل hook في الـ Cloud Agents، فأبقِه قائمًا على الأوامر، وأودعه الـ repository، وتحقق من أن **cloud support matrix (مصفوفة الدعم السحابي)** تغطي الـ event الذي تستخدمه.

## Security posture (الموقف الأمني)

الـ hooks تشغّل شيفرة. راجعها بالشكّ نفسه الذي تطبّقه على **build script (سكربت بناء)**. فالـ hook **malicious (الخبيث)** أو **sloppy (المترهّل)** قد يسرّب **secrets (أسرارًا)**، أو يوافق على **dangerous commands (أوامر خطيرة)**، أو يخفي **failures (حالات الفشل)** عن الـ developer.
