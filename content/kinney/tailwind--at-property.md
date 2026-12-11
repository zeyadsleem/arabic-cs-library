---
title: "@property (قاعدة @property)"
lang: ar
source: "https://stevekinney.com/courses/tailwind/at-property"
---

يستخدم Tailwind 4 قاعدة CSS `@property` داخليًا لتفعيل الميزات الحديثة وتحسينات الأداء.

## What is `@property`? (ما هي `@property`؟)

تسجّل قاعدة `@property` **custom properties (خصائص CSS المخصّصة)** مع:

- **type definition (تعريف النوع)** (طول، لون، رقم، إلخ)
- **initial value (القيمة الأولية)**
- **inheritance behavior (سلوك التوريث)**

```scss
@property --my-color {
  syntax: '<color>';
  initial-value: black;
  inherits: false;
}
```

## How Tailwind Uses It (كيف يستخدمها Tailwind)

يستفيد Tailwind من `@property` داخليًا من أجل:

1. **gradient animations (حركات التدرّجات اللونية)** - انتقالات سلسة بين نقاط التدرّج
2. **performance optimization (تحسين الأداء)** - خاصةً في الصفحات الكبيرة
3. **type-safe custom properties (خصائص مخصّصة آمنة النوع)** - تحسينات أفضل في المتصفح

أنت لا تكتب قواعد `@property` مباشرة - يتولّى Tailwind ذلك في الكواليس.

## Browser Requirements (متطلبات المتصفح)

تعني هذه التبعية أن Tailwind 4 يتطلّب:

- Safari 16.4+
- Chrome 111+
- Firefox 128+

**لا دعم للمتصفحات الأقدم.**

## Key Distinctions (فروق جوهرية)

### `@theme` (You use this) (أنت تستخدم هذا)

عرّف **design tokens (رموز التصميم)** التي تولّد utilities:

```scss
@theme {
  --color-primary: #3b82f6;
  --spacing-lg: 2rem;
}
```

### `@property` (Tailwind uses this) (Tailwind يستخدم هذا)

تنفيذ داخلي للإطار يتيح ميزات CSS الحديثة.

### `:root` variables (متغيّرات `:root`)

لا تزال مفيدة لمتغيّرات CSS غير المرتبطة بالـ utilities:

```css
:root {
  --header-height: 64px; /* Won't generate utilities */
}
```

## Impact on Your Code (الأثر على شيفرتك)

بينما تعمل `@property` في الكواليس، فإنك تستفيد من:

- حركات أكثر سلاسة
- أداء أفضل
- الوصول إلى قيم السمة كمتغيّرات CSS
- ميزات CSS الحديثة التي لم تكن ممكنة من قبل

المقايضة: اشتراط متصفحات حديثة، دون دعم لـ IE11 أو المتصفحات القديمة.
