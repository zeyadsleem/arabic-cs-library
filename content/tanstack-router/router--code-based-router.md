---
title: "الموجّه المبني على الكود (Code Based Router)"
lang: ar
source: "https://www.youtube.com/watch?v=8_sGz4DHwIA&t=434s"
---

## What we will learn (ماذا سنتعلّم؟)

كل تطبيق يستعمل TanStack Router يحتاج أوّلًا إلى **شجرة مسارات**: عقدةُ جذر، وأبناءُ لها، وأبناءُ للأبناء. وفي هذا الدرس نبني هذه الشجرة بأيدينا داخل الشيفرة: نُنشئ المسارَ الجذر، ثم مسارين أبناء له، أحدهما لصفحة البداية والآخر لصفحة `About`، ثم نركّب الشجرة ونسلّمها إلى الموجّه الذي يعرضها في التطبيق.

فهمُ هذا الأسلوب مهمّ لسببين. أوّلًا، به تعرف ما الذي تولّده المكتبةُ تلقائيًا في الأسلوب المبني على الملفات، فتقرأ الشجرةَ المولَّدة في الدرس التالي وأنت تفهم كلَّ جزء فيها. وثانيًا، الدرسُ يكشف أخطاءً شائعةً في بناء الموجّه يدويًا: أن تعرّف المسارات وتنسى تركيبَ الشجرة، أو أن تنسى `<Outlet />` فلا يظهر محتوى الصفحة أصلًا. وهذه الأخطاءُ تظهر هنا في الصفحة أمام عينيك، لا في سجلّ الأخطاء.

## The explanation (الشرح)

### The root route: the starting point (المسار الجذر: نقطة البداية)

المسارُ الجذر في TanStack Router لا يُعرَّف في ملف، بل يُنشأ باستدعاء `createRootRoute`. وهو مسارٌ بلا عنوان في الرابط، ودائمُ المطابقة، أي أنّه يبقى معروضًا مهما كانت الصفحة التي تتصفّحها. ولأنّه أبوُ كلّ المسارات الأخرى، فإنّ المكوّن الذي نمرّره إليه يُعرض فوق كل صفحة في التطبيق.

والمكوّنُ الذي نمرّره إلى `createRootRoute` مجرّد دالة تُرجع JSX، وليس لازمًا أن يكون في الملف نفسه: يكفي أن نعرّفه في ملفٍ مستقلّ ونستورده هنا. وهذا هو أوّلُ جزءٍ من `src/main.tsx` في هذا الدرس:

```tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import {
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
```

ثمّ يُعرَّف المسارُ الجذر ومكوّنه:

```tsx
const rootRoute = createRootRoute({
  component: () => (
    <div className="bg-green-500 p-2">
      <h1 className="text-2xl font-bold">Root Route</h1>
      <Outlet />
      <TanStackRouterDevtools position="top-right" />
    </div>
  ),
});
```

وفيه ثلاثُ نقاط: `createRootRoute` هي ما ينشئ المسارَ الجذر، و`component` هو المكوّنُ الذي يُعرض دائمًا تحت أيّ صفحة، و`<Outlet />` هو مكانُ ظهور المسار الابن، وسنشرح في قسمٍ لاحق لماذا لا يظهر محتوى الصفحة قبل إضافته.

### Child routes: which route is the parent, and where is its path? (المسارات الأبناء: من هو أبو المسار، وأين عنوانه؟)

لإنشاء المسارات أبناء نستخدم `createRoute`، وهي الدالةُ التي نمرّر إليها الخياراتُ التي تصف المسار: من هو أبوه، وما عنوانه في الرابط، وأيّ مكوّن يُعرض عند زيارته.

```tsx
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: function Index() {
    return (
      <div className="p-2 bg-violet-500">
        <h3 className="text-xl font-bold">Home</h3>
      </div>
    );
  },
});
```

ويُنشأ المسارُ الثاني بالشكل نفسه تقريبًا، مع اختلاف العنوان والمكوّن:

```tsx
const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: function Index() {
    return (
      <div className="p-2 bg-pink-600">
        <h3 className="text-xl font-bold">About</h3>
      </div>
    );
  },
});
```

وهنا ثلاثُ نقاطٍ تستحقّ الانتباه:

1. **`getParentRoute`** دالةٌ تُرجع المسارَ الأب، أي `rootRoute` هنا. ولازم في كلّ مسارٍ من مساراتنا، لأنّها هي التي تتيح للمكتبة أن تعرف موقعَ المسار في الشجرة، وبذلك نحصل على أمانِ الأنواع الذي سنراه لاحقًا.
2. **`path`** هو العنوانُ الذي يطابقه المسارُ في الرابط؛ فالشرطةُ المائلة وحدها لصفحة البداية، و`/about` للصفحة الثانية.
3. **`component`** هو ما يُعرض عند زيارة المسار. ولنا أن نضعه في ملفٍ منفصل ونستورده، لكنّ المؤلّفَ كتبه داخل الملف نفسه لتبسيط المثال.

### Assembling the tree (تركيب الشجرة)

تعريفُ المسارات بأبنائها لا يكفي، فنحتاج كذلك إلى تركيب الشجرة نفسها. ونفعل ذلك بأن نأخذ المسارَ الجذر ونضيف إليه أبناءه:

```tsx
const routeTree = rootRoute.addChildren([indexRoute, aboutRoute]);
```

لاحظ أنّنا نكرّر هنا ما سبق أن ذكرناه في `getParentRoute`: مع أنّ كلَّ مسارٍ يذكر أبوه، تبقى إضافةُ الأبناء إلى الأب ضروريةً لبناء الشجرة. وهذه الشجرةُ يمكن أن تكبر: فإضافةُ أبناء إلى `aboutRoute` أيضًا ممكنة، ثم أبناءَ إليهم، وهكذا يتكوّن تطبيقٌ متشعّب.

### Creating the router and rendering it (إنشاء الموجّه وعرضه)

بعد أن اكتملت الشجرة، نُنشئ الموجّهَ نفسه ونمرّر له الشجرة في خيار `routeTree`، ثم نعرضه مكان التطبيق:

```tsx
const router = createRouter({ routeTree });

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
```

الترتيبُ هنا مهمّ: أوّلًا الشجرة، ثم الموجّه، ثم العرض. أمّا `createRoot` فيأخذ العنصرَ الذي يحمل المعرّف `root` من `index.html`، وهو العنصرُ الذي كان يستضيف التطبيقَ الافتراضي قبل هذا الدرس، ثم نمرّر إليه `RouterProvider` الذي يتولّى عرضَ الموجّه مكانه.

### Why the index page does not show: the role of Outlet (لماذا لا تظهر صفحة البداية؟ دور Outlet)

أوّلُ تشغيلٍ يعرض لك المسارَ الجذر فقط: يظهر الشريطُ الأخضر وعنوانُه، ولا تظهر صفحةُ البداية. والسببُ أنّ المسارَ الجذر يعرض أبناءه، فإذا لم يطلب منهم ذلك فلن تظهر.

والمكانُ الذي يوضع فيه `<Outlet />` داخل المكوّن الجذر هو:

```tsx
    <div className="bg-green-500 p-2">
      <h1 className="text-2xl font-bold">Root Route</h1>
      <Outlet />
      <TanStackRouterDevtools position="top-right" />
    </div>
```

`<Outlet />` هو المكوّنُ المخصّص في TanStack Router لعرض المسارِ الابن في موضعه. وبمجرد إضافته إلى المكوّن الجذر، تظهر صفحةُ البداية، ويصبح الانتقالُ إلى `/about` ممكنًا.

### Devtools: inspecting the route tree (أدوات المطوّر: كشف شجرة المسارات)

أدواتُ المطوّر ثُبِّتت مع المكتبة في الحزمة `@tanstack/react-router-devtools`، ونستوردها هكذا:

```tsx
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
```

ونعرضها في أعلى يمين الشاشة من داخل المكوّن الجذر:

```tsx
      <TanStackRouterDevtools position="top-right" />
```

داخل الأداة تُعرض المسارات، والمعلَّمةُ باللون الأخضر هي المساراتُ المطابَق حاليًا، أي المكوّناتُ المعروضة في هذه اللحظة. وأنت في صفحة البداية، فالأخضرُ هو المسارُ الجذر وصفحةُ البداية معًا. وبالنقر على السهم بجوار أيّ مسار تنتقل إلى `/about`، فيتحوّل الأخضرُ إلى المسار الجذر وصفحة `About`. وكلّما تعمّقت الشجرةُ بمداخلَ متداخلة، ازدادت الأداةُ نفعًا في تتبّع ما يجري داخل الموجّه.

### Why this style is not the preferred one (لماذا لا يكون هذا الأسلوب المفضّل؟)

الأسلوبُ المبني على الكود يعني أنّك تعرّف كلَّ مسارٍ بيدك: تذكر أبوه، وعنوانه، ومكوّنه، ثم تركّب الشجرةَ يدويًا. ومع تزايد عدد المسارات وعمق التداخل، تصير هذه الأعمالُ اليدوية مصدرًا للأخطاء، ويصبح الموجّهُ أكثر عرضةً للخلل.

أمّا الأسلوبُ المبني على الملفات فيولّد لك ذلك كلَّه: تنشئ مجلّداتٍ وأشجارًا من الملفات، فتولّد المكتبةُ إعدادَ المسارات والشجرةَ تلقائيًا. فلا تحتاج إلى ذكر المسار الأب ولا العنوان ولا إلى تركيب الشجرة بنفسك. ويذكر التوثيقُ أنّ هذا هو الأسلوبُ المفضّل، وأنّ معظمَ أمثلته مكتوبةٌ به.

> **توضيح من عندي:** ما يمكن إنجازه بالأسلوب المبني على الملفات يمكن إنجازه بالأسلوب المبني على الكود أيضًا إن أردت، فالأمران متاحان في المكتبة معًا. والدرسُ التالي يحوّل تطبيقَ هذا الدرس إلى الأسلوب المبني على الملفات، ثم نكمل بقيةَ الدورة عليه.

## The result (النتيجة)

![الشريطُ الأخضر للمسار الجذر وعنوانُه، وتحته كتلةٌ بنفسجية تحمل كلمة Home](/images/tanstack-router/router--code-based-router--home.png)

في الصورة صفحةُ البداية `/`: الشريطُ الأخضر في الأعلى هو المسارُ الجذر، وهو معروضٌ دائمًا وفيه عنوانُه «Root Route»، وتحته الكتلةُ البنفسجية هي صفحةُ `Home` التي يعرضها `<Outlet />` في موضع المسار الابن. وفي الزاوية العليا اليمنى تظهر أداةُ المطوّر.

![الشريطُ الأخضر للمسار الجذر، وتحته كتلةٌ وردية تحمل كلمة About](/images/tanstack-router/router--code-based-router--about.png)

وفي الصورة صفحةُ `/about`: الشريطُ الجذري نفسه في موضعه لأنّه أبٌ لكل المسارات، وتحتُه الكتلةُ الوردية التي تعرض صفحةَ `About`. ولاحظ أنّ ما تغيّر بين الصورتين هو محتوى `<Outlet />` فقط، أمّا إطارُ المسار الجذر فبقي كما هو.

## Try it yourself (جرّب بنفسك)

1. استنسخ مستودعَ الدورة وانتقل إلى فرع `code-based-init`، ثم افتح `src/main.tsx`.
2. احذف استيراد مكوّن التطبيق الافتراضي وتصييره، وأنشئ بدلًا منهما `rootRoute` بـ `createRootRoute` ومكوّنًا فيه عنوانُ Root Route.
3. أنشئ `indexRoute` و`aboutRoute` بـ `createRoute`، مع `getParentRoute` و`path` و`component` لكلٍّ منهما.
4. ركّب الشجرةَ بـ `rootRoute.addChildren([indexRoute, aboutRoute])`، ثم أنشئ الموجّهَ بـ `createRouter({ routeTree })` واعرضه بـ `RouterProvider` داخل `StrictMode`.
5. احذف `<Outlet />` من المكوّن الجذر مؤقتًا، ثم شغّل `npm run dev` وشاهد كيف يختفي محتوىُ الصفحة، ثم أعِده ليعود.
6. أضِف `<TanStackRouterDevtools position="top-right" />`، ثم تنقّل بين الصفحتين من داخل الأداة ولاحظ تغيّرَ المسارات المعلَّمة بالأخضر.

## References (المراجع)

- [فيديو الدرس: Code Based Router](https://www.youtube.com/watch?v=8_sGz4DHwIA&t=434s)
- [شيفرة الدرس: فرع code-based-init](https://github.com/alialaa/tanstack-router-course/tree/code-based-init)
- [التوثيق الرسمي لـ TanStack Router](https://tanstack.com/router/latest/docs/framework/react/overview)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن درس «Code Based Router» في دورة TanStack Router التي يقدّمها علي علاء؛ والشيفرة فيه من فرع المستودع الأصلي، والروابط تشير إلى المصدر الرسمي.
