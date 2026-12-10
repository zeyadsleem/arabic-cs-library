---
title: "What Is Oxide? (ما هو Oxide؟)"
lang: ar
source: "https://stevekinney.com/courses/tailwind/tailwind-oxide"
---

[Oxide](https://medium.com/@bomber.marek/whats-tailwind-oxide-engine-the-next-evolution-of-tailwind-css-32e7ef8e19a1) هو محرك Tailwind 4 عالي الأداء — إعادة كتابة كاملة كان مخططًا لها في الأصل لـ Tailwind 3.x.

- **مبني بـ Rust:** الأجزاء الحرجة للأداء أُعيدت كتابتها من أجل السرعة
- **مدعوم بـ Lightning CSS:** محلّل/محوّل CSS سريع مبني بـ Rust (الاعتماد الوحيد)
- **محلّل CSS مخصص:** أسرع مرتين من PostCSS
- **سلسلة أدوات موحّدة:** `@import` مدمج، وبادئات البائعين، والتداخل، وتحويلات CSS الحديثة
- **بلا تهيئة:** يجد ملفات القوالب تلقائيًا
- **تهيئة أولًا بـ CSS:** استخدم `@theme` ومتغيّرات CSS بدلًا من JavaScript
- **متغيّرات قابلة للتركيب:** اجمع `group-*` و`peer-*` و`has-*` و`not-*`
- **CSS الحديث:** طبقات تسلسل أصلية، و`@property`، و`color-mix()`، واستعلامات الحاويات
- **إزالة الأدوات المهجورة:** نُظّفت من v3
- **قيم افتراضية متغيرة:** يستخدم `border` و`ring` الآن `currentColor`
- **القوائم الآمنة:** استخدم `@source inline()` في CSS (لا JavaScript)
- **استبعاد صريح:** `@source not inline()`

## Compared with the older approach (مقارنة بالطريقة الأقدم)

- **الأداء:** بناءات كاملة أسرع 10 مرات (105ms مقابل 960ms)، وبناءات تزايدية أسرع 100 مرة
- **تجربة المطوّر:** كشف بلا تهيئة، وتهيئة أولًا بـ CSS (دون `tailwind.config.js`)
- **سلسلة الأدوات:** معالجة CSS مدمجة (دون حاجة إلى `postcss-import` أو `autoprefixer`)؛ وحزم PostCSS/CLI منفصلة
- **CSS الحديث:** `@layer` و`@property` و`color-mix()` واستعلامات الحاويات أصلية (دون حاجة إلى إضافة)
- **المرونة:** متغيّرات قابلة للتركيب لمحدّدات مركّبة
- **كشف الأصناف:** المسح النصي العادي نفسه، ولا يزال يتطلب أصنافًا ثابتة، لكنه تلقائي
- **أُزيل/تغيّر:** لا `corePlugins`، و`theme()` مهجورة، و`@apply` تتطلب `@reference`، و`@layer` ← `@utility`، وترتيب المتغيّرات من اليسار إلى اليمين (كان من اليمين إلى اليسار)
- **دعم المتصفحات:** يتطلب Safari 16.4+ وChrome 111+ وFirefox 128+ (كان لـ v3 دعم أوسع)
