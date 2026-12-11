---
title: "Pointing a Domain to CloudFront (توجيه نطاق إلى CloudFront)"
lang: ar
source: "https://stevekinney.com/courses/aws/pointing-a-domain-to-cloudfront"
---

الـ **distribution (التوزيع)** الخاص بك في CloudFront أصبح يعمل، لكنك تصل إليه الآن عبر شيء مثل `d111111abcdef8.cloudfront.net`. هذا ليس ما تنشره في الإنتاج. تريد أن يزور المستخدمون `example.com` ويُخدَم لهم واجهتك الأمامية عبر CloudFront—بـ **ACM certificate (شهادة ACM)** الخاصة بك، والـ **cache behaviors (سلوكات الذاكرة المؤقتة)**، والـ **origin access control (التحكم في الوصول إلى الأصل)**. هنا تربط Route 53 البنية التحتية ببعضها: تنشئ الـ **DNS records (سجلات DNS)** التي توجّه الـ **domain name (اسم النطاق)** الخاص بك إلى الـ distribution، فيختفي رابط CloudFront خلف علامتك التجارية.

إذا أردت نسخة AWS من آليات التوجيه أثناء عملك، فأبقِ [دليل تهيئة DNS في Route 53](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-configuring.html) و[مرجع أمر `aws route53 change-resource-record-sets`](https://docs.aws.amazon.com/cli/latest/reference/route53/change-resource-record-sets.html) مفتوحين.

## Prerequisites (المتطلبات المسبقة) {#prerequisites}

قبل أن تنشئ الـ DNS records، تحتاج إلى ثلاثة أشياء جاهزة:

1. الـ distribution في CloudFront مُدرج فيه الـ domain name الخاص بك كـ**alternate domain name (اسم نطاق بديل، CNAME)**. هيّأت الـ distribution في [إنشاء توزيع CloudFront](https://stevekinney.com/courses/aws/creating-a-cloudfront-distribution) وأضفت الأسماء المستعارة في [إرفاق شهادة SSL](https://stevekinney.com/courses/aws/attaching-an-ssl-certificate). إذا لم يُدرج الـ distribution الخاص بك `example.com` (واختياريًا `www.example.com`) كـ alternate domain name، فسترفض Route 53 إنشاء **alias record (سجل alias)** يشير إليه.
2. **شهادة ACM** تغطّي الـ domain name الخاص بك، ومرفقة بـ الـ distribution. طلبتها في [طلب شهادة في ACM](https://stevekinney.com/courses/aws/requesting-a-certificate-in-acm)، وتحقّقت منها في [التحقق عبر DNS مقابل التحقق عبر البريد الإلكتروني](https://stevekinney.com/courses/aws/dns-validation-vs-email-validation)، وأرفقتها في [إرفاق شهادة SSL](https://stevekinney.com/courses/aws/attaching-an-ssl-certificate). يجب أن تكون الـ certificate في `us-east-1`.
3. **hosted zone (منطقة مستضافة)** في Route 53 للـ domain name الخاص بك، مع **nameservers (خوادم أسماء)** مهيّأة عند الـ registrar لديك. أعددت ذلك في دروس أساس النطاقات وDNS.

## Creating an A alias record for the apex domain (إنشاء سجل A Alias للنطاق الجذري)

الإعداد الأكثر شيوعًا هو توجيه النطاق المجرّد (`example.com`) إلى توزيع CloudFront. ولأن `example.com` هو **zone apex (جذر المنطقة)**، لا يمكنك استخدام CNAME record هنا (نغطي السبب في [سجلات Alias مقابل سجلات CNAME](https://stevekinney.com/courses/aws/alias-records-vs-cname-records)). بدلًا من ذلك، تستخدم الـ alias record في Route 53.

أولًا، احصل على معرّف الـ hosted zone الخاص بك:

```bash
aws route53 list-hosted-zones \
  --output json \
  --query "HostedZones[?Name=='example.com.'].Id"
```

```json
["/hostedzone/Z1234567890ABC"]
```

الآن أنشئ سجل A من نوع alias. تستخدم الـ distributions في CloudFront دائمًا `Z2FDTNDATAQYW2` كـ hosted zone ID لأهداف alias—وهي قيمة ثابتة لكل توزيعات CloudFront عالميًا:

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

ثمة أمور قليلة جديرة بالملاحظة في ذلك الأمر:

- **`HostedZoneId`** هو `Z2FDTNDATAQYW2`. هذا ليس الـ hosted zone ID الخاص بك—بل هو المعرّف الثابت الذي تستخدمه Route 53 لكل الـ distributions في CloudFront. كل alias record يشير إلى CloudFront يستخدم القيمة نفسها.
- **`DNSName`** هو domain name الخاص بـ CloudFront distribution الخاص بك (قيمة `d111111abcdef8.cloudfront.net`).
- **`EvaluateTargetHealth`** هو `false`. لا تدعم CloudFront فحوص صحة Route 53، لذا يجب أن تكون هذه القيمة `false` دائمًا لأهداف alias الخاصة بـ CloudFront.
- لا يوجد حقل `TTL`. ترث الـ alias records قيمة TTL من الـ target resource—وتتولى Route 53 ذلك تلقائيًا.

تؤكد الاستجابة التغيير:

```json
{
  "ChangeInfo": {
    "Id": "/change/C1234567890ABC",
    "Status": "PENDING",
    "SubmittedAt": "2026-03-18T12:00:00.000Z"
  }
}
```

تعني `PENDING` أن Route 53 ينشر التغيير. يكتمل هذا عادةً في أقل من 60 ثانية.

## Adding an AAAA alias record for IPv6 (إضافة سجل AAAA Alias لدعم IPv6)

تدعم CloudFront بروتوكول IPv6 افتراضيًا. لضمان تحليل نطاقك بشكل صحيح للعملاء على شبكات IPv6، أنشئ alias record ثانيًا من النوع `AAAA`:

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

الأمر مطابق لسجل A، إلا أن `"Type"` هو `"AAAA"`. يحلّل Route 53 الـ alias إلى عناوين IPv6 المناسبة للـ distribution الخاص بك في CloudFront. (أعلم أنه يبدو زائدًا عن الحاجة، لكن دعم IPv6 من الأشياء التي ستكون سعيدًا لأنك أعددتها من البداية.)

> **نصيحة**
>
> يمكنك دمج السجلين في استدعاء واحد لـ `change-resource-record-sets` بتضمين التغييرين في مصفوفة `Changes`. هذا أنظف للنصوص البرمجية ويضمن إنشاء السجلين بشكل ذرّي.

## Handling the www subdomain (التعامل مع النطاق الفرعي www)

تعرض معظم المواقع الـ **traffic (حركة المرور)** على `example.com` و`www.example.com` معًا. لديك خياران:

### Option A: alias records for both (الخيار أ: سجلات Alias لكليهما)

أنشئ الـ alias records نفسها من النوعين A وAAAA لـ `www.example.com`، تشير إلى الـ distribution نفسه في CloudFront. هذا يعني أن الـ apex و`www` يحلّان مباشرة إلى CloudFront:

```bash
aws route53 change-resource-record-sets \
  --hosted-zone-id Z1234567890ABC \
  --output json \
  --change-batch '{
    "Changes": [
      {
        "Action": "UPSERT",
        "ResourceRecordSet": {
          "Name": "www.example.com",
          "Type": "A",
          "AliasTarget": {
            "HostedZoneId": "Z2FDTNDATAQYW2",
            "DNSName": "d111111abcdef8.cloudfront.net",
            "EvaluateTargetHealth": false
          }
        }
      },
      {
        "Action": "UPSERT",
        "ResourceRecordSet": {
          "Name": "www.example.com",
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

تأكد من أن `www.example.com` مُدرج كـ alternate domain name في الـ distribution الخاص بك في CloudFront، وأن ACM certificate تغطيه (**wildcard certificate (شهادة wildcard)** مثل `*.example.com` تتولى ذلك تلقائيًا).

### Option B: CNAME from www to the apex (الخيار ب: CNAME من www إلى الجذر)

أنشئ CNAME record يربط `www.example.com` بـ `example.com`. ولأن `www` ليس الـ zone apex، فالـ CNAME record صالح هنا:

```bash
aws route53 change-resource-record-sets \
  --hosted-zone-id Z1234567890ABC \
  --output json \
  --change-batch '{
    "Changes": [
      {
        "Action": "UPSERT",
        "ResourceRecordSet": {
          "Name": "www.example.com",
          "Type": "CNAME",
          "TTL": 300,
          "ResourceRecords": [
            {
              "Value": "example.com"
            }
          ]
        }
      }
    ]
  }'
```

الخيار أ أفضل لأن الـ alias records مجانية (بلا رسوم queries) وتُحلّ في خطوة واحدة. أما الخيار ب فيضيف DNS lookup إضافيًا ويتحمّل رسوم الـ queries المعتادة.

## With the SDK (مع SDK)

```typescript
import {
  Route53Client,
  ChangeResourceRecordSetsCommand,
  ListHostedZonesCommand,
} from '@aws-sdk/client-route-53';

const r53 = new Route53Client({ region: 'us-east-1' });
// Route 53 is a global service — the SDK requires a region for signing but
// the actual API endpoint is us-east-1 behind the scenes.

const zones = await r53.send(new ListHostedZonesCommand({}));
const zoneId = zones.HostedZones?.find((z) => z.Name === 'example.com.')
  ?.Id?.split('/')
  .pop()!;

await r53.send(
  new ChangeResourceRecordSetsCommand({
    HostedZoneId: zoneId,
    ChangeBatch: {
      Changes: [
        // Apex A-alias + AAAA-alias + www in a single atomic change.
        ...(['A', 'AAAA'] as const).flatMap((type) =>
          ['example.com', 'www.example.com'].map((name) => ({
            Action: 'UPSERT' as const,
            ResourceRecordSet: {
              Name: name,
              Type: type,
              AliasTarget: {
                // The hardcoded CloudFront alias hosted zone ID.
                HostedZoneId: 'Z2FDTNDATAQYW2',
                DNSName: 'd1234abcdef.cloudfront.net',
                EvaluateTargetHealth: false,
              },
            },
          })),
        ),
      ],
    },
  }),
);
```

يتيح لك SDK تجميع عدة record changes في استدعاء واحد دون رقصة ملف JSON التي تحتاجها CLI. إن `UPSERT` عملية **idempotent (متساوية الأثر)**: تنشئ السجل إن كان مفقودًا وتستبدله إن كان موجودًا.

## Verifying DNS resolution (التحقق من تحليل DNS)

بعد إنشاء الـ records الخاصة بك، تحقّق من أن DNS يُحلّ بشكل صحيح.

افحص سجل A:

```bash
dig example.com A +short
```

ينبغي أن ترى عنوان IP واحدًا أو أكثر—وهي عناوين IP لـ **edge servers (خوادم حافة)** في CloudFront. ستختلف حسب الـ region وبمرور الوقت؛ وهذا متوقع.

افحص سجل AAAA:

```bash
dig example.com AAAA +short
```

ينبغي أن ترى عنوان IPv6 واحدًا أو أكثر.

لتجاوز الـ caches والاستعلام من Route 53 مباشرةً، استخدم أحد الـ nameservers من الـ hosted zone الخاصة بك:

```bash
dig example.com A @ns-1234.awsdns-56.org +short
```

إذا أعاد هذا عناوين IP الصحيحة لكن `dig example.com A +short` لم يفعل، فالـ records صحيحة عند الـ source وأنت تنتظر انتهاء صلاحية الـ caches.

يمكنك أيضًا التحقق في المتصفح. انتقل إلى `https://example.com`. إذا كانت ACM certificate مرفقة بـ الـ distribution والـ alternate domain name مهيأ، فينبغي أن ترى موقعك يُخدَم عبر HTTPS بشهادة صالحة. افحص شريط عنوان المتصفح بحثًا عن أيقونة القفل.

> **تحذير**
>
> إذا رأيت خطأ CloudFront مثل «Bad Request» أو «The request could not be satisfied»، فالسبب الأرجح أن نطاقك غير مُدرج كاسم نطاق بديل في توزيع CloudFront. ترفض CloudFront الطلبات لأسماء المضيف التي لا تعرفها. تحقّق مرة أخرى من إعدادات التوزيع في وحدة التحكم أو شغّل `aws cloudfront get-distribution-config --id E1A2B3C4D5E6F7 --output json --query "DistributionConfig.Aliases"`.

## Propagation time (زمن الانتشار)

تسري الـ DNS changes في Route 53 خلال 60 ثانية على الـ nameservers الخاصة بـ Route 53 نفسها. لكن هذا لا يعني أن كل مستخدم على الإنترنت يرى التغيير فورًا. ربما خزّنت الـ **recursive resolvers (المحلّلات العودية)** حول العالم الإجابة القديمة مؤقتًا، وستستمر في تقديمها حتى تنتهي صلاحية TTL.

إذا ضبطت TTL بقيمة 300 ثانية (5 دقائق) على الـ record السابق، فأسوأ حالة هي أن يرى بعض المستخدمين الـ record القديم لمدة تصل إلى 5 دقائق بعد التغيير. أما الـ records الجديدة التي لم تكن موجودة سابقًا، فلا cache قديمة تنتهي صلاحيتها—يصبح الـ record مرئيًا بمجرد أن ينشره Route 53.

## What you built (ما الذي بنيته)

أنشأت الـ alias records من النوعين A وAAAA التي توجّه الـ domain name الخاص بك إلى الـ distribution الخاص بك في CloudFront. أصبح موقعك الآن متاحًا على `example.com` عبر HTTPS، يُخدَم من خلال شبكة الـ edge العالمية لـ CloudFront، مع سحب المحتوى من **bucket (حاوية)** S3 الخاصة بك. هذه هي الحزمة: S3 يخزّن الملفات، وCloudFront يوزّعها، وACM يؤمّنها، وRoute 53 يجعلها قابلة للوصول على الـ domain name الخاص بك.
