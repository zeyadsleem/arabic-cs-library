---
title: "Deploying Scratch Lab to CloudFront (نشر Scratch Lab إلى CloudFront)"
lang: ar
source: "https://stevekinney.com/courses/aws/deploying-scratch-lab"
---

حتى الآن، كنت تنشر موقعًا تجريبيًا من أربعة ملفات: `index.html`، وورقة أنماط، وسكربت، وصفحة خطأ. كان ذلك مقصودًا. فعندما تتعلم سياسات حاويات S3 و**cache behaviors (سلوكات التخزين المؤقت)** في CloudFront، فإن آخر ما تحتاجه هو خطوة بناء React تعكّر حلقة التغذية الراجعة. لكن الموقع التجريبي أدّى مهمته. لقد فهمت المسار. والآن حان وقت وضع تطبيق حقيقي عليه.

[Scratch Lab](https://github.com/stevekinney/scratch-lab) تطبيق مفكّرة (notepad) مبني بـ React وTypeScript وVite. وله **client-side routing (توجيه على جانب العميل)** (`/` و`/notes/:id`)، وشجرة مكوّنات حقيقية، وتعقيد كافٍ لكشف المشكلات التي وُجدت **edge functions (دوال الحافة)** لحلّها. وستبنيه، وتنشر مخرجاته إلى حاوية S3 الموجودة لديك، وترى ما يحدث.

> **هذا هو التطبيق لبقية الدورة**
>
> من هنا فصاعدًا، Scratch Lab هو ما تبني عليه. تضيف أقسام Lambda وAPI Gateway واجهة خلفية. وتضيف DynamoDB الاستمرارية. ويخزّن Secrets Manager بيانات الاعتماد. وبنهاية الدورة، تصبح هذه المفكّرة تطبيقًا متكاملًا منشورًا بالكامل على AWS.

## Clone and Build (استنساخ المستودع وبناؤه)

إن لم تكن قد فعلت ذلك بعد، فاستنسخ مستودع Scratch Lab:

```bash
git clone https://github.com/stevekinney/scratch-lab.git
cd scratch-lab
npm install
```

ابنِ التطبيق:

```bash
npm run build
```

ينتج هذا دليل `dist/` بمخرجات Vite القياسية:

```
dist/
├── index.html
├── favicon.svg
└── assets/
    ├── index-BzcUcrld.js
    └── index-DiDi9kH6.css
```

لاحظ ما *ليس* هنا: لا يوجد دليل `notes/`، ولا `notes/abc123/index.html`. فكل مسار في التطبيق — `/` و`/notes/abc123` و`/not-found` — يتولاه JavaScript على جانب العميل. ويحمّل `index.html` الوحيد حزمة JS، ويقرأ موجّه مخصّص `window.location.pathname` ليقرّر ما يعرضه.

وهذه هي البنية نفسها في أي بناء Vite أو Create React App أو تصدير ثابت من Next.js. وهي البنية التي ستتصرف قريبًا بطرق قد لا تتوقعها على توزيع CloudFront لديك.

## Deploy to Your S3 Bucket (النشر إلى حاوية S3)

استبدل ملفات الموقع التجريبي بمخرجات بناء Scratch Lab:

```bash
aws s3 sync ./dist s3://my-frontend-app-assets \
  --region us-east-1 \
  --delete \
  --output json
```

يزيل علم `--delete` ملفات الموقع التجريبي القديمة (`app.js` و`styles.css` و`error.html`). وتحتوي حاوية S3 لديك الآن على بناء Scratch Lab فقط.

أبطل **cache (ذاكرة CloudFront المؤقتة)** كي تلتقط مواقع الحافة الملفات الجديدة:

```bash
aws cloudfront create-invalidation \
  --distribution-id YOUR_DISTRIBUTION_ID \
  --paths "/*" \
  --region us-east-1 \
  --output json
```

انتظر دقيقة أو دقيقتين، ثم زُر نطاق CloudFront في متصفح. وينبغي أن ترى واجهة مفكّرة Scratch Lab بدلًا من صفحة الموقع التجريبي.

## What Happens with Client-Side Routes (ما يحدث مع المسارات على جانب العميل)

يُحمَّل التطبيق جيدًا على عنوان URL الجذري. تنقّل فيه — أنشئ ملاحظة، وانتقل إليها. يتحدّث شريط العنوان إلى شيء مثل `/notes/abc123`. وكل شيء يعمل لأن **client-side router (الموجّه على جانب العميل)** يتولى التنقل باستخدام `history.pushState`، ولا يجري المتصفح طلبًا جديدًا إلى CloudFront أبدًا.

الآن **حدّث الصفحة** بينما أنت على `/notes/abc123`.

هنا يصبح الأمر مثيرًا. لقد أعددت **custom error responses (استجابات الأخطاء المخصّصة)** في [تمرين توزيع CloudFront](https://stevekinney.com/courses/aws/cloudfront-distribution-exercise) — فأخطاء 403 و404 من S3 تُعترَض وتقدّم `/index.html` برمز حالة 200. لذا تُحمَّل الصفحة فعليًا. ويلتقط موجّه SPA المسار، ويجد الملاحظة، ويعرضها. ومن منظور المستخدم، إنها تعمل.

لكن افحص استجابة HTTP:

```bash
curl -I https://YOUR_CLOUDFRONT_DOMAIN/notes/abc123
```

رمز الحالة: **200 OK**. وهذا صحيح لعنوان URL هذا — فهو مسار صالح.

الآن جرّب مسارًا غير موجود في تطبيقك:

```bash
curl -I https://YOUR_CLOUDFRONT_DOMAIN/totally-fake-path
```

رمز الحالة: لا يزال **200 OK**. يعرض تطبيق SPA مكوّن «غير موجود» لديه، لكن حالة HTTP تقول إن كل شيء على ما يرام. جرّب `/settings` و`/admin` و`/notes/` (بشرطة مائلة في النهاية) — كلها 200.

وهذا يهم لسببين:

1. **محركات البحث.** تفهرس Google الصفحات بناءً على رموز حالة HTTP. فرمز 200 على `/totally-fake-path` يقول للزواحف إنها صفحة حقيقية تستحق الفهرسة. وتنتهي بنفايات في نتائج بحثك.
2. **المراقبة.** إذا أرجع كل مسار 200، فلا يمكنك التمييز بين حركة المرور الحقيقية والروابط المعطوبة والروبوتات التي تطرق مسارات عشوائية وإعادات التوجيه المهيّأة بشكل خاطئ من مواقع أخرى.

أوصلتك استجابات الأخطاء المخصّصة إلى 90% من الطريق — فالتطبيق يعمل للمستخدمين. لكن دلالات HTTP خاطئة، وهذا بالضبط نوع المشكلة الذي تحلّه دوال الحافة.

## What You'll Fix Next (ما الذي ستصلحه تاليًا)

في الدروس القليلة التالية، ستتعلم الفرق بين CloudFront Functions وLambda@Edge، ثم:

1. **تكتب CloudFront Function** تعيد كتابة عناوين URL قبل أن تصل إلى S3 — بحيث يطلب CloudFront الملف `/index.html` مباشرة بدلًا من انتظار S3 ليُرجع 403 ثم اعتراضه.
2. **تكتب دالة Lambda@Edge** تفحص عنوان URL الأصلي مقابل مسارات تطبيقك المعروفة وتُرجع رمز حالة 404 صحيحًا للمسارات غير المطابقة.

والنتيجة: مسارات SPA لديك تعمل بشكل صحيح، والأصول الثابتة تُقدَّم مباشرة، والمسارات المجهولة تُرجع 404 بدلالات HTTP الصحيحة.
