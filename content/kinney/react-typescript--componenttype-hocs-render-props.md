---
title: "ComponentType, HOCs, and Render Props (ComponentType والمكوّنات ذات الرتبة العليا وخصائص التصيير)"
lang: ar
source: "https://stevekinney.com/courses/react-typescript/componenttype-hocs-render-props"
---

> **أُعيد تنظيم المحتوى**
>
> قُسِّم هذا المحتوى إلى أدلّة متخصّصة لزيادة التركيز والوضوح.

## For higher-order components (للمكوّنات ذات الرتبة العليا)

**راجع: [أنواع المكوّنات ذات الرتبة العليا](https://stevekinney.com/courses/react-typescript/higher-order-components-typing)**

يغطّي:

- أنماط أنواع كاملة للمكوّنات ذات الرتبة العليا
- استخدام `ComponentType` داخل المكوّنات ذات الرتبة العليا
- حقن الخصائص واستبعادها
- أنماط المكوّنات ذات الرتبة العليا الشائعة وأدواتها المساعدة

## For render props patterns (لأنماط خصائص التصيير)

**راجع: [خصائص التصيير وبدائل المكوّنات ذات الرتبة العليا](https://stevekinney.com/courses/react-typescript/render-props-and-hoc-alternatives)**

يغطّي:

- أنماط خصائص التصيير مع TypeScript
- `children` كدوالّ
- البدائل الحديثة للمكوّنات ذات الرتبة العليا
- الخُطّافات المخصّصة مقابل خصائص التصيير

## Understanding `ComponentType` (فهم `ComponentType`)

`ComponentType` هو نوع أدوات في React مع TypeScript يمثّل أي مكوّن React صالح:

```typescript
type ComponentType<P = {}> = ComponentClass<P> | FunctionComponent<P>;
```

إنّه الأساس في:

- كتابة دوالّ تقبل أي نوع من أنواع المكوّنات
- بناء مكوّنات ذات رتبة عليا تعمل مع المكوّنات الدالية والصنفية
- إنشاء أنماط المكوّنات المتعدّدة الأشكال (polymorphic)
- تركيب المكوّنات بأمانٍ من حيث الأنواع

يستخدم الدليلان أعلاه `ComponentType` على نطاق واسع في أمثلتهما وأنماطهما.
