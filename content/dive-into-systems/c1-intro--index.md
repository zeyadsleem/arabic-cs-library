---
title: "1. By the C, the Beautiful C (بلغة C، بلغة C، بلغة C الجميلة)"
lang: ar
source: https://diveintosystems.org/book/C1-C_intro/index.html
---

«By the Beautiful Sea»، كارول وأتريدج، 1914

يقدّم هذا الفصل نظرة عامة على البرمجة بلغة C، وهو مكتوب للطلاب الذين لديهم بعض الخبرة في البرمجة بلغة أخرى. وقد كُتب تحديداً لمبرمجي Python ويستخدم بعض أمثلة Python لأغراض المقارنة ([الملحق 1](https://diveintosystems.org/book/Appendix1/index.html#_appendix_1_chapter_1_for_java_programmers) نسخة من الفصل 1 لمبرمجي Java). ومع ذلك، ينبغي أن يكون مفيداً كمقدمة للبرمجة بلغة C لأي شخص لديه خبرة برمجية أساسية بأي لغة.

C لغة برمجة عالية المستوى مثل اللغات الأخرى التي قد تعرفها، كـ Python وJava وRuby وC++. وهي لغة برمجة أمرية (imperative) وإجرائية (procedural)، أي أن program C يُعبَّر عنه بسلسلة من العبارات (الخطوات) التي ينفّذها الحاسوب، وأن programs C تُبنى كمجموعة من الـ functions (الإجراءات). ويجب أن يحتوي كل program C على function واحدة على الأقل، هي function `main`، وهي التي تضم مجموعة العبارات التي تُنفَّذ عند بدء **program (البرنامج)**.

لغة البرمجة C أقل تجريداً من لغة الآلة الخاصة بالحاسوب مقارنةً ببعض اللغات الأخرى التي قد تكون على دراية بها. وهذا يعني أن C لا تدعم البرمجة كائنية التوجه (مثل Python وJava وC++) ولا تمتلك مجموعة غنية من التجريدات البرمجية عالية المستوى (مثل السلاسل النصية والقوائم والقواميس في Python). ونتيجةً لذلك، إذا أردت استخدام بنية data قاموس (dictionary) في برنامجك بلغة C، فعليك تنفيذها بنفسك، بدلاً من مجرد استيراد القاموس الذي هو جزء من اللغة (كما في Python).

قد يجعل افتقار C إلى التجريدات عالية المستوى تبدو لغة أقل جاذبية للاستخدام. غير أن كونها أقل تجريداً من الآلة الأساسية يجعل من الأسهل على المبرمج رؤية وفهم العلاقة بين code الـ program وتنفيذ الحاسوب لها. ويحتفظ مبرمجو C بقدر أكبر من التحكم في كيفية تنفيذ برامجهم على العتاد، ويمكنهم كتابة code تعمل بكفاءة أعلى من **code (الشيفرة)** المكافئة المكتوبة بالتجريدات عالية المستوى التي توفّرها لغات أخرى. وبشكل خاص، لديهم تحكم أكبر في كيفية إدارة برامجهم للـ memory (memory)، وهو ما قد يكون له أثر كبير على الأداء. وهكذا تبقى C اللغة *الفعليّة* (de facto) لبرمجة الأنظمة (systems programming) حيث يكون التحكم منخفض المستوى والكفاءة أمرين حاسمين.

نستخدم C في هذا الكتاب لما تتيحه من تعبير واضح عن التحكم في الـ program، ولترجمتها المباشرة نسبياً إلى لغة التجميع (assembly) و code الآلة التي ينفّذها الحاسوب. يقدّم هذا الفصل البرمجة بلغة C، بدءاً بنظرة عامة على خصائصها. ثم يصف [الفصل 2](https://diveintosystems.org/book/C2-C_depth/index.html#_a_deeper_dive_into_c_programming) خصائص C بمزيد من التفصيل.

لنبدأ بالنظر إلى program «hello world» يتضمن مثالاً على استدعاء function من مكتبة الرياضيات. وفي [الجدول 1](#TabPythonC) نقارن نسخة C من هذا الـ program بنسخته بلغة Python. وقد تُوضع نسخة C في ملف باسم `hello.c` (حيث `.c` هي اللاحقة الاصطلاحية لملفات شيفرة C المصدرية)، بينما قد تكون نسخة Python في ملف باسم `hello.py`.

**الجدول 1. مقارنة صياغة program صغير بلغتي Python وC. تتوفر كلٌّ من [نسخة C](https://diveintosystems.org/book/C1-C_intro/_attachments/hello.c) و[نسخة Python](https://diveintosystems.org/book/C1-C_intro/_attachments/hello.py) للتنزيل.**

{#TabPythonC}

**نسخة Python ([hello.py](https://diveintosystems.org/book/C1-C_intro/_attachments/hello.py))**

```python
'''
    The Hello World Program in Python
'''

# Python math library
from math import *

# main function definition:
def main():
    # statements on their own line
    print("Hello World")
    print("sqrt(4) is %f" % (sqrt(4)))

# call the main function:
main()
```

**نسخة C ([hello.c](https://diveintosystems.org/book/C1-C_intro/_attachments/hello.c))**

```c
/*
    The Hello World Program in C
 */

/* C math and I/O libraries */
#include <math.h>
#include <stdio.h>

/* main function definition: */
int main(void) {
    // statements end in a semicolon (;)
    printf("Hello World\n");
    printf("sqrt(4) is %f\n", sqrt(4));

    return 0;  // main returns value 0
}
```

لاحظ أن نسختي الـ program لهما بنية وتراكيب لغوية متشابهة، وإن اختلفت صياغة اللغة. وبشكل خاص:

**التعليقات:**

- في Python، تبدأ التعليقات متعددة الأسطر وتنتهي بـ `'''`، وتبدأ التعليقات أحادية السطر بـ `#`.
- في C، تبدأ التعليقات متعددة الأسطر بـ `/*` وتنتهي بـ `*/`، وتبدأ التعليقات أحادية السطر بـ `//`.

**استيراد شيفرة المكتبات:**

- في Python، تُضمَّن المكتبات (تُستورد) باستخدام `import`.
- في C، تُضمَّن المكتبات (تُستورد) باستخدام `#include`. وتظهر جميع عبارات `#include` في أعلى الـ program، خارج أجسام الـ functions.

**الكتل:**

- في Python، تشير المسافات البادئة (indentation) إلى كتلة.
- في C، تبدأ الكتل (مثل أجسام الدوال والحلقات والشروط) بـ `{` وتنتهي بـ `}`.

****function (الدالة)** الرئيسية:**

- في Python، تعرّف `def main():` الـ function الرئيسية.
- في C، تعرّف `int main(void){ }` الـ function الرئيسية. وتُرجع function `main` value من النوع `int` وهو اسم C لتحديد type العدد الصحيح المؤشّر (والأعداد الصحيحة المؤشّرة قيم مثل ‎-3 و0 و1234). وتُرجع function `main` **value (القيمة)** `int` للدلالة على اكتمال التشغيل دون خطأ. وتعني `void` أنها لا تتوقع استقبال وسيط (parameter). وستوضح أقسام لاحقة كيف يمكن لـ function `main` أن تستقبل وسائط لتلقي وسائط سطر الأوامر.

**العبارات:**

- في Python، تقع كل عبارة في سطر منفصل.
- في C، تنتهي كل عبارة بفاصلة منقوطة `;`. وفي C، يجب أن تقع العبارات داخل جسم function ما (في `main` في هذا المثال).

**الإخراج:**

- في Python، تطبع الـ function `print` سلسلة منسّقة (formatted string). وتأتي values العناصر النائبة في سلسلة التنسيق بعد رمز `%` في قائمة values مفصولة بفواصل (مثلاً، ستُطبع قيمة `sqrt(4)` بدلاً من العنصر النائب `%f` في سلسلة التنسيق).
- في C، تطبع الـ function `printf` سلسلة منسّقة. وتكون values العناصر النائبة في سلسلة التنسيق وسائط إضافية مفصولة بفواصل (مثلاً، ستُطبع قيمة `sqrt(4)` بدلاً من العنصر النائب `%f` في سلسلة التنسيق).

هناك بعض الفروق المهمة التي يجب ملاحظتها في نسختي C وPython من هذا الـ program:

**المسافات البادئة:** في C، لا معنى للمسافات البادئة، لكن من حسن أسلوب البرمجة إزاحة العبارات بحسب مستوى تداخلها داخل الكتلة الحاوية.

**الإخراج:** لا تطبع function `printf` في C تلقائياً محرف سطر جديد في النهاية كما تفعل function `print` في Python. ونتيجةً لذلك، يحتاج مبرمجو C إلى تحديد محرف سطر جديد صراحةً (`\n`) في سلسلة التنسيق عند الرغبة في سطر جديد في الإخراج.

**function `main`:**

- يجب أن يحتوي program C على function باسم `main`، ويجب أن يكون type إرجاعها `int`. وهذا يعني أن function `main` ترجع value من type عدد صحيح مؤشّر. ولا تحتاج programs Python إلى تسمية دالتها الرئيسية `main`، لكنها غالباً ما تفعل ذلك بالاصطلاح.
- تحتوي function `main` في C على عبارة `return` صريحة لإرجاع value `int` (وبالاصطلاح، ينبغي أن ترجع `main` القيمة `0` إذا نُفِّذت الدالة الرئيسية بنجاح دون أخطاء).
- يحتاج program Python إلى تضمين استدعاء صريح لدالته `main` لتشغيلها عند تنفيذ الـ program. أما في C، فتُستدعى دالتها `main` تلقائياً عند تنفيذ program C.

### 1.1.1. Compiling and Running C Programs (1.1.1. تصريف برامج C وتشغيلها) {#_compiling_and_running_c_programs}

Python لغة برمجة مُفسَّرة (interpreted)، أي أن برنامجاً آخر هو مفسّر Python يشغّل programs Python: يعمل مفسّر Python كآلة افتراضية تُشغَّل عليها programs Python. ولتشغيل program Python، تُعطى code الـ program المصدرية (`hello.py`) كمدخل إلى program مفسّر Python الذي يشغّله. وعلى سبيل المثال (حيث `$` هو موجّه صدفة Linux):

```bash
$ python hello.py
```

مفسّر Python program في صورة قابلة للتشغيل مباشرةً على النظام الأساسي (وتسمى هذه الصورة **الملف التنفيذي الثنائي** binary executable) ويأخذ كمدخل program Python الذي يشغّله ([الشكل 1](#FigPythonExecution)).

![تنفيذ مفسَّر لـ program Python.](https://diveintosystems.org/images/dive-into-systems/c1-intro-0-interpreted.webp){#FigPythonExecution} الشكل 1. يُنفَّذ program Python مباشرةً بواسطة مفسّر Python، وهو program تنفيذي ثنائي يعمل على النظام الأساسي (نظام التشغيل والعتاد)

لتشغيل program C، يجب أولاً ترجمته إلى صورة يستطيع نظام الحاسوب تنفيذها مباشرةً. و**compiler (المصرّف)** program يترجم code C المصدرية إلى صورة **ملف تنفيذي ثنائي** يستطيع عتاد الحاسوب تنفيذها مباشرةً. ويتألف الملف التنفيذي الثنائي من سلسلة من الأصفار والآحاد بتنسيق محدد جيداً يستطيع الحاسوب تشغيله.

فمثلاً، لتشغيل program C هو `hello.c` على نظام Unix، يجب أولاً تصريف code C بواسطة مصرّف C (مثل [مصرّف GNU للغة C](https://gcc.gnu.org)، GCC) ينتج ملفاً تنفيذياً ثنائياً (يُسمى افتراضياً `a.out`). ويمكن بعد ذلك تشغيل النسخة التنفيذية الثنائية من الـ program مباشرةً على النظام ([الشكل 2](#FigCCompilation)):

```bash
$ gcc hello.c
$ ./a.out
```

(لاحظ أن بعض مصرّفات C قد تحتاج إلى إخبارها صراحةً بربط مكتبة الرياضيات: `-lm`):

```bash
$ gcc hello.c -lm
```

![يُرسَل نص program C إلى مصرّف C الذي يحوّله إلى تسلسل تنفيذي من الأصفار والواحدات. ويمكن للنظام الأساسي تشغيل ذلك التسلسل.](https://diveintosystems.org/images/dive-into-systems/c1-intro-1-compile.webp){#FigCCompilation} الشكل 2. يبني مصرّف C (gcc) code C المصدرية إلى ملف تنفيذي ثنائي (a.out). وينفّذ النظام الأساسي (نظام التشغيل والعتاد) ملف a.out مباشرةً لتشغيل الـ program.

#### Detailed Steps (الخطوات التفصيلية) {#_detailed_steps}

بشكل عام، تصف السلسلة التالية الخطوات اللازمة لتحرير program C وتصريفه وتشغيله على نظام Unix:

باستخدام [محرّر نصوص](https://www.cs.swarthmore.edu/help/editors.html) (مثلاً `vim`)، اكتب برنامجك المصدر بلغة C واحفظه في ملف (مثل `hello.c`):

```bash
$ vim hello.c
```

صرّف المصدر إلى صورة تنفيذية، ثم شغّله. وأبسط صياغة للتصريف باستخدام `gcc` هي:

```bash
$ gcc <input_source_file>
```

إذا لم يُنتج التصريف أخطاء، ينشئ المصرّف ملفاً تنفيذياً ثنائياً باسم `a.out`. ويتيح لك المصرّف أيضاً تحديد اسم الملف التنفيذي الثنائي المطلوب إنشاؤه باستخدام العلامة `-o`:

```bash
$ gcc -o <output_executable_file> <input_source_file>
```

فمثلاً، يأمر هذا الأمر `gcc` بتصريف `hello.c` إلى ملف تنفيذي باسم `hello`:

```bash
$ gcc -o hello hello.c
```

يمكننا استدعاء الـ program التنفيذي باستخدام `./hello`:

```bash
$ ./hello
```

يجب إعادة تصريف أي تغييرات تُجرى على code C المصدرية (ملف `hello.c`) باستخدام `gcc` لإنتاج نسخة جديدة من `hello`. وإذا اكتشف المصرّف أخطاء أثناء التصريف، فلن يُنشأ ملف `./hello` أو يُعاد إنشاؤه (لكن انتبه، فقد تظل نسخة أقدم من الملف ناتجة عن تصريف ناجح سابق موجودة).

غالباً ما تريد، عند التصريف باستخدام `gcc`، تضمين عدة خيارات لسطر الأوامر. فمثلاً، تمكّن هذه الخيارات من مزيد من تحذيرات المصرّف وتبني ملفاً تنفيذياً ثنائياً بمعلومات تصحيح إضافية:

```bash
$ gcc -Wall -g -o hello hello.c
```

ولأن سطر أوامر `gcc` قد يكون طويلاً، كثيراً ما تُستخدم أداة `make` لتبسيط تصريف programs C ولتنظيف الملفات التي ينشئها `gcc`. ويُعدّ [استخدام make وكتابة ملفات Makefile](https://www.cs.swarthmore.edu/~newhall/unixhelp/howto_makefiles.html) من المهارات المهمة التي ستطوّرها مع تراكم خبرتك في البرمجة بلغة C.

نغطي التصريف والربط مع code مكتبة C بمزيد من التفصيل في نهاية [الفصل 2](https://diveintosystems.org/book/C2-C_depth/advanced_libraries.html#_compilation_steps_).

### 1.1.2. Variables and C Numeric Types (1.1.2. المتغيّرات وأنواع C العددية) {#_variables_and_c_numeric_types}

مثل Python، تستخدم C المتغيّرات كمواقع تخزين مسمّاة لحمل **data (البيانات)**. ويُعدّ التفكير في **scope (نطاق)** متغيّرات الـ program و**type (نوعها)** أمراً مهماً لفهم دلالات ما سيفعله برنامجك عند تشغيله. ويحدد **نطاق** المتغيّر متى يكون للمتغيّر معنى (أي أين ومتى يمكن استخدامه في برنامجك) وعمره (أي قد يستمر طوال تشغيل البرنامج أو خلال تنشيط دالة فقط). ويحدد **type** المتغيّر نطاق الـ values التي يمكنه تمثيلها وكيفية تفسير تلك الـ values عند تنفيذ عمليات على بياناته.

في C، يجب الإعلان عن جميع المتغيّرات قبل استخدامها. وللإعلان عن متغيّر، استخدم الصياغة التالية:

```
type_name variable_name;
```

لا يمكن أن يكون للمتغيّر إلا **type** واحد. وتشمل أنواع C الأساسية `char` و`int` و`float` و`double`. وبالاصطلاح، ينبغي الإعلان عن متغيّرات C في بداية نطاقها (في أعلى كتلة `{ }`)، قبل أي عبارة C في ذلك النطاق.

فيما يلي مقتطف code C يوضح إعلانات متغيّرات من أنواع مختلفة واستخداماتها. ونناقش الـ types والمعاملات بمزيد من التفصيل بعد المثال.

vars.c

```c
{
    /* 1. Define variables in this block's scope at the top of the block. */

    int x; // declares x to be an int type variable and allocates space for it

    int i, j, k;  // can define multiple variables of the same type like this

    char letter;  // a char stores a single-byte integer value
                  // it is often used to store a single ASCII character
                  // value (the ASCII numeric encoding of a character)
                  // a char in C is a different type than a string in C

    float winpct; // winpct is declared to be a float type
    double pi;    // the double type is more precise than float

    /* 2. After defining all variables, you can use them in C statements. */

    x = 7;        // x stores 7 (initialize variables before using their value)
    k = x + 2;    // use x's value in an expression

    letter = 'A';        // a single quote is used for single character value
    letter = letter + 1; // letter stores 'B' (ASCII value one more than 'A')

    pi = 3.1415926;

    winpct = 11 / 2.0; // winpct gets 5.5, winpct is a float type
    j = 11 / 2;        // j gets 5: int division truncates after the decimal
    x = k % 2;         // % is C's mod operator, so x gets 9 mod 2 (1)
}
```

لاحظ كثرة الفواصل المنقوطة. تذكّر أن عبارات C تُفصل بـ `;`، لا بفواصل الأسطر — تتوقع C فاصلة منقوطة بعد كل عبارة. وستنسى بعضها، و`gcc` لا يخبرك تقريباً أبداً بأنك نسيت فاصلة منقوطة، حتى لو كان ذلك الخطأ النحوي الوحيد في برنامجك. بل غالباً ما يشير المصرّف، عند نسيانك فاصلة منقوطة، إلى خطأ نحوي في السطر *التالي* للسطر الذي ينقصه المنقوطة: والسبب أن `gcc` يفسّرها كجزء من عبارة السطر السابق. ومع استمرارك في البرمجة بلغة C، ستتعلم ربط أخطاء `gcc` بأخطاء صياغة C المحددة التي تصفها.

### 1.1.3. C Types (1.1.3. أنواع C) {#_c_types}

تدعم C مجموعة صغيرة من أنواع الـ data المدمجة، وتوفّر بضع طرق يمكن للمبرمجين بها إنشاء تجميعات أساسية من الـ types (المصفوفات والبنى). ومن هذه اللبنات الأساسية، يستطيع مبرمج C بناء بنى data معقّدة.

تعرّف C مجموعة من الـ types الأساسية لتخزين الـ values العددية. وفيما يلي أمثلة على values حرفية (literal) عددية من أنواع C مختلفة:

```c
8     // the int value 8
3.4   // the double value 3.4
'h'   // the char value 'h' (its value is 104, the ASCII value of h)
```

يخزّن type `char` في C value عددية. غير أن المبرمجين كثيراً ما يستخدمونه لتخزين value محرف ASCII. وتُحدَّد الـ value الحرفية للمحرف في C كمحرف واحد بين علامتي اقتباس مفردتين.

لا تدعم C type سلسلة نصية (string)، لكن المبرمجين يستطيعون إنشاء سلاسل نصية من type `char` ومن دعم C لإنشاء arrays من الـ values، وهو ما نناقشه في أقسام لاحقة. غير أن C تدعم طريقة للتعبير عن الـ values الحرفية للسلسلة النصية في الـ programs: فالـ value الحرفية للسلسلة النصية هي أي تسلسل من المحارف بين علامتي اقتباس مزدوجتين. وغالباً ما يمرّر مبرمجو C الـ values الحرفية للسلسلة النصية كوسيط سلسلة التنسيق إلى `printf`:

```c
printf("this is a C string\n");
```

تدعم Python السلاسل النصية، لكنها لا تمتلك type `char`. وفي C، تختلف السلسلة النصية و`char` اختلافاً كبيراً، وتُقيَّمان تقييماً مختلفاً. ويتضح هذا الفرق بمقارنة value حرفية لسلسلة نصية في C تحتوي على محرف واحد بـ value حرفية لـ `char` في C. فمثلاً:

```c
'h'  // this is a char literal value   (its value is 104, the ASCII value of h)
"h"  // this is a string literal value (its value is NOT 104, it is not a char)
```

نناقش سلاسل C ومتغيّرات `char` بمزيد من التفصيل في [قسم السلاسل النصية](https://diveintosystems.org/book/C2-C_depth/strings.html#_strings_and_the_string_library) لاحقاً في هذا الفصل. وهنا سنركّز أساساً على الـ types العددية في C.

#### C Numeric Types (أنواع C العددية) {#_c_numeric_types}

تدعم C عدة أنواع مختلفة لتخزين الـ values العددية. وتختلف الـ types في صيغة الـ values العددية التي تمثّلها. فمثلاً، يمثّل النوعان `float` و`double` الـ values الحقيقية، ويمثّل `int` قيماً صحيحة مؤشّرة، ويمثّل `unsigned int` قيماً صحيحة غير مؤشّرة. والـ values الحقيقية values موجبة أو سالبة ذات نقطة عشرية، مثل `-1.23` أو `0.0056`. وتخزّن الأعداد الصحيحة المؤشّرة قيماً صحيحة موجبة أو سالبة أو صفراً، مثل `-333` أو `0` أو `3456`. وتخزّن الأعداد الصحيحة غير المؤشّرة قيماً صحيحة غير سالبة حصراً، مثل `0` أو `1234`.

تختلف أنواع C العددية أيضاً في مدى الـ values التي يمكنها تمثيلها ودقتها. ويعتمد مدى الـ value أو دقتها على عدد الـ bytes (bytes) المرتبطة بنوعها. وتستطيع الـ types ذات الـ bytes الأكثر تمثيل مدى أوسع من الـ values (للأنواع الصحيحة)، أو values أعلى دقة (للأنواع الحقيقية)، مقارنةً بالـ types ذات الـ bytes الأقل.

يوضّح [الجدول 2](#TabNumericTypes) عدد bytes التخزين، ونوع الـ values العددية المخزّنة، وكيفية الإعلان عن متغيّر لمجموعة متنوعة من أنواع C العددية الشائعة (لاحظ أن هذه أحجام نموذجية — فعدد البايتات الدقيق يعتمد على معمارية العتاد).

| اسم النوع | الحجم المعتاد | الـ values المخزّنة | كيفية الإعلان |
| --- | --- | --- | --- |
| `char` | 1 byte | أعداد صحيحة | `char x;` |
| `short` | 2 byte | أعداد صحيحة مؤشّرة | `short x;` |
| `int` | 4 byte | أعداد صحيحة مؤشّرة | `int x;` |
| `long` | 4 أو 8 byte | أعداد صحيحة مؤشّرة | `long x;` |
| `long long` | 8 byte | أعداد صحيحة مؤشّرة | `long long x;` |
| `float` | 4 byte | أعداد حقيقية مؤشّرة | `float x;` |
| `double` | 8 byte | أعداد حقيقية مؤشّرة | `double x;` |

{#TabNumericTypes}

وتوفّر C أيضاً نسخاً *غير مؤشّرة* من الـ types العددية الصحيحة (`char` و`short` و`int` و`long` و`long long`). وللإعلان عن متغيّر غير مؤشّر، أضف الكلمة المفتاحية `unsigned` قبل اسم النوع. فمثلاً:

```c
int x;           // x is a signed int variable
unsigned int y;  // y is an unsigned int variable
```

لا يحدد معيار C ما إذا كان النوع `char` مؤشّراً أم غير مؤشّر. ونتيجةً لذلك، قد تنفّذ بعض التطبيقات `char` كقيم صحيحة مؤشّرة بينما تنفّذها أخرى كغير مؤشّرة. ومن حسن ممارسة البرمجة الإعلان صراحةً عن `unsigned char` إذا أردت استخدام النسخة غير المؤشّرة من متغيّر `char`.

قد يختلف عدد الـ bytes الدقيق لكل type من أنواع C من معمارية إلى أخرى. والأحجام في [الجدول 2](#TabNumericTypes) هي أحجام دنيا (وشائعة) لكل type. ويمكنك طباعة الحجم الدقيق على جهاز معيّن باستخدام معامل `sizeof` في C، الذي يأخذ اسم type كوسيط ويُقيَّم إلى عدد الـ bytes المستخدمة لتخزين ذلك النوع. فمثلاً:

```c
printf("number of bytes in an int: %lu\n", sizeof(int));
printf("number of bytes in a short: %lu\n", sizeof(short));
```

يُقيَّم المعامل `sizeof` إلى value unsigned long، لذا في الاستدعاء `printf` استخدم العنصر النائب `%lu` لطباعة قيمته. وعلى معظم المعماريات سيكون ناتج هذه العبارات:

```
number of bytes in an int: 4
number of bytes in a short: 2
```

#### Arithmetic Operators (المعاملات الحسابية) {#_arithmetic_operators}

تجمع المعاملات الحسابية values الـ types العددية. ويعتمد النوع الناتج عن العملية على أنواع المعاملات. فمثلاً، إذا جُمعت قيمتان من النوع `int` بمعامل حسابي، فسيكون النوع الناتج عدداً صحيحاً أيضاً.

تُجري C تحويلاً تلقائياً للنوع عندما يجمع معامل بين معاملين من نوعين مختلفين. فمثلاً، إذا جُمع معامل `int` بمعامل `float`، يُحوَّل المعامل الصحيح أولاً إلى مكافئه العشري العائم قبل تطبيق المعامل، ويكون type ناتج العملية `float`.

يمكن استخدام المعاملات الحسابية التالية على معظم معاملات الـ types العددية:

الجمع (`+`) والطرح (`-`)

الضرب (`*`) والقسمة (`/`) والباقي (`%`):

لا يمكن لمعامل الباقي (`%`) أن يأخذ إلا معاملات من type صحيح (`int` و`unsigned int` و`short` وهكذا).

إذا كان كلا المعاملين من type `int`، فإن معامل القسمة (`/`) ينفّذ قسمة صحيحة (القيمة الناتجة `int`، مع اقتطاع كل ما بعد النقطة العشرية من عملية القسمة). فمثلاً يُقيَّم `8/3` إلى `2`.

إذا كان أحد المعاملين أو كلاهما `float` (أو `double`)، فإن `/` ينفّذ قسمة حقيقية ويُقيَّم إلى ناتج `float` (أو `double`). فمثلاً يُقيَّم `8 / 3.0` إلى ما يقارب `2.666667`.

الإسناد (`=`):

```
variable = value of expression;  // e.g., x = 3 + 4;
```

الإسناد مع التحديث (`+=` و`-=` و`*=` و`/=` و`%=`):

```
variable op= expression;  // e.g., x += 3; is shorthand for x = x + 3;
```

الزيادة (`++`) والنقصان (`--`):

```
variable++;  // e.g., x++; assigns to x the value of x + 1
```

**تحذير — الزيادة السابقة مقابل اللاحقة**

> المعاملان `++variable` و`variable++` صالحان معاً، لكنهما يُقيَّمان على نحو مختلف قليلاً:
>
> - `++x`: زد `x` أولاً، ثم استخدم قيمته.
> - `x++`: استخدم value `x` أولاً، ثم زدها.
>
> في كثير من الحالات لا يهم أيَّهما تستخدم، لأن value المتغيّر المزاد أو المنقوص لا تُستخدم في العبارة. فمثلاً، هاتان العبارتان متكافئتان (وإن كانت الأولى هي الصياغة الأكثر شيوعاً لهذه العبارة):
>
> ```c
> x++;
> ++x;
> ```
>
> وفي بعض الحالات يؤثر السياق في النتيجة (عندما تُستخدم قيمة المتغيّر المزاد أو المنقوص *فعلاً* في العبارة). فمثلاً:
>
> ```c
> x = 6;
> y = ++x + 2;  // y is assigned 9: increment x first, then evaluate x + 2 (9)
>
> x = 6;
> y = x++ + 2;  // y is assigned 8: evaluate x + 2 first (8), then increment x
> ```
>
> غالباً ما يكون من الصعب قراءة الـ code التي تستخدم تعبيراً حسابياً مع معامل زيادة، كما يسهل الخطأ فيها. ونتيجةً لذلك، من الأفضل عموماً تجنب كتابة code كهذه؛ واكتب بدلاً من ذلك عبارات منفصلة بالترتيب الذي تريده بالضبط. فمثلاً، إذا أردت زيادة `x` أولاً ثم إسناد `x + 1` إلى `y`، فاكتب ذلك كعبارتين منفصلتين.
>
> فبدلاً من كتابة هذا:
>
> ```c
> y = ++x + 1;
> ```
>
> اكتبه كعبارتين منفصلتين:
>
> ```c
> x++;
> y = x + 1;
> ```
تطبع function `printf` في C الـ values إلى الطرفية، وتقرأ الـ function `scanf` الـ values التي يُدخلها المستخدم. وتنتمي دالتا `printf` و`scanf` إلى مكتبة الإدخال/الإخراج القياسية في C، والتي يجب تضمينها صراحةً في أعلى أي ملف `.c` يستخدم هاتين الدالتين باستخدام `#include `. وفي هذا القسم، نقدّم أساسيات استخدام `printf` و`scanf` في programs C. ويناقش [قسم «الإدخال/الإخراج» في الفصل 2](https://diveintosystems.org/book/C2-C_depth/IO.html#_io_in_c) functions الإدخال والإخراج في C بمزيد من التفصيل.

### 1.2.1. printf {#_printf}

تشبه function `printf` في C كثيراً الطباعة المنسّقة (formatted print) في Python، حيث يحدد المستدعي سلسلة تنسيق للطباعة. وغالباً ما تحتوي سلسلة التنسيق على محددات تنسيق (formatting specifiers)، مثل محارف خاصة تطبع علامات جدولة (`\t`) أو أسطراً جديدة (`\n`)، أو عناصر نائبة للقيم في الإخراج. وتتكون العناصر النائبة من `%` متبوعاً بحرف محدد النوع (فمثلاً، يمثّل `%d` عنصراً نائباً لقيمة صحيحة). ولكل عنصر نائب في سلسلة التنسيق، تتوقع `printf` وسيطاً إضافياً. ويضم [الجدول 1](#TabSyntaxPrinting) برنامجاً مثالياً بلغتي Python وC بإخراج منسّق:

**الجدول 1. مقارنة صياغة الطباعة في Python وC**{#TabSyntaxPrinting}

**نسخة Python**

```python
# Python formatted print example

def main():

    print("Name: %s,  Info:" % "Vijay")
    print("\tAge: %d \t Ht: %g" %(20,5.9))
    print("\tYear: %d \t Dorm: %s" %(3, "Alice Paul"))

# call the main function:
main()
```

**نسخة C**

```c
/* C printf example */
#include <stdio.h> // needed for printf

int main(void) {

    printf("Name: %s,  Info:\n", "Vijay");
    printf("\tAge: %d \t Ht: %g\n",20,5.9);
    printf("\tYear: %d \t Dorm: %s\n",
            3,"Alice Paul");

    return 0;
}
```

عند التشغيل، ينتج كلا النسختين مخرجات منسّقة بصورة متطابقة:

```
Name: Vijay,  Info:
	Age: 20 	 Ht: 5.9
	Year: 3 	 Dorm: Alice Paul
```

الفرق الرئيسي بين function `printf` في C و function `print` في Python هو أن نسخة Python تطبع ضمنياً محرف سطر جديد في نهاية سلسلة الإخراج، أما نسخة C فلا تفعل ذلك. ونتيجةً لذلك، تحتوي سلاسل التنسيق بلغة C في هذا المثال على محارف سطر جديد (`\n`) في النهاية لطباعة محرف سطر جديد صراحةً. كما تختلف صياغة إدراج values الوسائط للعناصر النائبة في سلسلة التنسيق قليلاً بين function `printf` في C و function `print` في Python.

تستخدم C عناصر التنسيق النائبة نفسها التي تستخدمها Python لتحديد أنواع مختلفة من الـ values. ويوضح المثال السابق العناصر النائبة للتنسيق التالية:

```
%g:  placeholder for a float (or double) value
%d:  placeholder for a decimal value (int, short, char)
%s:  placeholder for a string value
```

تدعم C إضافةً إلى ذلك العنصر النائب `%c` لطباعة value محرف. ويُفيد هذا العنصر النائب عندما يريد المبرمج طباعة محرف ASCII المرتبط بترميز عددي معيّن. وفيما يلي مقتطف code C يطبع `char` بقيمته العددية (`%d`) وترميزه المحرفي (`%c`):

```c
// Example printing a char value as its decimal representation (%d)
// and as the ASCII character that its value encodes (%c)

char ch;

ch = 'A';
printf("ch value is %d which is the ASCII value of  %c\n", ch, ch);

ch = 99;
printf("ch value is %d which is the ASCII value of  %c\n", ch, ch);
```

وعند التشغيل، يبدو ناتج الـ program هكذا:

```
ch value is 65 which is the ASCII value of  A
ch value is 99 which is the ASCII value of  c
```

### 1.2.2. scanf {#_scanf}

تمثّل function `scanf` في C طريقة لقراءة الـ values التي يُدخلها المستخدم (عبر لوحة المفاتيح) وتخزينها في متغيّرات الـ program. وقد تكون function `scanf` صارمة بعض الشيء بشأن الصيغة الدقيقة التي يُدخل بها المستخدم الـ data، ما يعني أنها ليست متينة كثيراً أمام إدخال المستخدم السيئ التكوين. وفي [قسم «الإدخال/الإخراج» في الفصل 2](https://diveintosystems.org/book/C2-C_depth/IO.html#_io_in_c)، نناقش طرقاً أكثر متانة لقراءة values الإدخال من المستخدم. والآن، تذكّر أنه إذا وقع برنامجك في loop لا نهائية بسبب إدخال مستخدم سيئ التكوين، فيمكنك دائماً الضغط على **CTRL-C** لإنهائه.

تُعالَج قراءة الإدخال بصورة مختلفة في Python وC: فتستخدم Python الـ function `input` لقراءة value كسلسلة نصية، ثم يحوّل الـ program value السلسلة إلى `int`؛ بينما تستخدم C الـ function `scanf` لقراءة value `int` وتخزينها في موقع في **memory (الذاكرة)** لمتغيّر program من type `int` (مثلاً `&num1`). ويعرض [الجدول 2](#TabInputComparison) programs مثالية لقراءة values إدخال المستخدم في Python وC:

**الجدول 2. مقارنة طرق قراءة values الإدخال في Python وC**{#TabInputComparison}

**نسخة Python**

```python
# Python input example

def main():

    num1 = input("Enter a number:")
    num1 = int(num1)
    num2 = input("Enter another:")
    num2 = int(num2)

    print("%d + %d = %d" % (num1, num2, (num1+num2)))

# call the main function:
main()
```

**نسخة C**

```c
/* C input (scanf) example */
#include <stdio.h>

int main(void) {
    int num1, num2;

    printf("Enter a number: ");
    scanf("%d", &num1);
    printf("Enter another: ");
    scanf("%d", &num2);

    printf("%d + %d = %d\n", num1, num2, (num1+num2));

    return 0;
}
```

وعند التشغيل، يقرأ البرنامجان قيمتين (هنا 30 و67):

```
Enter a number: 30
Enter another: 67
30 + 67 = 97
```

مثل `printf`، تأخذ `scanf` سلسلة تنسيق تحدد عدد الـ values المراد قراءتها وأنواعها (فمثلاً، يحدد `"%d"` قيمة `int` واحدة). وتتجاوز الـ function `scanf` المسافات البيضاء البادئة واللاحقة أثناء قراءتها value عددية، لذا لا تحتاج سلسلة تنسيقها إلا إلى تسلسل من العناصر النائبة للتنسيق، عادةً دون أي مسافات بيضاء أو محارف تنسيق أخرى بين العناصر النائبة في سلسلة تنسيقها. وتحدد وسائط العناصر النائبة في سلسلة التنسيق *مواقع* متغيّرات الـ program التي ستُخزَّن فيها الـ values المقروءة. ووضع المعامل `&` قبل اسم متغيّر ينتج موقع ذلك المتغيّر في memory الـ program — أي address الـ memory (address) الخاص بالمتغيّر. ويناقش [قسم «المؤشّرات» في الفصل 2](https://diveintosystems.org/book/C2-C_depth/pointers.html#_cs_pointer_variables) المعامل `&` بمزيد من التفصيل. وسنستخدمه الآن فقط في سياق الـ function `scanf`.

وفيما يلي مثال آخر على `scanf`، حيث تحتوي سلسلة التنسيق على عنصرين نائبين لقيمتين، الأولى `int` والثانية `float`:

scanf_ex.c

```c
int x;
float pi;

// read in an int value followed by a float value ("%d%g")
// store the int value at the memory location of x (&x)
// store the float value at the memory location of pi (&pi)
scanf("%d%g", &x, &pi);
```

عند إدخال data إلى program عبر `scanf`، يجب فصل values الإدخال العددية الفردية بمحرف مسافة بيضاء واحد على الأقل. غير أنه لما كانت `scanf` تتجاوز محارف المسافات البيضاء البادئة واللاحقة الإضافية (مثل المسافات وعلامات الجدولة والأسطر الجديدة)، فيمكن للمستخدم إدخال الـ values بأي مقدار من الفراغ قبل كل value إدخال أو بعدها. فمثلاً، إذا أدخل المستخدم ما يلي للاستدعاء `scanf` في المثال السابق، فستقرأ `scanf` الـ value 8 وتخزّنها في المتغيّر `x`، ثم تقرأ 3.14 وتخزّنها في المتغيّر `pi`:

```
          8                   3.14
```

يوضّح [الجدول 1](#TabIfElseComparison) أن صياغة ودلالات عبارات `if`-`else` في C وPython متشابهة جداً. والفرق النحوي الرئيسي هو أن Python تستخدم المسافات البادئة للإشارة إلى عبارات «الجسم»، بينما تستخدم C الأقواس المعقوفة (لكن ينبغي أن تستخدم المسافات البادئة الجيدة في شيفرتك بلغة C أيضاً).

**الجدول 1. مقارنة صياغة عبارات if-else في Python وC**

{#TabIfElseComparison}

**نسخة Python**

```python
# Python if-else example

def main():

    num1 = input("Enter the 1st number:")
    num1 = int(num1)
    num2 = input("Enter the 2nd number:")
    num2 = int(num2)

    if num1 > num2:
        print("%d is biggest" % num1)
        num2 = num1
    else:
        print("%d is biggest" % num2)
        num1 = num2

# call the main function:
main()
```

**نسخة C**

```c
/* C if-else example */
#include <stdio.h>

int main(void) {
    int num1, num2;

    printf("Enter the 1st number: ");
    scanf("%d", &num1);
    printf("Enter the 2nd number: ");
    scanf("%d", &num2);

    if (num1 > num2) {
        printf("%d is biggest\n", num1);
        num2 = num1;
    } else {
        printf("%d is biggest\n", num2);
        num1 = num2;
    }

    return 0;
}
```

صياغة عبارات `if`-`else` في Python وC متطابقة تقريباً مع اختلافات طفيفة فقط. وفي كلتيهما، يكون الجزء `else` اختيارياً. وتدعم Python وC أيضاً التفرّع متعدد الاتجاهات بربط عبارات `if` و`else if`. ويصف ما يلي صياغة `if`-`else` الكاملة في C:

```c
    // a one-way branch:
    if ( <boolean expression> ) {
        <true body>
    }

    // a two-way branch:
    if ( <boolean expression> ) {
        <true body>
    }
    else {
        <false body>
    }

    // a multibranch (chaining if-else if-...-else)
    // (has one or more 'else if' following the first if):
    if ( <boolean expression 1> ) {
        <true body>
    }
    else if ( <boolean expression  2> ) {
        // first expression is false, second is true
        <true 2 body>
    }
    else if ( <boolean expression  3> ) {
        // first and second expressions are false, third is true
        <true 3 body>
    }
    // ... more else if's ...
    else if ( <boolean expression  N> ) {
        // first N-1 expressions are false, Nth is true
        <true N body>
    }
    else { // the final else part is optional
        // if all previous expressions are false
        <false body>
    }
```

### 1.3.1. Boolean Values in C (1.3.1. القيم المنطقية في C) {#_boolean_values_in_c}

لا توفّر C نوعاً منطقياً بقيمتي true أو false. وبدلاً من ذلك، تُقيَّم الـ values الصحيحة إلى **صواب** أو **خطأ** عند استخدامها في عبارات شرطية. وعند استخدامها في تعبيرات شرطية، فإن أي تعبير صحيح يكون:

- **صفراً (0)** يُقيَّم إلى **خطأ**
- **غير صفري (أي قيمة موجبة أو سالبة)** يُقيَّم إلى **صواب**

تمتلك C مجموعة من المعاملات العلائقية (relational) والمنطقية (logical) للتعبيرات المنطقية.

تأخذ **المعاملات العلائقية** معاملاً أو معاملات من النوع نفسه وتُقيَّم إلى صفر (خطأ) أو value غير صفرية (صواب). ومجموعة المعاملات العلائقية هي:

- التساوي (`==`) وعدم التساوي (not equal، `!=`)
- معاملات المقارنة: أصغر من (``)، وأكبر من أو يساوي (`>=`)

وفيما يلي بعض مقتطفات code C تعرض أمثلة على المعاملات العلائقية:

```c
// assume x and y are ints, and have been assigned
// values before this point in the code

if (y < 0) {
    printf("y is negative\n");
} else if (y != 0) {
    printf("y is positive\n");
} else {
    printf("y is zero\n");
}

// set x and y to the larger of the two values
if (x >= y) {
    y = x;
} else {
    x = y;
}
```

تأخذ **المعاملات المنطقية** في C معاملاً/معاملات «منطقية» صحيحة وتُقيَّم إلى صفر (خطأ) أو value غير صفرية (صواب). ومجموعة المعاملات المنطقية هي:

- النفي المنطقي (`!`)
- المنطقي «و» (and) (`&&`): يتوقف عن التقييم عند أول تعبير خاطئ (تقييم قصير الدائرة short-circuiting)
- المنطقي «أو» (or) (`||`): يتوقف عن التقييم عند أول تعبير صحيح (تقييم قصير الدائرة)

يوقف التقييم **short-circuit (قصير الدائرة)** لمعاملات C المنطقية تقييم تعبير منطقي حالما تُعرف النتيجة. فمثلاً، إذا قُيِّم المعامل الأول في تعبير «المنطقي و» (`&&`) إلى خطأ، وجب أن تكون نتيجة تعبير `&&` خطأ. ونتيجةً لذلك، لا حاجة لتقييم value المعامل الثاني، وهي لا تُقيَّم فعلاً.

وفيما يلي مثال على عبارات شرطية في C تستخدم معاملات منطقية (من الأفضل دائماً استخدام الأقواس حول التعبيرات المنطقية المعقّدة لتسهيل قراءتها):

```c
if ( (x > 10) && (y >= x) ) {
    printf("y and x are both larger than 10\n");
    x = 13;
} else if ( ((-x) == 10) || (y > x) ) {
    printf("y might be bigger than x\n");
    x = y * x;
} else {
    printf("I have no idea what the relationship between x and y is\n");
}
```

### 1.3.2. Loops in C (1.3.2. الحلقات في C) {#_loops_in_c}

مثل Python، تدعم C loops `for` و`while`. وبالإضافة إلى ذلك، توفّر C loops `do`-`while`.

#### while Loops (حلقات while) {#_while_loops}

صياغة loop `while` في C وPython متطابقة تقريباً، والسلوك واحد. ويعرض [الجدول 2](#TabWhileComparison) programs مثالية لـ loops `while` في C وPython.

**الجدول 2. مقارنة صياغة loop while في Python وC**

{#TabWhileComparison}

**نسخة Python**

```python
# Python while loop example

def main():

    num = input("Enter a value: ")
    num = int(num)
    # make sure num is not negative
    if num < 0:
        num = -num

    val = 1
    while val < num:
        print("%d" % (val))
        val = val * 2

# call the main function:
main()
```

**نسخة C**

```c
/* C while loop example */
#include <stdio.h>

int main(void) {
    int num, val;

    printf("Enter a value: ");
    scanf("%d", &num);
    // make sure num is not negative
    if (num < 0) {
        num = -num;
    }
    val = 1;
    while (val < num) {
        printf("%d\n", val);
        val = val * 2;
    }

    return 0;
}
```

صياغة loop `while` في C شبيهة جداً بصياغتها في Python، وكلتاهما تُقيَّمان بالطريقة نفسها:

```c
while ( <boolean expression> ) {
    <true body>
}
```

تفحص loop `while` التعبير المنطقي أولاً وتنفّذ الجسم إذا كان صحيحاً. وفي الـ program المثال السابق، ستُطبع value المتغيّر `val` مراراً في loop `while` حتى تصبح قيمته أكبر من value المتغيّر `num`. وإذا أدخل المستخدم `10`، فسيطبع برنامجا C وPython:

```
1
2
4
8
```

تمتلك C أيضاً loop `do`-`while` شبيهة بـ loop `while` فيها، لكنها تنفّذ جسم **loop (الحلقة)** أولاً ثم تفحص شرطاً وتكرّر تنفيذ جسم الـ loop ما دام الشرط صحيحاً. أي أن loop `do`-`while` ستُنفِّذ جسم الـ loop مرة واحدة على الأقل دائماً:

```c
do {
    <body>
} while ( <boolean expression> );
```

لمزيد من أمثلة loops `while`، جرّب هذين البرنامجين:

- [whileLoop1.c](https://diveintosystems.org/book/C1-C_intro/_attachments/whileLoop1.c)
- [whileLoop2.c](https://diveintosystems.org/book/C1-C_intro/_attachments/whileLoop2.c)

#### for Loops (حلقات for) {#_for_loops}

تختلف loop `for` في C عنها في Python. ففي Python، loops `for` تكرارات على متتاليات، بينما في C تكون loops `for` تراكيب حلقية أعم. ويعرض [الجدول 3](#TabForComparison) programs مثالية تستخدم loops `for` لطباعة كل الـ values بين 0 ورقم إدخال يقدمه المستخدم:

**الجدول 3. مقارنة صياغة loop for في Python وC**

{#TabForComparison}

**نسخة Python**

```python
# Python for loop example

def main():

    num = input("Enter a value: ")
    num = int(num)
    # make sure num is not negative
    if num < 0:
        num = -num

    for i in range(num):
        print("%d" % i)

# call the main function:
main()
```

**نسخة C**

```c
/* C for loop example */
#include <stdio.h>

int main(void) {
    int num, i;

    printf("Enter a value: ");
    scanf("%d", &num);
    // make sure num is not negative
    if (num < 0) {
        num = -num;
    }

    for (i = 0; i < num; i++) {
        printf("%d\n", i);
    }

    return 0;
}
```

في هذا المثال، يمكنك أن ترى أن صياغة loop `for` في C مختلفة تماماً عن صياغة loop `for` في Python. وهي تُقيَّم أيضاً على نحو مختلف.

صياغة loop `for` في C هي:

```c
for ( <initialization>; <boolean expression>; <step> ) {
    <body>
}
```

وقواعد تقييم loop `for` هي:

1. قيّم *التهيئة* مرة واحدة عند الدخول إلى الـ loop أول مرة.
2. قيّم *التعبير المنطقي*. إذا كان 0 (خطأ)، اخرج من loop `for` (أي انتهى البرنامج من تكرار عبارات جسم الحلقة).
3. قيّم العبارات داخل *جسم* الـ loop.
4. قيّم تعبير *الخطوة*.
5. أعد من الخطوة (2).

وفيما يلي مثال بسيط على loop `for` لطباعة الـ values 0 و1 و2:

```c
int i;

for (i = 0; i < 3; i++) {
    printf("%d\n", i);
}
```

ويؤدي تنفيذ قواعد تقييم loop `for` على الـ loop السابقة إلى تسلسل الإجراءات التالي:

```
(1) eval init: i is set to 0  (i=0)
(2) eval bool expr: i < 3 is true
(3) execute loop body: print the value of i (0)
(4) eval step: i is set to 1  (i++)
(2) eval bool expr: i < 3 is true
(3) execute loop body: print the value of i (1)
(4) eval step: i is set to 2  (i++)
(2) eval bool expr: i < 3 is true
(3) execute loop body: print the value of i (2)
(4) eval step: i is set to 3  (i++)
(2) eval bool expr: i < 3 is false, drop out of the for loop
```

يعرض الـ program التالي مثالاً أكثر تعقيداً على loop `for` (وهو أيضاً [متاح للتنزيل](https://diveintosystems.org/book/C1-C_intro/_attachments/forLoop2.c)). لاحظ أنه رغم دعم C لـ loops `for` بقائمة عبارات لجزأي *التهيئة* و*الخطوة*، فمن الأفضل إبقاؤها بسيطة (يوضح هذا المثال صياغة أكثر تعقيداً لحلقة `for`، لكن قراءة حلقة `for` وفهمها سيكونان أسهل لو بُسّطت بنقل عبارة الخطوة `j += 10` إلى نهاية جسم الحلقة والاكتفاء بعبارة خطوة واحدة، `i += 1`).

```c
/* An example of a more complex for loop which uses multiple variables.
 * (it is unusual to have for loops with multiple statements in the
 * init and step parts, but C supports it and there are times when it
 * is useful...don't go nuts with this just because you can)
 */
#include <stdio.h>

int main(void) {
    int i, j;

    for (i=0, j=0; i < 10; i+=1, j+=10) {
        printf("i+j = %d\n", i+j);
    }

    return 0;
}

// the rules for evaluating a for loop are the same no matter how
// simple or complex each part is:
// (1) evaluate the initialization statements once on the first
//     evaluation of the for loop:  i=0 and j=0
// (2) evaluate the boolean condition: i < 10
//     if false (when i is 10), drop out of the for loop
// (3) execute the statements inside the for loop body: printf
// (4) evaluate the step statements:  i += 1, j += 10
// (5) repeat, starting at step (2)
```

في C، loops `for` و loops `while` متكافئة في القوة، أي يمكن التعبير عن أي loop `while` كـ loop `for`، والعكس صحيح. وهذا ليس صحيحاً في Python، حيث loops `for` تكرارات على متتالية من الـ values. وبذلك لا يمكنها التعبير عن بعض سلوكيات التكرار التي تستطيع loop `while` الأعم في Python التعبير عنها. والـ loops غير المحددة (indefinite loops) مثال واحد لا يمكن كتابته في Python إلا كـ loop `while`.

تأمّل loop `while` التالية في C:

```c
int guess = 0;

while (guess != num) {
    printf("%d is not the right number\n", guess);
    printf("Enter another guess: ");
    scanf("%d", &guess);
}
```

يمكن ترجمة هذه الـ loop إلى loop `for` مكافئة في C:

```c
int guess;

for (guess = 0; guess != num; ) {
    printf("%d is not the right number\n", guess);
    printf("Enter another guess: ");
    scanf("%d", &guess);
}
```

أما في Python، فلا يمكن التعبير عن هذا النوع من سلوك التكرار إلا باستخدام loop `while`.

ولأن loops `for` و`while` متساوية في قوة التعبير في C، فلا حاجة إلا إلى تركيب حلقي واحد في اللغة. غير أن loops `for` تركيب لغوي أكثر طبيعية للـ loops المحددة (definite) (مثل التكرار على مدى من القيم)، بينما loops `while` تركيب لغوي أكثر طبيعية للـ loops غير المحددة (مثل التكرار حتى يُدخل المستخدم عدداً زوجياً). ونتيجةً لذلك، توفّر C التركيبين للمبرمجين.

تقسّم الـ functions الـ code إلى أجزاء قابلة للإدارة وتقلّل تكرار الـ code. وقد تأخذ الـ functions صفراً أو أكثر من **parameters (المعاملات)** كمدخل، و**تُرجع** value واحدة من type محدد. ويحدد **إعلان** الـ function أو **prototype (النموذج الأولي)** اسم الـ function ونوع إرجاعها وقائمة وسائطها (عدد الوسائط وأنواعها جميعاً). ويتضمن **تعريف** الـ function الـ code التي تُنفَّذ عند استدعاء الـ function. ويجب الإعلان عن جميع الـ functions في C قبل استدعائها. ويمكن فعل ذلك بالإعلان عن نموذج أولي للـ function أو بتعريف الـ function كاملة قبل استدعائها:

```javascript
// function definition format:
// ---------------------------
<return type> <function name> (<parameter list>)
{
    <function body>
}

// parameter list format:
// ---------------------
<type> <param1 name>, <type> <param2 name>, ...,  <type> <last param name>
```

وفيما يلي مثال على تعريف function. لاحظ أن التعليقات تصف ما تفعله الـ function، وتفاصيل كل وسيط (الغرض منه وما ينبغي تمريره إليه)، وما تُرجعه الـ function:

```c
/* This program computes the larger of two
 * values entered by the user.
 */
#include <stdio.h>

/* max: computes the larger of two integer values
 *   x: one integer value
 *   y: the other integer value
 *   returns: the larger of x and y
 */
int max(int x, int y) {
    int bigger;

    bigger = x;
    if (y > x) {
        bigger = y;
    }
    printf("  in max, before return x: %d y: %d\n", x, y);
    return bigger;
}
```

أما الـ functions التي لا تُرجع value فينبغي أن تحدد type الإرجاع `void`. وفيما يلي مثال على function `void`:

```c
/* prints out the squares from start to stop
 *   start: the beginning of the range
 *   stop: the end of the range
 */
void print_table(int start, int stop) {
    int i;

    for (i = start; i <= stop; i++) {
        printf("%d\t", i*i);
    }
    printf("\n");
}
```

كما في أي لغة برمجة تدعم الـ functions أو الإجراءات، يستدعي **استدعاء الـ function** دالةً، ويمرّر values وسائط محددة لذلك الاستدعاء. وتُستدعى الـ function باسمها وتُمرَّر إليها الوسائط، بوسيط واحد لكل وسيط مقابل في الـ function. وفي C، يبدو استدعاء الـ function هكذا:

```javascript
// function call format:
// ---------------------
function_name(<argument list>);

// argument list format:
// ---------------------
<argument 1 expression>, <argument 2 expression>, ...,  <last argument expression>
```

تُمرَّر الوسائط إلى functions C **by value (بالقيمة)**: يُسنَد إلى كل وسيط في الـ function *value* الوسيط المقابل الممرَّر إليه في استدعاء الـ function من المستدعي. وتعني دلالات التمرير بالـ value أن أي تغيير في value وسيط داخل الـ function (أي إسناد قيمة جديدة لوسيط في الدالة) *لا يظهر* للمستدعي.

وفيما يلي بعض أمثلة استدعاءات الدالتين `max` و`print_table` المذكورتين سابقاً:

```c
int val1, val2, result;

val1 = 6;
val2 = 10;

/* to call max, pass in two int values, and because max returns an
   int value, assign its return value to a local variable (result)
 */
result = max(val1, val2);     /* call max with argument values 6 and 10 */
printf("%d\n", result);       /* prints out 10 */

result = max(11, 3);          /* call max with argument values 11 and 3 */
printf("%d\n", result);       /* prints out 11 */

result = max(val1 * 2, val2); /* call max with argument values 12 and 10 */
printf("%d\n", result);       /* prints out 12 */

/* print_table does not return a value, but takes two arguments */
print_table(1, 20);           /* prints a table of values from 1 to 20 */
print_table(val1, val2);      /* prints a table of values from 6 to 10 */
```

وفيما يلي مثال آخر على program كامل يعرض استدعاءً لتنفيذ مختلف قليلاً لـ function `max` فيه عبارة إضافية لتغيير value وسيطها (`x = y`):

```c
/* max: computes the larger of two int values
 *   x: one value
 *   y: the other value
 *   returns: the larger of x and y
 */
int max(int x, int y) {
    int bigger;

    bigger = x;
    if (y > x) {
        bigger = y;
        // note: changing the parameter x's value here will not
        //       change the value of its corresponding argument
        x = y;
    }
    printf("  in max, before return x: %d y: %d\n", x, y);

    return bigger;
}

/* main: shows a call to max */
int main(void) {
    int a, b, res;

    printf("Enter two integer values: ");
    scanf("%d%d", &a, &b);

    res = max(a, b);
    printf("The larger value of %d and %d is %d\n", a, b, res);

    return 0;
}
```

يوضح الناتج التالي كيف قد تبدو إحدى تشغيلتي هذا الـ program. لاحظ الفرق في الوسيط `x` (المطبوع من داخل الدالة `max`) في التشغيلتين. وبشكل خاص، لاحظ أن تغيير value الوسيط `x` في التشغيل الثاني *لا* يؤثر في المتغيّر الذي مُرِّر وسيطاً إلى `max` بعد عودة الاستدعاء:

```bash
$ ./a.out
Enter two integer values: 11  7
  in max, before return x: 11 y: 7
The larger value of 11 and 7 is 11

$ ./a.out
Enter two integer values: 13  100
  in max, before return x: 100 y: 100
The larger value of 13 and 100 is 100
```

ولأن الوسائط *تُمرَّر بالـ value* إلى الـ functions، فإن النسخة السابقة من function `max` التي تغيّر إحدى values وسائطها تسلك السلوك نفسه الذي تسلكه النسخة الأصلية من `max` التي لا تغيّرها.

### 1.4.1. The Stack (1.4.1. المكدّس) {#_the_stack}

يتتبع **execution stack (مكدّس التنفيذ)** حالة الـ functions النشطة في الـ program. وينشئ كل استدعاء function **frame مكدّس** جديداً (stack frame) (يُسمى أحياناً **إطار التنشيط** أو **سجل التنشيط**) يحتوي على values وسائطه ومتغيّراته المحلية. والـ frame الموجود في أعلى المكدّس هو الـ frame النشط؛ وهو يمثّل تنشيط الـ function الجاري تنفيذه، ولا تكون في النطاق إلا متغيّراته ووسائطه المحلية. وعند استدعاء function، يُنشأ لها frame مكدّس جديد (*يُدفع* pushed إلى أعلى المكدّس)، وتُخصَّص مساحة لمتغيّراته ووسائطه المحلية في الـ frame الجديد. وعندما ترجع function، يُزال frame مكدّسها من المكدّس (*يُفرقع* popped من أعلى المكدّس)، تاركاً frame مكدّس المستدعي في أعلى المكدّس.

في الـ program المثال السابق، عند النقطة من تنفيذه قبل تنفيذ `max` للعبارة `return` مباشرة، سيبدو مكدّس التنفيذ كما في [الشكل 1](#FigFunctionSimple). تذكّر أن values الوسائط الممرَّرة إلى `max` عبر `main` *تُمرَّر بالـ value*، أي أن الوسيطين في `max`، وهما `x` و`y`، يُسنَد إليهما values الوسائط المقابلة لهما، `a` و`b` من الاستدعاء في `main`. فرغم أن function `max` تغيّر value `x`، فإن التغيير لا يؤثر في value `a` في `main`.

![مكدّس به إطاران: main في الأسفل وmax فوقه. ويضمّ frame مكدّس main ثلاثة متغيّرات: a (11)، وb (7)، وres (غير معرّف في هذه المرحلة). وضمن frame مكدّس max ثلاثة متغيّرات أيضاً: x (11)، وy (7)، وbigger (11).](https://diveintosystems.org/images/dive-into-systems/c1-intro-0-Function_simple.webp){#FigFunctionSimple} الشكل 1. محتويات مكدّس التنفيذ قبل العودة من function max مباشرة

يتضمن الـ program الكامل التالي دالتين ويعرض أمثلة على استدعائهما من الـ function `main`. وفي هذا الـ program، نعلن نموذجين أوليين للدالتين `max` و`print_table` فوق الـ function `main` حتى تستطيع `main` الوصول إليهما رغم تعريفهما أولاً. وتحتوي الـ function `main` على الخطوات عالية المستوى للـ program الكامل، وتعريفها أولاً يعكس التصميم من أعلى إلى أسفل للـ program. ويتضمن هذا المثال تعليقات تصف أجزاء الـ program المهمة للـ functions واستدعاءاتها. ويمكنك أيضاً تنزيل [الـ program الكامل](https://diveintosystems.org/book/C1-C_intro/_attachments/function.c) وتشغيله.

```c
/* This file shows examples of defining and calling C functions.
 * It also demonstrates using scanf().
 */

#include <stdio.h>

/* This is an example of a FUNCTION PROTOTYPE.  It declares just the type
 * information for a function (the function's name, return type, and parameter
 * list). A prototype is used when code in main wants to call the function
 * before its full definition appears in the file.
 */
int max(int n1, int n2);

/* A prototype for another function.  void is the return type of a function
 * that does not return a value
 */
void print_table(int start, int stop);

/* All C programs must have a main function.  This function defines what the
 * program does when it begins executing, and it's typically used to organize
 * the big-picture behavior of the program.
 */
int main(void) {
    int x, y, larger;

    printf("This program will operate over two int values.\n");

    printf("Enter the first value: ");
    scanf("%d", &x);

    printf("Enter the second value: ");
    scanf("%d", &y);

    larger = max(x, y);

    printf("The larger of %d and %d is %d\n", x, y, larger);

    print_table(x, larger);

    return 0;
}

/* This is an example of a FUNCTION DEFINITION.  It specifies not only the
 * function name and type, but it also fully defines the code of its body.
 * (Notice, and emulate, the complete function comment!)
 */
/* Computes the max of two integer values.
 *   n1: the first value
 *   n2: the other value
 *   returns: the larger of n1 and n2
 */
int max(int n1, int n2)  {
    int result;

    result = n1;

    if (n2 > n1) {
        result = n2;
    }

    return result;
}

/* prints out the squares from start to stop
 *   start: the beginning of the range
 *   stop: the end of the range
 */
void print_table(int start, int stop) {
    int i;

    for (i = start; i <= stop; i++) {
        printf("%d\t", i*i);
    }

    printf("\n");
}
```

**array (المصفوفة)** تركيب في C ينشئ مجموعة مرتبة من عناصر data من النوع نفسه ويربط هذه المجموعة بمتغيّر program واحد. وتعني **المرتبة** أن كل عنصر في موضع محدد من مجموعة الـ values (أي يوجد عنصر في الموضع 0 والموضع 1 وهكذا)، لا أن الـ values مرتبة بالضرورة. والـ arrays إحدى الآليات الأساسية في C لتجميع values data متعددة والإشارة إليها باسم واحد. وللـ arrays عدة أنواع، لكن الشكل الأساسي هو ***array (المصفوفة)** أحادية البعد*، وهي مفيدة لتنفيذ بنى data شبيهة بالقوائم والسلاسل النصية في C.

### 1.5.1. Introduction to Arrays (1.5.1. مقدمة إلى المصفوفات) {#_introduction_to_arrays}

يمكن لـ arrays C تخزين values data متعددة من النوع *نفسه*. وفي هذا الفصل، نناقش الـ arrays **المعلَنة ساكنةً**، أي أن السعة الكلية (أقصى عدد من العناصر يمكن تخزينه في مصفوفة) ثابتة وتُحدَّد عند الإعلان عن متغيّر الـ array. وفي الفصل التالي، نناقش [الـ arrays المخصَّصة ديناميكياً](https://diveintosystems.org/book/C2-C_depth/arrays.html#_dynamically_allocated) و[الـ arrays متعددة الأبعاد](https://diveintosystems.org/book/C2-C_depth/arrays.html#_two_dimensional_arrays).
يعرض [الجدول 1](#TabArrayComparison) نسختي Python وC لـ program يهيّئ مجموعة من الـ values الصحيحة ثم يطبعها. وتستخدم نسخة Python type القائمة (list) المدمج فيها لتخزين قائمة الـ values، بينما تستخدم نسخة C array من type `int` لتخزين مجموعة الـ values.

بشكل عام، توفّر Python للمبرمج واجهة قائمة عالية المستوى تخفي كثيراً من تفاصيل التنفيذ منخفض المستوى. أما C، في المقابل، فتكشف للمبرمج تنفيذاً منخفض المستوى للـ array وتترك له تنفيذ الوظائف عالية المستوى. وبعبارة أخرى، تتيح الـ arrays تخزيناً منخفض المستوى للـ data دون وظائف القوائم عالية المستوى، مثل `len` و`append` و`insert` وهكذا.

**الجدول 1. مقارنة صياغة القوائم في Python والـ arrays في C**

{#TabArrayComparison}

**نسخة Python**

```python
# An example Python program using a list.

def main():

    # create an empty list
    my_lst = []

    # add 10 integers to the list
    for i in range(10):
        my_lst.append(i)

    # set value at position 3 to 100
    my_lst[3] = 100

    # print the number of list items
    print("list %d items:" % len(my_lst))

    # print each element of the list
    for i in range(10):
        print("%d" % my_lst[i])

# call the main function:
main()
```

**نسخة C**

```c
/* An example C program using an array. */
#include <stdio.h>

int main(void) {
    int i, size = 0;

    // declare array of 10 ints
    int my_arr[10];

    // set the value of each array element
    for (i = 0; i < 10; i++) {
        my_arr[i] = i;
        size++;
    }

    // set value at position 3 to 100
    my_arr[3] = 100;

    // print the number of array elements
    printf("array of %d items:\n", size);

    // print each element of the array
    for (i = 0; i < 10; i++) {
        printf("%d\n", my_arr[i]);
    }

    return 0;
}
```

لنسختي C وPython من هذا الـ program أوجه تشابه عدة، أبرزها أنه يمكن الوصول إلى العناصر الفردية عبر **indexing (الفهرسة)**، وأن values الفهارس تبدأ من `0`. أي أن اللغتين تشيران إلى العنصر الأول في المجموعة باعتباره العنصر في الموضع `0`.

تتعلق الفروق الرئيسية بين نسختي C وPython من هذا الـ program بسعة القائمة أو الـ array وبكيفية تحديد أحجامهما (عدد العناصر).

لقائمة Python:

```python
my_lst[3] = 100   # Python syntax to set the element in position 3 to 100.

my_lst[0] = 5     # Python syntax to set the first element to 5.
```

لـ array C:

```c
my_arr[3] = 100;  // C syntax to set the element in position 3 to 100.

my_arr[0] = 5;    // C syntax to set the first element to 5.
```

في نسخة Python، لا يحتاج المبرمج إلى تحديد سعة القائمة مسبقاً: إذ تزيد Python سعة القائمة تلقائياً حسب حاجة الـ program. فمثلاً، تزيد الـ function `append` في Python حجم قائمة Python تلقائياً وتضيف الـ value الممرَّرة إلى نهايتها.

في المقابل، عند الإعلان عن متغيّر array في C، يجب على المبرمج تحديد نوعها (نوع كل قيمة مخزّنة في المصفوفة) وسعتها الكلية (أقصى عدد من مواقع التخزين). فمثلاً:

```c
int  arr[10];  // declare an array of 10 ints

char str[20];  // declare an array of 20 chars
```

تُنشئ التعريفات السابقة متغيّراً باسم `arr`، هو array من values `int` بسعة كلية 10، ومتغيّراً آخر باسم `str`، هو array من values `char` بسعة كلية 20.

لحساب حجم قائمة (حيث يعني الحجم العدد الكلي للقيم في القائمة)، توفّر Python function `len` ترجع حجم أي قائمة تُمرَّر إليها. أما في C، فعلى المبرمج أن يتتبع صراحةً عدد العناصر في الـ array (مثلاً، المتغيّر `size` في [الجدول 1](#TabArrayComparison)).

وثمة فرق آخر قد لا يظهر من النظر إلى نسختي Python وC من هذا الـ program، وهو كيفية تخزين قائمة Python و array C في الـ memory. فـ C تفرض تخطيط الـ array في memory الـ program، بينما تخفي Python كيفية تنفيذ القوائم عن المبرمج. وفي C، تُخصَّص عناصر الـ array الفردية في مواقع متتالية في memory الـ program. فمثلاً، يقع موضع الـ array الثالث في الـ memory مباشرة بعد موضع الـ array الثاني ومباشرة قبل موضع الـ array الرابع.

### 1.5.2. Array Access Methods (1.5.2. طرق الوصول إلى المصفوفة) {#_array_access_methods}

توفّر Python طرقاً متعددة للوصول إلى العناصر في قوائمها. أما C فلا تدعم إلا الفهرسة، كما وصفنا سابقاً. وتتراوح values الفهارس الصالحة من 0 إلى سعة الـ array ناقص 1. وفيما يلي بعض الأمثلة:

```c
int i, num;
int arr[10];  // declare an array of ints, with a capacity of 10

num = 6;      // keep track of how many elements of arr are used

// initialize first 5 elements of arr (at indices 0-4)
for (i=0; i < 5; i++) {
    arr[i] = i * 2;
}

arr[5] = 100; // assign the element at index 5 the value 100
```

يعلن هذا المثال الـ array بسعة 10 (لها 10 عناصر)، لكنه لا يستخدم إلا العناصر الستة الأولى (مجموعة قيمنا الحالية حجمها 6، لا 10). وكثيراً ما يبقى جزء من سعة الـ array غير مستخدم عند استخدام الـ arrays المعلَنة ساكنةً. ونتيجةً لذلك، نحتاج إلى متغيّر program آخر لتتبع الحجم الفعلي (عدد العناصر) في الـ array (`num` في هذا المثال).

تختلف Python وC في أساليب معالجة الأخطاء عندما يحاول program الوصول إلى فهرس غير صالح. فـ Python تطرح استثناء `IndexError` إذا استُخدمت value فهرس غير صالحة للوصول إلى عناصر قائمة (مثلاً، الفهرسة بما يتجاوز عدد عناصر القائمة). أما في C، فعلى المبرمج ضمان ألا تستخدم شيفرته إلا values فهارس صالحة عند الفهرسة في الـ arrays. ونتيجةً لذلك، فإن سلوك التشغيل لـ code كالتالية تصل إلى عنصر array بما يتجاوز حدود الـ array المخصَّصة يكون غير معرّف:

```c
int array[10];   // an array of size 10 has valid indices 0 through 9

array[10] = 100;  // 10 is not a valid index into the array
```

يسعد مصرّف C بتصريف code تصل إلى مواضع array تتجاوز حدود الـ array؛ فلا يوجد فحص للحدود من المصرّف ولا عند التشغيل. ونتيجةً لذلك، قد يؤدي تشغيل هذه الـ code إلى سلوك غير متوقّع للـ program (وقد يختلف السلوك من تشغيل لآخر). وقد يؤدي إلى انهيار برنامجك، أو قد يغيّر value متغيّر آخر، أو قد لا يكون له أي أثر في سلوك برنامجك. وبعبارة أخرى، يؤدي هذا الوضع إلى خطأ برمجي قد يظهر أو لا يظهر كسلوك غير متوقّع. لذا، بصفتك مبرمج C، عليك أنت ضمان أن تشير وصولاتك إلى الـ array إلى مواضع صالحة!

### 1.5.3. Arrays and Functions (1.5.3. المصفوفات والدوال) {#_arrays_and_functions}

تتشابه دلالات تمرير الـ arrays إلى الـ functions في C مع دلالات تمرير القوائم إلى الـ functions في Python: إذ يمكن للـ function تغيير العناصر في الـ array أو القائمة الممرَّرة. وفيما يلي مثال على function تأخذ وسيطين: وسيط array `int` (`arr`)، ووسيط `int` (`size`):

```c
void print_array(int arr[], int size) {
    int i;
    for (i = 0; i < size; i++) {
        printf("%d\n", arr[i]);
    }
}
```

تخبر `[]` بعد اسم الوسيط المصرّفَ بأن type الوسيط `arr` هو **array من int**، لا `int` كما في الوسيط `size`. وسنعرض في الفصل التالي صياغة بديلة لتحديد وسائط الـ arrays. ولا تُحدَّد سعة وسيط الـ array `arr`: فـ `arr[]` تعني أنه يمكن استدعاء هذه الـ function بوسيط array بأي سعة. ولأنه لا سبيل للحصول على حجم الـ array أو سعتها من متغيّر الـ array وحده، فإن الـ functions التي تُمرَّر إليها arrays تمتلك دائماً تقريباً وسيطاً ثانياً يحدد حجم الـ array (وسيط `size` في المثال السابق).

لاستدعاء function لها وسيط array، مرّر **اسم الـ array** كوسيط. وفيما يلي مقتطف code C يحتوي على استدعاءات مثالية لـ function `print_array`:

```c
int some[5], more[10], i;

for (i = 0; i < 5; i++) {  // initialize the first 5 elements of both arrays
    some[i] = i * i;
    more[i] = some[i];
}

for (i = 5; i < 10; i++) { // initialize the last 5 elements of "more" array
    more[i] = more[i-1] + more[i-2];
}

print_array(some, 5);    // prints all 5 values of "some"
print_array(more, 10);   // prints all 10 values of "more"
print_array(more, 8);    // prints just the first 8 values of "more"
```

في C، يكافئ اسم متغيّر الـ array **base address (عنوان الأساس)** للـ array (أي موقع الذاكرة الخاص بالعنصر رقم 0 فيها). وبسبب دلالات استدعاء الـ functions *بالتمرير بالـ value* في C، فعند تمرير array إلى function، *لا* يُمرَّر كل عنصر من عناصر الـ array على حدة إلى الـ function. وبعبارة أخرى، لا تتلقى الـ function نسخة من كل عنصر من عناصر الـ array. وبدلاً من ذلك، يحصل وسيط الـ array على *value address أساس الـ array*. ويعني هذا السلوك أن تغيير function لعناصر array مُرِّرت كوسيط *سيبقى* بعد عودة الـ function. فمثلاً، تأمّل مقتطف program C هذا:

```c
void test(int a[], int size) {
    if (size > 3) {
        a[3] = 8;
    }
    size = 2; // changing parameter does NOT change argument
}

int main(void) {
    int arr[5], n = 5, i;

    for (i = 0; i < n; i++) {
        arr[i] = i;
    }

    printf("%d %d", arr[3], n);  // prints: 3 5

    test(arr, n);
    printf("%d %d", arr[3], n);  // prints: 8 5

    return 0;
}
```

يُمرَّر إلى الاستدعاء `main` للـ function `test` الوسيط `arr`، الذي قيمته address أساس array `arr` في الـ memory. ويتلقى الوسيط `a` في function test نسخة من value address الأساس هذه. وبعبارة أخرى، *يشير الوسيط `a` إلى مواقع التخزين نفسها التي تشير إليها وسيطته* `arr`. ونتيجةً لذلك، عندما تغيّر function test value مخزّنة في array `a` (`a[3] = 8`)، فإن ذلك يؤثر في الموضع المقابل في array الوسيط (أصبح `arr[3]` يساوي 8). والسبب أن value `a` هي address أساس `arr`، و value `arr` هي address أساس `arr`، لذا يشير كل من `a` و`arr` إلى الـ array نفسها (مواقع التخزين نفسها في الذاكرة)! ويعرض [الشكل 1](#FigArrayStack) محتويات المكدّس عند النقطة من التنفيذ قبل عودة function test مباشرة.

![مكدّس به إطاران: main في الأسفل وtest في الأعلى. ويملك main متغيّرين: عدد صحيح n (5) و array تحفظ الـ values 0 و1 و2 و8 و4. وتملك test قيمتين أيضاً: عدد صحيح size (2) ومعامل array arr يخزّن الـ address الأساسي للـ array في frame مكدّس main.](https://diveintosystems.org/images/dive-into-systems/c1-intro-0-arraystack.webp){#FigArrayStack} الشكل 1. محتويات المكدّس لـ function لها وسيط array

يُمرَّر إلى الوسيط `a` address أساس array الوسيط `arr`، ما يعني أن كليهما يشير إلى مجموعة مواقع التخزين نفسها في الـ memory. ونشير إلى ذلك بالسهم من `a` إلى `arr`. والـ values التي تعدّلها الـ function `test` مظللة. ولا *يغيّر* تغيير value الوسيط `size` value وسيطته المقابلة `n`، لكن تغيير value أحد العناصر التي يشير إليها `a` (مثلاً `a[3] = 8`) يؤثر في value الموضع المقابل في `arr`.

### 1.5.4. Introduction to Strings and the C String Library (1.5.4. مقدمة إلى السلاسل النصية ومكتبة سلاسل C) {#_introduction_to_strings_and_the_c_string_library}

تنفّذ Python type سلسلة نصية وتوفّر واجهة غنية لاستخدام السلاسل، لكن لا يوجد في C type سلسلة نصية مقابل. وبدلاً من ذلك، تُنفَّذ السلاسل النصية كـ arrays من values `char`. وليست كل array محارف تُستخدم كسلسلة C، لكن كل سلسلة C هي array محارف.

تذكّر أن الـ arrays في C قد تُعرَّف بحجم أكبر مما يستخدمه الـ program فعلاً. فمثلاً، رأينا سابقاً في قسم [«طرق الوصول إلى الـ array»](#_array_access_methods) أننا قد نعلن array بحجم 10 لكن نستخدم المواضع الستة الأولى فقط. ولهذا السلوك دلالات مهمة على السلاسل النصية: فلا يمكننا افتراض أن طول السلسلة النصية يساوي طول الـ array التي تخزّنها. ولهذا السبب، يجب أن تنتهي السلاسل النصية في C بـ value محرف خاص، هي **null character (المحرف الفارغ)** (`'\0'`)، للدلالة على نهاية السلسلة.

يُقال إن السلاسل النصية التي تنتهي بمحرف فارغ **null-terminated (منتهية بمحرف فارغ)**. ورغم أن جميع السلاسل النصية في C *ينبغي* أن تكون منتهية بمحرف فارغ، فإن عدم مراعاة المحارف الفارغة بشكل صحيح مصدر شائع للأخطاء لدى مبرمجي C المبتدئين. وعند استخدام السلاسل النصية، من المهم أن تضع في اعتبارك أن arrays المحارف يجب أن تُعلَن بسعة كافية لتخزين كل value محرف في السلسلة إضافة إلى المحرف الفارغ (`'\0'`). فمثلاً، لتخزين السلسلة النصية `"hi"`، تحتاج إلى array من ثلاثة محارف على الأقل (واحد لتخزين `'h'`، وواحد لتخزين `'i'`، وواحد لتخزين `'\0'`).

ولأن السلاسل النصية شائعة الاستخدام، توفّر C مكتبة سلاسل نصية تحتوي على functions للتلاعب بالسلاسل. ويجب على الـ programs التي تستخدم functions مكتبة السلاسل هذه تضمين الترويسة `string.h`.

عند طباعة value سلسلة نصية بـ `printf`، استخدم العنصر النائب `%s` في سلسلة التنسيق. وستطبع الـ function `printf` كل المحارف في وسيط الـ array حتى تصادف المحرف `'\0'`. وبالمثل، كثيراً ما تحدد functions مكتبة السلاسل نهاية سلسلة بالبحث عن المحرف `'\0'` أو تضيف المحرف `'\0'` إلى نهاية أي سلسلة تعدّلها.

وفيما يلي program مثال يستخدم السلاسل النصية و functions مكتبة السلاسل:

```c
#include <stdio.h>
#include <string.h>   // include the C string library

int main(void) {
    char str1[10];
    char str2[10];
    int len;

    str1[0] = 'h';
    str1[1] = 'i';
    str1[2] = '\0';

    len = strlen(str1);

    printf("%s %d\n", str1, len);  // prints: hi 2

    strcpy(str2, str1);     // copies the contents of str1 to str2
    printf("%s\n", str2);   // prints:  hi

    strcpy(str2, "hello");  // copy the string "hello" to str2
    len = strlen(str2);
    printf("%s has %d chars\n", str2, len);   // prints: hello has 5 chars
}
```

ترجع الـ function `strlen` في مكتبة سلاسل C عدد المحارف في وسيطها من type سلسلة نصية. ولا يُحتسب المحرف الفارغ الذي تنتهي به السلسلة جزءاً من طول السلسلة، لذا يرجع الاستدعاء `strlen(str1)` الـ value 2 (طول السلسلة `"hi"`). وتنسخ الـ function `strcpy` محرفاً واحداً في كل مرة من سلسلة مصدر (الوسيط الثاني) إلى سلسلة وجهة (الوسيط الأول) حتى تصل إلى محرف فارغ في المصدر.

لاحظ أن معظم functions مكتبة سلاسل C تتوقع أن يمرّر الاستدعاء array محارف ذات سعة كافية لتؤدي الـ function عملها. فمثلاً، لا تريد استدعاء `strcpy` بسلسلة وجهة ليست كبيرة بما يكفي لاحتواء المصدر؛ فذلك سيؤدي إلى سلوك غير معرّف في برنامجك!

تشترط functions مكتبة سلاسل C أيضاً أن تكون values السلاسل الممرَّرة إليها مكوَّنة تكويناً صحيحاً، بمحرف `'\0'` في نهايتها. وعليك أنت بصفتك مبرمج C ضمان تمرير سلاسل صالحة لتتلاعب بها functions مكتبة C. وهكذا، في الاستدعاء `strcpy` في المثال السابق، لو لم تكن سلسلة المصدر (`str1`) مهيّأة لتنتهي بمحرف `'\0'`، فستستمر `strcpy` بما يتجاوز حدود array `str1`، ما يؤدي إلى سلوك غير معرّف قد يسبب انهياره.

**تحذير**

> يستخدم المثال السابق الـ function `strcpy` بأمان. لكن بشكل عام، تشكّل `strcpy` خطراً أمنياً لأنها تفترض أن وجهتها كبيرة بما يكفي لتخزين السلسلة كاملة، وهو ما قد لا يكون صحيحاً دائماً (مثلاً، إذا جاءت السلسلة من إدخال المستخدم).
>
> اخترنا عرض `strcpy` الآن لتبسيط المقدمة إلى السلاسل النصية، لكننا نوضح بدائل أكثر أماناً في [القسم 2.6](https://diveintosystems.org/book/C2-C_depth/strings.html#_strings_and_the_string_library).

وفي الفصل التالي، نناقش [سلاسل C ومكتبة سلاسل C](https://diveintosystems.org/book/C2-C_depth/strings.html#_strings_and_the_string_library) بمزيد من التفصيل.

الـ arrays والبنى هما الطريقتان التي تدعم بهما C إنشاء مجموعات من عناصر الـ data. وتُستخدم الـ arrays لإنشاء مجموعة مرتبة من عناصر data من النوع نفسه، بينما تُستخدم **structs (البنى)** لإنشاء مجموعة من عناصر data من *أنواع مختلفة*. ويستطيع مبرمج C دمج لبنات الـ arrays والبنى بطرق مختلفة كثيرة لإنشاء أنواع وبنى data أكثر تعقيداً. يقدّم هذا القسم البنى، وفي الفصل التالي [نصف البنى بمزيد من التفصيل](https://diveintosystems.org/book/C2-C_depth/structs.html#_c_structs) و[نوضح كيف يمكن دمجها مع الـ arrays](https://diveintosystems.org/book/C2-C_depth/structs.html#_arrays_of_structs).

C ليست لغة كائنية التوجه؛ لذا لا تدعم الأصناف (classes). غير أنها تدعم تعريف الـ types البنيوية، وهي أشبه بالجزء الخاص بالـ data في الأصناف. والـ `struct` type يُستخدم لتمثيل مجموعة غير متجانسة من الـ data؛ وهو آلية لمعالجة مجموعة من الـ types المختلفة كوحدة واحدة متماسكة. وتوفّر بنى C مستوى من التجريد فوق values الـ data الفردية، بمعاملتها كنوع واحد. فمثلاً، للطالب اسم وعمر ومعدل درجات تراكمي (GPA) وسنة تخرج. ويستطيع المبرمج تعريف type `struct` جديد يجمع عناصر الـ data الأربعة هذه في متغيّر `struct student` واحد يحتوي على value اسم (من النوع `char []`، لتخزين سلسلة نصية)، و value عمر (من النوع `int`)، و value GPA (من النوع `float`)، و value سنة تخرج (من النوع `int`). ويستطيع متغيّر واحد من type البنية هذا تخزين قطع الـ data الأربع كلها لطالب معيّن؛ مثل ("Freya", 19, 3.7, 2021).

ويتضمّن تعريف أنواع `struct` واستخدامها في programs C ثلاث خطوات:

1. عرّف type `struct` جديداً يمثّل البنية.
2. أعلن متغيّرات من النوع `struct` الجديد.
3. استخدم صيغة النقطة (dot) (`.`) للوصول إلى values الحقول الفردية في المتغيّر.

### 1.6.1. Defining a Struct Type (1.6.1. تعريف نوع بنية) {#_defining_a_struct_type}

ينبغي أن يظهر تعريف type البنية *خارج أي function*، عادةً قرب أعلى ملف `.c` الخاص بالـ program. وصياغة تعريف type بنية جديد هي التالية (`struct` كلمة مفتاحية محجوزة):

```c
struct <struct_name> {
    <field 1 type> <field 1 name>;
    <field 2 type> <field 2 name>;
    <field 3 type> <field 3 name>;
    ...
};
```

وفيما يلي مثال على تعريف type `struct studentT` جديد لتخزين data الطالب:

```c
struct studentT {
    char name[64];
    int age;
    float gpa;
    int grad_yr;
};
```

يضيف تعريف البنية هذا نوعاً جديداً إلى نظام أنواع C، واسم النوع هو `struct studentT`. وتعرّف هذه البنية أربعة حقول، ويتضمن كل تعريف حقل type الحقل واسمه. ولاحظ في هذا المثال أن type الحقل `name` array محارف، [لاستخدامها كسلسلة نصية](https://diveintosystems.org/book/C1-C_intro/arrays_strings.html#_introduction_to_strings_and_the_c_string_library).

### 1.6.2. Declaring Variables of Struct Types (1.6.2. الإعلان عن متغيّرات من أنواع البنى) {#_declaring_variables_of_struct_types}

بعد تعريف النوع، يمكنك الإعلان عن متغيّرات من النوع الجديد `struct studentT`. ولاحظ أنه خلافاً للأنواع الأخرى التي صادفناها حتى الآن والتي تتألف من كلمة واحدة فقط (مثل `int` و`char` و`float`)، فإن اسم type بنيتنا الجديد يتألف من كلمتين، `struct studentT`.

```c
struct studentT student1, student2; // student1, student2 are struct studentT
```

### 1.6.3. Accessing Field Values (1.6.3. الوصول إلى قيم الحقول) {#_accessing_field_values}

للوصول إلى values الحقول في متغيّر بنية، استخدم *صيغة النقطة*:

```bash
<variable name>.<field name>
```

عند الوصول إلى البنى وحقولها، تأمّل بعناية أنواع المتغيّرات التي تستخدمها. فكثيراً ما يُدخل مبرمجو C المبتدئون أخطاءً في برامجهم بإغفال مراعاة أنواع حقول البنى. ويعرض [الجدول 1](#TabStructTypes) أنواع عدة تعبيرات تتعلق بنوع `struct studentT`.

| التعبير | type C |
| --- | --- |
| `student1` | `struct studentT` |
| `student1.age` | عدد صحيح (`int`) |
| `student1.name` | array محارف (`char []`) |
| `student1.name[3]` | محرف (`char`)، وهو النوع المخزّن في كل موضع من array name |

{#TabStructTypes}

وفيما يلي بعض الأمثلة على إسناد حقول متغيّر من type `struct studentT`:

```c
// The 'name' field is an array of characters, so we can use the 'strcpy'
// string library function to fill in the array with a string value.
strcpy(student1.name, "Kwame Salter");

// The 'age' field is an integer.
student1.age = 18 + 2;

// The 'gpa' field is a float.
student1.gpa = 3.5;

// The 'grad_yr' field is an int
student1.grad_yr = 2020;
student2.grad_yr = student1.grad_yr;
```

يوضّح [الشكل 1](#FigStudentStruct) تخطيط متغيّر `student1` في الـ memory بعد إسنادات الحقول في المثال السابق. ولا تُخزَّن في الـ memory إلا حقول متغيّر البنية (المناطق داخل الصناديق). وأسماء الحقول مكتوبة على الشكل للتوضيح، لكن بالنسبة لمصرّف C، الحقول مجرد مواقع تخزين أو **offsets (إزاحات)** من بداية memory متغيّر البنية. فمثلاً، استناداً إلى تعريف `struct studentT`، يعرف المصرّف أنه للوصول إلى الحقل المسمّى `gpa` يجب تجاوز array من 64 محرفاً (`name`) وعدد صحيح واحد (`age`). ولاحظ أن حقل `name` في الشكل يصوّر المحارف الستة الأولى فقط من array الـ 64 محرفاً.

![تخطيط memory student1: حقل name array محارف تحوي 'k' 'w' 'a' 'm' 'e' …​ وحقل age يحمل 20، وحقل gpa يخزّن 3.5، وحقل grad_yr يحوي 2020.](https://diveintosystems.org/images/dive-into-systems/c1-intro-0-studentstruct.webp){#FigStudentStruct} الشكل 1. memory المتغيّر student1 بعد إسناد كل حقل من حقوله

أنواع بنى C هي **lvalues (قيم يسارية)**، أي يمكن أن تظهر في الجانب الأيسر من عبارة إسناد. وهكذا يمكن إسناد value متغيّر بنية إلى متغيّر بنية آخر بعبارة إسناد بسيطة. وتُ*نسخ* values حقول البنية في الجانب الأيمن من عبارة الإسناد إلى values حقول البنية في الجانب الأيسر. وبعبارة أخرى، يُنسخ محتوى memory إحدى البنى إلى memory الأخرى. وفيما يلي مثال على إسناد values بنية بهذه الطريقة:

```c
student2 = student1;  // student2 gets the value of student1
                      // (student1's field values are copied to
                      //  corresponding field values of student2)

strcpy(student2.name, "Frances Allen");  // change one field value
```

يعرض [الشكل 2](#FigStructAssign) values متغيّري الطالب بعد تنفيذ عبارة الإسناد والاستدعاء `strcpy`. ولاحظ أن الشكل يصوّر حقول `name` كقيم السلاسل النصية التي تحتويها، لا كـ array المحارف الكاملة المكوّنة من 64 محرفاً.

![values البنية والإسناد: تُسند values حقول البنية على الجانب الأيمن إلى values الحقول المقابلة في البنية على الجانب الأيسر من عبارة الإسناد.](https://diveintosystems.org/images/dive-into-systems/c1-intro-1-structassign.webp){#FigStructAssign} الشكل 2. تخطيط بنيتَي student1 وstudent2 بعد تنفيذ إسناد البنية واستدعاء strcpy

توفّر C معامل `sizeof` يأخذ نوعاً ويرجع عدد الـ bytes التي يستخدمها ذلك النوع. ويمكن استخدام معامل `sizeof` على أي type من أنواع C، بما فيها أنواع البنى، لمعرفة مقدار مساحة الـ memory التي يحتاجها متغيّر من ذلك النوع. فمثلاً، يمكننا طباعة حجم type `struct studentT`:

```c
// Note: the `%lu` format placeholder specifies an unsigned long value.
printf("number of bytes in student struct: %lu\n", sizeof(struct studentT));
```

عند التشغيل، ينبغي أن يطبع هذا السطر value *لا تقل عن* 76 byte، لأن 64 محرفاً في array `name` (بايت واحد لكل `char`)، و4 bytes لحقل `int` `age`، و4 bytes لحقل `float` `gpa`، و4 bytes لحقل `int` `grad_yr`. وقد يكون العدد الدقيق للـ bytes أكبر من 76 على بعض الأجهزة.

وفيما يلي [program مثال كامل](https://diveintosystems.org/book/C1-C_intro/_attachments/studentTstruct.c) يعرّف type `struct studentT` ويوضح استخدامه:

```c
#include <stdio.h>
#include <string.h>

// Define a new type: struct studentT
// Note that struct definitions should be outside function bodies.
struct studentT {
    char name[64];
    int age;
    float gpa;
    int grad_yr;
};

int main(void) {
    struct studentT student1, student2;

    strcpy(student1.name, "Kwame Salter");  // name field is a char array
    student1.age = 18 + 2;                  // age field is an int
    student1.gpa = 3.5;                     // gpa field is a float
    student1.grad_yr = 2020;                // grad_yr field is an int

    /* Note: printf doesn't have a format placeholder for printing a
     * struct studentT (a type we defined).  Instead, we'll need to
     * individually pass each field to printf. */
    printf("name: %s age: %d gpa: %g, year: %d\n",
           student1.name, student1.age, student1.gpa, student1.grad_yr);

    /* Copy all the field values of student1 into student2. */
    student2 = student1;

    /* Make a few changes to the student2 variable. */
    strcpy(student2.name, "Frances Allen");
    student2.grad_yr = student1.grad_yr + 1;

    /* Print the fields of student2. */
    printf("name: %s age: %d gpa: %g, year: %d\n",
           student2.name, student2.age, student2.gpa, student2.grad_yr);

    /* Print the size of the struct studentT type. */
    printf("number of bytes in student struct: %lu\n", sizeof(struct studentT));

    return 0;
}
```

وعند التشغيل، يطبع هذا الـ program ما يلي:

```
name: Kwame Salter age: 20 gpa: 3.5, year: 2020
name: Frances Allen age: 20 gpa: 3.5, year: 2021
number of bytes in student struct: 76
```

الـ values اليسارية

**lvalue (القيمة اليسارية)** تعبير يمكن أن يظهر في الجانب الأيسر من عبارة إسناد. وهو تعبير يمثّل موقع تخزين في الـ memory. ومع تقديمنا أنواع مؤشّرات C وأمثلة إنشاء بنى أكثر تعقيداً تدمج arrays C والبنى والمؤشّرات، من المهم التفكير بعناية في الـ types ومراعاة أي تعبيرات C هي values يسارية صالحة (يمكن استخدامها في الجانب الأيسر من عبارة إسناد).

ومما نعرفه عن C حتى الآن، فإن المتغيّرات المفردة من الـ types الأساسية وعناصر الـ arrays والبنى كلها values يسارية. أما اسم الـ array المعلَنة ساكنةً فـ *ليس* value يسارية (لا يمكنك تغيير عنوان أساس مصفوفة معلَنة ساكنةً في الذاكرة). ويوضح مقتطف الـ code المثال التالي عبارات إسناد C صالحة وغير صالحة بناءً على حالة الـ value اليسارية لأنواع مختلفة:

```c
struct studentT {
    char name[32];
    int  age;
    float gpa;
    int  grad_yr;
};

int main(void) {
    struct studentT  student1, student2;
    int x;
    char arr[10], ch;

    x = 10;                 // Valid C: x is an lvalue
    ch = 'm';               // Valid C: ch is an lvalue
    student1.age = 18;      // Valid C: age field is an lvalue
    student2 = student1;    // Valid C: student2 is an lvalue
    arr[3] = ch;            // Valid C: arr[3] is an lvalue

    x + 1 = 8;       // Invalid C: x+1 is not an lvalue
    arr = "hello";   // Invalid C: arr is not an lvalue
                     //  cannot change base addr of statically declared array
                     //  (use strcpy to copy the string value "hello" to arr)

    student1.name = student2.name;  // Invalid C: name field is not an lvalue
                                    // (the base address of a statically
                                    //  declared array cannot be changed)
```

### 1.6.4. Passing Structs to Functions (1.6.4. تمرير البنى إلى الدوال) {#_passing_structs_to_functions}

في C، تُمرَّر وسائط جميع الـ types *بالـ value* إلى الـ functions. وبالتالي، إذا كانت لـ function وسيط من type بنية، فعند استدعائها بوسيط بنية، تُمرَّر **value** الوسيط إلى وسيطها، أي أن الوسيط يحصل على نسخة من value وسيطته. و value متغيّر البنية هي محتوى ذاكرته، ولهذا يمكننا إسناد حقول بنية لتكون مماثلة لبنية أخرى بعبارة إسناد واحدة كهذه:

```c
student2 = student1;
```

ولأن value متغيّر البنية تمثّل المحتوى الكامل لذاكرته، فإن تمرير بنية كوسيط إلى function يمنح الوسيط **نسخة** من values حقول بنية الوسيط كلها. وإذا غيّرت الـ function values حقول وسيط بنية، فإن التغييرات في values حقول الوسيط *لا أثر لها* في values الحقول المقابلة في الوسيط الأصلي. أي أن التغييرات في حقول الوسيط تعدّل فقط الـ values في مواقع memory الوسيط لتلك الحقول، لا في مواقع memory الوسيط الأصلي لتلك الحقول.

وفيما يلي [program مثال كامل](https://diveintosystems.org/book/C1-C_intro/_attachments/structfunc.c) يستخدم الـ function `checkID` التي تأخذ وسيط بنية:

```c
#include <stdio.h>
#include <string.h>

/* struct type definition: */
struct studentT {
    char name[64];
    int  age;
    float gpa;
    int  grad_yr;
};

/* function prototype (prototype: a declaration of the
 *    checkID function so that main can call it, its full
 *    definition is listed after main function in the file):
 */
int checkID(struct studentT s1, int min_age);

int main(void) {
    int can_vote;
    struct studentT student;

    strcpy(student.name, "Ruth");
    student.age = 17;
    student.gpa = 3.5;
    student.grad_yr = 2021;

    can_vote = checkID(student, 18);
    if (can_vote) {
        printf("%s is %d years old and can vote.\n",
                student.name, student.age);
    } else {
        printf("%s is only %d years old and cannot vote.\n",
                student.name, student.age);
    }

    return 0;
}

/*  check if a student is at least the min age
 *    s: a student
 *    min_age: a minimum age value to test
 *    returns: 1 if the student is min_age or older, 0 otherwise
 */
int checkID(struct studentT s, int min_age) {
    int ret = 1;  // initialize the return value to 1 (true)

    if (s.age < min_age) {
        ret = 0;  // update the return value to 0 (false)

        // let's try changing the student's age
        s.age = min_age + 1;
    }

    printf("%s is %d years old\n", s.name, s.age);

    return ret;
}
```

عندما يستدعي `main` الـ function `checkID`، تُمرَّر value بنية `student` (نسخة من محتوى ذاكرة جميع حقولها) إلى الوسيط `s`. وعندما تغيّر الـ function value حقل `age` في وسيطها، فإن ذلك *لا* يؤثر في حقل `age` في وسيطتها الأصلية (`student`). ويمكن ملاحظة هذا السلوك بتشغيل الـ program، الذي يطبع ما يلي:

```
Ruth is 19 years old
Ruth is only 17 years old and cannot vote.
```

يوضح الناتج أنه عندما تطبع `checkID` الحقل `age`، فإنه يعكس تغيير الـ function لحقل `age` في الوسيط `s`. لكن بعد عودة استدعاء الـ function، تطبع `main` الحقل `age` من `student` بالـ value نفسها التي كان عليها قبل استدعاء `checkID`. ويوضح [الشكل 3](#FigStructStack) محتويات مكدّس الاستدعاء قبل عودة الـ function `checkID` مباشرة.

![عند تمرير بنية student إلى checkID يحصل المعامل على نسخة من محتوياتها. وعند أن تعدّل checkID حقل age إلى 19 لا يسري التعديل إلا على نسختها المحلية، فيبقى حقل age في بنية student داخل main عند 17.](https://diveintosystems.org/images/dive-into-systems/c1-intro-2-structstack.webp){#FigStructStack} الشكل 3. محتويات مكدّس الاستدعاء قبل العودة من function checkID

يُعدّ فهم دلالات التمرير بالـ value لوسائط البنى مهماً بشكل خاص عندما تحتوي بنية على حقل array معلَنة ساكنةً (مثل حقل `name` في `struct studentT`). فعند تمرير بنية كهذه إلى function، يُنسخ محتوى memory وسيط البنية كاملاً، بما فيه كل عنصر array في حقل الـ array، إلى وسيطها. وإذا غيّرت الـ function محتويات array وسيط البنية، فلن *تبقى* تلك التغييرات بعد عودة الـ function. وقد يبدو هذا السلوك غريباً بالنظر إلى ما نعرفه عن [كيفية تمرير الـ arrays إلى الـ functions](https://diveintosystems.org/book/C1-C_intro/arrays_strings.html#_arrays_and_functions)، لكنه متسق مع سلوك نسخ البنى الموصوف سابقاً.

قدّمنا في هذا الفصل كثيراً من أجزاء لغة البرمجة C بمقارنتها بتراكيب لغوية مشابهة في Python، وهي لغة قد يعرفها كثير من القرّاء. فـ C تمتلك ميزات لغوية مشابهة لميزات كثير من اللغات عالية المستوى الأمرية والكائنية التوجه الأخرى، منها المتغيّرات والـ loops والعبارات الشرطية والـ functions والإدخال/الإخراج. ومن الفروق الجوهرية بين ميزات C وPython التي ناقشناها أن C تشترط الإعلان عن جميع المتغيّرات بنوع محدد قبل استخدامها، وأن arrays C وسلاسلها النصية تجريد أدنى مستوى من قوائم Python وسلاسلها النصية. وتتيح التجريدات الأدنى مستوى لمبرمج C تحكماً أكبر في كيفية وصول برنامجه إلى ذاكرته، وبالتالي تحكماً أكبر في كفاءة برنامجه.

وفي الفصل التالي، نغطي لغة البرمجة C بالتفصيل. فنعود بعمق أكبر إلى كثير من الميزات اللغوية المعروضة في هذا الفصل، ونقدّم بعض ميزات لغة C الجديدة، وأبرزها متغيّرات المؤشّرات في C ودعم التخصيص الديناميكي للـ memory.

- [جميع تمارين الفصل 1](https://diveintosystems.org/exercises/dive-into-systems-exercises-4.html)
