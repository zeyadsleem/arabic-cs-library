---
title: "Error Boundaries and Module Federation (حدود الأخطاء واتحاد الوحدات)"
lang: ar
source: "https://stevekinney.com/courses/enterprise-ui/error-boundaries-and-federation"
---

إن أوقفت خادم تطوير **remote module (الوحدة البعيدة)** في [تمرين التركيب وقت التشغيل](https://stevekinney.com/courses/enterprise-ui/runtime-composition-exercise) وأعدت تحميل **host (المضيف)**، فسترى صفحة بيضاء فارغة. لا واجهة `<Suspense>` الاحتياطية، ولا واجهة حدّ الأخطاء الاحتياطية. لا شيء فحسب. وتخبرك الطرفية بما حدث: `ERR_CONNECTION_REFUSED` على `mf-manifest.json`، يتبعها خطأ `Federation Runtime`. فحدّ الأخطاء لم تسنح له أي فرصة.

وهذا ليس عيبًا في إعداد حدّ الأخطاء لديك، بل مشكلة توقيت جوهرية في كيفية تفاعل اتحاد الوحدات مع React.

## Why the error boundary doesn't fire (لماذا لا يعمل حدّ الأخطاء)

تلتقط حدود أخطاء React الأخطاء التي تحدث *أثناء التصيير*. فهي تلفّ شجرة مكوّنات وتعترض الاستثناءات التي ترميها `render()`، أو توابع دورة الحياة، أو بواني المكوّنات التابعة. هذا هو العقد—فحدود الأخطاء تلتقط أخطاء وقت التصيير من المكوّنات الواقعة تحتها في الشجرة.

أما جلب بيان اتحاد الوحدات فلا يحدث أثناء التصيير، بل *قبل* التصيير. فعندما يبدأ تطبيق host، يجلب وقت تشغيل **federation (الاتحاد)** `mf-manifest.json` من كل وحدة بعيدة مُهيّأة ضمن تفاوض الوحدات المشتركة. وهذا التفاوض هو ما يوجد الحدّ غير المتزامن في `index.tsx` لدعمه—فنمط `import("./bootstrap")` يؤجّل شيفرة التطبيق حتى يتصل وقت تشغيل federation بكل remote modules ويحلّ **shared dependencies (الاعتمادات المشتركة)**.

وعندما تكون وحدة بعيدة غير قابلة للوصول تمامًا، يفشل جلب البيان. فيرمي وقت تشغيل federation خطأً قبل أن يُنادى `createRoot` أصلًا. ولم يُثبَّت React بعد. فمكوّن حدّ الأخطاء موجود في شيفرتك المصدرية، لكنه لم يُنشأ قط في DOM. ولا تستطيع التقاط أخطاء في شجرة مكوّنات غير موجودة بعد.

## The timeline (الخط الزمني)

وهذا ما يحدث عندما تكون remote module متوقفة:

1. يحمّل المتصفح HTML host وJavaScript.
2. يشغّل `index.tsx` الأمر `import("./bootstrap")`.
3. يعترض وقت تشغيل federation ذلك ويبدأ تفاوض الوحدات المشتركة.
4. يجلب وقت تشغيل federation `mf-manifest.json` من `localhost:3001`.
5. يفشل الجلب بالخطأ `ERR_CONNECTION_REFUSED`.
6. يرمي وقت تشغيل federation خطأً.
7. يُرفض `import("./bootstrap")` الديناميكي.
8. لا شيء آخر يحدث—فـ`bootstrap.tsx` لا يعمل قط، و`createRoot` لا يُنفَّذ قط، وReact لا يُثبَّت قط.

فـ`<ErrorBoundary>` لديك يعيش داخل `<App>`، الذي يعيش داخل `bootstrap.tsx`. والخطوة 8 لا تحدث قط، فلا يوجد حدّ الأخطاء قط.

## What actually works (ما ينجح فعلًا)

| الاستراتيجية | أين تعمل | تلتقط انهيار الإقلاع | تلتقط أخطاء التصيير | التعقيد |
| --- | --- | --- | --- | --- |
| التقاط فشل الإقلاع | `index.tsx` (JS عادي) | نعم | لا | منخفضة |
| جعل remote module اختيارية | `React.lazy` `.catch()` | فقط إن لم تكن في `remotes` الثابتة | نعم | متوسطة |
| التسجيل الديناميكي للوحدات البعيدة | واجهة **runtime (وقت التشغيل)** (`registerRemotes`) | نعم | نعم | أعلى |

وهناك عدة استراتيجيات للتعامل مع هذا، وهي تعمل على مستويات مختلفة.

### Catch the bootstrap failure (التقاط فشل الإقلاع)

أكثر إصلاح مباشر هو لفّ الاستيراد الديناميكي في `index.tsx` نفسه بمعالج `try/catch` أو `.catch()`. وهذا معالجة أخطاء JavaScript عادية، لا React—فهي تحدث قبل وجود React.

```typescript
// index.tsx
import('./bootstrap').catch((error) => {
  console.error('Application failed to start:', error);
  const root = document.getElementById('root');
  if (root) {
    root.innerHTML = `
      <div style="padding: 2rem; font-family: system-ui;">
        <h1>Something went wrong</h1>
        <p>The application failed to load. Please try refreshing the page.</p>
        <pre style="color: red;">${error.message}</pre>
      </div>
    `;
  }
});
```

هذا قبيح—فأنت تكتب تلاعبًا خامًا بـDOM داخل تطبيق React. لكنه أيضًا الشيء الوحيد القادر على العمل في هذه النقطة من دورة الحياة، لأن React غير موجود بعد.

### Make the remote optional (اجعل الوحدة البعيدة اختيارية)

والنهج الأكثر معمارية هو جعل وقت تشغيل federation يعامل remote module كاختيارية لا مطلوبة. ويدعم اتحاد الوحدات ذلك عبر معالجة الأخطاء في إعداد `remotes` أو بلفّ الاستيراد الكسول باسترداد أخطاء سليم.

وبدل ترك فشل البيان يُسقط التطبيق كامل، تستطيع التقاط الفشل عند حدّ `React.lazy`:

```typescript
const AnalyticsDashboard = React.lazy(() =>
  import('remoteAnalytics/analytics-dashboard').catch(() => {
    return { default: () => <div>Analytics dashboard is unavailable.</div> };
  }),
);
```

وهذا ينجح لأن `React.lazy` يتوقع وعدًا يُحلّ إلى وحدة ذات تصدير `default`. فإن فشل استيراد remote module، تعيد مكوّنًا احتياطيًا بدل ترك الخطأ ينتشر. وما زال حدّ `<Suspense>` يتولّى حالة التحميل، ويُصيَّر **component (المكوّن)** الاحتياطي إن كانت remote module متوقفة.

لكن هذا لا ينجح إلا إن لم يرمِ وقت تشغيل federation خطأً *أثناء التفاوض* قبل أن يعمل الاستيراد الكسول أصلًا. فإن كانت remote module مدرجة في `remotes` وفشل جلب البيان في مرحلة التفاوض المُبكِّرة، عدت إلى الصفحة البيضاء. والإصلاح في هذه الحالة إما إزالة الوحدة من `remotes` تمامًا (بجعلها ديناميكية فعلًا) وإما تهيئة معالجة الأخطاء في وقت تشغيل federation.

### Dynamic remote registration (التسجيل الديناميكي للوحدات البعيدة)

أنظف حل للوحدات البعيدة الاختيارية فعلًا هو تجاوز إعداد `remotes` الثابت وتسجيل remote modules ديناميكيًا runtime. ويدعم اتحاد الوحدات ذلك عبر واجهته البرمجية لـ runtime—فتستطيع تسجيل وحدة بعيدة فقط عندما تكون جاهزًا لتحميلها، والتعامل مع الفشل بلطف.

```typescript
import { registerRemotes } from '@module-federation/runtime';

async function loadAnalytics() {
  try {
    registerRemotes([
      {
        name: 'remoteAnalytics',
        entry: 'http://localhost:3001/mf-manifest.json',
      },
    ]);
    const module = await import('remoteAnalytics/analytics-dashboard');
    return module;
  } catch (error) {
    console.warn('Analytics remote unavailable:', error);
    return { default: () => <div>Analytics is currently offline.</div> };
  }
}
```

الآن يحدث جلب البيان داخل `try/catch` تتحكم به أنت، لا في مرحلة التفاوض العامة. وإن كانت remote module متوقفة، فالتطبيق يُقلع، ويُثبَّت React، ويستطيع حدّ الأخطاء التعامل مع أي خطأ آخر.

## The lesson (الدرس)

الدرس الأوسع لا يتعلق باتحاد الوحدات وحده، بل بالفجوة بين «معالجة الأخطاء في React» و«معالجة الأخطاء في إقلاع التطبيق». فحدود أخطاء React ممتازة في التقاط أعطال وقت التصيير، لكنها عديمة الجدوى مع أي شيء يحدث قبل وجود React—طلبات شبكة فاشلة أثناء تفاوض الوحدات، أو وسوم سكربت معطوبة، أو انقطاع CDN، أو أي خطأ تهيئة يمنع شجرة المكوّنات من التثبّت أصلًا.

وفي تطبيق تقليدي ببناء واحد، تكاد هذه الفجوة لا تهم لأن ما يمكن أن يعطب بين «تحميل JavaScript» و«تثبيت React» قليل جدًا. أما اتحاد الوحدات فيوسّع تلك الفجوة كثيرًا بإدخال مرحلة تفاوض كاملة—جلب بيانات، وحلّ اعتمادات مشتركة، وتحميل وحدات بعيدة—في المسافة بين تنفيذ السكربت وتصيير التطبيق.

---

## TL;DR (الخلاصة السريعة)

### The bootstrap problem (مشكلة الإقلاع)

> حدود الأخطاء لا تلتقط الفشل الذي لديك فعلًا.

- تلتقط حدود أخطاء React أخطاء وقت التصيير داخل الشجرة.
- remote module الاتحادية تفشل *قبل* أن تُصيّر — أثناء جلب السكربت أو تهيئة **container (الحاوية)**.
- لا يعمل حدّ الأخطاء قط لأن component لا يُثبَّت قط.

```
Timeline:
1. Host renders <Suspense> + <ErrorBoundary>
2. React calls lazy(() => loadRemote("checkout/Cart"))
3. Network request for remoteEntry.js → 404 / timeout / JS error
4. Promise rejects → Unhandled rejection (outside React's lifecycle)
5. ErrorBoundary: "I didn't see anything." 🤷
```

---

### Catching bootstrap failures (التقاط أعطال الإقلاع)

> الفّ الاستيراد، لا component فقط.

```typescript
const SafeRemote = lazy(() =>
  import('checkout/Cart').catch(() => {
    return { default: () => <FallbackCart /> };
  }),
);
```

- يعيد `.catch()` وحدة صالحة بمكوّن احتياطي.
- لا يعلم React قط أن الوحدة فشلت — فهو يحصل على مكوّن في الحالتين.
- ادمجه مع `<Suspense>` لحالة التحميل.

---

### The RemoteBoundary pattern (نمط RemoteBoundary)

> غلاف قابل لإعادة الاستخدام لكل وحدة بعيدة اتحادية.

- يلتقط أعطال الإقلاع (أخطاء الشبكة وJS)
- يلتقط أخطاء وقت التصيير (حدّ أخطاء قياسي)
- يبلّغ عن *أي* وحدة بعيدة فشلت، لا *أن* شيئًا ما فشل فقط
- يصيّر واجهة احتياطية محصورة في منطقة remote module

```typescript
<RemoteBoundary
  name="checkout"
  fallback={<FallbackCart />}
  onError={(error) => reportError('checkout', error)}
>
  <Suspense fallback={<CartSkeleton />}>
    <RemoteCart />
  </Suspense>
</RemoteBoundary>
```

---

### Making remotes optional (جعل الوحدات البعيدة اختيارية)

> ليست كل remote modules حرجة. عاملها على هذا الأساس.

| نوع remote module | سلوك الفشل | مثال |
| --- | --- | --- |
| **حرجة** | إظهار خطأ + حجب التفاعل | Checkout وAuth |
| **مهمة** | إظهار واجهة منقوصة | توصيات المنتجات |
| **اختيارية** | إخفاء صامت | أداة التحليلات، ولافتة A/B |

- أعلام ميزات لتعطيل remote modules كليًا بلا نشر.
- فحوص صحة قبل محاولة تحميل الوحدات غير الحرجة.
- قديم أثناء إعادة التحقق: قدّم نسخة مخزّنة مؤقتًا أثناء جلب نسخة جديدة.

إذن، القاعدة العامة: حدود الأخطاء تتولّى أعطال التصيير runtime. وكل ما قبل ذلك يحتاج معالجة أخطاء JavaScript عادية على مستوى الإقلاع. فإن كانت معماريتك تعتمد على توفّر موارد خارجية قبل أن يستطيع React التثبّت، فأنت تحتاج استراتيجية احتياطية لا تعتمد على React.
