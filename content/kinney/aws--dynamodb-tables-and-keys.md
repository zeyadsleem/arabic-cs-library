---
title: "Tables, Partition Keys, and Sort Keys (الجداول ومفاتيح التقسيم ومفاتيح الفرز)"
lang: ar
source: "https://stevekinney.com/courses/aws/dynamodb-tables-and-keys"
---

يحتاج كل جدول DynamoDB إلى مفتاح أساسي، والمفتاح الذي تختاره يحدد كيفية وصولك إلى بياناتك طوال عمر ذلك الجدول. ولا يمكنك تغيير المفتاح الأساسي للجدول بعد إنشائه. هذا هو أهم قرار تتخذه عند تصميم جدول DynamoDB، ويستحق أن تصيبه من البداية.

إن أردت الاطلاع على نسخة AWS من قواعد شكل الجدول أثناء قراءتك، فإن [دليل المكوّنات الأساسية في DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html) هو المرجع الرسمي.

![مخطط يوضح العناصر مجمّعة حسب مفتاح التقسيم ومرتّبة بمفتاح الفرز داخل كل مجموعة، وكيف يستهدف الاستعلام قسمًا واحدًا.](/images/kinney/8ccb3cdfd8758f40.svg)

## Partition Keys and Sort Keys (مفاتيح التقسيم ومفاتيح الفرز)

يدعم DynamoDB نوعين من المفاتيح الأساسية:

**simple primary key (مفتاح أساسي بسيط)** — مفتاح التقسيم وحده. سمة واحدة تحدد كل عنصر بشكل فريد. ويستخدم DynamoDB قيمة مفتاح التقسيم لتحديد القسم الداخلي الذي يخزّن العنصر. وإذا كنت تبني جدولًا يُوصَل فيه إلى كل عنصر بمعرّف فريد—مثل جدول مستخدمين مفتاحه `userId`—فالمفتاح الأساسي البسيط كافٍ.

**composite primary key (مفتاح أساسي مركّب)** — مفتاح تقسيم مع مفتاح فرز. سمتان تحددان كل عنصر بشكل فريد معًا. وتُخزَّن العناصر ذات **مفتاح التقسيم** نفسه معًا وتُرتَّب بـ **مفتاح الفرز**. وهذا يمكّن استعلامات النطاق: «أعطني كل العناصر التي لها مفتاح التقسيم هذا حيث يقع مفتاح الفرز بين هاتين القيمتين».

المفتاح المركّب هو حيث يصبح DynamoDB مثيرًا للاهتمام في تطبيقات الواجهة الأمامية. تخيّل جدولًا يخزّن عناصر لمستخدمين مختلفين:

| `userId` (مفتاح التقسيم) | `itemId` (مفتاح الفرز) | `title` | `status` |
| --- | --- | --- | --- |
| `user-123` | `item-001` | النشر إلى S3 | done |
| `user-123` | `item-002` | تهيئة CloudFront | in-progress |
| `user-456` | `item-001` | كتابة معالج Lambda | done |
| `user-456` | `item-003` | إعداد API Gateway | pending |

مع هذا التصميم، يمكنك:

- الحصول على عنصر محدد: مفتاح التقسيم `user-123` + مفتاح الفرز `item-001`
- الحصول على كل عناصر مستخدم: الاستعلام بمفتاح التقسيم `user-123` (يعيد العنصرين، مرتّبين بـ `itemId`)
- الحصول على نطاق من العناصر: الاستعلام بمفتاح التقسيم `user-123` حيث يبدأ مفتاح الفرز بـ `item-00`

لا يمكنك الاستعلام بكفاءة عبر مفاتيح التقسيم—مثل «احصل على كل العناصر التي حالتها `done` لدى جميع المستخدمين». فهذا يتطلب **مسحًا (scan)** يقرأ كل عنصر في الجدول، أو فهرسًا ثانويًا. وهذه هي المقايضة التي تقبلها مع DynamoDB: أداء متوقع لأنماط وصولك الأساسية، على حساب المرونة في الاستعلامات التي لم تخطّط لها.

## Global Secondary Indexes (الفهارس الثانوية العامة)

الإصلاح القياسي لعبارة «أحتاج إلى الاستعلام بسمة ليست مفتاح التقسيم» هو **global secondary index (GSI، فهرس ثانوي عام)**. فـGSI هو عرض ثانٍ للجدول نفسه بمخطط مفاتيح مختلف. ويُبقي DynamoDB الـ GSI متزامنًا مع الجدول الأساسي تلقائيًا—فأنت لا تكتب إليه مباشرة؛ بل تنتشر الكتابات إلى الجدول الأساسي إليه.

لحالة «العثور على العناصر حسب الحالة عبر جميع المستخدمين»، أنشئ GSI مفتاحه `status`:

```bash
aws dynamodb update-table \
  --table-name my-frontend-app-data \
  --attribute-definitions \
    AttributeName=status,AttributeType=S \
    AttributeName=updatedAt,AttributeType=S \
  --global-secondary-index-updates '[
    {
      "Create": {
        "IndexName": "status-updatedAt-index",
        "KeySchema": [
          {"AttributeName": "status", "KeyType": "HASH"},
          {"AttributeName": "updatedAt", "KeyType": "RANGE"}
        ],
        "Projection": {"ProjectionType": "ALL"}
      }
    }
  ]' \
  --region us-east-1
```

ثم استعلم عنه بدلًا من الجدول الأساسي:

```typescript
await ddb.send(
  new QueryCommand({
    TableName: 'my-frontend-app-data',
    IndexName: 'status-updatedAt-index',
    KeyConditionExpression: '#s = :s',
    ExpressionAttributeNames: { '#s': 'status' },
    ExpressionAttributeValues: { ':s': 'done' },
  }),
);
```

ثمة أمور قليلة تستحق معرفتها قبل أن تلجأ إلى GSI:

- الفهارس الثانوية العامة **متسقة نهائيًا** مع الجدول الأساسي. فالكتابة تظهر في الـ GSI بعد بضعة أجزاء من الثانية، لا فورًا.
- الفهارس الثانوية العامة **تكلّف أكثر**—تخزينًا (فالسمات المسقطة تتكرر) وسعة كتابة (فكل كتابة في الجدول الأساسي تنتشر).
- يمكنك أن تملك حتى 20 فهرسًا ثانويًا عامًا لكل جدول، لكن إن احتجت أكثر من ثلاثة أو أربعة فأنت على الأرجح تصارع نموذج البيانات.
- لا يمكن *إضافة* الفهارس الثانوية العامة إلا إلى جدول موجود؛ ولا يمكنك تحويل GSI إلى مفتاح أساسي. فصمّم من أجلها مسبقًا.

القاعدة العامة: **صمّم الجدول الأساسي حول نمط وصولك الأساسي الواحد، وأضف GSI لكل نمط وصول إضافي لا تستطيع تجنبه**. ومحاضرة [تصميم DynamoDB بدءًا من أنماط الوصول](https://www.youtube.com/watch?v=HaEPXoXVf2k) من Rick Houlihan هي التعمّق المرجعي في الموضوع.

## Choosing Good Keys (اختيار مفاتيح جيدة)

القاعدة الذهبية لمفاتيح التقسيم: **high cardinality (تعدّدية عالية)** مع توزيع متساوٍ. فكل قيمة فريدة لمفتاح التقسيم تُقابل قسمًا ماديًا في DynamoDB. وإذا كانت كل بياناتك تشترك في مفتاح التقسيم نفسه، فإنها كلها تهبط على القسم نفسه، فتصطدم بحدود معدّل النقل.

مفاتيح تقسيم جيدة:

- `userId`—فريد لكل مستخدم، ويتوزع بالتساوي
- `orderId`—فريد لكل طلب، وبتعدّدية عالية
- معرّفات UUID—أقصى تعدّدية بحكم التعريف

مفاتيح تقسيم سيئة:

- `status`—قيم محتملة قليلة فقط (`active`، `inactive`)، ما ينشئ أقسامًا ساخنة
- `country`—تعدّدية منخفضة، ومن المرجّح أن يكون بلد واحد فيه عناصر أكثر بكثير من غيره
- `date`—كل الكتابات في اليوم نفسه تصطدم بالقسم نفسه

> **نصيحة**
>
> إذا كانت لديك خلفية في قواعد البيانات العلائقية، ففكّر في مفتاح التقسيم كالقيمة التي تصفّي بها عادةً في جملة `WHERE`. ومفتاح الفرز هو ما كنت ستستخدمه في `ORDER BY` داخل تلك المجموعة المصفّاة.

## Creating a Table with the CLI (إنشاء جدول باستخدام CLI)

أنشئ جدول `my-frontend-app-data` بمفتاح أساسي مركّب—`userId` مفتاحًا للتقسيم و`itemId` مفتاحًا للفرز:

```bash
aws dynamodb create-table \
  --table-name my-frontend-app-data \
  --attribute-definitions \
    AttributeName=userId,AttributeType=S \
    AttributeName=itemId,AttributeType=S \
  --key-schema \
    AttributeName=userId,KeyType=HASH \
    AttributeName=itemId,KeyType=RANGE \
  --billing-mode PAY_PER_REQUEST \
  --region us-east-1 \
  --output json
```

لنفصّل ما يفعله كل معامل:

- **`--table-name`**: اسم الجدول. وهكذا تشير إليه في شيفرة Lambda وسياسات IAM.
- **`--attribute-definitions`**: يعلن أنواع البيانات لسمات المفاتيح. و`S` تعني سلسلة نصية. ويدعم DynamoDB أيضًا `N` (رقم) و`B` (ثنائي)، لكن السلاسل النصية تغطي معظم حالات الواجهة الأمامية.
- **`--key-schema`**: يحدد السمات التي تشكّل المفتاح الأساسي. و`HASH` هو مفتاح التقسيم و`RANGE` هو مفتاح الفرز. (التسمية تأتي من آلية التجزئة الداخلية التي يستخدمها DynamoDB للتقسيم—وليست أكثر التسميات بداهة، أعلم.)
- **`--billing-mode PAY_PER_REQUEST`**: تسعير عند الطلب. تدفع مقابل كل قراءة وكتابة، دون تخطيط للسعة.

تتضمن الاستجابة وصف الجدول:

```json
{
  "TableDescription": {
    "TableName": "my-frontend-app-data",
    "TableStatus": "CREATING",
    "KeySchema": [
      {
        "AttributeName": "userId",
        "KeyType": "HASH"
      },
      {
        "AttributeName": "itemId",
        "KeyType": "RANGE"
      }
    ],
    "BillingModeSummary": {
      "BillingMode": "PAY_PER_REQUEST"
    },
    "TableArn": "arn:aws:dynamodb:us-east-1:123456789012:table/my-frontend-app-data"
  }
}
```

لاحظ أن `TableStatus` هي `CREATING`. تستغرق جداول DynamoDB بضع ثوانٍ لتصبح نشطة. يمكنك التحقق من الحالة:

في وحدة التحكم، يعرض نموذج **Create table** اسم الجدول، ومفتاح التقسيم، وحقول مفتاح الفرز في قسم **Table details**.

![نموذج إنشاء الجدول في DynamoDB يعرض اسم الجدول frontend-items، ومفتاح التقسيم userId من النوع String، ومفتاح الفرز itemId من النوع String.](/images/kinney/3ca88eca88ca1832.webp)

```bash
aws dynamodb describe-table \
  --table-name my-frontend-app-data \
  --region us-east-1 \
  --output json \
  --query "Table.TableStatus"
```

انتظر حتى تتغيّر الحالة من `CREATING` إلى `ACTIVE` قبل كتابة البيانات.

وبمجرد أن تصبح ACTIVE، تعرض علامة التبويب **Overview** للجدول في وحدة التحكم مخطط المفاتيح، ووضع السعة، وحالة الجدول.

![صفحة النظرة العامة لجدول DynamoDB تعرض جدول frontend-items مع مفتاح التقسيم userId، ومفتاح الفرز itemId، وحالة الجدول Active.](/images/kinney/9ade6688e335fc33.webp)

> **تحذير**
>
> المعامل `--attribute-definitions` يعرّف فقط السمات المستخدمة في مخطط المفاتيح (أو الفهارس الثانوية). أنت لا تعلن سمات غير مفتاحية هنا. فـDynamoDB بلا مخطط للسمات غير المفتاحية—يمكنك إضافة أي سمات تريدها عند كتابة العناصر. وهذا يربك القادمين من قواعد بيانات SQL الذين يتوقعون تعريف كل الأعمدة مسبقًا.

## With the SDK (باستخدام SDK)

```typescript
import { DynamoDBClient, CreateTableCommand, waitUntilTableExists } from '@aws-sdk/client-dynamodb';

const ddb = new DynamoDBClient({ region: 'us-east-1' });

await ddb.send(
  new CreateTableCommand({
    TableName: 'my-frontend-app-data',
    AttributeDefinitions: [
      { AttributeName: 'userId', AttributeType: 'S' },
      { AttributeName: 'itemId', AttributeType: 'S' },
    ],
    KeySchema: [
      { AttributeName: 'userId', KeyType: 'HASH' },
      { AttributeName: 'itemId', KeyType: 'RANGE' },
    ],
    BillingMode: 'PAY_PER_REQUEST',
  }),
);

await waitUntilTableExists({ client: ddb, maxWaitTime: 60 }, { TableName: 'my-frontend-app-data' });
```

العمليات على مستوى العنصر (`PutItem`، و`GetItem`، و`UpdateItem`، و`DeleteItem`، و`Query`، و`Scan`) هي التي تلجأ إليها فعليًا من شيفرة التطبيق—وتلك الدروس ([قراءة البيانات وكتابتها](https://stevekinney.com/courses/aws/dynamodb-reading-and-writing-data) و[الاستعلام والمسح](https://stevekinney.com/courses/aws/dynamodb-querying-and-scanning)) تبدأ بـ SDK لأن هذه هي طريقة استخدامها في Lambda.

## A Note on Attribute Definitions (ملاحظة حول تعريفات السمات)

من المُغري أن تسرد كل سمة ستكون في عناصرك في `--attribute-definitions`. لا تفعل ذلك. فـDynamoDB سيرفض طلبك إذا عرّفت سمات ليست جزءًا من أي مخطط مفاتيح أو فهرس. عرّف فقط السمات التي تشكّل مفاتيحك.

يمكن أن تحتوي عناصرك على أي عدد تريده من السمات الإضافية—`title`، و`status`، و`createdAt`، و`priority`—ولن تعلنها أبدًا في تعريف الجدول. بل تضمّنها فقط عند كتابة عنصر.

## Key Design Patterns for Frontend Applications (أنماط تصميم المفاتيح لتطبيقات الواجهة الأمامية)

إليك أنماطًا شائعة تعمل جيدًا مع خلفيات واجهات API الأمامية:

### User-scoped data (بيانات مقيّدة بالمستخدم)

مفتاح التقسيم: `userId`، مفتاح الفرز: `itemId`

هذا هو النمط الذي تستخدمه لـ `my-frontend-app-data`. فعناصر كل مستخدم تُخزَّن معًا، ويمكنك الاستعلام بكفاءة عن كل عناصر مستخدم معيّن. وهذا يغطي نمط الوصول الأمامي الأكثر شيوعًا: «أرني أشيائي».

### Timestamp-sorted data (بيانات مرتّبة حسب الطابع الزمني)

مفتاح التقسيم: `userId`، مفتاح الفرز: `createdAt` (سلسلة ISO 8601)

تُرتَّب العناصر تلقائيًا حسب وقت الإنشاء. ويمكنك الاستعلام عن العناصر الحديثة لمستخدم بإضافة شرط على مفتاح الفرز: «أعطني عناصر `user-123` حيث `createdAt` أكبر من `2026-03-01`».

### Entity-type mixing (single-table design) (خلط أنواع الكيانات وتصميم الجدول الواحد)

مفتاح التقسيم: `pk`، مفتاح الفرز: `sk`

يخزّن مستخدمو DynamoDB المتقدمون أحيانًا أنواع كيانات متعددة في جدول واحد باستخدام أسماء مفاتيح عامة. فأسماء المفاتيح العامة (`pk`، `sk`) تتيح لجدول واحد أن يحمل أنواع كيانات كثيرة في آن واحد: فسجل المستخدم يستخدم `pk = USER#user-123` و`sk = PROFILE`، بينما عناصر المستخدم نفسه تستخدم `pk = USER#user-123` و`sk = ITEM#item-456`. واستعلام `Query` واحد على `pk = USER#user-123` يجلب سجل المستخدم *و*كل عناصره في رحلة واحدة.

> **نصيحة**
>
> لا تحتاج إلى تصميم الجدول الواحد في هذه الدورة—فالمفتاح المركّب `userId`/`itemId` هو كل ما تحتاجه. لكنك سترى نمط `pk`/`sk` باستمرار في شيفرة DynamoDB الإنتاجية، والآن تعرف لماذا سُمّيت المفاتيح بهذا القدر من التجريد: فهي عامة عن قصد حتى يستطيع جدول واحد أن يعني أشياء مختلفة لعناصر مختلفة.

أصبح لديك جدول بمفتاح أساسي مركّب. في الخطوة التالية، ستكتب بيانات إليه وتقرأها مرة أخرى باستخدام AWS SDK v3 من TypeScript—اللغة نفسها التي كُتبت بها معالجات Lambda لديك.
