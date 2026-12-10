---
title: "Exercise: Set Up Alarms for Your Lambda Functions (تمرين: إعداد إنذارات لدوال Lambda)"
lang: ar
source: "https://stevekinney.com/courses/aws/cloudwatch-alarms-exercise"
---

ستبني مسار تنبيه كاملًا من الصفر — موضوع SNS، واشتراك بريد إلكتروني، وإنذارَي CloudWatch يراقبان معدّل أخطاء دالة Lambda ومدة تنفيذها. ثم ستطلق الإنذارات عمدًا لتثبت أن المسار يعمل من طرف إلى طرف.

> **نصيحة**
>
> إذا أردت إبقاء نسخة AWS من تدفّق الإنذار مفتوحة أثناء عملك، فأبقِ [نظرة CloudWatch العامة](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html) قريبة. فهي أسرع طريقة للتحقق من تسميات لوحة التحكم ومصطلحات الإنذار عندما تتغيّر الواجهة.

هذا هو إعداد المراقبة نفسه الذي ستستخدمه لأي دالة Lambda في الإنتاج. اجعله يعمل هنا، وستستطيع تكراره لكل دالة تنشرها.

## Why It Matters (لماذا يهم هذا)

تتطلب لوحات المعلومات منك أن تنظر إليها. وتتطلب السجلات منك أن تبحث فيها. ولا يوقظك أي منهما عندما يتعطّل شيء في الساعة 2 صباحًا. الإنذارات هي القطعة التي تُغلق الحلقة — فهي تراقب مقاييسك باستمرار وتُبلغك في اللحظة التي يتجاوز فيها شيء حدًّا. ومن دون إنذارات، تكون الفجوة بين «شيء ما تعطّل» و«شخص ما لاحظ» هي المدة التي يستغرقها مستخدم لتقديم شكوى. لقد كنت على طرفَي تلك الفجوة، وجانب الإنذار *بلا شك* أفضل.

## Your Task (مهمتك)

أعدّ مسار مراقبة لـ `my-frontend-app-api` يقوم بما يلي:

- إرسال إشعارات بريد إلكتروني عبر موضوع SNS
- إطلاق إنذار عندما يتجاوز عدد أخطاء Lambda 3 في فترة مدتها 5 دقائق
- إطلاق إنذار عندما يتجاوز متوسط مدة تنفيذ Lambda ثانيتين
- إمكانية اختباره بإطلاق كل إنذار عمدًا

استخدم معرّف الحساب `123456789012` والمنطقة `us-east-1`.

## Create an SNS Topic (إنشاء موضوع SNS)

أنشئ موضوع SNS باسم `my-frontend-app-alerts` ليكون قناة الإشعارات لإنذاراتك.

### Checkpoint (نقطة تحقق)

يعرض `aws sns list-topics --region us-east-1 --output json` موضوعًا بالـ ARN `arn:aws:sns:us-east-1:123456789012:my-frontend-app-alerts`.

## Subscribe Your Email (الاشتراك ببريدك الإلكتروني)

اشترك بعنوان بريدك الإلكتروني في الموضوع. بعد تشغيل أمر الاشتراك، افحص صندوق الوارد بحثًا عن رسالة التأكيد وانقر رابط التأكيد.

### Checkpoint (نقطة تحقق)

يعرض `aws sns list-subscriptions-by-topic --topic-arn arn:aws:sns:us-east-1:123456789012:my-frontend-app-alerts --region us-east-1 --output json` اشتراكك بـ ARN حقيقي (وليس `pending confirmation`).

## Create the Error Count Alarm (إنشاء إنذار عدد الأخطاء)

أنشئ إنذار CloudWatch باسم `my-frontend-app-api-error-count` يقوم بما يلي:

- يراقب مقياس `Errors` في مساحة الأسماء `AWS/Lambda`
- يستخدم بُعد `FunctionName` مضبوطًا على `my-frontend-app-api`
- يستخدم الإحصاءة `Sum`
- ينطلق عندما يكون عدد الأخطاء **أكبر من 3** في فترة واحدة مدتها 5 دقائق (300 ثانية)
- يتطلب **فترتَي تقييم متتاليتين** قبل الإطلاق
- يرسل إشعارات إلى موضوع SNS عند الانتقالين `ALARM` و`OK`

فكّر في أي `--comparison-operator` تحتاج. فـ«أكبر من 3» ليس مثل «أكبر من أو يساوي 3».

### Checkpoint (نقطة تحقق)

يُرجع `aws cloudwatch describe-alarms --alarm-names my-frontend-app-api-error-count --region us-east-1 --output json` الإنذار مع:

- `StateValue` بقيمة `INSUFFICIENT_DATA` (طبيعي لإنذار جديد)
- `Threshold` بقيمة `3.0`
- `ComparisonOperator` بقيمة `GreaterThanThreshold`
- `Period` بقيمة `300`
- `EvaluationPeriods` بقيمة `2`

## Create the Duration Alarm (إنشاء إنذار المدة)

أنشئ إنذار CloudWatch باسم `my-frontend-app-api-high-duration` يقوم بما يلي:

- يراقب مقياس `Duration` في مساحة الأسماء `AWS/Lambda`
- يستخدم بُعد `FunctionName` مضبوطًا على `my-frontend-app-api`
- يستخدم الإحصاءة `Average`
- ينطلق عندما يكون متوسط المدة **أكبر من 2000 مللي ثانية**
- يستخدم فترة مدتها 300 ثانية وفترتَي تقييم
- يرسل إشعارات إلى موضوع SNS عند الانتقال إلى `ALARM`

تذكّر: يُقاس `Duration` في Lambda بالمللي ثانية.

### Checkpoint (نقطة تحقق)

يُرجع `aws cloudwatch describe-alarms --alarm-names my-frontend-app-api-high-duration --region us-east-1 --output json` الإنذار مع:

- `MetricName` بقيمة `Duration`
- `Statistic` بقيمة `Average`
- `Threshold` بقيمة `2000.0`

## Test the Error Alarm (اختبار إنذار الأخطاء)

يمكنك اختبار مسار الإشعارات دون انتظار أخطاء حقيقية بضبط حالة الإنذار يدويًا:

1. استخدم `aws cloudwatch set-alarm-state` لفرض انتقال `my-frontend-app-api-error-count` إلى الحالة `ALARM` بسبب `"Testing alarm notification pipeline"`
2. افحص بريدك الإلكتروني بحثًا عن إشعار SNS
3. انتظر بضع دقائق — سيعود الإنذار إلى حالته الفعلية في التقييم التالي

### Checkpoint (نقطة تحقق)

- تلقّيت بريدًا إلكترونيًا من SNS يتضمن تفاصيل الإنذار
- يتضمن البريد اسم الإنذار والسبب وانتقال الحالة

## Trigger a Real Alarm (Optional) (إطلاق إنذار حقيقي (اختياري))

إذا أردت رؤية الإنذار ينطلق من مقاييس حقيقية بدلًا من تغيير حالة يدوي، يمكنك تعطيل دالة Lambda عمدًا:

1. حدّث شيفرة دالة Lambda لديك لتُطلق خطأً عند كل استدعاء
2. استدعِ الدالة أكثر من 3 مرات باستخدام CLI
3. انتظر فترتَي تقييم مدة كل منهما 5 دقائق (حتى 10 دقائق)
4. افحص بريدك الإلكتروني بحثًا عن إشعار الإنذار

لإنشاء دالة فاشلة، انشر معالجًا يُطلق خطأً دائمًا:

```typescript
import type { APIGatewayProxyHandlerV2 } from 'aws-lambda';

export const handler: APIGatewayProxyHandlerV2 = async () => {
  throw new Error('Intentional error to trigger CloudWatch alarm');
};
```

بعد التحقق من انطلاق الإنذار، **أعد نشر المعالج العامل**. لا تترك دالة معطّلة منشورة.

### Checkpoint (نقطة تحقق)

- انتقل الإنذار من `INSUFFICIENT_DATA` (أو `OK`) إلى `ALARM`
- تلقّيت إشعار بريد إلكتروني من SNS
- بعد إعادة نشر المعالج العامل، يعود الإنذار إلى `OK` (قد يستغرق هذا حتى 10 دقائق)

## List and Verify All Alarms (سرد كل الإنذارات والتحقق منها)

اسرد كل إنذاراتك ذات البادئة `my-frontend-app` وتأكد من أن كليهما مهيّأ بشكل صحيح:

```bash
aws cloudwatch describe-alarms \
  --alarm-name-prefix my-frontend-app \
  --region us-east-1 \
  --output json
```

### Checkpoint (نقطة تحقق)

تُسرد إنذاران، وكلاهما يشير إلى موضوع SNS نفسه، مع المقاييس والحدود وفترات التقييم الصحيحة.

## Checkpoints Summary (ملخّص نقاط التحقق)

- موضوع SNS `my-frontend-app-alerts` موجود
- اشتراك البريد الإلكتروني مؤكّد (وليس `pending confirmation`)
- إنذار عدد الأخطاء موجود بحدّ 3، وإحصاءة Sum، وفترة 300s، وفترتَي تقييم
- إنذار المدة موجود بحدّ 2000ms، وإحصاءة Average، وفترة 300s، وفترتَي تقييم
- اختبار حالة الإنذار اليدوي أنتج إشعار بريد إلكتروني
- يظهر الإنذاران في `describe-alarms` بإعداد صحيح

## Failure Diagnosis (تشخيص الفشل)

- **الإنذار موجود لكنك لا تتلقى بريدًا أبدًا:** لا يزال اشتراك SNS في حالة `PendingConfirmation`، أو وصل البريد إلى مجلد الرسائل غير المرغوب فيها ولم يُؤكَّد قط.
- **لا يخرج الإنذار من `INSUFFICIENT_DATA` أبدًا:** لا تطابق مساحة أسماء المقياس أو الأبعاد أو الإحصاءة المورد الذي يصدر البيانات فعلًا.
- **يبقى الإنذار في `ALARM` بعد إصلاح المشكلة:** تنتظر CloudWatch نوافذ التقييم التالية. امنحها وقتًا كافيًا لرؤية نقاط بيانات سليمة جديدة قبل افتراض أن الإعداد خاطئ.

## Stretch Goals (أهداف إضافية)

- **أضف إنذار 5XX لـ API Gateway.** أنشئ إنذارًا ثالثًا يراقب مقياس `5XXError` في مساحة الأسماء `AWS/ApiGateway`. استخدم حدًّا صفريًا وفترة تقييم واحدة — أي خطأ خادم يجب أن يطلقه فورًا.
- **أضف إجراء OK إلى إنذار المدة.** حدّث إنذار المدة ليُبلغك أيضًا عند عودته إلى `OK`. استخدم `aws cloudwatch put-metric-alarm` بالمعاملات نفسها مع `--ok-actions`.
- **افحص سجل الإنذار.** شغّل `aws cloudwatch describe-alarm-history --alarm-name my-frontend-app-api-error-count --region us-east-1 --output json` لرؤية سجل انتقالات الحالة لإنذارك.

حين تكون مستعدًا، قارن عملك بـ [الحل: إعداد إنذارات لدوال Lambda](https://stevekinney.com/courses/aws/cloudwatch-alarms-solution).
