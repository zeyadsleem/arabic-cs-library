---
title: "Exercise 1: Runtime Composition (تمرين 1: التركيب وقت التشغيل)"
lang: ar
source: "https://stevekinney.com/courses/enterprise-ui/runtime-composition-exercise"
---

لنلقِ نظرة على إعداد واجهة مصغّرة **runtime (وقت التشغيل)**. سنربط قشرة مضيف ووحدة تحليلات بعيدة باستخدام [اتحاد الوحدات](https://stevekinney.com/courses/enterprise-ui/module-federation). فحمّل تطبيق **host (المضيف)** (المنفذ `3000`) لوحة التحليلات من وحدة بعيدة تُبنى وتُقدَّم بشكل منفصل (المنفذ `3001`) runtime. وعلى الطريق ستهيّئ تفاوض **shared dependencies (الاعتمادات المشتركة)**، وتكتشف أن [سياق React](https://react.dev/reference/react/createContext) لا يستطيع عبور حدود **federation (الاتحاد)**، وتحلّ مشكلة التواصل العابر للحدود باستخدام [nanostores](https://github.com/nanostores/nanostores).

## Why it matters (لماذا يهمّ هذا)

تمنح الواجهات المصغّرة runtime الفرق عمليات بناء ونشرًا مستقلة—لكنها تأتي بكلف تشغيلية حقيقية. خادما تطوير، وبيانات مدخل **remote module (وحدة بعيدة)**، وتفاوض shared dependencies، وإدارة حالة عابرة للحدود. وفي رأيي المتواضع، تحتاج إلى أن تعيش تلك الكلف بنفسك كي تتخذ قرارًا معماريًا مستنيرًا بشأن ما إذا كنت تحتاج فعلًا التركيب runtime أم أن التركيب **build time (وقت البناء)** ([التمرين 2](https://stevekinney.com/courses/enterprise-ui/build-time-composition-exercise)) هو الأنسب.

## Prerequisites (المتطلبات المسبقة) {#prerequisites}

تستطيع *على الأرجح* أن تكتفي بإصدارات أقدم قليلًا من كليهما. لكن، من أجل سلامة عقلك، لنفترض أن لديك الإصدارات التالية من المتطلبات المسبقة.

في هذا التمرين، نعمل عبر مستودع [enterprise-ui-federation](https://github.com/stevekinney/enterprise-ui-federation).

- [Node](https://nodejs.org/) 24+
- [pnpm](https://pnpm.io/) 10+

## Setup (التهيئة)

```bash
pnpm install
pnpm dev
```

افتح [http://localhost:3000](http://localhost:3000/) (**تطبيق host**) و[http://localhost:3001](http://localhost:3001/) (**remote module المستقلة**).

## Explore the federation setup (استكشف إعداد الاتحاد)

لنبدأ بمشاهدة التطبيق العامل، ثم نفهم كيف يربط [اتحاد الوحدات](https://stevekinney.com/courses/enterprise-ui/module-federation) القطع معًا.

### Explore in the browser (استكشف في المتصفح)

1. افتح [http://localhost:3000](http://localhost:3000/)
2. افتح **DevTools** → تبويب **الشبكة (Network)**
3. ابحث عن `mf-manifest.json` وهو يُحمَّل من المنفذ 3001
4. سترى أيضًا ملفات الحزم محمَّلة من remote module—وهي شيفرة لوحة التحليلات، مُقدَّمة من خادم تطوير remote module.

[وإليك مثال](https://gist.github.com/stevekinney/47acdccfd1a3e3a7230d4d8f28b16023) عمّا يمكن أن تتوقعه من `mf-manifest.json`.

على أي حال، *ينبغي* أن ترى لوحة التحليلات تُحمَّل داخل قشرة host. ويعرض الشريط الجانبي **Grace Hopper** وتحته **admin** بنص رمادي، وتعرض المساحة الرئيسية شاشة التحليلات مع بطاقات إحصاءات ومخطط. وفي تبويب الشبكة، يمكنك رؤية `mf-manifest.json` وملفات الحزم قادمة من `localhost:3001`.

![قشرة المضيف تعرض شارة «Not authenticated»](/images/kinney/f645da17213f4c60.webp)

> **ملاحظة**
>
> ستلاحظ أيضًا شارة كهرمانية «Not authenticated» في ترويسة لوحة التحليلات—رغم أن الشريط الجانبي يعرض مستخدمًا مسجّل الدخول. وهذا مقصود. إنه العطل الذي ستحقّق فيه في الخطوة 3 وتصلحه في الخطوة 4.

والآن لننظر إلى التهيئة التي تجعل هذا يعمل.

### What to look at (ما الذي تنظر إليه)

افتح [`host/rsbuild.config.ts`](https://github.com/stevekinney/enterprise-ui-federation/blob/main/host/rsbuild.config.ts) وابحث عن تهيئة `remotes`:

*host/rsbuild.config.ts*

```typescript
remotes: {
  remoteAnalytics:
    "remoteAnalytics@http://localhost:3001/mf-manifest.json",
},
```

يخبر هذا host بمكان إيجاد بيان وحدات remote module runtime. والبيان (`mf-manifest.json`) هو العقد بين host وـ remote module: فهو يسرد كل وحدة تكشفها remote module، وأي حزم JavaScript تنفّذها، وأي اعتمادات مشتركة تعلنها remote module. ويجلب host ملف JSON هذا في **runtime**، *قبل* تحميل أي شيفرة من remote module، فيعرف ما هو متاح ويستطيع التفاوض على shared dependencies. ولهذا يجب أن يعمل خادما التطوير *كليهما* في الوقت نفسه: فـ host يُجري طلب شبكة إلى المنفذ `3001` عند كل تحميل صفحة.

> **ملاحظة**
>
> رأيت `mf-manifest.json` بالفعل في تبويب الشبكة. ذلك الطلب هو تفاوض اتحاد الوحدات runtime في أبهى صوره: يتفق host وـ remote module على shared dependencies والوحدات المتاحة قبل تنفيذ أي شيفرة من remote module.

افتح [`remote-analytics/rsbuild.config.ts`](https://github.com/stevekinney/enterprise-ui-federation/blob/main/remote-analytics/rsbuild.config.ts) وابحث عن تهيئة `exposes`:

*remote-analytics/rsbuild.config.ts*

```typescript
exposes: {
  "./analytics-dashboard": "./src/analytics-dashboard",
},
```

يعلن هذا الوحدات التي تتيحها remote module للمستهلكين. فكّر في `exposes` كسطح الواجهة البرمجية العام للوحدة البعيدة: فالمسارات المدرجة هنا وحدها قابلة للاستيراد من المستهلكين. ويصير المفتاح على اليسار (`"./analytics-dashboard"`) مسار الاستيراد الذي يستخدمه المستهلكون (مثل `import("remoteAnalytics/analytics-dashboard")`)، أما القيمة على اليمين فهي ملف المصدر الفعلي.

افتح [`host/src/app.tsx`](https://github.com/stevekinney/enterprise-ui-federation/blob/main/host/src/app.tsx) لترى الاستيراد الديناميكي:

*host/src/app.tsx*

```typescript
const AnalyticsDashboard = React.lazy(() => import('remoteAnalytics/analytics-dashboard'));
```

يحمّل host مكوّن remote module تحميلًا متأخرًا runtime. فهو غير محزَّم في بناء host. أما [`React.lazy`](https://react.dev/reference/react/lazy) مقترنًا بـ`import()` الديناميكي فيعني أن المتصفح لا ينزّل حزم JavaScript الخاصة بـ remote module إلا عندما يُصيَّر `<AnalyticsDashboard />` أول مرة، لا عند تحميل الصفحة الأولى.

> **ماذا لو تجاهلت `React.lazy` واستخدمت استيرادًا ساكنًا؟**
>
> قد تجرّب `import AnalyticsDashboard from 'remoteAnalytics/analytics-dashboard'`—وهو استيراد عادي في المستوى الأعلى. سيفشل هذا build time. فوحدة `remoteAnalytics` غير موجودة في `node_modules` لدى host: فحلّها يحدث *runtime* من وقت تشغيل اتحاد الوحدات، لا build time من المُجمِّع. فالاستيراد الساكن يخبر المُجمِّع أن يحلّ الوحدة ويحزمها أثناء خطوة البناء، والمُجمِّع لا يعرف ما هو `remoteAnalytics`. أما `import()` الديناميكي فيعمل لأن اتحاد الوحدات يعترضه runtime ويوجّهه عبر حلّ الوحدات الخاص به، فيجلب شيفرة remote module عبر الشبكة. و`React.lazy` مجرد غلاف مريح يحوّل ذلك `import()` الديناميكي إلى مكوّن يعرف React كيف يصيّره مع حدّ `<Suspense>`.

افتح [`host/src/index.tsx`](https://github.com/stevekinney/enterprise-ui-federation/blob/main/host/src/index.tsx)—وستلاحظ أنه مجرد `import("./bootstrap")`. فهذا الحدّ غير المتزامن مطلوب كي يعمل تفاوض الوحدات المشتركة في اتحاد الوحدات. وبدونه، تفشل الوحدات المشتركة المتلهّفة في الحلّ.

> **لماذا يحتوي `index.tsx` على استيراد ديناميكي فحسب**
>
> تفاوض الوحدات المشتركة في اتحاد الوحدات غير متزامن: فعلى runtime أن يتصل بكل الـ remote modules المسجَّلة ويحلّ أي إصدار من كل اعتماد مشترك سيُستخدم قبل أن تعمل أي شيفرة تطبيق. ولو استورد `index.tsx` شيفرة تطبيق بشكل تزامني، لنُفّذت تلك الشيفرة قبل اكتمال التفاوض وحصلت على خطأ وقت تشغيل: `Uncaught Error: Shared module is not available for eager consumption`. أما `import("./bootstrap")` الديناميكي فيؤجّل كل شيء حتى يصير وقت تشغيل federation جاهزًا.

### Checkpoint (نقطة تحقق)

رأيت التطبيق العامل في المتصفح وفهمت التهيئة التي تشغّله: `remotes` لدى host وهي تشير إلى عنوان البيان، و`exposes` لدى remote module وهي تعلن وحداتها العامة، والاستيراد الديناميكي المتأخر في host، والحدّ غير المتزامن في `index.tsx`.

## Shared dependency negotiation (تفاوض الاعتمادات المشتركة)

يستخدم كل من host وـ remote module React. وبلا تهيئة shared dependencies، سيحزم كل منهما نسخته الخاصة—وهو ما يكسر الخطافات والسياق وكل ما يعتمد على نسخة React واحدة.

### What to look at (ما الذي تنظر إليه)

في ملفي تهيئة rsbuild ([`host/rsbuild.config.ts`](https://github.com/stevekinney/enterprise-ui-federation/blob/main/host/rsbuild.config.ts) و[`remote-analytics/rsbuild.config.ts`](https://github.com/stevekinney/enterprise-ui-federation/blob/main/remote-analytics/rsbuild.config.ts))، ابحث عن تهيئة `shared`. ويضبط الملفان `singleton: true` و`eager: true` على كل shared dependencies:

*rsbuild.config.ts (shared)*

```typescript
shared: {
  react: { singleton: true, eager: true },
  "react-dom": { singleton: true, eager: true },
  nanostores: { singleton: true, eager: true },
  "@nanostores/react": { singleton: true, eager: true },
  "@pulse/shared": { singleton: true, eager: true },
},
```

- **`singleton: true`**: لا تُحمَّل إلا نسخة واحدة من React، حتى لو أعلن host وـ remote module إصدارين مختلفين. ويختار وقت تشغيل اتحاد الوحدات أعلى إصدار متوافق متاح ويفرض استخدام نسخة واحدة بالضبط. وبدون ذلك، يحمّل كل مشارك نسخته الخاصة، وهو ما يكسر كل ما يعتمد على نسخة وحدة واحدة: فخطافات React والسياق وـ **stores (المخازن)** كلها تقع في هذه الفئة. وهذا القيد عام: فإن أعلن *أي* مشارك وحدة كأحادية النسخة، فرضها runtime على الجميع، فيستطيع host حماية سلامته حتى إن نسيَت وحدة بعيدة ضبطها.
- **`eager: true`**: يحمّل الجانبان الوحدات المشتركة فورًا. وبدون `eager: true`، تتوقع remote module أن يوفّر *host* وحدات مشتركة مثل React runtime. وهذا يعمل عند التحميل عبر مضيف، لكنه يعني أن remote module لا تستطيع الإقلاع وحدها: فليس لديها من أين تحصل على React. أما `eager: true` فتحزم React مباشرةً في مخرجات remote module كبديل احتياطي مكتفٍ بذاته. وما زال وقت تشغيل federation يزيل التكرار runtime عند وجود host، فلن تنتهي بنسختين من React في الإنتاج؛ و`eager` تضمن فقط أن يبقى النمط المستقل (`localhost:3001`) عاملًا.

> **عن Nanostores**
>
> يظهر [`@nanostores/react`](https://npm.im/@nanostores/react) في تهيئة المشاركة لدى remote module رغم أنه ليس في `package.json` الخاصة بها بعد—وهذا مقصود. فقد هُيّئ مسبقًا كي تكون إزالة التكرار في federation جاهزة عندما تثبّت الحزمة في **الخطوة 4c**. ولن تحتاج إلى لمس التهيئة لاحقًا.

**تجربة:** أضف `requiredVersion` و`strictVersion` إلى مدخل React القائم لديك في [`rsbuild.config.ts`](https://github.com/stevekinney/enterprise-ui-federation/blob/main/remote-analytics/rsbuild.config.ts) الخاص بـ remote module. أبقِ `singleton: true` و`eager: true` في مكانهما، وأضف الحقلين الجديدين فقط:

*rsbuild.config.ts (shared)*

```typescript
shared: {
  react: {
    singleton: true,
    eager: true,
    requiredVersion: "^19.0.0",
    strictVersion: true,
  },
  // ... other shared entries unchanged
},
```

مع `strictVersion: true`، يرمي اتحاد الوحدات خطأً إن لم يلبِّ الإصدار الموفَّر شرط `requiredVersion`. واستخدام `"^19.0.0"` هنا سيُشغّل الخطأ لأن هذا المشروع يستخدم React 18. أوقف خوادم التطوير (`Ctrl+C`)، وشغّل `pnpm dev` مرة أخرى، ثم افتح `http://localhost:3001`. وستصير الصفحة **فارغة** (فلا يبدأ React أبدًا)، وسترى عدم توافق الإصدار في **DevTools → Console**:

```
Error: [ Federation Runtime ]: Version 18.3.1 from remoteAnalytics of shared singleton module react does not satisfy the requirement of remoteAnalytics which needs ^19.0.0)
```

وهذا مقصود: فقد رفضت remote module إصدار React المتاح قبل أن تُصيَّر أي واجهة. وهكذا تلتقط انحراف الإصدارات بين remote modules تُنشر باستقلال.

![صفحة فارغة بعد خطأ عدم توافق الإصدار](/images/kinney/e30f5dd1ded90d7d.webp)

**أزل الحقلين وأعد التهيئة الأصلية قبل المتابعة.** أوقف خوادم التطوير وشغّل `pnpm dev` مرة أخرى لالتقاط التهيئة المُرجَعة.

### Checkpoint (نقطة تحقق)

ينبغي أن تكون الطرفية نظيفة: بلا أخطاء وحدات مشتركة. ولا تُحمَّل إلا نسخة واحدة من React. وإن كانت React DevTools مثبَّتة لديك، فسترى شجرة React واحدة تمتد عبر مكونات host وـ remote module معًا.

> **رسائل `[Federation Runtime] Warn`**
>
> قد ترى هذه في الطرفية طوال التمرين. وتظهر كلما هُيّئ اعتماد مشترك بلا `requiredVersion` صريحة (وهو حال معظم المدخلات في تهيئة المشاركة لدينا). وليست أخطاء، بل رسائل إعلامية فحسب من وقت تشغيل اتحاد الوحدات عن تفاوض الإصدارات. ويمكنك تجاهلها بأمان.

## The auth context problem (مشكلة سياق المصادقة)

والآن انظر إلى لوحة التحليلات بعناية أكبر. ثمة شيء خطأ.

### Spot the bug (اكتشف العطل)

1. انظر إلى **التنقل في الشريط الجانبي**: فهو يعرض «Grace Hopper» بدور «admin». ولدى host بيانات المصادقة.
2. انظر إلى ترويسة **لوحة التحليلات**: فهي تعرض شارة كهرمانية **«Not authenticated»**. أما remote module فـ*لا* تملك بيانات المصادقة.

### Why this happens (لماذا يحدث هذا)

يعتمد سياق React على هوية الكائن: فيجب أن يُنتج استدعاء `createContext()` نفسه الكائن نفسه على الجانبين. وفي إعداد اتحادي، تنشئ الحزم المبنية منفصلةً كائنات سياق منفصلة، فلا يتطابق الموفّر والمستهلك أبدًا.

```
sequenceDiagram
    participant Host as Host Bundle
    participant Context as React Context Registry
    participant Remote as Remote Bundle

    Host->>Context: createContext() → ContextA
    Host->>Context: Provide value via ContextA
    Remote->>Context: createContext() → ContextB
    Remote->>Context: useContext(ContextB)
    Context-->>Remote: Default value (no match)
    Note over Host,Remote: ContextA !== ContextB—different object identity
```

افتح [`host/src/shell/auth-provider.tsx`](https://github.com/stevekinney/enterprise-ui-federation/blob/main/host/src/shell/auth-provider.tsx). فـ host يجلب المستخدم الحالي من `/api/users/me` ويوفّره عبر سياق React:

*host/src/shell/auth-provider.tsx*

```typescript
const AuthContext = createContext<AuthContextType>({ ... });

export function AuthProvider({ children }) {
  // Fetches user, provides via context
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
```

والآن افتح [`remote-analytics/src/analytics-dashboard.tsx`](https://github.com/stevekinney/enterprise-ui-federation/blob/main/remote-analytics/src/analytics-dashboard.tsx). وابحث عن قيم المصادقة المكتوبة مباشرةً قرب أعلى المكوّن:

*remote-analytics/src/analytics-dashboard.tsx*

```typescript
// THE BUG: This component has no access to the host's auth context.
// It cannot read the current user or auth token.
// On the main branch, this is intentionally broken.
const isAuthenticated = false;
const userName: string | null = null;
```

*ملاحظة:* هذه مكتوبة مباشرةً لأن سياق React لا يستطيع عبور حدود federation

لا سبيل للوحدة البعيدة إلى الوصول إلى سياق React لدى host. فرغم أن `<AnalyticsDashboard />` يُصيَّر *داخل* `<AuthProvider>` لدى host، فإن شيفرة المكوّن *بُنيت منفصلة*. ولا يعبر سياق React حدود اتحاد الوحدات: فحلّ وحدة React لدى remote module يرى كائن سياق مختلفًا عن الذي يراه host.

> **يُطابَق سياق React بهوية الكائن، لا بالنوع.**
>
> عندما ينادي host `createContext(...)`، يعود إليه كائن JavaScript محدد—لنسمّه `ContextA`. وعندما تنادي الحزمة المبنية منفصلةً في remote module `createContext(...)` كذلك (أو تستورد ما يبدو أنه السياق نفسه من ملف مشترك)، يعود إليها كائن JavaScript *مختلف* هو `ContextB`. ويعمل خُطّاف [`useContext`](https://react.dev/reference/react/useContext) في React بالصعود في شجرة المكوّنات للعثور على `<Context.Provider>` يكون كائن سياقه `===` للكائن الممرَّر. فـ`<AuthContext.Provider>` لدى host يوفّر `ContextA`؛ أما `useContext(AuthContext)` لدى remote module فيطلب `ContextB`. ولا يتطابقان أبدًا—فتقرأ remote module القيمة الافتراضية دائمًا.
>
> قد تظن: «صدّر السياق من `@pulse/shared` واستورده في الموضعين». حتى هذا لن يعمل: فهوية سياق React تقوم على *نسخة الوحدة*، لا على النوع. فأنواع TypeScript تُمحى وقت التصريف؛ وما يهم runtime هو هل تلقّى جزءا الشيفرة *كائن JavaScript نفسه*. ومع اتحاد الوحدات، ما لم تُعلَن حزمة كاعتماد مشترك أحادي النسخة، يقيّمها host وـ remote module باستقلال—فيُشغَّل `createContext()` مرتين، منتجًا كائنين متمايزين. ونقل `createContext` إلى حزمة مشتركة لا يفيد إلا إن كانت تلك الحزمة نفسها وحدة مشتركة أحادية النسخة.

### Checkpoint (نقطة تحقق)

فهمت لماذا تعرض لوحة التحليلات **Not authenticated**: فأشجار سياق React لا تمتد عبر حدود federation. ولدى host بيانات المصادقة، لكن remote module لا تستطيع الوصول إليها عبر آليات React المدمجة.

## Cross-boundary communication (التواصل العابر للحدود)

الحل هو استخدام مكتبة إدارة حالة مستقلة عن إطار العمل يستطيع host وـ remote module مشاركتها. و`nanostores` مثبَّتة بالفعل في `@pulse/shared`، وكل ما تحتاجه هو إنشاء store وربطه.

### Create the auth store (أنشئ مخزن المصادقة)

أنشئ ملفًا جديدًا `shared/src/auth-store.ts` (ملاحظة: [`auth.ts`](https://github.com/stevekinney/enterprise-ui-federation/blob/main/shared/src/auth.ts) موجود بالفعل في ذلك المجلد، وهو يحوي أدوات قناة البث ولا علاقة له بما تحتاجه هنا):

> **ما هي ذرّة nanostore؟**
>
> `atom` أبسط عنصر أولي في nanostores: حاوية تفاعلية لقيمة واحدة. واستدعاء `atom(initialValue)` يعيد كائن مخزن بثلاث دوال: `.get()` لقراءة القيمة الحالية، و`.set(newValue)` لكتابة قيمة جديدة وإخطار كل المشتركين، و`.subscribe(callback)` للاستماع إلى التغييرات. ويغلّف خُطّاف `useStore` من [`@nanostores/react`](https://github.com/nanostores/react) الدالة `.subscribe()` في خُطّاف React، فيعيد تصيير المكوّن كلما تغيّرت قيمة الذرّة. والذرّة نفسها بلا أي اعتماد على React: فهي JavaScript صرفة، ولهذا بالضبط تستطيع عبور حدود أطر العمل وـ federation التي لا تستطيع العناصر الأولية الخاصة بـReact عبورها.

*shared/src/auth-store.ts*

```typescript
import { atom } from 'nanostores';
import type { AuthContext } from './types';

export const authStore = atom<AuthContext>({
  user: null,
  isAuthenticated: false,
  token: null,
});
```

ثم أضف التصدير التالي إلى [`shared/src/index.ts`](https://github.com/stevekinney/enterprise-ui-federation/blob/main/shared/src/index.ts):

*shared/src/index.ts*

```typescript
export * from './auth-store';
```

### Write to the store from the host (اكتب إلى المخزن من المضيف)

افتح [`host/src/shell/auth-provider.tsx`](https://github.com/stevekinney/enterprise-ui-federation/blob/main/host/src/shell/auth-provider.tsx). واستورد store وحدّثه عند تغيّر حالة المصادقة.

أضف استيرادًا ثانيًا من `@pulse/shared`—وأبقِه منفصلًا عن الاستيراد الحالي الخاص بالأنواع وحده، لأن هذا استيراد لقيمة وقت تشغيل:

> **ملاحظة**
>
> تُمحى صيغة `import type` في TypeScript كليًا وقت التصريف: فهي موجودة لفحص الأنواع فقط ولا تنتج أي مخرجات JavaScript. ولا يمكن تضمين قيمة وقت تشغيل مثل `authStore` في عبارة `import type`. وإبقاؤهما في سطري `import` منفصلين أوضح طريقة للإشارة إلى أي الاستيرادات للأنواع وحدها وأيها يحمل شيفرة وقت تشغيل.

*host/src/shell/auth-provider.tsx*

```typescript
import type { User, AuthContext as AuthContextType } from '@pulse/shared';
import { authStore } from '@pulse/shared';
```

داخل `useEffect`، اكتب إلى مخزن nanostores مباشرةً بعد استدعائي الحالة القائمين في كتلة `try`:

*host/src/shell/auth-provider.tsx*

```typescript
try {
  const response = await fetch('/api/users/me');
  const data: User = await response.json();
  setUser(data);
  setToken('mock-jwt-token-' + data.id);
  authStore.set({
    user: data,
    isAuthenticated: true,
    token: 'mock-jwt-token-' + data.id,
  });
} catch (error) {
  console.error('Failed to fetch current user:', error);
}
```

*ملاحظة:* يكتب إلى مخزن nanostores المشترك كي تستطيع remote module قراءته

### Read from the store in the remote (اقرأ من المخزن في الوحدة البعيدة)

أولًا، أضف `@nanostores/react` إلى remote module كي تستطيع استخدام ارتباطات React. وفي طرفية منفصلة (لا التي تشغّل `pnpm dev`)، شغّل من جذر المستودع:

```bash
pnpm --filter @pulse/remote-analytics add @nanostores/react
```

> **لماذا؟**
>
> يستخدم pnpm عزلًا صارمًا للوحدات: فلا تستطيع كل حزمة أن تستورد إلا اعتماداتها المعلنة. فرغم أن `@pulse/shared` يعتمد بالفعل على `@nanostores/react`، تحتاج remote module إلى إعلانها الخاص لحلّ الاستيراد build time. أما runtime، فتهيئة الأحادية النسخة في اتحاد الوحدات تضمن ألا تُحمَّل إلا نسخة واحدة.

والآن افتح [`remote-analytics/src/analytics-dashboard.tsx`](https://github.com/stevekinney/enterprise-ui-federation/blob/main/remote-analytics/src/analytics-dashboard.tsx). واستبدل قيم المصادقة المكتوبة مباشرةً بمخزن nanostores.

أضف هذين الاستيرادين:

*remote-analytics/src/analytics-dashboard.tsx*

```typescript
import { useStore } from '@nanostores/react';
import { authStore } from '@pulse/shared';
```

داخل المكوّن، ابحث عن كتلة التعليق `// THE BUG` وسطري `const` المكتوبين مباشرةً تحتها واحذفها، ثم استبدلها بمخزن nanostores:

```typescript
// Delete these five lines:
// THE BUG: This component has no access to the host's auth context.
// It cannot read the current user or auth token.
// On the main branch, this is intentionally broken.
const isAuthenticated = false;
const userName: string | null = null;
```

*remote-analytics/src/analytics-dashboard.tsx*

```typescript
// Add these three lines in their place:
const auth = useStore(authStore);
const isAuthenticated = auth.isAuthenticated;
const userName = auth.user?.name ?? null;
```

*ملاحظة:* يقرأ من نسخة الذرّة نفسها التي يكتب إليها host

### Why this works (لماذا ينجح هذا)

ثمة أمران يجعلان هذا ينجح:

1. **`@pulse/shared` اعتماد مشترك أحادي النسخة** في ملفي تهيئة rsbuild. هذا يعني أن host وـ remote module يتشاركان نسخة الوحدة نفسها بالضبط من `@pulse/shared` runtime: فالذرّة `authStore` التي ينشئها `atom(...)` في `auth-store.ts` هي الكائن نفسه في host وـ remote module معًا.
2. **`nanostores` و`@nanostores/react` اعتمادان مشتركان أحاديا النسخة أيضًا.** وهذا يضمن أن مكتبة store وارتباطاتها بـReact نسخة واحدة على الجانبين، فيشترك `useStore()` في remote module في الذرّة نفسها التي يكتب إليها host.

وعندما ينادي host `authStore.set(...)`، يرى خُطّاف `useStore(authStore)` في remote module التحديث فورًا، لأنهما حرفيًا الكائن نفسه في الذاكرة.

> **ارتباط الأحادية النسخة حمولة إنشائية.**
>
> كل جزء من هذا الحل يعتمد على إعلان `@pulse/shared` كاعتماد مشترك أحادي النسخة في ملفي تهيئة rsbuild. فلو غاب عن `shared`، لحزم اتحاد الوحدات نسخة منفصلة من `@pulse/shared` في host وـ remote module معًا. وحينها يكتب `authStore.set(...)` لدى host إلى كائن ذرّة واحد، بينما يشترك `useStore(authStore)` لدى remote module في كائن ذرّة مختلف تمامًا لا يتلقى أي تحديثات قط. وسترى «Not authenticated» إلى الأبد، بلا خطأ وبلا سبب ظاهر. وينطبق الأمر نفسه على `nanostores` نفسها: فلو تكررت المكتبة التي تنفّذ `.subscribe()` و`.set()`، لغدت الاشتراكات المُنشأة على إحدى النسختين غير مرئية للأخرى. ويجب أن تكون الحزم الثلاث كلها—`@pulse/shared` و`nanostores` و`@nanostores/react`—أحادية النسخة كي تعمل التفاعلية العابرة للحدود.

> **إن كانت الشارة ما زالت تقول «Not authenticated»**
>
> بعد إجراء هذه التغييرات، تحقق من إدراج `@pulse/shared` في تهيئة `shared` في ملفي `rsbuild.config.ts`. فبدون ذلك، تحزم كل جهة نسختها الخاصة من `@pulse/shared` وتنشئ نسخ ذرّات منفصلة: يكتب host إلى ذرّة وتقرأ remote module من أخرى مختلفة.

وهذا هو الإدراك الجوهري: **الحالة المستقلة عن إطار العمل (nanostores، وBroadcastChannel، والأحداث المخصصة) تعبر الحدود التي لا تستطيع الحالة الخاصة بإطار العمل (سياق React) عبورها**—لكن فقط إن كانت الوحدة التي تنشئ الحالة مشتركة بين الجانبين.

أوقف خوادم التطوير (`Ctrl+C`) وشغّل `pnpm dev` مرة أخرى لالتقاط الملف الجديد، والتصدير الجديد، والاعتماد المثبَّت حديثًا. ثم افتح [http://localhost:3000](http://localhost:3000/).

### Checkpoint (نقطة تحقق)

تعرض لوحة التحليلات الآن شارة خضراء **«Viewing as: Grace Hopper»** بدل الشارة الكهرمانية «Not authenticated». فسياق المصادقة يتدفق من host إلى remote module عبر مخزن nanostores المشترك.

![التطبيق بعد الإصلاح يعرض Viewing as Grace Hopper](/images/kinney/257dcc36abbba701.webp)

## Stretch goals (أهداف إضافية)

- [BroadcastChannel للتواصل العابر للحدود](https://stevekinney.com/courses/enterprise-ui/broadcast-channel): طبّق المصادقة العابرة للحدود نفسها باستخدام واجهة `BroadcastChannel` في المتصفح بدل nanostores—بلا حاجة إلى اعتمادات مشتركة أحادية النسخة.
- [حدود الأخطاء واتحاد الوحدات](https://stevekinney.com/courses/enterprise-ui/error-boundaries-and-federation): أوقف خادم تطوير remote module، وأعد تحميل host، واكتشف لماذا لا تستطيع حدود أخطاء React التقاط أعطال federation.
- [الوحدات البعيدة المستقلة](https://stevekinney.com/courses/enterprise-ui/standalone-remotes): زُر `localhost:3001` مباشرةً وافهم لماذا النمط المستقل أهم قرار لتجربة المطوّر في معمارية اتحادية.

## Runtime vs. build-time composition (التركيب وقت التشغيل مقابل وقت البناء)

لقد خضت الآن الكلفة التشغيلية الكاملة لاتحاد الوحدات. وقبل المتابعة، يجدر أن نكون صادقين بشأن أين تبرَّر تلك الكلفة وأين لا تبرَّر.

### Where runtime composition wins (أين يتفوق التركيب وقت التشغيل)

**عمليات النشر المستقلة.** هذا هو السبب الوحيد للتوجه إلى اتحاد الوحدات. فعندما تصدر فرقة التحليلات وفرقة القشرة وفق جدولين مختلفين، يتيح لهما التركيب runtime النشر باستقلال: فيجلب host ما تقدمه remote module حاليًا بلا إصدار منسّق. ولا تمنحك أي استراتيجية تركيب أخرى ذلك.

**عزل التقنيات.** لأن الحدّ عقد شبكي (البيان ومسارات الوحدات المكشوفة)، تستطيع remote modules مختلفة استخدام أطر عمل مختلفة، أو إصدارات React مختلفة، أو حتى أدوات بناء مختلفة—ما دامت تكشف واجهة متوافقة. فيمكن أن يحمّل مضيف React 18 وحدة بعيدة بـReact 19، أو تمزج React وVue، بطرق لا تستطيع حزمة مشتركة استيعابها.

**الخنق التدريجي.** تستطيع وحدة بعيدة أن تلفّ شيفرة قديمة وتكشفها كمكوّن حديث. ولا يحتاج host إلى معرفة ذلك أبدًا. وهذا يجعل اتحاد الوحدات أداة عملية لترحيل التطبيقات القديمة الكبيرة بلا إعادة كتابة جذرية—وهو ما ستستكشفه مباشرةً في [التمرين 9](https://stevekinney.com/courses/enterprise-ui/strangler-fig-and-codemods-exercise).

### Where it costs you (أين تكلّفك)

**تجربة المطوّر.** شغّلت خادمَي تطوير، وهيّأت عناوين بيانات، ونقّحت أخطاء إقلاع غير متزامن، وتصارعت مع علمَي `singleton`/`eager`. لا شيء من ذلك موجود في مستودع أحادي بمساحة عمل. وضريبة تجربة المطوّر حقيقية ومستمرة: فكل مطوّر جديد في الفريق يحتاج إلى فهم طوبولوجيا federation قبل أن ينقّح بفعالية.

**سلامة الأنواع تتوقف عند الحدّ.** فلا يستطيع TypeScript أن يرى عبر مدخل وحدة بعيدة. ويعيد `import('remoteAnalytics/analytics-dashboard')` لدى host النوع `any` إلا إن كنت تحافظ يدويًا على بدائل تعريفات أنواع أو تستخدم إضافة تولّدها. والأخطاء التي كانت ستُلتقط وقت التصريف في مستودع أحادي تصير أعطالًا runtime في الإنتاج.

**إدارة الحالة تصير قيدًا.** فسياق React، ومخازن Zustand، وRedux، وأي مكتبة حالة أخرى تعتمد على نسخة الوحدة، تنكسر بصمت عبر حدود federation. وعليك أن تتوجه إلى عناصر أولية مستقلة عن إطار العمل—nanostores، وBroadcastChannel، والأحداث المخصصة—وأن تعلن كل شيء مشترك كأحادي النسخة. وهذا يعمل، لكنه يضيف طبقة تعقيد لا وجود لها في التركيب build time.

**أنماط الفشل غير مرئية.** فعندما يفشل تحميل وحدة بعيدة، لا تستطيع حدود أخطاء React التقاط خطأ وقت تشغيل federation: فتحصل على قسم فارغ بلا أي إشارة مرئية إلى ما جرى. ويتطلب التنقيح أن تعرف أن تفحص تبويب الشبكة بحثًا عن طلب البيان، ثم الطرفية بحثًا عن تحذيرات وقت تشغيل federation، ثم عنوان remote module المستقل للتأكد من أنها تعمل أصلًا.

### The decision (القرار)

|  | runtime (federation) | build time (مساحة العمل) |
| --- | --- | --- |
| عمليات النشر المستقلة | نعم | لا |
| فحص الأنواع وقت التصريف | لا (تعريفات يدوية) | نعم، عبر كل الحزم |
| إعادة التحميل الساخن عبر الحدود | لا (أعد بناء remote module) | نعم |
| الحالة العابرة للحدود | nanostores / BroadcastChannel | سياق React |
| تهيئة shared dependencies | مطلوبة (`singleton`, `eager`) | لا حاجة لأي منها |
| خوادم التطوير | واحد لكل وحدة بعيدة + host | واحد |
| تعقيد التنقيح | مرتفع | منخفض |

الاختيار الصحيح هو التركيب build time في الغالبية العظمى من الحالات—إلى أن لا يكون. فإن كانت فرقك تنشر وفق جداول مختلفة، أو كان مستودعك يمتد عبر حدود تقنية لا يمكن توحيدها، فاتحاد الوحدات يستحق كلفته. وإلا فأنت تدفع كلفة تشغيلية إضافية لمشكلة لا تملكها.

## What's next (ما التالي)

لقد لمست فعلًا ما تكلّفه التركيب runtime. والسؤال التالي الطبيعي: ماذا لو استهلكت وحدة التحليلات نفسها كحزمة مساحة عمل عادية—بلا مدخل وحدة بعيدة، ولا بيان، ولا تفاوض اعتمادات مشتركة؟ المنتج نفسه، ومعمار أبسط جذريًا. وهذا ما يستكشفه [التركيب وقت البناء](https://stevekinney.com/courses/enterprise-ui/build-time-composition-exercise).
