---
title: "12. Code Optimization (12. تحسين الشيفرة)"
lang: ar
source: https://diveintosystems.org/book/C12-CodeOpt/index.html
---

**code optimization (تحسين الشيفرة)** هو عملية تحسين برنامج بتقليل حجم شيفرته أو تعقيدها أو استخدامه للذاكرة أو زمن تشغيله (أو مزيج من ذلك) من دون تغيير وظيفته الجوهرية. وتتضمن أنظمة التصريف الكثيرة مُحسِّن شيفرة كخطوة وسيطة. وتحديدًا، يطبّق **optimizing compiler (المصرّف المُحسِّن)** تحويلات تحسّن الشيفرة كجزء من عملية التصريف. وجميع الـ compilers الحديثة تقريبًا (ومنها GCC) هي optimizing compilers. وينفّذ C compiler الخاص بـ GCC تنوعًا واسعًا من **optimization flags (أعلام التحسين)** التي تمنح المبرمجين وصولًا مباشرًا إلى مجموعة جزئية من التحسينات المنفَّذة. وتحسّن أعلام الـ compiler optimization الشيفرة على حساب زمن التصريف وسهولة التصحيح. وللتبسيط، يجمّع GCC مجموعة جزئية من الـ optimization flags هذه في **optimization levels (مستويات تحسين)** مختلفة يمكن للمبرمج استدعاؤها مباشرة. فمثلًا، يصرّف الأمر التالي برنامجًا نموذجيًا بتحسينات المستوى 1:

```bash
$ gcc -O1 -o program program.c
```

تنفّذ تحسينات المستوى 1 (`-O1` أو `-O`) في GCC تحسينات أساسية لتقليل حجم الشيفرة وزمن التنفيذ مع محاولة إبقاء زمن التصريف عند أدنى حد. وتشمل تحسينات المستوى 2 (`-O2`) معظم التحسينات المنفَّذة في GCC التي لا تتضمن مقايضة بين المساحة والأداء. وأخيرًا، ينفّذ المستوى 3 (`-O3`) تحسينات إضافية (مثل تضمين الدوال الذي نناقشه لاحقًا في هذا الفصل)، وقد يجعل تصريف البرنامج يستغرق وقتًا أطول بكثير. [وتوثّق وثائق GCC](https://gcc.gnu.org/onlinedocs/gcc/Optimize-Options.html) الـ optimization flags المنفَّذة بالتفصيل.

تتجاوز المناقشة المفصلة للـ compilers المُحسِّنة وبنائها وتشغيلها نطاق هذا الكتاب؛ ونشجع القراء المهتمين على الاطلاع على الكتاب المرجعي *Compilers: Principles, Techniques, and Tools* لـ Aho وSethi وUlman. بل إن غرض هذا الفصل هو إبراز بعض الأمور التي تستطيع معظم الـ compilers فعلها (والتي لا تستطيعها)، وكيف يمكن للمبرمجين التعاون مع الـ compilers الخاصّة بهم وأدوات التنميط للمساعدة في تحسين شيفرتهم.

### What compilers actually do (ما تفعله المصرّفات بالفعل)

تُوصف بإيجاز في الأقسام القادمة عدة تحسينات شائعة تجريها جميع الـ compilers تقريبًا. وينبغي للطلاب *ألا* ينفّذوا هذه التحسينات يدويًا أبدًا، لأن الـ compiler ينفّذها بالفعل.

Constant folding (طيّ الثوابت)

تُقيَّم الثوابت في الشيفرة في زمن التصريف لتقليل عدد **instructions (التعليمات)** الناتجة. فمثلًا، في مقطع الشيفرة التالي، يستبدل **macro expansion (توسيع الماكرو)** الـ statement `int debug = N-5` بالـ statement `int debug = 5-5`. ثم يحدّث **constant folding (طيّ الثوابت)** هذه الـ statement إلى `int debug = 0`.

```c
#define N 5
int debug = N - 5; //constant folding changes this statement to debug = 0;
```

Constant propagation (انتشار الثوابت)

يستبدل **constant propagation (انتشار الثوابت)** الـ variables بقيمة ثابتة إذا كانت تلك القيمة معروفة في زمن التصريف. فكّر في مقطع الشيفرة التالي:

```c
int debug = 0;

//sums up all the elements in an array
int doubleSum(int *array, int length){
    int i, total = 0;
    for (i = 0; i < length; i++){
        total += array[i];
        if (debug) {
            printf("array[%d] is: %d\n", i, array[i]);
        }
    }
    return 2 * total;
}
```

سيغيّر الـ compiler الذي يستخدم constant propagation `if (debug)` إلى `if (0)`.

Dead code elimination (إزالة الشيفرة الميتة)

ليس غريبًا أن يكون برنامج ما مليئًا بـ variables أو **assignments (إسنادات)** أو **statements (عبارات)** غير مستخدمة. ومع أن هذه الـ statements غير اللازمة نادرًا ما تُضاف عن قصد، فهي غالبًا ناتج طبيعي عن التكرار والتحسين المستمرين في دورة تطوير البرمجيات. وإذا بقيت دون اكتشاف، يمكن أن تدفع هذه التسلسلات المعروفة بـ **dead code (الشيفرة الميتة)** الـ compilers إلى إخراج instructions تجميع غير ضرورية تهدد بدورها وقت المعالجة. وتستخدم معظم الـ compilers تقنيات مثل تحليل تدفق البيانات لتحديد مقاطع الشيفرة غير القابلة للوصول وبالتالي إزالتها. وكثيرًا ما تجعل **dead code elimination (إزالة الشيفرة الميتة)** البرنامج أسرع بتقليص حجم الشيفرة ومجموعة الـ instructions المرتبطة بها. وكمثال، لنعد إلى function `doubleSum` التي استخدم فيها الـ compiler constant propagation لاستبدال `debug` بـ `0` في statement `if`:

```c
int debug = 0;

//sums up all the elements in an array
int doubleSum(int *array, int length){
    int i, total = 0;
    for (i = 0; i < length; i++){
        total += array[i];
        if (0) { //debug replaced by constant propagation by compiler
            printf("array[%d] is: %d\n", i, array[i]);
        }
    }
    return 2 * total;
}
```

يدرك الـ compiler الذي يستخدم تحليل تدفق البيانات أن الـ `if` statement تُقيَّم دائمًا إلى خطأ وأن الـ `printf` statement لا تُنفَّذ أبدًا. ولذلك يحذف الـ compiler الـ `if` statement ونداء `printf` من الملف التنفيذي المصرَّف. كما تحذف مرور أخرى الـ statement `debug = 0`.

Simplifying expressions (تبسيط التعبيرات)

بعض الـ instructions أغلى من غيرها. فمثلًا، تستغرق الـ arithmetic instructions `imul` و`idiv` في لغة التجميع وقتًا طويلًا في التنفيذ. وتحاول الـ compilers عادةً تقليل عدد الـ instructions الغالية بتبسيط العمليات الرياضية كلما أمكن. فمثلًا، في function `doubleSum`، قد يستبدل الـ compiler **expression (التعبير)** `2 * total` بالـ expression `total + total` لأن instruction الجمع أقل كلفة من الضرب:

```c
//declaration of debug removed through dead-code elimination

//sums up all the elements in an array
int doubleSum(int *array, int length){
    int i, total = 0;
    for (i = 0; i < length; i++){
        total += array[i];
        //if statement removed through data-flow analysis
    }
    return total + total; //simplifying expression
}
```

وبالمثل، سيحوّل الـ compiler تسلسلات الشيفرة ذات الإزاحة على البتات وعمليات البتات الأخرى لتبسيط الـ expressions. فمثلًا، قد يستبدل الـ compiler الـ expression `total * 8` بالـ expression `total << 3`، أو الـ expression `total % 8` بالـ expression `total & 7`، بما أن عمليات البتات تُنفَّذ بـ instruction سريعة واحدة.

### What compilers can't always do: the benefits of learning code optimization (ما لا تستطيع المصرّفات فعله دائمًا: فوائد تعلّم تحسين الشيفرة)

بالنظر إلى فوائد الـ optimizing compilers، قد لا يكون واضحًا فورًا سبب فائدة تعلّم الـ code optimization. وقد يغريك التفكير في الـ compiler كصندوق أسود سحري «ذكي». وفي نهاية الأمر، الـ compiler قطعة برمجية تنفّذ سلسلة من تحويلات الشيفرة في محاولة لتسريعها. كما أن الـ compilers محدودة في أنواع التحسينات التي تستطيع تنفيذها.

Algorithmic strength reduction is impossible (تقليل القوة الخوارزمي مستحيل)

السبب الأول لضعف أداء الشيفرة هو الخيارات السيئة لبنى البيانات والخوارزميات. ولا تستطيع الـ compilers إصلاح هذه القرارات السيئة بأعجوبة. فمثلًا، لن يحسّن compiler أبدًا برنامجًا ينفّذ ترتيب الفقاعات إلى برنامج ينفّذ الترتيب السريع. ومع استمرار تحسّن تطور الـ compilers وتحسيناتها، تتفاوت *جودة* تحسينات أي compiler فردي بين المنصات. ولذلك تقع على عاتق المبرمج مسؤولية ضمان استفادة شيفرته من أفضل الخوارزميات وبنى البيانات.

Compiler optimization flags do not guarantee «perfect» (or consistent) code (أعلام الـ compiler optimization لا تضمن جعل الشيفرة «مثالية» (ولا متسقة))

قد لا يؤدي رفع مستوى الـ compiler optimizations (مثلًا من `-O2` إلى `-O3`) دائمًا إلى تقليل زمن تشغيل البرنامج. فأحيانًا قد يكتشف المبرمج أن تحديث الـ optimization flags من `-O2` إلى `-O3` *يبطئ* البرنامج، أو لا يحقق أي زيادة في الأداء على الإطلاق. وفي حالات أخرى، قد يكتشف المبرمج أن برنامجًا صُرِّف من دون الـ optimization flags لا يُظهر أخطاء ظاهريًا، بينما يؤدي تصريفه بـ `-O2` أو `-O3` إلى أخطاء تقسيم أو أخطاء أخرى. ويصعب تصحيح هذه الأنواع من أخطاء البرمجة بصفة خاصة، لأن علم التصحيح في GCC (`-g`) غير متوافق مع الـ optimization flags فيه (`-O`)، إذ تتعارض التحويلات التي تجريها تحسينات الـ compiler عند مستويات `-O` مع قدرة المنقّح على تحليل الشيفرة الكامنة. ويطلب العديد من أدوات التنميط الشائعة، مثل GDB وValgrind، العلم `-g`.

ومن الأسباب الكبيرة للسلوك غير المتسق أن معيار C/C++ لا يقدم توجيهًا واضحًا لحل السلوك غير المعرَّف. ونتيجة لذلك، كثيرًا ما يُترك للـ compiler قرار كيفية حل الغموض. ويمكن أن يؤدي التفاوت في كيفية تعامل الـ optimization levels المختلفة مع السلوك غير المعرَّف إلى *تغيّر* الإجابات. فكّر في المثال التالي من John Regehr1:

```c
int silly(int a) {
  return (a + 1) > a;
}
```

لنفترض أن `silly` شُغّلت بالقيمة `a = INT_MAX`. في هذه الحالة، ينتج الحساب `a 1` فيضًا في العدد الصحيح. لكن معيار C/C++ لا يعرّف *كيف* ينبغي للـ compiler التعامل مع فيض الأعداد الصحيحة. وفي الواقع، يؤدي تصريف البرنامج من دون تحسينات إلى إعادة **function (الدالة)** القيمة 0، بينما يؤدي تصريفه بتحسينات `-O3` إلى إعادة الـ function القيمة 1.

وباختصار، ينبغي استخدام الـ optimization flags بحذر وبتفكير وعند الحاجة. كما أن تعلّم الـ optimization flags التي ينبغي استخدامها يمكن أن يساعد المبرمج على العمل مع الـ compiler الخاص به لا ضده.

**Note — The compiler is not required to handle undefined behavior (ملاحظة — لا يُطلب من المصرّف التعامل مع السلوك غير المعرَّف)**

> الـ function `silly` عند تشغيلها بالقيمة `a = INT_MAX` مثال على السلوك غير المعرَّف. لاحظ أن المخرجات غير المتسقة التي ينتجها الـ compiler ليست عيبًا في تصميمه ولا نتيجة لاستخدام الـ optimization flags. فالـ compilers مصممة تحديدًا لاتباع مواصفة اللغة. ولا يحدد معيار لغة C ما ينبغي للـ compiler فعله عند مصادفته سلوكًا غير معرَّف؛ فقد ينهار البرنامج، أو يفشل في التصريف، أو يولّد نتائج غير متسقة أو غير صحيحة. وفي نهاية الأمر، المبرمج مسؤول عن تحديد السلوك غير المعرَّف في الشيفرة وإزالته. وما إذا كان ينبغي لـ `silly` أن تعيد 0 أو 1 أو قيمة أخرى قرار يجب أن يتخذه المبرمج في النهاية. ولمعرفة المزيد عن السلوك غير المعرَّف والمسائل المرتبطة به في برامج C، زر الأسئلة الشائعة حول C2 أو مدونة John Regehr1. يمكن أن تكون الـ pointers مشكِلة

تذكّر أن الـ compiler يجري تحويلات تُبقي السلوك الجوهري للبرنامج المصدر دون تغيير. وإذا كان التحويل ينطوي على خطر تغيير سلوك البرنامج، فلن يجريه الـ compiler. ويصح هذا بصفة خاصة في حالة **memory aliasing (تراكب أسماء الذاكرة)** حيث يشير مؤشّران مختلفان إلى العنوان نفسه في الذاكرة. وكمثال، فكّر في الـ function التالية `shiftAdd` التي تأخذ pointerي عددين صحيحين كمُعامِليها. وتضرب الـ function العدد الأول في 10 وتضيف إليه العدد الثاني. فإذا مُرِّرت لـ function `shiftAdd` العددان 5 و6، كان الناتج 56.

**الجدول 1. مقارنة بين two functions تضرب الأولى العدد الأول في 10 وتضيف إليه الثاني. متاح على [هذا الرابط](https://diveintosystems.org/book/C12-CodeOpt/_attachments/shiftadd.c).**

**نسخة غير مُحسَّنة**

```c
void shiftAdd(int *a, int *b){
    *a = *a * 10; //multiply by 10
    *a += *b; //add b
}
```

**نسخة مُحسَّنة**

```c
void shiftAddOpt(int *a, int *b){
    *a = (*a * 10) + *b;
}
```

تحسّن الـ function `shiftAddOpt` الـ function `shiftAdd` بإزالة مرجع ذاكرة إضافي إلى `a`، ما ينتج مجموعة instructions أصغر في التجميع المصرَّف. غير أن الـ compiler لن يجري هذا التحسين أبدًا بسبب خطر memory aliasing. وللفهم لماذا، فكّر في الـ function `main` التالية:

```c
int main(void){
    int x = 5;
    int y = 6;
    shiftAdd(&x, &y); //should produce 56
    printf("shiftAdd produces: %d\n", x);

    x = 5; //reset x
    shiftAddOpt(&x, &y); //should produce 56
    printf("shiftAddOpt produces: %d\n", x);

    return 0;

}
```

وينتج عن تصريف هذا البرنامج وتشغيله المخرجات المتوقعة:

```bash
$ gcc -o shiftadd shiftadd.c
$ ./shiftadd
shiftAdd produces: 56
shiftAddOpt produces: 56
```

لنفترض بدلًا من ذلك أن البرنامج عُدّل بحيث تأخذ `shiftAdd` الآن pointer إلى `x` كمُعامِليها:

```c
int main(void){
    int x = 5;
    shiftAdd(&x, &x); //should produce 55
    printf("shiftAdd produces: %d\n", x);

    x = 5; //reset x
    shiftAddOpt(&x, &x); //should produce 55
    printf("shiftAddOpt produces: %d\n", x);

    return 0;

}
```

المخرجات المتوقعة هي 55. لكن إعادة تصريف الشيفرة المحدَّثة وإعادة تشغيلها ينتج مخرجتين مختلفتين:

```bash
$ gcc -o shiftadd shiftadd.c
$ ./shiftadd
shiftAdd produces: 100
shiftAddOpt produces: 55
```

ويكشف إعادة تتبع دالتي `shiftAdd` مع افتراض أن `a` و`b` يشيران إلى موقع الذاكرة نفسه عن المشكلة. فضرب `a` في 10 في `shiftAdd` يحدّث `x` إلى 50. ثم تؤدي إضافة `a` إلى `b` في `shiftAdd` إلى مضاعفة `x` إلى 100. ويكشف خطر memory aliasing أن `shiftAdd` و`shiftAddOpt` ليستا في الواقع متكافئتين، وإن كان المبرمج قد قصد أن تكونا كذلك. ولإصلاح هذه المشكلة، لاحظ أن المُعامِل الثاني لـ `shiftAdd` لا يحتاج إلى تمريره كـ pointer. فاستبدال المُعامِل الثاني بعدد صحيح يزيل خطر التراكب ويتيح للـ compiler تحسين إحدى both functions إلى الأخرى:

**الجدول 2. two optimized functions تضربان العدد الأول في 10 وتضيفان إليه الثاني. متاحتان على [هذا الرابط](https://diveintosystems.org/book/C12-CodeOpt/_attachments/shiftadd.c).**

**نسخة (مصحَّحة) غير مُحسَّنة**

```c
void shiftAdd(int *a, int b){
    *a = *a * 10; //multiply by 10
    *a += b; //add b
}
```

**نسخة (مصحَّحة) مُحسَّنة**

```c
void shiftAddOpt(int *a, int b){
    *a = (*a * 10) + b;
}
```

وتتيح إزالة مرجع الذاكرة غير اللازم للمبرمج الحفاظ على مقروئية الـ function `shiftAdd` الأصلية مع تمكين الـ compiler من تحسين الـ function.

### Working with your compiler: an example program (التعاون مع مصرّفك: برنامج نموذجي)

نركّز في الأقسام التالية على تعلّم المزيد عن الأنواع الشائعة من التحسينات، ونناقش استراتيجيات البرمجة والتنميط للمساعدة في تسهيل تحسين الـ compiler لشيفرتنا. ولتوجيه مناقشتنا، سنعمل على تحسين البرنامج التالي (المكتوب دون المستوى الأمثل) الذي يحاول إيجاد جميع الأعداد الأولية بين 2 و*n* (الشيفرة المصدرية متاحة على [هذا الرابط](https://diveintosystems.org/book/C12-CodeOpt/_attachments/optExample.c)):

```c
//helper function: checks to see if a number is prime
int isPrime(int x) {
    int i;
    for (i = 2; i < sqrt(x) + 1; i++) { //no prime number is less than 2
        if (x % i == 0) { //if the number is divisible by i
            return 0; //it is not prime
        }
    }
    return 1; //otherwise it is prime
}

// finds the next prime
int getNextPrime(int prev) {
    int next = prev + 1;
    while (!isPrime(next)) { //while the number is not prime
        next++; //increment and check again
    }
    return next;
}

// generates a sequence of primes
int genPrimeSequence(int *array, int limit) {
    int i;
    int len = limit;
    if (len == 0) return 0;
    array[0] = 2; //initialize the first number to 2
    for (i = 1; i < len; i++) {
        array[i] = getNextPrime(array[i-1]); //fill in the array
        if (array[i] > limit) {
            len = i;
            return len;
        }
    }
    return len;
}

int main(int argc, char **argv) {
  //omitted for brevity
  int *array = allocateArray(limit);
  int length = genPrimeSequence(array, limit);

  return 0;
}
```

ويعرض [الجدول 3](#TableProducePrime) نتائج التوقيت لإنتاج الأعداد الأولية بين 2 و5,000,000 مع أعلام الـ optimization levels المختلفة باستخدام أمر التصريف الأساسي التالي:

```bash
$ gcc -o optExample optExample.c -lm
```

| غير مُحسَّن | `-O1` | `-O2` | `-O3` |
| --- | --- | --- | --- |
| 3.86 | 2.32 | 2.14 | 2.15 |

أسرع زمن مُلاحَظ مع الـ optimization flags نحو 2.14 ثانية. ومع أن استخدام الـ optimization flags يوفر فعلًا أكثر من ثانية من زمن تشغيل هذا البرنامج، فإن رفع الـ optimization flags يقدم تحسينًا ضئيلًا. وسنناقش في الأقسام التالية كيف يمكننا تعديل برنامجنا لتسهيل تحسينه على الـ compiler.

### References (المراجع)

1. John Regehr. "A Guide to Undefined Behavior in C and C++, Part 1". [https://blog.regehr.org/archives/213](https://blog.regehr.org/archives/213)
2. C FAQ. "comp.lang.c FAQ list: Question 11.33". [http://c-faq.com/ansi/undef.html](http://c-faq.com/ansi/undef.html)

*«المشكلة الحقيقية أن المبرمجين أنفقوا وقتًا أطول مما ينبغي في القلق على الكفاءة في المواضع والأوقات الخطأ؛ فالتحسين المبكّر (premature optimization) أصل كل الشرور (أو معظمه على الأقل) في البرمجة.»* - Don Knuth، *The Art of Computer Programming*

من أكبر مخاطر الـ code optimization مفهوم **premature optimization (التحسين المبكر)**. ويحدث premature optimization عندما يحاول المبرمج التحسين بناءً على «إحساس حدسي» بمكان حدوث أوجه قصور الأداء، لا بناءً على بيانات. وكلما أمكن، من المهم قياس زمن تشغيل أجزاء مختلفة من الشيفرة على مدخلات مختلفة *قبل* بدء التحسين لتحديد **hot spots (نقاط السخونة)**، أي المناطق في البرنامج التي تحدث فيها أكبر كمية من الـ instructions.

لمعرفة كيفية تحسين [optExample.c](https://diveintosystems.org/book/C12-CodeOpt/_attachments/optExample.c)، لنبدأ بإلقاء نظرة أقرب على الـ function `main`:

```c
int main(int argc, char **argv) {
    // error-handling and timing code omitted for brevity

    int limit = strtol(argv[1], NULL, 10);
    int length = limit;
    int *array = allocateArray(length); //allocates array of specified length

    genPrimeSequence(array, limit, &length); //generates sequence of primes

    return 0;
}
```

تحتوي الـ function `main` نداءات إلى two functions: `allocateArray` التي تهيّئ array بطول يحدده المستخدم (أو حدّ)، و`genPrimeSequence` التي تولّد تسلسل أعداد أولية ضمن الحد المحدد (لاحظ أنه بالنسبة إلى أي تسلسل بين 2 و*n*، لا يمكن أن يكون عدد الأعداد الأولية أكثر من *n*، وكثيرًا ما يكون أقل بكثير). وتحتوي الـ function `main` في [ملف C](https://diveintosystems.org/book/C12-CodeOpt/_attachments/optExample.c) شيفرة تقيس زمن كل من both functions أعلاه. ويكشف تصريف الشيفرة وتشغيلها مع ضبط `limit` على 5,000,000 ما يلي:

```bash
$ gcc -o optExample optExample.c -lm
$ time -p ./optExample 5000000
Time to allocate: 5.5e-05
Time to generate primes: 3.85525
348513 primes found.
real 3.85
user 3.86
sys 0.00
```

يستغرق برنامج `optExample` نحو 3.86 ثانية لاكتماله، مع قضاء كل الوقت تقريبًا في الـ function `genPrimeSequence`. ولا فائدة من إنفاق الوقت في تحسين `allocateArray`، لأن أي تحسينات ستكون ضئيلة بالنسبة إلى زمن تشغيل البرنامج ككل. وفي الأمثلة التالية، نركّز بدرجة أكبر على الـ function `genPrimeSequence` والـ functions المرتبطة بها. وتُعاد الـ functions إدراجها هنا للتيسير:

```c
// helper function: checks to see if a number is prime
int isPrime(int x) {
    int i;
    for (i = 2; i < sqrt(x) + 1; i++) { //no prime number is less than 2
        if (x % i == 0) { //if the number is divisible by i
            return 0; //it is not prime
        }
    }
    return 1; //otherwise it is prime
}

// finds the next prime
int getNextPrime(int prev) {
    int next = prev + 1;
    while (!isPrime(next)) { //while the number is not prime
        next++; //increment and check again
    }
    return next;
}

// generates a sequence of primes
int genPrimeSequence(int *array, int limit) {
    int i;
    int len = limit;
    if (len == 0) return 0;
    array[0] = 2; //initialize the first number to 2
    for (i = 1; i < len; i++) {
        array[i] = getNextPrime(array[i-1]); //fill in the array
        if (array[i] > limit) {
            len = i;
            return len;
        }
    }
    return len;
}
```

لإيجاد hot spots في برنامج ما، ركّز على المناطق التي تحتوي أكبر عدد من الـ loops. ويمكن للفحص اليدوي للشيفرة المساعدة في تحديد hot spots، لكن ينبغي دائمًا تأكيده بأدوات القياس المرجعي قبل محاولة التحسين. وينتج عن الفحص اليدوي لبرنامج `optExample` الملاحظات التالية.

- تحاول الـ function `genPrimeSequence` توليد جميع الأعداد الأولية بين 2 وعدد صحيح ما *n*. ولأن عدد الأعداد الأولية بين 2 و*n* لا يمكن أن يتجاوز *n*، فإن الـ `for` loop في `genPrimeSequence` تعمل n مرة على الأكثر. ويستدعي كل تكرار من الـ `for` loop الـ function `getNextPrime` مرة واحدة. وبذلك تعمل `getNextPrime` n مرة على الأكثر.
- تستمر الـ `while` loop في الـ function `getNextPrime` بالعمل حتى اكتشاف عدد أولي. ومع أنه يصعب تحديد عدد مرات تنفيذ الـ `while` loop في `getNextPrime` مسبقًا بدلالة *n* (فالفجوة بين الأعداد الأولية المتعاقبة يمكن أن تكون كبيرة اعتباطيًا)، فمن المؤكد أن `isPrime` تُنفَّذ في كل تكرار من تكرارات الـ `while` loop.
- تحتوي الـ function `isPrime` الـ `for` loop واحدة بالضبط. ولنفترض أن **loop (الحلقة)** تعمل *k* تكرارًا إجمالًا. عندئذٍ تُنفَّذ الشيفرة في جسم الـ loop *k* مرة إجمالًا. تذكّر أن [بنية loop for](https://diveintosystems.org/book/C1-C_intro/conditionals.html#_loops_in_c) تتألف من *statement تهيئة* (تهيّئ متغير الحلقة بقيمة معينة)، و*expression منطقي* (يحدد متى تنتهي الحلقة)، و*expression خطوة* (يحدّث متغير الحلقة في كل تكرار). ويعرض [الجدول 1](#LoopExecution) عدد مرات تنفيذ كل مكوّن من مكوّنات الـ loop في الـ `for` loop تعمل *k* تكرارًا. ففي كل الـ `for` loop، تحدث التهيئة مرة واحدة بالضبط. ويُنفَّذ الـ expression المنطقي *k + 1* مرة مقابل *k* تكرار، لأنه يجب إجراء فحص أخير لإنهاء الـ loop. أما جسم الـ loop و expression الخطوة فيُنفَّذ كل منهما *k* مرة.

| الـ initialization statement | الـ Boolean expression | الـ step expression | جسم الـ loop |
| --- | --- | --- | --- |
| 1 | *k*+1 | *k* | *k* |

{#LoopExecution}

يشير فحصنا اليدوي للشيفرة إلى أن البرنامج يقضي معظم وقته في الـ function `isPrime`، وأن الـ function `sqrt` هي الأكثر تنفيذًا. ولنستخدم بعد ذلك تنميط الشيفرة للتحقق من هذه الفرضية.

### 12.1.1. Using Callgrind to profile (استخدام Callgrind للتنميط) {#_using_callgrind_to_profile}

في برنامجنا الصغير، كان من السهل نسبيًا استخدام الفحص اليدوي لتكوين فرضية أن الـ function `sqrt` تقع في «hot spot» في الشيفرة. لكن تحديد hot spots قد يصبح أعقد في البرامج الأكبر. وعلى أي حال، من الجيد استخدام التنميط للتحقق من فرضيتنا. وتوفّر أدوات تنميط الشيفرة مثل [Valgrind](http://valgrind.org/) كثيرًا من المعلومات عن تنفيذ البرنامج. ونستخدم في هذا القسم أداة `callgrind` لفحص مخطط نداءات برنامج `OptExample`.

لاستخدام `callgrind`، لنبدأ بإعادة تصريف برنامج `optExample` بالعلم `-g` وتشغيل `callgrind` على مجال أصغر (من 2 إلى 100,000). وكما في تطبيقات Valgrind الأخرى، يعمل `callgrind` كغلاف حول برنامج، مضيفًا تعليقات مثل عدد مرات تنفيذ الـ functions وإجمالي عدد الـ instructions المنفَّذة نتيجةً لذلك. وبالتالي، سيستغرق برنامج `optExample` وقتًا أطول في التنفيذ عند تشغيله مع `callgrind`.

```bash
$ gcc -g -o optExample optExample.c -lm
$ valgrind --tool=callgrind ./optExample 100000
==32590== Callgrind, a call-graph generating cache profiler
==32590== Copyright (C) 2002-2015, and GNU GPL'd, by Josef Weidendorfer et al.
==32590== Using Valgrind-3.11.0 and LibVEX; rerun with -h for copyright info
==32590== Command: ./optExample 100000
==32590==
==32590== For interactive control, run 'callgrind_control -h'.
Time to allocate: 0.003869
Time to generate primes: 0.644743
9592 primes found.
==32590==
==32590== Events    : Ir
==32590== Collected : 68338759
==32590==
==32590== I   refs:      68,338,759
```

تكشف كتابة `ls` في الطرفية عن ملف جديد يُسمى `callgrind.out.xxxxx`، حيث `xxxxx` معرّف فريد. وفي هذه الحالة، الملف هو `callgrind.out.32590` (أي الرقم المعروض في العمود الأيسر في المخرجات السابقة). وينتج تشغيل `callgrind_annotate` على هذا الملف معلومات إضافية عن الـ functions الثلاث موضع الاهتمام:

```bash
$ callgrind_annotate --auto=yes callgrind.out.32590
 ----------------------------------------------------------------
Profile data file 'callgrind.out.32393' (creator: callgrind-3.11.0)
 ----------------------------------------------------------------
...
  .  //helper function: checks to see if a number is prime
   400,004  int isPrime(int x) {
         .      int i;
36,047,657      for (i = 2; i < sqrt(x)+1; i++) { //no prime is less than 2
13,826,015  => ???:sqrt (2765204x)
16,533,672          if (x % i == 0) { //if the number is divisible by i
   180,818              return 0; //it is not prime
         .          }
         .      }
     9,592      return 1; //otherwise it is prime
   200,002  }
         .
         .  // finds the next prime
    38,368  int getNextPrime(int prev) {
    28,776      int next = prev + 1;
   509,597      while (!isPrime(next)) { //while the number is not prime
67,198,556  => optExample.c:isPrime (100001x)
    90,409          next++; //increment and check again
         .      }
     9,592      return next;
    19,184  }
         .
         .  // generates a sequence of primes
         6  int genPrimeSequence(int * array, int limit) {
         .      int i;
         2      int len = limit;
         2      if (len == 0) return 0;
         2      array[0]=2; //initialize the first number to 2
    38,369      for (i = 1; i < len; i++) {
   143,880          array[i] = getNextPrime(array[i-1]); //fill in the array
67,894,482  => optExample.c:getNextPrime (9592x)
    76,736          if (array[i] > limit){
         2              len = i;
         2              return len;
         .          }
         .      }
         .      return len;
         4  }
```

تمثّل الأرقام في العمود الأيسر عدد الـ instructions المنفَّذة الإجمالي المرتبط بكل سطر. وتشير الأرقام بين قوسين إلى عدد مرات تشغيل function محددة. وباستخدام الأرقام في العمود الأيسر، نستطيع التحقق من نتائج فحصنا اليدوي. ففي الـ function `genPrimeSequence`، أنتجت الـ function `getNextPrime` أكبر عدد من الـ instructions المنفَّذة، وهو 67.8 مليون instruction، مقابل 9,592 نداء الـ function (لتوليد الأعداد الأولية بين 2 و100,000). ويكشف فحص `getNextPrime` أن غالبية تلك الـ instructions (67.1 مليون، أي 99%) ناتجة من نداء `isPrime` الذي يُستدعى 100,001 مرة إجمالًا. وأخيرًا، يكشف فحص `isPrime` أن 13 مليونًا من إجمالي الـ instructions (20.5%) ناتجة من الـ function `sqrt` التي تُنفَّذ 2.7 مليون مرة إجمالًا.

وتؤكد هذه النتائج فرضيتنا الأصلية بأن البرنامج يقضي معظم وقته في الـ function `isPrime`، وأن الـ function `sqrt` هي الأكثر تنفيذًا بين جميع الـ functions. ويؤدي تقليل إجمالي عدد الـ instructions المنفَّذة إلى برنامج أسرع؛ ويشير التحليل أعلاه إلى أنه ينبغي أن تركّز جهودنا الأولية على تحسين الـ function `isPrime`، وربما تقليل عدد مرات تنفيذ `sqrt`.

### 12.1.2. Loop-invariant code motion (نقل شيفرة ثابت الحلقة) {#_loop_invariant_code_motion}

**loop-invariant code motion (نقل شيفرة ثابت الحلقة)** تقنية تحسين تنقل الحسابات الساكنة التي تحدث داخل الـ loop إلى خارجها من دون التأثير في سلوك الـ loop. وتستطيع الـ optimizing compilers إجراء معظم تحسينات الـ loop-invariant code تلقائيًا. وتحديدًا، يحاول علم الـ compiler `-fmove-loop-invariants` في GCC (المفعَّل عند المستوى `-O1`) تحديد أمثلة الـ loop-invariant code motion ونقلها خارج الـ loop.

لكن الـ compiler لا يستطيع دائمًا تحديد حالات الـ loop-invariant code، خصوصًا في حالة نداءات الـ functions. ولأن نداءات الـ functions يمكن أن تسبب **side effects (آثارًا جانبية)** غير مقصودة، تتجنّب معظم الـ compilers محاولة تحديد ما إذا كان نداء الـ function يعيد النتيجة نفسها باستمرار. ولذلك، حتى مع معرفة المبرمج أن `sqrt(x)` تعيد دائمًا الجذر التربيعي لمدخل ما `x`، لن يفترض GCC ذلك دائمًا. فكّر في حالة تحدّث فيها الـ function `sqrt` variableًا عامًا سريًا `g`. في هذه الحالة، ليس استدعاء `sqrt` مرة واحدة خارج الـ function (*تحديث واحد* لـ `g`) مماثلًا لاستدعائها في كل تكرار من تكرارات الـ loop (*n* من التحديثات لـ `g`). وإذا لم يستطع الـ compiler تحديد أن function تعيد النتيجة نفسها دائمًا، فلن ينقل الـ function `sqrt` خارج الـ loop تلقائيًا.

لكن المبرمج يعرف أن نقل الحساب `sqrt(x) + 1` خارج الـ `for` loop لا يؤثر في سلوك الـ loop. والـ function المحدَّثة معروضة هنا ومتاحة [في الملف التالي](https://diveintosystems.org/book/C12-CodeOpt/_attachments/optExample2.c):

```c
//helper function: checks to see if a number is prime
int isPrime(int x) {
    int i;
    int max = sqrt(x)+1;
    for (i = 2; i < max; i++) { //no prime number is less than 2
        if (x % i == 0) { //if the number is divisible by i
            return 0; //it is not prime
        }
    }
    return 1; //otherwise it is prime
}
```

يوضح [الجدول 2](#FirstTimes) أن هذا التغيير البسيط يوفر ثانيتين كاملتين (47%) من زمن تشغيل `optExample2`، حتى قبل استخدام أعلام الـ compiler. وفضلًا عن ذلك، يبدو أن الـ compiler يجد تحسين `optExample2` أسهل قليلًا.

| النسخة | غير مُحسَّنة | `-O1` | `-O2` | `-O3` |
| --- | --- | --- | --- | --- |
| الأصلية | 3.86 | 2.32 | 2.14 | 2.15 |
| مع الـ loop-invariant code motion | 1.83 | 1.63 | 1.71 | 1.63 |

وتكشف إعادة تشغيل `callgrind` على الملف التنفيذي `optExample2` سبب ملاحظة هذا التحسن الكبير في زمن التشغيل. ويفترض مقطع الشيفرة التالي أن الملف `callgrind.out.30086` يحتوي تعليقات تشغيل `callgrind` على الملف التنفيذي `optExample2`:

```bash
$ gcc -g -o optExample2 optExample2.c -lm
$ valgrind --tool=callgrind ./optExample2 100000
$ callgrind_annotate --auto=yes callgrind.out.30086
 ------------------------------------------------------------------
Profile data file 'callgrind.out.30086' (creator: callgrind-3.11.0)
 ------------------------------------------------------------------
 ...
   400,004  int isPrime(int x) {
         .      int i;
   900,013      int max = sqrt(x)+1;
   500,000  => ???:sqrt (100001x)
11,122,449      for (i = 2; i < max; i++) { //no prime number is less than 2
16,476,120          if (x % i == 0) { //if the number is divisible by i
   180,818              return 0; //it is not prime
         .          }
         .      }
     9,592      return 1; //otherwise it is prime
   200,002  }
         .
         .  // finds the next prime
    38,368  int getNextPrime(int prev) {
    28,776      int next = prev + 1;
   509,597      while (!isPrime(next)) { //while the number is not prime
29,789,794  => optExample2.c:isPrime (100001x)
    90,409          next++; //increment and check again
         .      }
     9,592      return next;
    19,184  }
```

إن نقل نداء `sqrt` خارج الـ `for` loop يقلل عدد مرات استدعاء الـ function `sqrt` في البرنامج من 2.7 مليون إلى 100,000 (انخفاض بنسبة 96%). ويقابل هذا الرقم عدد مرات استدعاء الـ function `isPrime`، ما يؤكد أن الـ function `sqrt` تُنفَّذ مرة واحدة فقط مع كل استدعاء لـ function `isPrime`.

لاحظ أن الـ compiler تمكن من إجراء مستويات كبيرة من التحسين عند تحديد الـ optimization flags، حتى لو لم يُجرِ المبرمج نقل الشيفرة يدويًا. وسبب ذلك في هذه الحالة instruction خاصة تُسمى `fsqrt` تحددها معمارية x86. فعند تشغيل الـ optimization flags، يستبدل الـ compiler جميع حالات الـ function `sqrt` بالـ instruction `fsqrt`. وتُعرف هذه العملية بـ **inlining (التضمين)**، ونغطيها بمزيد من التفصيل في القسم التالي. ولأن `fsqrt` لم تعد function، يصبح تحديد طبيعتها كثابت loop أسهل على الـ compiler، فينقلها خارج جسم الـ loop.

كان تحسين الـ loop-invariant code motion الموصوف في القسم السابق تغييرًا بسيطًا أنتج انخفاضًا هائلًا في زمن التنفيذ. غير أن هذه التحسينات تعتمد على الحالة، وقد لا تؤدي دائمًا إلى تحسينات في الأداء. وفي معظم الحالات، يتولى الـ compiler الـ loop-invariant code motion.

تُقرأ الشيفرة اليوم أكثر مما تُكتب. وفي معظم الحالات، لا تستحق المكاسب الأدائية الجزئية التضحية بمقروئية الشيفرة. وبصفة عامة، ينبغي للمبرمج أن يدع الـ compiler يحسّن كلما أمكن. ونغطي في هذا القسم بعض تقنيات التحسين التي كان المبرمجون ينفّذونها يدويًا سابقًا، لكن الـ compilers تنفّذها اليوم بصفة شائعة.

ثمة مصادر كثيرة على الإنترنت تدعو إلى التنفيذ اليدوي للتقنيات التي نصفها في الأقسام التالية. لكننا نشجع القراء على التحقق مما إذا كانت الـ compilers الخاصّة بهم تدعم التحسينات التالية قبل محاولة تنفيذها يدويًا في شيفرتهم. وجميع التحسينات الموصوفة في هذا القسم منفَّذة في GCC، لكنها قد لا تكون متاحة في الـ compilers الأقدم.

### 12.2.1. Function inlining (تضمين الدوال) {#_function_inlining}

من خطوات التحسين التي تحاول الـ compilers تنفيذها **function inlining (تضمين الدوال)**، وهو استبدال نداءات الـ function بجسم الـ function. فمثلًا، في الـ function `main`، سيستبدل compiler يضمّن الـ function `allocateArray` نداء `allocateArray` بنداء مباشر إلى `malloc`:

**الجدول 1. مثال على تضمين الـ compiler لـ function `allocateArray`.**

**النسخة الأصلية**

```c
int main(int argc, char **argv) {
    // omitted for brevity
    // some variables shortened for space considerations
    int lim = strtol(argv[1], NULL, 10);

    // allocation of array
    int *a = allocateArray(lim);

    // generates sequence of primes
    int len = genPrimeSequence(a, lim);

    return 0;
}
```

**نسخة مع تضمين `allocateArray`**

```c
int main(int argc, char **argv) {
    // omitted for brevity
    // some variables shortened for space considerations
    int lim = strtol(argv[1], NULL, 10);

    // allocation of array (in-lined)
    int *a = malloc(lim * sizeof(int));

    // generates sequence of primes
    int len = genPrimeSequence(a, lim);

    return 0;
}
```

قد يؤدي function inlining إلى بعض التوفير في زمن تشغيل البرنامج. تذكّر أنه في كل مرة يستدعي فيها الـ program الـ function، تُولَّد بالضرورة instructions كثيرة مرتبطة بإنشاء الـ function وتدميرها. ويتيح function inlining للـ compiler إزالة هذه النداءات الزائدة، ويسهّل عليه تحديد تحسينات محتملة أخرى، منها constant propagation وconstant folding وإزالة الشيفرة الميتة. وفي حالة برنامج `optExample`، يرجّح أن الـ inlining يتيح للـ compiler استبدال نداء `sqrt` بالـ instruction `fsqrt`، ثم نقلها خارج الـ loop.

ويشير العلم `-finline-functions` إلى GCC بضرورة function inlining. وهذا التحسين مفعَّل عند المستوى 3. ومع أنه يمكن استخدام `-finline-functions` من دون العلم `-O3`، فهو *اقتراح* للـ compiler بالبحث عن functions لتضمينها. وبالمثل، يمكن استخدام الكلمة المفتاحية `static inline` لاقتراح على الـ compiler تضمين function معينة. وتذكّر أن الـ compiler لن يضمّن جميع الـ functions، وأن function inlining غير مضمون لجعل الشيفرة أسرع.

وينبغي للمبرمجين عمومًا تجنّب function inlining يدويًا. فالـ inlining يحمل خطرًا كبيرًا بتقليل مقروئية الشيفرة بدرجة كبيرة، وزيادة احتمال الأخطاء، وجعل تحديث الـ functions وصيانتها أصعب. فمثلًا، ستقلل محاولة تضمين الـ function `isPrime` في الـ function `getNextPrime` مقروئية `getNextPrime` بدرجة كبيرة.

### 12.2.2. Loop unrolling (فتح الحلقات) {#_loop_unrolling}

آخر استراتيجية تحسين للـ compiler نناقشها في هذا القسم هي الـ loop unrolling. لنعد إلى الـ function `isPrime`:

```c
// helper function: checks to see if a number is prime
int isPrime(int x) {
    int i;
    int max = sqrt(x) + 1;

    // no prime number is less than 2
    for (i = 2; i < max; i++) {
        // if the number is divisible by i
        if (x % i == 0) {
            return 0; // it's not prime
        }
    }
    return 1; // otherwise it is
}
```

تُنفَّذ الـ `for` loop ما مجموعه `max` مرة، حيث `max` واحد أكبر من الجذر التربيعي للعدد الصحيح `x`. وعلى مستوى التجميع، يفحص كل تنفيذ لـ loop ما إذا كان `i` أصغر من `max`. وإذا كان كذلك، يقفز الـ instruction pointer إلى جسم الـ loop الذي يحسب عملية باقي القسمة. وإذا نتج عن العملية 0، يخرج البرنامج من الـ loop فورًا ويعيد 0. وإلا، تستمر الـ loop في التنفيذ. ومع أن متنبّئات التفرعات جيدة إلى حد كبير في التنبؤ بنتيجة الـ conditional expression (خصوصًا داخل الـ loops)، فإن التخمينات الخاطئة يمكن أن تضر بالأداء بسبب الاضطرابات في خط أنابيب الـ instructions.

و**loop unrolling (فتح الحلقات)** تحسين تجريه الـ compilers لتقليل أثر التخمينات الخاطئة. والهدف في الـ loop unrolling هو تقليل عدد تكرارات الـ loop بمعامل *n* بزيادة الحمل الذي ينفّذه كل تكرار بمعامل *n*. فعند فتح loop بمعامل 2، يُنصّف عدد التكرارات في الـ loop، بينما يُضاعَف مقدار العمل المنفَّذ في كل تكرار.

لنطبّق يدويًا الـ loop unrolling بمعامل 2 على دالتنا `isPrime` (متاحة في [optExample3.c](https://diveintosystems.org/book/C12-CodeOpt/_attachments/optExample3.c)):

```c
// helper function: checks to see if a number is prime
int isPrime(int x) {
    int i;
    int max = sqrt(x)+1;

    // no prime number is less than 2
    for (i = 2; i < max; i+=2) {
        // if the number is divisible by i or i+1
        if ( (x % i == 0) || (x % (i+1) == 0) ) {
            return 0; // it's not prime
        }
    }
    return 1; // otherwise it is
}
```

لاحظ أنه مع تنصيفنا عدد التكرارات التي تأخذها الـ `for` loop، ينفّذ كل تكرار من الـ loop الآن فحصَي باقي قسمة، ما يضاعف مقدار العمل في كل تكرار. وينتج عن إعادة تصريف البرنامج وتشغيله أوقات تحسّنت تحسنًا هامشيًا (انظر [الجدول 2](#NextTimes)). كما تقل مقروئية الشيفرة. والطريقة الأفضل للاستفادة من الـ loop unrolling هي استدعاء علم تحسين الـ compiler `-funroll-loops` الذي يطلب من الـ compiler الـ loop unrolling التي يمكن تحديد تكراراتها في زمن التصريف. وعلم الـ compiler `-funroll-all-loops` خيار أكثر جرأة يفتح جميع الـ loops سواء تأكد الـ compiler من عدد التكرارات أم لا. ويعرض [الجدول 2](#NextTimes) أزمنة تشغيل الـ manual loop unrolling بمعامل 2 (المتاح في `optExample3.c`) مقارنةً بإضافة علمي تحسين الـ compiler `-funroll-loops` و`-funroll-all-loops` إلى البرنامج السابق ([optExample2.c](https://diveintosystems.org/book/C12-CodeOpt/_attachments/optExample2.c)).

| النسخة | غير مُحسَّنة | `-O1` | `-O2` | `-O3` |
| --- | --- | --- | --- | --- |
| الأصلية ([optExample.c](https://diveintosystems.org/book/C12-CodeOpt/_attachments/optExample.c)) | 3.86 | 2.32 | 2.14 | 2.15 |
| مع الـ loop-invariant code motion ([optExample2.c](https://diveintosystems.org/book/C12-CodeOpt/_attachments/optExample2.c)) | 1.83 | 1.63 | 1.71 | 1.63 |
| مع الـ manual loop unrolling بمعامل 2 ([optExample3.c](https://diveintosystems.org/book/C12-CodeOpt/_attachments/optExample3.c)) | 1.65 | 1.53 | 1.45 | 1.45 |
| مع `-funroll-loops` ([optExample2.c](https://diveintosystems.org/book/C12-CodeOpt/_attachments/optExample2.c)) | 1.82 | 1.48 | 1.46 | 1.46 |
| مع `-funroll-all-loops` ([optExample2.c](https://diveintosystems.org/book/C12-CodeOpt/_attachments/optExample2.c)) | 1.81 | 1.47 | 1.47 | 1.46 |

{#NextTimes}

ومع أن الـ manual loop unrolling يؤدي فعلًا إلى بعض التحسن في الأداء، فإن أعلام الـ loop unrolling المدمجة في الـ compiler، عند دمجها بالـ optimization flags الأخرى، تحقق أداءً مماثلًا. وإذا أراد المبرمج إدراج تحسينات الـ loop unrolling في شيفرته، فينبغي أن يعتمد افتراضيًا على أعلام الـ compiler المناسبة، وألا يالـ loop unrolling يدويًا بنفسه.

وينبغي للمبرمجين إيلاء اهتمام خاص لاستخدام الذاكرة، خصوصًا عند استخدام بنى بيانات كثيفة الذاكرة مثل الـ matrices والـ arrays. ومع أن الـ compilers تقدّم ميزات تحسين قوية، لا يستطيع الـ compiler دائمًا إجراء تحسينات تحسّن استخدام البرنامج للذاكرة. ونستخدم في هذا القسم تطبيقًا لبرنامج ضرب array في متجه ([matrixVector.c](https://diveintosystems.org/book/C12-CodeOpt/_attachments/matrixVector.c)) لتوجيه مناقشة تقنيات تحسين استخدام الذاكرة وأدواته.

تنفّذ الـ function `main` في البرنامج خطوتين. أولًا، تخصص الـ input matrix والـ input vector والـ output matrix وتهيّئها. بعد ذلك، تنفّذ ضرب الـ matrix في الـ vector. ويكشف تشغيل الشيفرة على أبعاد 10,000 × 10,000 أن الـ function `matrixVectorMultiply` تستهلك معظم الوقت:

```sh
$ gcc -o matrixVector matrixVector.c
$ ./matrixVector 10000 10000
Time to allocate and fill matrices: 1.2827
Time to allocate vector: 9.6e-05
Time to matrix-vector multiply: 1.98402
```

ولذلك ستركّز مناقشتنا على الـ function `matrixVectorMultiply`.

### 12.3.1. Loop interchange (تبديل الحلقات) {#_loop_interchange}

تبدّل تحسينات **loop interchange (تبديل الحلقات)** ترتيب الـ inner والـ outer loops في الـ loops المتداخلة لتعظيم محلية الذاكرة المؤقتة. ويصعب على الـ compilers إجراء هذه المهمة تلقائيًا. وفي GCC، يوجد علم الـ compiler `-floop-interchange` لكنه غير متاح افتراضيًا حاليًا. ولذلك من الجيد أن ينتبه المبرمجون إلى كيفية وصول شيفرتهم إلى بنى البيانات المركّبة من الذاكرة مثل الـ arrays والـ matrices. وكمثال، لنلقِ نظرة أقرب على الـ function `matrixVectorMultiply` في [matrixVector.c](https://diveintosystems.org/book/C12-CodeOpt/_attachments/matrixVector.c):

**الجدول 1. الـ loop interchange في الـ function `matrixVectorMultiply()`.**

**النسخة الأصلية ([matrixVector.c](https://diveintosystems.org/book/C12-CodeOpt/_attachments/matrixVector.c))**

```c
void matrixVectorMultiply(int **m,
                          int *v,
                          int **res,
                          int row,
                          int col) {
    int i, j;
    //cycles through every matrix column
    //in inner-most loop (inefficient)
    for (j = 0; j < col; j++){
        for (i = 0; i < row; i++){
            res[i][j] = m[i][j] * v[j];
        }
    }
}
```

**نسخة الـ loop interchange ([matrixVector2.c](https://diveintosystems.org/book/C12-CodeOpt/_attachments/matrixVector2.c))**

```c
void matrixVectorMultiply(int **m,
                          int *v,
                          int **res,
                          int row,
                          int col) {
    int i, j;
    //cycles through every row of matrix
    //in inner-most loop
    for (i = 0; i < row; i++){
        for (j = 0; j < col; j++){
            res[i][j] = m[i][j] * v[j];
        }
    }
}
```

تُخصَّص الـ input والـ output matrix ديناميكيًا (الطريقة الثانية المناقشة في فصل C). ونتيجة لذلك، لا تكون الصفوف في both matrices متتابعة مع بعضها، بينما تكون العناصر في كل صف متتابعة. ويسبب الترتيب الحالي لـ two loops أن يمر البرنامج على كل عمود بدلًا من كل صف. تذكّر أن [البيانات تُحمَّل في الذاكرة المؤقتة *كتلًا*](https://diveintosystems.org/book/C11-MemHierarchy/caching.html#_direct_mapped_caches) لا عناصر. ونتيجة لذلك، عند الوصول إلى عنصر *x* في الـ array في `res` أو `m`، تُحمَّل أيضًا *العناصر المجاورة لـ x* في الذاكرة المؤقتة. ويمرير كل «عمود» في الـ matrix يسبب إخفاقات أكثر في الذاكرة المؤقتة، إذ تُجبر الذاكرة المؤقتة على تحميل كتل جديدة مع كل وصول. ويظهر [الجدول 2](#MatBench) أن إضافة الـ optimization flags لا تقلل زمن تشغيل الـ function. لكن مجرد تبديل ترتيب الـ two loops (كما يظهر في أمثلة الشيفرة السابقة وفي [matrixVector2.c](https://diveintosystems.org/book/C12-CodeOpt/_attachments/matrixVector2.c)) يجعل الـ function أسرع بنحو ثماني مرات ويتيح للـ compiler إجراء تحسينات إضافية.

| النسخة | البرنامج | غير مُحسَّنة | `-O1` | `-O2` | `-O3` |
| --- | --- | --- | --- | --- | --- |
| الأصلية | `matrixVector` | 2.01 | 2.05 | 2.07 | 2.08 |
| مع الـ loop interchange | `matrixVector2` | 0.27 | 0.08 | 0.06 | 0.06 |

{#MatBench}

وأداة Valgrind المسماة `cachegrind` (المناقشة في [الفصل 11](https://diveintosystems.org/book/C11-MemHierarchy/cachegrind.html#_cache_analysis_and_valgrind)) طريقة ممتازة لتحديد مشكلات محلية البيانات، وهي تكشف الفروق في الوصول إلى الذاكرة المؤقتة بين نسختي الـ function `matrixVectorMultiply` المعروضتين في المثال السابق.

### 12.3.2. Other compiler optimizations for improving locality: fission and fusion (تحسينات أخرى للمصرّف لتحسين المحلية: التفكيك والدمج) {#_some_other_compiler_optimizations_for_improving_locality_fission_and_fusion}

ينتج عن إعادة تشغيل البرنامج المحسَّن على 10,000 × 10,000 عنصر أرقام زمن التشغيل التالية:

```sh
$ gcc -o matrixVector2 matrixVector2.c
$ ./matrixVector2 10000 10000
Time to allocate and fill matrices: 1.29203
Time to allocate vector: 0.000107
Time to matrix-vector multiply: 0.271369
```

الآن، صار تخصيص الـ matrices وملؤها يستهلك معظم الوقت. ويكشف توقيت إضافي أن ملء الـ matrices هو ما يستهلك معظم الوقت فعلًا. لنلقِ نظرة أقرب على تلك الشيفرة:

```c
//fill matrices
for (i = 0; i < rows; i++){
    fillArrayRandom(matrix[i], cols);
    fillArrayZeros(result[i], cols);
}
```

لملء الـ input والـ output matrix، تمر الـ `for` loop على جميع الصفوف، وتستدعي both functions `fillArrayRandom` و`fillArrayZeros` على كل matrix. وفي بعض السيناريوهات، قد يكون من المفيد للـ compiler أن يقسم الـ single loop إلى two separate loops (وهو ما يُعرف بـ **loop fission (تفكيك الحلقات)**)، كما يظهر في [الجدول 3](#fission).

**الجدول 3. مثال على الـ loop fission في الـ loop الخاصة بملء الـ matrices في `main`.**

{#fission}

**النسخة الأصلية**

```c
for (i = 0; i < rows; i++) {
    fillArrayRandom(matrix[i], cols);
    fillArrayZeros(result[i], cols);
}
```

**مع الـ loop fission**

```c
for (i = 0; i < rows; i++) {
    fillArrayRandom(matrix[i], cols);
}

for (i = 0; i < rows; i++) {
    fillArrayZeros(result[i], cols);
}
```

وتُسمى عملية أخذ two loops تعملان على المجال نفسه ودمج محتوياتهما في loop واحد (أي عكس تفكيك الحلقات) **loop fusion (دمج الحلقات)**. والـ loop fission والـ loop fusion مثالان على تحسينات قد يجريها الـ compiler لمحاولة تحسين محلية البيانات. وقد تستخدم الـ compilers المعالجات متعددة الأنوية الـ loop fission أو الـ loop fusion أيضًا لتمكين الـ loops من التنفيذ بكفاءة على أنوية متعددة. فمثلًا، قد يستخدم الـ compiler الـ loop fission لتوزيع two loops على نواتين مختلفتين. وبالمثل، قد يستخدم الـ compiler الـ loop fusion لدمج عمليات مترابطة في جسم الـ loop وتوزيع مجموعة جزئية من تكرارات الـ loop على كل نواة (بافتراض استقلال البيانات بين التكرارات).

وفي حالتنا، لا يحسّن تطبيق الـ loop fission يدويًا أداء البرنامج مباشرةً؛ فلا تغيير تقريبًا في الوقت اللازم لملء **array (المصفوفة)**. غير أنه قد يكشف تحسينًا أكثر دقة: فالـ loop التي تحتوي `fillArrayZeros` غير ضرورية. فتخصيص القيم لكل عنصر في array `result` تقوم به الـ function `matrixVectorMultiply`؛ ولا حاجة إلى تهيئة مسبقة بجميع الأصفار.

**الجدول 4. إزالة النداء غير اللازم إلى `fillArrayZeros`.**

**النسخة السابقة ([matrixVector2.c](https://diveintosystems.org/book/C12-CodeOpt/_attachments/matrixVector2.c))**

```c
for (i = 0; i < rows; i++) {
    matrix[i] = allocateArray(cols);
    result[i] = allocateArray(cols);
}

for (i = 0; i < rows; i++) {
    fillArrayRandom(matrix[i], cols);
    fillArrayZeros(result[i], cols);
}
```

**النسخة المحدَّثة مع `calloc()` ([matrixVector3.c](https://diveintosystems.org/book/C12-CodeOpt/_attachments/matrixVector3.c))**

```c
for (i = 0; i < rows; i++) {
    matrix[i] = allocateArray(cols);
    result[i] = allocateArray(cols);
}

for (i = 0; i < rows; i++) {
    fillArrayRandom(matrix[i], cols);
    //fillArrayZeros(result[i], cols); //no longer needed
}
```

### 12.3.3. Memory profiling with Massif (تنميط الذاكرة باستخدام Massif) {#_memory_profiling_with_massif}

لا يؤدي إجراء التغيير السابق إلا إلى انخفاض طفيف في زمن التشغيل. فمع أنه يزيل خطوة ملء جميع عناصر الـ result matrix بالأصفار، ما زال مطلوبًا قدر كبير من الوقت لملء الـ input matrix بأعداد عشوائية:

```sh
$ gcc -o matrixVector3 matrixVector3.c
$ ./matrixVector3 10000 10000
Time to allocate matrices: 0.049073
Time to fill matrices: 0.946801
Time to allocate vector: 9.3e-05
Time to matrix-vector multiply: 0.359525
```

ومع أن كل array مخزَّن في الذاكرة بشكل غير متتابع، تشغل كل منها 10,000 × `sizeof(int)` بايت، أي 40,000 بايت. ولأن المجموع المخصص 20,000 arrays (10,000 للـ initial matrix و10,000 للـ result matrix)، فإن ذلك يقابل 800 مليون بايت، أي نحو 762 ميغابايت من المساحة. ومن المفهوم أن ملء 762 ميغابايت بأعداد عشوائية يستغرق وقتًا طويلًا. وفي الـ matrices، ينمو استخدام الذاكرة تربيعيًا مع حجم الإدخال، ويمكن أن يؤدي دورًا كبيرًا في الأداء.

وتستطيع أداة `massif` في Valgrind مساعدتك على تنميط استخدام الذاكرة. وكما في أدوات Valgrind الأخرى التي غطيناها في هذا الكتاب ([memcheck](https://diveintosystems.org/book/C3-C_debug/valgrind.html#_debugging_memory_with_valgrind) و[cachegrind](https://diveintosystems.org/book/C11-MemHierarchy/cachegrind.html#_cache_analysis_and_valgrind) و[callgrind](https://diveintosystems.org/book/C12-CodeOpt/basic.html#_using_callgrind_to_profile))، يعمل `massif` كغلاف حول الملف التنفيذي للبرنامج. وتحديدًا، يأخذ `massif` لقطات لاستخدام البرنامج للذاكرة عبر البرنامج، وينمّط كيفية تذبذب استخدام الذاكرة. وقد يجد المبرمجون أداة `massif` مفيدة لتتبع كيفية استخدام برامجهم لذاكرة الكومة، ولتحديد فرص تحسين استخدام الذاكرة. لنشغّل أداة `massif` على الملف التنفيذي `matrixVector3`:

```bash
$ valgrind --tool=massif ./matrixVector3 10000 10000
==7030== Massif, a heap profiler
==7030== Copyright (C) 2003-2015, and GNU GPL'd, by Nicholas Nethercote
==7030== Using Valgrind-3.11.0 and LibVEX; rerun with -h for copyright info
==7030== Command: ./matrixVector3 10000 10000
==7030==
Time to allocate matrices: 0.049511
Time to fill matrices: 4.31627
Time to allocate vector: 0.001015
Time to matrix-vector multiply: 0.62672
==7030==
```

ينتج عن تشغيل `massif` ملف `massif.out.xxxx`، حيث `xxxx` رقم معرّف فريد. وإذا كنت تكتب معنا، اكتب `ls` لكشف ملف massif المقابل لديك. وفي المثال التالي، الملف المقابل هو `massif.out.7030`. استخدم الأمر `ms_print` لعرض مخرجات `massif`:

```bash
$ ms_print massif.out.7030
-----------------------------------------------------------------------------
Command:            ./matrixVector3 10000 10000
Massif arguments:   (none)
ms_print arguments: massif.out.7030
-----------------------------------------------------------------------------

    MB
763.3^                                                ::::::::::::::::::::::#
     |:::::::::::::::::::::::::::::::::::::::::::::::::                     #
     |:                                               :                     #
     |@                                               :                     #
     |@                                               :                     #
     |@                                               :                     #
     |@                                               :                     #
     |@                                               :                     #
     |@                                               :                     #
     |@                                               :                     #
     |@                                               :                     #
     |@                                               :                     #
     |@                                               :                     #
     |@                                               :                     #
     |@                                               :                     #
     |@                                               :                     #
     |@                                               :                     #
     |@                                               :                     #
     |@                                               :                     #
     |@                                               :                     #
   0 +-------------------------------------------------------------------->Gi
     0                                                                  9.778

Number of snapshots: 80
 Detailed snapshots: [3, 12, 17, 22, 49, 59, 69, 79 (peak)]
```

في أعلى المخرجات يقع مخطط استخدام الذاكرة. ويُظهر المحور *x* عدد الـ instructions المنفَّذة. ويُظهر المحور *y* استخدام الذاكرة. ويشير المخطط أعلاه إلى أن ما مجموعه 9.778 مليار (Gi) instruction نُفِّذت أثناء تشغيلنا لـ `matrixVector3`. وأثناء التنفيذ، أخذ `massif` ما مجموعه 80 لقطة لقياس الاستخدام على الكومة. وبلغ استخدام الذاكرة ذروته في اللقطة الأخيرة (79). وكانت ذروة استخدام الذاكرة للبرنامج 763.3 ميغابايت، وظلت ثابتة نسبيًا عبر البرنامج.

وتأتي ملخصات جميع اللقطات بعد المخطط. فمثلًا، يقابل الجدول التالي اللقطات حول اللقطة 79:

```
....

------------------------------------------------------------------------------
  n        time(i)         total(B)   useful-heap(B) extra-heap(B)   stacks(B)
------------------------------------------------------------------------------
 70      1,081,926      727,225,400      727,080,000       145,400          0
 71      1,095,494      737,467,448      737,320,000       147,448          0
 72      1,109,062      747,709,496      747,560,000       149,496          0
 73      1,122,630      757,951,544      757,800,000       151,544          0
 74      1,136,198      768,193,592      768,040,000       153,592          0
 75      1,149,766      778,435,640      778,280,000       155,640          0
 76      1,163,334      788,677,688      788,520,000       157,688          0
 77      1,176,902      798,919,736      798,760,000       159,736          0
 78  7,198,260,935      800,361,056      800,201,024       160,032          0
 79 10,499,078,349      800,361,056      800,201,024       160,032          0
99.98% (800,201,024B) (heap allocations) malloc/new/new[], --alloc-fns, etc.
->99.96% (800,040,000B) 0x40089D: allocateArray (in matrixVector3)
```

يقابل كل صف لقطة معينة، وزمن أخذها، وإجمالي استهلاك ذاكرة الكومة (بالبايتات) عند تلك النقطة، وعدد البايتات التي طلبها البرنامج ("useful-heap") عند تلك النقطة، وعدد البايتات المخصصة زيادةً على ما طلبه البرنامج، وحجم **stack (المكدّس)**. ويكون تنميط الـ stack معطّلًا افتراضيًا (فهو يبطئ `massif` بدرجة كبيرة). ولتمكين تنميط الـ stack، استخدم الخيار `--stacks=yes` عند تشغيل `massif`.

وتكشف أداة `massif` أن 99.96% من استخدام ذاكرة الكومة في البرنامج حدث في الـ function `allocateArray`، وأن ما مجموعه 800 مليون بايت خُصّص، وهو ما يتسق مع الحساب التقريبي الذي أجريناه سابقًا. وسيجد القراء على الأرجح أن `massif` أداة مفيدة لتحديد مناطق الاستخدام المرتفع لذاكرة الكومة في برامجهم، وهو ما يبطئ البرنامج غالبًا. فمثلًا، قد تحدث **memory leaks (تسربات الذاكرة)** في البرامج عندما يستدعي المبرمجون `malloc` بتكرار من دون استدعاء `free` عند أول فرصة صحيحة. وأداة `massif` مفيدة للغاية في كشف هذه التسربات.

ينبغي أن توصلنا رحلتنا القصيرة (وربما المحبطة) في الـ code optimization برسالة مهمة جدًا للقارئ: إذا كنت تفكر في تحسين شيفرتك يدويًا، ففكّر مليًا فيما يستحق إنفاق وقتك عليه وما ينبغي تركه للـ compiler. وإليك بعض النصائح المهمة التي ينبغي مراعاتها عند السعي إلى تحسين أداء الشيفرة.

Choose good data structures and algorithms (اختر بنى بيانات وخوارزميات جيدة)

لا بديل عن استخدام الخوارزميات وبنى البيانات المناسبة؛ فالإخفاق في ذلك غالبًا ما يكون السبب الأول لضعف الأداء في الشيفرة. فمثلًا، خوارزمية **Sieve of Eratosthenes (غربال إراتوستينس)** الشهيرة طريقة أكفأ بكثير لتوليد الأعداد الأولية من خوارزميتنا المخصصة في `optExample`، وتنتج تحسنًا كبيرًا في الأداء. وتعرض القائمة التالية الوقت اللازم لتوليد جميع الأعداد الأولية بين 2 و5 ملايين باستخدام تطبيق للغربال:

```sh
$ gcc -o genPrimes genPrimes.c
$ ./genPrimes 5000000
Found 348513 primes (0.122245 s)
```

تتطلب خوارزمية الغربال 0.12 ثانية فقط لإيجاد جميع الأعداد الأولية بين 2 و5 ملايين، مقابل 1.46 ثانية يستغرقها `optExample2` لتوليد المجموعة نفسها من الأعداد الأولية مع تشغيل الـ optimization flags `-O3` (تحسن بمقدار 12 مرة). وتُترك كتابة تطبيق خوارزمية الغربال تمرينًا للقارئ؛ لكن ينبغي أن يكون واضحًا أن اختيار خوارزمية أفضل منذ البداية كان سيوفر ساعات من جهد التحسين المضني. ويوضح مثالنا لماذا تشكّل معرفة بنى البيانات والخوارزميات أساسًا لعلماء الحاسوب.

Use standard library functions whenever possible (استخدم دوال المكتبة القياسية كلما أمكن)

لا تعد اختراع العجلة. فإذا احتجت في أثناء البرمجة إلى الـ function التي تؤدي مهمة قياسية جدًا (مثل إيجاد القيمة المطلقة، أو إيجاد أكبر أو أصغر قيمة في قائمة أعداد)، فتوقف وتحقق مما إذا كانت الـ function موجودة بالفعل ضمن المكتبة القياسية للغة عالية المستوى. فإن الـ functions الخاصة بالمكتبات القياسية مختبرة جيدًا وتميل إلى أن تكون محسَّنة للأداء. فمثلًا، إذا نفّذ قارئ نسخته الخاصة من الـ function `sqrt` يدويًا، فقد لا يعرف الـ compiler استبدال نداء الـ function تلقائيًا بالـ instruction `fsqrt`.

Optimize based on data, not feelings (حسّن بناءً على البيانات لا على المشاعر)

إذا احتجت، بعد اختيار أفضل بنى البيانات والخوارزميات *و*استخدام الـ functions الخاصة بالمكتبة القياسية، إلى تحسينات إضافية في الأداء، فاستعن بأداة تنميط جيدة مثل Valgrind. وينبغي *ألا* يكون التحسين أبدًا مبنيًا على الإحساس الحدسي. فالتركيز المفرط على ما *يشعر* المرء أنه ينبغي تحسينه (من دون بيانات تدعم الفكرة) كثيرًا ما يؤدي إلى إضاعة الوقت.

Break complex code into multiple functions (قسّم الشيفرة المعقدة إلى عدة دوال)

عادةً لا يحقق تضمين الشيفرة يدويًا مكسبًا أدائيًا كبيرًا على ما تستطيع الـ compilers الحديثة تحقيقه. وبدلًا من ذلك، سهّل على الـ compiler الخاص بك مساعدتك في التحسين. فالـ compilers تجد تحسين مقاطع الشيفرة الأقصر أسهل. وتقسيم العمليات المعقدة إلى عدة functions يزيد في الوقت نفسه مقروئية الشيفرة ويسهّل على الـ compiler التحسين. تحقق مما إذا كان الـ compiler الخاص بك يحاول الـ inlining افتراضيًا أو يملك علمًا منفصلًا لمحاولة تضمين الشيفرة. والأفضل أن تدع الـ compiler الخاص بك يجري الـ inlining بدلًا من إجرائه يدويًا بنفسك.

Prioritize code readability (أعط الأولوية لمقروئية الشيفرة)

في كثير من التطبيقات اليوم، المقروئية هي الملك. والحقيقة أن الشيفرة تُقرأ أكثر مما تُكتب. وتنفق شركات كثيرة وقتًا كبيرًا في تدريب مهندسي برمجياتها على كتابة الشيفرة بطريقة محددة جدًا لتعظيم المقروئية. وإذا أدى تحسين شيفرتك إلى ضرر ملحوظ بمقروئيتها، فمن المهم التحقق مما إذا كان التحسن الأدائي المحقق يستحق هذا الضرر. فمثلًا، تملك compilers كثيرة اليوم أعلام الـ compiler optimization تتيح الـ loop unrolling. وينبغي للمبرمجين دائمًا استخدام الـ optimization flags المتاحة لفتح الـ loops بدلًا من محاولة الـ loop unrolling يدويًا، وهو ما قد يؤدي إلى ضرر كبير بمقروئية الشيفرة. <!-- EXC(a): purpose phrase - the unrolling here names a purpose with an Arabic verbal noun (لفتح الحلقات), which an English gerund cannot carry in that slot, so the Arabic phrase stays --> وغالبًا ما يزيد تقليل مقروئية الشيفرة احتمال إدخال أخطاء إلى الشيفرة دون قصد، ما قد يؤدي إلى ثغرات أمنية.

Pay attention to memory usage (انتبه لاستخدام الذاكرة)

كثيرًا ما يكون لاستخدام البرنامج للذاكرة أثر أكبر في زمن تنفيذه من عدد الـ instructions التي ينفّذها. و[مثال الـ loop interchange](https://diveintosystems.org/book/C12-CodeOpt/memory_considerations.html#_loop_interchange) يجسّد هذه النقطة. ففي الحالتين، تنفّذ الـ loop العدد نفسه من الـ instructions. لكن ترتيب both loops له أثر كبير في الوصول إلى الذاكرة والمحلية. وتذكّر أيضًا استكشاف أدوات تنميط الذاكرة مثل `massif` و`cachegrind` عند محاولة تحسين برنامج.

Compilers keep getting better (المصرّفات تتحسن باستمرار)

يحدّث كاتبو الـ compilers برامجهم باستمرار لتنفيذ تحسينات أكثر تطورًا بأمان. فمثلًا، تحول GCC إلى صيغة [**SSA (الإسناد الأحادي الساكن)**](https://gcc.gnu.org/onlinedocs/gccint/SSA.html) بدءًا من الإصدار 4.0، ما حسّن آثار بعض تحسيناته تحسنًا كبيرًا. وتنفّذ فرع `GRAPHITE` من قاعدة شيفرة GCC [النموذج متعدد السطوح](https://polyhedral.info/)، الذي يتيح للـ compiler إجراء أنواع أكثر تعقيدًا من تحويلات الـ loops. وكلما صارت الـ compilers أكثر تطورًا، انخفضت فوائد التحسين اليدوي انخفاضًا كبيرًا.
