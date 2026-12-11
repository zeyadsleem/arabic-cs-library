---
title: "16. Appendix 1: Chapter 1 for Java Programmers (16. الملحق 1: الفصل 1 لمبرمجي Java)"
lang: ar
source: https://diveintosystems.org/book/Appendix1/index.html
---

*بالـC، بالـC، بالـC الجميلة* --"By the Beautiful Sea"، Carroll وAtteridge، 1914

**ملاحظة**

> هذا الملحق نسخة من [الفصل 1](https://diveintosystems.org/book/C1-C_intro/index.html#_by_the_c_by_the_c_by_the_beautiful_c) مكتوبة لمبرمجي Java. ومحتواه شبه مطابق للفصل 1، إلا أنه يستخدم أمثلة بلغة Java لأغراض المقارنة بدلًا من أمثلة Python المستخدمة في الفصل 1.

يقدّم هذا الملحق نظرة عامة على البرمجة بلغة C مكتوبة لطلاب لديهم بعض الخبرة في البرمجة بلغة أخرى. وقد كُتب تحديدًا لمبرمجي Java ويستخدم بعض أمثلة Java لأغراض المقارنة. غير أنه ينبغي أن يكون مفيدًا كمقدمة للبرمجة بلغة C لأي شخص لديه خبرة برمجية أساسية بأي لغة.

C لغة برمجة عالية المستوى مثل لغات أخرى قد تعرفها، مثل Python وJava وRuby وC++. وهي لغة برمجة أمرية وإجرائية، أي أن program C يُعبَّر عنه كتسلسل من الـ statements (الخطوات) لينفّذها الحاسوب، وأن programs C تُبنى كمجموعة من الـ functions (الإجراءات). ويجب أن يحتوي كل program C على function واحدة على الأقل، هي **function (الدالة)** `main`، التي تحتوي مجموعة الـ statements التي تُنفَّذ عند بدء **program (البرنامج)**.

لغة البرمجة C أقل تجريدًا من لغة الآلة في الحاسوب مقارنة ببعض اللغات الأخرى التي قد تعرفها. وهذا يعني أن C لا تدعم البرمجة الكائنية التوجه، ولا توفّر مجموعة غنية من التجريدات البرمجية عالية المستوى (مثل String وArrayList) ومجموعة كبيرة من مكتبات الفئات ليستخدمها المبرمجون، ولا تدعم جمع المهملات والاستثناءات. ونتيجة لذلك، إذا أردت استخدام بنية data مثل قاموس (dictionary) في برنامجك بلغة C، فستحتاج إلى تنفيذها بنفسك، بدلًا من مجرد استخدام بنية منفَّذة بالفعل في مكتبة فئات Java.

قد يجعل افتقار C إلى التجريدات عالية المستوى تبدو لغة برمجة أقل جذبًا للاستخدام. غير أن كونها أقل تجريدًا من الآلة الأساسية يجعل من الأسهل على المبرمج رؤية العلاقة بين code الـ program وتنفيذ الحاسوب لها وفهمها. ويحتفظ مبرمجو C بقدر أكبر من التحكم في كيفية تنفيذ برامجهم على العتاد، ويمكنهم كتابة code تعمل بكفاءة أكبر من **code (الشيفرة)** المكافئة المكتوبة باستخدام التجريدات عالية المستوى التي توفّرها لغات برمجة أخرى. وتحديدًا، يملكون تحكمًا أكبر في كيفية إدارة برامجهم للـ memory، وهو ما قد يكون له أثر كبير في الأداء. وهكذا تبقى C اللغة *بحكم الواقع* لبرمجة أنظمة الحاسوب حيث يكون التحكم منخفض المستوى والكفاءة أمرين حاسمين.

نستخدم لغة C في هذا الكتاب بسبب قدرتها على التعبير عن التحكم في الـ program وترجمتها المباشرة نسبيًا إلى لغة التجميع و code الآلة التي ينفّذها الحاسوب. ويقدّم هذا الفصل البرمجة بلغة C للقراء الملمّين بـJava، بدءًا بنظرة عامة على سمات C وعلاقتها بلغة برمجة Java. ثم يصف [الفصل 2](https://diveintosystems.org/book/C2-C_depth/index.html#_a_deeper_dive_into_c_programming) سمات C بمزيد من التفصيل.

لنبدأ بالنظر إلى program "hello world" يتضمّن مثالًا على استدعاء function من مكتبة الرياضيات. وفي [الجدول 1](#TabJavaC) نقارن نسخة C من هذا الـ program بنسخة Java. وقد توضع نسخة C في ملف اسمه `hello.c` (فاللاحقة `.c` هي الاصطلاح المتبع لملفات شيفرة C المصدرية)، بينما قد تكون نسخة Java في ملف اسمه `HelloWorld.java`.

<span class="content-anchor" id="TabJavaC"></span> **الجدول 1. مقارنة الصياغة لـ program صغير بلغة Java وأخرى بلغة C. كلا [نسخة C](https://diveintosystems.org/book/Appendix1/_attachments/hello.c) و[نسخة Java](https://diveintosystems.org/book/Appendix1/_attachments/HelloWorld.java) متاحتان للتنزيل.**

**نسخة Java ([HelloWorld.java](https://diveintosystems.org/book/Appendix1/_attachments/HelloWorld.java))**

```java
/*
    The Hello World Program in Java
 */

/* Java Math library */
import java.lang.Math;

/* define a HelloWorld class */
class HelloWorld {

  /* main method definition: */
  public static void main(String[] args){

   System.out.println("Hello World");
   System.out.println("sqrt(4) is "
         + Math.sqrt(4));
  }
}
```

**نسخة C ([hello.c](https://diveintosystems.org/book/Appendix1/_attachments/hello.c))**

```c
/*
    The Hello World Program in C
 */

/* C math and I/O libraries */
#include <math.h>
#include <stdio.h>

/* main function definition: */
int main(void) {

    printf("Hello World\n");
    printf("sqrt(4) is %f\n", sqrt(4));

    return 0;  // main returns value 0
}
```

لاحظ أن كلا نسختي هذا الـ program لهما بنية وتراكيب لغوية متشابهة، وإن كانت صياغة اللغتين مختلفة.

ومن أوجه الشبه في الصياغة:

**التعليقات:**

- تبدأ التعليقات متعددة الأسطر في Java وC بـ`/*` وتنتهي بـ`*/`، وتبدأ التعليقات أحادية السطر بـ`//`.

**الـ statements:**

- تنتهي الـ statements في C وJava بـ`;`.

**الكتل:**

- تستخدم Java وC كلتاهما `{` و`}` حول كتل الـ code المترابطة (مثل أجسام الدوال وأجسام الحلقات). ويتضمّن أسلوب البرمجة الجيد إزاحة الـ statements داخل الكتلة.

ومن الفروق الرئيسية:

**استيراد شيفرة المكتبات:**

- في Java، تُضمَّن المكتبات (تُستورد) باستخدام `import`.
- وفي C، تُضمَّن المكتبات (تُستورد) باستخدام `#include`. وتظهر جميع statements `#include` في أعلى الـ program، خارج أجسام الـ functions.

**الـ function main:**

- تعرّف Java وC كلتاهما functions `main` التي تكون أولى الـ functions المنفَّذة عند تشغيل الـ program. وفي C، تُعرَّف function `main` واحدة فقط، وتُستدعى تلقائيًا عند تنفيذ program C. وفي Java، تُنفَّذ الـ function `public static void main` للفئة المشغَّلة على JVM.
- Java لغة كائنية التوجه بالكامل، لذا يجب أن تكون كل الـ code جزءًا من فئة (`HelloWorld` في هذا المثال). وتُعرَّف الـ function `main` كـ function `public static` في الفئة `HelloWorld` (`public static void main(String[] args)`). وحسب الاصطلاح، تكون `main` function `void` في Java وتُمرَّر إليها array من سلاسل وسائط سطر الأوامر.
- C لغة أمرية وإجرائية بالكامل، ولذلك لا توجد فئات في C. ونتيجة لذلك، تُعرَّف جميع الـ functions خارج تعريفات الفئات (فلا توجد تعريفات فئات في C). وفي C، يُعرّف `int main(void){ }` الـ function `main`. وتعني `void` أنها لا تتوقع استقبال operator. وستوضّح أقسام لاحقة كيف يمكن لـ`main` أن تأخذ operators لاستقبال وسائط سطر الأوامر.
- يجب أن يحتوي program C على function اسمها `main`، ويجب أن يكون type value إرجاعها `int`. ويمكن لـ function `main` في C أن تأخذ اختياريًا معاملًا هو قائمة سلاسل، سلسلة لكل وسيط من وسائط سطر الأوامر (على غرار Java)، لكن في أبسط صورها لا تأخذ `main` أي operators. وفي الفصل 2 نعرض `main` معرّفة لتأخذ وسائط سطر الأوامر.
- وتحتوي function `main` في C على statement `return` صريحة لإرجاع value `int` (وحسب الاصطلاح، تعيد `main` القيمة `0` إذا نُفِّذت بنجاح دون أخطاء).

**الإخراج:**

- في Java، يمكن استخدام داليتي `print` و`println` من `System.out` لطباعة سلسلة. ويمكن استخدام الـ operator `+` لدمج الـ values معًا لإنشاء سلسلة أكثر تعقيدًا (مثل `"sqrt(4) is " + Math.sqrt(4)`). ويملك `System.out` أيضًا function `printf` لطباعة سلسلة تنسيق مع وسائط. وتأتي values العناصر النائبة في سلسلة التنسيق كقائمة من values الوسائط مفصولة بفواصل. فمثلًا، يمكن استبدال الاستدعاء الثاني لـ`System.out.println` في [الجدول 1](#TabJavaC) بالاستدعاء المكافئ `System.out.printf("sqrt(4) is %f%n", Math.sqrt(4)`)، حيث تُطبع value `Math.sqrt(4)` بدل العنصر النائب `%f` في سلسلة التنسيق، ويُستخدم `%n` (أو `\n`) لتحديد character سطر جديد. وتملك Java إضافةً إلى ذلك فئات يمكن استخدامها لتنسيق أنواع مختلفة من الـ values.
- وفي C، تطبع الـ function `printf` سلسلة منسّقة مثل الـ function `System.out.printf` في Java (فمثلًا، تُطبع قيمة `sqrt(4)` بدل العنصر النائب `%f` في وسيط سلسلة التنسيق، ويحدّد `\n` محرف سطر جديد). وتُستخدم الـ function `printf` لطباعة سلاسل التنسيق وقيم السلاسل البسيطة معًا (فلا توجد في C دالة منفصلة تشبه `System.out.println` في Java). كما أن function `printf` في C لا تطبع character سطر جديد تلقائيًا في النهاية. ونتيجة لذلك، يحتاج مبرمجو C إلى تحديد character سطر جديد (`\n`) صراحةً في سلسلة التنسيق عند الرغبة في سطر جديد في الإخراج.

### 16.1.1. Compiling and Running C Programs (16.1.1. ترجمة برامج C وتشغيلها) {#_compiling_and_running_c_programs}

تعمل programs Java على الآلة الظاهرية لـJava (JVM). وJVM program يعمل مباشرة على النظام الحاسوبي الأساسي. ولتشغيل program Java، يُترجم أولًا بواسطة مترجم Java (`javac`) من صورته كـ code مصدرية (`HelloWorld.java`) إلى صورة byte كود Java. فمثلًا (`$` هي مطالبة صدفة Linux):

```bash
$ javac HelloWorld.java
```

وإذا نجحت الترجمة، ينشئ `javac` ملفًا جديدًا هو `HelloWorld.class` يحتوي الترجمة إلى byte كود Java للـ program الذي يمكن لـJVM تشغيله. فمثلًا:

```bash
$ java HelloWorld
```

وJVM program في صورة يمكن تشغيلها مباشرة على النظام الأساسي (وتُسمى هذه الصورة **ملفًا تنفيذيًا ثنائيًا**) وتأخذ كمدخل فئة Java التي تشغّلها ([الشكل 1](#FigJavaExecution)). و byte كود Java قابل للنقل جدًا بمعنى أنه يمكن تشغيله على أي نظام حاسوبي فيه JVM. غير أنه بما أن byte كود Java لا يعمل مباشرة على النظام الحاسوبي الأساسي، فقد لا يعمل program Java بكفاءة مثل الـ programs التي تعمل مباشرة على النظام الأساسي.

![تنفيذ program Java بواسطة JVM.](https://diveintosystems.org/images/dive-into-systems/c16-appendix-1-0-javac.webp){#FigJavaExecution} الشكل 1. يُترجم program Java إلى byte كود Java ينفّذه JVM، وهو program تنفيذي ثنائي يعمل على النظام الأساسي (نظام التشغيل والعتاد)

ولتشغيل program C، يجب أولًا ترجمته إلى صورة يمكن للنظام الحاسوبي تنفيذها مباشرة. و**compiler (المترجم)** في C، شأنه شأن مترجم Java، program يترجم code C المصدرية إلى صورة **تنفيذية ثنائية** يمكن للنظام الحاسوبي تنفيذها مباشرة. ويتكوّن الملف التنفيذي الثنائي من سلسلة من الأصفار والآحاد بصيغة محدّدة جيدًا يستطيع الحاسوب تشغيلها؛ وخلافًا لـ byte كود Java الذي يتطلب JVM للتشغيل، يعمل الملف التنفيذي الثنائي مباشرة على النظام الأساسي.

فمثلًا، لتشغيل program C المسمّى `hello.c` على نظام Unix، يجب أولًا ترجمة code C بواسطة مترجم C (مثل [مترجم GNU C](https://gcc.gnu.org)، GCC) ينتج ملفًا تنفيذيًا ثنائيًا (يُسمّى افتراضيًا `a.out`). ثم يمكن تشغيل النسخة التنفيذية الثنائية من الـ program مباشرة على النظام ([الشكل 2](#FigCCompile)):

```bash
$ gcc hello.c
$ ./a.out
```

(لاحظ أن بعض مترجمات C قد تحتاج إلى إخبار صريح لربط مكتبة الرياضيات: `-lm`):

```bash
$ gcc hello.c -lm
```

![يُرسَل نص program C إلى مصرّف C الذي يحوّله إلى تسلسل تنفيذي من الأصفار والواحدات. ويمكن للنظام الأساسي تشغيل ذلك التسلسل.](https://diveintosystems.org/images/dive-into-systems/c16-appendix-1-1-compile.webp){#FigCCompile} الشكل 2. يبني مترجم C (gcc) code C المصدرية في ملف تنفيذي ثنائي (a.out). وينفّذ النظام الأساسي (نظام التشغيل والعتاد) ملف a.out مباشرة لتشغيل الـ program.

#### Detailed Steps (خطوات مفصّلة) {#_detailed_steps}

بشكل عام، يصف التسلسل التالي الخطوات اللازمة لتحرير program C وترجمته وتشغيله على نظام Unix:

باستخدام [محرر نصوص](https://www.cs.swarthmore.edu/help/editors.html) (مثل `vim`)، اكتب برنامجك بـ code C المصدرية واحفظه في ملف (مثل `hello.c`):

```bash
$ vim hello.c
```

ترجم المصدر إلى صورة تنفيذية، ثم شغّله. وأبسط صيغة للترجمة بـ`gcc` هي:

```bash
$ gcc <input_source_file>
```

وإذا لم تُنتج الترجمة أخطاء، ينشئ المترجم ملفًا تنفيذيًا ثنائيًا اسمه `a.out`. كما يتيح لك المترجم تحديد اسم الملف التنفيذي الثنائي المراد توليده باستخدام الراية `-o`:

```bash
$ gcc -o <output_executable_file> <input_source_file>
```

فمثلًا، يأمر هذا الأمر `gcc` بترجمة `hello.c` إلى ملف تنفيذي اسمه `hello`:

```bash
$ gcc -o hello hello.c
```

ويمكننا استدعاء الـ program التنفيذي باستخدام `./hello`:

```bash
$ ./hello
```

وأي تغييرات تُجرى على code C المصدرية (ملف `hello.c`) يجب إعادة ترجمتها بـ`gcc` لإنتاج نسخة جديدة من `hello`. وإذا اكتشف المترجم أي أخطاء أثناء الترجمة، فلن يُنشأ ملف `./hello` أو يُعاد إنشاؤه (لكن احذر، فقد تظل موجودة نسخة أقدم من الملف ناتجة عن ترجمة ناجحة سابقة).

وغالبًا ما ترغب عند الترجمة بـ`gcc` في تضمين عدة خيارات سطر أوامر. فمثلًا، تمكّن هذان الخياران تحذيرات أكثر من المترجم وتبني ملفًا تنفيذيًا ثنائيًا بمعلومات تصحيح إضافية:

```bash
$ gcc -Wall -g -o hello hello.c
```

ولأن سطر أوامر `gcc` قد يكون طويلًا، كثيرًا ما تُستخدم أداة `make` لتبسيط ترجمة programs C وتنظيف الملفات التي ينشئها `gcc`. ويُعدّ [استخدام make وكتابة Makefiles](https://www.cs.swarthmore.edu/~newhall/unixhelp/howto_makefiles.html) من المهارات المهمة التي ستطوّرها مع تراكم خبرتك في البرمجة بلغة C.

نغطي الترجمة والربط بـ code مكتبة C بمزيد من التفصيل في نهاية [الفصل 2](https://diveintosystems.org/book/C2-C_depth/advanced_libraries.html#_compilation_steps_).

### 16.1.2. Variables and C Numeric Types (16.1.2. المتغيرات والأنواع العددية في C) {#_variables_and_c_numeric_types}

مثل Java، تستخدم C الـ variables كمواقع تخزين مسمّاة لحمل **data (البيانات)**. والتفكير في **scope (نطاق)** variables الـ program و**type (نوعها)** مهم لفهم دلالات ما سيفعله برنامجك عند تشغيله. ويحدّد **نطاق** الـ variable متى يكون للـ variable معنى (أي أين ومتى يمكن استخدامه في برنامجك) ومدة حياته (أي قد يستمر طوال تشغيل البرنامج أو خلال تنشيط دالة فقط). ويحدّد **type** الـ variable نطاق الـ values التي يمكنه تمثيلها وكيفية تفسير تلك الـ values عند إجراء عمليات على بياناته.

في Java وC معًا، يجب إعلان جميع الـ variables قبل استخدامها. ولإعلان variable في C، استخدم الصيغة التالية:

```
type_name variable_name;
```

ولا يمكن أن يكون للـ variable إلا **type** واحد. وتشمل أنواع C الأساسية `char` و`int` و`float` و`double`. وحسب الاصطلاح، ينبغي إعلان variables C في بداية نطاقها (في أعلى كتلة `{ }`)، قبل أي statements C في ذلك النطاق.

وفيما يلي مقطع code C نموذجي يعرض إعلانات variables من أنواع مختلفة واستخداماتها. ونناقش الـ types والـ operators بمزيد من التفصيل بعد المثال.

varsin.c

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

### 16.1.3. C Types (16.1.3. أنواع C) {#_c_types}

وخلافًا لـJava، لا تملك C مجموعة واسعة من مكتبات الفئات التي تعرّف أنواع data معقّدة. وبدلًا من ذلك، تدعم C مجموعة صغيرة من أنواع الـ data المدمجة، وتوفّر طرقًا قليلة يمكن للمبرمجين من خلالها بناء مجموعات أساسية من الـ types (المصفوفات والبنى). ومن هذه اللبنات الأساسية، يستطيع مبرمج C بناء بنى data معقّدة.

تعرّف C مجموعة من الـ types الأساسية لتخزين الـ values العددية. وفيما يلي بعض الأمثلة على values حرفية عددية من أنواع C مختلفة:

```c
8     // the int value 8
3.4   // the double value 3.4
'h'   // the char value 'h' (its value is 104, the ASCII value of h)
```

يخزّن النوع `char` في C value عددية. غير أن المبرمجين يستخدمونه غالبًا لتخزين value character ASCII. وتُحدَّد **value (القيمة)** الحرفية للـ character في C كـ character واحد بين علامتي اقتباس مفردتين.

لا تدعم C type سلاسل (string)، لكن يمكن للمبرمجين إنشاء السلاسل من النوع `char` ومن دعم C لبناء arrays الـ values، وهو ما نناقشه في أقسام لاحقة. غير أن C تدعم طريقة للـ expression عن values السلاسل الحرفية في الـ programs: فالسلسلة الحرفية هي أي تتابع من الـ characters بين علامتي اقتباس مزدوجتين. وغالبًا ما يمرّر مبرمجو C السلاسل الحرفية كوسيط سلسلة التنسيق إلى `printf`:

```c
printf("this is a C string\n");
```

تدعم Java وC كلتاهما values نوعي السلسلة والـ character. وعادةً تكون values `char` في Java values يونيكود ذات 16 bit، بينما تكون values C characters ASCII ذات 8 bit.

وفي Java وC معًا، السلسلة و`char` نوعان مختلفان جدًا، ويُقيَّمان تقييمًا مختلفًا. ويتضح هذا الفرق بمقارنة سلسلة C حرفية تحتوي محرفًا واحدًا بـ character C حرفي. فمثلًا:

```c
'h'  // this is a char literal value   (its value is 104, the ASCII value of h)
"h"  // this is a string literal value (its value is NOT 104, it is not a char)
```

نناقش سلاسل C و variables `char` بمزيد من التفصيل في قسم [السلاسل](https://diveintosystems.org/book/C2-C_depth/strings.html#_strings_and_the_string_library) لاحقًا في هذا الفصل. وهنا سنركّز أساسًا على الـ types العددية في C.

#### C Numeric Types (الأنواع العددية في C) {#_c_numeric_types}

تدعم C عدة أنواع مختلفة لتخزين الـ values العددية. وتختلف الـ types في صيغة الـ values العددية التي تمثّلها. فمثلًا، يمثّل النوعان `float` و`double` الـ values الحقيقية، ويمثّل `int` قيمًا صحيحة موقّعة، ويمثّل `unsigned int` قيمًا صحيحة غير موقّعة. والـ values الحقيقية values موجبة أو سالبة ذات نقطة عشرية، مثل `-1.23` أو `0.0056`. وتخزّن الأعداد الصحيحة الموقّعة قيمًا صحيحة موجبة أو سالبة أو صفرًا، مثل `-333` أو `0` أو `3456`. وتخزّن الأعداد الصحيحة غير الموقّعة قيمًا صحيحة غير سالبة حصرًا، مثل `0` أو `1234`.

وتختلف الـ types العددية في C أيضًا في نطاق الـ values التي يمكنها تمثيلها ودقتها. ويعتمد نطاق الـ value أو دقتها على عدد الـ bytes المرتبطة بنوعها. ويمكن للأنواع ذات الـ bytes الأكثر أن تمثّل نطاقًا أكبر من الـ values (للأنواع الصحيحة)، أو قيمًا أعلى دقة (للأنواع الحقيقية)، مقارنة بالـ types ذات الـ bytes الأقل.

ويعرض [الجدول 2](#TabNumericCTypes) عدد bytes التخزين، ونوع الـ values العددية المخزّنة، وكيفية إعلان variable لمجموعة متنوعة من أنواع C العددية الشائعة (لاحظ أن هذه أحجام نموذجية — إذ يعتمد العدد الدقيق للبايتات على معمارية العتاد). <span class="content-anchor" id="TabNumericCTypes"></span>

| اسم النوع | الحجم المعتاد | الـ values المخزّنة | كيفية الإعلان |
| --- | --- | --- | --- |
| `char` | byte واحد | أعداد صحيحة | `char x;` |
| `short` | بايتان | أعداد صحيحة موقّعة | `short x;` |
| `int` | 4 bytes | أعداد صحيحة موقّعة | `int x;` |
| `long` | 4 أو 8 bytes | أعداد صحيحة موقّعة | `long x;` |
| `long long` | 8 bytes | أعداد صحيحة موقّعة | `long long x;` |
| `float` | 4 bytes | أعداد حقيقية موقّعة | `float x;` |
| `double` | 8 bytes | أعداد حقيقية موقّعة | `double x;` |

وتوفّر C أيضًا إصدارات *غير موقّعة* من الـ types العددية الصحيحة (`char` و`short` و`int` و`long` و`long long`). ولإعلان variable كغير موقّع، أضف الكلمة المفتاحية `unsigned` قبل اسم النوع. فمثلًا:

```c
int x;           // x is a signed int variable
unsigned int y;  // y is an unsigned int variable
```

ولا يحدّد معيار C ما إذا كان النوع `char` موقّعًا أم غير موقّع. ونتيجة لذلك، قد تنفّذ بعض التطبيقات `char` كقيم صحيحة موقّعة وتنفّذها أخرى كغير موقّعة. ومن ممارسات البرمجة الجيدة إعلان `unsigned char` صراحةً إذا أردت استخدام النسخة غير الموقّعة من variable `char`.

وقد يختلف العدد الدقيق للـ bytes لكل type من أنواع C من معمارية إلى أخرى. والأحجام في [الجدول 2](#TabNumericCTypes) هي أحجام دنيا (وشائعة) لكل type. ويمكنك طباعة الحجم الدقيق على جهاز معيّن باستخدام الـ operator `sizeof` في C، الذي يأخذ اسم type كوسيط ويُقيَّم إلى عدد الـ bytes المستخدمة لتخزين ذلك النوع. فمثلًا:

```c
printf("number of bytes in an int: %lu\n", sizeof(int));
printf("number of bytes in a short: %lu\n", sizeof(short));
```

يُقيَّم الـ operator `sizeof` إلى value long غير موقّعة، لذا استخدم في استدعاء `printf` العنصر النائب `%lu` لطباعة قيمته. وعلى معظم المعماريات ستكون مخرجات هاتين العبارتين:

```
number of bytes in an int: 4
number of bytes in a short: 2
```

#### Arithmetic Operators (المعاملات الحسابية) {#_arithmetic_operators}

تجمع الـ operators الحسابية قيمًا من الـ types العددية. ويعتمد النوع الناتج من العملية على أنواع الـ operators. فمثلًا، إذا جُمعت قيمتان `int` بـ operator حسابي، كان النوع الناتج عددًا صحيحًا أيضًا.

وتُجري C تحويلًا تلقائيًا للأنواع عندما يجمع operator بين معاملين من نوعين مختلفين. فمثلًا، إذا جُمع operator `int` بـ operator `float`، يُحوَّل الـ operator الصحيح أولًا إلى ما يكافئه من الفاصلة العائمة قبل تطبيق الـ operator، ويكون type نتيجة العملية `float`.

ويمكن استخدام الـ operators الحسابية التالية على معظم operators الـ types العددية:

الجمع (`+`) والطرح (`-`)

الضرب (`*`) والقسمة (`/`) وباقي القسمة (`%`):

ولا يمكن لـ operator باقي القسمة (`%`) أن يأخذ إلا operators من الـ types الصحيحة (`int` و`unsigned int` و`short` وهكذا).

وإذا كان كلا المعاملين من النوع `int`، ينفّذ operator القسمة (`/`) قسمة صحيحة (تكون القيمة الناتجة `int`، وتُقتطع كل ما بعد النقطة العشرية من عملية القسمة). فمثلًا، تُقيَّم `8/3` إلى `2`.

وإذا كان أحد المعاملين أو كلاهما من النوع `float` (أو `double`)، ينفّذ `/` قسمة حقيقية ويُقيَّم إلى نتيجة `float` (أو `double`). فمثلًا، تُقيَّم `8 / 3.0` إلى `2.666667` تقريبًا.

الإسناد (`=`):

```
variable = value of expression;  // e.g., x = 3 + 4;
```

الإسناد مع التحديث (`+=` و`-=` و`*=` و`/=` و`%=`):

```
variable op= expression;  // e.g., x += 3; is shorthand for x = x + 3;
```

الزيادة (`++`) والإنقاص (`--`):

```
variable++;  // e.g., x++; assigns to x the value of x + 1
```

**تحذير — الزيادة السابقة مقابل اللاحقة**

> المعاملان `++variable` و`variable++` صالحان معًا، لكن يُقيَّمان تقييمًا مختلفًا قليلًا:
>
> - `++x`: زد `x` أولًا، ثم استخدم قيمته.
> - `x++`: استخدم value `x` أولًا، ثم زدها.
>
> وفي حالات كثيرة لا يهم أيّهما تستخدم، لأن value الـ variable المزاد أو المنقوص لا تُستخدم في الـ statement. فمثلًا، هاتان العبارتان متكافئتان (وإن كانت الأولى هي الصيغة الأكثر استخدامًا لهذه العبارة):
>
> ```c
> x++;
> ++x;
> ```
>
> وفي بعض الحالات يؤثر السياق في النتيجة (عندما تكون قيمة المتغير المزاد أو المنقوص *مستخدمة* في العبارة). فمثلًا:
>
> ```c
> x = 6;
> y = ++x + 2;  // y is assigned 9: increment x first, then evaluate x + 2 (9)
>
> x = 6;
> y = x++ + 2;  // y is assigned 8: evaluate x + 2 first (8), then increment x
> ```
>
> غالبًا ما تكون الـ code مثل المثال السابق التي تستخدم تعبيرًا حسابيًا مع operator زيادة صعبة القراءة، ويسهل الخطأ فيها. ونتيجة لذلك، من الأفضل عمومًا تجنّب كتابة code كهذه؛ واكتب بدلًا منها statements منفصلة تعبّر عن الترتيب الذي تريده بالضبط. فمثلًا، إذا أردت زيادة `x` أولًا ثم إسناد `x + 1` إلى `y`، فاكتب ذلك كعبارتين منفصلتين.
>
> فبدلًا من كتابة هذا:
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

تطبع الـ function `printf` في C الـ values إلى الطرفية، وتقرأ الـ function `scanf` الـ values التي يُدخلها المستخدم. وتنتمي الدالتان `printf` و`scanf` إلى مكتبة الإدخال/الإخراج القياسية في C، التي يجب تضمينها صراحةً في أعلى أي ملف `.c` يستخدم هاتين الدالتين باستخدام `#include `. ونقدّم في هذا القسم أساسيات استخدام `printf` و`scanf` في programs C. ويناقش [قسم "الإدخال/الإخراج" في الفصل 2](https://diveintosystems.org/book/C2-C_depth/IO.html#_io_in_c) functions الإدخال والإخراج في C بمزيد من التفصيل.

### 16.2.1. printf (16.2.1. الدالة printf) {#_printf}

تشبه الـ function `printf` في C الـ function `System.out.printf` في Java إلى حد كبير، حيث يحدّد المستدعي سلسلة تنسيق للطباعة. وغالبًا ما تحتوي سلسلة التنسيق على محدّدات تنسيق، مثل characters خاصة تطبع علامات جدولة (`\t`) أو أسطرًا جديدة (`\n`)، أو عناصر نائبة للقيم في الإخراج. وتتكوّن العناصر النائبة من `%` متبوعة بحرف محدّد type (فمثلًا `%d` يمثّل عنصرًا نائبًا لقيمة صحيحة). ولكل عنصر نائب في سلسلة التنسيق، تتوقع `printf` وسيطًا إضافيًا. ويحتوي [الجدول 1](#TabCSyntaxPrinting) على program نموذجي بلغة Java وأخرى بلغة C بإخراج منسّق:

<span class="content-anchor" id="TabCSyntaxPrinting"></span> **الجدول 1. مقارنة الصياغة للطباعة في Java وC**

**نسخة Java**

```java
/* Java formatted print example */

class PrintfExample {

 public static void main(String[] args){

  System.out.printf("Name: %s, Info:\n",
                    "Vijay");
  System.out.printf("\tAge: %d\t Ht: %g\n",
                    20, 5.9);
  System.out.printf("\tYr: %d\t Dorm: %s\n",
                    3, "Alice Paul");
 }

}
```

**نسخة C**

```c
/* C printf example */

#include <stdio.h> // for printf

int main(void) {

  printf("Name: %s, Info:\n",
         "Vijay");
  printf("\tAge: %d\t Ht: %g\n",
         20, 5.9);
  printf("\tYr: %d\t Dorm: %s\n",
         3, "Alice Paul");

  return 0;
}
```

وعند التشغيل، تنتج نسختا هذا الـ program مخرجات منسّقة بشكل مطابق:

```
Name: Vijay,  Info:
	Age: 20 	 Ht: 5.9
	Year: 3 	 Dorm: Alice Paul
```

وتستخدم C عناصر التنسيق النائبة نفسها التي تستخدمها Java لتحديد أنواع مختلفة من الـ values. ويوضّح المثال السابق العناصر النائبة التالية:

```
%g:  placeholder for a float (or double) value
%d:  placeholder for a decimal value (int, short, char)
%s:  placeholder for a string value
%c:  placeholder for a char value
```

ويكون العنصر النائب `%c` مفيدًا عندما يريد المبرمج طباعة character ASCII المرتبط بترميز عددي معيّن. وهذا مقطع code C يطبع `char` بقيمته العددية (`%d`) وبترميزه كـ character (`%c`):

```c
// Example printing a char value as its decimal representation (%d)
// and as the ASCII character that its value encodes (%c)

char ch;

ch = 'A';
printf("ch value is %d which is the ASCII value of  %c\n", ch, ch);

ch = 99;
printf("ch value is %d which is the ASCII value of  %c\n", ch, ch);
```

وعند التشغيل، تبدو مخرجات الـ program هكذا:

```
ch value is 65 which is the ASCII value of  A
ch value is 99 which is the ASCII value of  c
```

### 16.2.2. scanf (16.2.2. الدالة scanf) {#_scanf}

تمثّل الـ function `scanf` في C إحدى طرق قراءة الـ values التي يُدخلها المستخدم (عبر لوحة المفاتيح) وتخزينها في variables الـ program. وقد تكون الـ function `scanf` انتقائية بعض الشيء بشأن الصيغة الدقيقة التي يُدخل بها المستخدم الـ data، ما يعني أنها ليست متينة جدًا في وجه إدخال المستخدم المشوّه. وفي [قسم "الإدخال/الإخراج" في الفصل 2](https://diveintosystems.org/book/C2-C_depth/IO.html#_io_in_c)، نناقش طرقًا أكثر متانة لقراءة values الإدخال من المستخدم. في الوقت الحالي، تذكّر أنه إذا وقع برنامجك في loop لا نهائية بسبب إدخال مستخدم مشوّه، فيمكنك دائمًا ضغط **CTRL-C** لإنهائه.

تُعالج قراءة الإدخال بشكل مختلف في Java وC: إذ تنشئ Java كائن `Scanner` جديدًا وتستخدم دواله لقراءة values من أنواع مختلفة وإعادتها، بينما تستخدم C الـ function `scanf` لقراءة values من أنواع مختلفة يحدّدها وسيط سلسلة التنسيق، وتخزينها في مواقع **memory (الذاكرة)** لـ variables الـ program (مثل `&num1`). ويعرض [الجدول 2](#TabInputJavaComparison) programs نموذجية لقراءة values إدخال المستخدم في Java وC:

<span class="content-anchor" id="TabInputJavaComparison"></span> **الجدول 2. مقارنة طرق قراءة values الإدخال في Java وC**

**نسخة Java**

```java
/* Java input example */

import java.util.Scanner;

class InputExample {

  public static void main(String[] args) {

    int num1, num2;
    Scanner in = new Scanner(System.in);

    System.out.print("Enter a number: ");
    num1 = in.nextInt();
    System.out.print("Enter another: ");
    num2 = in.nextInt();

    System.out.printf( "%d + %d = %d\n",
          num1, num2, (num1+num2) );
  }

}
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

  printf("%d + %d = %d\n",
       num1, num2, (num1+num2) );

  return 0;
}
```

وعند التشغيل، يقرأ البرنامجان قيمتين (هنا 30 و67):

```
Enter a number: 30
Enter another: 67
30 + 67 = 97
```

ومثل `printf`، تأخذ `scanf` سلسلة تنسيق تحدّد عدد الـ values المراد قراءتها وأنواعها (فمثلًا `"%d"` تحدّد قيمة `int` واحدة). وتتخطى الـ function `scanf` المسافات البيضاء البادئة واللاحقة أثناء قراءتها value عددية، لذا لا تحتاج سلسلة تنسيقها إلا إلى احتواء تتابع من العناصر النائبة للتنسيق، وعادةً بلا مسافات بيضاء أو characters تنسيق أخرى بين العناصر النائبة في سلسلة تنسيقها. وتحدّد وسائط العناصر النائبة في سلسلة التنسيق *مواقع* variables الـ program التي ستُخزَّن فيها الـ values المقروءة. وسبق اسم الـ variable بالـ operator `&` ينتج موقع ذلك الـ variable في memory الـ program — أي address الـ memory الخاص بالـ variable. ويناقش [قسم "الـ pointers" في الفصل 2](https://diveintosystems.org/book/C2-C_depth/pointers.html#_cs_pointer_variables) الـ operator `&` بمزيد من التفصيل. وفي الوقت الحالي، نستخدمه في سياق الـ function `scanf` فقط.

وهذا مثال آخر على `scanf`، حيث تحتوي سلسلة التنسيق على عنصرين نائبين لقيمتين، الأولى `int` والثانية `float`:

scanf_ex.c

```c
int x;
float pi;

// read in an int value followed by a float value ("%d%g")
// store the int value at the memory location of x (&x)
// store the float value at the memory location of pi (&pi)
scanf("%d%g", &x, &pi);
```

عند إدخال الـ data إلى program عبر `scanf`، يجب فصل values الإدخال العددية الفردية بـ character مسافة بيضاء واحد على الأقل. غير أنه بما أن `scanf` تتخطى characters المسافات البيضاء البادئة واللاحقة الإضافية (مثل المسافات وعلامات الجدولة والأسطر الجديدة)، يمكن للمستخدم إدخال values بأي مقدار من المسافات قبل كل value إدخال أو بعدها. فمثلًا، إذا أدخل المستخدم ما يلي لاستدعاء `scanf` في المثال السابق، فستقرأ `scanf` الـ value 8 وتخزّنها في الـ variable `x`، ثم تقرأ 3.14 وتخزّنها في الـ variable `pi`:

```
          8                   3.14
```

يوضّح [الجدول 1](#TabJavaIfElseComparison) أن صياغة statements `if`-`else` ودلالاتها في C وJava متماثلة.

<span class="content-anchor" id="TabJavaIfElseComparison"></span> **الجدول 1. مقارنة الصياغة لـ statements if-else في Java وC**

**نسخة Java**

```java
/* Java if-else example */

import java.util.Scanner;

class IfExample {

 public static void  main(String[] args) {

   int n1, n2;
   Scanner in = new Scanner(System.in);

   System.out.print("Enter 1st num: ");
   n1 = in.nextInt();
   System.out.print("Enter 2nd num: ");
   n2 = in.nextInt();

   if (n1 > n2) {
     System.out.printf("%d is biggest\n",n1);
     n2 = n1;
   } else {
     System.out.printf("%d is biggest\n",n2);
     n1 = n2;
   }
 }

}
```

**نسخة C**

```c
/* C if-else example */

#include <stdio.h>

int main(void) {

  int n1, n2;

  printf("Enter 1st num: ");
  scanf("%d", &n1);
  printf("Enter 2nd num: ");
  scanf("%d", &n2);

  if (n1 > n2) {
    printf("%d is biggest\n",n1);
    n2 = n1;
  } else {
    printf("%d is biggest\n",n2);
    n1 = n2;
  }

  return 0;
}
```

صياغة statements `if`-`else` في Java وC متطابقة. وفي كلتيهما، يكون الجزء `else` اختياريًا. كما تدعم Java وC التفريع متعدد الاتجاهات بربط statements `if` و`else if`. ويصف ما يلي صياغة `if`-`else` الكاملة في C:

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

### 16.3.1. Boolean Values in C (16.3.1. القيم المنطقية في C) {#_boolean_values_in_c}

لا توفّر C نوعًا منطقيًا (Boolean) بقيمتي true وfalse. وبدلًا من ذلك، تُقيَّم الـ values الصحيحة إلى **true** (صحيح) أو **false** (خطأ) عند استخدامها في الـ statements الشرطية. وعند استخدامها في الـ expressions الشرطية، فإن أي expression صحيح يكون:

- **صفرًا (0)** يُقيَّم إلى **false**
- **غير صفر (أي قيمة موجبة أو سالبة)** يُقيَّم إلى **true**

وتملك C مجموعة من الـ operators العلائقية والمنطقية للـ expressions المنطقية مطابقة للـ operators العلائقية والمنطقية في Java.

تأخذ **الـ operators العلائقية** معاملًا أو operators من النوع نفسه وتُقيَّم إلى صفر (خطأ) أو لا صفر (صحيح). ومجموعة الـ operators العلائقية هي:

- المساواة (`==`) وعدم المساواة (لا يساوي، `!=`)
- operators المقارنة: أصغر من (`<`)، وأكبر من أو يساوي (`>=`)

وفيما يلي بعض مقاطع code C تعرض أمثلة على الـ operators العلائقية:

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

وتأخذ **الـ operators المنطقية** في C معاملًا أو operators "منطقية" صحيحة وتُقيَّم إما إلى صفر (خطأ) وإما إلى لا صفر (صحيح). ومجموعة الـ operators المنطقية هي:

- النفي المنطقي (`!`)
- العطف المنطقي (`&&`): يتوقف عن التقييم عند أول expression خطأ (short-circuiting)
- الفصل المنطقي (`||`): يتوقف عن التقييم عند أول expression صحيح (short-circuiting)

ويتوقف تقييم الـ operators المنطقية **short-circuit (قصير الدائرة)** في C عن تقييم expression منطقي بمجرد أن تصبح النتيجة معروفة. فمثلًا، إذا قُيِّم الـ operator الأول في expression العطف المنطقي (`&&`) إلى خطأ، وجب أن تكون نتيجة الـ expression `&&` خطأ. ونتيجة لذلك، لا حاجة لتقييم value الـ operator الثاني، ولا تُقيَّم فعلًا.

وفيما يلي مثال على statements شرطية في C تستخدم operators منطقية (ومن الأفضل دائمًا استخدام أقواس حول التعبيرات المنطقية المعقّدة لتسهيل قراءتها):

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

### 16.3.2. Loops in C (16.3.2. الحلقات في C) {#_loops_in_c}

تملك Java وC كلتاهما دعمًا على مستوى اللغة لتكرار تسلسل من الـ code. ومثل Java، تدعم C loops `for` و`while` و`do`-`while`. وصياغة هذه الـ loops ودلالاتها متطابقة في اللغتين. وتدعم Java إضافةً إلى ذلك التكرار عبر المجموعات، وهو ما لا تدعمه C.

#### while Loops (حلقات while) {#_while_loops}

صياغة loop `while` في C وJava متطابقة، وسلوكها واحد. ويعرض [الجدول 2](#TabWhileLoop) program C نموذجيًا بـ loop `while`.

<span class="content-anchor" id="TabWhileLoop"></span> **الجدول 2. صياغة loop while في C**

**مثال على loop while بلغة C**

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

صياغة loop `while` في C هي نفسها في Java، وكلتاهما تُقيَّمان بالطريقة نفسها:

```c
while ( <boolean expression> ) {
    <true body>
}
```

وتتحقق loop `while` من الـ expression المنطقي أولًا وتنفّذ الجسم إذا كان صحيحًا. وفي الـ program المثال السابق، تُطبع value الـ variable `val` مرارًا في loop `while` حتى تصبح قيمته أكبر من value الـ variable `num`. وإذا أدخل المستخدم `10`، فسيطبع برنامجا C وJava:

```
1
2
4
8
```

وتملك Java وC أيضًا loop `do`-`while` تشبه loop `while`، لكنها تنفّذ جسم **loop (الحلقة)** أولًا ثم تتحقق من شرط وتكرر تنفيذ جسم الـ loop ما دام الشرط صحيحًا. أي أن loop `do`-`while` ستنفّذ جسم الـ loop مرة واحدة على الأقل دائمًا:

```c
do {
    <body>
} while ( <boolean expression> );
```

ولمزيد من الأمثلة على loops `while`، جرّب هذين البرنامجين:

- [whileLoop1.c](https://diveintosystems.org/book/Appendix1/_attachments/whileLoop1.c)
- [whileLoop2.c](https://diveintosystems.org/book/Appendix1/_attachments/whileLoop2.c)

#### for Loops (حلقات for) {#_for_loops}

loop `for` في C هي نفسها loop `for` في Java، وتُقيَّمان بالطريقة نفسها. وصياغة loop `for` في C (وفي Java) هي:

```c
for ( <initialization>; <boolean expression>; <step> ) {
    <body>
}
```

وقواعد تقييم loop `for` هي:

1. قيّم *التهيئة* مرة واحدة عند أول دخول إلى الـ loop.
2. قيّم *الـ expression المنطقي*. وإذا كان 0 (خطأ)، اخرج من loop `for` (أي ينتهي البرنامج من تكرار عبارات جسم الحلقة).
3. قيّم الـ statements داخل *جسم* الـ loop.
4. قيّم expression *الخطوة*.
5. كرر بدءًا من الخطوة (2).

وهذه loop `for` بسيطة لطباعة الـ values 0 و1 و2:

```c
int i;

for (i = 0; i < 3; i++) {
    printf("%d\n", i);
}
```

وتطبيق قواعد تقييم loop `for` على الـ loop السابقة يعطي تسلسل الإجراءات التالي:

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

ويعرض الـ program التالي مثالًا أعقد على loop `for` (وهو أيضًا [متاح للتنزيل](https://diveintosystems.org/book/Appendix1/_attachments/forLoop2.c)). لاحظ أنه لمجرد أن C تدعم loops `for` بقائمة statements في جزأي *التهيئة* و*الخطوة*، فمن الأفضل إبقاؤها بسيطة (يوضّح هذا المثال صياغة أعقد لحلقة `for`، لكن الحلقة ستكون أسهل قراءة وفهمًا لو بُسّطت بنقل عبارة الخطوة `j += 10` إلى نهاية جسم الحلقة والاكتفاء بعبارة خطوة واحدة هي `i += 1`).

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

وكما في Java، تتكافئ loops `for` و loops `while` في C في القوة، أي يمكن التعبير عن أي loop `while` بـ loop `for` والعكس صحيح.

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

ولأن loops `for` و`while` متساويتان في قدرة الـ expression في C، لا حاجة في اللغة إلى أكثر من بنية تكرار واحدة. غير أن loops `for` بنية لغوية أكثر طبيعية للـ loops المحدّدة (مثل التكرار عبر نطاق من القيم)، بينما loops `while` بنية لغوية أكثر طبيعية للـ loops غير المحدّدة (مثل التكرار حتى يُدخل المستخدم عددًا زوجيًا). ونتيجة لذلك، توفّر C (وJava) كلتيهما للمبرمجين.

من الفروق الرئيسية بين Java وC أن C لغة أمرية وإجرائية وJava لغة كائنية التوجه. وفي C، تُنظَّم الـ programs كـ function واحدة أو أكثر. ويجب أن يحتوي كل program C على function `main` على الأقل، لكنه غالبًا يحتوي على functions أخرى كثيرة. وفي Java، يُنظَّم الـ program كمجموعة من الكائنات المتفاعلة. وتعريفات الفئات تحدّد حالة الكائنات ودوالها، فضلًا عن التعريفات والـ functions الساكنة المرتبطة بالفئة. ولا توجد في Java functions خارج تعريفات الفئات. و program Java الذي يتكوّن من فئة واحدة بلا أعضاء data وبلا سوى functions `public static` هو الأقرب في التصميم إلى program C.

تقسّم الـ functions الـ code إلى أجزاء يمكن إدارتها وتقلّل تكرار الـ code. وقد تأخذ الـ functions صفرًا أو أكثر من **parameters (المعاملات)** كمدخل، وهي **return (تعيد)** value واحدة من type محدّد. ويحدّد **إعلان** الـ function أو **prototype (نموذجها الأولي)** اسم الـ function ونوع value إرجاعها وقائمة معاملاتها (عدد جميع المعاملات وأنواعها). ويتضمّن **تعريف** الـ function الـ code التي ستُنفَّذ عند استدعاء الـ function. ويجب إعلان جميع الـ functions في C قبل استدعائها. ويمكن فعل ذلك بإعلان نموذج أولي للـ function أو بتعريف الـ function تعريفًا كاملًا قبل استدعائها:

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

وهذا مثال على تعريف function. لاحظ أن التعليقات تصف ما تفعله الـ function، وتفاصيل كل operator (فيمَ يُستخدم وما ينبغي تمريره إليه)، وما تعيده الـ function:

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

والـ functions التي لا تعيد value ينبغي أن تحدّد type الإرجاع `void`. وهذا مثال على function `void`:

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

وكما في أي لغة برمجة تدعم الـ functions أو الإجراءات، يستدعي **function call (استدعاء الدالة)** دالةً ما، ويمرّر values وسائط محدّدة لذلك الاستدعاء. وتُستدعى الـ function باسمها وتُمرَّر إليها وسائط، بواقع وسيط لكل operator مقابل في الـ function. وفي C، يبدو استدعاء الـ function هكذا:

```javascript
// function call format:
// ---------------------
function_name(<argument list>);

// argument list format:
// ---------------------
<argument 1 expression>, <argument 2 expression>, ...,  <last argument expression>
```

وتُمرَّر وسائط functions C **passed by value (بالقيمة)**: إذ يُسنَد إلى كل operator في الـ function *value* الوسيط المقابل الذي مرّره المستدعي في استدعاء الـ function. وتعني دلالات التمرير بالـ value أن أي تغيير في value operator داخل الـ function (أي إسناد قيمة جديدة لمعامل في الدالة) *لا يظهر* للمستدعي.

وفيما يلي بعض الأمثلة على استدعاءات الدالتين `max` و`print_table` المذكورتين سابقًا:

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

وهذا مثال آخر على program كامل يعرض استدعاءً لتنفيذ مختلف قليلًا من الـ function `max` فيه statement إضافية لتغيير value معاملها (`x = y`):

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

تُظهر المخرجات التالية كيف قد يبدو تشغيلان لهذا الـ program. لاحظ الفرق في value الـ operator `x` (المطبوعة من داخل الدالة `max`) في التشغيلين. وتحديدًا، لاحظ أن تغيير value الـ operator `x` في التشغيل الثاني *لا* يؤثر في الـ variable الذي مُرّر كوسيط إلى `max` بعد عودة الاستدعاء:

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

ولأن الوسائط *تُمرَّر بالـ value* إلى الـ functions، فإن النسخة السابقة من الـ function `max` التي تغيّر إحدى values معاملاتها تتصرف تمامًا كالنسخة الأصلية من `max` التي لا تغيّرها.

### 16.4.1. The Stack (16.4.1. المكدّس) {#_the_stack}

يتتبّع **execution stack (مكدّس التنفيذ)** حالة الـ functions النشطة في الـ program. وينشئ كل استدعاء function **stack frame (إطار المكدّس)** جديدًا (يُسمّى أحيانًا **إطار تنشيط** أو **سجل تنشيط**) يحتوي values معاملاته ومتغيراته المحلية. والـ frame الموجود في قمة المكدّس هو الـ frame النشط؛ وهو يمثّل تنشيط الـ function قيد التنفيذ حاليًا، ولا تكون في النطاق إلا متغيراته المحلية ومعاملاته. وعند استدعاء function، يُنشأ لها frame مكدّس جديد (*يُدفع* إلى قمة المكدّس)، وتُخصَّص مساحة لمتغيراته المحلية ومعاملاته في الـ frame الجديد. وعند عودة function، يُزال frame مكدّسها من المكدّس (*يُسحب* من قمة المكدّس)، فيبقى frame مكدّس المستدعي في قمة المكدّس.

وبالنسبة للـ program المثال السابق، عند نقطة في تنفيذه مباشرة قبل أن تنفّذ `max` statement `return`، سيبدو مكدّس التنفيذ كما في [الشكل 1](#FigCFunctionSimple). وتذكّر أن values الوسائط التي مرّرتها `main` إلى `max` *مُمرَّرة بالـ value*، أي أن المعاملين `x` و`y` في `max` يُسنَد إليهما values الوسيطين المقابلين، `a` و`b` من الاستدعاء في `main`. ورغم أن الـ function `max` تغيّر value `x`، فإن التغيير لا يؤثر في value `a` في `main`.

![مكدّس به إطاران: main في الأسفل وmax فوقه. ويضمّ frame مكدّس main ثلاثة متغيّرات: a (11)، وb (7)، وres (غير معرّف في هذه المرحلة). وضمن frame مكدّس max ثلاثة متغيّرات أيضاً: x (11)، وy (7)، وbigger (11).](https://diveintosystems.org/images/dive-into-systems/c16-appendix-1-0-Function_simple.webp){#FigCFunctionSimple} الشكل 1. محتويات مكدّس التنفيذ مباشرة قبل العودة من الـ function max

ويتضمّن الـ program الكامل التالي دالتين ويعرض أمثلة على استدعائهما من الـ function `main`. وفي هذا الـ program، نعلن نموذجين أوليين للدالتين `max` و`print_table` فوق الـ function `main` لتتمكن `main` من الوصول إليهما رغم تعريفها أولًا. وتحتوي الـ function `main` الخطوات عالية المستوى للـ program الكامل، ويعكس تعريفها أولًا التصميم من أعلى إلى أسفل للـ program. ويتضمّن هذا المثال تعليقات تصف أجزاء الـ program المهمة للـ functions واستدعاءات الـ functions. ويمكنك أيضًا تنزيل [الـ program الكامل](https://diveintosystems.org/book/Appendix1/_attachments/function.c) وتشغيله.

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

**array (المصفوفة)** بنية في C تنشئ مجموعة مرتّبة من عناصر data من النوع نفسه وتربط هذه المجموعة بـ variable program واحد. وتعني كلمة **مرتّبة** أن كل عنصر في موضع محدّد في مجموعة الـ values (أي يوجد عنصر في الموضع 0 والموضع 1 وهكذا)، لا أن الـ values مرتّبة بالضرورة. والـ arrays إحدى آليات C الأساسية لتجميع values data متعددة والإشارة إليها باسم واحد. وتأتي الـ arrays في صور عدة، لكن الصورة الأساسية هي ***array (المصفوفة)** أحادية البعد*، وهي مفيدة لتنفيذ بنى data شبيهة بالقوائم والسلاسل في C. وتشبه arrays C فئة Array في Java إلى حد كبير.

### 16.5.1. Introduction to Arrays (16.5.1. مقدمة إلى المصفوفات) {#_introduction_to_arrays}

يمكن لـ arrays C تخزين values data متعددة من النوع *نفسه*. ونناقش في هذا الفصل الـ arrays **المعلَنة ساكنًا**، أي التي تكون سعتها الإجمالية (الحد الأقصى لعدد العناصر التي يمكن تخزينها في المصفوفة) ثابتة ومحدّدة عند إعلان variable الـ array. ونناقش في الفصل 2 [الـ arrays المخصّصة ديناميكيًا](https://diveintosystems.org/book/C2-C_depth/arrays.html#_dynamically_allocated) و[الـ arrays متعددة الأبعاد](https://diveintosystems.org/book/C2-C_depth/arrays.html#_two_dimensional_arrays).

ويعرض [الجدول 1](#TabJavaArrayComparison) نسختي Java وC من program يهيّئ مجموعة من الـ values الصحيحة ثم يطبعها. وتستخدم نسختا Java وC كلتاهما array من النوع `int` لتخزين مجموعة الـ values.

وبشكل عام، توفّر Java واجهات عالية المستوى للمبرمج تخفي كثيرًا من تفاصيل التنفيذ منخفض المستوى. أما C، في المقابل، تكشف للمبرمج تنفيذًا منخفض المستوى للـ arrays وتترك له تنفيذ الوظائف عالية المستوى. وبـ statement أخرى، تمكّن الـ arrays من تخزين الـ data منخفض المستوى دون وظائف القوائم عالية المستوى مثل `length` و`compare` و`binarySearch` وهكذا. وتوفّر Java أيضًا عدة تجريدات قوائم أعلى مستوى في فئتي `List` و`ArrayList`، وكلتاهما تدعم تغيير حجم قائمة الـ values ديناميكيًا. وفي المقابل، يعود إلى مبرمج C تنفيذ هذه الـ types من التجريدات فوق مصفوفاته ثابتة الحجم.

<span class="content-anchor" id="TabJavaArrayComparison"></span> **الجدول 1. مقارنة الصياغة للـ arrays في Java وC**

**نسخة Java**

```java
/* Example Java program using an Array */

class ArrayExample {

 public static void  main(String[] args) {

   int i, size = 0;

   // create and init array of 3 ints
   int[] small_arr = {1, 3, 5};

   // declare and create array of 10 ints
   int[] nums = new int[10];

   // set value of each element
   for (i = 0; i < 10; i++) {
      nums[i] = i;
      size++;
   }

   // set value at position 3 to 5
   nums[3] = small_arr[2];

   // print number of array elements
   System.out.printf("array size: %d\n",
        size);  // or nums.length

   // print each element of nums
   for (i = 0; i < 10; i++) {
     System.out.printf("%d\n", nums[i]);
   }

 }
}
```

**نسخة C**

```c
/* Example C program using arrays */

#include <stdio.h>

int main(void) {

  int i, size = 0;

  // declare and init array of 3 ints
  int small_arr[] = {1, 3, 5};

  // declare array of 10 ints
  int nums[10];

  // set value of each element
  for (i = 0; i < 10; i++) {
    nums[i] = i;
    size++;
  }

  // set value at position 3 to 5
  nums[3] = small_arr[2];

  // print number of array elements
  printf("array size: %d\n",
         size);

  // print each element of nums
  for (i = 0; i < 10; i++) {
    printf("%d\n", nums[i]);
  }

  return 0;
}
```

نسختا هذا الـ program بلغة C وJava شبه متطابقتين. وتحديدًا، يمكن الوصول إلى العناصر الفردية عبر **indexing (الفهرسة)**، وتبدأ values الفهرس من `0`. أي أن اللغتين تشيران إلى العنصر الأول في المجموعة بأنه العنصر في الموضع `0`.

وفي C وJava معًا، الـ arrays بنى data ثابتة السعة (على عكس البنى التي تزداد سعتها مع إضافة عناصر). وتتعلق الفروق الرئيسية بين نسختي C وJava لهذا الـ program بكيفية إعلان type الـ array وكيفية حجز مساحة لسعتها.

في Java، صياغة type الـ array هي `[]` وتُخصَّص مساحة array بسعة ما باستخدام `new []`. فمثلًا:

لـ array Java:

```java
int[] nums;          // declare nums as an array of int
nums = new int[10];  // create a new int array of capacity 10
```

وفي C، تُعلَن أنواع الـ arrays باستخدام ` []`. فمثلًا:

لـ array C:

```c
int nums[10];    // declare nums as an array of capacity 10
```

وعند إعلان variable array في C، يجب على المبرمج تحديد نوعها (نوع كل قيمة مخزّنة في المصفوفة) وسعتها الإجمالية (الحد الأقصى لعدد مواقع التخزين) كجزء من التعريف. فمثلًا:

```c
int  arr[10];  // declare an array of 10 ints
char str[20];  // declare an array of 20 chars
```

والتعريفان السابقان ينشئان متغيرًا اسمه `arr`، وهو array من values `int` بسعة إجمالية 10، ومتغيرًا آخر اسمه `str`، وهو array من values `char` بسعة إجمالية 20.

وتتيح Java وC للمبرمج أيضًا إعلان عناصر الـ array وتهيئتها في الإعلان نفسه (فمصفوفة `small_arr` في كلتا اللغتين مصفوفة بسعة 3 تخزّن القيم الصحيحة `1` و`3` و`5`):

```java
// java version:
int[]  small_arr = {1, 3, 5};
```

```c
// C version:
int  small_arr[] = {1, 3, 5};
```

ولأن الـ arrays كائنات في Java، توجد مجموعة كبيرة من functions الفئة Array يمكن استخدامها للتفاعل مع arrays Java بما يتجاوز الفهرسة البسيطة للحصول على الـ values وضبطها. ومنها functions للبحث في الـ array وإنشاء بنى data أخرى من الـ array. أما دعم الـ arrays في C فيقتصر على إنشاء مجموعة مرتّبة من عناصر من النوع نفسه، ودعم الفهرسة للوصول إلى عناصر الـ array الفردية. وأي معالجة أعلى مستوى للـ array يجب أن ينفّذها مبرمج C.

وتخزّن Java وC كلتاهما values الـ array في مواقع memory متجاورة. وتحدّد C تخطيط الـ array في memory الـ program، بينما تخفي Java بعض تفاصيل ذلك عن المبرمج. وفي C، تُخصَّص عناصر الـ array الفردية في مواقع متتالية في memory الـ program. فمثلًا، يقع موضع الـ array الثالث في الـ memory مباشرة بعد موضع الـ array الثاني ومباشرة قبل موضع الـ array الرابع. وينطبق الشيء نفسه على Java، غير أن ما يُخزَّن غالبًا في array Java مرجع كائن لا value الكائن نفسه. ونتيجة لذلك، ومع أن مراجع الكائنات لعناصر الـ array المتجاورة تُخزَّن بشكل متجاور في memory الـ program، فقد لا تُخزَّن الكائنات التي تشير إليها بشكل متجاور في الـ memory.

### 16.5.2. Array Access Methods (16.5.2. طرق الوصول إلى المصفوفات) {#_array_access_methods}

توفّر Java طرقًا متعددة للوصول إلى العناصر في مصفوفاتها. أما C فلا تدعم سوى الفهرسة كما وصفنا سابقًا. وتتراوح values الفهرس الصحيحة من 0 إلى سعة الـ array ناقص 1. وفيما يلي بعض الأمثلة:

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

يعلن هذا المثال الـ array بسعة 10 (فلها 10 عناصر)، لكنه لا يستخدم سوى العناصر الستة الأولى (فمجموعة قيمنا الحالية حجمها 6 لا 10). وكثيرًا ما يبقى بعض سعة الـ array غير مستخدم عند استخدام الـ arrays المعلَنة ساكنًا. ونتيجة لذلك، نحتاج إلى variable program آخر لتتبّع الحجم الفعلي (عدد العناصر) في الـ array (`num` في هذا المثال).

وتختلف Java وC في أساليب معالجة الأخطاء عندما يحاول program الوصول إلى فهرس غير صحيح. فترفع Java استثناء `java.lang.ArrayIndexOutOfBoundsException` إذا استُخدمت value فهرس غير صحيحة للوصول إلى عناصر في array. أما في C، فيعود إلى المبرمج ضمان أن شيفرته تستخدم values فهرس صحيحة فقط عند الفهرسة في الـ arrays. ونتيجة لذلك، فبالنسبة لـ code مثل التالية تصل إلى عنصر array يتجاوز حدود الـ array المخصّصة، يكون سلوك الـ program عند التشغيل غير معرّف:

```c
int array[10];    // an array of size 10 has valid indices 0 through 9

array[10] = 100;  // 10 is not a valid index into the array
```

يسعد مترجم C بترجمة code تصل إلى مواضع array تتجاوز حدود الـ array؛ فلا يوجد فحص للحدود من المترجم ولا عند التشغيل. ونتيجة لذلك، قد يؤدي تشغيل هذه الـ code إلى سلوك غير متوقع في الـ program (وقد يختلف السلوك من تشغيل لآخر). وقد يؤدي إلى انهيار برنامجك، أو إلى تغيير value variable آخر، أو قد لا يكون له أي أثر في سلوك برنامجك. وبـ statement أخرى، يؤدي هذا الموقف إلى خطأ برمجي قد يظهر أو لا يظهر كسلوك غير متوقع. لذا، بصفتك مبرمج C، يعود إليك ضمان أن وصولك إلى الـ array يشير إلى مواضع صحيحة!

### 16.5.3. Arrays and Functions (16.5.3. المصفوفات والدوال) {#_arrays_and_functions}

تشبه دلالات تمرير الـ arrays إلى الـ functions في C دلالات تمريرها في Java: إذ يمكن للـ function تغيير عناصر الـ array الممرَّرة. وهذا مثال على function تأخذ معاملين، هما operator array `int` (`arr`) و operator `int` (`size`):

```c
void print_array(int arr[], int size) {
    int i;
    for (i = 0; i < size; i++) {
        printf("%d\n", arr[i]);
    }
}
```

تشير `[]` بعد اسم الـ operator إلى المترجم أن type الـ operator `arr` هو **array من int**، لا `int` مثل الـ operator `size`. ونعرض في الفصل 2 صياغة بديلة لتحديد operators الـ arrays. ولا تُحدَّد سعة operator الـ array `arr`: فـ`arr[]` تعني أنه يمكن استدعاء هذه الـ function بوسيط array بأي سعة. ولأنه لا توجد طريقة لمعرفة حجم الـ array أو سعتها من variable الـ array وحده، فإن الـ functions التي تُمرَّر إليها arrays يكون لها دائمًا تقريبًا operator ثانٍ يحدّد حجم الـ array (المعامل `size` في المثال السابق).

ولاستدعاء function لها operator array، مرّر **اسم الـ array** كوسيط. وهذا مقطع code C فيه أمثلة على استدعاءات الـ function `print_array`:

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

في C، يكافئ اسم variable الـ array **base address (عنوان الأساس)** للـ array (أي موقع الذاكرة الخاص بعنصرها رقم 0). وبسبب دلالات الاستدعاء *بالـ value* في C، عندما تمرّر array إلى function، *لا* يُمرَّر كل عنصر من عناصر الـ array فرديًا إلى الـ function. وبـ statement أخرى، لا تتلقى الـ function نسخة من كل عنصر من عناصر الـ array. وبدلًا من ذلك، يحصل operator الـ array على *value الـ address الأساسي للـ array*. ويعني هذا السلوك أنه عندما تعدّل function عناصر array مُرّرت كـ operator، فإن التغييرات *ستبقى* بعد عودة الـ function. فمثلًا، تأمّل مقطع program C التالي:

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

يُمرَّر إلى استدعاء الـ function `test` في `main` الوسيط `arr`، الذي قيمته الـ address الأساسي لـ array `arr` في الـ memory. ويحصل الـ operator `a` في الـ function test على نسخة من value هذا الـ address الأساسي. وبـ statement أخرى، *يشير الـ operator `a` إلى مواقع تخزين الـ array نفسها التي يشير إليها وسيطه* `arr`. ونتيجة لذلك، عندما تغيّر function test value مخزّنة في الـ array `a` (`a[3] = 8`)، فإنها تؤثر في الموضع المقابل في array الوسيط (فأصبح `arr[3]` يساوي 8). والسبب أن value `a` هي الـ address الأساسي لـ`arr`، و value `arr` هي الـ address الأساسي لـ`arr`، لذا يشير كلٌّ من `a` و`arr` إلى الـ array نفسها (مواقع التخزين نفسها في الذاكرة)! ويعرض [الشكل 1](#FigCArrayStack) محتويات المكدّس عند نقطة في التنفيذ مباشرة قبل عودة function test.

![مكدّس به إطاران: main في الأسفل وtest في الأعلى. ويملك main متغيّرين: عدد صحيح n (5) و array تحفظ الـ values 0 و1 و2 و8 و4. وتملك test قيمتين أيضاً: عدد صحيح size (2) و operator array arr يخزّن الـ address الأساسي للـ array في frame مكدّس main.](https://diveintosystems.org/images/dive-into-systems/c16-appendix-1-0-arraystack.webp){#FigCArrayStack} الشكل 1. محتويات المكدّس لـ function لها operator array

يُمرَّر إلى الـ operator `a` value الـ address الأساسي لـ array الوسيط `arr`، ما يعني أن كليهما يشير إلى المجموعة نفسها من مواقع تخزين الـ array في الـ memory. ونشير إلى ذلك بالسهم من `a` إلى `arr`. والـ values التي تعدّلها الـ function `test` مميّزة. ولا يؤدي تغيير value الـ operator `size` إلى تغيير value وسيطه المقابل `n`، لكن تغيير value أحد العناصر التي يشير إليها `a` (مثل `a[3] = 8`) يؤثر فعلًا في value الموضع المقابل في `arr`.

### 16.5.4. Introduction to Strings and the C String Library (16.5.4. مقدمة إلى السلاسل ومكتبة سلاسل C) {#_introduction_to_strings_and_the_c_string_library}

تنفّذ Java فئة `String` وتوفّر واجهة غنية لاستخدام السلاسل. أما C فلا تعرّف type سلاسل. وبدلًا من ذلك، تُنفَّذ السلاسل كـ arrays من values `char`. وليست كل array characters تُستخدم كسلسلة C، لكن كل سلسلة C هي array characters.

تذكّر أن الـ arrays في C قد تُعرَّف بحجم أكبر مما يستخدمه الـ program في النهاية. فمثلًا، رأينا سابقًا في قسم ["طرق الوصول إلى الـ arrays"](#_array_access_methods) أننا قد نعلن array بحجم 10 لكننا لا نستخدم سوى المواضع الستة الأولى. ولهذا السلوك آثار مهمة على السلاسل: فلا يمكننا افتراض أن طول السلسلة يساوي طول الـ array التي تخزّنها. ولهذا السبب، يجب أن تنتهي السلاسل في C بـ value character خاصة، هي **null character (المحرف الصفري)** (`'\0'`)، للإشارة إلى نهاية السلسلة.

وتُوصف السلاسل التي تنتهي بـ character صفري بأنها **null-terminated (منتهية بمحرف صفري)**. ومع أنه *ينبغي* أن تكون جميع السلاسل في C منتهية بـ character صفري، فإن الفشل في مراعاة الـ characters الصفرية مراعاة صحيحة مصدر شائع للأخطاء لدى مبرمجي C المبتدئين. وعند استخدام السلاسل، من المهم أن تضع في اعتبارك أن arrays الـ characters لديك يجب أن تُعلَن بسعة تكفي لتخزين كل value character في السلسلة بالإضافة إلى الـ character الصفري (`'\0'`). فمثلًا، لتخزين السلسلة `"hi"`، تحتاج إلى array من ثلاثة characters على الأقل (واحد لتخزين `'h'` وواحد لتخزين `'i'` وواحد لتخزين `'\0'`).

ولأن السلاسل تُستخدم كثيرًا، توفّر C مكتبة سلاسل تحتوي دوالًا لمعالجة السلاسل. والـ programs التي تستخدم functions مكتبة السلاسل هذه تحتاج إلى تضمين الترويسة `string.h`.

وتوفّر مكتبة سلاسل C بعض الوظائف المشابهة لفئة `String` في Java لمعالجة values السلاسل. غير أن الـ program في C مسؤول عن ضمان أن السلاسل الممرَّرة إلى مكتبة سلاسل C سليمة التكوين (مصفوفات محارف منتهية بمحرف صفري) وأن arrays الـ characters الممرَّرة لها سعة كافية لـ function المكتبة. أما Java فتخفي هذه التفاصيل عن المبرمج، وبالتالي لا يحتاج المبرمج إلى التفكير فيها عند استخدام السلاسل في برنامجه بلغة Java.

وعند طباعة value سلسلة بـ`printf`، استخدم العنصر النائب `%s` في سلسلة التنسيق. وستطبع الـ function `printf` جميع الـ characters في وسيط الـ array حتى تصادف الـ character `'\0'`. وبالمثل، غالبًا ما تحدّد functions مكتبة السلاسل نهاية السلسلة بالبحث عن الـ character `'\0'` أو تضيف character `'\0'` إلى نهاية أي سلسلة تعدّلها.

وهذا program نموذجي يستخدم السلاسل و functions مكتبة السلاسل:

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

تعيد الـ function `strlen` في مكتبة سلاسل C عدد الـ characters في وسيطها من type سلسلة. ولا يُحتسب الـ character الصفري المنهي للسلسلة جزءًا من طول السلسلة، لذا يعيد استدعاء `strlen(str1)` الـ value 2 (طول السلسلة `"hi"`). وتنسخ الـ function `strcpy` محرفًا واحدًا في المرة من سلسلة مصدر (المعامل الثاني) إلى سلسلة هدف (المعامل الأول) حتى تصل إلى character صفري في المصدر.

لاحظ أن معظم functions مكتبة سلاسل C تتوقع أن يمرّر الاستدعاء array characters لها سعة كافية لتؤدي الـ function عملها. فمثلًا، لا تريد استدعاء `strcpy` بسلسلة هدف ليست كبيرة بما يكفي لاحتواء المصدر؛ إذ سيؤدي ذلك إلى سلوك غير معرّف في برنامجك!

كما تشترط functions مكتبة سلاسل C أن تكون values السلاسل الممرَّرة إليها سليمة التكوين، بـ character `'\0'` منهٍ. ويعود إليك بصفتك مبرمج C ضمان تمرير سلاسل صحيحة لتعالجها functions مكتبة C. وهكذا، في استدعاء `strcpy` في المثال السابق، لو لم تكن سلسلة المصدر (`str1`) مهيّأة بـ character `'\0'` منهٍ، لواصلت `strcpy` لما بعد حدود array `str1`، ما يؤدي إلى سلوك غير معرّف قد يسبب انهياره.

**تحذير**

> يستخدم المثال السابق الـ function `strcpy` استخدامًا آمنًا. لكن `strcpy` بشكل عام تشكّل خطرًا أمنيًا لأنها تفترض أن هدفها كبير بما يكفي لتخزين السلسلة كاملة، وهو ما قد لا يكون صحيحًا دائمًا (مثلًا إذا جاءت السلسلة من إدخال المستخدم).
>
> اخترنا عرض `strcpy` الآن لتبسيط المقدمة إلى السلاسل، لكننا نوضّح بدائل أكثر أمانًا في [القسم 2.6](https://diveintosystems.org/book/C2-C_depth/strings.html#_strings_and_the_string_library).

ونناقش في الفصل 2 [سلاسل C ومكتبة سلاسل C](https://diveintosystems.org/book/C2-C_depth/strings.html#_strings_and_the_string_library) بمزيد من التفصيل.

الـ arrays والبنى هما الطريقتان اللتان تدعم بهما C إنشاء مجموعات من عناصر الـ data. وتُستخدم الـ arrays لإنشاء مجموعة مرتّبة من عناصر data من النوع نفسه، بينما تُستخدم **structs (البنى)** لإنشاء مجموعة من عناصر data من أنواع *مختلفة*. ويمكن لمبرمج C دمج لبنات الـ arrays والبنى بطرق مختلفة كثيرة لإنشاء أنواع وبنى data أكثر تعقيدًا. يقدّم هذا القسم البنى، ونوضّح في الفصل 2 [البنى بمزيد من التفصيل](https://diveintosystems.org/book/C2-C_depth/structs.html#_c_structs) و[نبيّن كيف يمكن دمجها مع الـ arrays](https://diveintosystems.org/book/C2-C_depth/structs.html#_arrays_of_structs).

C ليست لغة كائنية التوجه؛ لذا لا تدعم الفئات. غير أنها تدعم تعريف أنواع بنيوية، تشبه الجزء العام من data الفئات. والـ`struct` type يُستخدم لتمثيل مجموعة غير متجانسة من الـ data؛ وهو آلية لمعاملة مجموعة من أنواع مختلفة كوحدة واحدة متماسكة. وتوفّر بنى C مستوى من التجريد فوق values الـ data الفردية، فتعاملها كنوع واحد. فمثلًا، الطالب له اسم وعمر ومعدل تراكمي (GPA) وسنة تخرّج. ويمكن للمبرمج تعريف type `struct` جديد يجمع عناصر الـ data الأربعة في variable `struct student` واحد يحتوي value اسم (من النوع `char []` لحمل سلسلة)، و value عمر (من النوع `int`)، و value GPA (من النوع `float`)، و value سنة تخرّج (من النوع `int`). ويمكن لـ variable واحد من type البنية هذا تخزين الأجزاء الأربعة كلها لطالب معيّن؛ مثلًا ("Freya"، 19، 3.7، 2021).

وتوجد ثلاث خطوات لتعريف أنواع `struct` واستخدامها في programs C:

1. عرّف type `struct` جديدًا يمثّل البنية.
2. أعلن variables من type `struct` الجديد.
3. استخدم صيغة النقطة (`.`) للوصول إلى values الحقول الفردية للـ variable.

### 16.6.1. Defining a Struct Type (16.6.1. تعريف نوع بنية) {#_defining_a_struct_type}

ينبغي أن يظهر تعريف type البنية *خارج أي function*، وعادةً قريبًا من أعلى ملف `.c` الخاص بالـ program. وصياغة تعريف type بنية جديد هي التالية (`struct` كلمة مفتاحية محجوزة):

```c
struct <struct_name> {
    <field 1 type> <field 1 name>;
    <field 2 type> <field 2 name>;
    <field 3 type> <field 3 name>;
    ...
};
```

وهذا مثال على تعريف type `struct studentT` جديد لتخزين data الطلاب:

```c
struct studentT {
    char name[64];
    int age;
    float gpa;
    int grad_yr;
};
```

يضيف تعريف البنية هذا نوعًا جديدًا إلى نظام أنواع C، واسم النوع هو `struct studentT`. وتعرّف هذه البنية أربعة حقول، ويتضمّن تعريف كل حقل type الحقل واسمه. لاحظ أن type الحقل `name` في هذا المثال array characters، [لاستخدامها كسلسلة](https://diveintosystems.org/book/Appendix1/arrays_strings.html#_introduction_to_strings_and_the_c_string_library).

### 16.6.2. Declaring Variables of Struct Types (16.6.2. إعلان متغيرات من أنواع البنى) {#_declaring_variables_of_struct_types}

بعد تعريف النوع، يمكنك إعلان variables من النوع الجديد `struct studentT`. لاحظ أنه خلافًا للأنواع الأخرى التي صادفناها حتى الآن والتي تتكوّن من كلمة واحدة فقط (مثل `int` و`char` و`float`)، فإن اسم type بنيتنا الجديد يتكوّن من كلمتين، `struct studentT`.

```c
struct studentT student1, student2; // student1, student2 are struct studentT
```

### 16.6.3. Accessing Field Values (16.6.3. الوصول إلى قيم الحقول) {#_accessing_field_values}

للوصول إلى values الحقول في variable بنية، استخدم *صيغة النقطة*:

```bash
<variable name>.<field name>
```

عند الوصول إلى البنى وحقولها، تأمّل بعناية أنواع الـ variables التي تستخدمها. فغالبًا ما يُدخل مبرمجو C المبتدئون أخطاءً في برامجهم لأنهم لا يراعون أنواع حقول البنى. ويعرض [الجدول 1](#TabCStructTypes) أنواع عدة expressions تتعلق بنوع `struct studentT` لدينا. <span class="content-anchor" id="TabCStructTypes"></span>

| الـ expression | type C |
| --- | --- |
| `student1` | `struct studentT` |
| `student1.age` | عدد صحيح (`int`) |
| `student1.name` | array characters (`char []`) |
| `student1.name[3]` | character (`char`)، النوع المخزّن في كل موضع من array name |

وفيما يلي بعض الأمثلة على إسناد حقول variable `struct studentT`:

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

ويوضّح [الشكل 1](#FigCStudentStruct) تخطيط الـ variable `student1` في الـ memory بعد إسنادات الحقول في المثال السابق. ولا تُخزَّن في الـ memory إلا حقول variable البنية (المناطق داخل الصناديق). وأسماء الحقول مُعلَّمة في الشكل للوضوح، لكن الحقول بالنسبة لمترجم C مجرد مواقع تخزين أو **offsets (إزاحات)** من بداية memory variable البنية. فمثلًا، بناءً على تعريف `struct studentT`، يعرف المترجم أنه للوصول إلى الحقل المسمّى `gpa`، يجب تجاوز array من 64 محرفًا (`name`) وعدد صحيح واحد (`age`). لاحظ أن حقل `name` في الشكل لا يعرض سوى الـ characters الستة الأولى من array الـ characters الـ64.

![تخطيط memory student1: حقل name array characters تحوي 'k' 'w' 'a' 'm' 'e' …​ وحقل age يحمل 20، وحقل gpa يخزّن 3.5، وحقل grad_yr يحوي 2020.](https://diveintosystems.org/images/dive-into-systems/c16-appendix-1-0-studentstruct.webp){#FigCStudentStruct} الشكل 1. memory الـ variable student1 بعد إسناد كل حقل من حقوله

أنواع بنى C **lvalues (قيم قابلة للإسناد)**، أي يمكن أن تظهر في الجانب الأيسر من statement إسناد. وهكذا، يمكن إسناد value variable بنية إلى variable بنية آخر بـ statement إسناد بسيطة. وتُ*نسخ* values حقول البنية في الجانب الأيمن من statement الإسناد إلى values حقول البنية في الجانب الأيسر منها. وبـ statement أخرى، تُنسخ محتويات memory بنية ما إلى memory الأخرى. وهذا مثال على إسناد values بنية بهذه الطريقة:

```c
student2 = student1;  // student2 gets the value of student1
                      // (student1's field values are copied to
                      //  corresponding field values of student2)

strcpy(student2.name, "Frances Allen");  // change one field value
```

ويعرض [الشكل 2](#FigCStructAssign) values متغيري الطالب بعد تنفيذ statement الإسناد واستدعاء `strcpy`. لاحظ أن الشكل يعرض حقلي `name` كقيمتي السلسلتين التي تحتويانها لا كـ array الـ characters الـ64 كاملة.

![values البنية والإسناد: تُسند values حقول البنية على الجانب الأيمن إلى values الحقول المقابلة في البنية على الجانب الأيسر من statement الإسناد.](https://diveintosystems.org/images/dive-into-systems/c16-appendix-1-1-structassign.webp){#FigCStructAssign} الشكل 2. تخطيط بنيتي student1 وstudent2 بعد تنفيذ إسناد البنية واستدعاء strcpy

وتوفّر C الـ operator `sizeof` الذي يأخذ نوعًا ويعيد عدد الـ bytes التي يستخدمها النوع. ويمكن استخدام الـ operator `sizeof` على أي type من أنواع C، بما فيها أنواع البنى، لمعرفة مقدار مساحة الـ memory التي يحتاجها variable من ذلك النوع. فمثلًا، يمكننا طباعة حجم type `struct studentT`:

```c
// Note: the `%lu` format placeholder specifies an unsigned long value.
printf("number of bytes in student struct: %lu\n", sizeof(struct studentT));
```

وعند التشغيل، ينبغي أن يطبع هذا السطر value *لا تقل عن* 76 byte، لأن array `name` تحتوي 64 محرفًا (بايت واحد لكل `char`)، و4 bytes لحقل `age` من النوع `int`، و4 bytes لحقل `gpa` من النوع `float`، و4 bytes لحقل `grad_yr` من النوع `int`. وقد يكون العدد الدقيق للـ bytes أكبر من 76 على بعض الأجهزة.

وهذا [program مثال كامل](https://diveintosystems.org/book/Appendix1/_attachments/studentTstruct.c) يعرّف type `struct studentT` لدينا ويوضّح استخدامه:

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

وعند التشغيل، يُخرج هذا الـ program ما يلي:

```
name: Kwame Salter age: 20 gpa: 3.5, year: 2020
name: Frances Allen age: 20 gpa: 3.5, year: 2021
number of bytes in student struct: 76
```

البنى values قابلة للإسناد (lvalues)

**lvalue (القيمة القابلة للإسناد)** expression يمكن أن يظهر في الجانب الأيسر من statement إسناد. وهو expression يمثّل موقع تخزين في الـ memory. وبينما نقدّم أنواع الـ pointers في C وأمثلة على إنشاء بنى أكثر تعقيدًا تدمج arrays C والبنى والـ pointers، من المهم التفكير بعناية في الـ types ووضع نصب العين أي expressions C صالحة كقيم قابلة للإسناد (أي يمكن استخدامها في الجانب الأيسر من عبارة إسناد).

ومن معرفتنا بـC حتى الآن، فإن الـ variables الفردية للأنواع الأساسية وعناصر الـ arrays والبنى كلها values قابلة للإسناد. أما اسم array معلَنة ساكنًا فـ*ليس* value قابلة للإسناد (فلا يمكنك تغيير العنوان الأساسي لمصفوفة معلَنة ساكنًا في الذاكرة). ويوضّح مقطع الـ code التالي statements إسناد C صالحة وغير صالحة بناءً على حالة القابلية للإسناد لدى أنواع مختلفة:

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

### 16.6.4. Passing Structs to Functions (16.6.4. تمرير البنى إلى الدوال) {#_passing_structs_to_functions}

في C، تُمرَّر وسائط جميع الـ types *بالـ value* إلى الـ functions. ولذلك، إذا كان للـ function operator من type بنية، فعند استدعائها بوسيط بنية، تُمرَّر **value** الوسيط إلى معاملها، أي يحصل الـ operator على نسخة من value وسيطه. و value variable البنية هي محتويات ذاكرته، ولهذا يمكننا إسناد حقول بنية لتطابق بنية أخرى في statement إسناد واحدة كهذه:

```c
student2 = student1;
```

ولأن value variable البنية تمثّل كامل محتويات ذاكرته، فإن تمرير بنية كوسيط إلى function يمنح الـ operator **نسخة** من values جميع حقول بنية الوسيط. وإذا غيّرت الـ function values حقول operator بنية، فإن التغييرات في values حقول الـ operator *لا أثر لها* في values الحقول المقابلة في الوسيط. أي أن التغييرات في حقول الـ operator تعدّل الـ values في مواقع memory الـ operator لتلك الحقول فقط، لا في مواقع memory الوسيط لتلك الحقول.

وهذا [program مثال كامل](https://diveintosystems.org/book/Appendix1/_attachments/structfunc.c) يستخدم الـ function `checkID` التي تأخذ operator بنية:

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

عندما تستدعي `main` الـ function `checkID`، تُمرَّر value بنية `student` (نسخة من محتويات ذاكرة جميع حقولها) إلى الـ operator `s`. وعندما تغيّر الـ function value حقل `age` في معاملها، فإنها *لا* تؤثر في حقل `age` في وسيطها (`student`). ويمكن ملاحظة هذا السلوك بتشغيل الـ program، الذي يُخرج ما يلي:

```
Ruth is 19 years old
Ruth is only 17 years old and cannot vote.
```

تُظهر المخرجات أنه عندما تطبع `checkID` الحقل `age`، فإنها تعكس تغيير الـ function في حقل `age` للـ operator `s`. غير أنه بعد عودة استدعاء الـ function، تطبع `main` الحقل `age` في `student` بالـ value نفسها التي كان عليها قبل استدعاء `checkID`. ويوضّح [الشكل 3](#FigCStructStack) محتويات مكدّس الاستدعاء مباشرة قبل عودة الـ function `checkID`.

![عند تمرير بنية student إلى checkID يحصل الـ operator على نسخة من محتوياتها. وعند أن تعدّل checkID حقل age إلى 19 لا يسري التعديل إلا على نسختها المحلية، فيبقى حقل age في بنية student داخل main عند 17.](https://diveintosystems.org/images/dive-into-systems/c16-appendix-1-2-structstack.webp){#FigCStructStack} الشكل 3. محتويات مكدّس الاستدعاء قبل العودة من الـ function checkID

وفهم دلالات التمرير بالـ value لـ operators البنى مهم بشكل خاص عندما تحتوي البنية على حقل array معلَنة ساكنًا (مثل حقل `name` في `struct studentT`). وعند تمرير بنية كهذه إلى function، تُنسخ محتويات memory وسيط البنية كاملة، بما فيها كل عنصر array في حقل الـ array، إلى معاملها. وإذا غيّرت الـ function محتويات array الـ operator البنيوي، فإن تلك التغييرات *لن* تبقى بعد عودة الـ function. وقد يبدو هذا السلوك غريبًا بالنظر إلى ما نعرفه عن [كيفية تمرير الـ arrays إلى الـ functions](https://diveintosystems.org/book/Appendix1/arrays_strings.html#_arrays_and_functions)، لكنه متسق مع سلوك نسخ البنى الذي وصفناه سابقًا.

قدّمنا في هذا الفصل أجزاء كثيرة من لغة البرمجة C بمقارنتها بتراكيب لغوية مشابهة في Java، وهي لغة قد يعرفها كثير من القراء. وتملك C سمات لغوية مشابهة لسمات كثير من لغات البرمجة الأمرية والكائنية عالية المستوى الأخرى، بما فيها الـ variables والـ loops والـ expressions الشرطية والـ functions والإدخال/الإخراج. ومن الفروق الرئيسية بين سمات C وJava التي ناقشناها أن C لغة أمرية وإجرائية وJava لغة كائنية التوجه، وأن arrays وسلاسل C تجريد أدنى مستوى من فئات array وArrayList وList وString في Java، وأن Java تملك مكتبة فئات واسعة من الـ types المعقّدة بينما C لغة أصغر بتجريدات أدنى مستوى. وتتيح التجريدات الأدنى مستوى لمبرمج C تحكمًا أكبر في كيفية وصول برنامجه إلى ذاكرته، وبالتالي تحكمًا أكبر في كفاءة برنامجه.

ونغطي في [الفصل 2](https://diveintosystems.org/book/C2-C_depth/index.html) لغة البرمجة C بالتفصيل. ونعيد النظر بعمق أكبر في سمات اللغة الكثيرة المقدَّمة في هذا الفصل، ونقدّم بعض سمات لغة C الجديدة، وأبرزها variables الـ pointers في C ودعم تخصيص الـ memory الديناميكي.

- [جميع تمارين الملحق 1/الفصل 1](https://diveintosystems.org/exercises/dive-into-systems-exercises-4.html) (تمارين الملحق 1 هي نفسها تمارين الفصل 1)
- [تمرين واحد من قسم Java إلى C في الملحق 1، القسم 1](https://diveintosystems.org/exercises/section-16_1.html)
