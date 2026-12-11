---
title: "DNS Validation vs. Email Validation (التحقق عبر DNS مقابل التحقق عبر البريد الإلكتروني)"
lang: ar
source: "https://stevekinney.com/courses/aws/dns-validation-vs-email-validation"
---

لقد طلبت شهادة في ACM وهي الآن في حالة **Pending validation**. وتحتاج ACM إلى دليل على أنك تملك النطاق قبل أن تصدر الشهادة. وهذا ليس متطلبًا خاصًا بـ AWS — فكل جهة إصدار شهادات تفعل ذلك. والسؤال هو كيف تثبت الملكية. تمنحك ACM خيارين: **التحقق عبر DNS** و**التحقق عبر البريد الإلكتروني**. والتحقق عبر DNS هو الخيار الصحيح دائمًا تقريبًا، وبنهاية هذا الدرس ستفهم لماذا.

إذا أردت نسخة AWS من سلوك التحقق أثناء القراءة، فإن [دليل التحقق عبر DNS في ACM](https://docs.aws.amazon.com/acm/latest/userguide/dns-validation.html) هو المرجع المعتمد.

![مقارنة جنبًا إلى جنب بين التحقّق عبر DNS والتحقّق عبر البريد الإلكتروني في ACM، بما في ذلك خطوات الإصدار وسلوك التجديد.](/images/kinney/3c53fe690c72c8e0.svg)

## What Validation Actually Proves (ما يثبته التحقق فعلًا)

عندما تطلب شهادة لـ `example.com`، تحتاج ACM إلى التحقق من أن الشخص الذي يقدّم الطلب يتحكم فعلًا في ذلك النطاق. فمن دون هذه الخطوة، يمكن لأي شخص طلب شهادة لـ `google.com` أو `your-bank.com` واستخدامها لانتحال هوية تلك المواقع. والتحقق من النطاق هو ما يجعل نموذج الثقة في TLS يعمل.

كلا طريقتي التحقق تجيبان عن السؤال نفسه: «هل يمكنك إثبات التحكم في هذا النطاق؟» لكنهما تستخدمان إشارات مختلفة للإجابة.

## DNS Validation: The Preferred Approach (التحقق عبر DNS: النهج المفضّل)

مع **التحقق عبر DNS**، تعطيك ACM سجل CNAME تضيفه إلى إعدادات DNS لنطاقك. ويبدو السجل هكذا:

| اسم السجل | نوع السجل | قيمة السجل |
| --- | --- | --- |
| `_abc123.example.com` | CNAME | `_def456.acm-validations.aws` |

تضيف سجل CNAME هذا إلى DNS لديك، وتفحص ACM دوريًا ما إذا كان السجل موجودًا. وبمجرد أن تجده، تعتبر النطاق مُتحقَّقًا منه وتصدر الشهادة. وتستغرق العملية كلها عادةً بضع دقائق، رغم أنها قد تستغرق حتى 30 دقيقة حسب انتشار DNS.

وهذه طريقة استرداد سجلات التحقق من شهادة معلّقة:

```bash
aws acm describe-certificate \
  --certificate-arn arn:aws:acm:us-east-1:123456789012:certificate/a1b2c3d4-e5f6-7890-abcd-ef1234567890 \
  --region us-east-1 \
  --output json \
  --query "Certificate.DomainValidationOptions"
```

يصفّي العلم `--query` المخرجات لتعرض خيارات التحقق فقط، وهو ما يهمك الآن:

```json
[
  {
    "DomainName": "example.com",
    "ValidationDomain": "example.com",
    "ValidationStatus": "PENDING_VALIDATION",
    "ResourceRecord": {
      "Name": "_abc123.example.com.",
      "Type": "CNAME",
      "Value": "_def456.acm-validations.aws."
    },
    "ValidationMethod": "DNS"
  }
]
```

إذا كان نطاقك مُدارًا في Route 53، فتقدّم لوحة تحكم ACM زر **Create records in Route 53** الذي يضيف سجلات CNAME نيابة عنك بنقرة واحدة. ومن CLI، يمكنك فعل الشيء نفسه إن كان نطاقك المستضاف في Route 53:

```bash
aws route53 change-resource-record-sets \
  --hosted-zone-id Z1234567890ABC \
  --region us-east-1 \
  --output json \
  --change-batch '{
    "Changes": [
      {
        "Action": "UPSERT",
        "ResourceRecordSet": {
          "Name": "_abc123.example.com.",
          "Type": "CNAME",
          "TTL": 300,
          "ResourceRecords": [
            {
              "Value": "_def456.acm-validations.aws."
            }
          ]
        }
      }
    ]
  }'
```

إذا كان DNS لديك مستضافًا في مكان آخر (GoDaddy أو Cloudflare أو Namecheap)، فتضيف سجل CNAME عبر واجهة إدارة DNS لدى ذلك المزوّد. ويأتي اسم السجل وقيمته من مخرجات ACM أعلاه.

> **نصيحة**
>
> بعض مزوّدي DNS يطلبون إدخال اسم CNAME دون النقطة الأخيرة ودون لاحقة نطاقك. فإذا أخبرتك ACM بإنشاء `_abc123.example.com.`، فقد تحتاج إلى إدخال `_abc123` فقط في واجهة مزوّد DNS. راجع وثائق مزوّدك إن لم يُعثر على السجل.

### Why DNS Validation Is Better (لماذا التحقق عبر DNS أفضل)

يتفوق التحقق عبر DNS في ثلاثة جوانب:

1. **التجديد التلقائي**: وهذا هو الأهم. تستخدم ACM سجل CNAME نفسه لإعادة التحقق من النطاق عندما يحين موعد تجديد الشهادة. وما دام السجل باقيًا في DNS لديك، تجدّد ACM الشهادة تلقائيًا — بلا تدخل بشري، ولا رسائل بريد للرد عليها، ولا خطر لانتهاء صلاحية الشهادة لأن أحدهم كان في إجازة.
2. **لا حاجة إلى بنية بريد إلكتروني**: يتطلب التحقق عبر البريد أن يتلقى شخص ما رابطًا في رسالة مرسلة إلى عناوين محدّدة على نطاقك وينقر عليه. وإذا لم تكن لديك بريد مهيّأ لنطاقك (وكثير من مهندسي الواجهات الأمامية الذين يديرون مشاريع جانبية ليس لديهم)، فالتحقق عبر البريد خيار غير قابل للتنفيذ.
3. **قابل للبرمجة**: يمكنك أتمتة عملية طلب الشهادة والتحقق بأكملها باستخدام CLI. اطلب الشهادة، واستخرج سجلات CNAME، وأنشئها في Route 53، وانتظر التحقق — كل ذلك في سكربت صدفة أو خط CI. أما التحقق عبر البريد فيتطلب إنسانًا ينقر رابطًا.

## Email Validation: When You Might Need It (التحقق عبر البريد الإلكتروني: متى قد تحتاجه)

مع **التحقق عبر البريد الإلكتروني**، ترسل ACM رسالة إلى مجموعة عناوين محدّدة مسبقًا مرتبطة بالنطاق:

- `admin@example.com`
- `administrator@example.com`
- `hostmaster@example.com`
- `postmaster@example.com`
- `webmaster@example.com`

وترسل أيضًا إلى عناوين جهة اتصال WHOIS للنطاق (إن لم تكن محمية بالخصوصية، وهي كذلك دائمًا تقريبًا هذه الأيام).

تحتوي الرسالة على رابط. انقر الرابط، فيُتحقَّق من النطاق. بسيط نظريًا، لكنه هشّ عمليًا.

يوجد التحقق عبر البريد في الحالات التي يتعذّر فيها عليك تعديل سجلات DNS فعلًا — ربما يدير فريق آخر DNS لديك بعملية تغيير بطيئة، أو لا تدعم واجهة API لمزوّد DNS لديك سجلات CNAME للنطاق الفرعي للتحقق. وهذه الحالات غير شائعة بما يكفي بحيث لا يصادفها معظم الناس أبدًا.

> **تحذير**
>
> الشهادات المُتحقَّق منها عبر البريد **لا** تتجدد تلقائيًا عبر ACM. فعندما تقترب الشهادة من الانتهاء، ترسل ACM رسالة تحقق أخرى. وإن لم يردّ أحد على تلك الرسالة، تنتهي صلاحية الشهادة ويسقط موقعك. ولأي نشر إنتاجي، التحقق عبر DNS هو الخيار المسؤول الوحيد. لقد رأيت هذا يحدث — وهو ليس ممتعًا.

## Checking Validation Status (فحص حالة التحقق)

بعد إضافة سجل CNAME (أو النقر على رابط البريد)، يمكنك الاستعلام عن حالة الشهادة:

```bash
aws acm describe-certificate \
  --certificate-arn arn:aws:acm:us-east-1:123456789012:certificate/a1b2c3d4-e5f6-7890-abcd-ef1234567890 \
  --region us-east-1 \
  --output json \
  --query "Certificate.Status"
```

يُرجع هذا `"PENDING_VALIDATION"` حتى يكتمل التحقق، ثم يتحوّل إلى `"ISSUED"`. ويمكنك أيضًا استخدام `wait` للحجب حتى تُصدر الشهادة:

```bash
aws acm wait certificate-validated \
  --certificate-arn arn:aws:acm:us-east-1:123456789012:certificate/a1b2c3d4-e5f6-7890-abcd-ef1234567890 \
  --region us-east-1
```

يستعلم هذا الأمر كل 60 ثانية وينتهي عندما تتغيّر حالة الشهادة إلى `ISSUED` (أو تنتهي مهلته بعد 40 محاولة).

## Multiple Domains Mean Multiple Records (نطاقات متعددة تعني سجلات متعددة)

إذا كانت شهادتك تغطّي `example.com` و`www.example.com`، فستولّد ACM سجل تحقق CNAME منفصلًا لكل اسم نطاق. وتحتاج إلى إضافة كلها. فإذا تحققت من `example.com` ونسيت `www.example.com`، فستبقى الشهادة في حالة **Pending validation** إلى ما لا نهاية. (اسألني كيف أعرف.)

تعرض مخرجات `describe-certificate` حالة التحقق لكل نطاق على حدة، لترى أيها لا يزال معلّقًا:

```bash
aws acm describe-certificate \
  --certificate-arn arn:aws:acm:us-east-1:123456789012:certificate/a1b2c3d4-e5f6-7890-abcd-ef1234567890 \
  --region us-east-1 \
  --output json \
  --query "Certificate.DomainValidationOptions[*].{Domain:DomainName,Status:ValidationStatus}"
```

```json
[
  {
    "Domain": "example.com",
    "Status": "SUCCESS"
  },
  {
    "Domain": "www.example.com",
    "Status": "PENDING_VALIDATION"
  }
]
```

> **نصيحة**
>
> إذا بقي التحقق معلّقًا أكثر من 72 ساعة، فستضع ACM الشهادة في حالة **Failed**. وستحتاج إلى طلب شهادة جديدة والبدء من جديد. وتنطبق هذه المهلة على التحقق عبر DNS والبريد معًا.

## The Bottom Line (الخلاصة)

استخدم التحقق عبر DNS. أضف سجل CNAME، واتركه في مكانه إلى الأبد، ولا تفكر في تجديد الشهادة مرة أخرى. أما التحقق عبر البريد فهو بقية من زمن سبق انتشار أتمتة DNS — لا يزال موجودًا للحالات الطرفية، لكن لمهندس واجهات أمامية ينشر على AWS مع CloudFront، التحقق عبر DNS هو المسار الوحيد القابل للتوسّع.

بعد ذلك، ستضع تلك الشهادة الصادرة موضع العمل بربطها بـ CloudFront، لتنتقل من «أملك النطاق» إلى «يمكن لـ CDN أن يقدّمه فعلًا عبر HTTPS».
