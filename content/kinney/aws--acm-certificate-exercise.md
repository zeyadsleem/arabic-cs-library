---
title: "Exercise: Request and Validate a Certificate (تمرين: طلب شهادة والتحقّق منها)"
lang: ar
source: "https://stevekinney.com/courses/aws/acm-certificate-exercise"
---

لقد قرأت عن ACM و**certificates (شهادات)** والتحقّق عبر DNS. والآن ستفعل ذلك فعلًا: اطلب certificate، وأضف **validation records (سجلات التحقّق)**، وتحقّق من أن ACM تُصدر الـ certificate. وبحلول نهاية هذا التمرين، سيكون لديك **SSL/TLS certificate (شهادة SSL/TLS)** صالحة في `us-east-1` جاهزة للإرفاق ب**distribution (توزيع)** CloudFront.

## Why it matters (لماذا يهمّ هذا)

كل واجهة أمامية إنتاجية على AWS تحتاج إلى certificate. وسير عمل طلب الـ certificate والتحقّق منها شيء تفعله مرة لكل **domain (نطاق)** (أو مرة لكل domain wildcard)، وإذا فعلته بشكل صحيح، فتتولّى ACM التجديد لبقية عمر الـ certificate. وإتقان هذا من المحاولة الأولى يعني شيئًا أقل لتنقّحه عند ربط CloudFront.

## Prerequisites (المتطلّبات المسبقة) {#prerequisites}

- حساب AWS مع إعداد وصول CLI (انظر [إعداد AWS CLI](https://stevekinney.com/courses/aws/setting-up-the-aws-cli))
- domain name تتحكّم به.
- صلاحية DNS لذلك الـ domain: **المسار الموصى به:** يستضيف Route 53 نظام DNS للنطاق، إما لأنك سجّلت الـ domain هناك أو لأنك وجّهت المسجّل بالفعل إلى **hosted zone (منطقة مستضافة)** في Route 53. **المسار البديل:** DNS مستضاف في مكان آخر ويمكنك إضافة **CNAME records (سجلات CNAME)** يدويًا.
  - **المسار الموصى به:** يستضيف Route 53 نظام DNS للنطاق، إما لأنك سجّلت الـ domain هناك أو لأنك وجّهت المسجّل بالفعل إلى hosted zone في Route 53.
  - **المسار البديل:** DNS مستضاف في مكان آخر ويمكنك إضافة CNAME records يدويًا.

> **نصيحة**
>
> النسخة الأسهل من هذا التمرين domain يكون DNS فيه مستضافًا بالفعل في Route 53. فإن اتبعت دروس الـ domains وDNS بـ domain رخيص مسجّل في Route 53، فالتحقّق في ACM أشبه بمسألة نسخ ولصق بدلًا من رحلة بحث في لوحة مزوّد آخر.

## Request the certificate (طلب الشهادة)

اطلب certificate تغطّي الـ domain الجذري وكل الـ domains الفرعية. استبدل `example.com` بنطاقك الفعلي:

```bash
aws acm request-certificate \
  --domain-name example.com \
  --subject-alternative-names "*.example.com" \
  --validation-method DNS \
  --region us-east-1 \
  --output json
```

يجب أن ترى استجابة تتضمّن `CertificateArn`. احفظ هذه القيمة — ستحتاجها في الخطوات المتبقية.

```json
{
  "CertificateArn": "arn:aws:acm:us-east-1:123456789012:certificate/a1b2c3d4-e5f6-7890-abcd-ef1234567890"
}
```

### Checkpoint (نقطة تحقّق)

- تلقّيت `CertificateArn` في الاستجابة.
- اكتمل الأمر دون أخطاء.
- حدّدت `--region us-east-1`.

## Retrieve the validation records (استرجاع سجلات التحقّق)

احصل على CNAME records التي تحتاج ACM إلى إضافتها إلى DNS:

```bash
aws acm describe-certificate \
  --certificate-arn <your-certificate-arn> \
  --region us-east-1 \
  --output json \
  --query "Certificate.DomainValidationOptions[*].{Domain:DomainName,Name:ResourceRecord.Name,Value:ResourceRecord.Value,Status:ValidationStatus}"
```

تُظهر المخرجات CNAME record واحدًا أو أكثر، مع حالة التحقّق الخاصة به:

```json
[
  {
    "Domain": "example.com",
    "Name": "_abc123.example.com.",
    "Value": "_def456.acm-validations.aws.",
    "Status": "PENDING_VALIDATION"
  }
]
```

دوّن `Name` و`Value` لكل **record (سجل)**. فأنت تحتاج إلى إضافتها إلى DNS.

### Checkpoint (نقطة تحقّق)

- ترى CNAME record واحدًا أو أكثر بحالة `PENDING_VALIDATION`.
- دوّنت `Name` و`Value` لكل record.

## Add the validation records to DNS (إضافة سجلات التحقّق إلى DNS)

**إذا كان DNS نطاقك في Route 53:** أبسط نهج هو وحدة تحكّم ACM. افتح [وحدة تحكّم ACM](https://console.aws.amazon.com/acm/home?region=us-east-1)، واعثر على شهادتك، ووسّعها، وانقر **Create records in Route 53**. فتنشئ ACM CNAME records في منطقة استضافتك تلقائيًا.

**إذا كان نطاقك مستضافًا في مكان آخر:** سجّل الدخول إلى وحدة تحكّم مزوّد DNS لديك وأنشئ CNAME record بالخصائص التالية:

- **Name/Host**: القيمة من حقل `Name` (مثل `_abc123.example.com`). بعض المزوّدين يريدون `_abc123` فقط دون لاحقة الـ domain — راجع توثيق مزوّدك.
- **Type**: CNAME
- **Value/Points to**: القيمة من حقل `Value` (مثل `_def456.acm-validations.aws`). بعض المزوّدين يريدونها دون النقطة الأخيرة.
- **TTL**: 300 (5 دقائق) مناسب.

كرّر ذلك لكل domain في شهادتك إن كانت validation records متعددة.

### Checkpoint (نقطة تحقّق)

- أضفت كل records تحقّق CNAME إلى DNS.
- يمكنك التحقّق من وجود الـ records بـ`dig` أو `nslookup`:

```bash
dig CNAME _abc123.example.com
```

يجب أن ترى القيمة `_def456.acm-validations.aws.` في قسم الإجابة.

## Wait for validation (انتظار التحقّق)

تفحص ACM **DNS records (سجلات DNS)** دوريًا. ويكتمل التحقّق عادةً في غضون دقائق لكن قد يستغرق حتى 30 دقيقة.

يمكنك استقصاء الحالة دوريًا:

```bash
aws acm describe-certificate \
  --certificate-arn <your-certificate-arn> \
  --region us-east-1 \
  --output json \
  --query "Certificate.Status"
```

أو استخدم أداة الانتظار المدمجة للانتظار حتى يكتمل التحقّق:

```bash
aws acm wait certificate-validated \
  --certificate-arn <your-certificate-arn> \
  --region us-east-1
```

يخرج هذا الأمر صامتًا عندما تبلغ الـ certificate حالة `ISSUED`، أو تنتهي مهلته بعد نحو 40 دقيقة.

### Checkpoint (نقطة تحقّق)

- حالة الـ certificate `ISSUED`.
- خرج أمر `wait` دون خطأ.

## Verify the certificate (التحقّق من الشهادة)

أكّد أن الـ certificate صادرة وتغطّي الـ domains الصحيحة:

```bash
aws acm describe-certificate \
  --certificate-arn <your-certificate-arn> \
  --region us-east-1 \
  --output json \
  --query "Certificate.{Status:Status,Domains:SubjectAlternativeNames,Renewal:RenewalEligibility}"
```

المخرجات المتوقّعة:

```json
{
  "Status": "ISSUED",
  "Domains": ["example.com", "*.example.com"],
  "Renewal": "ELIGIBLE"
}
```

### Checkpoint (نقطة تحقّق)

- الحالة `ISSUED`.
- الـ certificate تغطّي `example.com` و`*.example.com` (أو أي domains طلبتها).
- أهلية التجديد `ELIGIBLE`.

## Failure diagnosis (تشخيص الفشل)

- **تبقى الـ certificate في `PENDING_VALIDATION`:** CNAME record للتحقّق عبر DNS مفقود، أو نُسخ الاسم أو القيمة بشكل خاطئ، أو قام مزوّد DNS لديك بتسوية الـ record أو توكيله بدلًا من نشره تمامًا كما طلبت ACM.
- **تحقّقت من اسم واحد فقط وتوقّعت الاثنين:** أعد تشغيل `describe-certificate` وافحص `DomainValidationOptions`. فأحيانًا تعيد ACM استخدام record تحقّق واحد للنطاق الجذري وأسماء wildcard، لكنك ما زلت بحاجة إلى تأكيد ما يتوقّعه طلب شهادتك فعلًا.
- **تبدو الـ certificate سليمة لكن CloudFront لا يستطيع استخدامها لاحقًا:** طُلبت الـ certificate خارج `us-east-1`. ولا تقبل CloudFront **ACM certificates (شهادات ACM)** إلا من تلك المنطقة.

## What you built (ما بنيته)

لديك الآن SSL/TLS certificate صالحة في `us-east-1` تغطّي نطاقك وكل الـ domains الفرعية. وستتجدّد هذه الـ certificate تلقائيًا ما دام record تحقّق CNAME باقيًا في DNS والـ certificate مرتبطة بخدمة AWS. والمهمة التالية إرفاقها بـ CloudFront كي يستطيع الـ distribution الإجابة عن نطاقك الحقيقي عبر HTTPS.

> **تحذير**
>
> لا تحذف records تحقّق CNAME من DNS. فهي مطلوبة للتجديد التلقائي. عاملها كـ records دائمة.

## Stretch goals (أهداف إضافية)

- **سرد كل الـ certificates**: شغّل `aws acm list-certificates --region us-east-1 --output json` لترى كل certificate في حسابك. لاحظ كيف تُظهر كل واحدة نطاقها وحالتها.
- **طلب certificate ثانية**: جرّب طلب certificate لـ domain فرعي مختلف (مثل `staging.example.com`) دون wildcard. قارن عملية التحقّق — هل هي مختلفة؟
- **استكشاف المخرجات الكاملة**: شغّل `aws acm describe-certificate` دون علم `--query` لترى بيانات الـ certificate الوصفية الكاملة: خوارزمية المفتاح، والجهة المُصدرة، وتاريخ الإنشاء، وبنية `DomainValidationOptions` الكاملة.
- **أتمتتها**: اكتب سكربت صدفة قصيرًا يطلب certificate، ويستخرج CNAME records، ويطبع الـ records التي تحتاج إلى إضافتها إلى DNS. إضافة: إن كان نطاقك في Route 53، فاجعل السكربت ينشئ الـ records تلقائيًا.

## Cleanup (التنظيف)

ACM certificates مجانية ما دامت غير مستخدمة، لكن CNAME record للتحقّق يبقى في Route 53 وقد يسبّب ارتباكًا إن نسيت وجوده. وعندما تنتهي من certificate:

```bash
aws acm delete-certificate \
  --certificate-arn arn:aws:acm:us-east-1:123456789012:certificate/abcd-1234 \
  --region us-east-1
```

ثم احذف CNAME record للتحقّق من Route 53 باستخدام `change-resource-record-sets` مع `Action: DELETE`. اسم الـ record وقيمته هما نفس ما استخدمته للتحقّق — اعثر عليهما بـ`aws acm describe-certificate` إن لم تكن بحوزتك.

> **تحذير**
>
> إذا كانت هذه الـ certificate ما زالت مرفقة بـ distribution CloudFront، فسترفض ACM حذفها. افصلها عن الـ distribution أولًا.
