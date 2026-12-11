---
title: "Setting Up the AWS CLI (إعداد AWS CLI)"
lang: ar
source: "https://stevekinney.com/courses/aws/setting-up-the-aws-cli"
---

**AWS Management Console (وحدة تحكم إدارة AWS)** مناسبة للنقر والاستكشاف، لكنك لن تنشر واجهة أمامية بالنقر على الأزرار. إن **AWS CLI (واجهة سطر الأوامر)** هي طريقتك للتفاعل مع AWS من الطرفية—مزامنة الملفات إلى S3، وإنشاء عمليات إبطال في CloudFront، واستدعاء **Lambda functions (دوال Lambda)**، وكل شيء آخر ستفعله في هذه الدورة. وهي أيضًا ما سيستخدمه خط أنابيب CI/CD لديك في الخلفية.

إذا أردت النسخة المعتمدة من AWS لإعداد profile وملف credentials، فإن [دليل ملفات تهيئة AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-files.html) هو المرجع الرسمي.

إذا استخدمت أدوات مثل `vercel` أو `netlify` CLI، فإن AWS CLI تؤدي غرضًا مشابهًا. الفرق أنها تغطي كل خدمة في AWS، لذا فإن مساحة السطح أكبر بكثير. لن تحتاج إلى حفظها كلها—فقط أوامر الخدمات التي تستخدمها.

## Installing AWS CLI v2 (تثبيت واجهة سطر أوامر AWS الإصدار الثاني)

AWS CLI v2 هي النسخة الحالية. لا تثبّت v1—فهي مهجورة فعليًا وتفتقد ميزات ستحتاجها.

### macOS

أبسط طريق هو مثبّت `.pkg` الرسمي:

```bash
curl "https://awscli.amazonaws.com/AWSCLIV2.pkg" -o "AWSCLIV2.pkg"
sudo installer -pkg AWSCLIV2.pkg -target /
```

إذا كنت تفضّل Homebrew:

```bash
brew install awscli
```

### Linux

نزّل الملف، وفكّ ضغطه، وشغّل المثبّت:

```bash
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
unzip awscliv2.zip
sudo ./aws/install
```

لنُظم Linux المبنية على ARM (مثل نسخ Graviton):

```bash
curl "https://awscli.amazonaws.com/awscli-exe-linux-aarch64.zip" -o "awscliv2.zip"
unzip awscliv2.zip
sudo ./aws/install
```

### Verify the installation (التحقق من التثبيت)

```bash
aws --version
```

ينبغي أن ترى شيئًا مثل `aws-cli/2.x.x Python/3.x.x` يتبعه معلومات منصّتك. إذا ظهرت لك رسالة «لم يتم العثور على الأمر»، فالتثبيت لم يضف `aws` إلى PATH لديك—تحقّق من أن `/usr/local/bin` موجود في `$PATH`.

## Creating access keys (إنشاء مفاتيح الوصول)

> **توصية 2026**
>
> تستخدم الدورة مفاتيح وصول لمستخدم IAM لأنها أقصر طريق للحصول على CLI عاملة. في إعداد إنتاجي حقيقي، توصية 2026 هي تشغيل `aws configure sso` وتسجيل الدخول عبر **IAM Identity Center**، الذي يمنح CLI بيانات اعتماد قصيرة الأجل محدّدة النطاق بجلسة SSO. لا يلمس أي مفتاح وصول سري طويل الأجل قرصك أبدًا. كل أمر `aws` في هذه الدورة يعمل بالطريقة نفسها مع أي من مصدرَي بيانات الاعتماد—الفرق فقط في كيفية حصول CLI على رمزها. تعامل مع نهج مفتاح الوصول أدناه كتبسيط للدورة، وخطط للانتقال إلى SSO عندما تصبح مرتاحًا.

قبل أن تتمكّن من تهيئة CLI، تحتاج إلى **access keys (مفاتيح الوصول)** لـ **IAM user (مستخدم IAM)** الخاص بك. access keys زوج من **credentials (بيانات الاعتماد)**—**معرّف مفتاح الوصول (Access Key ID)** و**مفتاح الوصول السري (Secret Access Key)**—يتيحان لـ CLI المصادقة بصفتك مستخدم IAM.

1. سجّل الدخول إلى وحدة تحكم AWS بمستخدم `admin` الخاص بك (لا بـ root user—تذكّر أن root يبقى مقفلًا بعيدًا).
2. انتقل إلى **IAM** > **Users** > **admin**.
3. انقر على علامة التبويب **Security credentials**.
4. مرّر إلى **Access keys** وانقر على **Create access key**.
5. اختر **Command Line Interface (CLI)** كحالة الاستخدام.
6. أقرّ بالتوصية بشأن البدائل (تريد AWS أن تعرف أن بيانات الاعتماد قصيرة الأجل عبر IAM Identity Center أكثر أمانًا—صحيح، لكن access keys أبسط للتعلّم).
7. انقر على **Create access key**.

![علامة التبويب الخاصة ببيانات الاعتماد الأمنية لمستخدم IAM، مع إظهار قسم Access keys وزر Create access key.](/images/kinney/cfdebdf1b040e8d5.webp)

سترى **Access Key ID** و**Secret Access Key** الخاصين بك. هذه هي المرة الوحيدة التي يُعرض فيها المفتاح السري. انسخ القيمتين واحفظهما في password manager لديك.

> **تحذير**
>
> إذا فقدت secret access key، فلن تستطيع استعادته. سيكون عليك حذف زوج المفاتيح وإنشاء زوج جديد. تعامل مع credentials هذه مثل كلمات المرور—فهي تمنح مستوى الوصول نفسه الذي يمنحه تسجيل الدخول إلى وحدة التحكم بذلك المستخدم.

## Configuring the CLI (تهيئة CLI)

شغّل `aws configure` لإعداد **profile (ملف التعريف)** الافتراضي:

```bash
aws configure
```

يطلب أربع قيم:

```
AWS Access Key ID [None]: AKIAIOSFODNN7EXAMPLE
AWS Secret Access Key [None]: wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
Default region name [None]: us-east-1
Default output format [None]: json
```

أدخل **Access Key ID (معرّف مفتاح الوصول)**، وsecret access key، و`us-east-1` كـ **region (منطقة)**، و`json` كـ **output format (صيغة إخراج)**. تُكتب هذه القيم في ملفين داخل دليلك الرئيسي:

- `~/.aws/credentials`—يخزّن access keys لديك
- `~/.aws/config`—يخزّن تفضيلات region وoutput format

> **نصيحة**
>
> نستخدم `us-east-1` في كل هذه الدورة لأنها المنطقة التي يجب إنشاء شهادات CloudFront وLambda@Edge functions فيها. استخدام منطقة واحدة لكل شيء يُبقي الأمور بسيطة أثناء التعلّم.

بعد أن تضبط منطقة افتراضية باستخدام `aws configure`، تصبح خانة `--region` اختيارية: إذا تركتها، تستخدم CLI ما قمت بتهيئته. في بقية الدورة، سأظل أمرّر `--region us-east-1` صراحةً في كل أمر. إنها زائدة عن الحاجة عندما تكون منطقتك الافتراضية هي `us-east-1` بالفعل، لكنها تجعل الأمثلة قابلة للتكرار إذا غيّرت منطقتك الافتراضية يومًا ونسخت أمرًا إلى صدفة أخرى. إذا أردت إسقاط الخانة بعد أن تصبح مرتاحًا، فلا بأس—تذكّر فقط إلى أي منطقة يشير الافتراضي لديك.

## Named profiles (ملفات التعريف المسماة)

يعمل الـ profile الافتراضي جيدًا عندما يكون لديك حساب AWS واحد. لكن إذا كان لديك يومًا حساب شخصي وحساب عمل—أو بيئة تمهيدية وبيئة إنتاج—فستريد **named profiles (ملفات تعريف مسماة)**.

أنشئ named profile بإضافة `--profile` إلى أمر التهيئة:

```bash
aws configure --profile personal
```

هذا ينشئ مجموعة منفصلة من بيانات الاعتماد مخزّنة تحت اسم profile `personal`. لاستخدامه، أضف `--profile personal` إلى أي أمر CLI:

```bash
aws s3 ls \
  --profile personal \
  --region us-east-1
```

يبدو هيكل الملفات الكامن هكذا:

**`~/.aws/credentials`**

```ini
[default]
aws_access_key_id = AKIAIOSFODNN7EXAMPLE
aws_secret_access_key = wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY

[personal]
aws_access_key_id = AKIAI44QH8DHBEXAMPLE
aws_secret_access_key = je7MtGbClwBF/2Zp9Utk/h3yCo8nvbEXAMPLEKEY
```

**`~/.aws/config`**

```ini
[default]
region = us-east-1
output = json

[profile personal]
region = us-east-1
output = json
```

لاحظ عدم التماثل: في credentials file، رأس القسم هو `[personal]` فقط. في config file، هو `[profile personal]`. هذا التضارب مزعج، لكنه الطريقة التي صمّمتها AWS. (بصراحة، لا أعرف السبب. هذا يُربك الجميع مرة واحدة على الأقل.) profile `[default]` لا يستخدم بادئة `profile` في أي من الملفين.

يمكنك أيضًا ضبط **environment variable (متغيّر البيئة)** `AWS_PROFILE` لتجنّب كتابة `--profile` في كل أمر:

```bash
export AWS_PROFILE=personal
```

## Verifying your credentials (التحقق من بيانات الاعتماد)

أفضل طريقة للتأكد من أن CLI مهيّأة بشكل صحيح هي أمر `get-caller-identity`:

```bash
aws sts get-caller-identity \
  --region us-east-1 \
  --output json
```

هذا يعيد الهوية المرتبطة بـ credentials الخاصة بك:

```json
{
  "UserId": "AIDAIOSFODNN7EXAMPLE",
  "Account": "123456789012",
  "Arn": "arn:aws:iam::123456789012:user/admin"
}
```

إذا رأيت معرّف حسابك وARN الخاص بمستخدم `admin` لديك، فكل شيء يعمل. لا يتطلب هذا الأمر أي أذونات خاصة—فهو يعمل حتى لو لم يكن للمستخدم أي policies مرفقة. إنه مكافئ `whoami` في عالم AWS.

إذا ظهرت لك رسالة خطأ مثل `The security token included in the request is invalid`، فـ access keys لديك خاطئة. تحقّق مرة أخرى مما أدخلته، أو احذف زوج المفاتيح في وحدة التحكم وأنشئ زوجًا جديدًا.

> **نصيحة**
>
> شغّل `aws sts get-caller-identity` في أي وقت تكون فيه غير متأكد من credentials التي تستخدمها CLI. إنه مفيد بشكل خاص عندما يكون لديك عدة profiles وتريد التأكد من أنك لا تشغّل الأوامر عن غير قصد ضد حساب الإنتاج لديك.

## A quick test: list S3 buckets (سرد حاويات S3)

لنتأكد من أن CLI تستطيع فعلًا التحدث إلى خدمة. شغّل:

```bash
aws s3 ls \
  --region us-east-1
```

> **ملاحظة**
>
> أوامر `aws s3` عالية المستوى (`ls`، `sync`، `cp`، `rm`) هي أغلفة مريحة لا تنتج إخراج JSON — يتم تجاهل `--output json` بصمت مع هذه الأوامر. استخدم `--output json` مع أوامر `aws s3api` بدلًا من ذلك، فهي تُطابق S3 API مباشرة وتحترم علامة صيغة الإخراج.

إذا لم تكن قد أنشأت أي **buckets (حاويات)** بعد، فستحصل على استجابة فارغة. لا بأس—هذا يعني أن CLI صادقت بنجاح وأن S3 استجاب. أما إذا حصلت على خطأ في رفض الوصول، فقد تكون أذونات IAM user `admin` لديك غير مضبوطة بشكل صحيح—راجع إعداد المستخدم في [إنشاء حساب AWS وتأمينه](https://stevekinney.com/courses/aws/creating-and-securing-an-aws-account).

## Security hygiene for access keys (نظافة الأمان لمفاتيح الوصول)

بضعة قواعد للحفاظ على أمان credentials الخاصة بك:

- **لا ترفع access keys إلى نظام التحكم في الإصدارات أبدًا.** أضف `~/.aws/` إلى ملف `.gitignore` العام لديك. إذا انتهى مفتاح في مستودع GitHub عام، فستجده الروبوتات في غضون دقائق وتبدأ في إنشاء الموارد.
- **لا تضع access keys في environment variables داخل CI/CD إلا إذا كنت تستخدم secrets management.** لدى GitHub Actions أسرار مشفّرة. استخدمها.
- **دوّر المفاتيح دوريًا.** يمكن أن يكون لديك access keys نشطان لكل IAM user، ما يعني أنك تستطيع إنشاء مفتاح جديد، وتحديث إعدادك، والتحقق من أنه يعمل، ثم تعطيل المفتاح القديم دون أي توقف.
- **احذف access keys التي لا تستخدمها.** إذا أنشأت مفتاحًا للاختبار ولم تعد تحتاجه، فاحذفه. المفتاح غير المستخدم **attack surface (مساحة هجوم)** بلا فائدة.

> **تحذير**
>
> إذا شككت يومًا في أن مفتاحًا قد اختُرِق—سجّلته عن طريق الخطأ، أو ظهر في مخرجات بناء، أو أي شيء آخر—فعطّله فورًا في IAM console. لا تنتظر لإنشاء بديل أولًا. عطّل، ثم أنشئ مفتاحًا جديدًا. الدقائق مهمة.

أصبح لديك الآن تثبيت AWS CLI عامل ومتصل بـ IAM user الخاص بك. كل أمر CLI في بقية هذه الدورة يفترض هذا الإعداد. عندما ننشئ S3 buckets، أو نهيّئ CloudFront، أو ننشر دوال Lambda، سنستخدم credentials نفسها من الطرفية نفسها.
