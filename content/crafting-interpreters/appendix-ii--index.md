---
title: "الملحق الثاني"
lang: ar
source: https://craftinginterpreters.com/
---

لمنفعة القارئ، هاهو الشيفرة التي يُنتجها [السكربت الصغير الذي بنيناه][generator]
لأتمتة توليد أصناف شجرة التحليل الخاصّة بـ jlox.

[generator]: /book/crafting-interpreters/representing-code/index#البرمجة-البينية-للأشجار

## Expressions (التعبيرات)

التعبيرات هي أوّل عُقد شجرة التحليل التي نراها، وهي مُقدَّمة في "[تمثيل
الشيفرة](/book/crafting-interpreters/representing-code/index)". ويُعرّف صنف `Expr` الرئيسي (class) واجهة الزائر
(visitor interface) المستخدَمة للتوجيه نحو أنواع التعبيرات المحدّدة، ويحتوي الأصناف
الفرعية لتلك التعبيرات الأخرى كأصناف متداخلة.

^code expr

### Assign expression (تعبير الإسناد)

إسناد (assignment) المتغيّرات مُقدَّم في "[الجمل والحالة](/book/crafting-interpreters/statements-and-state/index#الإسناد)".

^code expr-assign

### Binary expression (تعبير ثنائي)

المعاملات الثنائية مُقدَّمة في "[تمثيل
الشيفرة](/book/crafting-interpreters/representing-code/index)".

^code expr-binary

### Call expression (تعبير استدعاء)

تعبيرات استدعاء الدوال مُقدَّمة في
"[الدوال](/book/crafting-interpreters/functions/index#استدعاءات-الدوال)".

^code expr-call

### Get expression (تعبير الجلب (get))

الوصول إلى الخصائص، أو تعبيرات "get"، مُقدَّمة في
"[الأصناف](/book/crafting-interpreters/classes/index#الخصائص-على-النسخ)".

^code expr-get

### Grouping expression (تعبير تجميع)

استخدام الأقواس لتجميع التعبيرات مُقدَّم في "[تمثيل
الشيفرة](/book/crafting-interpreters/representing-code/index)".

^code expr-grouping

### Literal expression (تعبير قيمة حرفية)

تعبيرات القيم الحرفية مُقدَّمة في "[تمثيل
الشيفرة](/book/crafting-interpreters/representing-code/index)".

^code expr-literal

### Logical expression (تعبير منطقي)

معاملا `and` و`or` المنطقيان مُقدَّمان في "[التحكّم في
المسار](/book/crafting-interpreters/control-flow/index#المشغلات-المنطقية)".

^code expr-logical

### Set expression (تعبير الضبط (set))

إسناد الخصائص، أو تعبيرات "set"، مُقدَّمة في
"[الأصناف](/book/crafting-interpreters/classes/index#الخصائص-على-النسخ)".

^code expr-set

### Super expression (تعبير الاستدعاء الفائق (super))

تعبير `super` مُقدَّم في
"[الوراثة](/book/crafting-interpreters/inheritance/index#استدعاء-دوال-الصنف-الأب)".

^code expr-super

### This expression (تعبير this)

تعبير `this` مُقدَّم في "[الأصناف](/book/crafting-interpreters/classes/index#this)".

^code expr-this

### Unary expression (تعبير أحادي)

المعاملات الأحادية مُقدَّمة في "[تمثيل الشيفرة](/book/crafting-interpreters/representing-code/index)".

^code expr-unary

### Variable expression (تعبير متغيّر)

تعبيرات الوصول إلى المتغيّرات (variables) مُقدَّمة في "[البيانات
والحالة](/book/crafting-interpreters/statements-and-state/index#صياغة-المتغيرات)".

^code expr-variable

## Statements (الجمل)

تشكّل الجمل تسلسلاً ثانياً من عُقد شجرة التحليل مستقلاً عن
التعبيرات. وقد أضفنا أول عبارتين منها في "[البيانات
والحالة](/book/crafting-interpreters/statements-and-state/index)".

^code stmt

### Block statement (جملة الكتلة (block))

جملة الكتلة بأقواسها المعقوفة التي تُعرّف نطاقاً (scope) محلياً مُقدَّمة في
"[الجمل والحالة](/book/crafting-interpreters/statements-and-state/index#صياغة-الكتل-ودلالتها)".

^code stmt-block

### Class statement (جملة الصنف (class))

إعلانات الأصناف مُقدَّمة -- ومن المتوقّع تماماً -- في
"[الأصناف](/book/crafting-interpreters/classes/index#إعلانات-الأصناف)".

^code stmt-class

### Expression statement (جملة تعبير)

جملة التعبير مُقدَّمة في "[البيانات
والحالة](/book/crafting-interpreters/statements-and-state/index#الجمل)".

^code stmt-expression

### Function statement (جملة دالة)

إعلانات الدوال مُقدَّمة -- وقد خمّنت ذلك -- في
"[الدوال](/book/crafting-interpreters/functions/index#إعلانات-الدوال)".

^code stmt-function

### If statement (جملة `if`)

جملة `if` مُقدَّمة في "[التحكّم في
المسار](/book/crafting-interpreters/control-flow/index#التنفيذ-الشرطي)".

^code stmt-if

### Print statement (جملة `print`)

جملة `print` مُقدَّمة في "[البيانات
والحالة](/book/crafting-interpreters/statements-and-state/index#الجمل)".

^code stmt-print

### Return statement (جملة `return`)

تحتاج دالة كي تُرجع منها، لذا فإنّ جُمل `return` مُقدَّمة في
"[الدوال](/book/crafting-interpreters/functions/index#جمل-الإرجاع)".

^code stmt-return

### Variable statement (جملة متغيّر)

إعلانات المتغيّرات مُقدَّمة في "[البيانات
والحالة](/book/crafting-interpreters/statements-and-state/index#صياغة-المتغيرات)".

^code stmt-var

### While statement (جملة `while`)

جملة `while` مُقدَّمة في "[التحكّم في
المسار](/book/crafting-interpreters/control-flow/index#حلقات-while)".

^code stmt-while
