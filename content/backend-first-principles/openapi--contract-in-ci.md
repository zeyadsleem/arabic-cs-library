---
title: "The contract as a build check (العقد كفحص في خط البناء)"
lang: ar
source: "https://www.youtube.com/watch?v=CwKsU84jIWs&t=2300s"
---

## Six stages from a single file (ست مراحل من ملف واحد)

حين يكون الملف هو المصدر، تتفرّع عنه ست مراحل، وكلها تقرأ الملف نفسه: lint ثم mock ثم client ثم server ثم docs ثم test. وهذه هي صورة خط النشر في الـ design-first.

الأولى: linter للمواصفة، كما لديك linter للشيفرة. يقرأ الملف ويرفض الخطأ الشكلي: عملية بلا `operationId`، أو response بلا schema، أو `info` بلا بيانات تواصل. والأداة الشائعة هنا spectral وفيها قواعد المواصفة مدمجة، فتشغّلها فتعطيك الأخطاء، تصلحها فتمرّ.

الثانية: mock server يقرأ الملف ويولّد خادمًا وهميًا يردّ بالأمثلة المكتوبة في الملف، قبل أن يوجد تنفيذ حقيقي. فيبني فريق الواجهة على الوهمي بينما يكتب فريق الواجهة الخلفية الـ handlers. وأداتها prism.

الثالثة: توليد عميل. تولّد openapi-typescript أنواع TypeScript من الملف، وopenapi-fetch ينفّذ النداءات، فيصير كل مسار وكل حقل معروفًا للمصرّف، والخطأ الإملائي في اسم حقل خطأ تصريف.

الرابعة: توليد واجهة الخادم. oapi-codegen يحوّل الملف إلى واجهات Go، وعلى الـ handler أن يحقّقها، فإذا تغيّر الملف ولم يتغيّر الـ handler فشل البناء.

```bash
npx spectral lint openapi.yaml
npx prism mock openapi.yaml -p 4010
npx openapi-typescript openapi.yaml -o src/api-types.ts
oapi-codegen -generate types,server -package api openapi.yaml > api/server.gen.go
npx @scalar/cli serve openapi.yaml
```

الخامسة: الوثيقة. الملف نفسه يُرسم بواجهة swagger أو redoc أو scalar، وكلها تقرأ الملف ولا تعرف شيئًا آخر.

السادسة: اختبار العقد. أداة مثل schemathesis تقرأ الـ schemas وتولّد طلبات صحيحة وخاطئة، ترسلها إلى الخادم الحقيقي، ثم تفحص كل ردّ مقابل العقد. فإن خالف التنفيذ الملف، أشارت إلى الموضع.

![لقطة من الفيديو تظهر خط المراحل الست: lint ثم mock ثم client ثم server ثم docs ثم test، وتحتها ملف openapi.yaml واحد يغذّيها كلها](/images/backend-first-principles/openapi--contract-in-ci--pipeline.jpg)

## Why this works as a check in the pipeline (لماذا يصلح هذا كفحص في خط البناء)

لأن كل مرحلة تفشل بصوت عالٍ. الملف المخالف للمواصفة يسقط في الـ lint، والـ handler المخالف يسقط في التصريف، والتنفيذ المخالف يسقط في اختبار العقد. فلا يصل إلى الإنتاج تغيير لم يوافق عليه العقد.

ولهذا تنشر المنصّات الكبيرة ملفها: ملف GitHub نحو ثلاث مئة وأربعة وأربعين ألف سطر، وملف Stripe نحو مئة وواحد وسبعين ألفًا، ليقرأه أي عميل يريد التكامل معها. ولهذا أيضًا صار الملف هو ما يُعطى للوكيل الذكي ليعرف كيف ينادي أداتك.

## References (المراجع)

- [الفيديو على يوتيوب](https://www.youtube.com/watch?v=CwKsU84jIWs&t=2300s)
- [مواصفة OpenAPI](https://spec.openapis.org/oas/latest.html)
