---
title: "Cursor Automations (أتمتات Cursor)"
lang: ar
source: "https://stevekinney.com/courses/ai-development/cursor-automations"
---

تشغّل [أتمتات Cursor](https://cursor.com/docs/cloud-agent/automations) وكلاء السحابة وفق جدول أو حدث. واعتبارًا من [Cursor 3.8](https://cursor.com/changelog)، يمكن أيضًا إنشاء الأتمتات من مهارة `/automate`.

الأتمتات مفيدة للصيانة القابلة للتكرار: فحوص الاعتماديات، وفرز الاختبارات المتذبذبة، وتنقيح المشكلات، وجاهزية الإصدار، والتقارير المجدولة. وهي محفوفة بالمخاطر عندما يكون الطلب غامضًا أو عندما تستطيع الأتمتة تغيير الشيفرة دون مسار مراجعة بشري.

## Trigger Sources (مصادر التشغيل)

يدعم Cursor مشغّلات من الجداول وخطافات الويب وأحداث التحكم بالإصدارات و [Slack](https://slack.com/) و [Linear](https://linear.app/) و [Sentry](https://sentry.io/) و [PagerDuty](https://www.pagerduty.com/) والتكاملات ذات الصلة. ويمكن أن تتضمن مشغّلات [GitHub](https://github.com/) تعليقات المشكلات، وتعليقات مراجعة طلبات السحب، والمراجعات المرسلة، وتحديثات خيوط المراجعة، وتشغيلات سير العمل.

اختر المشغّل الذي يطابق سير العمل. لا تجعل أتمتة تستقصي نظامًا يمكنه إرسال حدث دقيق.

## Prompt Contract (عقد الطلب)

ينبغي أن يتضمن كل طلب أتمتة:

- ما يجوز له قراءته.
- ما يجوز له تغييره.
- أوامر التحقق التي يجب أن يشغّلها.
- هل يجوز له إنشاء طلب سحب.
- ما الذي يُعدّ محجوبًا.
- أين ينبغي أن يبلّغ بالنتائج.

مثال:

```
When a workflow run fails on the main branch, inspect the failing job logs and
open a pull request only if the fix is confined to test configuration. Run
bun run lint and the failing test command. If the failure is product code or
requires a dependency change, report the diagnosis without editing files.
```

## Visibility and Ownership (الظهور والملكية)

يمكن أن تكون الأتمتات خاصة أو مرئية للفريق أو مملوكة للفريق. استخدم ملكية الفريق لسير العمل الذي يؤثر في مستودعات مشتركة. فالأتمتة الخاصة التي تفتح طلبات سحب على مستودع فريق يصعب تدقيقها.

## Review the First Runs (راجع التشغيلات الأولى)

عامل التشغيلات القليلة الأولى للأتمتة كاختبارات إنتاج. اقرأ الفرع وطلب السحب والسجلات والتعليقات. وأحكم الطلب عندما تفعل الأتمتة شيئًا مسموحًا تقنيًا لكنه غير مفيد تشغيليًا.
