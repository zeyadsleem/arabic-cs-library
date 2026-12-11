---
title: "Exercise: Add a CloudFront Function (تمرين: إضافة دالة CloudFront)"
lang: ar
source: "https://stevekinney.com/courses/aws/cloudfront-function-exercise"
---

ستكتب وتنشر دالتَي CloudFront: واحدة تضيف **security headers (ترويسات الأمان)** إلى كل استجابة، وأخرى تعيد توجيه عنوان URL قديم إلى مسار جديد. بنهاية هذا التمرين، سيفرض توزيع CloudFront لديك رؤوس الأمان على جميع الاستجابات ويعيد توجيه `/old-path` تلقائيًا إلى `/new-path`—دون لمس أصلك أو كود تطبيقك.

## Why It Matters (لماذا يهمّ هذا)

على Vercel أو Netlify، تهيّئ رؤوس الأمان في ملف `vercel.json` أو `_headers`. على AWS، يمكنك استخدام سياسة رؤوس استجابة CloudFront (التي تعدها في [رؤوس CloudFront وCORS والأمان](https://stevekinney.com/courses/aws/cloudfront-headers-cors-and-security))، لكن ذلك النهج إعداد ثابت. أما دالة CloudFront فتمنحك تحكمًا **برمجيًا** في الرؤوس—يمكنك إضافة رؤوس شرطيًا، أو تنويعها حسب المسار، أو تضمين قيم ديناميكية. ولإعادة التوجيه، تحل دالة CloudFront محل قاعدة إعادة توجيه كانت ستُثبَّت في كود تطبيقك.

> **نصيحة**
>
> إذا أردت نسخة AWS من حدود وقت التشغيل وتدفق النشر مفتوحة أثناء عملك، فأبقِ [دليل دوال CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cloudfront-functions.html) قريبًا منك.

يعزّز هذا التمرين سير عمل دوال CloudFront: اكتب الدالة، واختبرها، وانشرها، واربطها بسلوك. وبمجرد أن تتقن هذا السير، يمكنك تكييفه مع أي من حالات الاستخدام في [حالات استخدام دوال الحافة](https://stevekinney.com/courses/aws/edge-function-use-cases).

## Your Task (مهمتك)

ابنِ وانشر دالتَي CloudFront:

1. **`security-headers`**—دالة **viewer response (استجابة مشاهد)** تضيف رؤوس أمان إلى كل استجابة من توزيعك.
2. **`legacy-redirect`**—دالة **viewer request (طلب مشاهد)** تعيد توجيه الطلبات إلى `/old-path` نحو `/new-path` برمز حالة 301.

استخدم التوزيع `E1A2B3C4D5E6F7`، والحساب `123456789012`، والمنطقة `us-east-1`.

## Write the Security Headers Function (اكتب دالة رؤوس الأمان)

اكتب دالة CloudFront تضيف هذه الرؤوس إلى كل استجابة:

- `Strict-Transport-Security`: `max-age=63072000; includeSubDomains; preload`
- `X-Content-Type-Options`: `nosniff`
- `X-Frame-Options`: `DENY`
- `Referrer-Policy`: `strict-origin-when-cross-origin`

ينبغي أن تكون الدالة:

- باسم `security-headers`
- تستخدم بيئة التشغيل `cloudfront-js-2.0`
- تُفعَّل عند أحداث `viewer-response`
- تحافظ على أي رؤوس استجابة موجودة (لا تستبدل كائن الرؤوس بأكمله)

### Checkpoint (نقطة تحقّق)

لديك دالة JavaScript تأخذ حدثًا، وتضيف أربعة رؤوس إلى `event.response.headers`، وتعيد الاستجابة.

## Create and Test the Security Headers Function (أنشئ دالة رؤوس الأمان واختبرنها)

استخدم **AWS CLI** لإنشاء الدالة بـ `aws cloudfront create-function`. احفظ `ETag` من الاستجابة.

اختبر الدالة بحدث استجابة مشاهد تجريبي. ينبغي أن يتضمن الحدث التجريبي كائن استجابة أساسيًا فيه `statusCode: 200` ورأس موجود واحد على الأقل (مثل `content-type`).

تحقق من أن:

- الدالة تُنفَّذ دون أخطاء
- تظهر رؤوس الأمان الأربعة في استجابة المخرجات
- يُحافَظ على رأس `content-type` الأصلي

### Checkpoint (نقطة تحقّق)

يعيد `aws cloudfront test-function` نتيجة ناجحة مع رؤوس الأمان الأربعة كلها في الاستجابة والرؤوس الأصلية سليمة.

## Write the Legacy Redirect Function (اكتب دالة إعادة التوجيه القديمة)

اكتب دالة CloudFront تقوم بما يلي:

- تتحقق مما إذا كان URI الطلب هو `/old-path`
- إذا طابق، تعيد استجابة إعادة توجيه 301 مع ضبط رأس `Location` على `/new-path`
- إذا لم يطابق، تمرّر الطلب دون تغيير

ينبغي أن تكون الدالة:

- باسم `legacy-redirect`
- تستخدم بيئة التشغيل `cloudfront-js-2.0`
- تُفعَّل عند أحداث `viewer-request`

### Checkpoint (نقطة تحقّق)

لديك دالة JavaScript تعيد استجابة 301 لـ `/old-path` وتعيد الطلب غير المعدّل لجميع المسارات الأخرى.

## Create and Test the Legacy Redirect Function (أنشئ دالة إعادة التوجيه القديمة واختبرنها)

أنشئ الدالة باستخدام CLI واختبرها بحدثين مختلفين:

1. طلب إلى `/old-path`—ينبغي أن يعيد استجابة 301 مع `Location: /new-path`
2. طلب إلى `/about`—ينبغي أن يعيد الطلب دون تغيير (تمرير)

### Checkpoint (نقطة تحقّق)

تنتج حالتا الاختبار المخرجات المتوقعة: إعادة توجيه لـ `/old-path` وتمرير لـ `/about`.

## Publish Both Functions (انشر الدالتين)

انشر الدالتين من `DEVELOPMENT` إلى `LIVE` باستخدام `aws cloudfront publish-function`. تذكّر أن كل عملية نشر تتطلب `ETag` الحالي.

### Checkpoint (نقطة تحقّق)

الدالتان في مرحلة `LIVE`. يمكنك التحقق بـ `aws cloudfront describe-function --name security-headers --stage LIVE --region us-east-1 --output json`.

## Associate Both Functions with Your Distribution (اربط الدالتين بتوزيعك)

استرجع تهيئة توزيعك وحدّث سلوك التخزين المؤقت الافتراضي ليتضمن ارتباطَي الدالتين:

- `legacy-redirect` على حدث `viewer-request`
- `security-headers` على حدث `viewer-response`

تذكّر: يمكن أن يكون للسلوك الواحد **دالة واحدة** لكل نوع حدث. أنت تربط دالتين مختلفتين بحدثين مختلفين على السلوك نفسه.

بعد التحديث، انتظر حتى تتغير حالة التوزيع من `InProgress` إلى `Deployed`.

### Checkpoint (نقطة تحقّق)

يعرض `aws cloudfront get-distribution-config --id E1A2B3C4D5E6F7 --region us-east-1 --output json` ارتباطَي الدالتين في سلوك التخزين المؤقت الافتراضي.

## Verify in Production (تحقق في الإنتاج)

اختبر رؤوس الأمان بإرسال طلب إلى توزيعك وفحص رؤوس الاستجابة:

```bash
curl -I https://d111111abcdef8.cloudfront.net/
```

اختبر إعادة التوجيه:

```bash
curl -I https://d111111abcdef8.cloudfront.net/old-path
```

### Checkpoint (نقطة تحقّق)

- تتضمن استجابة رؤوس الأمان `Strict-Transport-Security` و`X-Content-Type-Options` و`X-Frame-Options` و`Referrer-Policy`
- يعيد طلب `/old-path` استجابة `301 Moved Permanently` مع `Location: /new-path`

## Checkpoints Summary (ملخّص نقاط التحقّق)

- دالة `security-headers` تضيف أربعة رؤوس إلى استجابات المشاهد
- دالة `legacy-redirect` تعيد 301 لـ `/old-path` وتمرّر الطلبات الأخرى
- كلتا الدالتين تنجحان في `test-function` بالمخرجات المتوقعة
- كلتا الدالتين منشورتان إلى `LIVE`
- كلتا الدالتين مرتبطتان بالسلوك الافتراضي على التوزيع `E1A2B3C4D5E6F7`
- يؤكد `curl -I` وجود رؤوس الأمان في الاستجابة
- يؤكد `curl -I /old-path` إعادة التوجيه 301

## Failure Diagnosis (تشخيص الفشل)

- **اختبارات الدالة تنجح لكن سلوك الإنتاج لا يتغيّر أبدًا:** لا تؤثر دوال CloudFront في المرور حتى تنشرها إلى `LIVE` وينتهي التوزيع من نشر الارتباط الجديد.
- **إعادة التوجيه تعمل لكن الرؤوس مفقودة:** الدالتان مرتبطتان بأنواع أحداث خاطئة. منطق إعادة التوجيه ينتمي إلى `viewer-request`، وتعديل الرؤوس ينتمي إلى `viewer-response`.
- **كل المسارات تُعاد توجيهها بدلًا من `/old-path` فقط:** شرطك واسع جدًا. أعد اختبار مقارنة URI الطلب قبل إعادة النشر.

## Stretch Goals (أهداف إضافية)

- **أضف رأس `Content-Security-Policy`.** وسّع دالة رؤوس الأمان بتوجيه CSP. ابدأ بـ `default-src 'self'` وعدّل بناءً على ما يحمّله موقعك فعليًا.
- **أعد توجيه مسارات متعددة.** وسّع دالة إعادة التوجيه لتعالج خريطة من المسارات القديمة إلى الجديدة بدلًا من مسار واحد مثبّت في الكود. أبقِ الدالة أقل من 10 KB.
- **ادمج الدالتين في واحدة.** لا يمكنك أن تملك دالتَي CloudFront على نوع الحدث نفسه لسلوك واحد. لكن هل يمكنك معالجة رؤوس الأمان (استجابة المشاهد) وإعادة التوجيه (طلب المشاهد) بدالة واحدة إذا كانتا على حدثين مختلفين؟ تلميح: لا يمكنك—فهما تتطلبان نوعي حدث مختلفين. لكن الأمر يستحق التفكير لفهم القيد.

عندما تكون مستعدًا، راجع عملك مقابل [الحل: إضافة دالة CloudFront إلى توزيعك](https://stevekinney.com/courses/aws/cloudfront-function-solution).
