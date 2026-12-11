---
title: "Exercise: Configure DNS for Your Site (تمرين: تهيئة DNS لموقعك)"
lang: ar
source: "https://stevekinney.com/courses/aws/route-53-dns-exercise"
---

لديك **distribution (توزيع)** CloudFront يقدّم واجهتك الأمامية و**ACM certificate (شهادة ACM)** مرفقة به. ويعمل الـ distribution على عنوان URL الخاص به `d111111abcdef8.cloudfront.net`، لكن لا أحد يطلق **domain (نطاق)** CloudFront إلى الإنتاج. في هذا التمرين، ستوصل نطاقك الخاص بحيث يزور المستخدمون `example.com` فيحصلون على موقعك المقدَّم عبر CloudFront.

> **نصيحة**
>
> إذا بدت وحدة تحكّم Route 53 مختلفة قليلًا عند تنفيذك هذا، فأبقِ [دليل تهيئة DNS في Route 53](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-configuring.html) و[مرجع الأمر `aws route53 change-resource-record-sets`](https://docs.aws.amazon.com/cli/latest/reference/route53/change-resource-record-sets.html) مفتوحين.

## Why it matters (لماذا يهمّ هذا)

DNS هو القطعة الأخيرة في مكدّس الاستضافة الثابتة. فبدونه، يكون نشرك عاملًا لكنه غير قابل للوصول على domain حقيقي. وبمجرد إكمال هذا التمرين، سيكون لديك نشر كامل من الطرف إلى الطرف: يخزّن S3 الملفات، وتوزّعها CloudFront، ويؤمّن ACM الاتصال، ويجعل Route 53 كل شيء قابلًا للوصول على اسم نطاقك. وهذا هو المكدّس نفسه الذي تعمل عليه تطبيقات الواجهة الأمامية الإنتاجية.

## Prerequisites (المتطلّبات المسبقة) {#prerequisites}

- حساب AWS مع إعداد وصول CLI (انظر [إعداد AWS CLI](https://stevekinney.com/courses/aws/setting-up-the-aws-cli))
- distribution CloudFront مُدرج فيه نطاقك كـ domain name بديل وـ ACM certificate مرفقة به (انظر [إنشاء توزيع CloudFront](https://stevekinney.com/courses/aws/creating-a-cloudfront-distribution) و[إرفاق شهادة SSL](https://stevekinney.com/courses/aws/attaching-an-ssl-certificate))
- domain name تتحكّم به، ويكون DNS مستضافًا بالفعل في Route 53 أو مفوَّضًا إلى **hosted zone (منطقة مستضافة)** في Route 53.

> **نصيحة**
>
> في مسار الدورة الجديد، يفترض أن تكون لديك الـ hosted zone بالفعل بحلول وصولك إلى هذا التمرين. فإن سجّلت الـ domain عبر Route 53، فالأرجح أن AWS أنشأتها تلقائيًا. وإن كان الـ domain في مكان آخر، فالأرجح أنك وجّهت المسجّل إلى **nameservers (خوادم أسماء)** Route 53 خلال دروس أساسيات DNS.

## Confirm your hosted zone (تأكيد منطقة الاستضافة)

قبل أن تضيف **alias records (سجلات alias)**، تأكّد من أنك تعمل في الـ hosted zone الصحيحة. استبدل `example.com` بنطاقك الفعلي:

```bash
aws route53 list-hosted-zones-by-name \
  --dns-name example.com \
  --output json
```

من الاستجابة، لاحظ أمرين:

1. **معرّف الـ hosted zone** (مثل `/hostedzone/Z1234567890ABC`). ستستخدم جزء المعرّف (`Z1234567890ABC`) في الأوامر اللاحقة.
2. **domain name** في المنطقة يطابق الـ domain الذي أنت على وشك توجيهه.

إذا **لم** تكن لديك hosted zone بعد، فتوقّف هنا وأنشئ واحدة باستخدام [مناطق الاستضافة وأنواع السجلات](https://stevekinney.com/courses/aws/hosted-zones-and-record-types)، ثم تأكّد من أن مسجّلك يشير إلى nameservers Route 53 قبل المتابعة.

### Checkpoint (نقطة تحقّق)

- الـ hosted zone موجودة في Route 53.
- لديك معرّف الـ hosted zone محفوظًا.
- إذا كان نطاقك مسجّلًا خارجيًا، فخوادم أسمائه تشير بالفعل إلى Route 53.

## Create an A alias record for the apex domain (إنشاء سجل Alias من النوع A للنطاق الجذري)

أنشئ **A record (سجل A)** من نوع alias يوجّه نطاقك المجرّد (`example.com`) إلى distribution CloudFront. ستحتاج إلى:

- معرّف الـ hosted zone من الخطوة السابقة
- domain name distribution CloudFront (مثل `d111111abcdef8.cloudfront.net`)

معرّف الـ hosted zone في CloudFront لأهداف alias هو دائمًا `Z2FDTNDATAQYW2`.

```bash
aws route53 change-resource-record-sets \
  --hosted-zone-id Z1234567890ABC \
  --output json \
  --change-batch '{
    "Changes": [
      {
        "Action": "UPSERT",
        "ResourceRecordSet": {
          "Name": "example.com",
          "Type": "A",
          "AliasTarget": {
            "HostedZoneId": "Z2FDTNDATAQYW2",
            "DNSName": "d111111abcdef8.cloudfront.net",
            "EvaluateTargetHealth": false
          }
        }
      }
    ]
  }'
```

### Checkpoint (نقطة تحقّق)

- أعاد الأمر كائن `ChangeInfo` مع `"Status": "PENDING"`.
- لا أخطاء بشأن هدف alias. وإن رأيت خطأً، فتحقّق من أن distribution CloudFront يُدرج `example.com` كـ domain name بديل.

## Create an AAAA alias record for IPv6 (إنشاء سجل Alias من النوع AAAA لـ IPv6)

أنشئ **AAAA record (سجل AAAA)** مطابقًا كي يُحلّ نطاقك عبر IPv6:

```bash
aws route53 change-resource-record-sets \
  --hosted-zone-id Z1234567890ABC \
  --output json \
  --change-batch '{
    "Changes": [
      {
        "Action": "UPSERT",
        "ResourceRecordSet": {
          "Name": "example.com",
          "Type": "AAAA",
          "AliasTarget": {
            "HostedZoneId": "Z2FDTNDATAQYW2",
            "DNSName": "d111111abcdef8.cloudfront.net",
            "EvaluateTargetHealth": false
          }
        }
      }
    ]
  }'
```

### Checkpoint (نقطة تحقّق)

- نجح الأمر مع `"Status": "PENDING"`.
- لديك الآن سجلّا alias من النوعين A وAAAA لـ`example.com`.

## Create records for www (اختياري لكن موصى به)

إذا أردت أن يعمل `www.example.com` أيضًا، فأنشئ alias records له. تأكّد من إدراج `www.example.com` كـ domain name بديل في distribution CloudFront (أو أن ACM certificate تغطّي `*.example.com`).

أنشئ سجلي alias من النوعين A وAAAA لـ`www.example.com` يشيران إلى distribution CloudFront نفسه.

### Checkpoint (نقطة تحقّق)

- إذا أنشأت **records (سجلات)** www، فلديك الآن أربعة alias records إجمالًا: A وAAAA لكل من `example.com` و`www.example.com`.

## Verify DNS resolution (التحقّق من تحليل DNS)

انتظر نحو 60 ثانية كي تنشر Route 53 التغييرات، ثم تحقّق:

افحص A record:

```bash
dig example.com A +short
```

يجب أن ترى عنوان IP واحدًا أو أكثر (وهي عناوين IP لخوادم حافة CloudFront).

افحص AAAA record:

```bash
dig example.com AAAA +short
```

يجب أن ترى عنوان IPv6 واحدًا أو أكثر.

إذا لم تكن الـ records تُحلّ بعد، فاستعلم من nameserver Route 53 مباشرةً لتأكيد صحة الـ records في المصدر:

```bash
dig example.com A @ns-1234.awsdns-56.org +short
```

استبدل الـ nameserver بأحد الخوادم الأربعة من منطقة استضافتك.

### Checkpoint (نقطة تحقّق)

- يُرجع `dig example.com A +short` عناوين IP.
- يُرجع `dig example.com AAAA +short` عناوين IPv6.
- فتح `https://example.com` في متصفّح يُظهر واجهتك الأمامية ب**certificate (شهادة)** SSL صالحة.

## List all records in your hosted zone (سرد كل السجلات في منطقة استضافتك)

تحقّق من الحالة الكاملة لمنطقة استضافتك:

```bash
aws route53 list-resource-record-sets \
  --hosted-zone-id Z1234567890ABC \
  --output json
```

يجب أن ترى **NS and SOA records (سجلات NS وSOA)** (منشأة تلقائيًا)، إضافة إلى سجلي alias من النوعين A وAAAA اللذين أنشأتهما للتوّ. وإذا أكملت تمرين ACM، فقد ترى أيضًا record تحقّق CNAME.

### Checkpoint (نقطة تحقّق)

- تتضمّن المخرجات NS and SOA records وA وAAAA لنطاقك.
- تُظهر A records وAAAA هدف `AliasTarget` بـ domain name distribution CloudFront.

## Failure diagnosis (تشخيص الفشل)

- **تبدو alias records صحيحة في Route 53 لكن الـ domain لا يُحلّ علنًا:** ما زال مسجّلك يشير إلى nameservers قديمة. قارن إعدادات المسجّل بـ records NS الأربعة في منطقة استضافتك.
- **يعمل domain CloudFront لكن `https://example.com` لا يعمل:** سجلا alias من النوعين A وAAAA للنطاق الجذري مفقودان، أو يشيران إلى الـ distribution الخاطئ أو معرّف الـ hosted zone الخاطئ.
- **يعمل `example.com` لكن `www.example.com` يفشل:** أنشأت records الـ domain الجذري فقط. أضف alias records مطابقة لـ`www` إن أردت أن يُحلّ كلا الاسمين.

## What you built (ما بنيته)

لديك الآن تهيئة DNS كاملة: hosted zone في Route 53 مع alias records توجّه نطاقك إلى distribution CloudFront. وواجهتك الأمامية متاحة على `https://example.com` بـ certificate SSL صالحة، وـ distribution CDN عالمي، وتحليل DNS يتولّاه Route 53.

بهذا يكتمل مكدّس الأساس: S3 (تخزين) + CloudFront (CDN) + ACM (certificates) + Route 53 (DNS). ما زلت أشعر بشيء من الإثارة حين أرى نطاقًا حقيقيًا يُحلّ إلى بنية تحتية أعددتها بنفسي — إنها إحدى تلك اللحظات التي يتّضح فيها كل شيء.

## Stretch goals (أهداف إضافية)

- **الاختبار بـ`nslookup`**: شغّل `nslookup example.com` وقارن المخرجات بـ`dig`. لاحظ كيف يُظهر `nslookup` أي nameserver أجاب عن الاستعلام.
- **فحص سلوك TTL**: شغّل `dig example.com A` (بلا `+short`) وانظر إلى قيمة TTL في قسم الإجابة. شغّله مرة أخرى بعد 30 ثانية ولاحظ أن TTL انخفض. هذا هو العدّ التنازلي للذاكرة المؤقتة.
- **الاستعلام من مُحلِّلات مختلفة**: قارن النتائج من مُحلِّلات DNS عامة مختلفة لترى ما إذا كانت كلها تُرجع الإجابة نفسها: <code><span class="line"><span style="color:#82AAFF;font-style:italic">dig</span><span style="color:#ECC48D"> example.com</span><span style="color:#ECC48D"> A</span><span style="color:#ECC48D"> @1.1.1.1</span><span style="color:#ECC48D"> +short</span></span>
<span class="line"><span style="color:#82AAFF;font-style:italic">dig</span><span style="color:#ECC48D"> example.com</span><span style="color:#ECC48D"> A</span><span style="color:#ECC48D"> @8.8.8.8</span><span style="color:#ECC48D"> +short</span></span>
<span class="line"><span style="color:#82AAFF;font-style:italic">dig</span><span style="color:#ECC48D"> example.com</span><span style="color:#ECC48D"> A</span><span style="color:#ECC48D"> @9.9.9.9</span><span style="color:#ECC48D"> +short</span></span></code>
- **إعادة توجيه www إلى الـ domain الجذري**: إذا لم تنشئ records www، فأعدّ حاوية S3 بسيطة لإعادة التوجيه ترسل `www.example.com` إلى `example.com`. هذا يضمن أن المستخدمين الذين يكتبون `www` يصلون إلى موقعك.
