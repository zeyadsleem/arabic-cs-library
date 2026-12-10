---
title: "The IAM Mental Model (نموذج IAM الذهني)"
lang: ar
source: "https://stevekinney.com/courses/aws/iam-mental-model"
---

فكّر في IAM كأنه تحكّم بالوصول قائم على الأدوار، لكن للبنية التحتية. فإن كنت قد أعددت صلاحيات في نظام إدارة محتوى أو ضبطت أدوار فريق في GitHub، فلديك الحدس اللازم بالفعل. الفرق أن IAM يتحكّم في مَن يستطيع إنشاء خوادم وقراءة ملفات واستدعاء Lambda functions وتكديس رسوم على بطاقتك الائتمانية. أعني أن المخاطر *أعلى قليلًا* من «مَن يستطيع الدمج إلى main».

وإن أردت النسخة المعتمدة من النموذج نفسه من AWS أثناء القراءة، فمن المفيد إبقاء [دليل مستخدم IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html) و[دليل أفضل ممارسات IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html) مفتوحين.

> **ملاحظة**
>
> **IAM (إدارة الهوية والوصول)** هو نظام AWS للإجابة عن سؤالين في كل استدعاء API على حدة: *مَن أنت؟* و*هل يُسمح لك بذلك؟* فكل طلب إلى أي خدمة AWS — سواء جاء من لوحة التحكم أو من CLI أو من SDK يعمل داخل **Lambda function (دالة Lambda)** — يمرّ عبر تقييم IAM. بلا استثناءات.

![مخطط يوضح مستخدمي IAM ومجموعاته وأدواره وسياساته داخل حساب AWS، إضافة إلى تدفّق تقييم الرفض الصريح والسماح.](/images/kinney/a2c84993a05d9faa.svg)

## The four building blocks (الكتل الأربع الأساسية)

لدى IAM أربعة مفاهيم تحتاج إلى استيعابها. وكل ما عداها مبني فوقها.

### Users (المستخدمون)

يمثّل **IAM user (مستخدم IAM)** شخصًا واحدًا أو تطبيقًا واحدًا يحتاج إلى التفاعل مع AWS. ويحصل كل مستخدم على بيانات اعتماده الخاصة — كلمة مرور لـ **console access (الوصول إلى لوحة التحكم)**، أو **access keys (مفاتيح الوصول)** للوصول البرمجي. وقد أنشأت واحدًا في [إنشاء حساب AWS وتأمينه](https://stevekinney.com/courses/aws/creating-and-securing-an-aws-account) عندما أعددت مستخدم `admin`.

المستخدمون موجودون داخل حساب AWS الخاص بك، ولا يُشاركون بين الحسابات. فإن كان لديك ثلاثة مطوّرين يحتاجون إلى الوصول إلى AWS، فأنشئ ثلاثة IAM users. (أو استخدم IAM Identity Center لتسجيل الدخول الموحّد، لكن ذلك تعقيد أكثر مما نحتاجه الآن.)

> **IAM Identity Center**
>
> في الإنتاج، لم تعد *تكاد* تنشئ IAM users للبشر إطلاقًا. النمط الحديث هو **IAM Identity Center** الذي يوحّد الهوية من مزوّد الهوية لديك (Google أو Okta أو Entra أو GitHub)، فيمنح البشر جلسات SSO قصيرة الأجل بدلًا من كلمات مرور أو access keys طويلة الأجل. ومفاهيم IAM الواردة أدناه — policies والأدوار وتقييم السماح/المنع — متطابقة في النموذجين؛ فـ Identity Center يستبدل نقطة الدخول «IAM user» فقط. وتلتزم الدورة بـ IAM users لأنهم أنظف طريقة لتعليم هذه الأمور.

### Groups (المجموعات) {#groups}

**IAM group (مجموعة IAM)** هي مجموعة من المستخدمين. والمجموعات موجودة للراحة فقط: فبدلًا من إرفاق policies الخمس نفسها بكل مطوّر على حدة، تنشئ group «developers»، وتُرفق policies بالـ group، وتضيف كل مطوّر إليها.

لا تملك groups credentials خاصة بها. ولا يمكنك تسجيل الدخول بوصفك group. فهي مجرّد container لتنظيم إسنادات الصلاحيات.

ويمكن للمستخدم أن ينتمي إلى عدة groups. فإن كنت في group «developers» وgroup «deployers» معًا، فأنت ترث الصلاحيات من كلتيهما. ويعمل هذا بالضبط كما تتوقّع.

### Roles (الأدوار)

**IAM role (دور IAM)** يشبه المستخدم، لكن بلا credentials دائمة. فبدلًا من تسجيل الدخول بوصفك دورًا، **assume (تتبنّى)** الدور مؤقتًا. <!-- EXC(a): verb slot --> ويعيد الدور **short-lived credentials (بيانات اعتماد قصيرة الأجل)** تنتهي بعد مدة محدّدة.

roles حاسمة في سيناريوهين:

- **خدمات AWS التي تحتاج إلى صلاحيات.** عندما تحتاج دالة Lambda إلى القراءة من S3 أو الكتابة إلى DynamoDB، فإنها تتبنّى دورًا. فالدالة لا تملك access keys خاصة بها — بل تستعير الصلاحيات من الدور في كل مرة تعمل فيها.
- **الوصول بين الحسابات.** يمكن لمستخدم في الحساب B أن يتبنّى دورًا في الحساب A. وهكذا تدير المؤسسات الوصول عبر حسابات AWS متعددة دون مشاركة بيانات الاعتماد.

إذا كان المستخدمون شارات موظفين، فالـ roles **visitor passes (تصاريح زائر)**: تحدّد ما يُسمح لك بفعله، لكنها تنتهي وعليك الحصول على تصريح جديد في كل مرة.

### Policies (السياسات)

**IAM policy (سياسة IAM)** مستند JSON يحدّد الإجراءات المسموح بها أو الممنوعة على الموارد المعنية. فالـ policies هي قواعد الصلاحيات الفعلية. والمستخدمون والمجموعات والأدوار لا تملك أي صلاحيات أصيلة — بل تحصل عليها من policies المُرفقة.

وهذه أبسط policy ممكنة:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::my-frontend-app-assets/*"
    }
  ]
}
```

تقول هذه policy: اسمح بإجراء `GetObject` على كل كائن داخل **bucket (حاوية)** `my-frontend-app-assets`. وسنفكّك كل حقل في [كتابة أول سياسة IAM لك](https://stevekinney.com/courses/aws/writing-your-first-iam-policy).

هناك نوعان من السياسات:

- **identity-based policies (السياسات القائمة على الهوية)** تُرفق بالمستخدمين أو المجموعات أو الأدوار. وهي تحدّد ما يمكن لتلك الهوية فعله.
- **resource-based policies (السياسات القائمة على المورد)** تُرفق بمورد (مثل S3 bucket). وهي تحدّد مَن يمكنه الوصول إلى ذلك المورد.

ستصادف النوعين معًا في هذه الدورة. أما الآن، فتركيزنا على السياسات القائمة على الهوية.

## How AWS evaluates permissions (كيف تقيّم AWS الصلاحيات)

في كل مرة ترسل فيها طلبًا إلى AWS — بالنقر على زر في لوحة التحكم، أو تشغيل أمر CLI، أو إجراء استدعاء SDK من الكود — يجري IAM تقييمًا. والمنطق بسيط لكنه قاطع:

1. **ابدأ بـ default deny (المنع الافتراضي).** فكل طلب ممنوع ما لم يسمح به شيء صراحةً. وIAM user جديد تمامًا بلا policies مُرفقة لا يستطيع فعل أي شيء.
2. **افحص حالات المنع الصريحة.** ينظر AWS في كل policy تنطبق على هذا الطلب. فإن كان في أي policy عبارة `"Effect": "Deny"` تطابق الإجراء والمورد، فالطلب **ممنوع فورًا**. ولا يمكن لأي سماح أن يتجاوز منعًا صريحًا.
3. **افحص حالات السماح الصريحة.** فإن لم يوجد منع صريح، يبحث AWS عن عبارة `"Effect": "Allow"` مطابقة. فإن وُجدت، يُسمح بالطلب.
4. **إن لم يسمح به شيء، فارفضه.** عودة إلى الافتراضي: لا سماح صريح يعني **implicit deny (منعًا ضمنيًا)**.

الخلاصة الحاسمة: **explicit deny (المنع الصريح)** يفوز دائمًا. فإذا قالت policy «اسمح بكل شيء على S3» وقالت أخرى «امنع الوصول إلى هذا bucket تحديدًا»، فالمنع يفوز. دائمًا. وهكذا تنشئ **guardrails (حواجز حماية)** لا يمكن تجاوزها عن غير قصد.

```
Request comes in
    → Any explicit Deny? → YES → Request DENIED (game over)
    → Any explicit Allow? → YES → Request ALLOWED
    → Neither? → Request DENIED (implicit deny)
```

يغطّي هذا التدفق identity-based policies. أما resource-based policies (مثل سياسات S3 bucket) فتتفاعل مع هذا التقييم بطريقة مختلفة — ولا سيما الوصول بين الحسابات الذي يتطلّب سماحًا في كل من identity-based policy وresource-based policy.

> **نصيحة**
>
> من الأخطاء الشائعة الاعتقاد بأن إضافة policy Allow تُصلح الوصول. فإذا وُجد منع صريح في مكان ما — ربما في group المستخدم أو في policy على مستوى المؤسسة — فلن يتجاوزه أي قدر من السماح. وعند تصحيح مشكلات الوصول، افحص عبارات المنع أولًا دائمًا.

## How the pieces fit together (كيف تتركّب القطع معًا)

في الإنتاج، تستخدم خطوط أنابيب CI/CD **OIDC-federated IAM role (دور IAM موحّد عبر OIDC)** بدلًا من IAM user طويل الأجل بـ access keys. فـ GitHub Actions، على سبيل المثال، يمكنه طلب short-lived credentials من AWS بتقديم رمز هوية موقّع تشفيريًا — بلا أي أسرار ثابتة مخزّنة في أي مكان. ويغطّي درس CI/CD هذا بالتفصيل. أما الآن، فستبني المكافئ باستخدام IAM user وaccess keys، وهي نقطة البداية الصحيحة لفهم الصلاحيات المطلوبة فعلًا ولماذا.

وهذا شكل إعداد IAM في صورة مسار التعلّم ذاك:

1. **أنشئ IAM user** باسم `deploy-bot`. ويمثّل هذا خط أنابيب CI. ولا حاجة إلى وصول إلى لوحة التحكم — فقط access keys برمجية.
2. **اكتب policy** تسمح بـ `s3:PutObject` و`s3:DeleteObject` على bucket المحدّد لديك، إضافة إلى `cloudfront:CreateInvalidation` على توزيعك المحدّد.
3. **أنشئ group** باسم `deployers` وأرفق policy بالـ group.
4. **أضف المستخدم `deploy-bot`** إلى تلك group.

الآن يستطيع روبوت النشر رفع الملفات وإبطال ذاكرات التخزين المؤقت — ولا شيء غير ذلك. فلا يمكنه قراءة جداول DynamoDB لديك. ولا إنشاء IAM users جدد. ولا تغيير إعدادات الفوترة. فالـ policy تقيّده بما يحتاجه بالضبط.

ولو استخدمت roles بدلًا من ذلك (وهو النهج الأحدث)، لأنشأت role بالـ policy نفسها وأعددت GitHub Actions ليتبنّى ذلك الدور باستخدام OpenID Connect. بلا حاجة إلى access keys طويلة الأجل.

## The IAM hierarchy, visualized (هرم IAM بصريًا)

```
AWS Account
├── IAM Users
│   ├── admin (member of Administrators)
│   └── deploy-bot (member of deployers)
├── IAM Groups
│   ├── Administrators
│   │   ├── Members: admin
│   │   └── Attached policies: AdministratorAccess
│   └── deployers
│       ├── Members: deploy-bot
│       └── Attached policies: DeployPolicy
├── IAM Roles
│   └── my-frontend-app-lambda-role
│       └── Attached policies: LambdaBasicExecution, S3ReadOnly
└── IAM Policies
    ├── AdministratorAccess (AWS managed)
    ├── AmazonS3ReadOnlyAccess (AWS managed)
    └── DeployPolicy (customer managed)
```

**AWS managed policies (السياسات المُدارة من AWS)** سياسات تصونها AWS لحالات استخدام شائعة. وأسماؤها مثل `AdministratorAccess` و`AmazonS3ReadOnlyAccess` و`AWSLambdaBasicExecutionRole`. وهي مريحة للبدء، لكنها غالبًا أوسع مما تريده في الإنتاج.

**customer managed policies (السياسات المُدارة من العميل)** سياسات تكتبها وتصونها بنفسك. وهي تتيح لك الدقة في تحديد الإجراءات والموارد التي يحتاجها مستخدم أو دور بالضبط.

> **تحذير**
>
> تجنّب استخدام AWS managed policy `AdministratorAccess` في أي شيء عدا admin user الخاص بك. فإرفاقها بـ Lambda role أو بروبوت CI/CD يعني أن أي خطأ برمجي أو اختراق يمنح المهاجم تحكّمًا كاملًا في حساب AWS لديك. ونغطّي هذا في [مبدأ الامتياز الأقل](https://stevekinney.com/courses/aws/principle-of-least-privilege).

## A quick analogy for frontend engineers (تشبيه سريع لمهندسي الواجهة الأمامية)

إن كنت قد عملت مع RBAC في تطبيق واجهة أمامية، فالربط مباشر:

| RBAC في الواجهة الأمامية | AWS IAM |
| --- | --- |
| حساب مستخدم | IAM user |
| دور (مسؤول، محرّر، مشاهد) | IAM group أو IAM role |
| صلاحية (can_edit_posts) | IAM policy statement |
| فحص وقت الطلب | تقييم IAM في كل استدعاء API |

الفرق الأساسي: في تطبيق واجهة أمامية، قد تسمح صلاحية سيئة الإعداد لشخص بتحرير تدوينة لا ينبغي له تحريرها. أما في AWS، فبإمكان صلاحية سيئة الإعداد أن تسمح لشخص بتشغيل موارد حوسبة مكلفة، أو تسريب بيانات من قاعدة بيانات، أو حذف نشرك بالكامل. نموذج التقييم نفسه — لكن نطاق الأثر مختلف. أمور سيئة جدًا.

والآن بعد أن صار لديك النموذج الذهني، لنكتب policy فعلية من الصفر في [كتابة أول سياسة IAM لك](https://stevekinney.com/courses/aws/writing-your-first-iam-policy).
