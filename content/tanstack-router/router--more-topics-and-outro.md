---
title: "More Topics & Outro (الختام: حصاد الدورة والمواضيع التالية)"
lang: ar
source: "https://www.youtube.com/watch?v=8_sGz4DHwIA&t=13203s"
---

## What we will learn (ماذا سنتعلّم؟)

هذا هو الدرس الأخير في الدورة، ولا يضيف سطرًا واحدًا إلى التطبيق. وظيفته أن يجمع الخيوط في صورة واحدة: ما صار إليه التطبيق، وكيف انتظمت أجزاؤه في طبقات، ثم ما بقي خارج الدورة من قدرات الموجّه وأين تقرأ عنه.

الفكرة التي يثبتها الختام أنّ TanStack Router ليس مجموعة حِيَل منفصلة، بل طبقات متراكبة: شجرة يولّدها نظام الملفات، وتخطيطات تعرض أبناءها في منفذ واحد، ومُحمِّلات (loaders) تجلب البيانات قبل التصيير، وتحقّق من معاملات البحث يجعل العنوان حالةً موثوقة، وسياق يمرّر الهوية إلى الشجرة كلها، وثلاث حالات عرض لكل مسار: انتظار وخطأ وغياب. من يفهم هذا التركيب يضيف مسارًا جديدًا في دقائق، لأنّه يعرف سلفًا أين يقع كل جزء.

## The explanation (الشرح)

### What the application became (ما صار إليه التطبيق)

تطبيقنا تطبيق Vite صغير بـReact وTypeScript وTailwind. الملف `vite.config.ts` يضمّ إضافة `tanstackRouter` مع `autoCodeSplitting`، وهي التي تُولّد `src/routeTree.gen.ts` من ملفات `src/routes` عند كل تشغيل.

في `src/main.tsx` يُنشأ الموجّه مرة واحدة على مستوى الوحدة، ثم يمرّ إلى `RouterProvider`:

- الشجرة تأتي من `routeTree` المولّد.
- `context` الأولي يحمل `user: null` و`login` و`logout` كدوالّ فارغة، لأنّ الموجّه يُنشأ قبل أن يعرف React حالة المستخدم.
- `defaultPreload: "intent"` يجعل الموجّه يبدأ تحميل المسار حين يقترب مؤشّر الفأرة من رابط أو يلمسه المستخدم على شاشة لمس، فتصل البيانات قبل الضغط.
- `notFoundMode: "fuzzy"` و`defaultNotFoundComponent` يحدّدان كيف يُعرض عنوان لا يقابله مسار.
- إعلان `Register` يربط أنواع الموجّه بـTypeScript، فيصبح كل `Link` و`navigate` و`useParams` مشروعًا على الشجرة الفعلية.

وفي المكوّن `App` تُدار حالة المستخدم بـ`useState`. حين يسجّل الزائر دخوله تُحدَّث الحالة داخل `flushSync` ثم يُنادى `router.invalidate()`. السبب أنّ `beforeLoad` يقرأ السياق، ولو انتظرنا التحديث غير المتزامن لأُعيد التحقق بالسياق القديم، فيبقى المسار المحميّ يرى مستخدمًا فارغًا ويعيد التوجيه إلى صفحة الدخول.

### The route tree and the layouts (شجرة المسارات والتخطيطات)

في `src/routes/__root.tsx` يُعرَّف الجذر بـ`createRootRouteWithContext<RootRouteContext>()`. هذا المكوّن هو الإطار الثابت لكل صفحة: عنوان، ثم ترحيب بالمستخدم المسجّل أو بالزائر مع زرّي الدخول والخروج، ثم شريط تنقّل يضمّ `Home` و`About` و`Random Word`، ثم `Outlet` الذي تظهر فيه الصفحة المطلوبة، ثم `TanStackRouterDevtools`.

تحت الجذر بُنيت بقية الشجرة بقواعد تسمية الملفات، وكل قاعدة منها تحلّ مشكلة مختلفة:

- النقطة تعني تداخلًا في العنوان: الملف `posts.index.tsx` يعطي `/posts/`، والملف `posts.$postId.tsx` يعطي `/posts/$postId`.
- الشرطة السفلية في البداية تعني تخطيطًا بلا مقطع عنوان: `_authenticated.tsx` لا يضيف شيئًا إلى الرابط، لكنه يغلّف ما تحته ويستطيع أن يحمي كل أبنائه في مكان واحد.
- الشرطة السفلية في النهاية تعني الخروج من تخطيط الأب: الملف `_settingsLayout.settings_.password.tsx` يعطي `/settings/password` لكنه لا يُعرض داخل صفحة `settings` ولا يرث محتواها.
- الأقواس المعقوفة حول مقطع تعني أنّه اختياري: `{-$locale}.archive.{-$year}.{-$month}.{-$day}.tsx` يعطي عنوانًا يعمل بجزء من أجزائه أو بكلها أو بلا شيء منها.
- الشرطة في بداية اسم ملف تعني أنّه ليس مسارًا: مجلّد `-components` يحوي `Post.tsx` و`Nav.tsx`، وهما مكوّنان يُستوردان ولا يظهران في الشجرة.
- `$` وحده مقطع شامل: `file.file-{$fileId}.{$}[.]txt.tsx` يقرأ `_splat` و`fileId` معًا، و`[.]` يجعل النقطة حرفية لا فاصل امتداد.

أمّا مجموعة `settings` فتعرض تخطيطًا يملك تنقّله الخاص: `_settingsLayout.tsx` يعرض `Nav` ثم `Outlet`، و`_settingsLayout.settings.tsx` أبٌ لصفحتَي `payment` و`profile`؛ فشريط `General` و`Payment` و`Profile` يبقى فوق الصفحة وأنت تنتقل بينها.

### Data: the loaders and the search params (البيانات: المُحمِّلات ومعاملات البحث)

أهمّ ما يجعل هذه الشجرة مفيدة أنّها تجلب بياناتها قبل التصيير. في `_authenticated.random-word.tsx` يعرّف المسار مخطط Zod للكلمة `lang` ثم يمرّره إلى `validateSearch` عبر `zodValidator`، فلا يقبل العنوان إلا واحدة من أربع قيم أو لا شيء، وأي قيمة أخرى تُرفض قبل أن تصل إلى الشبكة.

والربط مع البيانات يتم بـ`loaderDeps`:

- `loaderDeps` يعلن أنّ المُحمِّل يعتمد على `search.lang`، فيُعاد تشغيله كلما تغيّر هذا الحقل وحده دون أن يتغيّر المسار.
- من دونه لن يعرف الموجّه أنّ تغيير `lang` يخصّ المُحمِّل، فتبقى الكلمة من اللغة السابقة.
- الروابط داخل الصفحة تستعمل `to="."` مع `search={{ lang }}`، فتبقى في المسار نفسه وتغيّر معامل البحث فقط.

وفي `posts.index.tsx` نمط ثانٍ: `beforeLoad` يُرجع `{ getPosts }`، فيصبح جالب البيانات جزءًا من سياق المسار لا استيرادًا مباشرًا في المُحمِّل، ويستطيع أيّ مسار ابن أن يستعمل الدالة نفسها. ثم يقرأ `loader` الصفحة من `deps.page`، وروابط «الصفحة التالية» تستعمل `search={(prev) => ({ page: (prev.page || 1) + 1 })}` كي تتراكم الصفحات بدل أن تتصادم.

وللبيانات البطيئة حلّ ثالث: مسار التدوينة يعيد `commentsPromise` دون `await`، ويعرضها المكوّن داخل `Await` مع بديل `Loading...`. هكذا يظهر نصّ التدوينة فورًا بينما تنتظر التعليقات وحدها، بدل أن تتجمّد الصفحة كلها على أبطأ طلب فيها.

### Protection: the context and the redirects (الحماية: السياق وإعادة التوجيه)

الحماية في هذا التطبيق ليست فحصًا متكرّرًا في كل صفحة، بل فحص واحد في تخطيط أب. الملف `_authenticated.tsx` يرمي `redirect` من `beforeLoad` حين يكون `context.user` فارغًا، ويحمل معه العنوان الذي كان الزائر يقصده:

- `to: "/login"` يوجّه إلى صفحة الدخول.
- `search: { redirect: location.href }` يحفظ الوجهة الأصلية، فتعود الصفحة بعد الدخول إلى ما أراده الزائر لا إلى الرئيسية.

وصفحة `login` تكمل الدائرة: مخططها يقبل `redirect` اختياريًا، و`beforeLoad` فيها يطرد المسجّل إلى وجهته إن فتح صفحة الدخول مجددًا، وعند الضغط على الزرّ ينادي `login` ثم `navigate({ to: redirect || "/" })`. وفي `_authenticated.about.tsx` بقي `beforeLoad` معلَّقًا لأنّ الحماية انتقلت إلى الأب.

### The three states of every route (الحالات الثلاث لكل مسار)

لكل مسار ثلاث حالات عرض غير حالته الطبيعية، جرّبناها في `posts.$postId.tsx`:

- `pendingComponent` مع `pendingMs: 0` و`pendingMinMs: 500`: يظهر `Loading...` فورًا، ويبقى نصف ثانية على الأقل حتى لا ترتجف الشاشة عند استجابة سريعة.
- `errorComponent`: يعرض نصّ الخطأ وزرًّا ينادي `router.invalidate()`، فيبقى الزائر في مكانه بدل أن يعيد تحميل الصفحة كلها.
- `notFoundComponent`: يتولّى حالة مورد غير موجود، ويُختار أقرب تعريف له صعودًا في الشجرة، مع `notFoundMode: "fuzzy"` الذي يحافظ على أكبر قدر من التخطيط حول الرسالة.

وأضفنا `CatchBoundary` حول التعليقات وحدها مع `getResetKey`: لولا هذا الحدّ لصعد فشل طلبها إلى حدّ خطأ المسار فاختفى نصّ التدوينة مع أنّه وصل سليمًا.

### What the course did not cover (ما لم تغطّه الدورة)

ينبّه المؤلف في الختام إلى أنّ الدورة غطّت الأساس ولم تغطّ كل شيء، ويسمّي المواضيع التالية صراحةً؛ وهي إشارات إلى ما هو أبعد من تطبيقنا، لا ميزات فيه:

- تمويه المسارات (`route masking`): تنتقل إلى مسار مثل نافذة منبثقة، لكنّ العنوان الذي يُحفظ في السجلّ ويُشارك يبقى عنوان الصفحة الأب. [دليل تمويه المسارات](https://tanstack.com/router/latest/docs/framework/react/guide/route-masking)
- أدوات الأنواع: أنواع جاهزة مثل `ValidateLinkOptions` و`ValidateNavigateOptions` و`ValidateRedirectOptions` لتمرير خيارات تنقّل إلى مكوّناتك الخاصّة وتبقى مفحوصة. [دليل أدوات الأنواع](https://tanstack.com/router/latest/docs/framework/react/guide/type-utilities)
- حجب التنقّل: منع الخروج من مسار فيه تغييرات غير محفوظة، بالسؤال قبل المغادرة أو بعرض واجهة من تصميمك. [دليل حجب التنقّل](https://tanstack.com/router/latest/docs/framework/react/guide/navigation-blocking)
- روابط مخصّصة: بناء رابطك بـ`createLink` فوق مكوّن مكتبة مثل `MUI` أو `Chakra UI` مع الاحتفاظ بفحص الأنواع. [دليل الرابط المخصّص](https://tanstack.com/router/latest/docs/framework/react/guide/custom-link)
- إدارة رأس المستند: العنوان والوسوم الوصفية لكل مسار، وهي مادّة تحسين الظهور في محرّكات البحث. [دليل إدارة رأس المستند](https://tanstack.com/router/latest/docs/framework/react/guide/document-head-management)
- مسارات الملفّات الافتراضية: تعريف الشجرة بشيفرة تشير إلى ملفات حقيقية، فتضع قواعد تسمية خاصّة بك بدل قواعد النقطة والشرطة السفلية. [دليل مسارات الملفّات الافتراضية](https://tanstack.com/router/latest/docs/framework/react/routing/virtual-file-routes)
- التصيير على الخادم (SSR): وحين تحتاجه فعليًا فالأرجح أنّك ستنتقل إلى إطار TanStack المتكامل، TanStack Start، وقد كان حينها في النسخة التجريبية. [دليل التصيير على الخادم](https://tanstack.com/router/latest/docs/framework/react/guide/ssr)

## The result (النتيجة)

لم يتغيّر في هذه الجولة أيّ ملفّ؛ الدرس ختامي، والحصيلة هي التطبيق في حالته النهائية على الفرع `auth-2`. تفتح الرئيسية فترى شريط التنقّل العام وحالة الزائر مع زرّ الدخول، وتحته رابطين: أرشيف يعمل بمعاملات اختيارية، وقائمة منتجات تقرأ ترتيبها وترقيمها من معاملات البحث. وفي التدوينة تنتظر أولًا، ثم يظهر النصّ، ثم تصل التعليقات وحدها. وتحذف جزءًا من عنوان الأرشيف فيبقى يعمل، وتفتح عنوانًا لا وجود له فتظهر رسالة عدم الوجود داخل التخطيط لا في صفحة بيضاء. وقبل الدخول يعيدك `about` إلى صفحة الدخول، وبعده تصل إلى ما كنت تقصده. تطبيق صغير، لكنّ كلّ جزء فيه يعرف موضعه.

## Try it yourself (جرّب بنفسك)

1. أضف ملفًّا جديدًا `_settingsLayout.settings.notifications.tsx`، ثم افتح `/settings/notifications` وتأكّد أنّ شريط `General` و`Payment` و`Profile` يظهر فوقه تلقائيًا. كرّر التجربة باسم `_settingsLayout.settings_.notifications.tsx` ولاحظ اختفاء الشريط.
2. انقل الحماية من `_authenticated.tsx` إلى `_authenticated.about.tsx` وحده، ثم افتح `random-word` قبل الدخول: الفرق يوضّح لماذا وُضع الحارس في التخطيط.
3. أضف إلى مخطط `posts.index.tsx` القيمة الاحتياطية `fallback(z.number(), 1)` على `page`، ثم افتح `/posts?page=abc` وقارن السلوك قبل التعديل وبعده.
4. احذف `loaderDeps` من `random-word` مؤقّتًا، ثم بدّل اللغة من الشريط العلوي وراقب متى تتغيّر الكلمة. أعدها وكرّر التجربة.
5. افتح `TanStackRouterDevtools` وتصفّح شجرة المسارات كما بناها المولّد، وقارنها بأسماء ملفات `src/routes`. هذه الشجرة مرجعك في أيّ إضافة قادمة.

## References (المراجع)

- [فيديو الدرس: More Topics & Outro](https://www.youtube.com/watch?v=8_sGz4DHwIA&t=13203s)
- [شيفرة الدرس: فرع auth-2](https://github.com/alialaa/tanstack-router-course/tree/auth-2)
- [التوثيق الرسمي: نظرة عامة على TanStack Router](https://tanstack.com/router/latest/docs/framework/react/overview)
- [دليل تمويه المسارات](https://tanstack.com/router/latest/docs/framework/react/guide/route-masking)
- [دليل حجب التنقّل](https://tanstack.com/router/latest/docs/framework/react/guide/navigation-blocking)
- [دليل مسارات الملفّات الافتراضية](https://tanstack.com/router/latest/docs/framework/react/routing/virtual-file-routes)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن درس «More Topics & Outro» في دورة TanStack Router التي يقدّمها علي علاء؛ والشيفرة فيه من فرع المستودع الأصلي، والروابط تشير إلى المصدر الرسمي.
