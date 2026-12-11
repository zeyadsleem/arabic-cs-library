---
title: "Exercise 2: Build-Time Composition (التمرين 2: التركيب وقت البناء)"
lang: ar
source: "https://stevekinney.com/courses/enterprise-ui/build-time-composition-exercise"
---

لقد رأيت التركيب **runtime (وقت التشغيل)** (runtime composition) في [Module Federation](https://stevekinney.com/courses/enterprise-ui/module-federation) ضمن [التمرين 1](https://stevekinney.com/courses/enterprise-ui/runtime-composition-exercise)—خادمَي تطوير، وبيانات مدخل الطرف البعيد (remote entry manifests)، والتفاوض على الاعتمادات المشتركة، وإدارة الحالة عبر الحدود. الآن خُذ وحدة التحليلات نفسها واستهلكها كحزمة مساحة عمل عادية. لا مدخل طرف بعيد، ولا تفاوض على اعتمادات مشتركة—مجرد استيراد npm داخل مستودع أحادي (monorepo).

## Why it matters (لماذا يهم هذا)

التركيب **build time (وقت البناء)** هو الخيار الافتراضي للفرق التي لا تحتاج إلى عمليات نشر مستقلة. فتحصل على فحص الأنواع وقت التصريف عبر حدود **packages (الحزم)**، وإعادة تحميل فورية، وبلا أي كلفة وقت تنفيذ. وينبغي لمعظم الفرق أن تبدأ من هنا، وألا تنتقل إلى التركيب runtime إلا عندما يكون لديها سبب تشغيلي ملموس (مثل إيقاع نشر مستقل بين الفرق).

## Setup (التهيئة)

من هذه النقطة فصاعدًا، سنعمل في مستودع [stevekinney/enterprise-ui-workshop](https://github.com/stevekinney/enterprise-ui-workshop). لنجرِ المراسم التقليدية.

```bash
pnpm install
pnpm dev
```

> **ملاحظة**
>
> يبدأ هذا التمرين من فرع `main`. إذا كنت تبدأ الورشة من الصفر فأنت في المكان الصحيح بالفعل، وإذا احتجت إلى إعادة الضبط فشغّل `git checkout main`.

افتح [http://localhost:5173](http://localhost:5173/).

## Explore the workspace structure (استكشاف بنية مساحة العمل)

إليك التخطيط الكامل لما تعمل عليه:

```
enterprise-ui-workshop/
├── apps/
│   └── dashboard/              # The Vite + React host application
│       └── src/
│           ├── app.tsx
│           ├── main.tsx
│           ├── routes/
│           │   ├── analytics.tsx
│           │   ├── settings.tsx
│           │   └── users.tsx
│           └── shell/
│               ├── auth-provider.tsx
│               ├── layout.tsx
│               └── nav.tsx
├── packages/
│   ├── analytics/              # @pulse/analytics—analytics feature package
│   │   └── src/
│   │       ├── index.ts        # Public API: exports only AnalyticsDashboard
│   │       ├── analytics-dashboard.tsx
│   │       ├── stats-bar.tsx
│   │       ├── chart.tsx
│   │       └── big-table.tsx
│   ├── ui/                     # @pulse/ui—shared component library
│   │   └── src/
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── stat-card.tsx
│   │       ├── loading-skeleton.tsx
│   │       └── ...
│   ├── shared/                 # @pulse/shared—types, hooks, and utilities
│   │   └── src/
│   │       ├── types.ts
│   │       ├── auth.ts
│   │       └── api-client.ts
│   └── users/                  # @pulse/users—user management feature package
├── mocks/                      # MSW mock API handlers (shared across all apps)
│   └── src/
│       └── handlers.ts
└── pnpm-workspace.yaml
```

تطبيق لوحة المعلومات (dashboard) هو التطبيق الوحيد القابل للتشغيل. وـ packages الأربع تحت `packages/` هي اعتمادات **workspace (مساحة العمل)**—تُستهلك عبر استيرادات npm العادية، وتُحلّ build time من خلال روابط pnpm الرمزية. أما `mocks/` فهي حزمة مساحة عمل قائمة بذاتها، يستوردها إعداد Vite الخاص بلوحة المعلومات لاعتراض نداءات API أثناء التطوير.

افتح `pnpm-workspace.yaml`—فهو يعلن أربع مجموعات لـ workspace:

*pnpm-workspace.yaml*

```yaml
packages:
  - 'apps/*'
  - 'packages/*'
  - 'mocks'
  - 'codemods'
```

افتح `packages/analytics/package.json`—وابحث عن نقطة الدخول:

*packages/analytics/package.json*

```json
"main": "./src/index.ts",
"types": "./src/index.ts"
```

> **استيرادات المصدر، لا مخرجات البناء**
>
> يشير حقل `main` مباشرةً إلى شيفرة TypeScript المصدرية. ويحلّ Vite حزم workspace عبر روابط pnpm الرمزية ويعالجها بتحويل TypeScript الخاص به—دون حاجة إلى خطوة بناء منفصلة. هذا هو نمط تجربة المطوّر (DX) المعتاد في المستودعات الأحادية: تُستهلك packages كمصدر أثناء التطوير. ولا تحتاج مخرجات `dist/` إلا لنشرها إلى سجلّ (registry) أو لعمليات بناء الإنتاج.

افتح `packages/analytics/src/index.ts`—ولاحظ الواجهة البرمجية العامة الصريحة:

*packages/analytics/src/index.ts*

```typescript
export { AnalyticsDashboard } from './analytics-dashboard';
```

لا يُصدَّر سوى `AnalyticsDashboard`. أما المكوّنات الداخلية مثل `StatsBar` و`Chart` و`BigTable` فليست جزءًا من الواجهة البرمجية العامة.

افتح `apps/dashboard/src/routes/analytics.tsx`—فالمسار يستورد من package:

*apps/dashboard/src/routes/analytics.tsx*

```typescript
import { AnalyticsDashboard } from '@pulse/analytics';
```

هذا استيراد عادي—يُحلّ build time عبر workspace، ولا يُجلب runtime من خادم بعيد.

### Checkpoint (نقطة تحقّق)

ينبغي أن ترى لوحة المعلومات تعمل على `http://localhost:5173` مع:

- شريط جانبي يعرض **“Pulse”** كاسم التطبيق و<strong>“Grace Hopper”</strong> وتحتها **“admin”**
- عرض التحليلات مع بطاقات إحصائية (12,847 / 3,291 / $284,100 / 3.2%)
- مخطط أعمدة مع مفاتيح تبديل النطاق الزمني (7d / 30d / 90d)
- جدول **“النشاط الأخير”** أسفل المخطط
- شارة خضراء **“العرض بصفة: Grace Hopper”** في الترويسة

![لوحة معلومات التحليلات مع بطاقات إحصائية ومخطط أعمدة وجدول نشاط](/images/kinney/81f1a5072b60e7e4.webp)

## Package dependency graph (مخطط اعتماد الحزم)

تشكّل حزم workspace مخططًا موجّهًا. وتجلس لوحة المعلومات في القمة، فتستهلك حزم الميزات التي تعتمد بدورها على مكتبات مشتركة أدنى مستوى.

```
graph TD
    Dashboard["apps/dashboard"]
    Analytics["packages/analytics"]
    Users["packages/users"]
    UI["packages/ui"]
    Shared["packages/shared"]

    Dashboard --> Analytics
    Dashboard --> Users
    Dashboard --> UI
    Dashboard --> Shared
    Analytics --> UI
    Analytics --> Shared
    Users --> UI
    Users --> Shared
    UI --> Shared
```

## Compare with runtime composition (المقارنة مع التركيب وقت التنفيذ)

فكّر في الفروق بين هذه التهيئة ونهج **federation (الاتحاد)** (federation) من التمرين 1:

| الأمر | runtime (federation) | build time (workspace) |
| --- | --- | --- |
| خوادم التطوير | 2 (مضيف + بعيد) | 1 |
| فحص الأنواع | منفصل لكل طرف بعيد | عبر جميع packages |
| إعادة التحميل الفوري | داخل الحد فقط | عبر الحدود |
| استقلالية النشر | نعم | لا (نشر كتلة واحدة) |
| التفاوض على الاعتماد المشترك | runtime (`singleton`، `eager`) | لا حاجة له |
| الحالة عبر الحدود | Nanostores (مستقل عن الإطار) | React Context (قياسي) |
| تعقيد نقطة الدخول | تمهيد غير متزامن + بيان | `import` عادي |

> **بروتوكول `workspace:*` هو طريقة pnpm في إعلان الاعتمادات المحلية**
>
> عندما ترى `"@pulse/analytics": "workspace:*"` في `package.json`، فهذا يخبر pnpm بأن يحلّ ذلك الاعتماد إلى package المطابقة داخل مساحة عمل المستودع الأحادي بدلًا من جلبها من سجلّ npm. وتشير `*` إلى «اقبل أي إصدار يعلنه الملف المحلي». وينشئ pnpm رابطًا رمزيًا من `node_modules/@pulse/analytics` إلى الدليل الفعلي `packages/analytics/`، ولهذا يستطيع Vite حلّ الاستيرادات إلى ملفات مصدر TypeScript دون خطوة بناء. وعندما تنشر packages إلى سجلّ، يستبدل pnpm تلقائيًا `workspace:*` برقم الإصدار الحقيقي عند النشر—لذا هذا البروتوكول مجرد تسهيل يخص وقت التطوير ويختفي من مخرجات الإنتاج.

### What to try (ما يمكنك تجربته)

1. افتح `apps/dashboard/src/shell/auth-provider.tsx`—فمزوّد المصادقة يستخدم React Context القياسي. قارن هذا بالتمرين 1 حيث احتجت إلى nanostores لعبور حد federation.
2. افتح `packages/analytics/src/analytics-dashboard.tsx`—فهو يستورد `useAuth` من `@pulse/shared` مباشرةً. لا nanostores، ولا اشتراك في مخزن—مجرد `useContext` في الخلفية.

> **لماذا يعمل React Context هنا**
>
> في التركيب build time تُجمَّع كل packages في تطبيق React واحد. فهناك نسخة React واحدة بالضبط، وشجرة مكوّنات واحدة، وسجلّ سياق واحد. وعندما يوفّر `AuthProvider` في `apps/dashboard` قيمةً، يقرأ الخُطّاف `useAuth()` في `packages/analytics` من السياق نفسه—لأنهما يتشاركان نسخة الوحدة نفسها من `@pulse/shared`. وهذا هو الفرق الجوهري عن federation، حيث تُنشئ عمليات البناء المنفصلة نسخًا منفصلة من الوحدات.

## Test cross-package hot reload (اختبار إعادة التحميل الفوري عبر الحزم)

من أكبر مكاسب تجربة المطوّر في التركيب build time إعادة التحميل الفوري السلسة عبر حدود packages.

افتح `packages/analytics/src/chart.tsx` وغيّر صنف تعبئة الأعمدة من `fill-gray-800` إلى `fill-blue-600`. احفظ الملف—فيتحدّث المتصفح فورًا دون إعادة تحميل كاملة للصفحة.

في تهيئة federation، كانت التغييرات على الطرف البعيد تتطلّب إعادة بناء الطرف البعيد وتحديث المضيف. أما هنا، فيراقب Vite جميع حزم workspace ويعالج التغييرات عبر خط تحويله الخاص.

أعِد التغيير إلى `fill-gray-800`.

> **الاستبدال الساخن للوحدات (HMR)**
>
> يستبدل HMR الوحدات المتغيّرة في التطبيق قيد التشغيل دون إعادة تحميل كاملة للصفحة. فعندما تحفظ ملفًا، يكتشف Vite التغيير ويعيد تصريف تلك الوحدة وحدها ويرسل التحديث إلى المتصفح عبر اتصال WebSocket. ويستبدل المتصفح الوحدة القديمة في الذاكرة ويعيد تصيير المكوّنات المتأثرة مع الحفاظ على حالة التطبيق—فمدخلات النماذج وموضع التمرير وحالة مكوّنات React والتنقّل كلها تنجو من التحديث. وهذا مختلف جذريًا عن إعادة التحميل الكاملة للصفحة، التي تهدم التطبيق بأكمله وتعيد جلب كل الموارد وإعادة تحليل كل شيفرة JavaScript والبدء من الحالة الأولية. وفي مستودع أحادي بالتركيب build time، يعمل HMR عبر حدود packages لأن Vite يتعامل مع جميع حزم workspace كجزء من مخطط وحدات واحد—فالتغيير في `packages/analytics/src/chart.tsx` يطلق تحديث HMR في `apps/dashboard` دون أي خطوة إعادة بناء.

### Checkpoint (نقطة تحقّق)

تنعكس التغييرات في أي ملف تحت `packages/analytics/` في المتصفح فورًا عبر الاستبدال الساخن للوحدات. لا إعادة بناء، ولا تحديث.

## Examine the public API boundary (فحص حد الواجهة البرمجية العامة)

لا تُصدّر حزمة التحليلات سوى `AnalyticsDashboard` من ملف `index.ts` الخاص بها. لكن لا شيء يمنع الآن packages الأخرى من النفاذ إلى داخلياتها.

افتح `apps/dashboard/src/routes/analytics.tsx` وحاول إضافة استيراد مباشر لمكوّن داخلي:

*apps/dashboard/src/routes/analytics.tsx*

```typescript
import { StatsBar } from '@pulse/analytics/src/stats-bar';
```

يحلّ TypeScript هذا بلا مشكلة—فالاستيراد يعمل. لكنه يتجاوز الواجهة البرمجية العامة للحزمة. وهذا مصدر شائع للارتباط (coupling) في المستودعات الأحادية.

> **لا ينبغي السماح بهذا الاستيراد**
>
> في التمرين 6 ستهيّئ `eslint-plugin-boundaries` ليعرض هذا كخطأ فحص. أما الآن فاكتفِ بملاحظة أن الحدّ المعماري موجود بالعُرف (فصادرات `index.ts` فقط هي العامة) لكن الأدوات لا تفرضه.

أزِل الاستيراد عند الانتهاء.

### Checkpoint (نقطة تحقّق)

لقد تأكّدت أن الاستيرادات الداخلية تعمل لكن لا ينبغي لها—فالواجهة البرمجية العامة تُعرَّف بصادرات `index.ts`، لكن لا شيء يفرضها بعد.

## Navigate the application (التنقّل في التطبيق)

تتضمّن لوحة المعلومات توجيهًا (routing)—بخلاف تهيئة federation التي كان فيها عرض تحليلات واحد فقط.

1. انقر **“الإعدادات”** في تنقّل الشريط الجانبي
2. تُحمَّل صفحة الإعدادات عارضةً معلومات المؤسسة (Pulse Inc., pro plan)
3. انقر **“التحليلات”** للعودة—فبيانات التحليلات ما زالت محمّلة

> **ملاحظة**
>
> تُحمَّل المسارات تحميلًا كسولًا باستخدام `React.lazy()` و`Suspense`. وعندما تنتقل إلى الإعدادات أول مرة، يستورد React وحدة المسار ديناميكيًا. ويظهر مكوّن `LoadingSkeleton` أثناء الاستيراد. وفي التنقّلات اللاحقة تُخزَّن الوحدة في ذاكرة مؤقتة.

### Checkpoint (نقطة تحقّق)

يعمل التنقّل بين التحليلات والإعدادات. ويُبرز الشريط الجانبي المسار النشط. وتحمّل الصفحتان بياناتهما من معالِجات MSW البديلة المُحاكاة.

![صفحة الإعدادات مع بيانات المؤسسة](/images/kinney/c6b8b7c887d5b50b.webp)

![صفحة المستخدمين مع قائمة المستخدمين](/images/kinney/a6230313af9a8515.webp)

## Solution (الحل)

إن احتجت إلى اللحاق، فالحالة المكتملة لهذا التمرين متاحة على فرع `02-streaming-start`:

```bash
git checkout 02-streaming-start
pnpm install
```

## Stretch goals (أهداف إضافية)

- **أضف مكوّنًا جديدًا إلى `packages/analytics`:** أنشئ مكوّن `summary-header.tsx`، وصدّره من `index.ts`، واستخدمه في لوحة المعلومات. ولاحظ كيف يعمل تكامل TypeScript عبر الحد.
- **استكشف واجهة API البديلة المُحاكاة:** افتح `mocks/src/handlers.ts` وغيّر التأخير على `/api/analytics/summary` من `200` إلى `3000`. ولاحظ كيف تتصرّف حالة التحميل عندما تكون واجهة API بطيئة.
- **تتبّع مخطط الاعتماد:** بدءًا من `apps/dashboard/package.json`، تتبّع أي حزم تعتمد على أي. وارسم المخطط. فهذا هو المخطط الذي سيُحسّنه Turborepo في التمرين 4.

## What's next (ما التالي)

لقد جرّبت التركيب build time: خادم تطوير واحد، وأنواع وقت التصريف عبر الحدود، وإعادة تحميل فورية. تجلب لوحة معلومات التحليلات ثلاث واجهات API بسرعات مختلفة، لكنها الآن تُحلّ كلها معًا كحالة تحميل واحدة. وفي التمرين التالي ستضيف SSR بالبث وحدود Suspense لتصيير كل قسم تدريجيًا مع وصول بياناته.
