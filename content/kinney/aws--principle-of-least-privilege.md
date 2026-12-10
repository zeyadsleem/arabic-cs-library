---
title: "The Principle of Least Privilege (مبدأ الامتياز الأقل)"
lang: ar
source: "https://stevekinney.com/courses/aws/principle-of-least-privilege"
---

ثمة نمط مُغري ستقابله لحظة تعترضك IAM: تُرفق `AdministratorAccess`، فيعمل كل شيء، وتكمل حياتك. لقد فعلتها. الجميع فعلها. وهي تعمل جيدًا إلى أن تتوقف عن العمل—إلى أن يتسرب **access key (مفتاح وصول)**، أو تكون في **Lambda function (دالة Lambda)** علة تسمح لمدخلات المستخدم بالوصول إلى استدعاء SDK، أو يحذف مطوّر مبتدئ قاعدة بيانات إنتاجية عن غير قصد لأن روبوت CI لديه أذونات لم يحتجها يومًا.

إن أردت الاطلاع على نسخة AWS المرجعية للنموذج نفسه أثناء قراءتك، فإن [دليل مستخدم IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html) و[دليل أفضل ممارسات IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html) يستحقان أن يبقيا مفتوحين.

يقول **principle of least privilege (مبدأ الامتياز الأقل)**: امنح فقط الأذونات اللازمة لإنجاز مهمة، ولا شيء أكثر. يبدو الأمر بديهيًا حين تقوله بصوت عالٍ: لا تعطِ المتدرّب كلمة مرور root user. لكن عمليًا، يتطلب least privilege انضباطًا—فمن الأسهل الإفراط في المنح من تحديد الإجراءات الخمسة بالضبط التي تحتاجها خدمة ما.

## Why it matters (لماذا يهم هذا)

على Vercel أو Netlify، تكون الأذونات *في الغالب* غير مرئية. تدير المنصة الوصول إلى بنيتها التحتية، وتتفاعل أنت عبر واجهة مقيّدة. أما على AWS، فأنت مشغّل المنصة. كل **IAM user (مستخدم IAM)**، وكل **Lambda execution role (دور تنفيذ Lambda)**، وكل **credentials (بيانات الاعتماد)** لخط أنابيب CI هي **attack surface (سطح هجوم)**. وكلما اتسعت الأذونات، كبر **blast radius (نطاق الأثر)** عند حدوث خطأ.

تأمّل هذا السيناريو: خط أنابيب GitHub Actions لديك يستخدم IAM user لديه `AdministratorAccess` لنشر واجهتك الأمامية. وعملية النشر لا تحتاج إلا إلى مزامنة الملفات مع S3 وإبطال ذاكرة CloudFront المؤقتة—إجراءين فقط. لكن بيانات الاعتماد لديها وصول إلى كل شيء: جداول DynamoDB، ودوال Lambda، وIAM نفسه، والفوترة. وإذا تسرّب access key ذلك (والمفاتيح تتسرب—في السجلات، وفي رسائل الأخطاء، وفي عمليات الالتزام غير المقصودة)، فإن المهاجم يرث قوة غير محدودة.

قارن ذلك الآن بـ IAM user تسمح policy الخاصة به بـ `s3:PutObject` و`s3:DeleteObject` و`s3:ListBucket` و`cloudfront:CreateInvalidation` بالضبط على **bucket (حاوية)** واحد وتوزيع واحد. وإذا تسرّب ذلك المفتاح، يستطيع المهاجم دفع ملفات إلى bucket واحد وإبطال ذاكرة مؤقتة واحدة. سيئ، لكنه محصور. والفرق هو كل شيء.

## The wildcard problem (مشكلة علامة البدل)

**wildcards (علامات البدل)** هي الطريقة الأكثر شيوعًا التي تصبح بها policies مفرطة في السماح. وهناك نوعان:

### Wildcard actions (إجراءات بعلامة بدل)

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": "s3:*",
      "Resource": "*"
    }
  ]
}
```

تسمح هذه policy بكل action في S3 على كل S3 resource في حسابك. وهذا يشمل `s3:DeleteBucket`، و`s3:PutBucketPolicy` (الذي يمكنه جعل bucket الخاصة بك عامة)، و`s3:GetObject` على buckets لم تكن تنوي كشفها. و`*` في Action منحة شاملة.

### Wildcard resources (موارد بعلامة بدل)

حتى إذا ضيّقت actions، فقد يكون resource بعلامة بدل خطيرًا:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["s3:GetObject", "s3:PutObject"],
      "Resource": "*"
    }
  ]
}
```

هذا يسمح بقراءة الملفات وكتابتها في *كل* S3 bucket في حسابك. فإذا كانت لديك bucket للسجلات، وbucket للبيانات، وbucket للأصول، فإن هذه policy تمنح الوصول إلى الثلاث. والإصلاح هو تضييق resource على bucket المحدد:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["s3:GetObject", "s3:PutObject"],
      "Resource": "arn:aws:s3:::my-frontend-app-assets/*"
    }
  ]
}
```

> **تحذير**
>
> بعض actions في IAM لا تدعم **resource-level restrictions (القيود على مستوى المورد)**. فمثلًا، لا يمكن لـ `s3:ListAllMyBuckets` استخدام إلا `"Resource": "*"` لأنه يعمل على كل buckets بحكم التعريف. وعندما تخبرك AWS أن action لا يدعم resource-level restrictions، فاستخدم `*` لذلك action تحديدًا—لكن لا تستخدم ذلك أبدًا ذريعةً لوضع wildcard على كل شيء آخر.

## Refining a policy in practice (تحسين السياسة عمليًا)

إليك سير عمل واقعيًا للوصول إلى least privilege:

### Start with what you need to do (ابدأ بما تحتاج إلى فعله)

اسأل نفسك: أي أوامر سيشغّلها هذا المستخدم أو هذه الخدمة؟ بالنسبة إلى خط أنابيب نشر واجهة أمامية، الجواب هو:

- `aws s3 sync ./build s3://my-frontend-app-assets`—يرفع الملفات إلى S3
- `aws cloudfront create-invalidation`—يمسح ذاكرة CDN المؤقتة

### Map commands to actions (اربط الأوامر بالإجراءات)

كل أمر CLI يُقابل action واحدًا أو أكثر:

| أمر CLI | IAM actions |
| --- | --- |
| `aws s3 sync` (رفع + حذف) | `s3:PutObject`، `s3:DeleteObject`، `s3:ListBucket` |
| `aws cloudfront create-invalidation` | `cloudfront:CreateInvalidation` |

### Scope resources to specific ARNs (تضييق الموارد إلى ARNs محددة)

لا تستخدم `*`. حدّد resources بدقة:

- S3 bucket: `arn:aws:s3:::my-frontend-app-assets` (لـ `ListBucket`)
- كائنات S3: `arn:aws:s3:::my-frontend-app-assets/*` (لـ `PutObject` و`DeleteObject`)
- توزيع CloudFront: `arn:aws:cloudfront::123456789012:distribution/E1A2B3C4D5E6F7`

### Write the policy (اكتب السياسة)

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
      "Sid": "AllowCacheInvalidation",
      "Effect": "Allow",
      "Action": ["cloudfront:CreateInvalidation"],
      "Resource": "arn:aws:cloudfront::123456789012:distribution/E1A2B3C4D5E6F7"
    }
  ]
}
```

### Test and iterate (اختبر وكرّر)

شغّل الأوامر بالـ policy الجديدة. فإذا فشل شيء بخطأ `AccessDenied`، تخبرك رسالة الخطأ عادةً بالـ action الذي رُفض. أضف ذلك action تحديدًا—ولا تتوسّع إلى `s3:*` لأن شيئًا واحدًا لم يعمل.

> **نصيحة**
>
> يسجّل AWS CloudTrail كل استدعاء API يُجرى في حسابك، بما في ذلك الإجراءات التي استُدعيت فعليًا. فإذا لم تكن متأكدًا من الإجراءات التي تحتاجها خدمة ما، فأرفق policy أوسع مؤقتًا، وشغّل سير العمل، ثم راجع CloudTrail لترى بالضبط أي إجراءات استُدعيت. وضيّق policy لتطابقها. هذه طريقة مشروعة للوصول إلى least privilege—المفتاح هو أن تضيّقها فعلًا بعد ذلك، لا أن تترك الـ policy الواسعة في مكانها.
>
> وبالنسبة إلى IAM roles وIAM users تحديدًا، يُظهر **IAM Access Advisor** (في وحدة تحكم IAM ضمن تفاصيل الهوية، وعبر `aws iam generate-service-last-accessed-details`) الخدمات التي *استخدمتها* الهوية فعليًا في آخر فترة تتبع. وهو أسرع مسار لرصد الخدمات المرفقة عبر `AdministratorAccess` التي لم تلمسها الهوية قط. ابدأ بـ Access Advisor للحصول على قائمة سريعة، واستخدم CloudTrail عندما تحتاج إلى أسماء `Action` المحددة.

## Common patterns for frontend deployments (أنماط شائعة لعمليات نشر الواجهة الأمامية)

إليك بعض أنماط least-privilege policies التي ستقابلها في هذه الدورة:

### Static site deployer (ناشر موقع ثابت)

**يحتاج إلى**: دفع الملفات إلى S3، وإبطال ذاكرة CloudFront المؤقتة.

**actions (الإجراءات)**: `s3:PutObject`، و`s3:DeleteObject`، و`s3:ListBucket`، و`cloudfront:CreateInvalidation`.

### Lambda execution role (دور تنفيذ Lambda)

**يحتاج إلى**: كتابة السجلات (إلزامي لأي Lambda)، إضافة إلى أي خدمات AWS تستدعيها الدالة.

**actions**: `logs:CreateLogGroup`، و`logs:CreateLogStream`، و`logs:PutLogEvents`. أضف فقط إجراءات الخدمة المحددة التي تحتاجها الدالة—`dynamodb:GetItem` لقراءة البيانات، و`s3:GetObject` لقراءة الملفات، وهكذا.

### Read-only viewer (عارض للقراءة فقط)

**يحتاج إلى**: عرض resources في وحدة التحكم دون تعديل أي شيء.

توفر AWS managed policy تسمى `ReadOnlyAccess` لهذا الغرض، لكنها قد تكون أوسع من اللازم. فإذا كان شخص ما يحتاج فقط إلى رؤية S3 وCloudFront، فضيِّقها على هاتين الخدمتين.

## The rule of thumb (القاعدة العامة)

عند الشك، ارفض. يمكنك دائمًا إضافة أذونات لاحقًا عندما ينكسر شيء بخطأ `AccessDenied`. لكنك لا تستطيع التراجع عن خرق بيانات لأن روبوت النشر لديك كان يملك أذونات `iam:CreateUser` لم يحتجها قط.

ابدأ ضيّقًا. أضف actions واحدًا تلو الآخر. ضيّق الموارد دائمًا إلى ARNs محددة. تعامل مع كل wildcard كرائحة شيفرة تحتاج إلى تبرير.

هذه ليست نصيحة أمنية نظرية—بل هي الانضباط العملي الذي يفصل بين «نشرت موقعًا على AWS» و«نشرت موقعًا على AWS ولم أنتهِ على الصفحة الأولى لـ Hacker News بسبب تسرّب بيانات اعتماد». وبصراحة، الأمر يستحق عشر دقائق إضافية.
