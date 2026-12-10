---
title: "أتمتات Cursor"
lang: ar
source: "https://stevekinney.com/courses/ai-development/cursor-automations"
---

تشغّل [Cursor Automations](https://cursor.com/docs/cloud-agent/automations) الـ Cloud Agents وفق **schedule (جدول)** أو **event (حدث)**. واعتبارًا من [Cursor 3.8](https://cursor.com/changelog)، يمكن أيضًا إنشاء الـ automations من **skill (مهارة)** `/automate`.

الـ Automations مفيدة لـ**repeatable maintenance (الصيانة القابلة للتكرار)**: **dependency checks (فحوص الاعتماديات)**، و**flaky test triage (فرز الاختبارات المتذبذبة)**، و**issue grooming (تنقيح المشكلات)**، و**release readiness (جاهزية الإصدار)**، و**scheduled reports (التقارير المجدولة)**. وهي **risky (محفوفة بالمخاطر)** عندما يكون الـ prompt غامضًا أو عندما تستطيع الـ automation تغيير الشيفرة دون **human review path (مسار مراجعة بشري)**.

## Trigger sources (مصادر التشغيل)

يدعم Cursor **triggers (مشغّلات)** من **schedules (الجداول)** و**webhooks (خطافات الويب)** و**version control events (أحداث التحكم بالإصدارات)** و [Slack](https://slack.com/) و [Linear](https://linear.app/) و [Sentry](https://sentry.io/) و [PagerDuty](https://www.pagerduty.com/) و**related integrations (التكاملات ذات الصلة)**. ويمكن أن تتضمن **GitHub triggers (مشغّلات [GitHub](https://github.com/))** **issue comments (تعليقات المشكلات)**، و**pull request review comments (تعليقات مراجعة طلبات السحب)**، و**submitted reviews (المراجعات المرسلة)**، و**review thread updates (تحديثات خيوط المراجعة)**، و**workflow runs (تشغيلات سير العمل)**.

اختر الـ trigger الذي يطابق الـ workflow. لا تجعل الـ automation **poll (تستقصي)** نظامًا يمكنه إرسال **precise event (حدث دقيق)**.

## Prompt contract (عقد الطلب)

ينبغي أن يتضمن كل **automation prompt (طلب أتمتة)**:

- **What it may read (ما يجوز له قراءته)**.
- **What it may change (ما يجوز له تغييره)**.
- **The verification commands it must run (أوامر التحقق التي يجب أن يشغّلها)**.
- **Whether it may create a pull request (هل يجوز له إنشاء طلب سحب)**.
- **What counts as blocked (ما الذي يُعدّ محجوبًا)**.
- **Where it should report results (أين ينبغي أن يبلّغ بالنتائج)**.

مثال:

```
When a workflow run fails on the main branch, inspect the failing job logs and
open a pull request only if the fix is confined to test configuration. Run
bun run lint and the failing test command. If the failure is product code or
requires a dependency change, report the diagnosis without editing files.
```

## Visibility and ownership (الظهور والملكية)

يمكن أن تكون الـ automations **private (خاصة)** أو **team visible (مرئية للفريق)** أو **team owned (مملوكة للفريق)**. استخدم **team ownership (ملكية الفريق)** لسير العمل الذي يؤثر في **shared repositories (مستودعات مشتركة)**. فـ**private automation (الأتمتة الخاصة)** التي تفتح **pull requests (طلبات سحب)** على **team repository (مستودع فريق)** يصعب تدقيقها.

## Review the first runs (راجع التشغيلات الأولى)

عامل **first few automation runs (التشغيلات القليلة الأولى للأتمتة)** كـ**production tests (اختبارات إنتاج)**. اقرأ الفرع والـ pull request والـ logs و**comments (التعليقات)**. وأحكم الـ prompt عندما تفعل الـ automation شيئًا **technically allowed (مسموحًا تقنيًا)** لكنه **operationally unhelpful (غير مفيد تشغيليًا)**.
