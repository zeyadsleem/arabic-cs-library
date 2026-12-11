---
title: "Exercise: IAM Policy for a Deploy Bot (تمرين: سياسة IAM لبوت النشر)"
lang: ar
source: "https://stevekinney.com/courses/aws/iam-policy-exercise"
---

ستُنشئ **deploy bot (بوت نشر)**—**IAM user (مستخدم IAM)** غرضه الوحيد نشر واجهتك الأمامية. يستطيع هذا المستخدم مزامنة الملفات إلى **S3 bucket (حاوية S3)** محدّدة وإبطال **cache (ذاكرة مؤقتة)** توزيع CloudFront محدّد. ولا يستطيع فعل أي شيء آخر. لا قراءة جداول DynamoDB، ولا إنشاء **Lambda functions (دوال Lambda)**، ولا تعديل أذونات IAM.

في الإنتاج، ستكون هوية النشر هذه **OIDC-federated IAM role (دور IAM اتحادي عبر OIDC)** لا مستخدمًا ب**access keys (مفاتيح الوصول)** ثابتة—فـ GitHub Actions تستطيع طلب **short-lived credentials (بيانات اعتماد قصيرة الأجل)** من AWS دون تخزين أي أسرار. وستُرقّي `deploy-bot` (أو مكافئه من دور OIDC) إلى النشر عبر GitHub Actions في درس CI/CD. أما الآن، فبناءه كـ IAM user بـ access keys محدّدة النطاق هو المسار التعليمي الصحيح: فهو يفرض عليك التفكير صريحًا في الأذونات المطلوبة وسببها.

> **احذف هذه المفاتيح بعد درس CI/CD**
>
> access keys التي تولّدها في هذا التمرين هي عجلات تدريب. فبمجرد أن تصل إلى [CI/CD مع GitHub Actions](https://stevekinney.com/courses/aws/cicd-with-github-actions) وتربط الدور الاتحادي عبر OIDC، **احذف access keys الخاصة بـ `deploy-bot`** (`aws iam delete-access-key --user-name deploy-bot --access-key-id <id>`). إن access keys طويلة العمر التي تبقى متروكة بعد أن تعود لا تحتاجها هي الطريقة المدرسية التي تُخترق بها حسابات AWS. يبقى IAM role، وتبقى policy المرتبطة به، أما المفاتيح فتُحذف.

هذا هو بوت النشر نفسه الذي ستربطه بخط أنابيب GitHub Actions لاحقًا في الدورة. أريدك أن تبنيه الآن كي تفهم بالضبط ما الأذونات التي يملكها ولماذا.

> **نصيحة**
>
> إن أردت نسخة AWS من ميكانيكا السياسات أثناء عملك، فأبقِ [مرجع سياسات IAM بصيغة JSON](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements.html) و[مرجع أمر `aws iam create-policy`](https://docs.aws.amazon.com/cli/latest/reference/iam/create-policy.html) مفتوحين.

## Why it matters (لماذا يهم هذا)

كل خط أنابيب CI/CD يحتاج **credentials (بيانات الاعتماد)**. على Vercel، تتولى المنصة ذلك عنك—فلا تفكر أبدًا في الأذونات التي تملكها عملية النشر. أما على AWS، فأنت تتحكم في تلك الأذونات صراحةً. والأذونات التي تختارها تحدّد **blast radius (نطاق الأثر)** إذا تسرّبت credentials تلك.

بوت نشر يملك `AdministratorAccess` يستطيع حذف قاعدة بياناتك. أما deploy bot بـ policy محدّدة النطاق، فأسوأ ما يفعله أن يكتب فوق ملفاتك الثابتة. الفرق بين يوم سيئ ويوم كارثي.

## Your task (مهمتك)

أنشئ IAM user باسم `deploy-bot` يتضمن:

- **لا console access (وصول إلى وحدة التحكم)**—هذا المستخدم موجود لاستخدام CLI/API فقط.
- **access keys** للوصول البرمجي.
- **custom IAM policy (سياسة IAM مخصّصة)** تسمح بهذه العمليات بالضبط ولا شيء غيرها: مزامنة الملفات إلى S3 bucket `my-frontend-app-assets` (الرفع والحذف والسرد) وإنشاء إبطالات ذاكرة على توزيع CloudFront ذي المعرّف `E1A2B3C4D5E6F7`
  - مزامنة الملفات إلى S3 bucket `my-frontend-app-assets` (الرفع والحذف والسرد)
  - إنشاء إبطالات ذاكرة على توزيع CloudFront ذي المعرّف `E1A2B3C4D5E6F7`

استخدم معرّف الحساب `123456789012` و**region (المنطقة)** `us-east-1` في جميع قيم ARN.

## Step-by-step (خطوة بخطوة)

### Create the IAM user (إنشاء مستخدم IAM)

في وحدة تحكم AWS، انتقل إلى **IAM** > **Users** > **Create user**.

- عيّن username إلى `deploy-bot`.
- **لا** تمكّن console access. سيثبت هذا المستخدم هويته عبر access keys فقط.
- تخطَّ خطوة الأذونات الآن—سترفق policy بعد إنشائه.
- تابع النقر حتى إنشاء المستخدم.

بدلًا من ذلك، استخدم CLI:

```bash
aws iam create-user \
  --user-name deploy-bot \
  --region us-east-1 \
  --output json
```

### Create access keys for the user (إنشاء مفاتيح وصول للمستخدم)

انتقل إلى تبويب **Security credentials** الخاص بمستخدم `deploy-bot` وأنشئ access key. اختر **Other** كحالة الاستخدام.

أو عبر CLI:

```bash
aws iam create-access-key \
  --user-name deploy-bot \
  --region us-east-1 \
  --output json
```

احفظ Access Key ID وsecret access key في مكان آمن. ستحتاجهما لاحقًا عند تهيئة خط أنابيب النشر.

### Write the policy (كتابة السياسة)

أنشئ ملفًا اسمه `deploy-bot-policy.json` يحتوي policy تقوم بما يلي:

1. تسمح بـ `s3:PutObject` و`s3:DeleteObject` على objects في bucket `my-frontend-app-assets`.
2. تسمح بـ `s3:ListBucket` على bucket `my-frontend-app-assets` نفسه.
3. تسمح بـ `cloudfront:CreateInvalidation` على distribution `E1A2B3C4D5E6F7`.

تذكّر:

- `s3:PutObject` و`s3:DeleteObject` تعملان على **objects**، لذا يحتاج resource ARN إلى `/*` في نهايته.
- `s3:ListBucket` تعمل على **bucket**، لذا لا يحتوي resource ARN على `/*`.
- **distribution ARNs (أقواس ARN لتوزيعات CloudFront)** لا تحمل منطقة (استخدم مقطع منطقة فارغًا) وتتبع النمط `arn:aws:cloudfront::<account-id>:distribution/<distribution-id>`.
- كل statement يحتاج `Effect` و`Action` و`Resource`.
- تحتاج policy إلى `"Version": "2012-10-17"`.

### Create the policy in IAM (إنشاء السياسة في IAM)

```bash
aws iam create-policy \
  --policy-name DeployBotPolicy \
  --policy-document file://deploy-bot-policy.json \
  --region us-east-1 \
  --output json
```

دوّن policy ARN من الناتج—ستحتاجه في الخطوة التالية.

### Attach the policy to the user (ربط السياسة بالمستخدم)

```bash
aws iam attach-user-policy \
  --user-name deploy-bot \
  --policy-arn arn:aws:iam::123456789012:policy/DeployBotPolicy \
  --region us-east-1 \
  --output json
```

### Verify the setup (التحقق من الإعداد)

أعدّ **named profile (ملف تعريف مسمّى)** لبوت النشر:

```bash
aws configure --profile deploy-bot
```

أدخل access key ID وsecret access key الذي حفظته سابقًا، و`us-east-1` كـ region، و`json` كـ output format.

تحقّق من الهوية:

```bash
aws sts get-caller-identity \
  --profile deploy-bot \
  --region us-east-1 \
  --output json
```

ينبغي أن ترى ARN الخاص بـ IAM user `deploy-bot` في الاستجابة.

## With the SDK (مع SDK)

التمرين كله بـ TypeScript، للمقارنة:

```typescript
import {
  IAMClient,
  CreateUserCommand,
  CreateAccessKeyCommand,
  CreatePolicyCommand,
  AttachUserPolicyCommand,
} from '@aws-sdk/client-iam';

const iam = new IAMClient({ region: 'us-east-1' });

await iam.send(new CreateUserCommand({ UserName: 'deploy-bot' }));

const keys = await iam.send(new CreateAccessKeyCommand({ UserName: 'deploy-bot' }));
// This response is the ONLY time the secret is returned — store it now.
console.log('Access key:', keys.AccessKey?.AccessKeyId);
console.log('Secret:', keys.AccessKey?.SecretAccessKey);

const policy = await iam.send(
  new CreatePolicyCommand({
    PolicyName: 'DeployBotPolicy',
    PolicyDocument: JSON.stringify({
      Version: '2012-10-17',
      Statement: [
        {
          Effect: 'Allow',
          Action: ['s3:PutObject', 's3:DeleteObject'],
          Resource: 'arn:aws:s3:::my-frontend-app-assets/*',
        },
        {
          Effect: 'Allow',
          Action: ['s3:ListBucket'],
          Resource: 'arn:aws:s3:::my-frontend-app-assets',
        },
        {
          Effect: 'Allow',
          Action: ['cloudfront:CreateInvalidation'],
          Resource: 'arn:aws:cloudfront::123456789012:distribution/E1A2B3C4D5E6F7',
        },
      ],
    }),
  }),
);

await iam.send(
  new AttachUserPolicyCommand({
    UserName: 'deploy-bot',
    PolicyArn: policy.Policy!.Arn!,
  }),
);
```

## Checkpoints (نقاط التحقق)

- IAM user باسم `deploy-bot` موجود دون console access
- access keys منشأة ومخزّنة بأمان
- `DeployBotPolicy` customer managed policy في حسابك
- policy تسمح بأربعة actions بالضبط: `s3:PutObject` و`s3:DeleteObject` و`s3:ListBucket` و`cloudfront:CreateInvalidation`
- S3 actions محدّدة النطاق عند `my-frontend-app-assets` (bucket وobjects، بأنماط ARN الصحيحة)
- CloudFront action محدّد النطاق عند distribution `E1A2B3C4D5E6F7`
- policy مرتبطة بـ IAM user `deploy-bot`
- الأمر `aws sts get-caller-identity --profile deploy-bot` يعيد الهوية الصحيحة

## Failure diagnosis (تشخيص الفشل)

- **يفشل `aws sts get-caller-identity` بخطأ `InvalidClientTokenId`:** named profile يستخدم زوج access keys خاطئًا، أو نُسخت المفاتيح بشكل خاطئ عند إنشائها.
- **تفشل أوامر النشر لاحقًا بخطأ `AccessDenied` على S3:** تحقّق مرة أخرى من أن object actions تستخدم `arn:aws:s3:::my-frontend-app-assets/*` بينما يستخدم `s3:ListBucket` bucket ARN دون `/*`.
- **يفشل إبطال CloudFront رغم أن مزامنة S3 تعمل:** distribution ARN خاطئ. فـ distribution ARNs تحذف مقطع region ويجب أن تشير إلى `E1A2B3C4D5E6F7` في الحساب `123456789012`.

## Stretch goals (أهداف إضافية)

- **اختبر الحدود.** جرّب تشغيل أمر لا ينبغي أن يملك بوت النشر وصولًا إليه—مثل `aws iam list-users --profile deploy-bot --region us-east-1 --output json`. تأكد من حصولك على خطأ `AccessDenied`. هذه هي policy وهي تؤدي عملها.
- **أضف عبارة Deny.** أضف statement Deny صريحة تمنع بوت النشر من حذف bucket نفسه (`s3:DeleteBucket`). تقنيًا، البوت لا يستطيع فعل ذلك أصلًا (فالـ action ليس في statements Allow)، لكن Deny الصريح يعمل كـ **guardrail (حاجز أمان)** حتى لو وسّع شخص ما statements Allow لاحقًا.
- **استخدم Sids.** إن لم تضمّن حقول `Sid` في statements policy الخاصة بك، فأضف حقولًا وصفية. فعندما تعود إلى هذه policy بعد ثلاثة أشهر، ستكون `"Sid": "AllowS3DeploySync"` أنفع من التحديق في قائمة actions محاولًا تذكر الغرض منها.

عندما تجهز، قارن عملك بـ [الحل: سياسة IAM لبوت النشر](https://stevekinney.com/courses/aws/iam-policy-solution).

## Cleanup (التنظيف)

أبقِ `deploy-bot` موجودًا—ستستخدمه مرة أخرى في درس CI/CD. وعندما تنتهي من الدورة بأكملها، شغّل هذا التسلسل لتفكيك المستخدم. لـ IAM قواعد ترتيب صارمة: عطّل access key، ثم افصل policy، ثم احذف access key، ثم احذف المستخدم. أخطئ خطوة واحدة ويفشل استدعاء `delete-user` الأخير بخطأ `DeleteConflict`.

أولًا، اعثر على access key ID (الذي حفظته سابقًا يفي بالغرض أيضًا، لكن هذا يوفّر عليك التنقيب في ملاحظاتك):

```bash
aws iam list-access-keys \
  --user-name deploy-bot \
  --region us-east-1 \
  --output json
```

ثم عطّل المفتاح وأزله:

```bash
aws iam update-access-key \
  --user-name deploy-bot \
  --access-key-id AKIAEXAMPLE \
  --status Inactive \
  --region us-east-1

aws iam delete-access-key \
  --user-name deploy-bot \
  --access-key-id AKIAEXAMPLE \
  --region us-east-1
```

افصل policy واحذفها:

```bash
aws iam detach-user-policy \
  --user-name deploy-bot \
  --policy-arn arn:aws:iam::123456789012:policy/DeployBotPolicy \
  --region us-east-1

aws iam delete-policy \
  --policy-arn arn:aws:iam::123456789012:policy/DeployBotPolicy \
  --region us-east-1
```

أخيرًا، احذف المستخدم:

```bash
aws iam delete-user \
  --user-name deploy-bot \
  --region us-east-1
```

وأزل أيضًا named profile من تهيئة AWS المحلية بفتح `~/.aws/credentials` و`~/.aws/config` وحذف قسمَي `[deploy-bot]`.
