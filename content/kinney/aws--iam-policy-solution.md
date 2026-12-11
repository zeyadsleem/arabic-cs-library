---
title: "Solution (الحل)"
lang: ar
source: "https://stevekinney.com/courses/aws/iam-policy-solution"
---

إليك السياسة الكاملة، وأوامر CLI لتوصيلها، وشرحًا لكل قرار. سأستعرض كل statement حتى ترى المنطق، لا النتيجة النهائية فقط.

## Why this works (لماذا ينجح هذا)

- تفصل policy بين أذونات مستوى bucket وأذونات مستوى objects، وهي حيلة IAM الأساسية التي تجعل التحكّم في وصول S3 يبدو أقل اعتباطية.
- إذن CloudFront محدّد النطاق بتوزيع واحد، لذا يستطيع **deploy bot (بوت نشر)** تحديث cache التي يملكها فعلًا فقط.
- فحص `get-caller-identity` الأخير يثبت أنك لم تُنشئ JSON لـ policy فحسب، بل أنشأت **principal (أصلًا)** يمكنه المصادقة ضمن الحدود التي أردتها.

> **نصيحة**
>
> إن أردت نسخة AWS من آليات policies أثناء عملك، فأبقِ [مرجع سياسات IAM بصيغة JSON](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements.html) و[مرجع الأمر `aws iam create-policy`](https://docs.aws.amazon.com/cli/latest/reference/iam/create-policy.html) مفتوحين.

## The policy (السياسة)

> **نصيحة**
>
> هذه policy متاحة باسم [`deploy-bot-policy.json`](https://github.com/stevekinney/scratch-lab/blob/main/policies/iam-policies/deploy-bot-policy.json) في مستودع Scratch Lab.

أنشئ ملفًا باسم `deploy-bot-policy.json`:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "AllowS3ObjectSync",
      "Effect": "Allow",
      "Action": ["s3:PutObject", "s3:DeleteObject"],
      "Resource": "arn:aws:s3:::my-frontend-app-assets/*"
    },
    {
      "Sid": "AllowS3ListBucket",
      "Effect": "Allow",
      "Action": ["s3:ListBucket"],
      "Resource": "arn:aws:s3:::my-frontend-app-assets"
    },
    {
      "Sid": "AllowCloudFrontInvalidation",
      "Effect": "Allow",
      "Action": ["cloudfront:CreateInvalidation"],
      "Resource": "arn:aws:cloudfront::123456789012:distribution/E1A2B3C4D5E6F7"
    }
  ]
}
```

### Why three statements instead of one? (لماذا ثلاثة بيانات بدلًا من بيان واحد؟)

يمكنك دمج S3 actions في statement واحد مع كلا resource ARNs، هكذا:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "AllowS3Deploy",
      "Effect": "Allow",
      "Action": ["s3:PutObject", "s3:DeleteObject", "s3:ListBucket"],
      "Resource": ["arn:aws:s3:::my-frontend-app-assets", "arn:aws:s3:::my-frontend-app-assets/*"]
    },
    {
      "Sid": "AllowCloudFrontInvalidation",
      "Effect": "Allow",
      "Action": ["cloudfront:CreateInvalidation"],
      "Resource": "arn:aws:cloudfront::123456789012:distribution/E1A2B3C4D5E6F7"
    }
  ]
}
```

تعمل النسختان بشكل متطابق. تقيّم AWS كل action مقابل كل resource في المصفوفات—فـ`s3:ListBucket` يطابق bucket ARN، و`s3:PutObject`/`s3:DeleteObject` يطابقان object ARN. والنسخة المدمجة أكثر إيجازًا. أما النسخة المفصولة فتجعل من الواضح أي actions تخص أي resources. وكلا النهجين مقبول؛ اختر ما يراه فريقك أكثر قابلية للقراءة.

نسخة statements الثلاث أكثر توثيقًا لذاتها قليلًا: كل Sid يخبرك بالضبط بما يخصّه ذلك القسم. وعندما تنمو policy إلى عشرة أو خمسة عشر statements، فإن الوضوح الإضافي يغطّي كلفته.

## Statement-by-statement breakdown (شرح البيان تلو البيان)

### Statement 1: AllowS3ObjectSync (البيان 1)

```json
{
  "Sid": "AllowS3ObjectSync",
  "Effect": "Allow",
  "Action": ["s3:PutObject", "s3:DeleteObject"],
  "Resource": "arn:aws:s3:::my-frontend-app-assets/*"
}
```

- **`s3:PutObject`**—يطلبه `aws s3 sync` لتحميل الملفات الجديدة أو المتغيّرة.
- **`s3:DeleteObject`**—يطلبه `aws s3 sync --delete` لإزالة الملفات من S3 التي لم تعد موجودة في دليل البناء المحلي. وبدونه، تتراكم الملفات القديمة في bucket الخاص بك.
- **resource ينتهي بـ`/*`**—تعمل هذه actions على objects فردية داخل bucket، لا على bucket نفسه. و**wildcard (نمط البدل)** `/*` يطابق كل object key في bucket.

ما لا تسمح به: `s3:GetObject` (قراءة الملفات مرة أخرى)، أو `s3:DeleteBucket` (حذف الحاوية نفسها)، أو أي S3 action آخر. يستطيع deploy bot دفع الملفات وإزالة القديم منها. هذا كل شيء.

### Statement 2: AllowS3ListBucket (البيان 2)

```json
{
  "Sid": "AllowS3ListBucket",
  "Effect": "Allow",
  "Action": ["s3:ListBucket"],
  "Resource": "arn:aws:s3:::my-frontend-app-assets"
}
```

- **`s3:ListBucket`**—يطلبه `aws s3 sync` لمقارنة الدليل المحلي بما هو موجود بالفعل في bucket. وبدون إذن السرد، لا يستطيع sync تحديد الملفات التي يجب تحميلها أو حذفها.
- **resource بلا `/*`**—`ListBucket` عملية على مستوى bucket، لا على مستوى object. ويشير ARN إلى bucket نفسه.

هذا هو الفرق الذي يوقع الناس في الخطأ أكثر من غيره. وكما ورد في [كتابة أول سياسة IAM لك](https://stevekinney.com/courses/aws/writing-your-first-iam-policy)، فإن الخلط بين bucket ARN وobject ARN هو السبب الأكثر شيوعًا لجلسات تصحيح «policy لا تعمل».

### Statement 3: AllowCloudFrontInvalidation (البيان 3)

```json
{
  "Sid": "AllowCloudFrontInvalidation",
  "Effect": "Allow",
  "Action": ["cloudfront:CreateInvalidation"],
  "Resource": "arn:aws:cloudfront::123456789012:distribution/E1A2B3C4D5E6F7"
}
```

- **`cloudfront:CreateInvalidation`**—يخبر CloudFront بإبطال النسخ المخزّنة مؤقتًا من ملفاتك في مواقع الحافة حول العالم حتى يرى المستخدمون أحدث نشر.
- **resource يستهدف distribution واحدًا محدّدًا**—لا يستطيع deploy bot إبطال cache إلا هذا distribution، ولا أي distribution آخر في الحساب.
- **لا region في ARN**—CloudFront خدمة عالمية، لذا فمقطع region في ARN فارغ (`::` بين `cloudfront` ومعرّف الحساب).

ما لا تسمح به: `cloudfront:UpdateDistribution` (تغيير إعدادات distribution)، أو `cloudfront:DeleteDistribution` (إزالة distribution)، أو الإبطال على distributions أخرى. يستطيع deploy bot مسح cache. وانتهى الأمر.

## Full CLI walkthrough (جولة كاملة في CLI)

إليك كل الأوامر بالتسلسل:

### Create the user (إنشاء المستخدم)

```bash
aws iam create-user \
  --user-name deploy-bot \
  --region us-east-1 \
  --output json
```

### Create access keys (إنشاء مفاتيح الوصول)

```bash
aws iam create-access-key \
  --user-name deploy-bot \
  --region us-east-1 \
  --output json
```

احفظ `AccessKeyId` و`SecretAccessKey` من الاستجابة.

### Create the policy (إنشاء السياسة)

```bash
aws iam create-policy \
  --policy-name DeployBotPolicy \
  --policy-document file://deploy-bot-policy.json \
  --region us-east-1 \
  --output json
```

تتضمّن الاستجابة policy ARN:

```json
{
  "Policy": {
    "PolicyName": "DeployBotPolicy",
    "PolicyId": "ANPAIOSFODNN7EXAMPLE",
    "Arn": "arn:aws:iam::123456789012:policy/DeployBotPolicy",
    "Path": "/",
    "DefaultVersionId": "v1",
    "AttachmentCount": 0,
    "IsAttachable": true,
    "CreateDate": "2026-03-18T00:00:00Z"
  }
}
```

### Attach the policy to the user (إرفاق السياسة بالمستخدم)

```bash
aws iam attach-user-policy \
  --user-name deploy-bot \
  --policy-arn arn:aws:iam::123456789012:policy/DeployBotPolicy \
  --region us-east-1 \
  --output json
```

### Configure a CLI profile for the deploy bot (تهيئة ملف تعريف CLI لروبوت النشر)

```bash
aws configure --profile deploy-bot
```

أدخل access key ID، وsecret access key، و`us-east-1`، و`json`.

### Verify the identity (التحقّق من الهوية)

```bash
aws sts get-caller-identity \
  --profile deploy-bot \
  --region us-east-1 \
  --output json
```

المخرجات المتوقّعة:

```json
{
  "UserId": "AIDAIOSFODNN7EXAMPLE",
  "Account": "123456789012",
  "Arn": "arn:aws:iam::123456789012:user/deploy-bot"
}
```

### Test that unauthorized actions are denied (اختبار رفض الإجراءات غير المصرّح بها)

```bash
aws iam list-users \
  --profile deploy-bot \
  --region us-east-1 \
  --output json
```

المتوقّع: خطأ `AccessDenied`. وهذا سلوك صحيح—فـ deploy bot لا يملك أذونات IAM. والـ policy تفعل بالضبط ما ينبغي.

## Stretch goal: explicit Deny on DeleteBucket (هدف إضافي: منع صريح على DeleteBucket)

إن كنت قد حاولت الهدف الإضافي بإضافة **explicit deny (المنع الصريح)** لـ`s3:DeleteBucket`، فهذا ما يبدو عليه:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "AllowS3ObjectSync",
      "Effect": "Allow",
      "Action": ["s3:PutObject", "s3:DeleteObject"],
      "Resource": "arn:aws:s3:::my-frontend-app-assets/*"
    },
    {
      "Sid": "AllowS3ListBucket",
      "Effect": "Allow",
      "Action": ["s3:ListBucket"],
      "Resource": "arn:aws:s3:::my-frontend-app-assets"
    },
    {
      "Sid": "AllowCloudFrontInvalidation",
      "Effect": "Allow",
      "Action": ["cloudfront:CreateInvalidation"],
      "Resource": "arn:aws:cloudfront::123456789012:distribution/E1A2B3C4D5E6F7"
    },
    {
      "Sid": "DenyBucketDeletion",
      "Effect": "Deny",
      "Action": ["s3:DeleteBucket"],
      "Resource": "arn:aws:s3:::my-frontend-app-assets"
    }
  ]
}
```

statement `DenyBucketDeletion` زائد تقنيًا هنا—فـ deploy bot لا يملك أي Allow لـ`s3:DeleteBucket`، فهو ممنوع ضمنًا بالفعل. لكن كما نوقش في [مبدأ أقل امتياز](https://stevekinney.com/courses/aws/principle-of-least-privilege)، تعمل statements المنع الصريح كـ**guardrails (حواجز حماية)**. فإن عدّل أحدهم هذه السياسة لاحقًا وأضاف `s3:*` إلى statement Allow بالخطأ، فسيظل المنع الصريح يمنع حذف bucket. دفاع في العمق.
