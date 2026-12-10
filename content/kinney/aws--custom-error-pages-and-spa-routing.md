---
title: "Custom Error Pages and SPA Routing (صفحات الأخطاء المخصّصة وتوجيه SPA)"
lang: ar
source: "https://stevekinney.com/courses/aws/custom-error-pages-and-spa-routing"
---

إذا سبق أن نشرت **SPA (تطبيقًا أحادي الصفحة)** إلى Vercel أو Netlify، فأنت تعرف الروتين: تضيف قاعدة `rewrites` أو ملف `_redirects` بحيث يقدّم كل مسار الملف `index.html`، ويتولى **client-side router (موجّهك على جانب العميل)** (React Router أو Vue Router أو أيًّا كان) معالجة عنوان URL. ومن دون تلك القاعدة، يُرجع تحديث الصفحة على `/dashboard/settings` خطأ 404 لأنه لا يوجد ملف في ذلك المسار — فالخادم لا يعرف أن JavaScript لديك يتولى التوجيه.

إذا أردت نسخة AWS من الميزة الأساسية أثناء القراءة، فإن [دليل صفحات الأخطاء المخصّصة في CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/creating-custom-error-pages.html) هو المرجع الرسمي.

على AWS، توجد المشكلة نفسها، والإصلاح هو **custom error responses (استجابات الأخطاء المخصّصة)** في CloudFront.

## The Problem (المشكلة)

```
flowchart LR
    Browser["Browser requests /dashboard/settings"] --> CloudFront["CloudFront"]
    CloudFront --> S3["S3 origin"]
    S3 --> Missing["Missing object returns 403 or 404"]
    Missing --> Rewrite["Custom error response serves /index.html"]
    Rewrite --> Router["SPA router renders /dashboard/settings"]
```

إليك ما يحدث عندما ينتقل مستخدم إلى `/dashboard/settings` على توزيع CloudFront لديك:

1. يتلقى CloudFront طلب `/dashboard/settings`.
2. يفحص CloudFront **edge cache (ذاكرة الحافة المؤقتة)** — لا كائن مخزّن مؤقتًا لذلك المسار.
3. يمرّر CloudFront الطلب إلى S3.
4. تبحث S3 عن كائن بمفتاح `dashboard/settings`. ولا يوجد كائن كهذا.
5. تُرجع S3 خطأ **403 Forbidden** (لأنه مع التحكم في الوصول إلى الأصل، تُرجع S3 403 بدلًا من 404 للكائنات المفقودة — مساعد، أليس كذلك؟).
6. يمرّر CloudFront الخطأ 403 عائدًا إلى المتصفح.
7. يرى المستخدم صفحة خطأ XML بدلًا من تطبيقك.

هذا يعمل جيدًا للتحميل الأولي للصفحة على `/` (لأن `index.html` موجود)، ويعمل جيدًا للأصول ذات البصمة مثل `/assets/main.a1b2c3.js` (لأن تلك الملفات موجودة في S3). لكن أي مسار موجود فقط في موجّهك على جانب العميل — `/dashboard` و`/settings` و`/users/123` — ينكسر عند الزيارة المباشرة أو تحديث الصفحة.

> **نصيحة**
>
> لماذا 403 لا 404؟ عندما تستخدم التحكم في الوصول إلى الأصل (المضبوط في [التحكم في الوصول إلى الأصل في S3](https://stevekinney.com/courses/aws/origin-access-control-for-s3))، تُرجع S3 خطأ 403 Forbidden للكائنات المفقودة بدلًا من 404 Not Found. وهذا إجراء أمني — فـ S3 لا تريد كشف ما إذا كان الكائن موجودًا أم لا للمستدعين غير المصرّح لهم. وCloudFront مصرّح له بالقراءة من الحاوية، لكن الكائن غير موجود فعلًا، لذا تُرجع S3 403. وتحتاج إلى معالجة كل من 403 و404 لتغطية كل الحالات.

## The Fix: Custom Error Responses (الإصلاح: استجابات الأخطاء المخصّصة)

يتيح لك CloudFront اعتراض رموز أخطاء HTTP محدّدة وإرجاع استجابة مختلفة. ولتوجيه SPA، تخبر CloudFront: «عندما تحصل على 403 أو 404 من الأصل، فأرجع `/index.html` برمز حالة 200 بدلًا من ذلك.»

وهذا مكافئ AWS لما يلي:

- **Netlify**: `/* /index.html 200` في `_redirects`
- **Vercel**: `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }` في `vercel.json`
- **nginx**: `try_files $uri /index.html;`

## Configuring Custom Error Responses (إعداد استجابات الأخطاء المخصّصة)

تضيف **custom error responses** بتحديث إعدادات توزيعك. اجلب الإعدادات الحالية، وأضف كتلة `CustomErrorResponses`، ثم أرسل التحديث.

اجلب الإعدادات:

```bash
aws cloudfront get-distribution-config \
  --id E1A2B3C4D5E6F7 \
  --region us-east-1 \
  --output json > distribution-config-current.json
```

أضف كتلة `CustomErrorResponses` هذه إلى `DistributionConfig`:

```json
{
  "CustomErrorResponses": {
    "Quantity": 2,
    "Items": [
      {
        "ErrorCode": 403,
        "ResponsePagePath": "/index.html",
        "ResponseCode": "200",
        "ErrorCachingMinTTL": 10
      },
      {
        "ErrorCode": 404,
        "ResponsePagePath": "/index.html",
        "ResponseCode": "200",
        "ErrorCachingMinTTL": 10
      }
    ]
  }
}
```

أرسل التحديث:

```bash
aws cloudfront update-distribution \
  --id E1A2B3C4D5E6F7 \
  --if-match E2QWRUHEXAMPLE \
  --distribution-config file://distribution-config-updated.json \
  --region us-east-1 \
  --output json
```

استبدل `E2QWRUHEXAMPLE` بقيمة `ETag` من استجابة `get-distribution-config`.

في لوحة التحكم، يعرض تبويب **Error pages** على توزيعك كل استجابة خطأ مخصّصة. ويطابق نموذج القاعدة الواحدة رمز خطأ HTTP بصفحة استجابة مخصّصة ورمز حالة.

![نموذج CloudFront Create Custom Error Response وهو يعرض رمز خطأ HTTP 403، ومسار صفحة الاستجابة /index.html، ورمز استجابة HTTP 200.](/images/kinney/cf9b2d8a10d23c06.webp)

بمجرد إعداد القاعدتين، يعرض تبويب **Error pages** التعيين الكامل.

![تبويب CloudFront Error pages وهو يعرض استجابتَي خطأ مخصّصتين: 403 و404 كلتاهما معيّنتان إلى /index.html برمز استجابة HTTP 200.](/images/kinney/7827c787942bc8f5.webp)

## Breaking Down the Config (تفكيك الإعدادات)

### ErrorCode

رمز حالة HTTP من الأصل الذي يطلق هذه الاستجابة المخصّصة. وتحتاج إلى إدخالين لكل من `403` و`404`:

- **403**: تُرجع S3 هذا للكائنات المفقودة عند استخدام OAC. وتُرجع 403 أيضًا إن كانت سياسة الحاوية لا تسمح بالطلب.
- **404**: يمكن أن تُرجع S3 هذا في بعض الإعدادات (خاصةً عند تمكين **S3 website hosting** على الحاوية). وتضمينه يضمن التغطية بغض النظر عن إعداد S3 لديك.

### ResponsePagePath

مسار الملف الذي ينبغي أن يقدّمه CloudFront بدلًا من الخطأ. ويجب أن يبدأ بـ `/` وأن يشير إلى ملف موجود في حاوية S3 لديك. ولتطبيق SPA، هذا هو `/index.html`.

### ResponseCode

رمز حالة HTTP الذي يُرجعه CloudFront إلى المتصفح مع صفحة الاستجابة المخصّصة. وهذا هو الحقل الحاسم. ولديك خياران:

- **`"200"`**: يتلقى المتصفح `index.html` بحالة 200 OK. ويعالج موجّهك على جانب العميل عنوان URL ويعرض الصفحة المناسبة. وترى محركات البحث صفحة صالحة.
- **`"404"`**: يتلقى المتصفح `index.html` بحالة 404. ولا يزال موجّهك على جانب العميل يعمل للمستخدم، لكن محركات البحث تفسّر الصفحة على أنها «غير موجودة» وقد تُزيلها من الفهرس.

لتطبيق SPA، استخدم `"200"`. فكل مسار صفحة صالحة — والتوجيه يحدث فقط في JavaScript بدلًا من الخادم.

### ErrorCachingMinTTL

المدة (بالثواني) التي يخزّن فيها CloudFront استجابة الخطأ مؤقتًا في مواقع الحافة. والافتراضي 300 ثانية (5 دقائق) إذا أغفلت هذا الحقل. وضبطه على `10` يعني أن CloudFront سيعيد فحص الأصل بعد 10 ثوانٍ.

لماذا يهم هذا؟ لنفترض أنك نشرت محتوى جديدًا، وأن مسارًا كان يُرجع 403 سابقًا أصبح الآن يعيّن إلى ملف حقيقي. مع مدة الصلاحية الافتراضية البالغة 5 دقائق، سيرى المستخدمون استجابة الخطأ المخصّصة (المقدّمة كـ `index.html`) حتى 5 دقائق بدلًا من الملف الفعلي. والقيمة الأقل تعني استعادة أسرع.

ضبط `ErrorCachingMinTTL` على `0` مسموح — لكن CloudFront لن يخزّن استجابة الخطأ مؤقتًا، فكل إخفاق يطلق طلبًا إلى الأصل. وهذا مقبول لتطبيق SPA منخفض الحركة، ومكلف على نطاق واسع. والقيمة `10` توازن معقول لمعظم المشاريع: قصيرة بما يكفي كي لا تستمر الأخطاء طويلًا، وطويلة بما يكفي كي لا يرهق CloudFront أصلك عند كل إخفاق في الذاكرة المؤقتة.

## Testing SPA Routing (اختبار توجيه SPA)

بعد أن يكمل التوزيع النشر (تحقّق باستخدام `aws cloudfront wait distribution-deployed --id E1A2B3C4D5E6F7`)، اختبر مسار SPA:

```bash
curl -I https://d1234abcdef.cloudfront.net/dashboard/settings
```

ينبغي أن ترى:

```
HTTP/2 200
content-type: text/html
x-cache: Miss from cloudfront
```

تؤكد حالة `200` أن استجابة الخطأ المخصّصة تعمل. وتخبرك ترويسة `x-cache: Miss from cloudfront` أن هذا لم يكن مخزّنًا مؤقتًا بعد. والطلب التالي إلى المسار نفسه سيعرض `Hit from cloudfront`.

جرّبه في متصفح: انتقل إلى `https://d1234abcdef.cloudfront.net/dashboard/settings` مباشرة. فإن كان موجّه SPA لديك مهيّأ بشكل صحيح، فينبغي أن ترى التطبيق يعرض صفحة إعدادات لوحة المعلومات.

## The 200 vs. 404 Debate (جدل 200 مقابل 404)

استخدام `"ResponseCode": "200"` لكل مسارات جانب العميل يعني أن CloudFront يُرجع 200 OK حتى للصفحات المفقودة فعلًا. فإذا انتقل أحدهم إلى `/asdfghjkl`، فسيحصل على `index.html` برمز حالة 200. وينبغي أن يعرض موجّهك على جانب العميل صفحة «غير موجودة» للمسارات المجهولة، لكن رمز حالة HTTP يبقى 200.

وهذا هو السلوك نفسه في قواعد إعادة الكتابة في Vercel و`_redirects` في Netlify. وهو مقايضة: تفقد دلالات 404 على مستوى HTTP مقابل توجيه عامل على جانب العميل. ولمعظم التطبيقات أحادية الصفحة، هذه هي المقايضة الصحيحة. فموجّه واجهتك الأمامية يعرف أي المسارات صالحة وأيها ليست — أما CDN فلا يعرف.

إذا كنت تحتاج إلى رموز حالة 404 صحيحة لأغراض تحسين محركات البحث (مثل موقع تسويقي فيه أقسام SPA)، فستعالج ذلك باستخدام CloudFront Function أو Lambda@Edge يفحص عنوان URL ويُرجع 404 للمسارات غير الصالحة فعلًا. وهذا مشمول في قسم الحوسبة على الحافة.

## Multi-Page Sites vs. SPAs (المواقع متعددة الصفحات مقابل تطبيقات SPA)

إذا كنت تنشر موقعًا ثابتًا تقليديًا متعدد الصفحات (لا SPA)، فالأرجح أنك لا تريد هذا الإعداد. فينبغي أن يكون 404 للصفحة المفقودة 404 فعليًا، لا إعادة توجيه إلى `index.html`. وفي تلك الحالة، ستضبط استجابة خطأ مخصّصة تُرجع صفحة خطأ مخصّصة:

```json
{
  "ErrorCode": 404,
  "ResponsePagePath": "/error.html",
  "ResponseCode": "404",
  "ErrorCachingMinTTL": 60
}
```

يُرجع هذا صفحة الخطأ المخصّصة لديك برمز حالة 404 — وهو السلوك القياسي لموقع ثابت.

مسارات SPA لديك تعمل. لكن موقعك لا يزال يُقدَّم على نطاق `*.cloudfront.net`، ولا توجد شهادة SSL مخصّصة. في الدرس التالي، ستربط شهادة ACM التي طلبتها بالفعل بتوزيع CloudFront، لتمكين HTTPS على نطاقك المخصّص.
