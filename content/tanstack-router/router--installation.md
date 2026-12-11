---
title: "Installation (التثبيت (Installation))"
lang: ar
source: "https://www.youtube.com/watch?v=8_sGz4DHwIA&t=165s"
---

## What we will learn (ماذا سنتعلّم؟)

في هذا الدرس نُنشئ تطبيقًا جديدًا من الصفر وندخل عليه `TanStack Router`: مشروعُ `Vite` مبنيٌّ على `React` و`TypeScript`، ثم إضافةُ موجّه `TanStack Router` وأدوات المطوّر وإضافتِه الخاصة بـ`Vite`، وأخيرًا ربطُ كل ذلك بإعدادات البناء حتى يعمل المشروعُ كما في الصورة.

الخطواتُ هنا مرتّبةٌ على شكل «حلقة صغيرة»: إنشاءُ المشروع، ثم تثبيتُ الحزم، ثم تعديلُ ملفّ الإعدادات، ثم تشغيلُ التطبيق للتأكّد من أنّ شيئًا لم ينكسر. وأيّ خطأ في الترتيب يظهر مباشرةً في المتصفّح، فالدرس ينتهي بمشروعٍ يعمل.

## Why do we start from a new project? (لماذا نبدأ من مشروعٍ جديد؟)

أداةُ `Vite` توفّر أمرًا ينشئ مشروعًا كاملًا بسؤالين: اسمُ المشروع، وإطارُ العمل الذي تريده، وهل تريد `TypeScript` أم لا. والأمرُ الذي سننفّذه هو `npm create vite@latest`.

والمؤلّفُ يعرض عليك في هذه الخطوة قوالبَ جاهزة، أحدُها يتضمّن `TanStack Router` أصلًا، لكنه يتجاوزها عن قصد. والسببُ عمليٌّ لا تشغيلي: هو يريد أن يريك التثبيتَ من الصفر، لأنّ قارئَ الدرس قد يكون لديه مشروعٌ قائمٌ يريد إضافةَ الموجّه إليه، فتطبيقُ الخطواتِ على مشروعٍ جديدٍ لا يجيب عن سؤاله.

أمّا اختيارُ أداة البناء فمقرَّرٌ أيضًا: تدعم المكتبةُ عدةَ أدواتِ تجميع، منها `Vite` الذي سنستخدمه، كما تدعم `Webpack` و`ES Build`. و`Vite` خيارٌ مناسبٌ هنا لأنّ إضافةَ الموجّه تُسجَّل في ملفّ إعداداته ببساطة.

## The packages we will install (الحزمُ التي سنثبّتها)

- `@tanstack/react-router` — مكتبةُ الموجّه نفسها، وتُثبَّت مع التطبيق.
- `@tanstack/react-router-devtools` — أدواتُ المطوّر الخاصة بالموجّه، وتُثبَّت معها.
- `@tanstack/router-plugin` — إضافةُ `Vite` التي تولّد شجرةَ المسارات وأنواعَها، وتُثبَّت ضمن اعتماديات التطوير.
- `tailwindcss` مع `@tailwindcss/vite` — للتنسيق السريع في أمثلة الدورة.

ولأنّ `Vite` يتكفّل بالبناء، فإنّ تثبيتَ هذه الحزم يتمّ بسطرٍ واحدٍ لكل مجموعة: `npm install` للاعتماديات العادية، و`npm install -D` لاعتماديات التطوير.

## Wiring the router into the `Vite` config (ربطُ الموجّه بإعدادات `Vite`)

لا يكفي تثبيتُ الحزم؛ على `Vite` أن يعرف أنّ المشروع يستخدم موجّهًا مولِّدًا. كلُّ ما يلزم هو سطرُ استيرادٍ لإضافة `TanStack Router`، وإضافتُها إلى مصفوفة `plugins` قبل إضافة `React`، مع تمرير `target` الذي يحدّد إطارَ العمل المستهدَف (ويمكن أن يكون `solid` أيضًا):

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tanstackRouter({
      target: "react",
    }),
    react(),
    tailwindcss(),
  ],
});
```

والترتيبُ الذي اختاره المؤلّف مقصود: إضافةُ الموجّه تسبق إضافةَ `React` في مصفوفة `plugins`. (توضيحٌ من عندي: إضافةُ `React` هي ما يترجم ملفات `tsx` إلى كودٍ يعمل في المتصفّح، أمّا إضافةُ الموجّه فمهمّتها أن تقرأ ملفات المسارات وتولّد شجرةَ المسارات وأنواعَها من تحتها.) أمّا إضافةُ `Tailwind` فتأتي في الآخر، فمهمّتها تنسيقُ الصفحة لا أكثر.

## Enabling Tailwind in the stylesheet (تفعيلُ Tailwind في ملفّ الأنماط)

بعد تسجيل الإضافة، تبقى خطوةٌ صغيرة: تعريفُ Tailwind في ملفّ الأنماط العامّ `src/index.css`، وتُكتب سطرًا واحدًا في أعلى الملف:

`@import "tailwindcss";`

ويُنقَح المؤلّفُ في أثناء ذلك أنماطَ المشروع الافتراضية: يحذفُ ما يخصّ `body` و`h1` لأنّ صفحاتِ التطبيق ستُنسَّق من الآن على طريقة `Tailwind`، ويُبقي أنماطَ عنصر الجذر `root` وأنماطَ الأزرار وأنماطَ الوضع الفاتح والداكن.

## The entry point (نقطةُ الدخول)

أمّا ملفُّ الدخول `src/main.tsx` فلم يتغيّر في هذا الدرس، ومع ذلك من المهمّ أن نعرف شكله، لأنّه هو الموضعُ الذي سيُركَّب فيه الموجّه في الدرس التالي: تُستورد الأنماطُ من `index.css` (وهو الملف الذي أضفنا إليه `Tailwind`)، ويُركَّب `<App />` داخل `StrictMode`:

```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

## The result (النتيجة)

![صفحةُ البداية الافتراضية لمشروع `Vite` تعمل في المتصفّح بعد تثبيت موجّه `TanStack Router` وإضافة `Tailwind`](/images/tanstack-router/router--installation--home.png)

هذه صفحةُ البداية الافتراضية لمشروع `Vite`: شعارا `Vite` و`React` في الأعلى، وعنوانُ «`Vite + React`»، وزرٌّ يعدّ الضغطات ونصّه `count is 0`، وتحتَه تذكيرٌ بملفّ `src/App.tsx`، وسطرٌ يطلب الضغطَ على الشعارين. ما المهمُّ فيها أنّ المشروعَ **يعمل**: لم يتعطّل شيءٌ بعد إضافةِ الموجّه، وأُزيلت الأنماطُ الافتراضية التي كانت تتعارض مع تنسيق `Tailwind`.

ولم تُضَف بعدُ صفحةٌ ولا مسار: هذه نقطةُ انطلاقٍ فقط. الخطوةُ التالية في الدورة هي أن نُركّب الموجّه في `src/main.tsx` وننشئ أولَ مسار.

## Try it yourself (جرّب بنفسك)

1. نفّذ `npm create vite@latest`، واختر اسمًا للمشروع، ثم `React` ثم `TypeScript`، ثم ادخل إلى المجلّد ونفّذ `npm install`.
2. ثبّت المكتبات: `npm install @tanstack/react-router @tanstack/react-router-devtools`، ثم `npm install -D @tanstack/router-plugin`، ثم `npm install tailwindcss @tailwindcss/vite`.
3. عدّل `vite.config.ts` كما في المثال أعلاه: استيرادُ إضافةِ الموجّه، وتسجيلُها في `plugins` قبل إضافة `React`، مع `target: "react"`.
4. أضِف السطرَ `@import "tailwindcss";` في أعلى `src/index.css`، واحذف أنماطَ `body` و`h1` الافتراضية.
5. نفّذ `npm run dev`، وافتح العنوانَ الذي يظهر في الطرفية، وتأكّد من أن الصفحة تُشبه الصورة أعلاه وأنّ عدّادَ الضغطات يتحرّك.

## References (المراجع)

- [فيديو الدرس: التثبيت](https://www.youtube.com/watch?v=8_sGz4DHwIA&t=165s)
- [شيفرة الدرس: فرع app-init](https://github.com/alialaa/tanstack-router-course/tree/app-init)
- [التوثيق الرسمي لـ TanStack Router](https://tanstack.com/router/latest/docs/framework/react/overview)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن درس «التثبيت» في دورة TanStack Router التي يقدّمها علي علاء؛ والشيفرة فيه من فرع المستودع الأصلي، والروابط تشير إلى المصدر الرسمي.
