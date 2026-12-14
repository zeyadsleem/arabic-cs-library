---
title: "Appendix II: Generated Syntax Tree Classes (الملحق الثاني)"
lang: ar
source: https://craftinginterpreters.com/
author: "Robert Nystrom"
license: "CC BY-NC-ND 4.0"
---

لمنفعة القارئ، هاهو الشيفرة التي يُنتجها [السكربت الصغير الذي بنيناه][generator]
لأتمتة توليد **syntax tree classes (أصناف شجرة التحليل)** الخاصّة بـ jlox.

[generator]: /book/crafting-interpreters/representing-code/index#metaprogramming-the-trees-البرمجة-البينية-للأشجار

## Expressions (التعبيرات)

التعبيرات هي أوّل عُقد شجرة التحليل التي نراها، وهي مُقدَّمة في "[تمثيل
الشيفرة](/book/crafting-interpreters/representing-code/index)". ويُعرّف **class (صنف)** `Expr` الرئيسي واجهة الـ **visitor interface (واجهة الزائر)** المستخدَمة للتوجيه نحو أنواع التعبيرات المحدّدة، ويحتوي الأصناف
الفرعية لتلك التعبيرات الأخرى كأصناف متداخلة.

^code expr

### Assign expression (تعبير الإسناد)

**assignment (إسناد)** المتغيّرات مُقدَّم في "[الجمل والحالة](/book/crafting-interpreters/statements-and-state/index#assignment-الإسناد)".

^code expr-assign

### Binary expression (تعبير ثنائي)

**binary operators (العوامل الثنائية)** مُقدَّمة في "[تمثيل
الشيفرة](/book/crafting-interpreters/representing-code/index)".

^code expr-binary

### Call expression (تعبير استدعاء)

**function call expressions (تعبيرات استدعاء الدوال)** مُقدَّمة في
"[الدوال](/book/crafting-interpreters/functions/index#function-calls-استدعاءات-الدوال)".

^code expr-call

### Get expression (تعبير الجلب)

**property access (الوصول إلى الخصائص)**، أو تعبيرات "get"، مُقدَّمة في
"[الأصناف](/book/crafting-interpreters/classes/index#properties-on-instances-الخصائص-على-النسخ)".

^code expr-get

### Grouping expression (تعبير تجميع)

**grouping (تجميع)** التعبيرات بالأقواس مُقدَّم في "[تمثيل
الشيفرة](/book/crafting-interpreters/representing-code/index)".

^code expr-grouping

### Literal expression (تعبير قيمة حرفية)

**literal value expressions (تعبيرات القيم الحرفية)** مُقدَّمة في "[تمثيل
الشيفرة](/book/crafting-interpreters/representing-code/index)".

^code expr-literal

### Logical expression (تعبير منطقي)

**logical operators (العوامل المنطقية)** `and` و`or` مُقدَّمة في "[التحكّم في
المسار](/book/crafting-interpreters/control-flow/index#logical-operators-المشغلات-المنطقية)".

^code expr-logical

### Set expression (تعبير الضبط)

**property assignment (إسناد الخصائص)**، أو تعبيرات "set"، مُقدَّمة في
"[الأصناف](/book/crafting-interpreters/classes/index#properties-on-instances-الخصائص-على-النسخ)".

^code expr-set

### Super expression (تعبير الاستدعاء الفائق)

تعبير `super` مُقدَّم في
"[الوراثة](/book/crafting-interpreters/inheritance/index#calling-superclass-methods-استدعاء-دوال-الصنف-الأب)".

^code expr-super

### This expression (تعبير this)

تعبير `this` مُقدَّم في "[الأصناف](/book/crafting-interpreters/classes/index#invalid-uses-of-this-الاستخدامات-غير-الصالحة-لـ-this)".

^code expr-this

### Unary expression (تعبير أحادي)

**unary operators (العوامل الأحادية)** مُقدَّمة في "[تمثيل الشيفرة](/book/crafting-interpreters/representing-code/index)".

^code expr-unary

### Variable expression (تعبير متغيّر)

**variable access expressions (تعبيرات الوصول إلى المتغيّرات)** مُقدَّمة في "[البيانات
والحالة](/book/crafting-interpreters/statements-and-state/index#variable-syntax-صياغة-المتغيرات)".

^code expr-variable

## Statements (الجمل)

تشكّل **statements (الجمل)** تسلسلاً ثانياً من عُقد شجرة التحليل مستقلاً عن
التعبيرات. وقد أضفنا أول عبارتين منها في "[البيانات
والحالة](/book/crafting-interpreters/statements-and-state/index)".

^code stmt

### Block statement (جملة الكتلة)

جملة الكتلة بأقواسها المعقوفة التي تُعرّف **scope (النطاق)** محلياً مُقدَّمة في
"[الجمل والحالة](/book/crafting-interpreters/statements-and-state/index#block-syntax-and-semantics-صياغة-الكتل-ودلالتها)".

^code stmt-block

### Class statement (جملة الصنف)

**class declarations (إعلانات الأصناف)** مُقدَّمة -- ومن المتوقّع تماماً -- في
"[الأصناف](/book/crafting-interpreters/classes/index#class-declarations-إعلانات-الأصناف)".

^code stmt-class

### Expression statement (جملة تعبيرية)

الجملة التعبيرية مُقدَّمة في "[البيانات
والحالة](/book/crafting-interpreters/statements-and-state/index#statements-الجمل)".

^code stmt-expression

### Function statement (جملة دالة)

**function declarations (إعلانات الدوال)** مُقدَّمة -- وقد خمّنت ذلك -- في
"[الدوال](/book/crafting-interpreters/functions/index#function-declarations-إعلانات-الدوال)".

^code stmt-function

### If statement (جملة `if`)

جملة `if` مُقدَّمة في "[التحكّم في
المسار](/book/crafting-interpreters/control-flow/index#conditional-execution-التنفيذ-الشرطي)".

^code stmt-if

### Print statement (جملة `print`)

جملة `print` مُقدَّمة في "[البيانات
والحالة](/book/crafting-interpreters/statements-and-state/index#statements-الجمل)".

^code stmt-print

### Return statement (جملة `return`)

تحتاج دالة كي تُرجع منها، لذا فإنّ جُمل `return` مُقدَّمة في
"[الدوال](/book/crafting-interpreters/functions/index#return-statements-جمل-الإرجاع)".

^code stmt-return

### Variable statement (جملة متغيّر)

إعلانات المتغيّرات مُقدَّمة في "[البيانات
والحالة](/book/crafting-interpreters/statements-and-state/index#variable-syntax-صياغة-المتغيرات)".

^code stmt-var

### While statement (جملة `while`)

جملة `while` مُقدَّمة في "[التحكّم في
المسار](/book/crafting-interpreters/control-flow/index#while-loops-حلقات-while)".

^code stmt-while
