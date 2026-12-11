---
title: "Bucket Policies and Public Access (سياسات الحاويات والوصول العام)"
lang: ar
source: "https://stevekinney.com/courses/aws/bucket-policies-and-public-access"
---

ملفاتك موجودة في bucket، لكن لا أحد يستطيع الوصول إليها. وهذا مقصود—فالوضع الافتراضي في S3 هو «ارفض كل شيء ما لم يُسمح به صراحة». ولتقديم موقع ثابت، عليك أن تخبر S3 بأن الجمهور مسموح له بقراءة ملفاتك. تفعل ذلك عبر **bucket policy (سياسة حاوية)**.

إن أردت نسخة AWS من الحواجز قريبة منك، فإن [دليل مستخدم Amazon S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html) و[توثيق حظر الوصول العام](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html) هما المرجعان الرسميان.

إذا كنت قد أكملت [كتابة أول سياسة IAM لك](https://stevekinney.com/courses/aws/writing-your-first-iam-policy) في قسم أساسيات IAM، فستبدو بنية bucket policy مألوفة لديك. فشكل JSON شبه مطابق. والفرق يكمن في مكان وجود السياسة ومن تنطبق عليه.

![مخطط يقارن بين سياسات IAM وسياسات الحاوية وS3 Block Public Access، ويوضح كيفية تقييم طلب قراءة عام.](/images/kinney/9001c5485feca325.svg)

## IAM policies vs. bucket policies (سياسات IAM مقابل سياسات الحاويات)

في قسم أساسيات IAM، أرفقت IAM policies بـ IAM users أو groups أو roles. تلك السياسات تسافر مع الهوية: «هذا المستخدم مسموح له بفعل هذه الأشياء». أما bucket policy فهي العكس—تُرفق بـ resource وتقول: «هؤلاء الأشخاص مسموح لهم بفعل أشياء بي».

كلتاهما مستندات JSON تحتوي على `Version` و`Statement` و`Effect` و`Action` و`Resource`. والفرق الجوهري هو حقل **Principal**:

- **IAM policies** لها principal ضمني—أيًّا كان من أُرفقت به السياسة.
- **bucket policies** لها حقل **Principal** صريح يحدد من تنطبق عليه السياسة. وللوصول العام، يكون الـ principal هو `"*"`، أي الجميع.

أفكر في الأمر هكذا: IAM policy هي **شارة** ترتديها، وbucket policy هي **لافتة على الباب**.

> **نصيحة**
>
> عندما تنطبق IAM policy وbucket policy على الطلب نفسه، تقيّمهما AWS معًا. وأي `Deny` صريح في أي منهما يفوز. وإذا لم يوجد `Deny` صريح، فإن `Allow` في أي منهما يمنح الوصول. يُسمى هذا **policy evaluation logic (منطق تقييم السياسات)**، وفهمه يوفر ساعات من تصحيح أخطاء «Access Denied».

## Disabling Block Public Access (تعطيل حظر الوصول العام)

قبل أن تتمكن من إرفاق bucket policy عامة، عليك تعطيل إعدادات **public access block (حظر الوصول العام)** التي تُمكّنها AWS افتراضيًا. في bucket جديدة، تُظهر تبويب **Permissions** الإعدادات الأربعة كلها مفعّلة.

علامة تبويب Permissions في حاوية S3 تعرض إعداد حظر الوصول العام موسومًا بـ On مع تفعيل القيود الأربعة كلها. وتحديدًا، عليك إيقاف `BlockPublicPolicy` (حتى تستطيع وضع policy عامة على bucket) و`RestrictPublicBuckets` (حتى تصبح السياسة العامة سارية فعلًا).

ومن أجل البساطة، ولأننا نستضيف موقعًا ثابتًا عامًا، سنعطّل إعدادات public access block الأربعة كلها:

```bash
aws s3api put-public-access-block \
  --bucket my-frontend-app-assets \
  --public-access-block-configuration \
    "BlockPublicAcls=false,IgnorePublicAcls=false,BlockPublicPolicy=false,RestrictPublicBuckets=false" \
  --region us-east-1
```

تحقق من التغيير:

```bash
aws s3api get-public-access-block \
  --bucket my-frontend-app-assets \
  --region us-east-1 \
  --output json
```

```json
{
  "PublicAccessBlockConfiguration": {
    "BlockPublicAcls": false,
    "IgnorePublicAcls": false,
    "BlockPublicPolicy": false,
    "RestrictPublicBuckets": false
  }
}
```

في console، يبدو تعطيل الإعدادات الأربعة في نموذج **Edit Block Public Access** هكذا—كل مربعات الاختيار فارغة.

![نموذج Edit Block Public Access في S3 مع إلغاء تحديد مربعات الاختيار الأربعة، جاهزًا للحفظ.](/images/kinney/395c2d1df85d2aab.webp)

بعد الحفظ، تؤكد علامة تبويب **Permissions** أن حظر الوصول العام أصبح الآن **Off** مع لافتة نجاح.

![علامة تبويب Permissions في حاوية S3 تعرض حظر الوصول العام موسومًا بـ Off مع لافتة نجاح تؤكد حفظ التغيير.](/images/kinney/3a0a4e4c6063ed2c.webp)

> **تحذير**
>
> تعطيل public access block مناسب لـ bucket تقدّم ملفات موقع ثابت عام. لكنه غير مناسب لـ buckets التي تحتوي بيانات مستخدمين أو سجلات أو نسخًا احتياطية أو أي شيء حساس. وفي قسم CloudFront، ستنتقل إلى نهج مختلف هو Origin Access Control، يحافظ على خصوصية bucket ويسمح لـ CloudFront وحدها بالقراءة منها.

> **Account-level Block Public Access (حظر الوصول العام على مستوى الحساب)**
>
> يوجد public access block على *مستويين*: bucket والحساب. فإذا كان حظر الوصول العام **على مستوى الحساب** مفعّلًا (وهو الافتراضي في الحسابات المنشأة في السنوات الأخيرة)، فإنه يتجاوز إعدادات مستوى bucket—سترفض bucket السياسة العامة بخطأ `AccessDenied` أو `InvalidBucketAclWithBlockPublicAccess` مهما ضبطت على bucket نفسه. تحقق من الإعدادات على مستوى الحساب عبر **S3 Console → Block Public Access settings for this account**، أو عبر `aws s3control get-public-access-block --account-id 123456789012`. عطّلها إن لم يكن التغيير على مستوى الحاوية ساريًا، أو—وهذا أفضل—تجاوز مسار الحاوية العامة في هذا الدرس بالكامل وانتقل مباشرة إلى CloudFront + OAC بعد أن تقرأ المفاهيم هنا.

## Writing a public read bucket policy (كتابة سياسة حاوية للقراءة العامة)

> **نصيحة**
>
> جميع سياسات الحاويات في هذا الدرس متاحة كملفات JSON مستقلة في [مستودع Scratch Lab](https://github.com/stevekinney/scratch-lab/tree/main/policies/bucket-policies).

الآن يمكنك إرفاق bucket policy. إليك policy كاملة تسمح لأي شخص بقراءة أي object في bucket:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::my-frontend-app-assets/*"
    }
  ]
}
```

لنفصّل هذا:

- **`Version`**: دائمًا `"2012-10-17"`—هذه نسخة لغة السياسة، لا تاريخًا تحدّثه.
- **`Sid`**: معرّف مقروء بشريًا لهذا statement. اختياري لكنه مفيد عند تصحيح الأخطاء.
- **`Effect`**: `"Allow"`—امنح الوصول بدلًا من منعه.
- **`Principal`**: `"*"`—الجميع، بما في ذلك المستخدمون غير الموثّقين. هذا ما يجعلها عامة.
- **`Action`**: `"s3:GetObject"`—السماح بقراءة objects فقط. لا سرد، ولا حذف، ولا رفع. قراءة فقط.
- **`Resource`**: `"arn:aws:s3:::my-frontend-app-assets/*"`—تنطبق على جميع objects داخل bucket. و`/*` حرجة: فبدونها تنطبق policy على bucket نفسه، لا على objects داخله.

> **تحذير**
>
> لاحظ أن `Resource` تنتهي بـ `/*`. فالـ ARN `arn:aws:s3:::my-frontend-app-assets` (بدون `/*`) يشير إلى bucket. والـ ARN `arn:aws:s3:::my-frontend-app-assets/*` يشير إلى objects داخل bucket. وaction `s3:GetObject` يعمل على objects، لذا تحتاج إلى `/*`. والخلط بينهما من أكثر أخطاء bucket policies شيوعًا.

## Applying the bucket policy (تطبيق سياسة الحاوية)

احفظ JSON الـ policy في ملف وطبّقها عبر CLI:

```bash
aws s3api put-bucket-policy \
  --bucket my-frontend-app-assets \
  --policy file://bucket-policy.json \
  --region us-east-1
```

في console، تحدث العملية نفسها عبر محرر **Bucket Policy** في علامة تبويب **Permissions**. وتلصق JSON مباشرة في المحرر.

![محرّر Bucket Policy في S3 يعرض سياسة JSON للقراءة العامة مع Principal مضبوطًا على * وAction مضبوطًا على s3:GetObject.](/images/kinney/8387ada94181a23f.webp)

محرر سياسة حاوية S3 يعرض سياسة JSON للقراءة العامة مع تعيين Principal إلى * وAction إلى s3:GetObject.

يمكنك التحقق من تطبيق policy:

```bash
aws s3api get-bucket-policy \
  --bucket my-frontend-app-assets \
  --region us-east-1 \
  --output json
```

تُغلّف الاستجابة policy في حقل `Policy` كسلسلة JSON. وليس هذا أجمل ناتج، لكنه يؤكد أن policy في مكانها.

![علامة تبويب Permissions في حاوية S3 تعرض سياسة الحاوية المطبقة التي تمنح وصول قراءة عامًا إلى جميع الكائنات.](/images/kinney/dcd34f9efa156ce1.webp)

## With the SDK (باستخدام SDK)

```typescript
import { S3Client, PutBucketPolicyCommand, GetBucketPolicyCommand } from '@aws-sdk/client-s3';

const s3 = new S3Client({ region: 'us-east-1' });

const policy = {
  Version: '2012-10-17',
  Statement: [
    {
      Sid: 'PublicReadGetObject',
      Effect: 'Allow',
      Principal: '*',
      Action: 's3:GetObject',
      Resource: 'arn:aws:s3:::my-frontend-app-assets/*',
    },
  ],
};

await s3.send(
  new PutBucketPolicyCommand({
    Bucket: 'my-frontend-app-assets',
    Policy: JSON.stringify(policy),
    // Policy is a _string_, not an object. JSON.stringify is required.
  }),
);

const current = await s3.send(new GetBucketPolicyCommand({ Bucket: 'my-frontend-app-assets' }));
console.log(JSON.parse(current.Policy!));
```

## What this policy does, and does not do (ما تفعله السياسة وما لا تفعله)

تمنح هذه policy إذنًا واحدًا محددًا: يمكن لأي شخص قراءة (تنزيل) objects من bucket. وهذا بالضبط ما تحتاجه لموقع ثابت—فالمتصفحات تحتاج إلى تنزيل HTML وCSS وJavaScript الخاصة بك.

إليك ما **لا** تسمح به هذه policy:

- **listing bucket contents (سرد محتويات الحاوية)** (`s3:ListBucket`). فلا يستطيع الزائر تصفح bucket ورؤية كل ملفاتك. عليه أن يعرف key الدقيق.
- **رفع الملفات** (`s3:PutObject`). فأنت وحدك (أو أي IAM user أو role لديه أذونات رفع) يمكنك إضافة ملفات إلى bucket.
- **حذف الملفات** (`s3:DeleteObject`). كما سبق—لا يحذف إلا users المصرّح لهم.
- **modifying the bucket policy (تعديل سياسة الحاوية)** (`s3:PutBucketPolicy`). فلا يغيّر policy نفسها إلا IAM user أو role الخاص بك.

هذا هو **least privilege (مبدأ أقل الامتيازات)** في التطبيق: امنح الحد الأدنى من الأذونات اللازمة للمهمة. فالجمهور يحتاج إلى قراءة ملفاتك، ولا يحتاج إلى فعل أي شيء آخر.

## Testing public access (اختبار الوصول العام)

بعد تطبيق policy، يمكنك اختبار إمكانية الوصول إلى objects علنًا باستخدام رابط مباشر. وصيغة URL لـ objects S3 هي:

```
https://my-frontend-app-assets.s3.us-east-1.amazonaws.com/index.html
```

جرّبها بـ `curl`:

```bash
curl -I https://my-frontend-app-assets.s3.us-east-1.amazonaws.com/index.html
```

ينبغي أن تحصل على استجابة `200 OK` مع ترويسات تُظهر content type والحجم. وإذا حصلت على `403 Forbidden`، فتحقق مرة أخرى من تعطيل public access block ومن تطبيق bucket policy بشكل صحيح.

## A more restrictive policy (سياسة أكثر تقييدًا)

الـ policy أعلاه هي الحد الأدنى لموقع ثابت عام. لكن قد ترغب في أن تكون أكثر تحديدًا. إليك policy تقصر القراءة العامة على أنواع ملفات معينة فقط:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadStaticAssets",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": [
        "arn:aws:s3:::my-frontend-app-assets/*.html",
        "arn:aws:s3:::my-frontend-app-assets/*.css",
        "arn:aws:s3:::my-frontend-app-assets/*.js",
        "arn:aws:s3:::my-frontend-app-assets/*.png",
        "arn:aws:s3:::my-frontend-app-assets/*.jpg",
        "arn:aws:s3:::my-frontend-app-assets/*.ico",
        "arn:aws:s3:::my-frontend-app-assets/*.woff2",
        "arn:aws:s3:::my-frontend-app-assets/*.webp",
        "arn:aws:s3:::my-frontend-app-assets/*.svg"
      ]
    }
  ]
}
```

هذا أكثر عملًا في الصيانة لكنه يحدّ من التعرض. وعمليًا، يُعدّ wildcard `/*` كافيًا لـ bucket موقع ثابت لا يحتوي إلا مخرجات البناء. وإذا بدأت تضع ملفات غير عامة في bucket نفسه (لا تفعل هذا)، تصبح policy التقييدية ضرورية.

## Combining IAM and bucket policies (الجمع بين سياسات IAM وسياسات الحاويات)

IAM user الخاص بك من قسم أساسيات IAM يستطيع بالفعل الوصول إلى هذه bucket عبر IAM policies. وbucket policy تضيف وصولًا عامًا فوق ذلك. والآليتان تعملان معًا:

- IAM user الخاص بك يمكنه الرفع والحذف والسرد (بموجب IAM policy المرفقة بـ user الخاص بك أو group الخاصة بك).
- والجمهور يمكنه قراءة objects (بموجب bucket policy).

إذا احتجت يومًا إلى تصحيح مشكلات الوصول، فتذكّر أن AWS تقيّم الـ policies معًا. وأي `Deny` صريح في أي منهما يتجاوز أي `Allow`. وأكثر خطأ شائع هو وجود bucket policy تسمح بالوصول مع نسيان تعطيل حظر الوصول العام—فإعدادات public access block تعمل كطبقة إنكار إضافية تتجاوز bucket policies.

لديك الآن ملفات في bucket وpolicy تسمح للجمهور بقراءتها. لكن الانتقال إلى رابط object S3 ليس مثل امتلاك موقع ويب. بعد ذلك، ستُفعّل **static website hosting (استضافة موقع S3 الثابت)**، التي تمنحك نقطة نهاية موقع فعلية تدعم index documents (بحيث يقدّم `https://your-url/` الملف `index.html`) وصفحات خطأ مخصصة.
