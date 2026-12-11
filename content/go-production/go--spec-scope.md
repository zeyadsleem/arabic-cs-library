---
title: "Scope, identifiers and declarations (النطاق والمعرّفات والتصريحات)"
lang: ar
source: "https://www.youtube.com/watch?v=DlRXQNOK4m8&t=2606s"
---

## Blocks (الكتل)

كل ما بين قوسين معقوفين كتلة صريحة: جسم دالة، جسم `if`، جسم `for`. وإلى جانبها كتل ضمنية لا أقواس لها: كتلة الكون (كل شيفرة Go)، وكتلة الحزمة (كل ملفات الحزمة)، وكتلة الملف، وكتلة كل `if` أو `for` أو `switch` أو `select`. النطاق (scope) يُبنى على هذه الكتل: اسم معرَّف في كتلة يُرى داخلها وحدها.

ولهذا كان `i` في `for i := 0; ...` غير موجود بعد الحلقة، و`v` في `if v := f(); v > 0` غير موجود في `else` الخارجي. النطاق ليس تفصيلًا نحويًا؛ هو ما يمنع تسرّب الأسماء ويجعل الشيفرة الطويلة قابلة للقراءة.

## Declarations (التصريح)

التصريح يربط اسمًا بقيمة أو نوع أو دالة. وثلاث قواعد: كل معرّف يُصرَّح قبل استخدامه، ولا يُصرَّح اسم مرتين في الكتلة نفسها، ولا يُصرَّح اسم في كتلة الملف وكتلة الحزمة معًا.

و`_` (المعرّف الفارغ) يُستخدم في التصريح ولا يربط شيئًا، فتُهمَل القيمة ولا تُخزَّن. ولهذا يظهر في `for _, v := range`، وفي `v, _ := f()`.

و`init` محجوز: لا يصلح اسمًا لمتغيّر، ويُستخدم فقط لدالة `init()` تُنفَّذ تلقائيًا عند تهيئة الحزمة. في [Fider](https://github.com/getfider/fider) مثلًا تفتح دالة `init` في حزمة `dbx` اتصال Postgres وتضبط إعداداته، لأنها تعمل قبل أي دالة أخرى في الحزمة.

## Predeclared identifiers (المعرّفات المعرَّفة مسبقًا)

هذه أسماء موجودة في كتلة الكون قبل أن تكتب سطرًا: الأنواع (`int`, `string`, `error`, `any`, `comparable`...)، والثوابت (`true`, `false`, `iota`)، و`nil`، والدوال المدمجة (`append`, `cap`, `clear`, `close`, `delete`, `len`, `make`, `new`, `panic`, `recover`, `print`). وهي ليست كلمات محجوزة: يمكنك تسمية متغيّر `len`، لكنك عندها تُخفي الدالة المدمجة في نطاقك، وهذا مصدر أخطاء غامضة.

## Export (التصدير)

المعرّف يُصدَّر إلى الحزم الأخرى بشرطين: أن يبدأ حرفه الأول بحرف كبير، وأن يُصرَّح في كتلة الحزمة. الحقل أو الطريقة يُصدَّران بالحرف الكبير أيضًا. وما كان داخل دالة لا يُصدَّر أبدًا. وهذه هي القاعدة نفسها التي رأيناها في درس الحزم، وها هي في المواصفة صريحة.

## Constants and iota (الثوابت وiota)

```go
const (
	A = iota // 0
	B        // 1
	C        // 2
)
```

`iota` مولّد تسلسل: قيمته رقم السطر داخل كتلة الثوابت، يبدأ من صفر ويزيد واحدًا. وكتابة `iota` في السطر الأول تكفي، والأسطر التالية تكرّر التعبير نفسه ضمنًا. وبهذه الطريقة تُبنى التعدادات في Go، وهي الطريقة الاصطلاحية لها.

## Type definition and alias (تعريف النوع والاسم المستعار)

```go
type EmailVerificationKind int   // نوع جديد
type MyInt = int                 // اسم مستعار
```

الفرق جوهري: النوع الجديد (`type X int`) نوع مستقل، لا يساوي `int`، ولا يرث طرائقها، ويمكن أن تُضاف إليه طرائق. والاسم المستعار (`type X = int`) ليس نوعًا جديدًا، بل اسم آخر للنوع نفسه، ويُستخدم للتوافق أو للقراءة. ومن لا يفرّق بينهما يقع في أخطاء إسناد لا يفهم سببها.

![لقطة من الفيديو: النطاق والمعرّفات والتصريحات](/images/go-production/spec-scope.webp)

## References (المراجع)

- الفيديو: [The GO programming language specification](https://www.youtube.com/watch?v=DlRXQNOK4m8&t=2606s) — أقسام «Declarations and scope» و«Identifiers and constants» و«Type declarations»
- [المواصفة: Declarations and scope](https://go.dev/ref/spec#Declarations_and_scope) و[Blocks](https://go.dev/ref/spec#Blocks)
- [المواصفة: Constant declarations](https://go.dev/ref/spec#Constant_declarations) و[Iota](https://go.dev/ref/spec#Iota)
- [المواصفة: Type definitions](https://go.dev/ref/spec#Type_definitions) و[Alias declarations](https://go.dev/ref/spec#Alias_declarations)
