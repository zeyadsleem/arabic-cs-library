---
title: "2. A Deeper Dive Into C (غوص أعمق في البرمجة بلغة C)"
lang: ar
source: https://diveintosystems.org/book/C2-C_depth/index.html
---

بعد أن غطّينا كثيراً من أساسيات البرمجة بلغة C في الفصل السابق، نغوص الآن أعمق في تفاصيل C. نعود في هذا الفصل إلى كثير من موضوعات الفصل السابق، مثل الـ arrays والـ strings النصية والـ structs، ونناقشها بمزيد من التفصيل. كما نقدّم متغيّرات المؤشّرات في C والتخصيص الديناميكي للـ memory. وتوفّر **pointers (المؤشّرات)** مستوى من الإحالة غير المباشرة إلى حالة **program (البرنامج)**، ويتيح **dynamic memory allocation (التخصيص الديناميكي للذاكرة)** للـ program التكيّف مع تغيّرات الحجم واحتياجات المساحة أثناء تشغيله، فيخصّص مساحة أكبر عند الحاجة ويحرّر المساحة التي لم يعد يحتاجها. وبفهم مبرمج C كيفية استخدام متغيّرات المؤشّرات والتخصيص الديناميكي للـ memory ومتى يفعل ذلك، يستطيع تصميم programs قوية وفعّالة معاً.

نبدأ بمناقشة أجزاء memory الـ program، فهذا سيساعد في فهم كثير من الموضوعات المعروضة لاحقاً. ومع تقدّم الفصل، نغطي إدخال/إخراج الملفات في C وبعض الموضوعات المتقدمة في C، ومنها ربط المكتبات والتصريف إلى لغة التجميع.

يعرض program C التالي أمثلة على الـ functions والوسائط والمتغيّرات المحلية والعامة (حُذفت تعليقات الدوال لاختصار قائمة الشيفرة هذه):

```c
/* An example C program with local and global variables */
#include <stdio.h>

int max(int n1, int n2); /* function prototypes */
int change(int amt);

int g_x;  /* global variable: declared outside function bodies */

int main(void) {
    int x, result;   /* local variables: declared inside function bodies */

    printf("Enter a value: ");
    scanf("%d", &x);
    g_x = 10;       /* global variables can be accessed in any function */

    result = max(g_x, x);
    printf("%d is the largest of %d and %d\n", result, g_x, x);

    result = change(10);
    printf("g_x's value was %d and now is %d\n", result, g_x);

    return 0;
}

int max(int n1, int n2) {  /* function with two parameters */
    int val;    /* local variable */

    val = n1;
    if ( n2 > n1 ) {
        val = n2;
    }
    return val;
}

int change(int amt) {
    int val;

    val = g_x;  /* global variables can be accessed in any function */
    g_x += amt;
    return val;
}
```

يعرض هذا المثال متغيّرات program بنطاقات مختلفة. ويحدد **scope (نطاق)** المتغيّر متى يكون لاسمه معنى. وبعبارة أخرى، يحدد النطاق مجموعة كتل code الـ program التي يكون فيها المتغيّر مرتبطاً بموقع memory program ويمكن لـ code الـ program استخدامه.

يؤدي الإعلان عن متغيّر خارج أي جسم function إلى إنشاء **global variable (متغيّر عام)**. وتبقى المتغيّرات العامة في النطاق دائماً ويمكن لأي code في الـ program استخدامها لأنها مرتبطة دائماً بموقع memory محدد واحد. ويجب أن يكون لكل متغيّر عام اسم فريد — إذ يحدد اسمه بشكل فريد موقع تخزين محدداً في memory الـ program طوال مدة الـ program.

تكون **المتغيّرات المحلية والوسائط** في النطاق فقط داخل **function (الدالة)** المعرَّفة فيها. فمثلاً، يكون الوسيط `amt` في النطاق فقط داخل الـ function `change`. وهذا يعني أن العبارات داخل جسم الـ function `change` وحدها يمكنها الوصول إلى الوسيط `amt`، وأن نسخة من الوسيط `amt` ترتبط بموقع تخزين memory محدد فقط داخل تنفيذ نشط محدد للـ function. وتُخصَّص المساحة لتخزين value الوسيط على المكدّس عند استدعاء الـ function، وتُحرَّر من المكدّس عند عودة الـ function. وتحصل كل عملية تنشيط للـ function على ارتباطاتها الخاصة لوسائطها ومتغيّراتها المحلية. وهكذا، في استدعاءات الـ functions التعاودية، يحصل كل استدعاء (أو تنشيط) على frame مكدّس منفصل يحتوي على مساحة لوسائطه ومتغيّراته المحلية.

ولأن الوسائط والمتغيّرات المحلية في النطاق فقط داخل الـ function المعرَّفة فيها، يمكن لـ functions مختلفة استخدام الأسماء نفسها للمتغيّرات المحلية والوسائط. فمثلاً، تحتوي كل من الدالتين `change` و`max` على متغيّر محلي باسم `val`. وعندما تشير code في الـ function `max` إلى `val` فإنها تشير إلى متغيّرها المحلي `val` لا إلى المتغيّر المحلي `val` الخاص بالـ function `change` (وهو ليس في النطاق داخل الدالة `max`).

ورغم أن هناك أوقاتاً قد يلزم فيها أحياناً استخدام متغيّرات عامة في programs C، فإننا نوصي بشدة بأن *تتجنّب البرمجة بالمتغيّرات العامة كلما أمكن*. فاستخدام المتغيّرات المحلية والوسائط فقط ينتج code أكثر وحدات وأكثر عمومية وأسهل في التنقيح. كما أن وسائط الـ function ومتغيّراتها المحلية، لأنها لا تُخصَّص في memory الـ program إلا عندما تكون الـ function نشطة، قد تؤدي إلى programs أكثر كفاءة في استخدام المساحة.

عند إطلاق program جديد، يخصّص نظام التشغيل فضاء addresses الـ program الجديد. ويمثّل **address space (فضاء العناوين)** في الـ program (أو فضاء الذاكرة) مواقع التخزين لكل ما يحتاجه في تنفيذه، أي تخزين تعليماته وبياناته. ويمكن تصوّر فضاء addresses الـ program كـ array من الـ bytes القابلة للعنونة؛ ويخزّن كل address مستخدم في فضاء addresses الـ program كل instruction program أو value data أو جزءاً منها (أو بعض الحالة الإضافية اللازمة لتنفيذ البرنامج).

يُقسَّم فضاء memory الـ program إلى عدة أجزاء، يُستخدم كل منها لتخزين type مختلف من الكيانات في فضاء addresses العملية. ويوضّح [الشكل 1](#FigMemParts) أجزاء فضاء memory الـ program.

![أجزاء memory الـ program مرتَّبة في فضاء addresses الـ program. وفي الأعلى (العناوين الأقرب إلى 0) توجد مناطق لنظام التشغيل، و**code (الشيفرة)** (التعليمات)، و**data (البيانات)** (المتغيّرات العامة)، والـ heap (الذاكرة المخصَّصة ديناميكياً). وفي الطرف الآخر من فضاء الـ addresses (العنوان الأقصى)، يخزّن المكدّس المتغيّرات المحلية ومعاملات الـ functions.](https://diveintosystems.org/images/dive-into-systems/c2-depth-0-memparts.webp){#FigMemParts} الشكل 1. أجزاء فضاء addresses الـ program.

يُحجز أعلى memory الـ program لاستخدام نظام التشغيل، أما الأجزاء المتبقية فهي قابلة للاستخدام من الـ program قيد التشغيل. وتُخزَّن instructions الـ program في قسم *الـ code* (code) من **memory (الذاكرة)**. فمثلاً، يخزّن الـ program المذكور أعلاه instructions الـ functions `main` و`max` و`change` في هذه المنطقة من الـ memory.

تقع المتغيّرات المحلية والوسائط في الجزء المخصص للمكدّس (*stack*). ولأن مقدار مساحة المكدّس ينمو ويتقلص على مدار تنفيذ الـ program مع استدعاء الـ functions والعودة منها، يُخصَّص جزء المكدّس من الـ memory عادةً قرب أسفل الـ memory (عند أعلى عناوين الذاكرة) لإتاحة مساحة له للتغير. ولا توجد مساحة تخزين المكدّس للمتغيّرات المحلية والوسائط إلا عندما تكون الـ function نشطة (ضمن إطار المكدّس الخاص بتنشيط الدالة على المكدّس).

تُخزَّن المتغيّرات العامة في قسم *الـ data* (data). وخلافاً للمكدّس، لا تنمو منطقة الـ data ولا تتقلص — إذ تبقى مساحة تخزين المتغيّرات العامة طوال تشغيل الـ program.

وأخيراً، يمثّل جزء *الـ heap* (heap) من الـ memory الجزء المرتبط بالتخصيص الديناميكي للـ memory في فضاء addresses الـ program. وتقع الـ heap عادةً بعيداً عن memory المكدّس، وتنمو نحو addresses أعلى كلما خصّص الـ program قيد التشغيل مساحة أكبر ديناميكياً.

توفّر متغيّرات المؤشّرات في C مستوى من الإحالة غير المباشرة إلى الوصول إلى memory الـ program. وبفهم كيفية استخدام متغيّرات المؤشّرات، يستطيع المبرمج كتابة programs C قوية وفعّالة معاً. فمثلاً، يستطيع مبرمج C من خلال متغيّرات المؤشّرات أن:

- ينفّذ functions يمكن لوسائطها تعديل values في frame مكدّس المستدعي
- يخصّص (ويحرّر) memory الـ program ديناميكياً وقت التشغيل عندما يحتاجها الـ program
- يمرّر structs data كبيرة إلى الـ functions بكفاءة
- ينشئ structs data ديناميكية مترابطة
- يفسّر bytes memory الـ program بطرق مختلفة.

نقدّم في هذا القسم صياغة ودلالات متغيّرات المؤشّرات في C، ونقدّم أمثلة شائعة على كيفية استخدامها في programs C.

### 2.2.1. Pointer Variables (2.2.1. متغيّرات المؤشّرات) {#_pointer_variables}

يخزّن **pointer variable (متغيّر المؤشّر)** address موقع memory يمكن تخزين value من type محدد فيه. فمثلاً، يمكن لمتغيّر مؤشّر تخزين value address `int` تُخزَّن فيه **value (القيمة)** الصحيحة 12. و*يشير* متغيّر المؤشّر إلى الـ value (يرتبط بها). ويوفّر المؤشّر *مستوى من الإحالة غير المباشرة* للوصول إلى الـ values المخزّنة في الـ memory. ويوضّح [الشكل 1](#FigPointerMem) مثالاً على ما قد يبدو عليه متغيّر مؤشّر في الـ memory:

![مؤشّر اسمه "ptr" يشير إلى موقع في الـ memory يخزّن الـ value الصحيحة 12.](https://diveintosystems.org/images/dive-into-systems/c2-depth-0-ptr.webp){#FigPointerMem} الشكل 1. يخزّن متغيّر المؤشّر address موقع في الـ memory. وهنا يخزّن المؤشّر address متغيّر صحيح يحمل العدد 12.

من خلال متغيّر المؤشّر `ptr`، يمكن الوصول بشكل غير مباشر إلى الـ value (`12`) المخزّنة في موقع الـ memory الذي يشير إليه. وأكثر ما تستخدم programs C متغيّرات المؤشّرات فيه:

1. **pass by pointer (وسائط «التمرير بالمؤشّر»)**، لكتابة functions تستطيع تعديل value وسيطتها عبر وسيط مؤشّر
2. **التخصيص الديناميكي للـ memory**، لكتابة programs تخصّص (وتحرّر) مساحة أثناء تشغيل الـ program. ويُستخدم التخصيص الديناميكي للـ memory عادةً لتخصيص الـ arrays ديناميكياً. وهو مفيد عندما لا يعرف المبرمج حجم struct الـ data وقت التصريف (مثلاً، يعتمد حجم المصفوفة على إدخال المستخدم وقت التشغيل). كما يتيح تغيير حجم structs الـ data أثناء تشغيل الـ program.

#### Rules for Using Pointer Variables (قواعد استخدام متغيّرات المؤشّرات) {#_rules_for_using_pointer_variables}

تشبه قواعد استخدام متغيّرات المؤشّرات قواعد المتغيّرات العادية، إلا أنك تحتاج إلى التفكير في نوعين: type متغيّر المؤشّر، والنوع المخزّن في address الـ memory الذي يشير إليه متغيّر المؤشّر.

أولاً، **أعلن عن متغيّر مؤشّر** باستخدام `type_name *var_name`:

```c
int *ptr;   // stores the memory address of an int (ptr "points to" an int)
char *cptr; // stores the memory address of a char (cptr "points to" a char)
```

**ملاحظة — أنواع المؤشّرات**

> لاحظ أنه رغم أن `ptr` و`cptr` كلاهما مؤشّران، فإنهما يشيران إلى نوعين مختلفين:
>
> - type `ptr` هو *«مؤشّر إلى int»* (`int *`). ويمكنه الإشارة إلى موقع memory يخزّن value `int`.
> - type `cptr` هو *«مؤشّر إلى char»* (`char *`). ويمكنه الإشارة إلى موقع memory يخزّن value `char`.

بعد ذلك، **هيّئ متغيّر المؤشّر** (اجعله يشير إلى شيء ما). وتخزّن متغيّرات المؤشّرات *values addresses*. وينبغي تهيئة المؤشّر ليخزّن address موقع memory يطابق نوعه النوعَ الذي يشير إليه متغيّر المؤشّر. وإحدى طرق تهيئة المؤشّر استخدام **address operator (معامل العنوان)** (`&`) مع متغيّر للحصول على value address المتغيّر:

```c
int x;
char ch;

ptr = &x;    // ptr gets the address of x, pointer "points to" x
cptr = &ch;  // cptr gets the address of ch, pointer "points to" ch
```

![تهيئة ptr على address x وcptr على address ch (لكي يشيرا إلى x وch على التوالي).](https://diveintosystems.org/images/dive-into-systems/c2-depth-1-ptrinit.webp){#FigPointerInit} الشكل 2. يمكن للـ program تهيئة مؤشّر بإسناد address متغيّر موجود من النوع المناسب إليه.

وفيما يلي مثال على تهيئة مؤشّر غير صالحة بسبب عدم تطابق الـ types:

```c
cptr = &x;   // ERROR: cptr can hold a char memory location
             // (&x is the address of an int)
```

ورغم أن مصرّف C قد يسمح بهذا النوع من الإسناد (مع تحذير بشأن أنواع غير متوافقة)، فإن سلوك الوصول إلى `x` وتعديله عبر `cptr` لن يكون على الأرجح كما يتوقع المبرمج. وبدلاً من ذلك، ينبغي للمبرمج استخدام متغيّر `int *` للإشارة إلى موقع تخزين `int`.

ويمكن أيضاً إسناد value خاصة، هي **NULL**، إلى جميع متغيّرات المؤشّرات، وهي تمثّل عنواناً غير صالح. ورغم أنه لا ينبغي استخدام **null pointer (المؤشّر الفارغ)** (أي الذي قيمته `NULL`) أبداً للوصول إلى الـ memory، فإن الـ value `NULL` مفيدة لاختبار متغيّر مؤشّر لمعرفة ما إذا كان يشير إلى address memory صالح. أي أن مبرمجي C كثيراً ما يفحصون مؤشّراً للتأكد من أن قيمته ليست `NULL` قبل محاولة الوصول إلى موقع الـ memory الذي يشير إليه. ولضبط مؤشّر على `NULL`:

```c
ptr = NULL;
cptr = NULL;
```

![تهيئة ptr وcptr على NULL.](https://diveintosystems.org/images/dive-into-systems/c2-depth-2-ptrnull.webp){#FigPointerNull} الشكل 3. يمكن إعطاء أي مؤشّر الـ value الخاصة NULL، التي تشير إلى أنه لا يشير إلى أي address بعينه. ولا ينبغي أبداً إلغاء الإشارة إلى المؤشّرات الفارغة.

وأخيراً، **استخدم متغيّر المؤشّر**: يتبع **dereference operator (معامل إلغاء الإشارة)** (`*`) متغيّر مؤشّر إلى موقع الـ memory الذي يشير إليه ويصل إلى الـ value في ذلك الموقع:

```c
/* Assuming an integer named x has already been declared, this code sets the
   value of x to 8. */

ptr = &x;   /* initialize ptr to the address of x (ptr points to variable x) */
*ptr = 8;   /* the memory location ptr points to is assigned 8 */
```

![إلغاء الإشارة إلى ptr للوصول إلى الـ memory التي يشير إليها (وهي x التي قيمتها 8).](https://diveintosystems.org/images/dive-into-systems/c2-depth-3-ptrderef.webp){#FigPointerDeref} الشكل 4. يؤدي إلغاء الإشارة إلى مؤشّر إلى الوصول إلى الـ value التي يشير إليها المؤشّر.

#### Pointer Examples (أمثلة على المؤشّرات) {#_pointer_examples}

وفيما يلي تسلسل مثالي من عبارات C يستخدم متغيّري مؤشّر:

```c
int *ptr1, *ptr2, x, y;

x = 8;
ptr2 = &x;     // ptr2 is assigned the address of x
ptr1 = NULL;
```

![نهيئة x على 8، وptr2 على address x، وتحصل ptr1 على NULL.](https://diveintosystems.org/images/dive-into-systems/c2-depth-4-ptrs1.webp)

```c
*ptr2 = 10;     // the memory location ptr2 points to is assigned 10
y = *ptr2 + 3;  // y is assigned what ptr2 points to plus 3
```

![إلغاء الإشارة إلى ptr2 لتغيير x إلى 10 وإسناد 13 إلى y.](https://diveintosystems.org/images/dive-into-systems/c2-depth-5-ptrs2.webp)

```c
ptr1 = ptr2;   // ptr1 gets the address value stored in ptr2 (both point to x)
```

![إسناد value ptr2 إلى ptr1 (يشيران الآن كلاهما إلى الموقع نفسه).](https://diveintosystems.org/images/dive-into-systems/c2-depth-6-ptrs3.webp)

```c
*ptr1 = 100;
```

![إلغاء الإشارة إلى ptr1 وإسناد 100 إلى الـ value التي يشير إليها. ملاحظة: يغيّر هذا الإسناد الـ value التي يشير إليها كل من ptr1 وptr2، إذ يشيران كلاهما إلى الموقع نفسه.](https://diveintosystems.org/images/dive-into-systems/c2-depth-7-ptrs4.webp)

```c
ptr1 = &y;     // change ptr1's value (change what it points to)
*ptr1 = 80;
```

![إعادة تعيين ptr1 ليشير إلى address y ثم إلغاء الإشارة إليه لتغيير value y إلى 80.](https://diveintosystems.org/images/dive-into-systems/c2-depth-8-ptrs5.webp)

عند استخدام متغيّرات المؤشّرات، تأمّل بعناية أنواع المتغيّرات ذات الصلة. ويمكن أن يساعد رسم صور للـ memory (مثل المعروضة أعلاه) في فهم ما تفعله code المؤشّرات. وتشمل بعض الأخطاء الشائعة إساءة استخدام معامل إلغاء الإشارة (`*`) أو معامل الـ address (`&`). فمثلاً:

```c
ptr = 20;       // ERROR?:  this assigns ptr to point to address 20
ptr = &x;
*ptr = 20;      // CORRECT: this assigns 20 to the memory pointed to by ptr
```

وإذا ألغى برنامجك الإشارة إلى متغيّر مؤشّر لا يحتوي عنواناً صالحاً، فسينهار الـ program:

```c
ptr = NULL;
*ptr = 6;    // CRASH! program crashes with a segfault (a memory fault)

ptr = 20;
*ptr = 6;    // CRASH! segfault (20 is not a valid address)

ptr = x;
*ptr = 6;   // likely CRASH or may set some memory location with 6
            // (depends on the value of x which is used as an address value)

ptr = &x;   // This is probably what the programmer intended
*ptr = 6;
```

وتوضح هذه الـ types من الأخطاء أحد أسباب تهيئة متغيّرات المؤشّرات على `NULL`؛ إذ يمكن للـ program حينها اختبار value المؤشّر لمعرفة ما إذا كانت `NULL` قبل إلغاء الإشارة إليه:

```c
if (ptr != NULL) {
    *ptr = 6;
}
```

توفّر وسائط المؤشّرات آلية يمكن للـ functions من خلالها تعديل values الوسائط. ويستخدم نمط **التمرير بالمؤشّر** الشائع وسيط function مؤشّراً *يحصل على value address موقع تخزين ما* مرَّره المستدعي إليه. فمثلاً، يمكن للمستدعي تمرير address أحد متغيّراته المحلية. ويلغي إلغاء الإشارة إلى وسيط المؤشّر داخل الـ function إشارته، فتستطيع الـ function تعديل الـ value في موقع التخزين الذي يشير إليه.

رأينا بالفعل وظائف مشابهة مع وسائط الـ arrays، حيث يحصل وسيط function array على value address أساس **array (المصفوفة)** الممرَّرة (فيشير الوسيط إلى مجموعة عناصر المصفوفة نفسها التي تشير إليها وسيطته)، وتستطيع الـ function تعديل الـ values المخزّنة في الـ array. وبشكل عام، يمكن تطبيق الفكرة نفسها بتمرير وسائط مؤشّرات إلى functions تشير إلى مواقع الـ memory في نطاق المستدعي.

**ملاحظة — التمرير بالـ value**

> تُمرَّر جميع الوسائط في C بالـ value وتتبع دلالات التمرير بالـ value: يحصل الوسيط على نسخة من value وسيطته، ولا يؤدي تعديل value الوسيط إلى تغيير value وسيطته. وعند تمرير values الـ types الأساسية، مثل value متغيّر `int`، يحصل وسيط الـ function على نسخة من value وسيطته (قيمة `int` المحددة)، ولا يمكن لتغيير الـ value المخزّنة في الوسيط أن يغيّر الـ value المخزّنة في وسيطته.
>
> وفي نمط التمرير بالمؤشّر، لا يزال الوسيط يحصل على value وسيطته، لكن *value address* هي التي تُمرَّر. وكما في تمرير الـ types الأساسية، لن يؤدي تغيير value وسيط المؤشّر إلى تغيير value وسيطته (أي أن إسناد الوسيط ليشير إلى عنوان مختلف لن يغيّر قيمة عنوان وسيطته). غير أن الـ function، بإلغاء الإشارة إلى وسيط المؤشّر، تستطيع تغيير محتوى الـ memory الذي يشير إليه الوسيط ووسيطته معاً؛ فمن خلال وسيط مؤشّر، تستطيع الـ function تعديل متغيّر مرئي للمستدعي بعد عودة الـ function.

وفيما يلي خطوات تنفيذ function ذات وسيط تمرير بالمؤشّر واستدعائها، مع مقتطفات code مثالية توضح كل خطوة:

أعلن عن وسيط الـ function كمؤشّر إلى type المتغيّر:

```c
/* input: an int pointer that stores the address of a memory
 *        location that can store an int value (it points to an int)
 */
int change_value(int *input) {
```

عند استدعاء الـ function، مرّر address متغيّر كوسيط:

```c
int x;
change_value(&x);
```

في المثال السابق، بما أن type الوسيط هو `int *`، يجب أن يكون الـ address الممرَّر address متغيّر `int`.

وفي جسم الـ function، ألغِ الإشارة إلى وسيط المؤشّر لتغيير value الوسيطة:

```c
*input = 100;  // the location input points to (x's memory) is assigned 100
```

بعد ذلك، لنفحص [برنامجاً مثالياً أكبر](https://diveintosystems.org/book/C2-C_depth/_attachments/passbypointer.c):

```c
#include <stdio.h>

int change_value(int *input);

int main(void) {
    int x;
    int y;

    x = 30;
    y = change_value(&x);
    printf("x: %d y: %d\n", x, y);  // prints x: 100 y: 30

    return 0;
}

/*
 * changes the value of the argument
 *     input: a pointer to the value to change
 *     returns: the original value of the argument
 */
int change_value(int *input) {
    int val;

    val = *input; /* val gets the value input points to */

    if (val < 100) {
        *input = 100;  /* the value input points to gets 100 */
    } else {
        *input =  val * 2;
    }

    return val;
}
```

وعند التشغيل يكون الناتج:

```
x: 100 y: 30
```

يعرض [الشكل 1](#FigPassPointer) كيف يبدو مكدّس الاستدعاء قبل تنفيذ الإرجاع في `change_value`.

![يُخزّن معامل الإدخال في change_value address المتغيّر 'x' في main.](https://diveintosystems.org/images/dive-into-systems/c2-depth-0-passbypointer.webp){#FigPassPointer} الشكل 1. لقطة لمكدّس الاستدعاء قبل العودة من change_value.

يحصل وسيط الإدخال على نسخة من value وسيطته (عنوان `x`). و value `x` هي 30 عند إجراء استدعاء الـ function. وداخل الـ function `change_value`، يُلغى الإشارة إلى الوسيط لإسناد الـ value 100 إلى موقع الـ memory الذي يشير إليه الوسيط (`*input = 100;`، أي «الموقع الذي يشير إليه `input` يحصل على القيمة 100»). ولأن الوسيط يخزّن address متغيّر محلي في frame مكدّس الـ function `main`، يمكن تغيير الـ value المخزّنة في المتغيّر المحلي للمستدعي من خلال إلغاء الإشارة إلى الوسيط. وعند عودة الـ function، تعكس value الوسيطة التغيير الذي أُجري عليها عبر وسيط المؤشّر (تغيّرت قيمة `x` في `main` إلى 100 بفعل الدالة `change_value` عبر وسيطها `input`).

وبالإضافة إلى وسائط التمرير بالمؤشّر، تستخدم الـ programs عادةً متغيّرات المؤشّرات لتخصيص الـ memory ديناميكياً. ويتيح **التخصيص الديناميكي للـ memory** لـ program C طلب مزيد من الـ memory أثناء تشغيله، ويخزّن متغيّر مؤشّر address المساحة المخصَّصة ديناميكياً. وكثيراً ما تخصّص الـ programs الـ memory ديناميكياً لملاءمة حجم array لتشغيل معيّن.

يمنح التخصيص الديناميكي للـ memory مرونة للـ programs التي:

- لا تعرف حجم الـ arrays أو structs الـ data الأخرى حتى وقت التشغيل (مثلاً، يعتمد الحجم على إدخال المستخدم)
- تحتاج إلى إتاحة مجموعة متنوعة من أحجام الإدخال (لا مجرد حجم حتى سعة ثابتة)
- تريد تخصيص الحجم اللازم بالضبط لبنى الـ data في تنفيذ بعينه (دون إهدار السعة)
- تنمو أو تتقلص أحجام الـ memory المخصَّصة مع تشغيل الـ program، فتخصّص مساحة أكبر عند الحاجة وتحرّر المساحة عندما لا تعود مطلوبة.

### 2.4.1. Heap Memory (2.4.1. ذاكرة الكومة) {#_heap_memory}

لكل byte من الـ memory في فضاء memory الـ program address مرتبط به. وكل ما يحتاجه الـ program ليعمل موجود في فضاء ذاكرته، وتقيم أنواع مختلفة من الكيانات في أجزاء مختلفة من فضاء memory الـ program. فمثلاً، تحتوي منطقة *الـ code* على instructions الـ program، وتقيم المتغيّرات العامة في منطقة *الـ data*، وتشغل المتغيّرات المحلية والوسائط *المكدّس*، وتأتي الـ memory المخصَّصة ديناميكياً من *الـ heap*. ولأن المكدّس والـ heap ينموان وقت التشغيل (مع استدعاء الدوال وعودتها ومع تخصيص الذاكرة الديناميكية وتحريرها)، فإنهما يكونان عادةً متباعدين في فضاء addresses الـ program لإتاحة مقدار كبير من المساحة لكل منهما لينمو فيه مع تشغيل الـ program.

تشغل الـ memory المخصَّصة ديناميكياً [منطقة memory **الـ heap**](https://diveintosystems.org/book/C2-C_depth/scope_memory.html#_memoryparts) من فضاء addresses الـ program. وعندما يطلب program memory ديناميكياً وقت التشغيل، توفّر الـ heap قطعة memory يجب إسناد عنوانها إلى متغيّر مؤشّر.

يوضّح [الشكل 1](#FigProgramMemory) أجزاء memory program قيد التشغيل مع مثال على متغيّر مؤشّر (`ptr`) على المكدّس يخزّن address memory heap مخصَّصة ديناميكياً (أي يشير إلى ذاكرة الكومة).

![أجزاء memory الـ program التي تُظهر متغيّراً على المكدّس يشير إلى memory heap مخصَّصة ديناميكياً.](https://diveintosystems.org/images/dive-into-systems/c2-depth-0-program_memory.webp){#FigProgramMemory} الشكل 1. مؤشّر على المكدّس يشير إلى كتلة memory خُصِّصت من الـ heap.

من المهم تذكّر أن memory الـ heap memory مجهولة، حيث تعني «مجهولة» أن الـ addresses في الـ heap ليست مرتبطة بأسماء متغيّرات. فالإعلان عن متغيّر program مسمّى يخصّصه على المكدّس أو في جزء الـ data من memory الـ program. ويمكن لمتغيّر مؤشّر محلي أو عام تخزين address موقع memory heap مجهول (مثلاً، يمكن لمتغيّر مؤشّر محلي على المكدّس أن يشير إلى ذاكرة الكومة)، ويمكّن إلغاء الإشارة إلى مؤشّر كهذا الـ program من تخزين data في الـ heap.

### 2.4.2. malloc وfree {#_malloc_and_free}

**malloc** و**free** دالتان في مكتبة C القياسية (`stdlib`) يمكن للـ program استدعاؤهما لتخصيص الـ memory في **الـ heap** وتحريرها. ويجب على program C تخصيص memory الـ heap صراحةً (بـ malloc) وتحريرها (بـ free).

لتخصيص memory heap، استدعِ `malloc` ومرّر العدد الكلي لـ bytes memory الـ heap المتجاورة المطلوب تخصيصها. واستخدم **معامل `sizeof`** لحساب عدد الـ bytes المطلوب طلبه. فمثلاً، لتخصيص مساحة على الـ heap لتخزين عدد صحيح واحد، يمكن للـ program استدعاء:

```c
// Determine the size of an integer and allocate that much heap space.
malloc(sizeof(int));
```

تُرجع الـ function `malloc` address أساس memory الـ heap المخصَّصة إلى المستدعي (أو `NULL` إذا حدث خطأ). وفيما يلي program مثال كامل يتضمن استدعاءً لـ `malloc` لتخصيص مساحة heap لتخزين value `int` واحدة:

```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *p;

    p = malloc(sizeof(int));  // allocate heap memory for storing an int

    if (p != NULL) {
        *p = 6;   // the heap memory p points to gets the value 6
    }
}
```

تُرجع الـ function `malloc` نوعاً هو `void *`، ويمثّل مؤشّراً عاماً إلى type غير محدد (أو إلى أي نوع). وعندما يستدعي program `malloc` ويسند الناتج إلى متغيّر مؤشّر، يربط الـ program الـ memory المخصَّصة بنوع متغيّر المؤشّر.

قد ترى أحياناً استدعاءات لـ `malloc` تعيد صراحةً تحويل نوعها المرجَع من `void *` ليطابق type متغيّر المؤشّر. فمثلاً:

```c
p = (int *) malloc(sizeof(int));
```

تخبر `(int *)` قبل `malloc` المصرّفَ بأن type `void *` الذي ترجعه `malloc` سيُستخدم كـ `int *` في هذا الاستدعاء (أي تعيد تحويل نوع إرجاع `malloc` إلى `int *`). ونناقش [إعادة تحويل الـ types ونوع `void *`](https://diveintosystems.org/book/C2-C_depth/advanced_voidstar.html#_c_voidstar_recasting_) بمزيد من التفصيل لاحقاً في هذا الفصل.

يفشل الاستدعاء `malloc` إذا لم توجد memory heap حرة كافية لتلبية عدد الـ bytes المطلوب تخصيصها. وعادةً ما يشير فشل `malloc` إلى خطأ في الـ program مثل تمرير طلب كبير جداً إلى `malloc`، أو تمرير عدد bytes سالب، أو استدعاء `malloc` في loop لا نهائية ونفاد memory الـ heap. ولأن أي استدعاء لـ `malloc` قد يفشل، ينبغي أن *تختبر دائماً قيمته المرجَعة بحثاً عن NULL* (ما يشير إلى فشل `malloc`) قبل إلغاء الإشارة إلى value المؤشّر. فإلغاء الإشارة إلى مؤشّر NULL سيجعل برنامجك ينهار! فمثلاً:

```c
int *p;

p = malloc(sizeof(int));
if (p == NULL) {
    printf("Bad malloc error\n");
    exit(1);   // exit the program and indicate error
}
*p = 6;
```

عندما لا يعود الـ program بحاجة إلى memory الـ heap التي خصّصها ديناميكياً بـ `malloc` ينبغي أن يحرّر الـ memory صراحةً باستدعاء الـ function `free`. ومن الأفضل أيضاً ضبط value المؤشّر على `NULL` بعد استدعاء `free`، حتى إذا تسبب خطأ في الـ program في إلغاء الإشارة إليه عن غير قصد بعد استدعاء `free`، ينهار الـ program بدلاً من تعديل أجزاء من memory الـ heap أعادت استدعاءات لاحقة لـ `malloc` تخصيصها. وقد تؤدي مراجع الـ memory غير المقصودة هذه إلى سلوك غير معرّف للـ program يصعب تنقيحه جداً في الغالب، بينما يفشل إلغاء الإشارة إلى مؤشّر فارغ فوراً، ما يجعله خطأً سهل الاكتشاف والإصلاح نسبياً.

```c
free(p);
p = NULL;
```

### 2.4.3. Dynamically Allocated Arrays and Strings (2.4.3. المصفوفات والسلاسل النصية المخصَّصة ديناميكياً) {#_dynamically_allocated_arrays_and_strings}

كثيراً ما يخصّص مبرمجو C الـ memory ديناميكياً لتخزين الـ arrays. ويخصّص الاستدعاء الناجح لـ `malloc` قطعة واحدة متجاورة من memory الـ heap بالحجم المطلوب. ويرجع address بداية قطعة الـ memory هذه إلى المستدعي، ما يجعل value الـ address المرجَعة مناسبة كـ address أساس لـ array مخصَّصة ديناميكياً في memory الـ heap.

لتخصيص مساحة ديناميكياً لـ array من العناصر، مرّر إلى `malloc` العدد الكلي للـ bytes في الـ array المطلوبة. أي ينبغي للـ program أن يطلب من `malloc` العدد الكلي للـ bytes في كل عنصر array مضروباً في عدد عناصر الـ array. ومرّر إلى `malloc` تعبيراً عن العدد الكلي للـ bytes بالصيغة `sizeof() * `. فمثلاً:

```c
int *arr;
char *c_arr;

// allocate an array of 20 ints on the heap:
arr = malloc(sizeof(int) * 20);

// allocate an array of 10 chars on the heap:
c_arr = malloc(sizeof(char) * 10);
```

بعد الاستدعاءين `malloc` في هذا المثال، يخزّن متغيّر المؤشّر `int` `arr` address أساس array من 20 موقع تخزين صحيح متجاورة في memory الـ heap، ويخزّن متغيّر مؤشّر الـ characters `c_arr` address أساس array من 10 مواقع تخزين characters متجاورة في memory الـ heap. ويصوّر [الشكل 2](#FigHeapArray) كيف قد يبدو ذلك.

![يحتوي مكدّس main على متغيّري مؤشّر: الأول arr يحوي address كتلة memory على الـ heap تتسع لـ20 عدداً صحيحاً، والثاني c_arr يحوي address كتلة memory أخرى على الـ heap تتسع لـ10 characters.](https://diveintosystems.org/images/dive-into-systems/c2-depth-1-heaparray.webp){#FigHeapArray} الشكل 2. array صحيحة من 20 عنصراً و array characters من 10 عناصر مخصَّصتان على الـ heap.

لاحظ أنه رغم أن `malloc` ترجع مؤشّراً إلى مساحة مخصَّصة ديناميكياً في memory الـ heap، فإن programs C تخزّن المؤشّر إلى مواقع الـ heap على المكدّس. وتحتوي متغيّرات المؤشّرات على *address الأساس فقط* (عنوان البداية) لمساحة تخزين الـ array في الـ heap. وكما في الـ arrays المعلَنة ساكنةً، تكون مواقع الـ memory للـ arrays المخصَّصة ديناميكياً في مواقع memory متجاورة. ورغم أن استدعاءً واحداً لـ `malloc` يؤدي إلى تخصيص قطعة memory بعدد الـ bytes المطلوب، فإن استدعاءات متعددة لـ `malloc` *لن* تؤدي إلى addresses heap متجاورة (على معظم الأنظمة). وفي المثال أعلاه، قد تكون عناصر array `char` وعناصر array `int` عند addresses متباعدة في الـ heap.

بعد تخصيص مساحة الـ heap ديناميكياً لـ array، يمكن للـ program الوصول إلى الـ array عبر متغيّر المؤشّر. ولأن value متغيّر المؤشّر تمثّل address أساس الـ array في الـ heap، يمكننا استخدام الصياغة نفسها للوصول إلى عناصر الـ arrays المخصَّصة ديناميكياً كما نستخدمها للوصول إلى عناصر [الـ arrays المعلَنة ساكنةً](https://diveintosystems.org/book/C1-C_intro/arrays_strings.html#_arrays_and_strings). وفيما يلي مثال:

```c
int i;
int s_array[20];
int *d_array;

d_array = malloc(sizeof(int) * 20);
if (d_array == NULL) {
    printf("Error: malloc failed\n");
    exit(1);
}

for (i=0; i < 20; i++) {
    s_array[i] = i;
    d_array[i] = i;
}

printf("%d %d \n", s_array[3], d_array[3]);  // prints 3 3
```

قد لا يكون واضحاً سبب إمكانية استخدام الصياغة نفسها للوصول إلى عناصر الـ arrays المخصَّصة ديناميكياً كما تُستخدم للوصول إلى عناصر الـ arrays المعلَنة ساكنةً. غير أنه رغم اختلاف نوعيهما، تُقيَّم قيمتا `s_array` و`d_array` كلتاهما إلى address أساس الـ array في الـ memory.

| التعبير | الـ value | النوع |
| --- | --- | --- |
| s_array | address أساس الـ array في الـ memory | array (ساكنة) من int |
| d_array | address أساس الـ array في الـ memory | مؤشّر int (int *) |

ولأن اسمي المتغيّرين يُقيَّمان إلى address أساس الـ array في الـ memory (عنوان ذاكرة العنصر الأول)، تبقى دلالات صياغة `[i]` بعد اسم المتغيّر نفسها لكليهما: فـ `[i]` *تلغي الإشارة إلى موقع تخزين العدد الصحيح عند الإزاحة i من address أساس الـ array في الـ memory* — أي أنها تصل إلى العنصر رقم _i_.
في معظم الأغراض، نوصي باستخدام صياغة `[i]` للوصول إلى عناصر array مخصَّصة ديناميكياً. غير أن الـ programs يمكنها أيضاً استخدام صياغة إلغاء الإشارة إلى المؤشّر (المعامل `*`) للوصول إلى عناصر الـ array. فمثلاً، وضع `*` قبل مؤشّر يشير إلى array مخصَّصة ديناميكياً سيُلغي الإشارة إلى المؤشّر للوصول إلى العنصر 0 في الـ array:

```c
/* these two statements are identical: both put 8 in index 0 */
d_array[0] = 8; // put 8 in index 0 of the d_array
*d_array = 8;   // in the location pointed to by d_array store 8
```

يصف [قسم الـ arrays](https://diveintosystems.org/book/C2-C_depth/arrays.html#_arrays_in_c) الـ arrays بمزيد من التفصيل، ويناقش [قسم حساب المؤشّرات](https://diveintosystems.org/book/C2-C_depth/advanced_pointer_arithmetic.html#_c_ptr_arith_) الوصول إلى عناصر الـ array عبر متغيّرات المؤشّرات.

عندما ينتهي الـ program من استخدام array مخصَّصة ديناميكياً، ينبغي أن يستدعي `free` لتحرير مساحة الـ heap. وكما ذكرنا سابقاً، نوصي بضبط المؤشّر على `NULL` بعد تحريره:

```c
free(arr);
arr = NULL;

free(c_arr);
c_arr = NULL;

free(d_array);
d_array = NULL;
```

إدارة memory الـ heap، malloc وfree

تنفّذ مكتبة C القياسية الدالتين `malloc` و`free`، اللتين تمثّلان الواجهة البرمجية لمدير memory الـ heap فيها. وعند استدعائها، تحتاج `malloc` إلى إيجاد قطعة متجاورة من مساحة memory الـ heap غير المخصَّصة يمكنها تلبية حجم الطلب. ويحتفظ مدير memory الـ heap بـ **free list (قائمة حرة)** من **extents (امتدادات)** memory الـ heap غير المخصَّصة، حيث يحدد كل امتداد address البداية وحجم قطعة متجاورة غير مخصَّصة من مساحة الـ heap.

تكون memory الـ heap كلها في البداية فارغة، أي أن القائمة الحرة تحتوي على امتداد واحد يتألف من منطقة الـ heap بأكملها. وبعد أن يُجري الـ program بعض الاستدعاءات لـ `malloc` و`free` قد تصبح memory الـ heap **fragmented (مفتّتة)**، أي توجد قطع من مساحة heap حرة متخللة بين قطع من مساحة heap مخصَّصة. ويحتفظ مدير memory الـ heap عادةً بقوائم لمجالات مختلفة من أحجام مساحة الـ heap لتمكين البحث السريع عن امتداد حر بحجم معيّن. وبالإضافة إلى ذلك، ينفّذ سياسة أو أكثر للاختيار من بين امتدادات حرة متعددة يمكن استخدامها لتلبية طلب.

قد تبدو الـ function `free` غريبة لأنها لا تتوقع استلام إلا address مساحة الـ heap المطلوب تحريرها دون الحاجة إلى حجم مساحة الـ heap المطلوب تحريرها عند ذلك الـ address. والسبب أن `malloc` لا تخصّص bytes الـ memory المطلوبة فحسب، بل تخصّص أيضاً بضع bytes إضافية قبل القطعة المخصَّصة لتخزين struct ترويسة (header). وتخزّن الترويسة data وصفية عن قطعة مساحة الـ heap المخصَّصة، مثل الحجم. ونتيجةً لذلك، لا يحتاج استدعاء `free` إلى تمرير إلا address memory الـ heap المطلوب تحريرها. ويستطيع تنفيذ `free` الحصول على حجم الـ memory المطلوب تحريرها من معلومات الترويسة الموجودة في الـ memory قبل الـ address الممرَّر إلى `free` مباشرة.

لمزيد من المعلومات عن إدارة memory الـ heap، انظر كتاباً عن أنظمة التشغيل (فمثلاً، الفصل 17 «إدارة المساحة الحرة» في [OS in Three Easy Pieces](http://pages.cs.wisc.edu/~remzi/OSTEP/#book-chapters) يغطي هذه التفاصيل).

### 2.4.4. Pointers to Heap Memory and Functions (2.4.4. المؤشّرات إلى ذاكرة الكومة والدوال) {#_pointers_to_heap_memory_and_functions}

عند تمرير array مخصَّصة ديناميكياً إلى function، تُمرَّر *value* وسيطة متغيّر المؤشّر إلى الـ function (أي يُمرَّر عنوان أساس المصفوفة في الكومة إلى الدالة). وهكذا، عند تمرير arrays معلَنة ساكنةً أو مخصَّصة ديناميكياً إلى الـ functions، يحصل الوسيط على الـ value نفسها بالضبط — address أساس الـ array في الـ memory. ونتيجةً لذلك، يمكن استخدام الـ function نفسها للـ arrays المعلَنة ساكنةً والمخصَّصة ديناميكياً من النوع نفسه، ويمكن استخدام الصياغة نفسها داخل الـ function للوصول إلى عناصر الـ array. وتعريفتا الوسيط `int *arr` و`int arr[]` متكافئتان. غير أنه بالاصطلاح، تُستخدم صياغة المؤشّر عادةً للـ functions التي قد تُستدعى بـ arrays مخصَّصة ديناميكياً:

```c
int main(void) {
    int *arr1;

    arr1 = malloc(sizeof(int) * 10);
    if (arr1 == NULL) {
        printf("malloc error\n");
        exit(1);
    }

    /* pass the value of arr1 (base address of array in heap) */
    init_array(arr1, 10);
    ...
}

void init_array(int *arr, int size) {
    int i;
    for (i = 0; i < size; i++) {
        arr[i] = i;
    }
}
```

عند النقطة قبل العودة من الـ function `init_array` مباشرة، سيبدو محتوى الـ memory كما في [الشكل 3](#FigHeapArrayParam). لاحظ أنه عندما يمرّر `main` `arr1` إلى `init_array` فإنه يمرّر address أساس الـ array فقط. وتبقى الكتلة الكبيرة المتجاورة لـ memory الـ array على الـ heap، ويمكن للـ function الوصول إليها بإلغاء الإشارة إلى وسيط المؤشّر `arr`. كما يمرّر حجم الـ array حتى تعرف `init_array` عدد العناصر المطلوب الوصول إليها.

![يخزّن كل من arr1 في main والمتغيّر arr في init_array الـ address الأساسي نفسه لكتلة memory الـ heap.](https://diveintosystems.org/images/dive-into-systems/c2-depth-2-heaparrayparam.webp){#FigHeapArrayParam} الشكل 3. محتويات الـ memory قبل العودة من init_array. يشير كل من arr1 في main والمتغيّر arr في init_array إلى كتلة memory الـ heap نفسها.

قدّمنا في [الفصل السابق](https://diveintosystems.org/book/C1-C_intro/arrays_strings.html#_introduction_to_arrays) الـ arrays أحادية البعد المعلَنة ساكنةً في C وناقشنا دلالات تمرير الـ arrays إلى الـ functions. وفي [قسم التخصيص الديناميكي للـ memory](https://diveintosystems.org/book/C2-C_depth/pointers.html#_dynamic_memory_allocation) في هذا الفصل، قدّمنا الـ arrays أحادية البعد المخصَّصة ديناميكياً وناقشنا دلالات تمريرها إلى الـ functions.

نأخذ في هذا القسم نظرة أعمق على الـ arrays في C. فنصف الـ arrays المعلَنة ساكنةً والمخصَّصة ديناميكياً بمزيد من التفصيل، ونناقش الـ arrays ثنائية الأبعاد.

### 2.5.1. Single-Dimensional Arrays (2.5.1. المصفوفات أحادية البعد) {#_single_dimensional_arrays}

#### Statically Allocated (المخصَّصة ساكنةً) {#_statically_allocated}

قبل الخوض في محتوى جديد، نلخّص الـ arrays الساكنة بإيجاز مع مثال. انظر [الفصل السابق](https://diveintosystems.org/book/C1-C_intro/arrays_strings.html#_introduction_to_arrays) لمزيد من التفصيل عن الـ arrays أحادية البعد المعلَنة ساكنةً.

تُخصَّص الـ arrays المعلَنة ساكنةً إما على المكدّس (للمتغيّرات المحلية) أو في منطقة الـ data من الـ memory (للمتغيّرات العامة). ويستطيع المبرمج الإعلان عن متغيّر array بتحديد نوعه (النوع المخزّن عند كل فهرس) وسعته الكلية (عدد العناصر).

عند تمرير array إلى function، تنسخ C value address الأساس إلى الوسيط. أي أن الوسيط والوسيطة يشيران إلى مواقع الـ memory نفسها — فمؤشّر الوسيط يشير إلى عناصر array الوسيطة في الـ memory. ونتيجةً لذلك، يؤدي تعديل الـ values المخزّنة في الـ array عبر وسيط array إلى تعديل الـ values المخزّنة في array الوسيطة.

وفيما يلي بعض الأمثلة على إعلان الـ arrays الساكنة واستخدامها:

```c
// declare arrays specifying their type and total capacity
float averages[30];   // array of float, 30 elements
char  name[20];       // array of char, 20 elements
int i;

// access array elements
for (i = 0; i < 10; i++) {
    averages[i] = 0.0 + i;
    name[i] = 'a' + i;
}
name[10] = '\0';    // name is being used for storing a C-style string

// prints: 3 d abcdefghij
printf("%g %c %s\n", averages[3], name[3], name);

strcpy(name, "Hello");
printf("%s\n", name);  // prints: Hello
```

#### Dynamically Allocated (المخصَّصة ديناميكياً) {#_dynamically_allocated}

قدّمنا في [قسم التخصيص الديناميكي للـ memory](https://diveintosystems.org/book/C2-C_depth/pointers.html#_dynamic_memory_allocation) في هذا الفصل الـ arrays أحادية البعد المخصَّصة ديناميكياً، بما في ذلك صياغة الوصول إليها وصياغة ودلالات تمرير الـ arrays المخصَّصة ديناميكياً إلى الـ functions. ونعرض هنا تذكيراً موجزاً بتلك المعلومات مع مثال.

يخصّص استدعاء الـ function `malloc` array على الـ heap ديناميكياً وقت التشغيل. ويمكن إسناد address مساحة الـ heap المخصَّصة إلى متغيّر مؤشّر عام أو محلي، فيشير حينها إلى العنصر الأول في الـ array. ولتخصيص المساحة ديناميكياً، مرّر إلى `malloc` العدد الكلي للـ bytes المطلوب تخصيصها للـ array (باستخدام المعامل `sizeof` للحصول على حجم نوع معيّن). ويخصّص الاستدعاء الواحد لـ `malloc` قطعة متجاورة من مساحة الـ heap بالحجم المطلوب. فمثلاً:

```c
// declare a pointer variable to point to allocated heap space
int    *p_array;
double *d_array;

// call malloc to allocate the appropriate number of bytes for the array

p_array = malloc(sizeof(int) * 50);      // allocate 50 ints
d_array = malloc(sizeof(double) * 100);  // allocate 100 doubles

// always CHECK RETURN VALUE of functions and HANDLE ERROR return values
if ( (p_array == NULL) || (d_array == NULL) ) {
    printf("ERROR: malloc failed!\n");
    exit(1);
}

// use [] notation to access array elements
for (i = 0; i < 50; i++) {
    p_array[i] = 0;
    d_array[i] = 0.0;
}

// free heap space when done using it
free(p_array);
p_array = NULL;

free(d_array);
d_array = NULL;
```

#### Array Memory Layout (تخطيط ذاكرة المصفوفة) {#_array_memory_layout}

سواء أُعلنت الـ array ساكنةً أم خُصِّصت ديناميكياً باستدعاء واحد لـ `malloc`، فإن عناصر الـ array تمثّل مواقع memory متجاورة (عناوين):

```
 array [0]:  base address
 array [1]:  next address
 array [2]:  next address
   ...            ...
 array [99]: last address
```

يقع موقع العنصر `i` عند إزاحة `i` من address أساس الـ array. ويعتمد الـ address الدقيق للعنصر رقم i على عدد bytes النوع المخزّن في الـ array. فمثلاً، تأمّل إعلانات الـ arrays التالية:

```c
int  iarray[6];  // an array of six ints, each of which is four bytes
char carray[4];  // an array of four chars, each of which is one byte
```

قد تبدو addresses عناصر كل array شيئاً كهذا:

```
 addr   element
 ----   -------
 1230:  iarray[0]
 1234:  iarray[1]
 1238:  iarray[2]
 1242:  iarray[3]
 1246:  iarray[4]
 1250:  iarray[5]
     ...
 1280:  carray[0]
 1281:  carray[1]
 1282:  carray[2]
 1283:  carray[3]
```

في هذا المثال، `1230` هو address أساس `iarray`، و`1280` address أساس `carray`. لاحظ أن العناصر الفردية لكل array تُخصَّص على addresses memory متجاورة: فكل عنصر في `iarray` يخزّن value `int` من 4 bytes، لذا تختلف addresses عناصره بمقدار 4، وكل عنصر في `carray` يخزّن value `char` من byte واحد، لذا تختلف عناوينه بمقدار 1. ولا يوجد ضمان بأن تُخصَّص مجموعة المتغيّرات المحلية على مواقع memory متجاورة على المكدّس (لذا قد توجد فجوة في العناوين بين نهاية `iarray` وبداية `carray`، كما هو موضح في هذا المثال.)

### 2.5.2. Two-Dimensional Arrays (2.5.2. المصفوفات ثنائية الأبعاد) {#_two_dimensional_arrays}

تدعم C الـ arrays متعددة الأبعاد، لكننا نحصر مناقشتنا للـ arrays متعددة الأبعاد في الـ arrays ثنائية الأبعاد (2D)، لأن الـ arrays أحادية البعد وثنائية الأبعاد هي الأكثر استخداماً لدى مبرمجي C.

#### Statically Allocated 2D Arrays (المصفوفات ثنائية الأبعاد المعلَنة ساكنةً) {#_statically_allocated_2d_arrays}

للإعلان الساكن عن متغيّر array متعددة الأبعاد، حدد حجم كل بُعد. فمثلاً:

```c
int   matrix[50][100];
short little[10][10];
```

هنا `matrix` array ثنائية الأبعاد من values `int` بـ 50 صفاً و100 عمود، و`little` array ثنائية الأبعاد من values `short` بـ 10 صفوف و10 أعمدة.

للوصول إلى عنصر فردي، حدد كلاً من فهرس الصف وفهرس العمود:

```c
int   val;
short num;

val = matrix[3][7];  // get int value in row 3, column 7 of matrix
num = little[8][4];  // get short value in row 8, column 4 of little
```

يوضّح [الشكل 1](#FigAccessingMatrix) الـ array ثنائية الأبعاد كـ array (matrix) من الـ values الصحيحة، حيث يُفهرَس عنصر محدد في الـ array ثنائية الأبعاد بقيمتي فهرس الصف والعمود.

![الوصول إلى matrix[2][3] يشبه الفهرسة في شبكة عند الصف 2 والعمود 3.](https://diveintosystems.org/images/dive-into-systems/c2-depth-0-matrix.webp) الشكل 1. array ثنائية الأبعاد ممثَّلة كـ array. الوصول إلى matrix[2][3] يشبه الفهرسة في شبكة عند الصف 2 والعمود 3.{#FigAccessingMatrix}

كثيراً ما تصل الـ programs إلى عناصر array ثنائية الأبعاد بالتكرار عبر loops متداخلة. فمثلاً، تهيّئ **loop (الحلقة)** المتداخلة التالية جميع العناصر في `matrix` إلى 0:

```c
int i, j;

for (i = 0; i < 50; i++) {  // for each row i
    for (j = 0; j < 100; j++) { // iterate over each column element in row i
        matrix[i][j] = 0;
    }
}
```

#### Two-Dimensional Array Parameters (وسائط المصفوفات ثنائية الأبعاد) {#_two_dimensional_array_parameters}

تنطبق القواعد نفسها لتمرير وسائط الـ arrays أحادية البعد إلى الـ functions على تمرير وسائط الـ arrays ثنائية الأبعاد: يحصل الوسيط على value address أساس الـ array ثنائية الأبعاد (`&arr[0][0]`). وبعبارة أخرى، يشير الوسيط إلى عناصر array الوسيطة، وبالتالي يمكن للـ function تغيير الـ values المخزّنة في الـ array الممرَّرة.

بالنسبة لوسائط الـ arrays متعددة الأبعاد، يجب أن تشير إلى أن الوسيط array متعددة الأبعاد، لكن يمكنك ترك حجم البُعد الأول دون تحديد (من أجل تصميم عام جيد). ويجب تحديد أحجام الأبعاد الأخرى بالكامل ليتمكن المصرّف من توليد الإزاحات الصحيحة داخل الـ array. وفيما يلي مثال ثنائي الأبعاد:

```c
// a C constant definition: COLS is defined to be the value 100
#define COLS  (100)

/*
 * init_matrix: initializes the passed matrix elements to the
 *              product of their index values
 *   m: a 2D array (the column dimension must be 100)
 *   rows: the number of rows in the matrix
 *   return: does not return a value
 */
void init_matrix(int m[][COLS], int rows) {
    int i, j;
    for (i = 0; i < rows; i++) {
        for (j = 0; j < COLS; j++) {
            m[i][j] = i*j;
        }
    }
}

int main(void) {
    int matrix[50][COLS];
    int bigger[90][COLS];

    init_matrix(matrix, 50);
    init_matrix(bigger, 90);
    ...
```

يمكن تمرير كل من مصفوفتي `matrix` و`bigger` كوسيطتين إلى الـ function `init_matrix` لأنهما تمتلكان بُعد الأعمدة نفسه الموجود في تعريف الوسيط.

**ملاحظة**

> يجب تحديد بُعد الأعمدة في تعريف وسيط الـ array ثنائية الأبعاد ليتمكن المصرّف من حساب الإزاحة من address أساس الـ array ثنائية الأبعاد إلى بداية صف معيّن من العناصر. ويتبع حساب الإزاحة من تخطيط الـ arrays ثنائية الأبعاد في الـ memory.

#### Two-Dimensional Array Memory Layout (تخطيط ذاكرة المصفوفة ثنائية الأبعاد) {#_two_dimensional_array_memory_layout}

تُرتَّب الـ arrays ثنائية الأبعاد المخصَّصة ساكنةً في الـ memory **row-major order (بترتيب الصفوف)**، أي أن جميع عناصر الصف 0 تأتي أولاً، ثم جميع عناصر الصف 1، وهكذا. فمثلاً، بالنظر إلى الإعلان التالي لـ array ثنائية الأبعاد من الأعداد الصحيحة:

```c
int arr[3][4];  // int array with 3 rows and 4 columns
```

قد يبدو تخطيطها في الـ memory كما في [الشكل 2](#Fig2DMem).

![إعلان array على شكل "int arr[3][4]" ينتج ثلاثة صفوف، لكل منها أربعة عناصر. ويتكوّن الصف 0 من arr[0][0] وarr[0][1] وarr[0][2] وarr[0][3]. ويتكوّن الصف 1 من arr[1][0] وarr[1][1] وما إلى ذلك.](https://diveintosystems.org/images/dive-into-systems/c2-depth-1-2Dmem.webp) الشكل 2. تخطيط array ثنائية الأبعاد بترتيب الصفوف.{#Fig2DMem}

لاحظ أن جميع عناصر الـ array تُخصَّص على addresses memory متجاورة. أي أن address أساس الـ array ثنائية الأبعاد هو address memory العنصر `[0][0]` (`&arr[0][0]`)، وتُخزَّن العناصر التالية بشكل متجاور بترتيب الصفوف (مثلاً، يأتي الصف 1 بأكمله مباشرة بعد الصف 0 بأكمله، وهكذا).

#### Dynamically Allocated 2D Arrays (المصفوفات ثنائية الأبعاد المخصَّصة ديناميكياً) {#_dynamically_allocated_2d_arrays}

يمكن تخصيص الـ arrays ثنائية الأبعاد ديناميكياً بطريقتين. فلـ array ثنائية الأبعاد بحجم *N*x*M*، إما:

1. أن تُجري استدعاءً واحداً لـ `malloc`، فتخصّص كتلة كبيرة واحدة من مساحة الـ heap لتخزين جميع عناصر الـ array البالغ عددها *N*x*M*.
2. أن تُجري استدعاءات متعددة لـ `malloc`، فتخصّص array من arrays. أولاً، خصّص array أحادية البعد من *N* مؤشّراً إلى type العنصر، بـ array أحادية البعد من المؤشّرات لكل صف في الـ array ثنائية الأبعاد. ثم خصّص *N* arrays أحادية البعد بحجم *M* لتخزين مجموعة values الأعمدة لكل صف في الـ array ثنائية الأبعاد. وأسند addresses كل من هذه الـ arrays الـ *N* إلى عناصر الـ array الأولى المكوّنة من *N* مؤشّراً.

تختلف إعلانات المتغيّرات و code التخصيص وصياغة الوصول إلى عناصر الـ array بحسب الطريقة التي يختار المبرمج استخدامها من هاتين الطريقتين.

#### Method 1: Memory-Efficient Allocation (الطريقة 1: تخصيص موفّر للذاكرة) {#_method_1_memory_efficient_allocation}

في هذه الطريقة، يخصّص استدعاء واحد لـ `malloc` العدد الكلي للـ bytes اللازمة لتخزين array الـ values *N*x*M*. ولهذه الطريقة ميزة كونها أكثر كفاءة في استخدام الـ memory لأن المساحة كلها لجميع عناصر *N*x*M* ستُخصَّص دفعة واحدة، في مواقع memory متجاورة.

يرجع الاستدعاء `malloc` address البداية للمساحة المخصَّصة (عنوان أساس المصفوفة)، والذي ينبغي تخزينه (كما في مصفوفة أحادية البعد) في متغيّر مؤشّر. بل لا يوجد في الواقع فرق دلالي بين تخصيص array أحادية أو ثنائية الأبعاد بهذه الطريقة: إذ يرجع الاستدعاء `malloc` address البداية لقطعة متجاورة من memory الـ heap بعدد الـ bytes المطلوب. ولأن تخصيص array ثنائية الأبعاد بهذه الطريقة يبدو تماماً كتخصيص array أحادية البعد، فعلى المبرمج أن يُسقط صراحةً فهرسة الصفوف والأعمدة ثنائية الأبعاد على هذه القطعة الواحدة من مساحة memory الـ heap (فليس للمصرّف أي تصور ضمني للصفوف أو الأعمدة، وبالتالي لا يستطيع تفسير صياغة الفهرسة المزدوجة في هذه المساحة المخصَّصة بـ malloc).

وفيما يلي مقتطف code C يخصّص array ثنائية الأبعاد ديناميكياً بالطريقة 1:

```c
#define N 3
#define M 4

int main(void) {
    int *two_d_array;    // the type is a pointer to an int (the element type)

    // allocate in a single malloc of N x M int-sized elements:
    two_d_array = malloc(sizeof(int) * N * M);

    if (two_d_array == NULL) {
        printf("ERROR: malloc failed!\n");
        exit(1);
    }

    ...
```

يعرض [الشكل 3](#Fig2DOneMalloc) مثالاً على تخصيص array ثنائية الأبعاد بهذه الطريقة ويوضح كيف قد تبدو الـ memory بعد الاستدعاء `malloc`.

![يمكننا تخصيص array باستخدام malloc(sizeof(int) * (3*4)) وتخزين الـ address الأساسي في متغيّر مؤشّر على المكدّس. ولأن malloc تعيد كتلة memory متصلة، يمكننا معاملة الـ memory كمجموعة من الصفوف والأعمدة بترتيب الصفوف الأول، تمامًا كالـ array المخصَّصة ساكناً.](https://diveintosystems.org/images/dive-into-systems/c2-depth-2-2Donemalloc.webp){#Fig2DOneMalloc} الشكل 3. نتائج تخصيص array ثنائية الأبعاد باستدعاء واحد لـ malloc.

وكما في الـ arrays أحادية البعد المخصَّصة ديناميكياً، يُخصَّص متغيّر المؤشّر الخاص بالـ array ثنائية الأبعاد على المكدّس. ثم يُسنَد إلى ذلك المؤشّر الـ value التي يرجعها الاستدعاء `malloc`، وهي تمثّل address أساس القطعة المتجاورة من مواقع تخزين *N*x*M* من النوع `int` في memory الـ heap.

ولأن هذه الطريقة تستخدم قطعة واحدة من المساحة المخصَّصة بـ malloc للـ array ثنائية الأبعاد، فإن تخصيص الـ memory يكون بأكبر كفاءة ممكنة (فهو يحتاج استدعاءً واحداً فقط لـ `malloc` للمصفوفة ثنائية الأبعاد بأكملها). وهي الطريقة الأكثر كفاءة للوصول إلى الـ memory لأن جميع العناصر تقع متقاربة في memory متجاورة، وكل وصول يحتاج مستوى واحداً فقط من الإحالة غير المباشرة من متغيّر المؤشّر.

غير أن مصرّف C لا يعرف الفرق بين تخصيص array ثنائية أو أحادية الأبعاد بهذه الطريقة. ونتيجةً لذلك، *لا يمكن* استخدام صياغة الفهرسة المزدوجة (`[i][j]`) الخاصة بالـ arrays ثنائية الأبعاد المعلَنة ساكنةً عند تخصيص array ثنائية الأبعاد بهذه الطريقة. وبدلاً من ذلك، يجب على المبرمج أن يحسب صراحةً الإزاحة في القطعة المتجاورة من memory الـ heap باستخدام function في قيمتي فهرس الصف والعمود (`[i*M + j]`، حيث `M` هو بُعد الأعمدة).

وفيما يلي مثال على كيفية تنظيم المبرمج للـ code لتهيئة جميع عناصر array ثنائية الأبعاد:

```c
// access using [] notation:
//   cannot use [i][j] syntax because the compiler has no idea where the
//   next row starts within this chunk of heap space, so the programmer
//   must explicitly add a function of row and column index values
//   (i*M+j) to map their 2D view of the space into the 1D chunk of memory
for (i = 0; i < N; i++) {
    for (j = 0; j < M; j++) {
        two_d_array[i*M + j] = 0;
    }
}
```

#### Method 1 (Single malloc) and Function Parameters (الطريقة 1 (malloc واحد) ووسائط الـ functions) {#_method_1_single_malloc_and_function_parameters}

address أساس array من type `int` مخصَّصة باستدعاء `malloc` واحد هو مؤشّر إلى `int`، لذا يمكن تمريره إلى function بوسيط (`int *`). وبالإضافة إلى ذلك، يجب تمرير بُعدي الصفوف والأعمدة إلى الـ function لتستطيع حساب الإزاحات في الـ array ثنائية الأبعاد حساباً صحيحاً. فمثلاً:

```c
/*
 * initialize all elements in a 2D array to 0
 *  arr: the array
 *  rows: number of rows
 *  cols: number of columns
 */
void init2D(int *arr, int rows, int cols) {
    int i, j;
    for (i = 0; i < rows; i++) {
        for (j = 0; j < cols; j++) {
            arr[i*cols + j] = 0;
        }
    }
}

int main(void) {
    int *array;
    array = malloc(sizeof(int) * N * M);
    if (array != NULL) {
        init2D(array, N, M);
    }
    ...
```

#### Method 2: The Programmer-Friendly Way (الطريقة 2: الطريقة الملائمة للمبرمج) {#_method_2_the_programmer_friendly_way}

تخزّن الطريقة الثانية لتخصيص array ثنائية الأبعاد ديناميكياً الـ array كـ array من *N* arrays أحادية البعد (مصفوفة أحادية البعد لكل صف). وتحتاج إلى *N+1* استدعاءً لـ `malloc`: استدعاء `malloc` واحد لـ array arrays الصفوف، واستدعاء `malloc` واحد لكل array أعمدة من arrays الصفوف الـ *N*. ونتيجةً لذلك، تكون مواقع العناصر *داخل الصف الواحد* متجاورة، لكن العناصر غير متجاورة عبر صفوف الـ array ثنائية الأبعاد. ولا يكون التخصيص والوصول إلى العناصر بكفاءة الطريقة 1، وقد تكون تعريفات أنواع المتغيّرات أكثر إرباكاً بعض الشيء. غير أنه باستخدام هذه الطريقة، يستطيع المبرمج استخدام صياغة الفهرسة المزدوجة للوصول إلى العناصر الفردية في الـ array ثنائية الأبعاد (الفهرس الأول فهرس في مصفوفة الصفوف، والفهرس الثاني فهرس في مصفوفة عناصر الأعمدة داخل ذلك الصف).

وفيما يلي مثال على تخصيص array ثنائية الأبعاد بالطريقة 2 (مع حذف شيفرة كشف الأخطاء ومعالجتها للوضوح):

```c
// the 2D array variable is declared to be `int **` (a pointer to an int *)
// a dynamically allocated array of dynamically allocated int arrays
// (a pointer to pointers to ints)
int **two_d_array;
int i;

// allocate an array of N pointers to ints
// malloc returns the address of this array (a pointer to (int *)'s)
two_d_array = malloc(sizeof(int *) * N);

// for each row, malloc space for its column elements and add it to
// the array of arrays
for (i = 0; i < N; i++) {
// malloc space for row i's M column elements
    two_d_array[i] = malloc(sizeof(int) * M);
}
```

في هذا المثال، لاحظ أنواع المتغيّرات والأحجام الممرَّرة إلى الاستدعاءات `malloc`. وللإشارة إلى الـ array ثنائية الأبعاد المخصَّصة ديناميكياً، يعلن المبرمج متغيّراً (`two_d_array`) من النوع `int **` سيخزّن address array مخصَّصة ديناميكياً من values العناصر `int *`. ويخزّن كل عنصر في `two_d_array` address array مخصَّصة ديناميكياً من values `int` (ونوع `two_d_array[i]` هو `int *`).

يعرض [الشكل 4](#Fig2DNMallocs) كيف قد تبدو الـ memory بعد استدعاءات *N+1* لـ `malloc` في المثال أعلاه.

![two_d_array متغيّر على المكدّس يشير إلى array من المؤشّرات مخصَّصة ديناميكياً. ويشير كل مؤشّر من تلك المؤشّرات إلى array أحادية الأبعاد من الأعداد الصحيحة.](https://diveintosystems.org/images/dive-into-systems/c2-depth-3-2Dnmallocs.webp){#Fig2DNMallocs} الشكل 4. ترتيب الـ memory بعد تخصيص array ثنائية الأبعاد بـ N+1 استدعاءً لـ malloc.

لاحظ أنه عند استخدام هذه الطريقة، لا تكون متجاورة في الـ memory إلا العناصر المخصَّصة كجزء من استدعاء واحد لـ `malloc`. أي أن العناصر داخل كل صف متجاورة، لكن العناصر من صفوف مختلفة (حتى الصفوف المتجاورة) ليست كذلك.

بعد التخصيص، يمكن الوصول إلى العناصر الفردية في الـ array ثنائية الأبعاد باستخدام صياغة الفهرسة المزدوجة. ويحدد الفهرس الأول عنصراً في الـ array الخارجية من مؤشّرات `int *` (أي صف)، ويحدد الفهرس الثاني عنصراً في array `int` الداخلية (أي عمود داخل الصف).

```c
int i, j;

for (i = 0; i < N; i++) {
    for (j = 0; j < M; j++) {
        two_d_array[i][j] = 0;
    }
}
```

لفهم كيفية تقييم الفهرسة المزدوجة، تأمّل type و value الأجزاء التالية من التعبير:

```
       two_d_array: an array of int pointers, it stores the base address of an
                 array of (int *) values. Its type is int** (a pointer to int *).

    two_d_array[i]: the ith index into the array of arrays, it stores an (int *)
                 value that represents the base address of an array of (int)
                 values.  Its type is int*.

 two_d_array[i][j]: the jth element pointed to by the ith element of the array of
                 arrays, it stores an int value (the value in row i, column j
                 of the 2D array).  Its type is int.
```

#### Method 2 (An Array of Arrays) and Function Parameters (الطريقة 2 (مصفوفة من مصفوفات) ووسائط الـ functions) {#_method_2_an_array_of_arrays_and_function_parameters}

type وسيطة الـ array هو `int **` (مؤشّر إلى مؤشّر إلى `int`)، ويطابق وسيط الـ function type وسيطته. وبالإضافة إلى ذلك، ينبغي تمرير أحجام الصفوف والأعمدة إلى الـ function. ولأن هذا type مختلف عن type الطريقة 1، لا يمكن للمصفوفتين استخدام function مشتركة (فهما ليستا نوع C نفسه).

وفيما يلي function مثال تأخذ array ثنائية الأبعاد من type الطريقة 2 (مصفوفة من مصفوفات) كوسيط:

```c
/*
 * initialize a 2D array
 * arr: the array
 * rows: number of rows
 * cols: number of columns
 */
void init2D_Method2(int **arr, int rows, int cols) {
    int i,j;

    for (i = 0; i < rows; i++) {
        for (j = 0; j < cols; j++) {
            arr[i][j] = 0;
        }
    }
}

/*
 * main: example of calling init2D_Method2
 */
int main(void) {
    int **two_d_array;

    // some code to allocate the row array and multiple col arrays
    // ...

    init2D_Method2(two_d_array, N, M);
    ...
```

هنا يمكن لتنفيذ الـ function استخدام صياغة الفهرسة المزدوجة. وخلافاً للـ arrays ثنائية الأبعاد المعلَنة ساكنةً، يجب تمرير بُعدي الصفوف والأعمدة كوسيطين: يحدد الوسيط `rows` الحدود على الـ array الخارجية (مصفوفة مصفوفات الصفوف)، ويحدد الوسيط `cols` الحدود على الـ arrays الداخلية (قيم أعمدة كل صف).

قدّمنا في الفصل السابق [الـ arrays والـ strings النصية في C](https://diveintosystems.org/book/C1-C_intro/arrays_strings.html#_arrays_and_strings). ونناقش في هذا الفصل strings C المخصَّصة ديناميكياً واستخدامها مع مكتبة strings C. ونقدّم أولاً نظرة موجزة على الـ strings النصية المعلَنة ساكنةً.

### 2.6.1. C’s Support for Statically Allocated Strings (Arrays of char) (2.6.1. دعم C للـ strings النصية المخصَّصة ساكنةً (مصفوفات char)) {#_cs_support_for_statically_allocated_strings_arrays_of_char}

لا تدعم C نوعاً منفصلاً للـ strings النصية، لكن يمكن تنفيذ string نصية في programs C باستخدام array من values `char` تنتهي بـ value character فارغ خاصة `'\0'`. ويحدد الـ character الفارغ في النهاية نهاية تسلسل values الـ characters التي تتكوّن منها الـ string النصية. وليست كل array characters string C، لكن كل string C array من values `char`.

ولأن الـ strings النصية تظهر كثيراً في الـ programs، توفّر C مكتبات بها functions للتلاعب بالـ strings. ويجب على الـ programs التي تستخدم مكتبة strings C تضمين `string.h`. وتتطلب معظم functions مكتبة الـ strings أن يخصّص المبرمج مساحة لـ array الـ characters التي تتلاعب بها الـ functions. وعند طباعة value string نصية، استخدم العنصر النائب `%s`.

وفيما يلي program مثال يستخدم الـ strings النصية وبعض functions مكتبة الـ strings:

```c
#include <stdio.h>
#include <string.h>   // include the C string library

int main(void) {
    char str1[10];
    char str2[10];

    str1[0] = 'h';
    str1[1] = 'i';
    str1[2] = '\0';   // explicitly add null terminating character to end

    // strcpy copies the bytes from the source parameter (str1) to the
    // destination parameter (str2) and null terminates the copy.
    strcpy(str2, str1);
    str2[1] = 'o';
    printf("%s %s\n", str1, str2);  // prints: hi ho

    return 0;
}
```

### 2.6.2. Dynamically Allocating Strings (2.6.2. تخصيص السلاسل النصية ديناميكياً) {#_dynamically_allocating_strings}

يمكن تخصيص arrays الـ characters ديناميكياً (كما نوقش في قسمي [المؤشّرات](https://diveintosystems.org/book/C2-C_depth/pointers.html#_cs_pointer_variables) و[الـ arrays](https://diveintosystems.org/book/C2-C_depth/arrays.html#_arrays_in_c)). وعند تخصيص مساحة ديناميكياً لتخزين string نصية، من المهم تذكّر تخصيص مساحة في الـ array للـ character `'\0'` الذي تنتهي به الـ string.

يوضح program المثال التالي strings نصية معلَنة ساكنةً ومخصَّصة ديناميكياً (لاحظ القيمة الممرَّرة إلى `malloc`):

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int size;
    char str[64];         // statically allocated
    char *new_str = NULL; // for dynamically allocated

    strcpy(str, "Hello");
    size = strlen(str);   // returns 5

    new_str = malloc(sizeof(char) * (size+1)); // need space for '\0'
    if(new_str == NULL) {
        printf("Error: malloc failed!  exiting.\n");
        exit(1);
    }
    strcpy(new_str, str);
    printf("%s %s\n", str, new_str);    // prints "Hello Hello"

    strcat(str, " There");  // concatenate " There" to the end of str
    printf("%s\n", str);    // prints "Hello There"

    free(new_str);  // free malloc'ed space when done
    new_str = NULL;

    return 0;
}
```

**تحذير — functions strings C و memory الوجهة**

> كثير من functions strings C (وأبرزها `strcpy` و`strcat`) تخزّن نتائجها بتتبع وسيط مؤشّر string *وجهة* (`char *`) والكتابة إلى الموقع الذي يشير إليه. وتفترض هذه الـ functions أن الوجهة تحتوي memory كافية لتخزين النتيجة. لذا، بصفتك مبرمجاً، يجب أن تضمن توفر memory كافية في الوجهة قبل استدعاء هذه الـ functions.
>
> وسيؤدي الفشل في تخصيص memory كافية إلى نتائج غير معرّفة تتراوح بين انهيار الـ program و[ثغرات أمنية كبيرة](https://diveintosystems.org/book/C8-IA32/buffer_overflow.html#_real_world_buffer_overflow). فمثلاً، توضح الاستدعاءات التالية لـ `strcpy` و`strcat` أخطاء يرتكبها كثيراً مبرمجو C المبتدئون:
>
> ```c
> // Attempt to write a 12-byte string into a 5-character array.
> char mystr[5];
> strcpy(mystr, "hello world");
>
> // Attempt to write to a string with a NULL destination.
> char *mystr = NULL;
> strcpy(mystr, "try again");
>
> // Attempt to modify a read-only string literal.
> char *mystr = "string literal value";
> strcat(mystr, "string literals aren't writable");
> ```

### 2.6.3. Libraries for Manipulating C Strings and Characters (2.6.3. مكتبات التلاعب بسلاسل C والمحارف) {#_libraries_for_manipulating_c_strings_and_characters}

توفّر C عدة مكتبات بها functions للتلاعب بالـ strings النصية والـ characters. وتُعدّ مكتبة الـ strings (`string.h`) مفيدة بوجه خاص عند كتابة programs تستخدم strings C. وتحتوي مكتبتا `stdlib.h` و`stdio.h` أيضاً على functions للتلاعب بالـ strings، وتحتوي مكتبة `ctype.h` على functions للتلاعب بقيم الـ characters الفردية.

عند استخدام functions مكتبة strings C، من المهم تذكّر أن معظمها لا يخصّص مساحة للـ strings التي يتلاعب بها، ولا يتحقق من أنك تمرّر strings صالحة؛ فيجب على برنامجك تخصيص مساحة للـ strings التي ستستخدمها مكتبة strings C. وزيادةً على ذلك، إذا عدّلت function المكتبة الـ string الممرَّرة، فعلى المستدعي ضمان أن تكون الـ string منسّقة بشكل صحيح (أي أن يكون لها محرف `\0` في نهايتها). وكثيراً ما يؤدي استدعاء functions مكتبة الـ strings بقيم وسائط arrays سيئة إلى انهيار الـ program. وتحدد وثائق functions المكتبات المختلفة (مثل صفحات الدليل) ما إذا كانت function المكتبة تخصّص مساحة أم أن المستدعي مسؤول عن تمرير مساحة مخصَّصة إلى function المكتبة.

**ملاحظة — وسائط `char[]` و`char *` ونوع الإرجاع `char *`**

> يمكن تمرير arrays الـ characters المعلَنة ساكنةً والمخصَّصة ديناميكياً معاً إلى وسيط `char *` لأن اسم أي من نوعي المتغيّرين يُقيَّم إلى address أساس الـ array في الـ memory. وسيعمل الإعلان عن الوسيط بالنوع `char []` أيضاً مع values الوسائط المعلَنة ساكنةً والمخصَّصة ديناميكياً، لكن `char *` أكثر استخداماً لتحديد type وسائط الـ strings النصية (مصفوفة `char`).
>
> وإذا أرجع function string نصية (أي كان نوع إرجاعها `char *`)، فلا يمكن إسناد قيمتها المرجَعة إلا إلى متغيّر نوعه هو أيضاً `char *`؛ ولا يمكن إسنادها إلى متغيّر array معلَن ساكنةً. ويوجد هذا القيد لأن اسم متغيّر array معلَن ساكنةً ليس [value يسارية](https://diveintosystems.org/book/C1-C_intro/structs.html#_lvalues) صالحة (لا يمكن تغيير عنوان أساسه في الذاكرة)، لذا لا يمكن إسناد value مرجَعة `char *` إليه.

#### strlen وstrcpy وstrncpy {#_strlen_strcpy_strncpy}
توفّر مكتبة الـ strings دوالاً لنسخ الـ strings النصية وإيجاد طول الـ string:

```c
// returns the number of characters in the string (not including the null character)
int strlen(char *s);

// copies string src to string dst up until the first '\0' character in src
// (the caller needs to make sure src is initialized correctly and
// dst has enough space to store a copy of the src string)
// returns the address of the dst string
char *strcpy(char *dst, char *src);

// like strcpy but copies up to the first '\0' or size characters
// (this provides some safety to not copy beyond the bounds of the dst
// array if the src string is not well formed or is longer than the
// space available in the dst array); size_t is an unsigned integer type
char *strncpy(char *dst, char *src, size_t size);
```

استخدام الـ function `strcpy` غير آمن في الحالات التي قد تكون فيها string المصدر أطول من السعة الكلية لstring الوجهة. وفي هذه الحالة، ينبغي استخدام `strncpy`. ويوقف الوسيط `size` الـ function `strncpy` عن نسخ أكثر من `size` محرفاً من string `src` إلى string `dst`. وعندما يكون طول string `src` أكبر من أو يساوي `size`، تنسخ `strncpy` الـ characters `size` الأولى من `src` إلى `dst` ولا تضيف محرفاً فارغاً إلى نهاية `dst`. ونتيجةً لذلك، ينبغي للمبرمج إضافة character فارغ صراحةً إلى نهاية `dst` بعد استدعاء `strncpy`.

وفيما يلي بعض الاستخدامات المثالية لهذه الـ functions في program:

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>   // include the string library

int main(void) {
    // variable declarations that will be used in examples
    int len, i, ret;
    char str[32];
    char *d_str, *ptr;

    strcpy(str, "Hello There");
    len = strlen(str);  // len is 11

    d_str = malloc(sizeof(char) * (len+1));
    if (d_str == NULL) {
        printf("Error: malloc failed\n");
        exit(1);
    }

    strncpy(d_str, str, 5);
    d_str[5] = '\0';   // explicitly add null terminating character to end

    printf("%d:%s\n", strlen(str), str);      // prints 11:Hello There
    printf("%d:%s\n", strlen(d_str), d_str);  // prints 5:Hello

    free(d_str);

    return 0;
}
```

**ملاحظة — `strlcpy`**

> تشبه الـ function `strlcpy` الـ function `strncpy`، إلا أنها تضيف دائماً الـ character `'\0'` إلى نهاية string الوجهة. وجعل الـ string منتهية دائماً يجعلها بديلاً أكثر أماناً من strncpy لأنه لا يتطلب من المبرمج تذكر إنهاء الـ string صراحةً بـ character فارغ.
>
> ```
> // like strncpy but copies up to the first '\0' or size-1 characters
> // and null terminates the dest string (if size > 0).
> char *strlcpy(char *dest, char *src, size_t size);
> ```
>
> أضافت مكتبة GNU C في Linux الـ function `strlcpy` في إصدار حديث (2.38). وهي متاحة حالياً على بعض الأنظمة فقط، لكن توافرها سيزداد مع انتشار إصدارات أحدث من مكتبة C. ونوصي باستخدام `strlcpy` متى كان متاحاً.
>
> وعلى الأنظمة التي تتوفر فيها `strlcpy` يمكن استبدال الاستدعاء التالي لـ `strncpy` من المثال أعلاه:
>
> ```python
>   // copy up to 5 chars from str to d_str
>   strncpy(d_str, str, 5);
>   d_str[5] = '\0';   // explicitly add null terminating character to end
> ```
>
> بالاستدعاء التالي لـ `strlcpy`:
>
> ```python
>   // copy up to 5 chars from str to d_str
>   strlcpy(d_str, str, 6);  // strlcpy always adds '\0' to the end
> ```

#### strcmp وstrncmp {#_strcmp_strncmp}

توفّر مكتبة الـ strings أيضاً function لمقارنة سلسلتين نصيتين. ومقارنة متغيّري string باستخدام المعامل `==` *لا* تقارن الـ characters في السلسلتين — بل تقارن عنواني الأساس للسلسلتين فقط. فمثلاً، التعبير:

```c
if (d_str == str) { ...
```

يقارن address أساس array `char` في الـ heap الذي يشير إليه `d_str` بـ address أساس array `str` `char` المخصَّصة على المكدّس.

لمقارنة values السلسلتين، يحتاج المبرمج إما إلى كتابة code يدوياً لمقارنة values العناصر المتناظرة، أو إلى استخدام الدالتين `strcmp` أو `strncmp` من مكتبة الـ strings:

```c
int strcmp(char *s1, char *s2);
// returns 0 if s1 and s2 are the same strings
// a value < 0 if s1 is less than s2
// a value > 0 if s1 is greater than s2

int strncmp(char *s1, char *s2, size_t n);
// compare s1 and s2 up to at most n characters
```

تقارن الـ function `strcmp` الـ strings محرفاً محرفاً استناداً إلى [تمثيلها ASCII](https://diveintosystems.org/book/C4-Binary/index.html#_binary_and_data_representation). وبعبارة أخرى، تقارن values `char` في المواضع المتناظرة من مصفوفتي الوسيطين لإنتاج نتيجة مقارنة السلسلتين، وهو ما يعطي أحياناً نتائج غير بديهية. فمثلاً، ترميز ASCII لـ value `char` `'a'` *أكبر* من الترميز لـ value `char` `'Z'`. ونتيجةً لذلك، ترجع `strcmp("aaa", "Zoo")` value موجبة تشير إلى أن `"aaa"` أكبر من `"Zoo"` ويرجع الاستدعاء `strcmp("aaa", "zoo")` value سالبة تشير إلى أن `"aaa"` أقل من `"zoo"`.

وفيما يلي بعض أمثلة مقارنة الـ strings:

```c
strcpy(str, "alligator");
strcpy(d_str, "Zebra");

ret =  strcmp(str,d_str);
if (ret == 0) {
    printf("%s is equal to %s\n", str, d_str);
} else if (ret < 0) {
    printf("%s is less than %s\n", str, d_str);
} else {
    printf("%s is greater than %s\n", str, d_str);  // true for these strings
}

ret = strncmp(str, "all", 3);  // returns 0: they are equal up to first 3 chars
```

#### strcat وstrstr وstrchr {#_strcat_strstr_strchr}

يمكن لـ functions مكتبة الـ strings ربط الـ strings النصية (لاحظ أن على المستدعي ضمان أن سلسلة الوجهة تمتلك مساحة كافية لتخزين النتيجة):

```c
// append chars from src to end of dst
// returns ptr to dst and adds '\0' to end
char *strcat(char *dst, char *src)

// append the first chars from src to end of dst, up to a maximum of size
// returns ptr to dst and adds '\0' to end
char *strncat(char *dst, char *src, size_t size);
```

كما توفّر دوالاً لإيجاد الـ strings الفرعية أو values الـ characters في الـ strings:

```c
// locate a substring inside a string
// (const means that the function doesn't modify string)
// returns a pointer to the beginning of substr in string
// returns NULL if substr not in string
char *strstr(const char *string, const char *substr);

// locate a character (c) in the passed string (s)
// (const means that the function doesn't modify s)
// returns a pointer to the first occurrence of the char c in string
// or NULL if c is not in the string
char *strchr(const char *s, int c);
```

وفيما يلي بعض الأمثلة على استخدام هذه الـ functions (نحذف بعض معالجة الأخطاء للوضوح):

```c
char str[32];
char *ptr;

strcpy(str, "Zebra fish");
strcat(str, " stripes");  // str gets "Zebra fish stripes"
printf("%s\n", str);     // prints: Zebra fish stripes

strncat(str, " are black.", 8);
printf("%s\n", str);     // prints: Zebra fish stripes are bla  (spaces count)

ptr = strstr(str, "trip");
if (ptr != NULL) {
    printf("%s\n", ptr);   // prints: tripes are bla
}

ptr = strchr(str, 'e');
if (ptr != NULL) {
    printf("%s\n", ptr);   // prints: ebra fish stripes are bla
}
```

تُرجع الاستدعاءات `strchr` و`strstr` address العنصر الأول في array الوسيط بـ value character مطابقة أو بـ value string فرعية مطابقة على الترتيب. و address هذا العنصر هو بداية array من values `char` تنتهي بـ character `\0`. وبعبارة أخرى، يشير `ptr` إلى بداية string فرعية داخل string أخرى. وعند طباعة value `ptr` كstring نصية بـ `printf`، تُطبع values الـ characters بدءاً من الفهرس الذي يشير إليه `ptr`، ما يعطي النتائج المذكورة أعلاه.

#### strtok وstrtok_r {#_strtok_strtok_r}

توفّر مكتبة الـ strings أيضاً دوالاً تقسّم string نصية إلى رموز (tokens). ويشير **token (الرمز)** إلى متتالية فرعية من الـ characters في string تفصل بينها أي عدد من characters الفصل التي يختارها المبرمج.

```c
char *strtok(char *str, const char *delim);

// a reentrant version of strtok (reentrant is defined in later chapters):
char *strtok_r(char *str, const char *delim, char **saveptr);
```

تبحث الدالتان `strtok` (أو `strtok_r`) عن رموز فردية داخل string أكبر. فمثلاً، ضبط characters فصل `strtok` على مجموعة characters المسافات البيضاء يعطي الكلمات في string تحتوي أصلاً على جملة إنجليزية. أي أن كل كلمة في الجملة رمز في الـ string.

فيما يلي program مثال يستخدم `strtok` لإيجاد الكلمات الفردية كرموز في string إدخال. (ويمكن نسخه أيضاً من هنا: [strtokexample.c](https://diveintosystems.org/book/C2-C_depth/_attachments/strtokexample.c)).

```c
/*
 * Extract whitespace-delimited tokens from a line of input
 * and print them one per line.
 *
 * to compile:
 *   gcc -g -Wall strtokexample.c
 *
 * example run:
 *   Enter a line of text:        aaaaa             bbbbbbbbb          cccccc
 *
 *   The input line is:
 *         aaaaa             bbbbbbbbb          cccccc
 *   Next token is aaaaa
 *   Next token is bbbbbbbbb
 *   Next token is cccccc
 */

#include <stdlib.h>
#include <stdio.h>
#include <string.h>

int main(void) {
     /* whitespace stores the delim string passed to strtok.  The delim
      * string  is initialized to the set of characters that delimit tokens
      * We initialize the delim string to the following set of chars:
      *   ' ': space  '\t': tab  '\f': form feed  '\r': carriage return
      *   '\v': vertical tab  '\n': new line
      * (run "man ascii" to list all ASCII characters)
      *
      * This line shows one way to statically initialize a string variable
      * (using this method the string contents are constant, meaning that they
      *  cannot be modified, which is fine for the way we are using the
      *  whitespace string in this program).
      */
    char *whitespace = " \t\f\r\v\n";  /* Note the space char at beginning */

    char *token;  /* The next token in the line. */
    char *line;   /* The line of text read in that we will tokenize. */

    /* Allocate some space for the user's string on the heap. */
    line = malloc(200 * sizeof(char));
    if (line == NULL) {
        printf("Error: malloc failed\n");
        exit(1);
    }

    /* Read in a line entered by the user from "standard in". */
    printf("Enter a line of text:\n");
    line = fgets(line, 200 * sizeof(char), stdin);
    if (line == NULL) {
        printf("Error: reading input failed, exiting...\n");
        exit(1);
    }
    printf("The input line is:\n%s\n", line);

    /* Divide the string into tokens. */
    token = strtok(line, whitespace);       /* get the first token */
    while (token != NULL) {
        printf("Next token is %s\n", token);
        token = strtok(NULL, whitespace);     /* get the next token */
    }

    free(line);

    return 0;
}
```

#### sprintf {#_sprintf}

توفّر مكتبة `stdio` في C أيضاً دوالاً تتلاعب بـ strings C. وربما يكون أكثرها فائدة الـ function `sprintf`، التي «تطبع» إلى string نصية بدلاً من طباعة الإخراج إلى طرفية:

```c
// like printf(), the format string allows for placeholders like %d, %f, etc.
// pass parameters after the format string to fill them in
int sprintf(char *s, const char *format, ...);
```

تهيّئ `sprintf` محتويات string نصية من values أنواع مختلفة. ويشبه وسيطها `format` وسائط `printf` و`scanf`. وفيما يلي بعض الأمثلة:

```c
char str[64];
float ave = 76.8;
int num = 2;

// initialize str to format string, filling in each placeholder with
// a char representation of its arguments' values
sprintf(str, "%s is %d years old and in grade %d", "Henry", 12, 7);
printf("%s\n", str);  // prints: Henry is 12 years old and in grade 7

sprintf(str, "The average grade on exam %d is %g", num, ave);
printf("%s\n", str);  // prints: The average grade on exam 2 is 76.8
```

#### Functions for Individual Character Values (دوال قيم المحارف الفردية) {#_functions_for_individual_character_values}

تحتوي مكتبة C القياسية (`stdlib.h`) على مجموعة functions للتلاعب بقيم `char` الفردية واختبارها، منها:

```c
#include <stdlib.h>   // include stdlib and ctypes to use these
#include <ctype.h>

int islower(ch);
int isupper(ch);       // these functions return a non-zero value if the
int isalpha(ch);       // test is TRUE, otherwise they return 0 (FALSE)
int isdigit(ch);
int isalnum(ch);
int ispunct(ch);
int isspace(ch);
char tolower(ch);     // returns ASCII value of lower-case of argument
char toupper(ch);
```

وفيما يلي بعض الأمثلة على استخدامها:

```c
char str[64];
int len, i;

strcpy(str, "I see 20 ZEBRAS, GOATS, and COWS");

if ( islower(str[2]) ){
    printf("%c is lower case\n", str[2]);   // prints: s is lower case
}

len = strlen(str);
for (i = 0; i < len; i++) {
    if ( isupper(str[i]) ) {
        str[i] = tolower(str[i]);
    } else if( isdigit(str[i]) ) {
        str[i] = 'X';
    }
}
printf("%s\n", str);  // prints: i see XX zebras, goats, and cows
```

#### Functions to Convert Strings to Other Types (دوال تحويل السلاسل إلى أنواع أخرى) {#_functions_to_convert_strings_to_other_types}

تحتوي `stdlib.h` أيضاً على functions للتحويل بين الـ strings النصية وأنواع C الأخرى. فمثلاً:

```c
#include <stdlib.h>

int atoi(const char *nptr);     // convert a string to an integer
double atof(const char *nptr);  // convert a string to a float
```

وفيما يلي مثال:

```c
printf("%d %g\n", atoi("1234"), atof("4.56"));
```

لمزيد من المعلومات عن هذه الـ functions وغيرها من functions مكتبة C (بما في ذلك ما تفعله، وصيغة وسائطها، وما ترجعه، والترويسات التي يجب تضمينها لاستخدامها)، انظر [صفحات الدليل man](http://www.cs.swarthmore.edu/~newhall/unixhelp/man.html). فمثلاً، لعرض صفحة دليل `strcpy`، شغّل:

```bash
$ man strcpy
```

قدّمنا في الفصل السابق [أنواع structs C](https://diveintosystems.org/book/C1-C_intro/structs.html#_structs). ونغوص في هذا الفصل أعمق في structs C، ونفحص الـ structs المخصَّصة ساكنةً وديناميكياً، ونجمع الـ structs والمؤشّرات لإنشاء أنواع وبنى data أكثر تعقيداً.

نبدأ بنظرة سريعة على الـ structs المعلَنة ساكنةً. انظر الفصل السابق لمزيد من التفاصيل.

### 2.7.1. Review of the C struct Type (2.7.1. مراجعة نوع البنية struct في C) {#_review_of_the_c_struct_type}

يمثّل type **struct (البنية)** مجموعة غير متجانسة من الـ data؛ وهو آلية لمعالجة مجموعة من الـ types المختلفة كوحدة واحدة متماسكة.

ويتضمّن تعريف أنواع `struct` واستخدامها في programs C ثلاث خطوات:

1. عرّف type `struct` يحدد values الحقول وأنواعها.
2. أعلن متغيّرات من النوع `struct`.
3. استخدم *صيغة النقطة* للوصول إلى values الحقول الفردية في المتغيّر.

في C، الـ structs [values يسارية](https://diveintosystems.org/book/C1-C_intro/structs.html#_lvalues) (يمكن أن تظهر في الجانب الأيسر من عبارة إسناد). و value متغيّر `struct` هي محتوى ذاكرته (كل البايتات المكوّنة لقيم حقوله). وعند استدعاء functions بوسائط `struct`، تُنسخ value وسيطة `struct` (نسخة من كل بايتات جميع حقولها) إلى وسيط الـ function `struct`.

عند البرمجة بالـ structs، وخصوصاً عند الجمع بين الـ structs والـ arrays، من الجوهري التفكير بعناية في type كل تعبير. فكل حقل في `struct` يمثّل نوعاً محدداً، وتتبع صياغة الوصول إلى values الحقول ودلالات تمرير values الحقول الفردية إلى الـ functions النوع المحدد لتلك الحقول.

يوضح [program المثال الكامل](https://diveintosystems.org/book/C2-C_depth/_attachments/struct_review.c) التالي تعريف type `struct`، والإعلان عن متغيّرات من ذلك النوع، والوصول إلى values الحقول، وتمرير الـ structs وقيم الحقول الفردية إلى الـ functions. (نحذف بعض معالجة الأخطاء والتعليقات للوضوح).

```c
#include <stdio.h>
#include <string.h>

/* define a new struct type (outside function bodies) */
struct studentT {
    char  name[64];
    int   age;
    float gpa;
    int   grad_yr;
};

/* function prototypes */
int checkID(struct studentT s1, int min_age);
void changeName(char *old, char *new);

int main(void) {
    int can_vote;
    // declare variables of struct type:
    struct studentT student1, student2;

    // access field values using .
    strcpy(student1.name, "Ruth");
    student1.age = 17;
    student1.gpa = 3.5;
    student1.grad_yr = 2021;

    // structs are lvalues
    student2 = student1;
    strcpy(student2.name, "Frances");
    student2.age = student1.age + 4;

    // passing a struct
    can_vote = checkID(student1, 18);
    printf("%s %d\n", student1.name, can_vote);

    can_vote = checkID(student2, 18);
    printf("%s %d\n", student2.name, can_vote);

    // passing a struct field value
    changeName(student2.name, "Kwame");
    printf("student 2's name is now %s\n", student2.name);

    return 0;
}

int checkID(struct studentT s, int min_age) {
    int ret = 1;

    if (s.age < min_age) {
        ret = 0;
        // changes age field IN PARAMETER COPY ONLY
        s.age = min_age + 1;
    }
    return ret;
}

void changeName(char *old, char *new) {
    if ((old == NULL) || (new == NULL)) {
        return;
    }
    strcpy(old,new);
}
```

وعند التشغيل، ينتج الـ program:

```
Ruth 0
Frances 1
student 2's name is now Kwame
```

عند التعامل مع الـ structs، من المهم بشكل خاص التفكير في أنواع `struct` وحقولها. فمثلاً، عند تمرير `struct` إلى function، يحصل الوسيط على نسخة من value الـ struct (نسخة من كل بايتات الوسيطة). وبالتالي، فإن التغييرات في values حقول الوسيط *لا* تغيّر value الوسيطة. ويوضح الـ program السابق هذا السلوك في الاستدعاء `checkID` الذي يعدّل حقل العمر في الوسيط. ولا أثر للتغييرات في `checkID` في value حقل العمر المقابل في الوسيطة.

وعند تمرير حقل من `struct` إلى function، تطابق الدلالات type الحقل (نوع وسيط الدالة). فمثلاً، في الاستدعاء `changeName`، تُنسخ value حقل `name` (عنوان أساس مصفوفة `name` داخل بنية `student2`) إلى الوسيط `old`، أي أن الوسيط يشير إلى مجموعة عناصر الـ array نفسها في الـ memory التي تشير إليها وسيطته. وهكذا، يؤدي تغيير عنصر من الـ array في الـ function إلى تغيير value العنصر في الوسيطة أيضاً؛ فتطابق دلالات تمرير حقل `name` type حقل `name`.

### 2.7.2. Pointers and Structs (2.7.2. المؤشّرات والبنى) {#_pointers_and_structs}

كما في أنواع C الأخرى، يمكن للمبرمجين الإعلان عن متغيّر كمؤشّر إلى type `struct` معرَّف من المستخدم. وتشبه دلالات استخدام متغيّر مؤشّر `struct` دلالات أنواع المؤشّرات الأخرى مثل `int *`.

تأمّل type `struct studentT` المقدَّم في مثال الـ program السابق:

```c
struct studentT {
    char  name[64];
    int   age;
    float gpa;
    int   grad_yr;
};
```

يستطيع المبرمج الإعلان عن متغيّرات من النوع `struct studentT` أو `struct studentT *` (مؤشّر إلى `struct studentT`):

```c
struct studentT s;
struct studentT *sptr;

// think very carefully about the type of each field when
// accessing it (name is an array of char, age is an int ...)
strcpy(s.name, "Freya");
s.age = 18;
s.gpa = 4.0;
s.grad_yr = 2020;

// malloc space for a struct studentT for sptr to point to:
sptr = malloc(sizeof(struct studentT));
if (sptr == NULL) {
    printf("Error: malloc failed\n");
    exit(1);
}
```

لاحظ أن الاستدعاء `malloc` يهيّئ `sptr` ليشير إلى struct مخصَّصة ديناميكياً في memory الـ heap. واستخدام المعامل `sizeof` لحساب حجم الطلب الذي تطلبه `malloc` (مثل `sizeof(struct studentT)`) يضمن أن `malloc` تخصّص مساحة *لكل* values الحقول في الـ struct.

للوصول إلى الحقول الفردية في مؤشّر إلى `struct`، يجب أولاً **إلغاء الإشارة** إلى متغيّر المؤشّر. وبناءً على قواعد [إلغاء الإشارة إلى المؤشّرات](https://diveintosystems.org/book/C2-C_depth/pointers.html#_pointer_variables)، قد تُغريك نفسك بالوصول إلى حقول `struct` هكذا:

```c
// the grad_yr field of what sptr points to gets 2021:
(*sptr).grad_yr = 2021;

// the age field of what sptr points to gets s.age plus 1:
(*sptr).age = s.age + 1;
```

غير أنه لأن المؤشّرات إلى الـ structs شائعة الاستخدام جداً، توفّر C معاملاً خاصاً (`→`) يلغي الإشارة إلى `struct` ويصل إلى إحدى values حقوله معاً. فمثلاً، `sptr→year` يكافئ `(*sptr).year`. وفيما يلي بعض الأمثلة على الوصول إلى values الحقول باستخدام هذه الصياغة:

```c
// the gpa field of what sptr points to gets 3.5:
sptr->gpa = 3.5;

// the name field of what sptr points to is a char *
// (can use strcpy to init its value):
strcpy(sptr->name, "Lars");
```

يرسم [الشكل 1](#FigStructPointer) تصوراً لما قد يبدو عليه المتغيّران `s` و`sptr` في الـ memory بعد تنفيذ الـ code أعلاه. تذكّر أن `malloc` تخصّص memory من الـ heap، وتُخصَّص المتغيّرات المحلية على المكدّس.

![تُخزَّن جميع حقول الـ struct s (Freya) على المكدّس. ويخزّن المؤشّر sptr على المكدّس address heap لstruct طالب أخرى (Lars).](https://diveintosystems.org/images/dive-into-systems/c2-depth-0-structptr.webp){#FigStructPointer} الشكل 1. الفروق في تخطيط الـ memory بين struct مخصَّصة ساكنةً (بيانات على المكدّس) وstruct مخصَّصة ديناميكياً (بيانات على الكومة).

### 2.7.3. Pointer Fields in Structs (2.7.3. حقول المؤشّرات في البنى) {#_pointer_fields_in_structs}

يمكن أيضاً تعريف الـ structs بحيث تكون لها أنواع مؤشّرات كقيم حقول. فمثلاً:

```c
struct personT {
    char *name;     // for a dynamically allocated string field
    int  age;
};

int main(void) {
    struct personT p1, *p2;

    // need to malloc space for the name field:
    p1.name = malloc(sizeof(char) * 8);
    strcpy(p1.name, "Zhichen");
    p1.age = 22;

    // first malloc space for the struct:
    p2 = malloc(sizeof(struct personT));

    // then malloc space for the name field:
    p2->name = malloc(sizeof(char) * 4);
    strcpy(p2->name, "Vic");
    p2->age = 19;
    ...

    // Note: for strings, we must allocate one extra byte to hold the
    // terminating null character that marks the end of the string.
}
```

في الـ memory، ستبدو هذه المتغيّرات كما في [الشكل 2](#FigStructPointerField) (لاحظ أي الأجزاء مخصَّص على المكدّس وأيها على الكومة).

![مثال على struct ذات حقل من type مؤشّر](https://diveintosystems.org/images/dive-into-systems/c2-depth-1-structptrfield.webp){#FigStructPointerField} الشكل 2. تخطيط struct ذات حقل مؤشّر في الـ memory.

مع ازدياد تعقيد الـ structs وأنواع حقولها، كن حذراً في صياغتها. وللوصول إلى values الحقول على النحو المناسب، ابدأ من type المتغيّر الخارجي واستخدم صياغة نوعه للوصول إلى الأجزاء الفردية. فمثلاً، تحكم أنواع متغيّرات `struct` المعروضة في [الجدول 1](#TabStructFields) كيفية وصول المبرمج إلى حقولها.

**الجدول 1. أمثلة على الوصول إلى حقول الـ struct**

**التعبير**

```
 p1
```

**النوع**

```
 struct personT
```

**صياغة الوصول إلى الحقل**

```
 p1.age, p1.name
```

**التعبير**

```
 p2
```

**النوع**

```
 struct personT *
```

**صياغة الوصول إلى الحقل**

```
 p2->age, p2->name
```

وعلاوةً على ذلك، تتيح معرفة أنواع values الحقول للـ program استخدام الصياغة الصحيحة في الوصول إليها، كما توضح الأمثلة في [الجدول 2](#TabStructFieldAccess).

**الجدول 2. الوصول إلى أنواع حقول struct مختلفة**

**التعبير**

```
 p1.age
```

**النوع**

```
 int
```

**صياغة الوصول المثالية**

```
 p1.age = 18;
```

**التعبير**

```
 p2->age
```

**النوع**

```
 int
```

**صياغة الوصول المثالية**

```
 p2->age = 18;
```

**التعبير**

```
 p1.name
```

**النوع**

```
 char *
```

**صياغة الوصول المثالية**

```
 printf("%s", p1.name);
```
**التعبير**

```
 p2->name
```

**النوع**

```
 char *
```

**صياغة الوصول المثالية**

```
 printf("%s", p2->name);
```

**التعبير**

```
 p1.name[2]
```

**النوع**

```
 char
```

**صياغة الوصول المثالية**

```
 p1.name[2] = 'a';
```

**التعبير**

```
 p2->name[2]
```

**النوع**

```
 char
```

**صياغة الوصول المثالية**

```
 p2->name[2] = 'a';
```

في فحص المثال الأخير، ابدأ بالتفكير في type المتغيّر الخارجي (`p2` مؤشّر إلى `struct personT`). لذا، للوصول إلى value حقل في الـ struct، يحتاج المبرمج إلى استخدام صياغة `→` (`p2→name`). ثم تأمّل type الحقل `name`، وهو `char *` يستخدم في هذا الـ program للإشارة إلى array من values `char`. وللوصول إلى موقع تخزين `char` محدد عبر الحقل `name`، استخدم صياغة فهرسة الـ array: `p2→name[2] = 'a'`.

### 2.7.4. Arrays of Structs (2.7.4. مصفوفات البنى) {#_arrays_of_structs}

يمكن دمج الـ arrays والمؤشّرات والـ structs لإنشاء structs data أكثر تعقيداً. وفيما يلي بعض الأمثلة على الإعلان عن متغيّرات من أنواع مختلفة من arrays الـ structs:

```c
struct studentT classroom1[40];   // an array of 40 struct studentT

struct studentT *classroom2;      // a pointer to a struct studentT
                                  // (for a dynamically allocated array)

struct studentT *classroom3[40];  // an array of 40 struct studentT *
                                  // (each element stores a (struct studentT *))
```

ومرة أخرى، التفكير الدقيق جداً في أنواع المتغيّرات والحقول ضروري لفهم صياغة ودلالات استخدام هذه المتغيّرات في الـ program. وفيما يلي بعض الأمثلة على الصياغة الصحيحة للوصول إلى هذه المتغيّرات:

```c
// classroom1 is an array:
//    use indexing to access a particular element
//    each element in classroom1 stores a struct studentT:
//    use dot notation to access fields
classroom1[3].age = 21;

// classroom2 is a pointer to a struct studentT
//    call malloc to dynamically allocate an array
//    of 15 studentT structs for it to point to:
classroom2 = malloc(sizeof(struct studentT) * 15);

// each element in array pointed to by classroom2 is a studentT struct
//    use [] notation to access an element of the array, and dot notation
//    to access a particular field value of the struct at that index:
classroom2[3].year = 2013;

// classroom3 is an array of struct studentT *
//    use [] notation to access a particular element
//    call malloc to dynamically allocate a struct for it to point to
classroom3[5] = malloc(sizeof(struct studentT));

// access fields of the struct using -> notation
// set the age field pointed to in element 5 of the classroom3 array to 21
classroom3[5]->age = 21;
```

قد تبدو function تأخذ array من النوع `struct studentT` كوسيط هكذا:

```c
void updateAges(struct studentT *classroom, int size) {
    int i;

    for (i = 0; i < size; i++) {
        classroom[i].age += 1;
    }
}
```

ويمكن لـ program تمرير array من `struct studentT` معلَنة ساكنةً أو مخصَّصة ديناميكياً إلى هذه الـ function:

```c
updateAges(classroom1, 40);
updateAges(classroom2, 15);
```

تطابق دلالات تمرير `classroom1` (أو `classroom2`) إلى `updateAges` دلالات تمرير array معلَنة ساكنةً (أو مخصَّصة ديناميكياً) إلى function: إذ يشير الوسيط إلى مجموعة العناصر نفسها التي تشير إليها الوسيطة، وبالتالي تؤثر التغييرات في values الـ array داخل الـ function في عناصر الوسيطة.

يعرض [الشكل 3](#FigArrayStructFuncs) كيف قد يبدو المكدّس في الاستدعاء الثاني للـ function `updateAges` (مع إظهار مصفوفة `classroom2` الممرَّرة بقيم حقول مثالية للبنية في كل عنصر من عناصرها).

![يشير المتغيّر classroom2 في main إلى array من structs studentT على الـ heap. وعند تمرير classroom2 إلى updateAges تُنسخ values المؤشّر، فيُتحصَّل على مؤشّر آخر يشير إلى array الـ heap نفسها.](https://diveintosystems.org/images/dive-into-systems/c2-depth-2-arraystructfuncs.webp){#FigArrayStructFuncs} الشكل 3. تخطيط الـ memory لـ array من structs studentT مُرِّرت إلى function.

وكما هو الحال دائماً، يحصل الوسيط على نسخة من value وسيطته (عنوان ذاكرة المصفوفة في ذاكرة الكومة). وبالتالي، فإن تعديل عناصر الـ array في الـ function يبقى في values وسيطته (فالوسيط والوسيطة يشيران إلى المصفوفة نفسها في الذاكرة).

لا يمكن تمرير array `classroom3` إلى الـ function `updateAges` لأن نوعها ليس type وسيط الـ function نفسه: فـ `classroom3` array من `struct studentT *` لا array من `struct studentT`.

### 2.7.5. Self-Referential Structs (2.7.5. البنى ذاتية الإشارة) {#_self_referential_structs}

يمكن تعريف struct بحقول نوعها مؤشّر إلى type `struct` نفسه. ويمكن استخدام أنواع `struct` ذاتية الإشارة هذه لبناء تنفيذات مترابطة لبنى الـ data، مثل القوائم المترابطة والأشجار والرسوم البيانية.

تفاصيل أنواع الـ data هذه وتنفيذاتها المترابطة خارج نطاق هذا الكتاب. غير أننا نعرض بإيجاز مثالاً واحداً على كيفية تعريف type `struct` ذاتي الإشارة واستخدامه لإنشاء قائمة مترابطة في C. راجع كتاباً عن structs الـ data والخوارزميات لمزيد من المعلومات عن القوائم المترابطة.

**linked list (القائمة المترابطة)** إحدى طرق تنفيذ **type الـ data المجرّد «قائمة»**. وتمثّل القائمة تسلسلاً من العناصر مرتبةً بموضعها في القائمة. وفي C، يمكن تنفيذ struct data القائمة كـ array أو كقائمة مترابطة باستخدام type `struct` ذاتي الإشارة لتخزين العقد الفردية في القائمة.

ولبناء الأخيرة، يعرّف المبرمج struct `node` تحتوي عنصر قائمة واحداً ورابطاً إلى العقدة التالية في القائمة. وفيما يلي مثال يمكنه تخزين قائمة مترابطة من الـ values الصحيحة:

```c
struct node {
    int data;           // used to store a list element's data value
    struct node *next;  // used to point to the next node in the list
};
```

يمكن ربط نسخ هذا النوع `struct` معاً عبر الحقل `next` لإنشاء قائمة مترابطة.

ينشئ مقتطف الـ code المثال هذا قائمة مترابطة تحتوي ثلاثة عناصر (ويُشار إلى القائمة نفسها بالمتغيّر `head` الذي يشير إلى العقدة الأولى في القائمة):

```c
struct node *head, *temp;
int i;

head = NULL;  // an empty linked list

head = malloc(sizeof(struct node));  // allocate a node
if (head == NULL) {
    printf("Error malloc\n");
    exit(1);
}
head->data = 10;    // set the data field
head->next = NULL;  // set next to NULL (there is no next element)

// add 2 more nodes to the head of the list:
for (i = 0; i < 2; i++) {
    temp = malloc(sizeof(struct node));  // allocate a node
    if (temp == NULL) {
        printf("Error malloc\n");
        exit(1);
    }
    temp->data = i;     // set data field
    temp->next = head;  // set next to point to current first node
    head = temp;        // change head to point to newly added node
}
```

لاحظ أن المتغيّر `temp` يشير مؤقتاً إلى `node` مخصَّصة بـ malloc تُهيَّأ ثم تُضاف إلى بداية القائمة بضبط حقلها `next` ليشير إلى العقدة التي يشير إليها حالياً `head`، ثم بتغيير `head` ليشير إلى هذه العقدة الجديدة.

ستبدو نتيجة تنفيذ هذه الـ code في الـ memory كما في [الشكل 4](#FigLinkedList).

![يحتوي متغيّرا المكدّس head وtemp على address العقدة الأولى على الـ heap. ويشير حقل next في العقدة الأولى إلى العقدة الثانية التي يشير حقل next فيها إلى الثالثة. أمّا مؤشّر next في العقدة الثالثة فهو null، ما يدل على نهاية القائمة.](https://diveintosystems.org/images/dive-into-systems/c2-depth-3-linkedlist.webp){#FigLinkedList} الشكل 4. تخطيط ثلاث عقد مثال لقائمة مترابطة في الـ memory.

تدعم C دوالاً كثيرة لتنفيذ الإدخال/الإخراج القياسي وإدخال/إخراج الملفات. ونناقش في هذا القسم بعض الواجهات الأكثر استخداماً للإدخال/الإخراج في C.

### 2.8.1. Standard Input/Output (2.8.1. الإدخال/الإخراج القياسي) {#_standard_inputoutput}

يبدأ كل program قيد التشغيل بثلاثة تدفقات إدخال/إخراج افتراضية: المخرج القياسي (`stdout`)، والدخل القياسي (`stdin`)، والخطأ القياسي (`stderr`). ويمكن للـ program كتابة (طباعة) الإخراج إلى `stdout` و`stderr`، ويمكنه قراءة values الإدخال من `stdin`. ويُعرَّف `stdin` عادةً لقراءة الإدخال من لوحة المفاتيح، بينما يُخرج `stdout` و`stderr` إلى الطرفية.

توفّر مكتبة `stdio.h` في C الـ function `printf` المستخدمة للطباعة إلى المخرج القياسي والـ function `scanf` التي يمكن استخدامها لقراءة الـ values من الدخل القياسي. وتمتلك C أيضاً دوالاً لقراءة وكتابة character واحد في كل مرة (`getchar` و`putchar`)، إضافة إلى functions ومكتبات أخرى لقراءة وكتابة الـ characters إلى تدفقات الإدخال/الإخراج القياسية. ويجب على program C تضمين `stdio.h` صراحةً لاستدعاء هذه الـ functions.

يمكنك تغيير الموقع الذي يقرأ منه `stdin` و`stdout` و/أو `stderr` في program قيد التشغيل أو يكتب إليه. وإحدى طرق فعل ذلك إعادة توجيه واحد منها أو كلها للقراءة من ملف أو الكتابة إليه. وفيما يلي بعض أوامر الصدفة المثالية لإعادة توجيه `stdin` أو `stdout` أو `stderr` في program إلى ملف (حيث `$` هو موجّه الصدفة):

```bash
#  redirect a.out's stdin to read from file infile.txt:
$ ./a.out < infile.txt

#  redirect a.out's stdout to print to file outfile.txt:
$ ./a.out > outfile.txt

# redirect a.out's stdout and stderr to a file out.txt
$ ./a.out &> outfile.txt

# redirect all three to different files:
#   (< redirects stdin, 1> stdout, and 2> stderr):
$ ./a.out < infile.txt 1> outfile.txt 2> errorfile.txt
```

#### printf {#_printf}

تشبه function `printf` في C استدعاءات `print` المنسّقة في Python، حيث يحدد المستدعي string تنسيق للطباعة. وغالباً ما تحتوي string التنسيق على محددات تنسيق خاصة، منها characters خاصة تطبع علامات جدولة (`\t`) أو أسطراً جديدة (`\n`)، أو تحدد عناصر نائبة للقيم في الإخراج (`%` متبوعاً بمحدد نوع). وعند إضافة عناصر نائبة في string تنسيق تُمرَّر إلى `printf`، مرّر قيمها المقابلة كوسائط إضافية بعد string التنسيق. وفيما يلي بعض الاستدعاءات المثالية لـ `printf`:

printf.c

```c
int x = 5, y = 10;
float pi = 3.14;

printf("x is %d and y is %d\n", x, y);

printf("%g \t %s \t %d\n", pi, "hello", y);
```

وعند التشغيل، تُخرج عبارات `printf` هذه:

```
x is 5 and y is 10
3.14 	 hello 	 10
```

لاحظ كيف تُطبع characters الجدولة (`\t`) في الاستدعاء الثاني، واختلاف العناصر النائبة للتنسيق باختلاف أنواع الـ values (`%g` و`%s` و`%d`).

وفيما يلي مجموعة من العناصر النائبة للتنسيق لأنواع C الشائعة. لاحظ أن العناصر النائبة لقيم `long` و`long long` تتضمن بادئة `l` أو `ll`.

```c
%f, %g: placeholders for a float or double value
%d:     placeholder for a decimal value (char, short, int)
%u:     placeholder for an unsigned decimal
%c:     placeholder for a single character
%s:     placeholder for a string value
%p:     placeholder to print an address value

%ld:    placeholder for a long value
%lu:    placeholder for an unsigned long value
%lld:   placeholder for a long long value
%llu:   placeholder for an unsigned long long  value
```

وفيما يلي بعض الأمثلة على استخدامها:

```c
float labs;
int midterm;

labs = 93.8;
midterm = 87;

printf("Hello %s, here are your grades so far:\n", "Tanya");
printf("\t midterm: %d (out of %d)\n", midterm, 100);
printf("\t lab ave: %f\n", labs);
printf("\t final report: %c\n", 'A');
```

وعند التشغيل، سيبدو الناتج هكذا:

```
Hello Tanya, here are your grades so far:
	 midterm: 87 (out of 100)
	 lab ave: 93.800003
	 final report: A
```

تتيح لك C أيضاً تحديد عرض الحقل مع العناصر النائبة للتنسيق. وفيما يلي بعض الأمثلة:

```c
%5.3f: print float value in space 5 chars wide, with 3 places beyond decimal
%20s:  print the string value in a field of 20 chars wide, right justified
%-20s: print the string value in a field of 20 chars wide, left justified
%8d:   print the int value in a field of 8 chars wide, right justified
%-8d:  print the int value in a field of 8 chars wide, left justified
```

وفيما يلي مثال أكبر يستخدم محددات عرض الحقل مع العناصر النائبة في string التنسيق:

printf_format.c

```c
#include <stdio.h> // library needed for printf

int main(void) {
    float x, y;
    char ch;

    x = 4.50001;
    y = 5.199999;
    ch = 'a';      // ch stores ASCII value of 'a' (the value 97)

    // .1: print x and y with single precision
    printf("%.1f %.1f\n", x, y);

    printf("%6.1f \t %6.1f \t %c\n", x, y, ch);

    // ch+1 is 98, the ASCII value of 'b'
    printf("%6.1f \t %6.1f \t %c\n", x+1, y+1, ch+1);

    printf("%6.1f \t %6.1f \t %c\n", x*20, y*20, ch+2);
    return 0;
}
```

وعند التشغيل، يبدو ناتج الـ program هكذا:

```
4.5 5.2
   4.5 	    5.2 	 a
   5.5 	    6.2 	 b
  90.0 	  104.0 	 c
```

لاحظ كيف يؤدي استخدام علامات الجدولة وعرض الحقل في عبارات `printf` الثلاث الأخيرة إلى إخراج جدولي.

وأخيراً، تعرّف C عناصر نائبة لعرض الـ values بتمثيلات مختلفة:

```c
%x:     print value in hexadecimal (base 16)
%o:     print value in octal (base 8)
%d:     print value in signed decimal  (base 10)
%u:     print value in unsigned decimal (unsigned base 10)
%e:     print float or double in scientific notation
(there is no formatting option to display a value in binary)
```

وفيما يلي مثال يستخدم عناصر نائبة لطباعة الـ values بتمثيلات مختلفة:

```c
int x;
char ch;

x = 26;
ch = 'A';

printf("x is %d in decimal, %x in hexadecimal and %o in octal\n", x, x, x);
printf("ch value is %d which is the ASCII value of  %c\n", ch, ch);
```

وعند التشغيل، يبدو ناتج الـ program هكذا:

```
x is 26 in decimal, 1a in hexadecimal and 32 in octal
ch value is 65 which is the ASCII value of  A
```

#### scanf {#_scanf}

توفّر الـ function `scanf` طريقة لقراءة الـ values من `stdin` (عادةً من المستخدم الذي يدخلها عبر لوحة المفاتيح) وتخزينها في متغيّرات الـ program. والـ function `scanf` صارمة بعض الشيء بشأن الصيغة الدقيقة التي يدخل بها المستخدم الـ data، ما قد يجعلها حساسة لإدخال المستخدم السيئ التكوين.

تشبه وسائط الـ function `scanf` وسائط `printf`: تأخذ `scanf` string تنسيق تحدد عدد values الإدخال المراد قراءتها ونوعها، تتبعها *مواقع* متغيّرات الـ program التي ينبغي تخزين الـ values فيها. وكثيراً ما تجمع الـ programs بين معامل *address* (`&`) واسم متغيّر لإنتاج موقع المتغيّر في memory الـ program — أي address الـ memory الخاص بالمتغيّر. وفيما يلي استدعاء مثال لـ `scanf` يقرأ قيمتين (`int` و`float`):

scanf_ex.c

```c
int x;
float pi;

// read in an int value followed by a float value ("%d%g")
// store the int value at the memory location of x (&x)
// store the float value at the memory location of pi (&pi)
scanf("%d%g", &x, &pi);
```

يجب فصل values الإدخال الفردية بـ character مسافة بيضاء واحد على الأقل (مثل المسافات وعلامات الجدولة والأسطر الجديدة). غير أن `scanf` تتجاوز characters المسافات البيضاء البادئة واللاحقة أثناء إيجادها بداية كل value حرفية عددية ونهايتها. ونتيجةً لذلك، يمكن للمستخدم إدخال القيمتين 8 و3.14 بأي مقدار من المسافات البيضاء قبلهما أو بعدهما (ومحرف مسافة بيضاء واحد أو أكثر بينهما)، وستقرأ `scanf` دائماً 8 وتسنِدها إلى `x`، وتقرأ 3.14 وتسنِدها إلى `pi`. فمثلاً، هذا الإدخال بمسافات كثيرة بين القيمتين سيؤدي إلى قراءة 8 وتخزينها في `x`، و3.14 وتخزينها في `pi`:

```
           8                   3.14
```

كثيراً ما يكتب المبرمجون strings تنسيق لـ `scanf` تتألف فقط من محددات العناصر النائبة دون أي characters أخرى بينها. ولقراءة العددين أعلاه، قد تبدو string التنسيق هكذا:

```c
// read in an int and a float separated by at least one white space character
scanf("%d%g",&x, &pi);
```

#### getchar وputchar {#_getchar_and_putchar}

تقرأ الدالتان `getchar` و`putchar` في C وتكتبان على التوالي value character واحد من `stdin` وإلى `stdout`. وتُفيد `getchar` بوجه خاص في programs C التي تحتاج إلى دعم كشف الأخطاء ومعالجة إدخال المستخدم السيئ التكوين بعناية (فـ `scanf` ليست متينة بهذه الطريقة).

```c
ch = getchar();  // read in the next char value from stdin
putchar(ch);     // write the value of ch to stdout
```

### 2.8.2. File Input/Output (2.8.2. إدخال/إخراج الملفات) {#_file_inputoutput}

تتضمن مكتبة الإدخال/الإخراج القياسية في C (`stdio.h`) واجهة تدفق (stream) لإدخال/إخراج الملفات. ويخزّن **file (الملف)** data دائمة: أي data تبقى بعد تنفيذ الـ program الذي أنشأها. ويمثّل الملف النصي تدفقاً من الـ characters، ويتتبع كل ملف مفتوح موضعه الحالي في تدفق الـ characters. وعند فتح ملف، يبدأ الموضع الحالي من أول character في الملف، ويتحرك نتيجة كل character يُقرأ (أو يُكتب) في الملف. ولقراءة الـ character العاشر في ملف، يجب أولاً قراءة الـ characters التسعة الأولى (أو نقل الموضع الحالي صراحةً إلى المحرف العاشر باستخدام الدالة `fseek`).

ترى واجهة ملفات C الملف كتدفق إدخال أو إخراج، وتقرأ functions المكتبة من الموضع التالي في تدفق الملف أو تكتب إليه. وتقوم الدالتان `fprintf` و`fscanf` مقام نظيرَي إدخال/إخراج الملفات للدالتين `printf` و`scanf`. وهما تستخدمان string تنسيق لتحديد ما يُكتب أو يُقرأ، وتتضمنان وسائط توفّر قيماً أو مساحة تخزين للـ data التي تُكتب أو تُقرأ. وبالمثل، توفّر المكتبة الـ functions `fputc` و`fgetc` و`fputs` و`fgets` لقراءة وكتابة characters أو strings نصية فردية إلى تدفقات الملفات. ورغم وجود مكتبات كثيرة تدعم إدخال/إخراج الملفات في C، فإننا نعرض بالتفصيل واجهة تدفق مكتبة `stdio.h` للملفات النصية فقط.

قد تحتوي الملفات النصية على characters خاصة مثل تدفقي `stdin` و`stdout`: أسطر جديدة (`'\n'`) وعلامات جدولة (`'\t'`) وغيرها. وإضافةً إلى ذلك، عند الوصول إلى نهاية data ملف، تولّد مكتبة الإدخال/الإخراج في C character نهاية ملف خاصاً (`EOF`)، يمثّل نهاية الملف. ويمكن للـ functions التي تقرأ من ملف اختبار `EOF` لتحديد متى وصلت إلى نهاية تدفق الملف.

### 2.8.3. Using Text Files in C (2.8.3. استخدام الملفات النصية في C) {#_using_text_files_in_c}

لقراءة ملف في C أو الكتابة إليه، اتبع هذه الخطوات:

*أعلن* عن متغيّر `FILE *`:

```c
FILE *infile;
FILE *outfile;
```

تنشئ هذه الإعلانات متغيّرات مؤشّرات إلى type `FILE *` معرَّف في المكتبة. ولا يمكن إلغاء الإشارة إلى هذه المؤشّرات في program تطبيقي. وبدلاً من ذلك، تشير إلى تدفق ملف محدد عند تمريرها إلى functions مكتبة الإدخال/الإخراج.

*افتح* الملف: اربط المتغيّر بتدفق ملف فعلي باستدعاء `fopen`. وعند فتح ملف، يحدد وسيط *الوضع* ما إذا كان الـ program يفتحه للقراءة (`"r"`) أو الكتابة (`"w"`) أو الإلحاق (`"a"`):

```c
infile = fopen("input.txt", "r");  // relative path name of file, read mode
if (infile == NULL) {
    printf("Error: unable to open file %s\n", "input.txt");
    exit(1);
}

// fopen with absolute path name of file, write mode
outfile = fopen("/home/me/output.txt", "w");
if (outfile == NULL) {
    printf("Error: unable to open outfile\n");
    exit(1);
}
```

ترجع الـ function `fopen` الـ value `NULL` للإبلاغ عن الأخطاء، وقد تحدث الأخطاء إذا أُعطي اسم ملف غير صالح أو لم يكن للمستخدم إذن بفتح الملف المحدد (مثلاً، عدم امتلاك أذونات كتابة لملف `output.txt`).

*استخدم* عمليات الإدخال/الإخراج للقراءة أو الكتابة أو نقل الموضع الحالي في الملف:

```c
int ch;  // EOF is not a char value, but is an int.
         // since all char values can be stored in int, use int for ch

ch = getc(infile);      // read next char from the infile stream
if (ch != EOF) {
    putc(ch, outfile);  // write char value to the outfile stream
}
```

*أغلق* الملف: استخدم `fclose` لإغلاق الملف عندما لا يعود الـ program بحاجة إليه:

```c
fclose(infile);
fclose(outfile);
```

توفّر مكتبة `stdio` أيضاً دوالاً لتغيير الموضع الحالي في ملف:

```c
// to reset current position to beginning of file
void rewind(FILE *f);

rewind(infile);

// to move to a specific location in the file:
fseek(FILE *f, long offset, int whence);

fseek(f, 0, SEEK_SET);    // seek to the beginning of the file
fseek(f, 3, SEEK_CUR);    // seek 3 chars forward from the current position
fseek(f, -3, SEEK_END);   // seek 3 chars back from the end of the file
```

### 2.8.4. Standard and File I/O Functions in `stdio.h` (2.8.4. دوال الإدخال/الإخراج القياسية وللملفات في `stdio.h`) {#_standard_and_file_io_functions_in_stdio_h}

تحتوي مكتبة `stdio.h` في C على functions كثيرة للقراءة والكتابة في الملفات وإلى التدفقات القياسية الشبيهة بالملفات (`stdin` و`stdout` و`stderr`). ويمكن تصنيف هذه الـ functions إلى functions إدخال/إخراج محرفية وسلسلية ومنسّقة. وباختصار، فيما يلي بعض التفاصيل الإضافية عن مجموعة فرعية من هذه الـ functions:

```python
// ---------------
// Character Based
// ---------------

// returns the next character in the file stream (EOF is an int value)
int fgetc(FILE *f);

// writes the char value c to the file stream f
// returns the char value written
int fputc(int c, FILE *f);

// pushes the character c back onto the file stream
// at most one char (and not EOF) can be pushed back
int ungetc(int c, FILE *f);

// like fgetc and fputc but for stdin and stdout
int getchar();
int putchar(int c);

// -------------
// String  Based
// -------------

// reads at most n-1 characters into the array s stopping if a newline is
// encountered, newline is included in the array which is '\0' terminated
char *fgets(char *s, int n, FILE *f);

// writes the string s (make sure '\0' terminated) to the file stream f
int fputs(char *s, FILE *f);

// ---------
// Formatted
// ---------

// writes the contents of the format string to file stream f
//   (with placeholders filled in with subsequent argument values)
// returns the number of characters printed
int fprintf(FILE *f, char *format, ...);

// like fprintf but to stdout
int printf(char *format, ...);

// use fprintf to print stderr:
fprintf(stderr, "Error return value: %d\n", ret);

// read values specified in the format string from file stream f
//   store the read-in values to program storage locations of types
//   matching the format string
// returns number of input items converted and assigned
//   or EOF on error or if EOF was reached
int fscanf(FILE *f, char *format, ...);

// like fscanf but reads from stdin
int scanf(char *format, ...);
```

بشكل عام، تكون `scanf` و`fscanf` حساسة للإدخال السيئ التكوين. غير أنه في إدخال/إخراج الملفات، كثيراً ما يستطيع المبرمج افتراض أن ملف الإدخال منسّق جيداً، لذا قد تكون `fscanf` متينة بما يكفي في مثل هذه الحالات. أما مع `scanf`، فسيؤدي إدخال المستخدم السيئ التكوين في الغالب إلى انهيار الـ program. وقراءة character واحد في كل مرة مع تضمين code لاختبار الـ values قبل تحويلها إلى أنواع مختلفة أكثر متانة، لكنها تتطلب من المبرمج تنفيذ وظائف إدخال/إخراج أكثر تعقيداً.

يمكن أن تتضمن string تنسيق `fscanf` الصياغة التالية التي تحدد أنواعاً مختلفة من الـ values وطرقاً مختلفة للقراءة من تدفق الملف:

```c
%d integer
%f float
%lf double
%c character
%s string, up to first white space

%[...] string, up to first character not in brackets
%[0123456789] would read in digits
%[^...] string, up to first character in brackets
%[^\n] would read everything up to a newline
```

قد يكون من الصعب ضبط string تنسيق `fscanf` بشكل صحيح، خصوصاً عند قراءة مزيج من الـ types العددية والسلسلية أو المحرفية من ملف.

وفيما يلي بضعة استدعاءات مثالية لـ `fscanf` (وواحد لـ `fprintf`) بـ strings تنسيق مختلفة (لنفترض أن استدعاءات `fopen` أعلاه نُفِّذت بنجاح):

```c
int x;
double d;
char c, array[MAX];

// write int & char values to file separated by colon with newline at the end
fprintf(outfile, "%d:%c\n", x, c);

// read an int & char from file where int and char are separated by a comma
fscanf(infile, "%d,%c", &x, &c);

// read a string from a file into array (stops reading at whitespace char)
fscanf(infile,"%s", array);

// read a double and a string up to 24 chars from infile
fscanf(infile, "%lf %24s", &d, array);

// read in a string consisting of only char values in the specified set (0-5)
// stops reading when...
//   20 chars have been read OR
//   a character not in the set is reached OR
//   the file stream reaches end-of-file (EOF)
fscanf(infile, "%20[012345]", array);

// read in a string; stop when reaching a punctuation mark from the set
fscanf(infile, "%[^.,:!;]", array);

// read in two integer values: store first in long, second in int
// then read in a char value following the int value
fscanf(infile, "%ld %d%c", &x, &b, &c);
```

في المثال الأخير أعلاه، تقرأ string التنسيق صراحةً value character بعد عدد لضمان تقدّم الموضع الحالي لتدفق الملف تقدماً صحيحاً لأي استدعاءات لاحقة لـ `fscanf`. فمثلاً، كثيراً ما يُستخدم هذا النمط لقراءة character مسافة بيضاء (مثل '\n') صراحةً (والتخلص منه)، لضمان أن يبدأ الاستدعاء التالي لـ `fscanf` من السطر التالي في الملف. وتكون قراءة character إضافي ضرورية إذا حاول الاستدعاء *التالي* لـ `fscanf` قراءة value character. وإلا، فبعدم استهلاك character السطر الجديد، سيقرأ الاستدعاء التالي لـ `fscanf` character السطر الجديد بدلاً من الـ character المقصود. أما إذا قرأ الاستدعاء التالي value عددية، فسيُتخلص تلقائياً من characters المسافات البيضاء البادئة بواسطة `fscanf`، ولا يحتاج المبرمج إلى قراءة الـ character `\n` صراحةً من تدفق الملف.

عُرضت تقريباً كل لغة البرمجة C في الأقسام السابقة. ونغطي في هذا القسم بعض ميزات لغة C المتقدمة المتبقية وبعض موضوعات البرمجة والتصريف المتقدمة في C:

- [ثوابت C وعبارة `switch` والـ types المعدودة typedef](https://diveintosystems.org/book/C2-C_depth/advanced_switch.html#_c_switch_stmt_)
- [وسائط سطر الأوامر](https://diveintosystems.org/book/C2-C_depth/advanced_cmd_line_args.html#_c_cmd_line_args_)
- [type `void *` وإعادة تحويل الـ types](https://diveintosystems.org/book/C2-C_depth/advanced_voidstar.html#_c_voidstar_recasting_)
- [حساب المؤشّرات](https://diveintosystems.org/book/C2-C_depth/advanced_pointer_arithmetic.html#_c_ptr_arith_)
- [مكتبات C: الاستخدام والتصريف والربط](https://diveintosystems.org/book/C2-C_depth/advanced_libraries.html#_c_link_load_)
- [كتابة مكتباتك الخاصة في C واستخدامها](https://diveintosystems.org/book/C2-C_depth/advanced_writing_libraries.html#_c_libraries_) (وتقسيم برنامجك إلى وحدات متعددة (ملفات `.c` و`.h`))
- [تصريف code C المصدرية إلى لغة التجميع](https://diveintosystems.org/book/C2-C_depth/advanced_assembly.html#_c_compiling_to_assemb_).

الثوابت وعبارات switch والـ types المعدودة وtypedef ميزات من لغة C مفيدة لإنشاء code أكثر قابلية للقراءة وأكثر قابلية للصيانة. وتُستخدم الثوابت والـ types المعدودة وtypedef لتعريف أسماء بديلة للقيم الحرفية والـ types في الـ programs. ويمكن استخدام عبارات switch بدلاً من بعض strings عبارات `if-else if` المتتابعة.

#### C Constants (ثوابت C) {#_c_constants_}
**constant (الثابت)** اسم بديل لـ value حرفية في C. وتُستخدم الثوابت بدلاً من الـ value الحرفية لجعل الـ code أكثر قابلية للقراءة وأسهل في التعديل. وفي C، تُعرَّف الثوابت خارج جسم function بالصياغة التالية:

```c
#define const_name (literal_value)
```

وفيما يلي مثال على program جزئي يعرّف ثلاثة ثوابت (`N` و`PI` و`NAME`) ويستخدمها:

```c
#include <stdio.h>
#include <stdlib.h>

#define N    (20)        // N:  alias for the literal value 20
#define PI   (3.14)      // PI: alias for the literal value 3.14
#define NAME ("Sarita")  // NAME: alias for the string literal "Sarita"

int main(void) {
  int array[N];   // an array of 20 ints
  int *d_arr, i;
  double area, circ, radius;

  radius = 12.3;
  area = PI*radius*radius;
  circ = 2*PI*radius;

  d_arr = malloc(sizeof(int)*N);
  if(d_arr == NULL) {
    printf("Sorry, %s, malloc failed!\n", NAME);
    exit(1);
  }
  for(i=0; i < N; i++) {
    array[i] = i;
    d_arr[i] = i*2;
  }
  ...
```

استخدام الثوابت يجعل الـ code أكثر قابلية للقراءة (ففي تعبير ما، لـ `PI` معنى أكبر من `3.14`). كما يجعل استخدام الثوابت الـ code أسهل في التعديل. فمثلاً، لتغيير حدود الـ arrays ودقة value pi في الـ program أعلاه، لا يحتاج المبرمج إلا إلى تغيير تعريفات ثوابتها وإعادة التصريف؛ وستستخدم كل الـ code التي تستعمل الثابت قيمه الجديدة. فمثلاً:

```c
#define N    (50)        // redefine N from 20 to 50
#define PI   (3.14159)   // redefine PI to higher precision

int main(void) {
  int array[N];  // now allocates an array of size 50
  ...
  area = PI*radius*radius;        // now uses 3.14159 for PI
  d_arr = malloc(sizeof(int)*N);  // now mallocs array of 50 ints
  ...
  for(i=0; i < N; i++) {    // now iterates over 50 elements
  ...
```

من المهم تذكّر أن الثوابت ليست قيماً يسارية — فهي أسماء بديلة لقيم حرفية من أنواع C. ونتيجةً لذلك، لا يمكن تغيير قيمها وقت التشغيل كما يُفعل بقيم المتغيّرات. فالـ code التالية مثلاً تسبب خطأ تصريف:

```c
#define N  20

int main(void) {
  ...
  N = 50;  // compilation error: `20 = 50` is not valid C
```

#### Switch statements (عبارات switch) {#_c_switch_}

يمكن استخدام عبارة `switch` في C بدلاً من بعض تسلسلات code `if`-`else if`، لا كلها. ورغم أن `switch` لا توفّر قدرة تعبيرية إضافية للغة البرمجة C، فإنها كثيراً ما تعطي تسلسلات تفرّع code أكثر إيجازاً. وقد تتيح أيضاً للمصرّف إنتاج code تفرّع تنفَّذ بكفاءة أعلى من code `if`-`else if`  المكافئة.

تبدو صياغة عبارة `switch` في C هكذا:

```c
switch (<expression>) {

   case <literal value 1>:
        <statements>;
        break;         // breaks out of switch statement body
   case <literal value 2>:
        <statements>;
        break;         // breaks out of switch statement body
   ...
   default:            // default label is optional
        <statements>;
}
```

وتُنفَّذ عبارة switch كما يلي:

1. تُقيَّم `expression` أولاً.
2. بعد ذلك، يبحث `switch` عن value حرفية `case` تطابق value التعبير.
3. عند إيجاد value حرفية `case` مطابقة، يبدأ تنفيذ العبارات التي تليها مباشرة.
4. وإذا لم توجد `case` مطابقة، يبدأ تنفيذ العبارات في التسمية `default` إن وُجدت.
5. وإلا فلا تُنفَّذ أي عبارات في جسم عبارة `switch`.

وبعض القواعد المتعلقة بعبارات `switch`:

- يجب أن تكون الـ value المرتبطة بكل `case` value حرفية — إذ *لا يمكن* أن تكون تعبيراً. ويُطابق التعبير الأصلي في *التساوي* فقط مع الـ values الحرفية المرتبطة بكل `case`.
- يوقف الوصول إلى عبارة `break` تنفيذ جميع العبارات المتبقية داخل جسم عبارة `switch`. أي أن `break` يخرج من جسم عبارة `switch` ويواصل التنفيذ بالعبارة التالية بعد كتلة `switch` بأكملها.
- تحدد عبارة `case` ذات الـ value المطابقة نقطة البداية في تسلسل عبارات C التي ستُنفَّذ — إذ ينقل التنفيذ إلى موضع داخل جسم `switch` لبدء تنفيذ الـ code. وهكذا، إذا لم توجد عبارة `break` في نهاية `case` معيّن، تُنفَّذ العبارات الواقعة تحت عبارات `case` التالية بالترتيب حتى تُنفَّذ عبارة `break` أو يُبلَغ نهاية جسم عبارة `switch`.
- التسمية `default` اختيارية. وإذا وُجدت، فيجب أن تكون في النهاية.

وفيما يلي program مثال يحتوي عبارة `switch`:

```c
#include <stdio.h>

int main(void) {
    int num, new_num = 0;

    printf("enter a number between 6 and 9: ");
    scanf("%d", &num);

    switch(num) {
        case 6:
            new_num = num + 1;
            break;
        case 7:
            new_num = num;
            break;
        case 8:
            new_num = num - 1;
            break;
        case 9:
            new_num = num + 2;
            break;
        default:
            printf("Hey, %d is not between 6 and 9\n", num);
    }
    printf("num %d  new_num %d\n", num, new_num);
    return 0;
}
```

وفيما يلي بعض تشغيلات هذا المثال:

```
./a.out
enter a number between 6 and 9: 9
num 9  new_num 11

./a.out
enter a number between 6 and 9: 6
num 6  new_num 7

./a.out
enter a number between 6 and 9: 12
Hey, 12 is not between 6 and 9
num 12  new_num 0
```

#### Enumerated Types (الأنواع المعدودة) {#_enumerated_types}

**enumerated type (النوع المعدود)** (`enum`) طريقة لتعريف مجموعة من ثوابت الأعداد الصحيحة المترابطة. وكثيراً ما تُستخدم عبارات switch والـ types المعدودة معاً.

وينبغي تعريف النوع المعدود خارج جسم function، بالصياغة التالية (`enum` كلمة مفتاحية في C):

```c
enum type_name {
   CONST_1_NAME,
   CONST_2_NAME,
   ...
   CONST_N_NAME
};
```

لاحظ أن حقول الثوابت تُحدَّد بقائمة أسماء مفصولة بفواصل ولا تُعطى قيماً صراحةً. وبشكل افتراضي، يُسنَد إلى الثابت الأول في القائمة الـ value 0، وإلى الثاني الـ value 1، وهكذا.

وفيما يلي مثال على تعريف type معدود لأيام الأسبوع:

```c
enum days_of_week {
   MON,
   TUES,
   WED,
   THURS,
   FRI
};
```

يُعلَن متغيّر من value type معدود باستخدام اسم النوع `enum type_name`، ويمكن استخدام values الثوابت التي يعرّفها في التعبيرات. فمثلاً:

```c
enum days_of_week day;

day = THURS;

if (day > WED) {
  printf("The weekend is arriving soon!\n");
}
```

يشبه النوع المعدود تعريف مجموعة ثوابت باستخدام `#define` هكذا:

```c
#define MON    0
#define TUES   1
#define WED    2
#define THURS  3
#define FRI    4
```

يمكن استخدام values الثوابت في النوع المعدود بطريقة مشابهة لاستخدام الثوابت لجعل الـ program أسهل قراءة والـ code أسهل تحديثاً. غير أن للنوع المعدود ميزة تجميع مجموعة ثوابت أعداد صحيحة مترابطة معاً. وهو أيضاً تعريف type، لذا يمكن الإعلان عن متغيّرات ووسائط من type معدود، بينما الثوابت أسماء بديلة لقيم حرفية. وإضافةً إلى ذلك، في الـ types المعدودة تُسنَد الـ values المحددة لكل ثابت ضمنياً بالتسلسل بدءاً من `0` فلا يحتاج المبرمج إلى تحديد value كل ثابت.

ومن الميزات الجميلة الأخرى للأنواع المعدودة سهولة إضافة ثوابت إلى المجموعة أو حذفها دون الحاجة إلى تغيير قيمها كلها. فمثلاً، إذا أراد المستخدم إضافة السبت والأحد إلى مجموعة الأيام والحفاظ على الترتيب النسبي للأيام، فيمكنه إضافتهما إلى تعريف النوع المعدود دون الحاجة إلى إعادة تعريف values الأيام الأخرى صراحةً كما قد يحتاج مع تعريفات ثوابت `#define`:

```c
enum days_of_week {
   SUN,        // SUN will now be 0
   MON,        // MON will now be 1, and so on
   TUES,
   WED,
   THURS,
   FRI,
   SAT
};
```

ورغم إسناد الـ values ضمنياً إلى ثوابت النوع المعدود، يمكن للمبرمج أيضاً إسناد values محددة إليها باستخدام صياغة `= val`. فمثلاً، إذا أراد المبرمج أن تبدأ values أيام الأسبوع من 1 بدلاً من 0، فيمكنه فعل ما يلي:

```c
enum days_of_week {
   SUN = 1,  // start the sequence at 1
   MON,      // this is 2 (next value after 1)
   TUES,     // this is 3, and so on
   WED,
   THURS,
   FRI,
   SAT
};
```

ولأن النوع المعدود يعرّف أسماء بديلة لمجموعة values حرفية `int`، تُطبع value النوع المعدود بقيمته `int` لا باسم الاسم البديل. فمثلاً، بالنظر إلى التعريف أعلاه لـ `enum days_of_week`، يطبع ما يلي `3` لا الـ string `"TUES"`:

```c
enum days_of_week day;

day = TUES;
printf("Today is %d\n", day);
```

كثيراً ما تُستخدم الـ types المعدودة مع عبارات switch كما في الـ code المثالية أدناه. ويوضح المثال أيضاً عبارة switch بعدة حالات مرتبطة بمجموعة العبارات نفسها، وعبارة case لا تحتوي `break` قبل عبارة case التالية (عندما يكون `val` هو `FRI`، تُنفَّذ عبارتا `printf` قبل مصادفة `break`؛ وعندما يكون `val` هو `MON` أو `WED`، تُنفَّذ عبارة واحدة فقط من عبارات `printf` قبل `break`):

```c
// an int because we are using scanf to assign its value
int val;

printf("enter a value between %d and %d: ", SUN, SAT);
scanf("%d", &val);

switch (val) {
  case FRI:
     printf("Orchestra practice today\n");
  case MON:
  case WED:
     printf("PSYCH 101 and CS 231 today\n");
     break;
  case TUES:
  case THURS:
     printf("Math 311 and HIST 140 today\n");
     break;
  case SAT:
     printf("Day off!\n");
     break;
  case SUN:
     printf("Do weekly pre-readings\n");
     break;
  default:
     printf("Error: %d is not a valid day\n", val);
};
```

#### typedef {#_typedef}

توفّر C طريقة لتعريف type جديد يكون اسماً بديلاً لنوع موجود باستخدام الكلمة المفتاحية `typedef`. وبعد التعريف، يمكن الإعلان عن متغيّرات باستخدام هذا الاسم البديل الجديد للنوع. وتُستخدم هذه الميزة عادةً لجعل الـ program أكثر قابلية للقراءة واستخدام أسماء أنواع أقصر، غالباً للبنى والـ types المعدودة. وفيما يلي صيغة تعريف type جديد بـ `typedef`:

```c
typedef existing_type_name new_type_alias_name;
```

وفيما يلي program جزئي مثال يستخدم typedef:

```c
#define MAXNAME  (30)
#define MAXCLASS (40)

enum class_year {
  FIRST = 1,
  SECOND,
  JUNIOR,
  SENIOR,
  POSTGRAD
};

// classYr is an alias for enum class_year
typedef enum class_year classYr;

struct studentT {
  char name[MAXNAME];
  classYr year;     // use classYr type alias for field type
  float gpa;
};

// studentT is an alias for struct studentT
typedef struct studentT  studentT;

// ull is an alias for unsigned long long
typedef unsigned long long ull;

int main(void) {

  // declare variables using typedef type names
  studentT class[MAXCLASS];
  classYr yr;
  ull num;

  num = 123456789;
  yr = JUNIOR;
  strcpy(class[0].name, "Sarita");
  class[0].year = SENIOR;
  class[0].gpa = 3.75;

  ...
```

ولأن typedef يُستخدم كثيراً مع الـ structs، توفّر C صياغة لدمج typedef وتعريف struct معاً بوضع `typedef` قبل تعريف الـ struct وسرد اسم الاسم البديل للنوع بعد `}` المغلقة في تعريف الـ struct. فمثلاً، يعرّف ما يلي type struct `struct studentT` واسماً بديلاً للنوع باسم `studentT` معاً:

```c
typedef struct studentT {
  char name[MAXNAME];
  classYr year;     // use classYr type alias for field type
  float gpa;
} studentT;
```

ويعادل هذا التعريف كتابة typedef منفصلاً بعد تعريف الـ struct كما في المثال السابق.

يمكن جعل الـ program أكثر عمومية بقراءة وسائط سطر الأوامر، وهي تُضمَّن كجزء من الأمر الذي يدخله المستخدم لتشغيل program تنفيذي ثنائي. وتحدد values إدخال أو خيارات تغيّر سلوك الـ program وقت التشغيل. وبعبارة أخرى، يؤدي تشغيل الـ program بقيم وسائط سطر أوامر مختلفة إلى تغيّر سلوك الـ program من تشغيل لآخر دون الحاجة إلى تعديل code الـ program وإعادة تصريفه. فمثلاً، إذا أخذ program اسم ملف إدخال كوسيط سطر أوامر، فيمكن للمستخدم تشغيله بأي اسم ملف إدخال، خلافاً لـ program يشير إلى اسم ملف إدخال محدد في الـ code.

تُمرَّر أي وسائط سطر أوامر يقدمها المستخدم إلى الـ function `main` كقيم وسائط. ولكتابة program يأخذ وسائط سطر أوامر، يجب أن يتضمن تعريف الـ function `main` وسيطين، هما `argc` و`argv`:

```c
int main(int argc, char *argv[]) { ...
```

لاحظ أنه يمكن أيضاً تمثيل type الوسيط الثاني بـ `char **argv`.

يخزّن الوسيط الأول **argc** عدد الوسائط. وتمثّل قيمته عدد وسائط سطر الأوامر الممرَّرة إلى الـ function main (بما فيها اسم البرنامج). فمثلاً، إذا أدخل المستخدم

```bash
./a.out 10 11 200
```

فسيحمل `argc` الـ value 4 (يُحتسب `a.out` كوسيط سطر الأوامر الأول، و`10` و`11` و`200` كالوسائط الثلاثة الأخرى).

ويخزّن الوسيط الثاني **argv** متجه الوسائط. وهو يحتوي value كل وسيط من وسائط سطر الأوامر. ويُمرَّر كل وسيط سطر أوامر كـ value string نصية، لذا فإن type `argv` array strings نصية (أو مصفوفة من مصفوفات `char`). وتحتوي array `argv` العناصر `argc + 1`. وتخزّن العناصر `argc` الأولى strings وسائط سطر الأوامر، ويخزّن العنصر الأخير `NULL` دلالةً على نهاية قائمة وسائط سطر الأوامر. فمثلاً، في سطر الأوامر المدخل أعلاه، ستبدو array `argv` كما في [الشكل 1](#Figargv):

![مثال على قائمة argv من 5 عناصر: عناصر للقيم المدخلة الثلاث (10 و11 و200) مع ملف التنفيذ بوصفه العنصر الأول، وNULL بوصفه العنصر الأخير.](https://diveintosystems.org/images/dive-into-systems/c2-depth-0-argv.webp){#Figargv} الشكل 1. الوسيط argv الممرَّر إلى main array strings نصية. ويُمرَّر كل وسيط سطر أوامر كعنصر string منفصل في الـ array. و value العنصر الأخير NULL، دلالةً على نهاية قائمة وسائط سطر الأوامر.

كثيراً ما يريد الـ program تفسير وسيط سطر أوامر ممرَّر إلى `main` كنوع غير الـ string النصية. وفي المثال أعلاه، قد يريد الـ program استخراج الـ value الصحيحة `10` من value الـ string `"10"` في وسيط سطر أوامره الأول. وتوفّر مكتبة C القياسية دوالاً لتحويل الـ strings إلى أنواع أخرى. فمثلاً، الـ function `atoi` («a to i»، أي «ASCII to integer») تحوّل string من characters الأرقام إلى قيمتها الصحيحة المقابلة:

```c
int x;
x = atoi(argv[1]);  // x gets the int value 10
```

انظر [قسم الـ strings النصية ومكتبة الـ strings](https://diveintosystems.org/book/C2-C_depth/strings.html#_functions_to_convert_strings_to_other_types) لمزيد من المعلومات عن هذه الـ functions. و program [commandlineargs.c](https://diveintosystems.org/book/C2-C_depth/_attachments/commandlineargs.c) لمثال آخر على وسائط سطر الأوامر في C.

يمثّل type `void *` في C مؤشّراً عاماً — مؤشّراً إلى أي type، أو مؤشّراً إلى type غير محدد. وتسمح C بنوع مؤشّر عام لأن addresses الـ memory على النظام تُخزَّن دائماً بالعدد نفسه من الـ bytes (مثلاً، العناوين أربعة بايتات على أنظمة 32 بت وثمانية بايتات على أنظمة 64 بت). ونتيجةً لذلك، يحتاج كل متغيّر مؤشّر إلى عدد bytes التخزين نفسه، ولأنها كلها بالحجم نفسه، يستطيع المصرّف تخصيص مساحة لمتغيّر `void *` دون معرفة النوع الذي يشير إليه. وفيما يلي مثال:

```c
void *gen_ptr;
int x;
char ch;

gen_ptr = &x;  // gen_ptr can be assigned the address of an int
gen_ptr = &ch; // or the address of a char (or the address of any type)
```

عادةً لا يعلن المبرمجون متغيّرات من النوع `void *` كما في المثال السابق. وبدلاً من ذلك، يُستخدم عادةً لتحديد أنواع إرجاع عامة من الـ functions أو وسائط عامة للـ functions. وكثيراً ما يُستخدم type `void *` كنوع إرجاع لـ functions ترجع memory مخصَّصة حديثاً يمكن استخدامها لتخزين أي type (مثل `malloc`). ويُستخدم أيضاً كوسيط function لـ functions يمكنها أخذ أي type من الـ values. وفي هذه الحالة، تمرّر الاستدعاءات الفردية للـ function مؤشّراً إلى type محدد، ويمكن تمريره إلى وسيط الـ function `void *` لأنه يستطيع تخزين address أي type.

ولأن `void *` type مؤشّر عام، لا يمكن إلغاء الإشارة إليه مباشرةً — إذ لا يعرف المصرّف حجم الـ memory التي يشير إليها الـ address. فمثلاً، قد يشير الـ address إلى موقع تخزين `int` من أربعة bytes أو إلى موقع تخزين `char` من byte واحد في الـ memory. لذا يجب على المبرمج **إعادة تحويل** مؤشّر `void *` صراحةً إلى مؤشّر من type محدد قبل إلغاء الإشارة إليه. وتخبر إعادة التحويل المصرّف بنوع متغيّر المؤشّر المحدد، ما يتيح له توليد code الوصول الصحيحة إلى الـ memory لإلغاء الإشارة.

وفيما يلي مثالان على استخدام `void *`:

يعيد الاستدعاء `malloc` تحويل type إرجاعه `void *` إلى type المؤشّر المحدد للمتغيّر المستخدم لتخزين address memory الـ heap المرجَع:

```c
int *array;
char *str;

array = (int *)malloc(sizeof(int) * 10); // recast void * return value
str = (char *)malloc(sizeof(char) * 20);

*array = 10;
str[0] = 'a';
```

كثيراً ما يصادف الطلاب `void *` عند [إنشاء الخيوط](https://diveintosystems.org/book/C14-SharedMemory/posix.html#_hello_threading_writing_your_first_multithreaded_program). ويسمح استخدام type وسيط `void *` في function خيط للخيط بأخذ أي type من المؤشّرات الخاص بالتطبيق. وتمتلك الـ function `pthread_create` وسيطاً لـ function الخيط الرئيسية ووسيطاً `void *` لـ value الوسيطة التي تمرّرها إلى function الخيط الرئيسية التي سينفّذها الخيط المنشأ حديثاً. ويجعل استخدام الوسيط `void *` الـ function `pthread_create` function إنشاء خيوط عامة؛ إذ يمكن استخدامها للإشارة إلى أي type من مواقع الـ memory. وبالنسبة لـ program محدد يستدعي `pthread_create`، يعرف المبرمج type الوسيطة الممرَّرة إلى الوسيط `void *`، لذا يجب عليه إعادة تحويلها إلى نوعها المعروف قبل إلغاء الإشارة إليها. وفي هذا المثال، افترض أن الـ address الممرَّر إلى الوسيط `args` يحتوي address متغيّر صحيح:

```c
/*
 * an application-specific pthread main function
 * must have this function prototype: int func_name(void *args)
 *
 * any given implementation knows what type is really passed in
 *  args: pointer to an int value
 */
int my_thr_main(void *args) {
    int num;

    // first recast args to an int *, then dereference to get int value
    num = *((int *)args);  // num gets 6
    ...
}

int main(void) {
    int ret, x;
    pthread_t tid;

    x = 6;
    // pass the address of int variable (x) to pthread_create's void * param
    // (we recast &x as a (void *) to match the type of pthread_create's param)
    ret = pthread_create(&tid, NULL,
                         my_thr_main,    // a thread main function
                         (void *)(&x));  // &x will be passed to my_thr_main
    // ...
```

إذا أشار متغيّر مؤشّر إلى array، فيمكن للـ program إجراء عمليات حسابية على المؤشّر للوصول إلى أي من عناصر الـ array. وفي معظم الحالات، نوصي بعدم استخدام حساب المؤشّرات للوصول إلى عناصر الـ array: إذ يسهل الخطأ فيه ويصعب تنقيحه عند وقوعه. غير أنه قد يكون من الملائم أحياناً زيادة مؤشّر تباعاً للتكرار على array من العناصر.

عند زيادته، يشير المؤشّر إلى موقع التخزين التالي *من النوع الذي يشير إليه*. فمثلاً، زيادة مؤشّر صحيح (`int *`) تجعله يشير إلى address تخزين `int` التالي (أي العنوان الذي يبعد أربعة بايتات عن قيمته الحالية)، وزيادة مؤشّر characters تجعله يشير إلى address تخزين `char` التالي (أي العنوان الذي يبعد بايتاً واحداً عن قيمته الحالية).

في [program المثال التالي](https://diveintosystems.org/book/C2-C_depth/_attachments/pointerarith.c)، نوضح كيفية استخدام حساب المؤشّرات للتلاعب بـ array. أولاً أعلن متغيّرات مؤشّرات يطابق نوعها type عناصر الـ array:

```c
#define N 10
#define M 20

int main(void) {
    // array declarations:
    char letters[N];
    int numbers[N], i, j;
    int matrix[N][M];

    // declare pointer variables that will access int or char array elements
    // using pointer arithmetic (the pointer type must match array element type)
    char *cptr = NULL;
    int *iptr = NULL;
    ...
```

بعد ذلك، هيّئ متغيّرات المؤشّرات على address أساس الـ arrays التي ستتكرر عليها:

```c
// make the pointer point to the first element in the array
cptr = &(letters[0]); //  &(letters[0])  is the address of element 0
iptr = numbers;       // the address of element 0 (numbers is &(numbers[0]))
```

ثم، باستخدام إلغاء الإشارة إلى المؤشّر، يستطيع برنامجنا الوصول إلى عناصر الـ array. وهنا نلغي الإشارة لإسناد value إلى عنصر array ثم نزيد متغيّر المؤشّر بمقدار واحد لتقديمه ليشير إلى العنصر التالي:

```c
// initialized letters and numbers arrays through pointer variables
for (i = 0; i < N; i++) {
    // dereference each pointer and update the element it currently points to
    *cptr = 'a' + i;
    *iptr = i * 3;

    // use pointer arithmetic to set each pointer to point to the next element
    cptr++;  // cptr points to the next char address (next element of letters)
    iptr++;  // iptr points to the next int address  (next element of numbers)
}
```

لاحظ أن values المؤشّرات تُزاد داخل الـ loop في هذا المثال. وبذلك تجعل زيادة قيمتها تشير إلى العنصر التالي في الـ array. وهذا النمط يسير فعلياً عبر كل عنصر من عناصر الـ array بالطريقة نفسها التي يفعلها الوصول إلى `cptr[i]` أو `iptr[i]` في كل تكرار.

**ملاحظة — دلالات حساب المؤشّرات و function الحساب الأساسية**

> دلالات حساب المؤشّرات مستقلة عن النوع: فتغيير value أي type من المؤشّرات بمقدار `N` (أو `ptr = ptr + N`) يجعل المؤشّر يشير إلى مواقع تخزين `N` بعد قيمته الحالية (أو يجعله يشير إلى عناصر `N` بعد العنصر الحالي الذي يشير إليه). ونتيجةً لذلك، تؤدي زيادة مؤشّر من أي type إلى جعله يشير إلى موقع الـ memory التالي مباشرةً من النوع الذي يشير إليه.
>
> غير أن function الحساب الفعلية التي يولّدها المصرّف لتعبير حساب مؤشّر تختلف بحسب type متغيّر المؤشّر (وبحسب عدد البايتات التي يستخدمها النظام لتخزين النوع الذي يشير إليه). فمثلاً، زيادة مؤشّر `char` ستزيد قيمته بمقدار واحد لأن address `char` الصالح التالي يبعد بايتاً واحداً عن الموقع الحالي. أما زيادة مؤشّر `int` فستزيد قيمته بأربعة لأن address العدد الصحيح الصالح التالي يبعد أربعة bytes عن الموقع الحالي.
>
> يمكن للمبرمج ببساطة أن يكتب `ptr++` لجعل مؤشّر يشير إلى value العنصر التالي. ويولّد المصرّف code تضيف العدد المناسب من الـ bytes للنوع المقابل الذي يشير إليه. وتضبط عملية الجمع فعلياً قيمته على الـ address الصالح التالي في الـ memory من ذلك النوع.

يمكنك رؤية كيف عدّلت الـ code أعلاه عناصر الـ array بطباعة قيمها (نعرض ذلك أولاً باستخدام فهرسة المصفوفة ثم باستخدام حساب المؤشّرات للوصول إلى قيمة كل عنصر مصفوفة):

```c
printf("\n array values using indexing to access: \n");
// see what the code above did:
for (i = 0; i < N; i++) {
    printf("letters[%d] = %c, numbers[%d] = %d\n",
           i, letters[i], i, numbers[i]);
}

// we could also use pointer arith to print these out:
printf("\n array values using pointer arith to access: \n");
// first: initialize pointers to base address of arrays:
cptr = letters;  // letters == &letters[0]
iptr = numbers;
for (i = 0; i < N; i++) {
    // dereference pointers to access array element values
    printf("letters[%d] = %c, numbers[%d] = %d\n",
            i, *cptr, i, *iptr);

    // increment pointers to point to the next element
    cptr++;
    iptr++;
}
```

وهذا ما يبدو عليه الناتج:

```
 array values using indexing to access:
letters[0] = a, numbers[0] = 0
letters[1] = b, numbers[1] = 3
letters[2] = c, numbers[2] = 6
letters[3] = d, numbers[3] = 9
letters[4] = e, numbers[4] = 12
letters[5] = f, numbers[5] = 15
letters[6] = g, numbers[6] = 18
letters[7] = h, numbers[7] = 21
letters[8] = i, numbers[8] = 24
letters[9] = j, numbers[9] = 27

 array values using pointer arith to access:
letters[0] = a, numbers[0] = 0
letters[1] = b, numbers[1] = 3
letters[2] = c, numbers[2] = 6
letters[3] = d, numbers[3] = 9
letters[4] = e, numbers[4] = 12
letters[5] = f, numbers[5] = 15
letters[6] = g, numbers[6] = 18
letters[7] = h, numbers[7] = 21
letters[8] = i, numbers[8] = 24
letters[9] = j, numbers[9] = 27
```

يمكن استخدام حساب المؤشّرات للتكرار على أي قطعة متجاورة من الـ memory. وفيما يلي مثال يستخدم حساب المؤشّرات لتهيئة array ثنائية الأبعاد معلَنة ساكنةً:

```c
// sets matrix to:
// row 0:   0,   1,   2, ...,  99
// row 1: 100, 110, 120, ..., 199
//        ...
iptr = &(matrix[0][0]);
for (i = 0; i < N*M; i++) {
    *iptr = i;
    iptr++;
}

// see what the code above did:
printf("\n 2D array values inited using pointer arith: \n");
for (i = 0; i < N; i++) {
    for (j = 0; j < M; j++) {
        printf("%3d ", matrix[i][j]);
    }
    printf("\n");
}

return 0;
}
```

وسيبدو الناتج هكذا:

```
 2D array values initialized using pointer arith:
  0   1   2   3   4   5   6   7   8   9  10  11  12  13  14  15  16  17  18  19
 20  21  22  23  24  25  26  27  28  29  30  31  32  33  34  35  36  37  38  39
 40  41  42  43  44  45  46  47  48  49  50  51  52  53  54  55  56  57  58  59
 60  61  62  63  64  65  66  67  68  69  70  71  72  73  74  75  76  77  78  79
 80  81  82  83  84  85  86  87  88  89  90  91  92  93  94  95  96  97  98  99
100 101 102 103 104 105 106 107 108 109 110 111 112 113 114 115 116 117 118 119
120 121 122 123 124 125 126 127 128 129 130 131 132 133 134 135 136 137 138 139
140 141 142 143 144 145 146 147 148 149 150 151 152 153 154 155 156 157 158 159
160 161 162 163 164 165 166 167 168 169 170 171 172 173 174 175 176 177 178 179
180 181 182 183 184 185 186 187 188 189 190 191 192 193 194 195 196 197 198 199
```

يستطيع حساب المؤشّرات الوصول إلى مواقع memory متجاورة بأي نمط، بدءاً وانتهاءً في أي مكان من قطعة memory متجاورة. فمثلاً، بعد تهيئة مؤشّر على address عنصر array، يمكن تغيير قيمته بأكثر من واحد. فمثلاً:

```c
iptr = &numbers[2];
*iptr = -13;
iptr += 4;
*iptr = 9999;
```

بعد تنفيذ الـ code السابقة، ستبدو طباعة values array `numbers` هكذا (لاحظ أن القيمتين عند الفهرس 2 والفهرس 6 تغيّرتا):

```
numbers[0] = 0
numbers[1] = 3
numbers[2] = -13
numbers[3] = 9
numbers[4] = 12
numbers[5] = 15
numbers[6] = 9999
numbers[7] = 21
numbers[8] = 24
numbers[9] = 27
```

يعمل حساب المؤشّرات على الـ arrays المخصَّصة ديناميكياً أيضاً. غير أنه يجب على المبرمجين الحذر عند التعامل مع الـ arrays متعددة الأبعاد المخصَّصة ديناميكياً. فإذا استخدم program مثلاً استدعاءات `malloc` متعددة لتخصيص صفوف فردية من array ثنائية الأبعاد ([الطريقة 2، array من arrays](https://diveintosystems.org/book/C2-C_depth/arrays.html#_method_2_the_programmer_friendly_way))، فيجب إعادة ضبط المؤشّر ليشير إلى address العنصر الأول في كل صف. وإعادة ضبط المؤشّر ضرورية لأن عناصر الصف الواحد فقط تقع في addresses memory متجاورة. ومن ناحية أخرى، إذا خُصِّصت الـ array ثنائية الأبعاد باستدعاء `malloc` واحد لمساحة تساوي عدد الصفوف مضروباً في عدد الأعمدة ([الطريقة 1](https://diveintosystems.org/book/C2-C_depth/arrays.html#_method_1_memory_efficient_allocation))، فكل الصفوف في memory متجاورة (كما في المصفوفة ثنائية الأبعاد المعلَنة ساكنةً من المثال أعلاه). وفي الحالة الأخيرة، لا يحتاج المؤشّر إلا إلى التهيئة على address الأساس، ثم سيصل حساب المؤشّرات بشكل صحيح إلى أي عنصر في الـ array ثنائية الأبعاد.

تطبّق **library (المكتبة)** مجموعة من الـ functions والتعريفات التي يمكن لـ programs أخرى استخدامها. وتتألف مكتبة C من جزأين:

1. *واجهة برمجة التطبيقات* (API) للمكتبة، وهي تُعرَّف في ملف ترويسة واحد أو أكثر (ملفات `.h`) يجب تضمينها في ملفات code C المصدرية التي تخطط لاستخدام المكتبة. وتعرّف الترويسات ما تصدّره المكتبة لمستخدميها. وتشمل هذه التعريفات عادةً نماذج functions المكتبة، وقد تشمل أيضاً إعلانات أنواع أو ثوابت أو متغيّرات عامة.
2. *تنفيذ* وظائف المكتبة، ويُتاح للـ programs غالباً بصيغة ثنائية مصرَّفة مسبقاً تُ**ربط** (تضاف) إلى الملف التنفيذي الثنائي الذي ينشئه `gcc`. وقد تكون code المكتبة المصرَّفة مسبقاً في ملف أرشيف (`libsomelib.a`) يحتوي عدة ملفات `.o` يمكن ربطها ربطاً ساكناً في الملف التنفيذي وقت التصريف. أو قد تتألف بدلاً من ذلك من ملف كائن مشترك (`libsomelib.so`) يمكن ربطه ربطاً ديناميكياً وقت التشغيل في program قيد التشغيل.

فمثلاً، تطبّق مكتبة strings C مجموعة من الـ functions للتلاعب بـ strings C. ويعرّف ملف الترويسة `string.h` واجهتها، لذا يجب على أي program يريد استخدام functions مكتبة الـ strings أن يضمّن `#include `. وتنفيذ مكتبة strings C جزء من مكتبة C القياسية الأكبر (`libc`) التي يربطها مصرّف `gcc` تلقائياً في كل ملف تنفيذي ينشئه.

يتألف تنفيذ المكتبة من وحدة أو أكثر (ملفات `.c`)، وقد يتضمن إضافةً إلى ذلك ملفات ترويسة داخلية لتنفيذ المكتبة؛ وملفات الترويسة الداخلية ليست جزءاً من واجهة برمجة تطبيقات المكتبة بل من code مكتبة جيدة التصميم ومعيارية. وكثيراً ما لا يُصدَّر التنفيذ المصدري بلغة C للمكتبة إلى مستخدمها. وبدلاً من ذلك، تُتاح المكتبة بصيغة ثنائية مصرَّفة مسبقاً. وهذه الصيغ الثنائية ليست programs تنفيذية (لا يمكن تشغيلها وحدها)، لكنها توفّر code تنفيذية يمكن **ربطها** (إضافتها) في ملف تنفيذي بواسطة `gcc` وقت التصريف.

هناك مكتبات عديدة متاحة لمبرمجي C لاستخدامها. فمثلاً، مكتبة خيوط POSIX (التي نناقشها في [الفصل 10](https://diveintosystems.org/book/C14-SharedMemory/index.html#_leveraging_shared_memory_in_the_multicore_era)) تمكّن programs C متعددة الخيوط. ويمكن لمبرمجي C أيضاً تنفيذ مكتباتهم الخاصة واستخدامها (وهو ما نناقشه في [القسم التالي](https://diveintosystems.org/book/C2-C_depth/advanced_writing_libraries.html#_c_libraries_)). وتميل programs C الكبيرة إلى استخدام مكتبات C كثيرة، بعضها يربطه `gcc` ضمنياً، بينما يحتاج بعضها الآخر إلى ربط صريح بخيار سطر الأوامر `-l` لـ `gcc`.

لا تحتاج مكتبات C القياسية عادةً إلى ربط صريح بخيار `-l` أما المكتبات الأخرى فتحتاج. وكثيراً ما تحدد وثائق function مكتبة ما إذا كانت المكتبة تحتاج إلى ربط صريح عند التصريف. فمثلاً، مكتبة خيوط POSIX (`pthread`) ومكتبة `readline` تحتاجان إلى ربط صريح في سطر أوامر `gcc`:

```bash
$ gcc -o myprog myprog.c -pthread -lreadline
```

لاحظ أن ربط مكتبة خيوط POSIX حالة خاصة لا تتضمن البادئة `-l`. غير أن معظم المكتبات تُربط صراحةً في الملف التنفيذي باستخدام صياغة `-l` في سطر أوامر `gcc`. ولاحظ أيضاً أنه لا ينبغي تضمين الاسم الكامل لملف المكتبة في وسيطة `-l` لـ `gcc`؛ فملفات المكتبات تُسمّى شيئاً مثل `libreadline.so` أو `libreadline.a`، لكن البادئة `lib` واللاحقة `.so` أو `.a` في أسماء الملفات لا تُضمَّن. وقد يحتوي اسم ملف المكتبة الفعلي على أرقام إصدار (مثل `libreadline.so.8.0`) لا تُضمَّن أيضاً في خيار سطر الأوامر `-l` (`-lreadline`). وبعدم إجبار المستخدم على تحديد (أو حتى معرفة) الاسم الدقيق لملفات المكتبة المطلوب ربطها وموقعها، يكون `gcc` حراً في إيجاد أحدث إصدار من مكتبة في مسار مكتبات المستخدم. ويتيح ذلك أيضاً للمصرّف اختيار الربط الديناميكي عندما يتوفر كل من ملف كائن مشترك (`.so`) وملف أرشيف (`.a`) لمكتبة ما. وإذا أراد المستخدمون ربط المكتبات ربطاً ساكناً، فيمكنهم تحديد الربط الساكن صراحةً في سطر أوامر `gcc`. ويوفّر خيار `--static` طريقة لطلب الربط الساكن:

```bash
$ gcc -o myprog myprog.c --static -pthread -lreadline
```

#### Compilation Steps (خطوات التصريف) {#_compilation_steps_}

سيساعد توصيف خطوات تصريف program C في توضيح كيفية ربط code المكتبات في ملف تنفيذي ثنائي. نعرض أولاً خطوات التصريف ثم نناقش (مع أمثلة) أنواع الأخطاء المختلفة التي قد تحدث عند تصريف programs تستخدم مكتبات.

يحوّل مصرّف C ملف code C مصدرية (مثل `myprog.c`) إلى ملف تنفيذي ثنائي (مثل `a.out`) في أربع خطوات متميزة (إضافة إلى خطوة خامسة تحدث وقت التشغيل).

تعمل **خطوة ما قبل التصريف** أولاً وتوسّع **preprocessor directives (توجيهات المعالج الأولي)**: أي توجيهات `#` التي تظهر في program C، مثل `#define` و`#include`. وتشمل أخطاء التصريف في هذه الخطوة أخطاء صياغة في توجيهات المعالج الأولي أو عدم إيجاد `gcc` لملفات الترويسة المرتبطة بتوجيهات `#include`. ولعرض النتائج الوسيطة لخطوة ما قبل التصريف، مرّر العلامة `-E` إلى `gcc` (يمكن إعادة توجيه الناتج إلى ملف يمكن عرضه بمحرّر نصوص):

```bash
$ gcc -E  myprog.c
$ gcc -E  myprog.c  > out
$ vim out
```

تعمل **خطوة التصريف** بعد ذلك وتقوم بمعظم مهمة التصريف. فهي تحوّل code program C المصدرية (`myprog.c`) إلى code تجميع خاصة بالآلة (`myprog.s`). ولغة التجميع صورة مقروءة بشرياً من instructions code الآلة الثنائية التي يستطيع الحاسوب تنفيذها. وتشمل أخطاء التصريف في هذه الخطوة أخطاء صياغة لغة C، وتحذيرات الرموز غير المعرَّفة، والأخطاء الناتجة عن التعريفات والنماذج الأولية للـ functions المفقودة. ولعرض النتائج الوسيطة لخطوة التصريف، مرّر العلامة `-S` إلى `gcc` (ينشئ هذا الخيار ملفاً نصياً باسم `myprog.s` يحتوي ترجمة لغة التجميع لـ `myprog.c`، ويمكن عرضه في محرّر نصوص):

```bash
$ gcc -S  myprog.c
$ vim myprog.s
```

تحوّل **خطوة التجميع** code لغة التجميع إلى code كائن ثنائية قابلة لإعادة التوطين (`myprog.o`). ويحتوي ملف الكائن الناتج instructions code الآلة، لكنه ليس برنامجاً تنفيذياً كاملاً يمكن تشغيله وحده. وينتج مصرّف `gcc` على أنظمة Unix وLinux ملفات ثنائية بصيغة محددة تسمى [ELF](https://wikipedia.org/wiki/Executable_and_Linkable_Format) (صيغة قابلة للتنفيذ والربط Executable and Linkable Format). ولإيقاف التصريف بعد هذه الخطوة، مرّر العلامة `-c` إلى `gcc` (وهذا ينتج ملفاً باسم `myprog.o`). ويمكن عرض الملفات الثنائية (مثل ملفات `a.out` و`.o`) باستخدام `objdump` أو أدوات مشابهة لعرض الملفات الثنائية:

```bash
$ gcc -c  myprog.c

# disassemble functions in myprog.o with objdump:
$ objdump -d myprog.o
```

تعمل **خطوة تحرير الربط** أخيراً وتنشئ ملفاً تنفيذياً واحداً (`a.out`) من الثنائيات القابلة لإعادة التوطين (`.o`) والمكتبات (`.a` أو `.so`). وفي هذه الخطوة، يتحقق الرابط من أن أي مراجع إلى أسماء (رموز) في ملف `.o` موجودة في ملفات `.o` أو `.a` أو `.so` أخرى. فمثلاً، سيجد الرابط الـ function `printf` في مكتبة C القياسية (`libc.so`). وإذا لم يستطع الرابط إيجاد تعريف رمز ما، تفشل هذه الخطوة بخطأ يفيد بأن الرمز غير معرَّف. وتشغيل `gcc` دون علامات للتصريف الجزئي ينفّذ خطوات التصريف الأربع كلها لملف code C مصدرية (`myprog.c`) إلى ملف تنفيذي ثنائي (`a.out`) يمكن تشغيله:

```bash
$ gcc myprog.c
$ ./a.out

# disassemble functions in a.out with objdump:
$ objdump -d a.out
```

إذا ربط الملف التنفيذي الثنائي (`a.out`) code مكتبة ربطاً ساكناً (من ملفات مكتبة `.a`)، فإن `gcc` يضمّن نسخاً من functions المكتبة من ملف `.a` في ملف `a.out` الناتج. وتُ**bound (ربط)** جميع الاستدعاءات لـ functions المكتبة من التطبيق بالمواقع في ملف `a.out` التي نُسخت إليها function المكتبة. ويربط الربط اسماً بموقع في memory الـ program. فمثلاً، ربط استدعاء لـ function مكتبة باسم `gofish` يعني استبدال استخدام اسم الـ function بـ address الـ function في الـ memory (نناقش [addresses الـ memory](https://diveintosystems.org/book/C13-OS/vm.html#_memory_addresses) بمزيد من التفصيل في فصول لاحقة).

أما إذا أُنشئ `a.out` بربط مكتبة ربطاً ديناميكياً (من ملفات كائن مشترك للمكتبة `.so`)، فلا يحتوي `a.out` نسخة من code functions المكتبة من هذه المكتبات. وبدلاً من ذلك، يحتوي معلومات عن المكتبات المربوطة ديناميكياً التي يحتاجها ملف `a.out` لتشغيله. وتتطلب هذه الملفات التنفيذية خطوة ربط إضافية وقت التشغيل.

تُحتاج **خطوة الربط وقت التشغيل** إذا رُبط `a.out` بملفات كائن مشتركة أثناء تحرير الربط (الخطوة 4). وفي مثل هذه الحالات، يجب تحميل code المكتبة الديناميكية (في ملفات `.so`) وقت التشغيل وربطها بالـ program قيد التشغيل. ويسمى هذا التحميل والربط وقت التشغيل لمكتبات الكائن المشترك **dynamic linking (الربط الديناميكي)**. وعندما يشغّل المستخدم ملفاً تنفيذياً `a.out` بتبعيات كائن مشترك، ينفّذ النظام الربط الديناميكي قبل أن يبدأ الـ program تنفيذ دالته `main`.

يضيف المصرّف معلومات عن تبعيات الكائن المشترك إلى ملف `a.out` أثناء خطوة تصريف تحرير الربط (الخطوة 4). وعندما يبدأ الـ program التنفيذ، يفحص الرابط الديناميكي قائمة تبعيات الكائن المشترك ويجد ملفات الكائن المشترك ويحمّلها في الـ program قيد التشغيل. ثم يحدّث مدخلات جدول إعادة التوطين في ملف `a.out` رابطاً استخدام الـ program للرموز في الكائنات المشتركة (مثل استدعاءات دوال المكتبة) بمواقعها في ملف `.so` المحمَّل وقت التشغيل. ويبلّغ الربط وقت التشغيل عن أخطاء إذا لم يستطع الرابط الديناميكي إيجاد ملف كائن مشترك (`.so`) يحتاجه الملف التنفيذي.

تسرد أداة `ldd` تبعيات الكائن المشترك لملف تنفيذي:

```bash
$ ldd a.out
```
يستطيع **منقّح GNU (GDB)** فحص program قيد التشغيل وإظهار code الكائن المشترك المحمَّلة والمربوطة وقت التشغيل. نغطي GDB في [الفصل 3](https://diveintosystems.org/book/C3-C_debug/index.html#_c_debugging_tools). غير أن تفاصيل فحص جدول البحث عن الإجراءات (PLT)، المستخدم للربط وقت التشغيل لاستدعاءات functions المكتبات المربوطة ديناميكياً، خارج نطاق هذا الكتاب.

لمزيد من التفاصيل عن مراحل التصريف وعن أدوات فحص المراحل المختلفة، انظر: [مراحل التصريف](http://www.cs.swarthmore.edu/~newhall/unixhelp/compilecycle.html).

#### Common Compilation Errors Related to Compiling and Linking Libraries (أخطاء التصريف الشائعة المتعلقة بتصريف المكتبات وربطها) {#_common_compilation_errors_related_to_compiling_and_linking_libraries}

قد تحدث عدة أخطاء تصريف وربط لأن المبرمج نسي تضمين ملفات ترويسة المكتبة أو نسي ربط code المكتبة صراحةً. وسيساعد تحديد خطأ أو تحذير مصرّف `gcc` المرتبط بكل من هذه الأخطاء في تنقيح الأخطاء المتعلقة باستخدام مكتبات C.

تأمّل program C التالي الذي يستدعي function `libraryfunc` من مكتبة `examplelib` المتاحة كملف كائن مشترك، `libexamplelib.so`:

```c
#include <stdio.h>
#include <examplelib.h>

int main(int argc, char *argv[]) {
    int result;
    result = libraryfunc(6, MAX);
    printf("result is %d\n", result);
    return 0;
}
```

افترض أن ملف الترويسة `examplelib.h` يحتوي التعريفات في المثال التالي:

```c
#define MAX 10   // a constant exported by the library

// a function exported by the library
extern int libraryfunc(int x, int y);
```

تعني البادئة `extern` قبل نموذج الـ function أن تعريف الـ function يأتي من ملف آخر — فهو ليس في ملف `examplelib.h`، بل توفّره إحدى ملفات `.c` في تنفيذ المكتبة.

#### Forgetting to include a header file (نسيان تضمين ملف ترويسة) {#_forgetting_to_include_a_header_file}

إذا نسي المبرمج تضمين `examplelib.h` في برنامجه، أنتج المصرّف تحذيرات وأخطاء بشأن استخدام الـ program functions وثوابت مكتبة لا يعرفها. فمثلاً، إذا صرّف المستخدم برنامجه دون `#include ` سينتج `gcc` الناتج التالي:

```javascript
# '-g': add debug information, '-c': compile to .o
gcc -g -c myprog.c

myprog.c: In function main:
myprog.c:8:12: warning: implicit declaration of function libraryfunc
   result = libraryfunc(6, MAX);
            ^~~~~~~~~~~

myprog.c:8:27: error: MAX undeclared (first use in this function)
   result = libraryfunc(6, MAX);
                           ^~~
```

يخبر تحذير المصرّف الأول (`implicit declaration of function libraryfunc`) المبرمج بأن المصرّف لا يستطيع إيجاد نموذج function للـ function `libraryfunc`. وهذا مجرد تحذير من المصرّف لأن `gcc` سيفترض أن type إرجاع الـ function عدد صحيح وسيواصل تصريف الـ program. غير أنه لا ينبغي للمبرمجين *إغفال* تحذيرات كهذه! فهي تشير إلى أن الـ program لا يضمّن نموذج function قبل استخدامها في ملف `myprog.c`، وهو غالباً بسبب عدم تضمين ملف ترويسة يحتوي نموذج الـ function.

وينتج خطأ المصرّف الثاني (`MAX undeclared (first use in this function)`) عن تعريف ثابت مفقود. ولا يستطيع المصرّف تخمين value الثابت المفقود، لذا يفشل هذا التعريف المفقود بخطأ. وكثيراً ما تشير رسالة «غير معلَن» هذه إلى أن ملف ترويسة يعرّف ثابتاً أو متغيّراً عاماً مفقود أو لم يُضمَّن على النحو الصحيح.

#### Forgetting to link a library (نسيان ربط مكتبة) {#_forgetting_to_link_a_library}

إذا ضمّن المبرمج ملف ترويسة المكتبة (كما في القائمة السابقة)، لكنه نسي ربط المكتبة صراحةً في خطوة تحرير الربط (الخطوة 4) من التصريف، فسيشير `gcc` إلى ذلك بخطأ `undefined reference`:

```bash
$ gcc -g myprog.c

In function main:
myprog.c:9: undefined reference to libraryfunc
collect2: error: ld returned 1 exit status
```

ينشأ هذا الخطأ من `ld`، وهو مكوّن الرابط في المصرّف. ويشير إلى أن الرابط لا يستطيع إيجاد تنفيذ function المكتبة `libraryfunc` التي تُستدعى في السطر 9 في `myprog.c`. ويشير خطأ `undefined reference` إلى أن مكتبة تحتاج إلى ربط صريح في الملف التنفيذي. وفي هذا المثال، سيصلح تحديد `-lexamplelib` في سطر أوامر `gcc` الخطأ:

```bash
$ gcc -g myprog.c  -lexamplelib
```

#### gcc can’t find header or library files (تعذّر على gcc إيجاد ملفات ترويسة أو مكتبة) {#_gcc_cant_find_header_or_library_files}

سيفشل التصريف أيضاً بأخطاء إذا لم تكن ملفات ترويسة مكتبة أو تنفيذها موجودة في المجلدات التي يبحث فيها `gcc` افتراضياً. فمثلاً، إذا لم يستطع `gcc` إيجاد ملف `examplelib.h`، فسينتج رسالة خطأ كهذه:

```bash
$ gcc -c myprog.c -lexamplelib
myprog.c:1:10: fatal error: examplelib.h: No such file or directory
 #include <examplelib.h>
          ^~~~~~~
compilation terminated.
```

وإذا لم يستطع الرابط إيجاد نسخة `.a` أو `.so` من المكتبة لربطها في خطوة تحرير الربط من التصريف، فسيخرج `gcc` بخطأ كالتالي:

```bash
$ gcc -c myprog.c -lexamplelib
/usr/bin/ld: cannot find -lexamplelib
collect2: error: ld returned 1 exit status
```

وبالمثل، إذا لم يستطع ملف تنفيذي مربوط ديناميكياً تحديد موقع ملف كائن مشترك (مثل `libexamplelib.so`)، فسيفشل في التنفيذ وقت التشغيل بخطأ كالتالي:

```bash
$ ./a.out
./a.out: error while loading shared libraries:
        libexamplelib.so: cannot open shared object file: No such file or directory
```

لحل هذه الـ types من الأخطاء، يجب على المبرمجين تحديد خيارات إضافية لـ `gcc` للإشارة إلى مكان إيجاد ملفات المكتبة. وقد يحتاجون أيضاً إلى تعديل متغيّر البيئة `LD_LIBRARY_PATH` ليجد الرابط وقت التشغيل ملف `.so` لمكتبة.

#### Library and Include Paths (مسارات المكتبات والتضمين) {#_library_and_include_paths}

يبحث المصرّف تلقائياً في مواقع المجلدات القياسية عن ملفات الترويسة والمكتبات. فمثلاً، تخزّن الأنظمة عادةً ملفات الترويسة القياسية في `/usr/include` وملفات المكتبات في `/usr/lib` ويبحث `gcc` تلقائياً عن الترويسات والمكتبات في هذه المجلدات؛ كما يبحث `gcc` تلقائياً عن ملفات الترويسة في مجلد العمل الحالي.

وإذا لم يستطع `gcc` إيجاد ملف ترويسة أو مكتبة، فيجب على المستخدم توفير المسارات صراحةً في سطر الأوامر باستخدام `-I` و`-L`. فمثلاً، لنفترض وجود مكتبة باسم `libexamplelib.so` في `/home/me/lib`، وملف ترويستها `examplelib.h` في `/home/me/include`. ولأن `gcc` لا يعرف شيئاً عن هذين المسارين افتراضياً، يجب إخباره صراحةً بتضمين الملفات هناك لتصريف program يستخدم هذه المكتبة بنجاح:

```bash
$ gcc  -I/home/me/include -o myprog myprog.c -L/home/me/lib -lexamplelib
```

لتحديد موقع مكتبة ديناميكية (مثل `libexamplelib.so`) عند إطلاق ملف تنفيذي مربوط ديناميكياً، اضبط متغيّر البيئة `LD_LIBRARY_PATH` ليتضمن المسار إلى المكتبة. وفيما يلي أمر bash مثال يمكن تشغيله في موجّه الصدفة أو إضافته إلى ملف `.bashrc`:

```
export LD_LIBRARY_PATH=/home/me/lib:$LD_LIBRARY_PATH
```

عندما تطول أسطر أوامر `gcc` أو عندما يحتاج ملف تنفيذي إلى ملفات مصدرية وترويسة كثيرة، يساعد تبسيط التصريف باستخدام `make` و`Makefile`. وفيما يلي مزيد من المعلومات عن [make وملفات Makefile](https://diveintosystems.org/book/Appendix2/makefiles.html#_make_and_makefiles).

عادةً يقسّم المبرمجون programs C الكبيرة إلى **وحدات** منفصلة (أي ملفات `.c` منفصلة) ذات وظائف مترابطة. وتُوضع التعريفات المشتركة بين أكثر من وحدة في ملفات ترويسة (ملفات `.h`) تضمّنها الوحدات التي تحتاجها. وبالمثل، تُنفَّذ code مكتبة C أيضاً في وحدة أو أكثر (ملفات `.c`) وملف ترويسة أو أكثر (ملفات `.h`). وكثيراً ما ينفّذ مبرمجو C مكتباتهم الخاصة من الوظائف الشائعة الاستخدام. وبكتابة مكتبة، ينفّذ المبرمج الوظيفة مرة واحدة في المكتبة، ثم يستطيع استخدامها في أي program C لاحق يكتبه.

في قسم [استخدام المكتبات وتصريفها وربطها](https://diveintosystems.org/book/C2-C_depth/advanced_libraries.html#_c_link_load_)، نصف كيفية استخدام code مكتبة C وتصريفها وربطها في programs C. وفي هذا القسم، نناقش كيفية كتابة مكتباتك الخاصة في C واستخدامها. وينطبق ما نعرضه هنا أيضاً على هيكلة programs C الأكبر المكوَّنة من ملفات مصدرية وترويسة متعددة وتصريفها.

لإنشاء مكتبة في C:

1. عرّف واجهة للمكتبة في ملف ترويسة (`.h`). ويجب أن يضمّن هذا الملف أي program يريد استخدام المكتبة.
2. أنشئ تنفيذاً للمكتبة في ملف `.c` واحد أو أكثر. وتنفّذ مجموعة تعريفات الـ functions هذه وظائف المكتبة. وقد تكون بعض الـ functions functions واجهة سيستدعيها مستخدمو المكتبة، وقد تكون أخرى functions داخلية لا يمكن لمستخدمي المكتبة استدعاؤها (والدوال الداخلية جزء من التصميم المعياري الجيد لتنفيذ المكتبة).
3. صرّف صيغة ثنائية من المكتبة يمكن ربطها في الـ programs التي تستخدم المكتبة.

يمكن بناء الصيغة الثنائية للمكتبة مباشرةً من ملفها أو ملفاتها المصدرية كجزء من تصريف code التطبيق الذي يستخدم المكتبة. وتصرّف هذه الطريقة ملفات المكتبة إلى ملفات `.o` وتربطها ربطاً ساكناً في الملف التنفيذي الثنائي. وغالباً ما ينطبق تضمين المكتبات بهذه الطريقة على code مكتبة تكتبها لاستخدامك الخاص (لأنك تملك ملفاتها المصدرية `.c`)، وهي أيضاً الطريقة لبناء ملف تنفيذي من وحدات `.c` متعددة.

بدلاً من ذلك، يمكن تصريف مكتبة إلى ملف أرشيف ثنائي (`.a`) أو ملف كائن مشترك (`.so`) للـ programs التي تريد استخدام المكتبة. وفي هذه الحالات، غالباً لا يملك مستخدمو المكتبة حق الوصول إلى ملفات code C المصدرية للمكتبة، وبالتالي لا يستطيعون تصريف code المكتبة مباشرةً مع code التطبيق الذي يستخدمها. وعندما يستخدم program مكتبة مصرَّفة مسبقاً كهذه (مثل `.a` أو `.so`)، يجب ربط code المكتبة صراحةً في الملف التنفيذي باستخدام خيار سطر الأوامر `-l` لـ `gcc`.

نركّز مناقشتنا التفصيلية لكتابة code المكتبات وتصريفها وربطها على الحالة التي يملك فيها المبرمج وحدات المكتبة الفردية (سواء ملفات `.c` أو `.o`). وينطبق هذا التركيز أيضاً على تصميم programs C الكبيرة المقسَّمة إلى ملفات `.c` و`.h` متعددة وتصريفها. ونعرض بإيجاز أوامر بناء صيغ الأرشيف والكائن المشترك للمكتبات. وتتوفر معلومات إضافية عن بناء هذه الـ types من ملفات المكتبات في وثائق `gcc`، بما في ذلك صفحات الدليل لـ `gcc` و`ar`.

#### Library Details by Example (تفاصيل المكتبات بالأمثلة) {#_library_details_by_example}

فيما يلي نعرض بعض الأمثلة على إنشاء مكتباتك الخاصة واستخدامها.

**عرّف واجهة المكتبة:**

ملفات الترويسة (ملف `.h`) ملفات نصية تحتوي نماذج functions C وتعريفات أخرى — وتمثّل واجهة المكتبة. ويجب تضمين ملف ترويسة في أي تطبيق ينوي استخدام المكتبة. فمثلاً، تُخزَّن ملفات ترويسة مكتبة C القياسية عادةً في `/usr/include/` ويمكن عرضها بمحرّر:

```bash
$ vi /usr/include/stdio.h
```

وفيما يلي [ملف ترويسة مثال (`mylib.h`)](https://diveintosystems.org/book/C2-C_depth/_attachments/mylib.h) من مكتبة يحتوي بعض التعريفات لمستخدمي المكتبة.

```c
#ifndef _MYLIB_H_
#define _MYLIB_H_

// a constant definition exported by library:
#define MAX_FOO  20

// a type definition exported by library:
struct foo_struct {
    int x;
    float y;
};

// a global variable exported by library
// "extern" means that this is not a variable declaration,
// but it defines that a variable named total_times of type
// int exists in the library implementation and is available
// for use by programs using the library.
// It is unusual for a library to export global variables
// to its users, but if it does, it is important that
// extern appears in the definition in the .h file
extern int total_times;

// a function prototype for a function exported by library:
// extern means that this function definition exists
// somewhere else.
/*
 * This function returns the larger of two float values
 *  y, z: the two values
 *  returns the value of the larger one
 */
extern float bigger(float y, float z);

#endif
```

عادةً ما تحتوي ملفات الترويسة code «قالبية» خاصة حول محتوياتها:

```c
#ifndef

// header file contents

#endif
```

تضمن هذه الـ code القالبية أن المعالج الأولي للمصرّف يضمّن محتويات `mylib.h` مرة واحدة بالضبط في أي ملف C يضمّنها. ومن المهم تضمين محتويات ملف `.h` مرة واحدة فقط لتجنّب أخطاء التعريف المكرر وقت التصريف. وبالمثل، إذا نسيت تضمين ملف `.h` في program C يستخدم المكتبة، فسيولّد المصرّف تحذير `undefined symbol`.

التعليقات في ملف `.h` جزء من واجهة المكتبة، مكتوبة لمستخدميها. وينبغي أن تكون هذه التعليقات مستفيضة، تشرح التعريفات وتصف ما تفعله كل function مكتبة وما values الوسائط التي تأخذها وما ترجعه. وأحياناً يحتوي ملف `.h` أيضاً تعليقاً في المستوى الأعلى يصف كيفية استخدام المكتبة.

تعني الكلمة المفتاحية **extern** قبل تعريف المتغيّر العام ونموذج الـ function أن هذين الاسمين معرَّفان في مكان آخر. ومن المهم بشكل خاص تضمين `extern` قبل أي متغيّرات عامة تصدّرها المكتبة، لأنه يميّز تعريف الاسم والنوع (في ملف `.h`) عن إعلان المتغيّر في تنفيذ المكتبة. وفي المثال السابق، يُعلَن المتغيّر العام مرة واحدة بالضبط داخل المكتبة، لكنه يُصدَّر إلى مستخدميها عبر تعريفه `extern` في ملف `.h` الخاص بالمكتبة.

**نفّذ وظائف المكتبة:**

ينفّذ المبرمجون المكتبات في ملف `.c` واحد أو أكثر (وأحياناً ملفات `.h` داخلية). ويتضمن التنفيذ تعريفات جميع نماذج الـ functions في ملف `.h` إضافة إلى functions أخرى داخلية في تنفيذه. وكثيراً ما تُعرَّف هذه الـ functions الداخلية بالكلمة المفتاحية `static` التي تحصر إتاحتها في الوحدة (ملف `.c`) المعرَّفة فيها. وينبغي أن يتضمن تنفيذ المكتبة أيضاً تعريفات متغيّرات لأي إعلانات متغيّرات عامة `extern` في ملف `.h`. وفيما يلي [مثال على تنفيذ مكتبة (`mylib.c`)](https://diveintosystems.org/book/C2-C_depth/_attachments/mylib.c):

```c
#include <stdlib.h>

// Include the library header file if the implementation needs
// any of its definitions (types or constants, for example.)
// Use " " instead of < > if the mylib.h file is not in a
// default  library path with other standard library header
// files (the usual case for library code you write and use.)
#include "mylib.h"

// declare the global variable exported by the library
int total_times = 0;

// include function definitions for each library function:
float bigger(float y, float z) {
    total_times++;
    if (y > z) {
        return y;
    }
    return z;
}
```

**أنشئ صيغة ثنائية للمكتبة:**

لإنشاء صيغة ثنائية للمكتبة (ملف `.o`)، صرّف مع الخيار `-c`:

```bash
$ gcc -o mylib.o -c mylib.c
```

يمكن لملف `.o` واحد أو أكثر بناء نسخة أرشيف (`.a`) أو كائن مشترك (`.so`) من المكتبة.

- لبناء مكتبة ساكنة استخدم أداة الأرشيف (`ar`):

```bash
ar -rcs libmylib.a mylib.o
```

- ولبناء مكتبة مربوطة ديناميكياً، يجب بناء ملف/ملفات كائن `mylib.o` في المكتبة باستخدام **position independent code (شيفرة مستقلة عن الموقع)** (باستخدام `-fPIC`). ويمكن إنشاء ملف كائن مشترك `libmylib.so` من `mylib.o` بتحديد العلامة `-shared` إلى `gcc`:

```bash
gcc -fPIC -o mylib.o -c mylib.c
gcc -shared -o libmylib.so mylib.o
```

- غالباً ما تُبنى مكتبات الكائن المشترك والأرشيف من ملفات `.o` متعددة، فمثلاً (تذكّر أن `.o` للمكتبات المربوطة ديناميكياً تحتاج إلى بناء باستخدام العلامة `-fPIC`):

```bash
gcc -shared -o libbiglib.so file1.o file2.o file3.o file4.o
ar -rcs libbiglib.a file1.o file2.o file3.o file4.o
```

**استخدم المكتبة واربطها:**

في ملفات `.c` أخرى تستخدم هذه المكتبة:

1. ضمّن ملف ترويستها (`#include`)، و
2. اربط التنفيذ صراحةً (ملف `.o`) أثناء التصريف.

بعد تضمين ملف ترويسة المكتبة، يمكن لشيفرتك حينها استدعاء functions المكتبة (مثل [`myprog.c`](https://diveintosystems.org/book/C2-C_depth/_attachments/myprog.c)):

```c
#include <stdio.h>
#include "mylib.h"   // include library header file

int main(void) {
    float val1, val2, ret;
    printf("Enter two float values: ");
    scanf("%f%f", &val1, &val2);
    ret = bigger(val1, val2);   // use a library function
    printf("%f is the biggest\n", ret);

    return 0;
}
```

**ملاحظة — صياغة `#include` والمعالج الأولي**

> لاحظ أن صياغة `#include` لتضمين `mylib.h` تختلف عن صياغة تضمين `stdio.h`. والسبب أن `mylib.h` ليس موجوداً مع ملفات الترويسة الخاصة بالمكتبات القياسية. وللمعالج الأولي أماكن افتراضية يبحث فيها عن ملفات الترويسة القياسية. وعند تضمين ملف بصياغة `` syntax instead of the `"file.h"`، يبحث المعالج الأولي عن ملف الترويسة في تلك الأماكن القياسية.
>
> وعند تضمين `mylib.h` بين علامتي اقتباس مزدوجتين، يبحث المعالج الأولي أولاً في المجلد الحالي عن ملف `mylib.h`، ثم في أماكن أخرى تحتاج إلى إخباره صراحةً بالبحث فيها، بتحديد مسار تضمين (`-I`) لـ `gcc`. فمثلاً، إذا كان ملف الترويسة في مجلد `/home/me/myincludes` (وليس في المجلد نفسه الذي فيه ملف `myprog.c`)، فيجب تحديد المسار إلى هذا المجلد في سطر أوامر `gcc` ليجد المعالج الأولي ملف `mylib.h`:
>
> ```bash
> $ gcc -I/home/me/myincludes -c myprog.c
> ```

لتصريف program (`myprog.c`) يستخدم المكتبة (`mylib.o`) إلى ملف تنفيذي ثنائي:

```bash
$ gcc -o myprog myprog.c mylib.o
```

أو، إذا كانت ملفات تنفيذ المكتبة متاحة وقت التصريف، فيمكن بناء الـ program مباشرةً من ملفات `.c` الخاصة بالـ program والمكتبة:

```bash
$ gcc -o myprog myprog.c mylib.c
```

أو، إذا كانت المكتبة متاحة كملف أرشيف أو كائن مشترك، فيمكن ربطها باستخدام `-l` (`-lmylib`: لاحظ أن اسم المكتبة `libmylib.[a,so]`، ولكن يُضمَّن فقط الجزء `mylib` في سطر أوامر `gcc`):

```bash
$ gcc -o myprog myprog.c -L. -lmylib
```

يحدد الخيار `-L.` المسار إلى ملفات `libmylib.[so,a]` (و`.` بعد `-L` يشير إلى أنه ينبغي البحث في المجلد الحالي). وبشكل افتراضي، سيربط `gcc` مكتبة ربطاً ديناميكياً إذا استطاع إيجاد نسخة `.so`. انظر [قسم استخدام مكتبات C](https://diveintosystems.org/book/C2-C_depth/advanced_libraries.html#_c_link_load_) لمزيد من المعلومات عن الربط ومسارات الربط.

ويمكن بعد ذلك تشغيل الـ program:

```bash
$ ./myprog
```

إذا شغّلت النسخة المربوطة ديناميكياً من `myprog`، فقد تصادف خطأً كهذا:

```
/usr/bin/ld: cannot find -lmylib
collect2: error: ld returned 1 exit status
```

يعني هذا الخطأ أن الرابط وقت التشغيل لا يستطيع إيجاد `libmylib.so` وقت التشغيل. ولحل هذه المشكلة، اضبط متغيّر البيئة `LD_LIBRARY_PATH` ليتضمن المسار إلى ملف `libmylib.so`. وتستخدم تشغيلات `myprog` اللاحقة المسار الذي تضيفه إلى `LD_LIBRARY_PATH` لإيجاد ملف `libmylib.so` وتحميله وقت التشغيل. فمثلاً، إذا كان `libmylib.so` في المجلد الفرعي `/home/me/mylibs/`، شغّل هذا (مرة واحدة فقط) في موجّه صدفة bash لضبط متغيّر البيئة `LD_LIBRARY_PATH`:

```bash
$ export LD_LIBRARY_PATH=/home/me/mylibs:$LD_LIBRARY_PATH
```

يمكن للمصرّف تصريف code C إلى code لغة تجميع، ويمكنه تصريف code لغة التجميع إلى صيغة ثنائية تُربط في program تنفيذي ثنائي. نستخدم لغة تجميع IA32 و`gcc` كمثالينا على لغة التجميع والمصرّف، لكن أي مصرّف C يدعم هذه الوظيفة، ومعظم المصرّفات تدعم التصريف إلى عدد من لغات التجميع المختلفة. انظر [الفصل 8](https://diveintosystems.org/book/C8-IA32/index.html#_assembly_chapter) لتفاصيل عن code لغة التجميع والبرمجة بلغة التجميع.

تأمّل program C البسيط جداً هذا:

simpleops.c

```c
int main(void) {
    int x, y;
    x = 1;
    x = x + 2;
    x = x - 14;
    y = x*100;
    x = x + y * 6;

    return 0;
}
```

سيصرّفه مصرّف `gcc` إلى ملف نصي بلغة تجميع IA32 (`.s`) باستخدام خيار سطر الأوامر `-S` لتحديد التصريف إلى لغة التجميع وخيار سطر الأوامر `-m32` لتحديد توليد تجميع IA32:

```bash
$ gcc -m32 -S simpleops.c   # runs the assembler to create a .s text file
```

ينشئ هذا الأمر ملفاً باسم `simpleops.s` يحتوي ترجمة المصرّف للـ code C إلى تجميع IA32. ولأن ملف `.s` ملف نصي، يمكن للمستخدم عرضه (وتحريره) بأي محرّر نصوص. فمثلاً:

```bash
$ vim simpleops.s
```

تمرير علامات مصرّف إضافية يوفّر توجيهات إلى `gcc` باستخدامه ميزات أو تحسينات معينة في ترجمته للـ code من C إلى تجميع IA32.

يمكن لمصرّف `gcc` تصريف ملف code لغة تجميع، سواء أُنشئ من `gcc` أم كتبه المبرمج يدوياً، إلى صيغة code آلة ثنائية باستخدام الخيار `-c`:

```bash
$ gcc -m32 -c simpleops.s   # compiles to a relocatable object binary file (.o)
```

ويمكن بعد ذلك ربط ملف `simpleops.o` الناتج في ملف تنفيذي ثنائي (ملاحظة: يتطلب هذا تثبيت النسخة 32 بت من مكتبات النظام على نظامك):

```bash
$ gcc -m32 -o simpleops simpleops.o  # creates a 32-bit executable file
```

ينشئ هذا الأمر ملفاً تنفيذياً ثنائياً، `simpleops`، لمعماريات IA32 (وx86-64).

يمكن أن يتضمن سطر أوامر `gcc` لبناء ملف تنفيذي ملفات `.o` و`.c` التي ستُصرَّف وتُربط معاً لإنشاء الملف التنفيذي الثنائي الواحد.

توفّر الأنظمة أدوات تتيح للمستخدمين عرض الملفات الثنائية. فمثلاً، يعرض `objdump` خرائط code الآلة و code لغة التجميع في ملفات `.o`:

```bash
$ objdump -d simpleops.o
```

يمكن مقارنة هذا الناتج بملف لغة التجميع:

```bash
$ cat simpleops.s
```

ينبغي أن ترى شيئاً كهذا (أضفنا تعليقات إلى بعض شيفرة لغة التجميع بمقابلها من البرنامج بلغة C):

```
        .file   "simpleops.c"
        .text
        .globl main
        .type   main, @function
main:
        pushl   %ebp
        movl    %esp, %ebp
        subl    $16, %esp
        movl    $1, -8(%ebp)      # x = 1
        addl    $2, -8(%ebp)      # x = x + 2
        subl    $14, -8(%ebp)     # x = x - 14
        movl    -8(%ebp), %eax    # load x into R[%eax]
        imull   $100, %eax, %eax  # into R[%eax] store result of x*100
        movl    %eax, -4(%ebp)    # y = x*100
        movl    -4(%ebp), %edx
        movl    %edx, %eax
        addl    %eax, %eax
        addl    %edx, %eax
        addl    %eax, %eax
        addl    %eax, -8(%ebp)
        movl    $0, %eax
        leave
        ret
        .size   main, .-main
        .ident	"GCC: (Ubuntu 7.4.0-1ubuntu1~18.04.1) 7.4.0"
        .section	.note.GNU-stack,"",@progbits
```

#### Writing and Compiling Assembly Code (كتابة شيفرة لغة التجميع وتصريفها) {#_writing_and_compiling_assembly_code}

يمكن للمبرمجين كتابة code لغة التجميع الخاصة بهم يدوياً وتصريفها بـ `gcc` إلى program تنفيذي ثنائي. فمثلاً، لتنفيذ function بلغة التجميع، أضف code إلى ملف `.s` واستخدم `gcc` لتصريفها. ويوضح المثال التالي الـ struct الأساسية لـ function بلغة تجميع IA32. وستُكتب code كهذه في ملف (مثلاً `myfunc.s`) لـ function بنموذج `int myfunc(int param);`. وقد تختلف الـ functions ذات الوسائط الأكثر أو التي تحتاج مساحة أكبر للمتغيّرات المحلية قليلاً في code مقدمتها.

```javascript
        .text                   # this file contains instruction code
.globl myfunc                   # myfunc is the name of a function
        .type   myfunc, @function
myfunc:                         # the start of the function
        pushl   %ebp            # function preamble:
        movl    %esp, %ebp      #  the 1st three instrs set up the stack
        subl    $16, %esp

        # A programmer adds specific IA32 instructions
        # here that allocate stack space for any local variables
        # and then implements code using parameters and locals to
        # perform the functionality of the myfunc function
        #
        # the return value should be stored in %eax before returning

        leave    # function return code
        ret
```

سيحتاج program C يريد استدعاء هذه الـ function إلى تضمين نموذج دالتها:

```c
#include <stdio.h>

int myfunc(int param);

int main(void) {
    int ret;

    ret = myfunc(32);
    printf("myfunc(32) is %d\n", ret);

    return 0;
}
```

تبني أوامر `gcc` التالية ملفاً تنفيذياً (`myprog`) من ملفي الـ code المصدرية `myfunc.s` و`main.c`:

```bash
$ gcc -m32 -c myfunc.s
$ gcc -m32 -o myprog myfunc.o main.c
```

code لغة تجميع مكتوبة يدوياً

خلافاً لـ C، وهي لغة عالية المستوى يمكن تصريفها وتشغيلها على مجموعة واسعة ومتنوعة من الأنظمة، فإن code لغة التجميع منخفضة المستوى جداً وخاصة بمعمارية عتاد بعينها. وقد يكتب المبرمجون code لغة تجميع يدوياً لـ functions منخفضة المستوى أو لتسلسلات code حاسمة في أداء برمجياتهم. ويستطيع المبرمج أحياناً كتابة code تجميع تعمل أسرع من ترجمة المصرّف المحسَّنة للـ code C، وأحياناً يريد مبرمج C الوصول إلى أجزاء منخفضة المستوى من المعمارية الأساسية (مثل سجلات محددة) في شيفرته. ولهذه الأسباب كثيراً ما تُنفَّذ أجزاء صغيرة من code نظام التشغيل بلغة التجميع. غير أنه لأن C لغة محمولة وأعلى مستوى بكثير من لغات التجميع، فإن الغالبية العظمى من code نظام التشغيل مكتوبة بلغة C، اعتماداً على مصرّفات محسِّنة جيدة لإنتاج code آلة جيدة الأداء.

ورغم أن معظم مبرمجي الأنظمة نادراً ما يكتبون code لغة تجميع، فإن القدرة على قراءة code لغة تجميع الـ program وفهمها مهارة مهمة للحصول على فهم أعمق لما يفعله الـ program وكيف يُنفَّذ. وقد تساعد أيضاً في فهم أداء الـ program وفي اكتشاف الثغرات الأمنية في الـ programs وفهمها.

غطّينا في هذا الفصل لغة البرمجة C بعمق وناقشنا أيضاً بعض موضوعات البرمجة المتقدمة في C. وفي الفصل التالي، نقدّم أداتين مفيدتين جداً لتنقيح C: منقّح GNU GDB لتنقيح programs C على وجه العموم، ومنقّح الـ memory Valgrind لإيجاد أخطاء الوصول إلى الـ memory في programs C. وبهذه الأدوات البرمجية ومعرفة لغة البرمجة C الجوهرية المعروضة في هذا الفصل، يستطيع مبرمج C تصميم برمجيات قوية وفعّالة ومتينة.

- [جميع تمارين الفصل 2](https://diveintosystems.org/exercises/dive-into-systems-exercises-5.html)
