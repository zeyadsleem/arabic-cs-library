---
title: "Wildcard Certificates and Multiple Domains (الشهادات الشاملة والنطاقات المتعددة)"
lang: ar
source: "https://stevekinney.com/courses/aws/wildcard-certificates-and-multiple-domains"
---

حتى الآن، كنّا نطلب شهادة تغطّي نطاقًا محددًا ونطاقه الفرعي `www`. ينجح ذلك تمامًا عندما تعرف بالضبط أي أسماء المضيفين تحتاجها. لكن ماذا يحدث عندما تنمو واجهتك الأمامية؟ قد تحتاج إلى `staging.example.com` لبيئة اختبار، و`api.example.com` لواجهتك الخلفية، و`docs.example.com` لموقع التوثيق الخاص بك. وطلب شهادة جديدة لكل نطاق فرعي يصبح أمرًا مملًّا بسرعة.

إذا أردت الصياغة الرسمية من AWS لسلوك الشهادات في هذا الدرس، فإن [دليل مستخدم AWS Certificate Manager](https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html) هو المرجع الموثوق.

تدعم ACM استراتيجيتين لتغطية عدة أسماء مضيفين: **الشهادات الشاملة (wildcard certificates)** و**أسماء النطاقات البديلة (SANs)**. ولكل منهما مقايضاته، ومعرفة متى تستخدم أيًّا منهما ستوفّر عليك عبئًا لا داعي له في إدارة الشهادات.

![مخطط يقارن تغطية الشهادات لكلٍّ من النطاق الجذري فقط والنطاق الشامل وSAN عبر أسماء نطاقات مثال، بما في ذلك الحالات المستثناة.](/images/kinney/8c129427a2d979c6.svg)

## Wildcard Certificates (الشهادات الشاملة)

تغطّي **الشهادة الشاملة** نطاقًا واحدًا وكل نطاقاته الفرعية على مستوى واحد. وتستخدم الصياغة نجمة: `*.example.com`.

```bash
aws acm request-certificate \
  --domain-name "*.example.com" \
  --validation-method DNS \
  --region us-east-1 \
  --output json
```

هذه الشهادة الواحدة تغطّي:

- `www.example.com`
- `staging.example.com`
- `api.example.com`
- `docs.example.com`
- أي نطاق فرعي آخر لـ `example.com`

يمكنك إنشاء نطاقات فرعية جديدة في أي وقت، وستكون مغطاة تلقائيًا بالشهادة الموجودة. لا طلب شهادة جديد، ولا تحقق جديد، ولا انتظار.

### What Wildcards Don't Cover (ما لا تغطيه الشهادات الشاملة)

تطابق الشهادات الشاملة مستوى واحدًا فقط من النطاقات الفرعية. `*.example.com` تغطّي `www.example.com` لكنها **لا** تغطّي ما يلي (وهذا ما يفاجئ الناس):

- `example.com` (النطاق الجذري نفسه)
- `beta.staging.example.com` (على مستوى اثنين)

إذا أردت النطاق الجذري وكل النطاقات الفرعية معًا، فستحتاج إلى تضمين كليهما في طلب الشهادة:

```bash
aws acm request-certificate \
  --domain-name example.com \
  --subject-alternative-names "*.example.com" \
  --validation-method DNS \
  --region us-east-1 \
  --output json
```

تغطّي هذه الشهادة `example.com` وكل نطاق فرعي على مستوى واحد. وهذا هو النمط الأكثر شيوعًا لنشر الواجهات الأمامية—فأنت تريد أن يعمل موقعك على `example.com` وعلى `www.example.com` معًا، وتريد مساحة لإضافة المزيد من النطاقات الفرعية لاحقًا.

> **نصيحة**
>
> قيمة `--domain-name` هي النطاق الأساسي على الشهادة. أما قائمة `--subject-alternative-names` فتضيف نطاقات إضافية. يُدرج النطاق الأساسي تلقائيًا في قائمة الأسماء البديلة (SANs)، لذا لا حاجة إلى ذكره مرتين.

### Wildcard Validation (التحقق من الشهادات الشاملة)

يعمل التحقق عبر DNS للشهادة الشاملة بالطريقة نفسها المتبعة مع نطاق محدد. تُنشئ ACM سجل CNAME للنطاق الشامل، وتضيفه أنت إلى نظام DNS لديك. ويبدو السجل هكذا:

| اسم السجل | نوع السجل | قيمة السجل |
| --- | --- | --- |
| `_abc123.example.com` | CNAME | `_def456.acm-validations.aws` |

لاحظ أن سجل التحقق خاص بـ `example.com` وليس بـ `*.example.com`. تتحقق ACM من أنك تتحكم بالنطاق الأب، وهذا كافٍ لإثبات أنك تتحكم بكل النطاقات الفرعية تحته.

عندما تتضمن شهادتك كلاً من `example.com` و`*.example.com`، تُنشئ ACM سجل CNAME واحدًا للتحقق يغطيهما معًا — وتضيفه مرة واحدة فقط.

## Subject Alternative Names (SANs) (أسماء النطاقات البديلة (SANs))

تتيح لك **أسماء النطاقات البديلة** إدراج أسماء مضيفين محددة على شهادة واحدة. فبدلًا من استخدام شهادة شاملة، تسرد بالضبط النطاقات التي ينبغي أن تغطّيها الشهادة:

```bash
aws acm request-certificate \
  --domain-name example.com \
  --subject-alternative-names www.example.com staging.example.com api.example.com \
  --validation-method DNS \
  --region us-east-1 \
  --output json
```

تغطّي هذه الشهادة أربعة أسماء مضيفين بالضبط: `example.com` و`www.example.com` و`staging.example.com` و`api.example.com`. ولا شيء غيرها.

كل اسم بديل (SAN) ينتمي إلى نطاق مختلف يتطلب سجل تحقق DNS خاصًا به. وإذا كانت كل الأسماء البديلة نطاقات فرعية للنطاق نفسه، فقد تحصل على عدد أقل من سجلات التحقق (فـ ACM يزيل التكرار عندما يستطيع ذلك).

### ACM's SAN Limits (حدود الأسماء البديلة في ACM)

تسمح ACM بما يصل إلى **10 أسماء نطاقات** لكل شهادة افتراضيًا (اسم النطاق الأساسي زائد ما يصل إلى 9 أسماء بديلة إضافية). ويمكنك طلب زيادة الحد عبر دعم AWS إن احتجت إلى المزيد، بحد أقصى 100.

في معظم مشاريع الواجهة الأمامية، 10 أكثر من كافٍ. وإذا وصلت إلى هذا الحد، فالشهادة الشاملة على الأرجح هي الخيار الأفضل.

## When to Use Each (متى تستخدم كلًّا منهما)

**استخدم شهادة شاملة عندما:**

- تتوقع إضافة نطاقات فرعية مع الوقت ولا تريد إعادة إصدار الشهادة
- تشغّل عدة بيئات على نطاقات فرعية (`staging.example.com`، `preview.example.com`)
- تريد شهادة واحدة تغطّي أي نطاق فرعي مستقبلي دون تخطيط مسبق

**استخدم أسماء بديلة محددة عندما:**

- تحتاج إلى تغطية نطاقات ليست نطاقات فرعية للأب نفسه (مثل `example.com` و`example.org`)
- تتطلب سياسة الأمان لديك أن تُدرج الشهادات أسماء المضيفين المستخدمة فعلًا فقط
- تريد سجلًا تدقيقيًا يوضح بالضبط أسماء المضيفين التي تغطّيها الشهادة

**استخدم كليهما معًا عندما:**

- تريد النطاق الجذري وكل النطاقات الفرعية ونطاقًا أو أكثر غير مرتبط على الشهادة نفسها

```bash
aws acm request-certificate \
  --domain-name example.com \
  --subject-alternative-names "*.example.com" docs.another-domain.com \
  --validation-method DNS \
  --region us-east-1 \
  --output json
```

تغطّي هذه `example.com` وكل نطاق فرعي لـ `example.com` و`docs.another-domain.com`. وستحتاج إلى سجلات تحقق DNS في منطقة DNS لكلٍّ من `example.com` و`another-domain.com`.

## The Common Frontend Pattern (النمط الشائع في الواجهة الأمامية)

بالنسبة إلى نشر واجهة أمامية نموذجي على AWS، هذا ما أوصي به:

```bash
aws acm request-certificate \
  --domain-name example.com \
  --subject-alternative-names "*.example.com" \
  --validation-method DNS \
  --region us-east-1 \
  --output json
```

يمنحك هذا شهادة واحدة تغطّي النطاق الجذري وأي نطاق فرعي. يمكنك توجيه `www.example.com` إلى توزيع CloudFront الخاص بك اليوم، وإنشاء `staging.example.com` الأسبوع القادم، وإضافة `api.example.com` الشهر المقبل—كل ذلك دون لمس ACM مرة أخرى.

> **تحذير**
>
> تذكّر من [طلب شهادة في ACM](https://stevekinney.com/courses/aws/requesting-a-certificate-in-acm): شهادات CloudFront **يجب** أن تكون في `us-east-1`. وهذا ينطبق على الشهادات الشاملة والشهادات متعددة الأسماء البديلة بالتساوي. حدّد دائمًا `--region us-east-1`.

## Verifying Your Certificate (التحقق من شهادتك)

بعد اكتمال التحقق، تأكد من أن الشهادة تغطّي النطاقات التي تتوقعها:

```bash
aws acm describe-certificate \
  --certificate-arn arn:aws:acm:us-east-1:123456789012:certificate/a1b2c3d4-e5f6-7890-abcd-ef1234567890 \
  --region us-east-1 \
  --output json \
  --query "Certificate.SubjectAlternativeNames"
```

```json
["example.com", "*.example.com"]
```

إذا كان نطاق ما مفقودًا، فلا يمكنك إضافته إلى شهادة موجودة. ستحتاج إلى طلب شهادة جديدة بقائمة النطاقات الصحيحة واستبدال القديمة على توزيع CloudFront الخاص بك. وهذا سبب آخر للبدء بشهادة شاملة—فهي تمنحك مساحة للنمو دون استبدال الشهادات.
