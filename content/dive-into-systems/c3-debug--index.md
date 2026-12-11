---
title: "3. C Debugging Tools (أدوات تنقيح C)"
lang: ar
source: https://diveintosystems.org/book/C3-C_debug/index.html
---

نقدّم في هذا القسم أداتين للـ debug: debugger GNU [(GDB)](https://www.gnu.org/software/gdb)، المفيد لفحص الحالة وقت تشغيل **program (البرنامج)**، و[Valgrind](http://valgrind.org/info/tools.html) (وتُلفظ «Val-grinned»)، وهي مجموعة أدوات شائعة لتحليل أداء **code (الشيفرة)**. وتحديداً، نقدّم أداة [Memcheck](https://valgrind.org/docs/manual/mc-manual.html) من Valgrind، التي تحلل وصولات memory الـ program لكشف استخدام memory غير صالح واستخدام memory غير مهيّأة وتسريبات **memory (الذاكرة)**.

يتضمن قسم GDB جلستي GDB مثاليتين توضحان أوامر GDB شائعة الاستخدام لإيجاد الـ errors في الـ programs. ونناقش أيضاً بعض ميزات GDB المتقدمة، منها إرفاق GDB بـ process قيد التشغيل، وGDB وملفات Makefile، والتحكم في الإشارات في GDB، وdebugging على مستوى code لغة التجميع، وdebug programs Pthreads متعددة الـ threads.

يناقش قسم Valgrind access errors إلى الـ memory وسبب صعوبة كشفها الشديدة. ويتضمن أيضاً تشغيلاً مثالياً لأداة Memcheck على program به بعض access errors إلى الـ memory السيئة. وتتضمن مجموعة Valgrind أدوات أخرى لتحليل الـ programs وتنقيحها، نغطيها في فصول لاحقة. فمثلاً، نغطي أداة تحليل الـ memory المؤقتة [Cachegrind](https://valgrind.org/docs/manual/cg-manual.html) في [الفصل 11](https://diveintosystems.org/book/C11-MemHierarchy/cachegrind.html#_cache_analysis_and_valgrind) وأداة تحليل استدعاءات الـ functions [Callgrind](http://valgrind.org/docs/manual/cl-manual.html) في [الفصل 12](https://diveintosystems.org/book/C12-CodeOpt/basic.html#_using_callgrind_to_profile).

يستطيع [GDB](https://www.gnu.org/software/gdb/) مساعدة المبرمجين في إيجاد الـ errors في برامجهم وإصلاحها. ويعمل GDB مع programs مصرَّفة بلغات متنوعة، لكننا نركّز هنا على C. و**debugger (المنقّح)** (debugger) program يتحكم في program execution آخر (البرنامج الجاري تنقيحه) — وهو يتيح للمبرمجين رؤية ما تفعله برامجهم أثناء تشغيلها. وقد يساعد استخدام الـ debugger المبرمجين في اكتشاف الـ errors وتحديد أسباب الـ errors التي يجدونها. وفيما يلي بعض الإجراءات المفيدة التي يستطيع GDB تنفيذها:

- بدء program والتقدم خلاله سطراً سطراً
- إيقاف program execution مؤقتاً عند وصوله إلى نقاط معينة في شيفرته
- إيقاف program execution مؤقتاً عند شروط يحددها المستخدم
- عرض values المتغيّرات عند النقطة التي يتوقف فيها الـ program execution
- متابعة الـ program execution بعد الإيقاف
- فحص حالة الـ program execution عند انهياره
- فحص محتويات أي stack frame في مكدّس الاستدعاء

يضع مستخدمو GDB عادةً **breakpoints (نقاط توقّف)** في برامجهم. وتحدد نقطة التوقّف نقطة في الـ program يوقف GDB الـ program execution عندها مؤقتاً. وعندما يصادف الـ program الجاري تنفيذه نقطة توقّف، يوقف GDB تنفيذه ويتيح للمستخدم إدخال أوامر GDB لفحص متغيّرات الـ program ومحتويات المكدّس، والتقدم خلال الـ program execution سطراً واحداً في كل مرة، وإضافة نقاط توقّف جديدة، ومتابعة الـ program execution حتى يصادف نقطة التوقّف التالية.

كما توفّر كثير من أنظمة Unix [debugger عرض الـ data (DDD)](https://www.gnu.org/software/ddd/)، وهو غلاف رسومي سهل الاستخدام يحيط بـ program debug بسطر الأوامر (GDB مثلاً). ويقبل program DDD الوسائط والأوامر نفسها التي يقبلها GDB، لكنه يوفّر واجهة رسومية بخيارات قائمة debugging إضافة إلى واجهة سطر الأوامر الخاصة بـ GDB.

بعد مناقشة بعض المقدمات عن كيفية [البدء بـ GDB](#_getting_started_with_gdb)، نعرض جلستي debug مثاليتين بـ GDB تقدّمان أوامر GDB شائعة الاستخدام في سياق إيجاد أنواع مختلفة من الـ errors. وتوضح الجلسة الأولى ([GDB على badprog.c](#_example_gdb_sessions)) كيفية استخدام أوامر GDB لإيجاد errors منطقية في program C. وتوضح الجلسة الثانية ([GDB على segfaulter.c](#_segfaulter_)) مثالاً على استخدام أوامر GDB لفحص حالة الـ program execution عند انهياره من أجل اكتشاف سبب الانهيار.

وفي قسم [أوامر GDB الشائعة](https://diveintosystems.org/book/C3-C_debug/gdb_commands.html#_common_gdb_commands)، نصف أوامر GDB شائعة الاستخدام بمزيد من التفصيل، مع عرض مزيد من الأمثلة على بعض الأوامر. وفي أقسام لاحقة، نناقش بعض ميزات GDB المتقدمة.

### 3.1.1. Getting Started with GDB (البدء بـ GDB) {#_getting_started_with_gdb}

عند debug program، يساعد تصريفه بخيار `-g`، الذي يضيف معلومات debug إضافية إلى الملف التنفيذي الثنائي. وتساعد هذه المعلومات الإضافية الـ debugger في إيجاد متغيّرات الـ program ودواله في الملف التنفيذي الثنائي وتمكّنه من ربط instructions code الآلة بأسطر code C المصدرية (أي الصورة التي يفهمها مبرمج C من البرنامج). كذلك، عند التصريف للـ debug، تجنّب تحسينات المصرّف (فمثلاً، لا تبنِ باستخدام `-O2`). ف code المصرّف المحسَّنة كثيراً ما يصعب تنقيحها جداً لأن تسلسلات code الآلة المحسَّنة لا ترتبط غالباً بوضوح بـ code C المصدرية. ورغم أننا نغطي استخدام العلامة `-g` في الأقسام التالية، فقد يحصل بعض المستخدمين على نتائج أفضل مع العلامة `-g3`، التي قد تكشف معلومات debug إضافية.

وفيما يلي أمر `gcc` مثال يبني ملفاً تنفيذياً مناسباً للـ debug بـ GDB:

```bash
$ gcc -g myprog.c
```

لبدء GDB، استدعِه على الملف التنفيذي. فمثلاً:

```bash
$ gdb a.out
(gdb)          # the gdb command prompt
```

عند بدء GDB، يطبع موجّه `(gdb)` الذي يتيح للمستخدم إدخال أوامر GDB (مثل ضبط نقاط التوقّف) قبل أن يبدأ تشغيل program `a.out`.

وبالمثل، لاستدعاء DDD على الملف التنفيذي:

```bash
$ ddd a.out
```

أحياناً، عند إنهاء program بخطأ، يفرّغ نظام التشغيل ملف core يحتوي معلومات عن حالة الـ program عند انهياره. ويمكن فحص محتويات ملف core هذا في GDB بتشغيل GDB مع ملف core والملف التنفيذي الذي أنشأه:

```bash
$ gdb core a.out
(gdb) where       # the where command shows point of crash
```

### 3.1.2. Example GDB Sessions (جلستا GDB مثاليتان) {#_example_gdb_sessions}

نعرض ميزات GDB الشائعة عبر جلستين مثاليتين لاستخدام GDB في debug الـ programs. الأولى مثال على استخدام GDB لإيجاد خطأين في program وإصلاحهما، والثانية مثال على استخدام GDB لـ debug program ينهار. وتشمل مجموعة أوامر GDB التي نعرضها في هاتين الجلستين المثاليتين:

| الأمر | الوصف |
| --- | --- |
| `break` | ضبط نقطة توقّف |
| `run` | بدء تشغيل الـ program من البداية |
| `cont` | متابعة الـ program execution حتى يصادف نقطة توقّف |
| `quit` | الخروج من جلسة GDB |
| `next` | السماح للـ program بـ execution سطر C التالي ثم إيقافه مؤقتاً |
| `step` | السماح للـ program بـ execution سطر C التالي؛ وإذا احتوى السطر التالي استدعاء function، فادخل إلى **function (الدالة)** وأوقف **execution (التنفيذ)** مؤقتاً |
| `list` | سرد code C المصدرية حول نقطة الإيقاف أو نقطة محددة |
| `print` | طباعة value متغيّر program (أو تعبير) |
| `where` | طباعة مكدّس الاستدعاء |
| `frame` | الانتقال إلى سياق stack frame محدد |

#### Example Using GDB to Debug a Program (badprog.c) (مثال على استخدام GDB لتنقيح برنامج) {#badprog}

تنقّح جلسة GDB المثالية الأولى program [badprog.c](https://diveintosystems.org/book/C3-C_debug/_attachments/badprog.c). من المفترض أن يجد هذا الـ program أكبر value في مصفوفة من values `int`. غير أنه عند التشغيل، يجد خطأً أن 17 هي أكبر value في المصفوفة بدلاً من **value (القيمة)** الصحيحة وهي 60. ويوضح هذا المثال كيف يستطيع GDB فحص الحالة وقت تشغيل الـ program لتحديد سبب عدم حساب الـ program النتيجة المتوقعة. وبشكل خاص، تكشف جلسة debugging المثالية هذه خطأين:

1. error في حدود الـ loop يؤدي إلى وصول الـ program إلى عناصر تتجاوز حدود المصفوفة.
2. error في function لا ترجع الـ value الصحيحة إلى مستدعيها.

لفحص program بـ GDB، صرّف الـ program أولاً بـ `-g` لإضافة معلومات debug إلى الملف التنفيذي:

```bash
$ gcc -g badprog.c
```

بعد ذلك، شغّل GDB على الـ program التنفيذي الثنائي (`a.out`). يهيّئ GDB نفسه ويطبع موجّه `(gdb)` حيث يمكن للمستخدم إدخال أوامر GDB:

```bash
$ gdb ./a.out

GNU gdb (Ubuntu 8.1-0ubuntu3) 8.1.0.20180409-git
Copyright (C) 2018 Free Software Foundation, Inc.
  ...
(gdb)
```

عند هذه النقطة لم يبدأ GDB تشغيل الـ program بعد. وخطوة أولى شائعة في debugging هي ضبط نقطة توقّف في الـ function `main()` لإيقاف الـ program execution مؤقتاً قبل تنفيذه للـ instruction الأولى في `main()` مباشرة. ويضبط الأمر `break` «نقطة توقّف» (أي يوقف البرنامج مؤقتاً) عند موقع محدد (في هذه الحالة عند بداية دالة `main()`):

```
(gdb) break main

Breakpoint 1 at 0x8048436: file badprog.c, line 36.
```

يأمر الأمر `run` GDB ببدء الـ program:

```
(gdb) run
Starting program: ./a.out
```

إذا أخذ الـ program وسائط سطر أوامر، فوفّرها بعد الأمر `run` (فمثلاً، سيشغّل `run 100 200` الملف `a.out` بوسيطي سطر الأوامر `100` و`200`).

بعد إدخال `run`، يبدأ GDB الـ program execution من بدايته، ويستمر حتى يصادف نقطة توقّف. وعند الوصول إلى نقطة توقّف، يوقف GDB الـ program مؤقتاً قبل execution سطر الـ code عند نقطة التوقّف، ويطبع رقم نقطة التوقّف وسطر الـ code المصدرية المرتبط بها. وفي هذا المثال، يوقف GDB الـ program مؤقتاً قبل execution السطر 36 من الـ program مباشرة. ثم يطبع موجّه `(gdb)` وينتظر instructions إضافية:

```
Breakpoint 1, main (argc=1, argv=0x7fffffffe398) at badprog.c:36
36     int main(int argc, char *argv[]) {

(gdb)
```

غالباً ما يريد المستخدم، عند توقف الـ program عند نقطة توقّف، رؤية code C المصدرية حول نقطة التوقّف. ويعرض أمر GDB `list` الـ code المحيطة بنقطة التوقّف:

```
(gdb) list
29	    }
30	    return 0;
31	}
32
33	/***************************************/
34	int main(int argc, char *argv[]) {
35
36	    int arr[5] = { 17, 21, 44, 2, 60 };
37
38	    int max = arr[0];
```

تعرض الاستدعاءات اللاحقة لـ `list` أسطر الـ code المصدرية التالية لهذه. ويمكن أيضاً استخدام `list` برقم سطر محدد (مثلاً `list 11`) أو باسم function لسرد الـ code المصدرية عند جزء محدد من الـ program. فمثلاً:

```
(gdb) list findAndReturnMax
12	 * 	array: array of integer values
13	 * 	len: size of the array
14	 * 	max: set to the largest value in the array
15	 *  	returns: 0 on success and non-zero on an error
16	 */
17	int findAndReturnMax(int *array1, int len, int max) {
18
19	    int i;
20
21	    if (!array1 || (len <=0) ) {
```

قد يريد المستخدم execution سطر code واحد في كل مرة بعد مصادفة نقطة توقّف، فاحصاً حالة الـ program بعد execution كل سطر. وينفّذ أمر GDB `next` سطر C التالي مباشرةً فقط. وبعد أن ينفّذ الـ program سطر الـ code هذا، يوقف GDB الـ program مؤقتاً مرة أخرى. ويطبع الأمر `print` values متغيّرات الـ program. وفيما يلي بضعة استدعاءات لـ `next` و`print` لإظهار آثارها في السطرين التاليين من الـ execution. لاحظ أن سطر الـ code المصدرية المسرود بعد `next` لم يُنفَّذ بعد — فهو يعرض السطر الذي توقف عنده الـ program مؤقتاً، أي السطر الذي سيُنفَّذ تالياً:

```
(gdb) next
36	  int arr[5] = { 17, 21, 44, 2, 60 };
(gdb) next
38	  int max = arr[0];
(gdb) print max
$3 = 0
(gdb) print arr[3]
$4 = 2
(gdb) next
40	  if ( findAndReturnMax(arr, 5, max) != 0 ) {
(gdb) print max
$5 = 17
(gdb)
```

عند هذه النقطة من الـ program execution، هيّأ main متغيّريه المحليين `arr` و`max` وهو على وشك استدعاء الـ function `findAndReturnMax()`. وينفّذ أمر GDB `next` سطر code C المصدرية التالي كاملاً. وإذا تضمن ذلك السطر استدعاء function، فنُفِّذ استدعاء الـ function كاملاً وعودته ضمن أمر `next` واحد. أما المستخدم الذي يريد ملاحظة execution الـ function، فينبغي أن يصدر أمر GDB `step` بدلاً من الأمر `next`: فـ `step` يدخل إلى استدعاء الـ function، ويوقف الـ program مؤقتاً قبل execution السطر الأول من الـ function.

ولأننا نشتبه في أن **error (الخطأ)** في هذا الـ program يتعلق بالـ function `findAndReturnMax()`، نريد الدخول إلى execution الـ function بدلاً من تجاوزها. فبعد التوقف عند السطر 40، سيوقف الأمر `step` الـ program مؤقتاً تالياً عند بداية `findAndReturnMax()` (أو يمكن للمستخدم بدلاً من ذلك ضبط نقطة توقّف عند `findAndReturnMax()` لإيقاف تنفيذ البرنامج مؤقتاً عند تلك النقطة):

```
(gdb) next
40	  if ( findAndReturnMax(arr, 5, max) != 0 ) {
(gdb) step
findAndReturnMax (array1=0x7fffffffe290, len=5, max=17) at badprog.c:21
21	  if (!array1 || (len <=0) ) {
(gdb)
```

الـ program الآن متوقف داخل الـ function `findAndReturnMax` التي أصبحت متغيّراتها المحلية ووسائطها في النطاق. ويعرض الأمر `print` قيمها، و`list` code C المصدرية حول نقطة الإيقاف:

```
(gdb) print array1[0]
$6 = 17
(gdb) print max
$7 = 17
(gdb) list
16	 */
17	int findAndReturnMax(int *array1, int len, int max) {
18
19	    int i;
20
21	    if (!array1 || (len <=0) ) {
22	        return -1;
23	    }
24	    max = array1[0];
25	    for (i=1; i <= len; i++) {
(gdb) list
26	        if(max < array1[i]) {
27	            max = array1[i];
28	        }
29	    }
30	    return 0;
31	}
32
33	/***************************************/
34	int main(int argc, char *argv[]) {
35
```

ولأننا نظن أن هناك خطأً يتعلق بهذه الـ function، فقد نريد ضبط نقطة توقّف داخل الـ function لنفحص الحالة وقت التشغيل أثناء تنفيذها. وبشكل خاص، قد يساعدنا ضبط نقطة توقّف عند السطر الذي يتغير فيه `max` على رؤية ما تفعله هذه الـ function.

يمكننا ضبط نقطة توقّف عند رقم سطر محدد في الـ program (السطر 27) واستخدام الأمر `cont` لإخبار GDB بالسماح لـ execution التطبيق بالمتابعة من نقطة إيقافه. ولن يوقف GDB الـ program ويستعيد السيطرة إلا عندما يصادف الـ program نقطة توقّف، ليتيح للمستخدم إدخال أوامر GDB أخرى.

```
(gdb) break 27
Breakpoint 2 at 0x555555554789: file badprog.c, line 27.

(gdb) cont
Continuing.

Breakpoint 2, findAndReturnMax (array1=0x...e290,len=5,max=17) at badprog.c:27
27	      max = array1[i];
(gdb) print max
$10 = 17
(gdb) print i
$11 = 1
```

يطلب الأمر `display` من GDB طباعة المجموعة نفسها من متغيّرات الـ program تلقائياً في كل مرة تُصادف فيها نقطة توقّف. فمثلاً، سنعرض values `i` و`max` و`array1[i]` في كل مرة يصادف فيها الـ program نقطة توقّف (في كل تكرار لحلقة `findAndReturnMax()`):

```
(gdb) display i
1: i = 1
(gdb) display max
2: max = 17
(gdb) display array1[i]
3: array1[i] = 21

(gdb) cont
Continuing.

Breakpoint 2, findAndReturnMax (array1=0x7fffffffe290, len=5, max=21)
    at badprog.c:27
27	      max = array1[i];
1: i = 2
2: max = 21
3: array1[i] = 44

(gdb) cont
Continuing.

Breakpoint 2, findAndReturnMax (array1=0x7fffffffe290, len=5, max=21)
    at badprog.c:27
27	      max = array1[i];
1: i = 3
2: max = 44
3: array1[i] = 2

(gdb) cont

Breakpoint 2, findAndReturnMax (array1=0x7fffffffe290, len=5, max=44)
    at badprog.c:27
27	      max = array1[i];
1: i = 4
2: max = 44
3: array1[i] = 60

(gdb) cont
Breakpoint 2, findAndReturnMax (array1=0x7fffffffe290, len=5, max=60)
    at badprog.c:27
27	      max = array1[i];
1: i = 5
2: max = 60
3: array1[i] = 32767

(gdb)
```

وجدنا خطأنا الأول! value `array1[i]` هي 32767، وهي value ليست في المصفوفة الممرَّرة، و value `i` هي 5، لكن 5 ليس فهرساً صالحاً في هذه المصفوفة. اكتشفنا عبر GDB أن حدود loop `for` تحتاج إلى إصلاح لتصبح `i < len`.

عند هذه النقطة، يمكننا الخروج من جلسة GDB وإصلاح هذا الـ error في الـ code. وللخروج من جلسة GDB، اكتب `quit`:

```
(gdb) quit
The program is running.  Exit anyway? (y or n) y
$
```

بعد إصلاح هذا الـ error وإعادة التصريف وتشغيل الـ program، لا يجد الـ program الـ value العظمى الصحيحة بعد (فلا يزال يجد أن 17 هي القيمة العظمى لا 60). وبناءً على تشغيلنا السابق في GDB، قد نشتبه في وجود error في استدعاء الـ function `findAndReturnMax()` أو العودة منها. نعيد تشغيل النسخة الجديدة من برنامجنا في GDB، وهذه المرة نضبط نقطة توقّف عند مدخل الـ function `findAndReturnMax()`:

```bash
$ gdb ./a.out
...
(gdb) break main
Breakpoint 1 at 0x7c4: file badprog.c, line 36.

(gdb) break findAndReturnMax
Breakpoint 2 at 0x748: file badprog.c, line 21.

(gdb) run
Starting program: ./a.out

Breakpoint 1, main (argc=1, argv=0x7fffffffe398) at badprog.c:36
36	int main(int argc, char *argv[]) {
(gdb) cont
Continuing.

Breakpoint 2, findAndReturnMax (array1=0x7fffffffe290, len=5, max=17)
    at badprog.c:21
21	  if (!array1 || (len <=0) ) {
(gdb)
```

إذا اشتبهنا في وجود error في وسائط function أو قيمتها المرجَعة، فقد يكون من المفيد فحص محتويات المكدّس. ويعرض أمر GDB `where` (أو `bt`، اختصاراً لـ «backtrace») الحالة الحالية للمكدّس. وفي هذا المثال، الـ function `main()` في أسفل المكدّس (في الإطار 1) وتنفّذ استدعاءً لـ `findAndReturnMax()` عند السطر 40. والـ function `findAndReturnMax()` في أعلى المكدّس (في الإطار 0)، وهي متوقفة حالياً عند السطر 21:

```
(gdb) where
#0  findAndReturnMax (array1=0x7fffffffe290, len=5, max=17) at badprog.c:21
#1  0x0000555555554810 in main (argc=1, argv=0x7fffffffe398) at badprog.c:40
```

ينقل أمر GDB `frame` إلى سياق أي frame في المكدّس. ويمكن للمستخدم داخل سياق كل stack frame فحص المتغيّرات المحلية والوسائط في ذلك الـ frame. وفي هذا المثال، ننتقل إلى frame المكدّس 1 (سياق المستدعي) ونطبع values الوسائط التي تمرّرها الـ function `main()` إلى `findAndReturnMax()` (مثلاً `arr` و`max`):

```
(gdb) frame 1
#1  0x0000555555554810 in main (argc=1, argv=0x7fffffffe398) at badprog.c:40
40	  if ( findAndReturnMax(arr, 5, max) != 0 ) {
(gdb) print arr
$1 = {17, 21, 44, 2, 60}
(gdb) print max
$2 = 17
(gdb)
```

تبدو values الوسائط جيدة، فلنفحص الـ value المرجَعة للـ function `findAndReturnMax()`. وللقيام بذلك، نضيف نقطة توقّف قبل عودة `findAndReturnMax()` مباشرة لنرى ما الـ value التي تحسبها لـ `max`:

```
(gdb) break 30
Breakpoint 3 at 0x5555555547ae: file badprog.c, line 30.
(gdb) cont
Continuing.

Breakpoint 3, findAndReturnMax (array1=0x7fffffffe290, len=5, max=60)
    at badprog.c:30
30	  return 0;

(gdb) print max
$3 = 60
```

يوضح هذا أن الـ function وجدت الـ value العظمى الصحيحة (60). لننفّذ الأسطر القليلة التالية من الـ code ونرى أي value تستقبلها الـ function `main()`:

```
(gdb) next
31	}
(gdb) next
main (argc=1, argv=0x7fffffffe398) at badprog.c:44
44	  printf("max value in the array is %d\n", max);

(gdb) where
#0  main (argc=1, argv=0x7fffffffe398) at badprog.c:44

(gdb) print max
$4 = 17
```

وجدنا الـ error الثاني! تحدد الـ function `findAndReturnMax()` أكبر value صحيحة في المصفوفة الممرَّرة (60)، لكنها لا ترجع تلك الـ value إلى الـ function `main()`. ولإصلاح هذا الـ error، نحتاج إما إلى تغيير `findAndReturnMax()` لترجع value `max` أو إلى إضافة وسيط «تمرير بالمؤشّر» تستخدمه الـ function لتعديل value المتغيّر المحلي `max` في الـ function `main()`.

#### Example Using GDB to Debug a Program That Crashes (segfaulter.c) (مثال على استخدام GDB لتنقيح برنامج ينهار) {#_segfaulter_}

توضح جلسة GDB المثالية الثانية (المشغَّلة على program [segfaulter.c](https://diveintosystems.org/book/C3-C_debug/_attachments/segfaulter.c)) كيف يتصرف GDB عند انهيار program، وكيف يمكننا استخدام GDB للمساعدة في اكتشاف سبب الانهيار.

في هذا المثال، نشغّل program `segfaulter` في GDB فقط ونتركه ينهار:

```bash
$ gcc -g -o segfaulter segfaulter.c
$ gdb ./segfaulter

(gdb) run
Starting program: ./segfaulter

Program received signal SIGSEGV, Segmentation fault.
0x00005555555546f5 in initfunc (array=0x0, len=100) at segfaulter.c:14
14	    array[i] = i;
```

بمجرد انهيار الـ program، يوقف GDB الـ program execution عند نقطة انهياره ويستعيد السيطرة. ويتيح GDB للمستخدم إصدار أوامر لفحص حالة الـ program وقت التشغيل عند نقطة الانهيار، وهو ما يؤدي غالباً إلى اكتشاف سبب انهيار الـ program وكيفية إصلاح سببه. وأمرا GDB `where` و`list` مفيدان بوجه خاص لتحديد أين ينهار الـ program:

```
(gdb) where
#0 0x00005555555546f5 in initfunc (array=0x0, len=100) at segfaulter.c:14
#1 0x00005555555547a0 in main (argc=1, argv=0x7fffffffe378) at segfaulter.c:37

(gdb) list
9	int initfunc(int *array, int len) {
10
11	    int i;
12
13	    for(i=1; i <= len; i++) {
14	        array[i] = i;
15	    }
16	    return 0;
17	}
18
```

يخبرنا هذا الناتج أن الـ program ينهار عند السطر 14 في الـ function `initfunc()`. وقد يخبرنا فحص values الوسائط والمتغيّرات المحلية عند السطر 14 بسبب انهياره:

```
(gdb) print i
$2 = 1
(gdb) print array[i]
Cannot access memory at address 0x4
```

تبدو value `i` جيدة، لكننا نرى خطأً عند محاولة الوصول إلى الفهرس `i` من `array`. لنطبع value `array` (قيمة عنوان أساس المصفوفة) لنرى إن كان ذلك يخبرنا بشيء:

```
(gdb) print array
$3 = (int *) 0x0
```

وجدنا سبب الانهيار! address أساس المصفوفة صفر (أو `NULL`)، ونعرف أن إلغاء الإشارة إلى مؤشّر فارغ (عبر `array[i]`) يجعل الـ programs تنهار.

لنرَ إن كان يمكننا اكتشاف سبب كون الوسيط `array` هو `NULL` بالنظر في stack frame المستدعي:

```
(gdb) frame 1
#1 0x00005555555547a0 in main (argc=1, argv=0x7fffffffe378) at segfaulter.c:37
37	  if(initfunc(arr, 100) != 0 ) {
(gdb) list
32	int main(int argc, char *argv[]) {
33
34	    int *arr = NULL;
35	    int max = 6;
36
37	    if(initfunc(arr, 100) != 0 ) {
38	        printf("init error\n");
39	        exit(1);
40	    }
41
(gdb) print arr
$4 = (int *) 0x0
(gdb)
```

يُظهر الانتقال إلى stack frame المستدعي وطباعة value الوسائط التي تمرّرها `main()` إلى `initfunc()` أن الـ function `main()` تمرّر مؤشّراً فارغاً إلى الـ function `initfunc()`. وبعبارة أخرى، نسي المستخدم تخصيص مصفوفة `arr` قبل الاستدعاء `initfunc()`. والإصلاح هو استخدام الـ function `malloc()` لتخصيص بعض المساحة لـ `arr` عند السطر 34.

توضح جلسة GDB المثالية هاتان أوامر شائعة الاستخدام لإيجاد الـ errors في الـ programs. وفي القسم التالي، نناقش هذه الأوامر وأوامر GDB أخرى بمزيد من التفصيل.

نُدرج في هذا القسم أوامر GDB الشائعة ونعرض بعض ميزاتها بأمثلة. نناقش أولاً بعض اختصارات لوحة المفاتيح الشائعة التي تجعل استخدام GDB أسهل.

### 3.2.1. Keyboard Shortcuts in GDB (اختصارات لوحة المفاتيح في GDB) {#_keyboard_shortcuts_in_gdb}

يدعم GDB **إكمال سطر الأوامر**. ويمكن للمستخدم إدخال بادئة فريدة لأمر ما والضغط على مفتاح `TAB`، وسيحاول GDB إكمال سطر الأمر. كما يمكن استخدام **اختصار قصير** فريد لإصدار كثير من أوامر GDB الشائعة. فمثلاً، بدلاً من إدخال الأمر `print x`، يمكن للمستخدم إدخال `p x` فقط لطباعة value `x`، أو يمكن استخدام `l` للأمر `list`، أو `n` للأمر `next`.

*مفتاحا السهمين لأعلى ولأسفل* يتنقلان في أسطر أوامر GDB السابقة، ما يلغي الحاجة إلى إعادة كتابتها في كل مرة.

الضغط على مفتاح `RETURN` في موجّه GDB ينفّذ *أحدث أمر سابق*. وهذا مفيد بوجه خاص عند التقدم خلال الـ execution بسلسلة من أوامر `next` أو `step`؛ اضغط `RETURN` فقط وسينفّذ GDB الـ instruction التالية.

### 3.2.2. Common GDB Commands (أوامر GDB الشائعة) {#_common_gdb_commands}

نلخّص هنا أوامر GDB الأكثر شيوعاً، مجموعةً بحسب وظائفها المتشابهة: أوامر التحكم في الـ program execution؛ وأوامر تقييم نقطة الـ program execution؛ وأوامر ضبط نقاط التوقّف والتحكم فيها؛ وأوامر طباعة حالة الـ program وتقييم التعبيرات. ويوفّر أمر GDB `help` معلومات عن جميع أوامر GDB:

**`help`**: وثائق المساعدة للموضوعات وأوامر GDB.

```
help <topic or command>   Shows help available for topic or command

help breakpoints    Shows help information about breakpoints
help print          Shows help information about print command
```

#### Commands for Execution Control Flow (أوامر التحكم في مسار التنفيذ) {#_commands_for_execution_control_flow}

**`break`**: ضبط نقطة توقّف.

```javascript
break <func-name>   Set breakpoint at start of function <func-name>
break <line>        Set breakpoint at line number <line>
break <filename:><line>  Set breakpoint at <line> in file <filename>

break main          Set breakpoint at beginning of main
break 13            Set breakpoint at line 13
break gofish.c:34   Set breakpoint at line 34 in gofish.c
break main.c:34     Set breakpoint at line 34 in main.c
```

تحديد سطر في ملف محدد (كما في `break gofish.c:34`) يتيح للمستخدم ضبط نقاط توقّف في programs C تمتد عبر عدة ملفات code مصدرية C (ملفات .c). وهذه الميزة مفيدة بوجه خاص عندما لا تكون نقطة التوقّف المضبوطة في الملف نفسه الذي فيه الـ code عند نقطة إيقاف الـ program.

**`run`**: بدء تشغيل الـ program الجاري تنقيحه من البداية.

```
run <command line arguments>

run             Run with no command line arguments
run 2 40 100    Run with 3 command line arguments: 2, 40, 100
```

**`continue`** (`cont`): متابعة الـ execution من نقطة توقّف

```
continue
```

**`step`** (`s`): execution السطر (الأسطر) التالية من code C المصدرية للـ program، مع الدخول إلى function إذا نُفِّذ استدعاء function في الأسطر.

```
step          Execute next line (stepping into a function)
step <count>  Executes next <count> lines of program code

step 10       Executes the next 10 lines (stepping into functions)
```

في حالة الأمر `step `، إذا احتوى سطر على استدعاء function، تُحتسب أسطر الـ function المستدعاة في المجموع `count` للأسطر المطلوب التقدم خلالها. وبذلك قد يؤدي `step ` إلى توقف الـ program داخل function استُدعيت من نقطة الإيقاف التي صدر عندها الأمر `step `.

**`next`** (`n`): يشبه الأمر `step`، لكنه يعامل استدعاء الـ function كسطر واحد. وبعبارة أخرى، عندما تحتوي الـ instruction التالية استدعاء function، لا يدخل `next` إلى execution الـ function بل يوقف الـ program بعد عودة استدعاء الـ function (أي يوقف البرنامج عند السطر التالي في الشيفرة بعد السطر الذي فيه استدعاء الدالة).

```
next            Execute the next line
next <count>    Executes next <count> instructions
```

**`until`**: الـ program execution حتى يبلغ رقم سطر الـ code المصدرية المحدد.

```
until <line>    Executes until hit line number <line>
```

**`quit`**: الخروج من GDB

```
quit
```

#### Commands for Examining the Execution Point and Listing Program Code (أوامر فحص نقطة التنفيذ وسرد شيفرة البرنامج) {#_commands_for_examining_the_execution_point_and_listing_program_code}

**`list`**: سرد code الـ program المصدرية.

```javascript
list                Lists next few lines of program source code
list <line>         Lists lines around line number <line> of program
list <start> <end>  Lists line numbers <start> through <end>
list <func-name>    Lists lines around beginning of function <func-name>

list 30 100         List source code lines 30 to 100
```

**`where`** (`backtrace`، `bt`): عرض محتويات المكدّس (تسلسل استدعاءات الدوال عند النقطة الحالية من تنفيذ البرنامج). ويساعد الأمر `where` في تحديد موقع انهيار program بدقة وفي فحص الحالة عند الواجهة بين استدعاءات الـ functions وعودتها، مثل values الوسائط الممرَّرة إلى الـ functions.

```
where
```
**`frame` <frame-num>**: الانتقال إلى سياق frame المكدّس رقم <frame-num>. وبشكل افتراضي، يكون الـ program متوقفاً في سياق الـ frame 0، أي الـ frame في أعلى المكدّس. ويمكن استخدام الأمر `frame` للانتقال إلى سياق stack frame آخر. وكثيراً ما ينتقل مستخدمو GDB إلى stack frame آخر لطباعة values وسائط ومتغيّرات محلية لـ function أخرى.

```
frame <frame-num>   Sets current stack frame to <frame-num>
info frame          Show state about current stack frame

frame 3             Move into stack frame 3's context (0 is top frame)
```

#### Commands for Setting and Manipulating Breakpoints (أوامر ضبط نقاط التوقّف والتلاعب بها) {#_commands_for_setting_and_manipulating_breakpoints}

**`break`**: ضبط نقطة توقّف (يوجد مزيد من الشرح عن هذا الأمر في [قسم أوامر التحكم في مسار الـ execution](#_commands_for_execution_control_flow) أعلاه.)

```
break <func-name>   Set a breakpoint at start of a function
break <line>        Set a breakpoint at a line number

break main          Set a breakpoint at start of main
break 12            Set a breakpoint at line 12
break file.c:34     Set a breakpoint at line 34 of file.c
```

**`enable`**، **`disable`**، **`ignore`**، **`delete`**، **`clear`**: تمكين نقطة توقّف أو أكثر أو تعطيلها أو تجاهلها عدداً من المرات أو حذفها. ويحذف الأمر `delete` نقطة توقّف برقمها. وفي المقابل، يؤدي استخدام الأمر `clear` إلى حذف نقطة توقّف عند موقع معيّن في الـ code المصدرية.

```sql
disable <bnums ...>    Disable one or more breakpoints
enable  <bnums ...>    Enable one or more breakpoints
ignore  <bpnum> <num>  Don't pause at breakpoint <bpnum>
                         the next <num> times it's hit
delete  <bpnum>        Delete breakpoint number <bpnum>
delete                 Deletes all breakpoints
clear <line>           Delete breakpoint at line <line>
clear <func-name>      Delete breakpoint at function <func-name>

info break      List breakpoint info (including breakpoint bnums)
disable 3       Disable breakpoint number 3
ignore  2  5    Ignore the next 5 times breakpoint 2 is hit
enable  3       Enable breakpoint number 3
delete  1       Delete breakpoint number 1
clear   124     Delete breakpoint at source code line 124
```

**`condition`**: ضبط شروط على نقاط التوقّف. ونقطة التوقّف الشرطية هي التي لا تنقل السيطرة إلى GDB إلا عندما يتحقق شرط معيّن. ويمكن استخدامها للتوقف عند نقطة توقّف داخل loop فقط بعد عدد معيّن من التكرارات (بإضافة شرط على متغيّر عدّاد الحلقة)، أو لإيقاف الـ program عند نقطة توقّف فقط عندما تكون لـ value متغيّر value مهمة لأغراض debugging (بتجنّب إيقاف البرنامج في أوقات أخرى).

```javascript
condition <bpnum> <exp>    Sets breakpoint number <bpnum> to break
                           only when expression <exp> is true

break 28            Set breakpoint at line 28 (in function play)
info break          Lists information about all breakpoints
  Num Type           Disp Enb Address    What
   1   breakpoint    keep y   0x080483a3 in play at gofish.c:28

condition 1 (i > 1000)     Set condition on breakpoint 1
```

#### Commands for Examining and Evaluating Program State and Expressions (أوامر فحص حالة البرنامج والتعبيرات وتقييمها) {#_commands_for_examining_and_evaluating_program_state_and_expressions}

**`print`** (`p`): عرض value تعبير. ورغم أن مستخدمي GDB يطبعون عادةً value متغيّر program، فإن GDB سيطبع value أي تعبير C (حتى التعبيرات غير الموجودة في شيفرة البرنامج). ويدعم أمر print الطباعة بصيغ مختلفة ويدعم معاملات بتمثيلات عددية مختلفة.

```
print <exp>     Display the value of expression <exp>

p i             print the value of i
p i+3           print the value of (i+3)
```

للطباعة بصيغ مختلفة:

```
print    <exp>     Print value of the expression as unsigned int
print/x  <exp>     Print value of the expression in hexadecimal
print/t  <exp>     Print value of the expression in binary
print/d  <exp>     Print value of the expression as signed int
print/c  <exp>     Print ASCII value of the expression
print  (int)<exp>  Print value of the expression as unsigned int

print/x 123        Prints  0x7b
print/t 123        Print  1111011
print/d 0x1c       Prints 28
print/c 99         Prints 'c'
print (int)'c'     Prints  99
```

لتحديد تمثيلات عددية مختلفة في التعبير (التمثيل الافتراضي للأعداد هو التمثيل العشري):

```
0x prefix for hex: 0x1c
0b prefix for binary: 0b101

print 0b101        Prints 5 (default format is decimal)
print 0b101 + 3    Prints 8
print 0x12  + 2    Prints 20 (hex 12 is 18 in decimal)
print/x 0x12  + 2  Prints 0x14 (decimal 20 in hexadecimal format)
```

أحياناً، قد تتطلب التعبيرات تحويل نوع صريحاً لإخبار `print` كيفية تفسيرها. فمثلاً هنا، إعادة تحويل value address إلى نوع محدد (`int *`) ضرورية قبل إمكانية إلغاء الإشارة إلى الـ address (وإلا فلا يعرف GDB كيفية إلغاء الإشارة إلى العنوان):

```
print *(int *)0x8ff4bc10   Print int value at address 0x8ff4bc10
```

عند استخدام `print` لعرض value متغيّر مؤشّر بعد إلغاء الإشارة، لا يكون تحويل النوع ضرورياً، لأن GDB يعرف نوع متغيّر المؤشّر ويعرف كيفية إلغاء الإشارة إلى قيمته. فمثلاً، إذا أُعلن `ptr` كـ `int *` فيمكن عرض الـ value الصحيحة التي يشير إليها هكذا:

```
print *ptr      Print the int value pointed to by ptr
```

لطباعة value مخزّنة في register عتادي:

```
print $eax      Print the value stored in the eax register
```

**`display`**: عرض value تعبير تلقائياً عند الوصول إلى نقطة توقّف. وصياغة التعبير هي نفسها صياغة الأمر `print`.

```
display <exp>   Display value of <exp> at every breakpoint

display i
display array[i]
```

**`x`** (فحص الذاكرة): عرض محتويات موقع memory. ويشبه هذا الأمر `print` لكنه يفسّر وسيطته كـ value address يُلغي الإشارة إليها لطباعة الـ value المخزّنة عند الـ address.

```
x <memory address expression>

x  0x5678       Examine the contents of memory location 0x5678
x  ptr          Examine the contents of memory that ptr points to
x  &temp        Can specify the address of a variable
                 (this command is equivalent to: print temp)
```

مثل `print` يستطيع `x` عرض الـ values بصيغ مختلفة (مثلاً كـ `int` أو `char` أو سلسلة نصية).

**تحذير — تنسيق أمر examine ثابت (sticky)**

> *التنسيق الثابت* يعني أن GDB يتذكر إعداد التنسيق الحالي ويطبقه على الاستدعاءات اللاحقة لـ `x` التي لا تحدد تنسيقاً. فمثلاً، إذا أدخل المستخدم الأمر `x/c` فإن جميع التنفيذات اللاحقة لـ `x` دون تنسيق ستستخدم صيغة `/c`. ونتيجةً لذلك، لا تحتاج خيارات التنسيق إلى تحديد صريح بأمر `x` إلا عندما يرغب المستخدم في تغييرات في وحدات address الـ memory أو التكرار أو صيغة العرض الخاصة بأحدث استدعاء لـ `x`.

بشكل عام، يأخذ `x` ما يصل إلى ثلاثة وسائط تنسيق (`x/nfu `)؛ ولا يهم ترتيب سردها:

1. n: عدد التكرار (قيمة صحيحة موجبة)

2. f: صيغة العرض (s: سلسلة نصية، i: تعليمة، x: ست عشري، d: عشري، t: ثنائي، a: عنوان، …)

3. u: صيغة الوحدات (عدد البايتات) (b: بايت، h: بايتان، w: 4 بايتات، g: 8 بايتات)

وفيما يلي بعض الأمثلة (افترض أن `s1 = "Hello There"` عند عنوان الذاكرة `0x40062d`):

```javascript
x/d   ptr       Print value stored at what ptr points to, in decimal
x/a   &ptr      Print value stored at address of ptr, as an address
x/wx  &temp     Print 4-byte value at address of temp, in hexadecimal
x/10dh  0x1234  Print 10 short values starting at address 0x1234, in decimal

x/4c s1         Examine the first 4 chars in s1
    0x40062d   72 'H'  101 'e'  108 'l'  108 'l'

x/s s1         Examine memory location associated with var s1 as a string
    0x40062d   "Hello There"

x/wd s1        Examine the memory location assoc with var s1 as an int
                (because formatting is sticky, need to explicitly set
                units to word (w) after x/s command sets units to byte)
    0x40062d   72

x/8d s1        Examine ASCII values of the first 8 chars of s1
    0x40062d:  72  101 108 108 111 32  84  104
```

**`whatis`**: عرض نوع تعبير.

```
whatis <exp>       Display the data type of an expression

whatis (x + 3.4)   Displays:  type = double
```

**`set`**: إسناد/تغيير value متغيّر program، أو إسناد value لتُخزَّن عند address memory محدد، أو في register آلة محدد.

```javascript
set <variable> = <exp>   Sets variable <variable> to expression <exp>

set x = 123 * y   Set var x's value to (123 * y)
```

**`info`**: يسرد معلومات عن حالة الـ program وحالة الـ debugger. وهناك عدد كبير من خيارات `info` للحصول على معلومات عن حالة الـ program execution الحالية وعن الـ debugger. ومن الأمثلة القليلة:

```
help info       Shows all the info options
help status     Lists more info and show commands

info locals     Shows local variables in current stack frame
info args       Shows the argument variable of current stack frame
info break      Shows breakpoints
info frame      Shows information about the current stack frame
info registers    Shows register values
info breakpoints  Shows the status of all breakpoints
```

لمزيد من المعلومات عن هذه الأوامر وأوامر GDB أخرى، انظر صفحة دليل GDB (`man gdb`) و[الصفحة الرئيسية لـ debugger GNU](https://www.gnu.org/software/gdb/).

تسلّط أداة Memcheck من Valgrind الضوء على errors memory الكومة في الـ programs. و memory الكومة هي جزء memory الـ program قيد التشغيل الذي يُخصَّص ديناميكياً باستدعاءات `malloc()` ويُحرَّر باستدعاءات `free()` في programs C. وتشمل أنواع errors الـ memory التي يجدها Valgrind:

قراءة (جلب) value من memory غير مهيّأة. فمثلاً:

```c
int *ptr, x;
ptr = malloc(sizeof(int) * 10);
x = ptr[3];    // reading from uninitialized memory
```

قراءة (جلب) أو كتابة (ضبط) value عند موقع memory غير مخصَّص، وهو ما يشير غالباً إلى error تجاوز حدود المصفوفة. فمثلاً:

```c
ptr[11] = 100;  // writing to unallocated memory (no 11th element)
x = ptr[11];    // reading from unallocated memory
```

تحرير memory محرَّرة سابقاً. فمثلاً:

```c
free(ptr);
free(ptr); // freeing the same pointer a second time
```

تسريبات الـ memory. و**memory leak (تسريب الذاكرة)** قطعة من مساحة memory الكومة المخصَّصة لا يشير إليها أي متغيّر مؤشّر في الـ program، وبالتالي لا يمكن تحريرها. أي أن تسريب الـ memory يحدث عندما يفقد الـ program address قطعة مخصَّصة من مساحة الكومة. فمثلاً:

```c
ptr = malloc(sizeof(int) * 10);
ptr = malloc(sizeof(int) * 5);  // memory leak of first malloc of 10 ints
```

قد تؤدي تسريبات الـ memory في النهاية إلى نفاد مساحة memory الكومة من الـ program، ما يؤدي إلى فشل استدعاءات لاحقة لـ `malloc()`. أما أنواع access errors إلى الـ memory الأخرى، مثل القراءات والكتابات غير الصالحة، فقد تؤدي إلى انهيار الـ program أو إلى تعديل محتويات memory الـ program بطرق تبدو غامضة.

access errors إلى الـ memory من أصعب الـ errors إيجاداً في الـ programs. فكثيراً ما لا يؤدي access error إلى الـ memory فوراً إلى error ملحوظ في الـ program execution. بل قد يطلق خطأً يحدث لاحقاً في الـ execution، غالباً في جزء من الـ program لا علاقة ظاهرية له بمصدر الـ error. وفي أوقات أخرى، قد يعمل program به error وصول إلى الـ memory بصورة صحيحة على بعض المدخلات وينهار على مدخلات أخرى، ما يجعل سبب الـ error صعب الإيجاد والإصلاح.

تساعد أداة Valgrind المبرمج على تحديد access errors إلى memory الكومة الصعبة الإيجاد والإصلاح هذه، موفّرةً قدراً كبيراً من وقت وجهد debugging. كما تساعد Valgrind المبرمج في تحديد أي errors كامنة في memory الكومة لم تُكتشف في اختبار شيفرته وتنقيحها.

### 3.3.1. An Example Program with a Heap Memory Access Error (برنامج مثال به خطأ وصول إلى ذاكرة الكومة) {#_an_example_program_with_a_heap_memory_access_error}

كمثال على صعوبة اكتشاف programs بها errors وصول إلى الـ memory وإصلاحها، تأمّل الـ program الصغير التالي ([bigfish.c](https://diveintosystems.org/book/C3-C_debug/_attachments/bigfish.c)). يعرض هذا الـ program error «كتابة إلى memory كومة غير مخصَّصة» في loop `for` الثانية، عندما يسنِد قيماً تتجاوز حدود مصفوفة `bigfish` (ملاحظة: تتضمن القائمة أرقام أسطر الشيفرة المصدرية، وتعريف الدالة `print_array()` غير معروض، لكنه يتصرف كما هو موصوف):

```c
 1  #include <stdio.h>
 2  #include <stdlib.h>
 3
 4  /* print size elms of array p with name name */
 5  void print_array(int *p, int size, char *name) ;
 6
 7  int main(int argc, char *argv[]) {
 8      int *bigfish, *littlefish, i;
 9
10      // allocate space for two int arrays
11      bigfish = (int *)malloc(sizeof(int) * 10);
12      littlefish = (int *)malloc(sizeof(int) * 10);
13      if (!bigfish || !littlefish) {
14          printf("Error: malloc failed\n");
15          exit(1);
16      }
17      for (i=0; i < 10; i++) {
18          bigfish[i] = 10 + i;
19          littlefish[i] = i;
20      }
21      print_array(bigfish,10, "bigfish");
22      print_array(littlefish,10, "littlefish");
23
24      // here is a heap memory access error
25      // (write beyond bounds of allocated memory):
26      for (i=0; i < 13; i++) {
27          bigfish[i] = 66 + i;
28      }
29      printf("\nafter loop:\n");
30      print_array(bigfish,10, "bigfish");
31      print_array(littlefish,10, "littlefish");
32
33      free(bigfish);
34      free(littlefish);  // program will crash here
35      return 0;
36  }
```

في الـ function `main()`، تسبب loop `for` الثانية error وصول إلى memory الكومة عند كتابتها إلى ثلاثة فهارس تتجاوز حدود مصفوفة `bigfish` (الفهارس 10 و11 و12). ولا ينهار الـ program عند نقطة وقوع الـ error (عند تنفيذ حلقة `for` الثانية)؛ بل ينهار لاحقاً في تنفيذه عند الاستدعاء `free(littlefish)`:

```
bigfish:
 10  11  12  13  14  15  16  17  18  19
littlefish:
  0   1   2   3   4   5   6   7   8   9

after loop:
bigfish:
 66  67  68  69  70  71  72  73  74  75
littlefish:
 78   1   2   3   4   5   6   7   8   9
Segmentation fault (core dumped)
```

يشير تشغيل هذا الـ program في GDB إلى انهيار الـ program بخطأ segfault عند الاستدعاء `free(littlefish)`. وقد يجعل الانهيار عند هذه النقطة المبرمج يشتبه في وجود error في الوصولات إلى مصفوفة `littlefish`. غير أن سبب الـ error يعود إلى كتابات في مصفوفة `bigfish` ولا علاقة له بـ errors في كيفية وصول الـ program إلى مصفوفة `littlefish`.

السبب الأرجح لانهيار الـ program أن loop `for` تتجاوز حدود مصفوفة `bigfish` وتكتب فوق الـ memory بين موقع memory الكومة لآخر عنصر مخصَّص في `bigfish` وأول عنصر مخصَّص في `littlefish`. وتستخدم `malloc()` مواقع memory الكومة بينهما (ومباشرة قبل العنصر الأول من `littlefish`) لتخزين data وصفية عن memory الكومة المخصَّصة لمصفوفة `littlefish`. وداخلياً، تستخدم الـ function `free()` هذه الـ data الوصفية لتحديد مقدار memory الكومة المطلوب تحريرها. وتكتب التعديلات على الفهرس `10` والفهرس `11` من `bigfish` فوق values الـ data الوصفية هذه، ما يؤدي إلى انهيار الـ program عند الاستدعاء `free(littlefish)`. ونلاحظ، مع ذلك، أن ليست كل تطبيقات الـ function `malloc()` تستخدم هذه الاستراتيجية.

ولأن الـ program يتضمن code لطباعة `littlefish` بعد access error إلى الـ memory في `bigfish`، فقد يكون سبب الـ error أوضح للمبرمج: ف loop `for` الثانية تعدّل بطريقة ما محتويات مصفوفة `littlefish` (فتتغير قيمة عنصرها 0 «بشكل غامض» من `0` إلى `78` بعد الحلقة). غير أنه حتى في هذا الـ program الصغير جداً، قد يكون إيجاد الـ error الحقيقي صعباً: فلو لم يطبع الـ program `littlefish` بعد loop `for` الثانية التي بها access error إلى الـ memory، أو لو كان الحد الأعلى لـ loop `for` هو `12` بدلاً من `13`، لما ظهر أي تغيير غامض مرئي في values متغيّرات الـ program يساعد المبرمج على رؤية أن هناك خطأً في كيفية وصول الـ program إلى مصفوفة `bigfish`.

وفي الـ programs الأكبر، قد يكون error وصول إلى الـ memory من هذا النوع في جزء مختلف جداً من code الـ program عن الجزء الذي ينهار. وقد لا توجد أيضاً علاقة منطقية بين المتغيّرات المستخدمة للوصول إلى memory كومة فُسدت والمتغيّرات التي استُخدمت لكتابة فوق الـ memory نفسها عن طريق الـ error؛ بل علاقتهما الوحيدة أنهما يشيران إلى addresses memory مخصَّصة متقاربة في الكومة. ولاحظ أن هذا الوضع قد يختلف من تشغيل لآخر للـ program وأن هذا السلوك غالباً ما يكون مخفياً عن المبرمج. وبالمثل، قد لا يكون لبعض الوصولات السيئة إلى الـ memory أي أثر ملحوظ في إحدى تشغيلات الـ program، ما يجعل هذه الـ errors صعبة الاكتشاف. وكلما بدا أن برنامجك يعمل جيداً على بعض المدخلات لكنه ينهار على مدخلات أخرى، فهذه علامة على error وصول إلى الـ memory في الـ program.

قد توفّر أدوات مثل Valgrind أياماً من وقت debugging بتوجيه المبرمجين سريعاً إلى مصدر access errors إلى memory الكومة في شيفرتهم وأنواعها. وفي الـ program السابق، يحدد Valgrind النقطة التي يقع فيها الـ error (عندما يصل البرنامج إلى عناصر تتجاوز حدود مصفوفة `bigfish`). وتتضمن رسالة error Valgrind نوع الـ error، والنقطة في الـ program التي يقع فيها الـ error، ومكان تخصيص memory الكومة القريبة من الوصول السيئ إلى الـ memory في الـ program. فمثلاً، فيما يلي المعلومات التي سيعرضها Valgrind عند الـ program execution للسطر 27 (تُحذف بعض التفاصيل من رسالة خطأ Valgrind الفعلية):

```
Invalid write
 at main (bigfish.c:27)
 Address is 0 bytes after a block of size 40 alloc'd
   by main (bigfish.c:11)
```

تقول رسالة error Valgrind هذه إن الـ program يكتب إلى memory كومة غير صالحة (غير مخصَّصة) عند السطر 27، وإن هذه الـ memory غير الصالحة تقع مباشرة بعد كتلة memory خُصِّصت عند السطر 11، ما يشير إلى أن الـ loop تصل إلى بعض العناصر التي تتجاوز حدود الـ memory المخصَّصة في مساحة الكومة التي يشير إليها `bigfish`. ومن الإصلاحات المحتملة لهذا الـ error زيادة عدد الـ bytes الممرَّرة إلى `malloc()` أو تغيير حدود loop `for` الثانية لتجنّب الكتابة بما يتجاوز حدود مساحة memory الكومة المخصَّصة.

إضافةً إلى إيجاد access errors إلى memory الكومة، يستطيع Valgrind أيضاً إيجاد بعض الـ errors المتعلقة بالوصول إلى memory المكدّس، مثل استخدام متغيّرات محلية غير مهيّأة أو محاولة الوصول إلى مواقع memory مكدّس تتجاوز حدود المكدّس الحالي. غير أن Valgrind لا يكشف access errors إلى memory المكدّس بالتفصيل نفسه الذي يكشف به errors memory الكومة، ولا يكشف access errors إلى memory الـ data العامة.

قد يكون في program errors وصول إلى memory المكدّس والـ memory العامة لا يستطيع Valgrind إيجادها. غير أن هذه الـ errors تؤدي إلى سلوك program خاطئ أو انهيار program شبيه بالسلوك الذي قد يحدث مع access errors إلى memory الكومة. فمثلاً، قد تؤدي الكتابة فوق مواقع memory تتجاوز حدود مصفوفة معلَنة ساكنةً على المكدّس إلى تغيير values متغيّرات محلية أخرى «بشكل غامض» أو إلى الكتابة فوق حالة محفوظة على المكدّس تُستخدم للعودة من استدعاء function، ما يؤدي إلى انهيار عند عودة الـ function. وقد تساعد خبرة استخدام Valgrind لـ errors memory الكومة المبرمجَ على تحديد errors مشابهة في الوصول إلى memory المكدّس والـ memory العامة وإصلاحها.

### 3.3.2. How to Use Memcheck (كيفية استخدام Memcheck) {#_how_to_use_memcheck}

نوضح بعض الميزات الرئيسية لأداة تحليل الـ memory Memcheck من Valgrind على program مثال، [valgrindbadprog.c](https://diveintosystems.org/book/C3-C_debug/_attachments/valgrindbadprog.c)، يحتوي عدة errors سيئة في الوصول إلى الـ memory (تصف التعليقات في الشيفرة نوع الخطأ). ويشغّل Valgrind أداة Memcheck افتراضياً؛ ونعتمد على هذا السلوك الافتراضي في مقتطفات الـ code التالية. ويمكنك تحديد أداة Memcheck صراحةً باستخدام الخيار `--tool=memcheck`. وفي أقسام لاحقة، سنستدعي أدوات تحليل أخرى من Valgrind باستدعاء الخيار `--tool`.

لتشغيل Memcheck، صرّف program `valgrindbadprog.c` أولاً بالعلامة `-g` لإضافة معلومات debug إلى الملف التنفيذي (مثل ملف `a.out`). ثم شغّل الملف التنفيذي بـ `valgrind`. ولاحظ أنه في الـ programs غير التفاعلية، قد يكون من المفيد إعادة توجيه ناتج Valgrind إلى ملف لعرضه بعد خروج الـ program:

```bash
$ gcc -g valgrindbadprog.c
$ valgrind -v ./a.out

# re-direct valgrind (and a.out) output to file 'output.txt'
$ valgrind -v ./a.out >& output.txt

# view program and valgrind output saved to out file
$ vim output.txt
```

تطبع أداة Memcheck من Valgrind access errors إلى الـ memory وتحذيراتها عند وقوعها أثناء الـ program execution. وفي نهاية الـ program execution، تطبع Memcheck أيضاً ملخصاً عن أي تسريبات memory في الـ program. ورغم أن إصلاح تسريبات الـ memory مهم، فإن الأنواع الأخرى من access errors إلى الـ memory أكثر حرجاً بكثير لصحة الـ program. ونتيجةً لذلك، وما لم تكن تسريبات الـ memory تسبب نفاد مساحة memory الكومة من الـ program وانهياره، ينبغي للمبرمج أن يركّز أولاً على إصلاح هذه الأنواع الأخرى من access errors إلى الـ memory قبل التفكير في تسريبات الـ memory. ولعرض تفاصيل تسريبات الـ memory الفردية، استخدم الخيار `--leak-check=yes`.

عند استخدام Valgrind أول مرة، قد يبدو ناتجه صعب التحليل بعض الشيء. غير أن الناتج كله يتبع الصيغة الأساسية نفسها، وبعد معرفتك بهذه الصيغة يصبح فهم المعلومات التي يعرضها Valgrind عن access errors إلى memory الكومة وتحذيراتها أسهل. وفيما يلي error Valgrind مثال من تشغيل program `valgrindbadprog.c`:

```
==31059== Invalid write of size 1
==31059==    at 0x4006C5: foo (valgrindbadprog.c:29)
==31059==    by 0x40079A: main (valgrindbadprog.c:56)
==31059==  Address 0x52045c5 is 0 bytes after a block of size 5 alloc'd
==31059==    at 0x4C2DB8F: malloc (in /usr/lib/valgrind/...)
==31059==    by 0x400660: foo (valgrindbadprog.c:18)
==31059==    by 0x40079A: main (valgrindbadprog.c:56)
```

كل سطر من ناتج Valgrind مسبوق برقم معرّف الـ process (PID) (31059 في هذا المثال):

```
==31059==
```

لمعظم errors Valgrind وتحذيراته الصيغة التالية:

1. نوع الـ error أو التحذير.
2. مكان وقوع الـ error (تتبّع مكدّس عند نقطة تنفيذ البرنامج التي يقع فيها الخطأ.)
3. مكان تخصيص memory الكومة حول الـ error (عادةً تخصيص الذاكرة المرتبط بالخطأ.)

في مثال الـ error السابق، يشير السطر الأول إلى كتابة غير صالحة إلى الـ memory (الكتابة إلى ذاكرة غير مخصَّصة في الكومة — خطأ سيئ جداً!):

```
==31059== Invalid write of size 1
```

تعرض الأسطر القليلة التالية تتبّع المكدّس حيث وقع الـ error. وتشير هذه الأسطر إلى وقوع كتابة غير صالحة عند السطر 29 في الـ function `foo()` التي استُدعيت من الـ function `main()` عند السطر 56:

```
==31059== Invalid write of size 1
==31059==    at 0x4006C5: foo (valgrindbadprog.c:29)
==31059==    by 0x40079A: main (valgrindbadprog.c:56)
```

تشير الأسطر المتبقية إلى مكان تخصيص مساحة الكومة القريبة من الكتابة غير الصالحة في الـ program. ويقول هذا القسم من ناتج Valgrind إن الكتابة غير الصالحة حدثت مباشرة بعد (`0 bytes after`) كتلة من 5 bytes من مساحة memory الكومة خصّصها استدعاء `malloc()` عند السطر 18 في الـ function `foo()` التي استدعتها `main()` عند السطر 56:

```
==31059==  Address 0x52045c5 is 0 bytes after a block of size 5 alloc'd
==31059==    at 0x4C2DB8F: malloc (in /usr/lib/valgrind/...)
==31059==    by 0x400660: foo (valgrindbadprog.c:18)
==31059==    by 0x40079A: main (valgrindbadprog.c:56)
```

تحدد المعلومات من هذا الـ error وجود error كتابة إلى memory كومة غير مخصَّصة في الـ program، وتوجّه المستخدم إلى أجزاء محددة في الـ program يقع فيها الـ error (السطر 29) ويُخصَّص فيها الـ memory حول الـ error (السطر 18). وبالنظر إلى هاتين النقطتين في الـ program، قد يرى المبرمج سبب الـ error وإصلاحه:

```c
 18   c = (char *)malloc(sizeof(char) * 5);
 ...
 22   strcpy(c, "cccc");
 ...
 28   for (i = 0; i <= 5; i++) {
 29       c[i] = str[i];
 30   }
```

السبب أن loop `for` تُنفَّذ مرة زائدة، فتصل إلى `c[5]` الذي يتجاوز نهاية المصفوفة `c`. والإصلاح إما تغيير حدود الـ loop عند السطر 29 أو تخصيص مصفوفة أكبر عند السطر 18.

إذا لم يكن فحص الـ code حول error Valgrind كافياً للمبرمج لفهم الـ error أو إصلاحه، فقد يكون استخدام GDB مفيداً. ويمكن أن يساعد ضبط نقاط توقّف حول النقاط في الـ code المرتبطة بـ errors Valgrind المبرمجَ على تقييم حالة الـ program وقت التشغيل وفهم سبب error Valgrind. فمثلاً، بوضع نقطة توقّف عند السطر 29 وطباعة قيمتي `i` و`str`، يستطيع المبرمج رؤية error تجاوز حدود المصفوفة عندما يكون `i` مساوياً 5. وفي هذه الحالة، يساعد الجمع بين استخدام Valgrind وGDB المبرمج على تحديد كيفية إصلاح access errors إلى الـ memory التي يجدها Valgrind.

ورغم أن هذا الفصل ركّز على أداة Memcheck الافتراضية لـ Valgrind، فإننا نوصّف بعض قدرات Valgrind الأخرى لاحقاً في الكتاب، منها [أداة تحليل الـ memory المؤقتة Cachegrind (الفصل 11)](https://diveintosystems.org/book/C11-MemHierarchy/cachegrind.html#_cache_analysis_and_valgrind)، و[أداة تحليل الـ code Callgrind (الفصل 12)](https://diveintosystems.org/book/C12-CodeOpt/basic.html#_using_callgrind_to_profile)، و[أداة تحليل الـ memory Massif (الفصل 12)](https://diveintosystems.org/book/C12-CodeOpt/memory_considerations.html#_memory_profiling_with_massif). ولمزيد من المعلومات عن استخدام Valgrind، انظر [الصفحة الرئيسية لـ Valgrind](http://valgrind.org) و[دليلها الإلكتروني](http://valgrind.org/docs/manual/).

يعرض هذا القسم ميزات GDB المتقدمة، وقد لا يكون بعضها مفهوماً إلا بعد قراءة [فصل أنظمة التشغيل](https://diveintosystems.org/book/C13-OS/index.html#_the_operating_system).

### 3.4.1. GDB and make (GDB وmake) {#_gdb_and_make}

يقبل GDB الأمر `make` لإعادة بناء ملف تنفيذي أثناء جلسة debug، وإذا نجح البناء فسيشغّل الـ program المبني حديثاً (عند إصدار الأمر `run`).

```
(gdb) make
(gdb) run
```

البناء من داخل GDB ملائم للمستخدم الذي ضبط نقاط توقّف كثيرة وأصلح خطأً واحداً ويريد متابعة جلسة debugging. وفي هذه الحالة، بدلاً من الخروج من GDB وإعادة التصريف وإعادة تشغيل GDB بالملف التنفيذي الجديد وإعادة ضبط جميع نقاط التوقّف، يستطيع مستخدم GDB تشغيل `make` وبدء debug النسخة الجديدة من الـ program مع بقاء جميع نقاط التوقّف مضبوطة. لكن ضع في اعتبارك أن تعديل code C المصدرية وإعادة التصريف بتشغيل `make` من داخل GDB قد يؤدي إلى عدم وقوع نقاط التوقّف عند الموقع المنطقي نفسه في النسخة الجديدة من الـ program كما في النسخة القديمة إذا أُضيفت أسطر code مصدرية أو حُذفت. وعند حدوث هذه المشكلة، إما اخرج من GDB وأعد تشغيل جلسة GDB على الملف التنفيذي الجديد، أو استخدم `disable` أو `delete` لتعطيل نقاط التوقّف القديمة أو حذفها ثم `break` لضبط نقاط توقّف جديدة عند المواقع الصحيحة في النسخة المصرَّفة حديثاً من الـ program.

### 3.4.2. Attaching GDB to a Running Process (إرفاق GDB بعملية قيد التشغيل) {#_attaching_gdb_to_a_running_process}

يدعم GDB debug program قيد التشغيل بالفعل (بدلاً من بدء برنامج ليعمل من داخل جلسة GDB) بـ*إرفاق* GDB بـ process قيد التشغيل. وللقيام بذلك، يحتاج المستخدم إلى الحصول على value معرّف الـ process (PID):

احصل على PID الـ process باستخدام أمر الصدفة `ps`:

```bash
# ps to get process's PID (lists all processes started in current shell):
$ ps

# list all processes and pipe through grep for just those named a.out:
$ ps -A | grep a.out
   PID TTY          TIME CMD
   12345 pts/3     00:00:00 a.out
```

ابدأ GDB وأرفقه بالـ process المحددة قيد التشغيل (بمعرّف العملية 12345):

```bash
# gdb <executable> <pid>
$ gdb a.out 12345
(gdb)

# OR alternative syntax: gdb attach <pid>  <executable>
$ gdb attach 12345 a.out
(gdb)
```

إرفاق GDB بـ process يوقفها مؤقتاً، ويمكن للمستخدم إصدار أوامر GDB قبل متابعة تنفيذها.

بدلاً من ذلك، يمكن لـ program أن يوقف نفسه صراحةً لانتظار debugging باستدعاء `kill(getpid(), SIGSTOP)` (كما في مثال [attach_example.c](https://diveintosystems.org/book/C3-C_debug/_attachments/attach_example.c)). وعندما يتوقف الـ program عند هذه النقطة، يستطيع المبرمج إرفاق GDB بالـ process لتنقيحها.

بغض النظر عن كيفية توقف الـ program، بعد أن يُرفق GDB ويدخل المستخدم بعض أوامر GDB، يستمر الـ program execution من نقطة إرفاقه باستخدام `cont`. وإذا لم ينجح `cont`، فقد يحتاج GDB إلى إرسال إشارة `SIGCONT` إلى الـ process صراحةً لمتابعة تنفيذها:

```
(gdb) signal SIGCONT
```

### 3.4.3. Following a Process on a Fork (متابعة عملية عند fork) {#_following_a_process_on_a_fork}

عندما ينقّح GDB برنامجاً يستدعي الـ function `fork()` لإنشاء process فرعية جديدة، يمكن ضبط GDB لمتابعة (تنقيح) الـ process الأب أو الـ process الفرعية، مع ترك execution الـ process الأخرى دون تأثر بـ GDB. وبشكل افتراضي، يتبع GDB الـ process الأب بعد استدعاء `fork()`. ولضبط GDB ليتبع الـ process الفرعية بدلاً من ذلك، استخدم الأمر `set follow-fork-mode`:

```
(gdb) set follow-fork-mode child    # Set gdb to follow child on fork

(gdb) set follow-fork-mode parent   # Set gdb to follow parent on fork
(gdb) show follow-fork-mode         # Display gdb's follow mode
```

ضبط نقاط توقّف عند استدعاءات `fork()` في الـ program مفيد عندما يريد المستخدم تغيير هذا السلوك أثناء جلسة GDB.

يوضح مثال [attach_example.c](https://diveintosystems.org/book/C3-C_debug/_attachments/attach_example.c) طريقة لإتباع كلتا العمليتين عند fork: يتبع GDB الـ process الأب بعد fork، وترسل الـ process الفرعية لنفسها إشارة `SIGSTOP` لتوقف نفسها صراحةً بعد fork، ما يتيح للمبرمج إرفاق process GDB ثانية بالـ process الفرعية قبل متابعتها.

### 3.4.4. Signal Control (التحكم في الإشارات) {#_signal_control}

تستطيع process GDB إرسال إشارات إلى الـ process الهدف التي ينقّحها واستقبال الإشارات التي تستقبلها الـ process الهدف.

يستطيع GDB إرسال إشارات إلى الـ process التي ينقّحها باستخدام الأمر `signal`:

```
(gdb) signal SIGCONT
(gdb) signal SIGALARM
...
```

أحياناً يريد المستخدم أن ينفّذ GDB بعض الإجراءات عند استقبال الـ process الجاري تنقيحها إشارة ما. فمثلاً، إذا حاول program الوصول إلى memory بـ address memory غير مصفوف (misaligned) للنوع الذي يصل إليه، فإنه يستقبل إشارة `SIGBUS` ويخرج عادةً. والسلوك الافتراضي لـ GDB عند `SIGBUS` هو أيضاً ترك الـ process تخرج. أما إذا أردت أن يفحص GDB حالة الـ program عند استقباله `SIGBUS`، فيمكنك تحديد أن يعالج GDB إشارة `SIGBUS` بصورة مختلفة باستخدام الأمر `handle` (ويعرض الأمر `info` معلومات إضافية عن كيفية معالجة GDB للإشارات التي تستقبلها العملية أثناء التنقيح):

```
(gdb) handle SIGBUS stop    # if program gets a SIGBUS, gdb gets control

(gdb) info signal           # list info on all signals
(gdb) info SIGALRM          # list info just for the SIGALRM signal
```

### 3.4.5. DDD Settings and Bug Fixes (إعدادات DDD وإصلاح الأخطاء) {#_ddd_settings_and_bug_fixes}

يؤدي تشغيل DDD إلى إنشاء مجلد `.ddd` في مجلدك الرئيسي، يستخدمه لتخزين إعداداته حتى لا يحتاج المستخدمون إلى إعادة ضبط جميع تفضيلاتهم من الصفر في كل استدعاء. ومن أمثلة الإعدادات المحفوظة أحجام النوافذ الفرعية وخيارات عرض القوائم وتمكين نوافذ عرض values الـ registers و code لغة التجميع.

أحياناً يتوقف DDD عند بدء التشغيل برسالة «Waiting until GDB ready». ويشير هذا غالباً إلى error في ملفات إعداداته المحفوظة. وأسهل طريقة لإصلاح ذلك إزالة مجلد `.ddd` (ستفقد كل إعداداتك المحفوظة وتحتاج إلى إعادة ضبطها عند بدء تشغيله مرة أخرى):

```bash
$ rm -rf ~/.ddd  # Be careful when entering this command!
$ ddd ./a.out
```

إضافةً إلى debugging عالي المستوى بلغتي C وC++، يستطيع GDB debug program على مستوى code لغة التجميع. ويمكّنه ذلك من سرد تسلسلات الـ code المفككة من الـ functions، وضبط نقاط توقّف على مستوى instruction لغة التجميع، والتقدم خلال الـ program execution instruction تجميع واحدة في كل مرة، وفحص الـ values المخزّنة في registers الآلة و addresses memory المكدّس والكومة وقت التشغيل. نستخدم IA32 كلغة تجميع مثال في هذا القسم، لكن أوامر GDB المعروضة هنا تنطبق على أي لغة تجميع يدعمها GCC. ونلاحظ أن القرّاء قد يجدون هذا القسم الفرعي أكثر فائدة بعد قراءة المزيد عن code لغة التجميع في فصول لاحقة.

نستخدم program C القصير التالي كمثال:

```c
int main(void) {
    int x, y;

    x = 1;
    x = x + 2;
    x = x - 14;
    y = x * 100;
    x = x + y * 6;

    return 0;
}
```

للتصريف إلى ملف تنفيذي IA32، استخدم العلامة `-m32`:
```bash
$ gcc -m32 -o simpleops simpleops.c
```

ويمكن اختيارياً أن يؤدي التصريف بخيار سطر الأوامر `-fno-asynchronous-unwind-tables` لـ `gcc` إلى توليد code IA32 أسهل قليلاً على المبرمج في القراءة والفهم:

```bash
$ gcc -m32 -fno-asynchronous-unwind-tables -o simpleops simpleops.c
```

### 3.5.1. Using GDB to Examine Binary Code (استخدام GDB لفحص الشيفرة الثنائية) {#_using_gdb_to_examine_binary_code}

نعرض في هذا القسم بعض أوامر GDB المثالية لـ debug program C القصير على مستوى code لغة التجميع. ويلخّص الجدول التالي كثيراً من الأوامر التي يعرضها هذا القسم:

| أمر GDB | الوصف |
| --- | --- |
| `break sum` | ضبط نقطة توقّف عند بداية الـ function `sum` |
| `break *0x0804851a` | ضبط نقطة توقّف عند address الـ memory 0x0804851a |
| `disass main` | تفكيك الـ function `main` |
| `ni` | execution الـ instruction التالية |
| `si` | الدخول إلى استدعاء function (تعليمة الخطوة) |
| `info registers` | سرد محتويات الـ registers |
| `p $eax` | طباعة الـ value المخزّنة في الـ register %eax |
| `p *(int *)($ebp+8)` | طباعة value عدد صحيح عند address (%ebp+8) |
| `x/d $ebp+8` | فحص محتويات الـ memory عند address |

أولاً، صرّف إلى لغة تجميع IA32 وشغّل GDB على program IA32 التنفيذي `simpleops`:

```bash
$ gcc -m32 -fno-asynchronous-unwind-tables -o simpleops simpleops.c
$ gdb ./simpleops
```

بعد ذلك، اضبط نقطة توقّف في `main`، ثم ابدأ تشغيل الـ program بالأمر `run`:

```
(gdb) break main
(gdb) run
```

يفكّك الأمر `disass` (يسرد شيفرة لغة التجميع المرتبطة بـ) أجزاء من الـ program. فمثلاً، لعرض instructions لغة التجميع للـ function main:

```
(gdb) disass main         # Disassemble the main function
```

يتيح GDB للمبرمج ضبط نقاط توقّف عند instructions لغة تجميع فردية بإلغاء الإشارة إلى address memory الـ instruction:

```
(gdb) break *0x080483c1   # Set breakpoint at instruction at 0x080483c1
```

يمكن الـ program execution instruction تجميع واحدة في كل مرة باستخدام `si` أو `ni` للدخول إلى الـ instruction التالية أو تنفيذها:

```
(gdb) ni     # Execute the next instruction

(gdb) si     # Execute next instruction; if it is a call instruction,
             # then step into the function
```

يدخل الأمر `si` إلى استدعاءات الـ functions، أي أن GDB سيوقف الـ program عند الـ instruction الأولى في الـ function المستدعاة. أما الأمر `ni` فيتجاوزها، أي أن GDB سيوقف الـ program عند الـ instruction التالية بعد instruction الاستدعاء (بعد أن تنفَّذ الدالة وتعود إلى المستدعي).

يمكن للمبرمج طباعة الـ values المخزّنة في registers الآلة باستخدام الأمر `print` واسم الـ register مسبوقاً بـ `$`:

```
(gdb) print $eax    # print the value stored in register eax
```

يعرض الأمر `display` الـ values تلقائياً عند الوصول إلى نقطة توقّف:

```
(gdb) display $eax
(gdb) display $edx
```

يعرض الأمر `info registers` جميع الـ values المخزّنة في registers الآلة:

```
(gdb) info registers
```

### 3.5.2. Using DDD to Debug at the Assembly Level (استخدام DDD للتنقيح على مستوى لغة التجميع) {#_using_ddd_to_debug_at_the_assembly_level}

يوفّر debugger DDD واجهة رسومية فوق debugger آخر (GDB في هذه الحالة). ويوفّر واجهة جميلة لعرض code لغة التجميع وعرض الـ registers والتقدم خلال execution instructions IA32. ولأن DDD له نوافذ منفصلة لعرض الـ code المفككة وقيم الـ registers وموجّه أوامر GDB، فكثيراً ما يكون استخدامه أسهل من GDB عند debugging على مستوى code لغة التجميع.

للـ debug بـ DDD، استبدل `ddd` بـ `gdb`:

```bash
$ ddd ./simpleops
```

يظهر موجّه GDB في النافذة السفلية حيث يقبل أوامر GDB. ورغم أنه يوفّر خيارات قائمة وأزراراً لبعض أوامر GDB، فكثيراً ما يكون موجّه GDB في الأسفل أسهل استخداماً.

يعرض DDD عرض code لغة التجميع للـ program باختيار خيار القائمة *View* ← *Machine Code Window*. وينشئ هذا الخيار نافذة فرعية جديدة بها قائمة code لغة التجميع للـ program (قد ترغب على الأرجح في تغيير حجم هذه النافذة لتكبيرها).

لعرض جميع values registers الـ program في نافذة منفصلة، فعّل خيار القائمة *Status* ← *Registers*.

### 3.5.3. GDB Assembly Code Debugging Commands and Examples (أوامر وأمثلة تنقيح شيفرة لغة التجميع في GDB) {#_gdb_assembly_code_debugging_commands_and_examples}

وفيما يلي بعض التفاصيل والأمثلة على أوامر GDB المفيدة للـ debug على مستوى code لغة التجميع (انظر [قسم أوامر GDB الشائعة](https://diveintosystems.org/book/C3-C_debug/gdb_commands.html#_common_gdb_commands) لمزيد من التفاصيل عن بعض هذه الأوامر، وخصوصاً خيارات التنسيق `print` و`x`):

`disass`: تفكيك code function أو مجال addresses.

```
disass <func_name>   # Lists assembly code for function
disass <start> <end> # Lists assembly instructions between start & end address

disass main          # Disassemble main function
disass 0x1234 0x1248 # Disassemble instructions between addr 0x1234 & 0x1248
```

`break`: ضبط نقطة توقّف عند address instruction.

```
break *0x80dbef10  # Sets breakpoint at the instruction at address 0x80dbef10
```

`stepi` (`si`)، `nexti` (`ni`):

```javascript
stepi, si          # Execute next machine code instruction,
                   # stepping into function call if it is a call instr
nexti,  ni         # Execute next machine code instruction,
                   # treating function call as a single instruction
```

`info registers`: يسرد جميع values الـ registers.

`print`: عرض value تعبير.

```
print $eax                # Print the value stored in the eax register
print *(int *)0x8ff4bc10  # Print int value stored at memory addr 0x8ff4bc10
```

`x` عرض محتويات موقع الـ memory عند إعطاء address. وتذكّر أن صيغة `x` ثابتة، لذا يجب تغييرها صراحةً.

```
(gdb) x $ebp-4      # Examine memory at address: (contents of register ebp)-4
                    # if the location stores an address x/a, an int x/wd, ...

(gdb) x/s 0x40062d  # Examine the memory location 0x40062d as a string
0x40062d   "Hello There"

(gdb) x/4c 0x40062d # Examine the first 4 char memory locations
                    # starting at address 0x40062d
0x40062d   72 'H'  101 'e' 108 'l' 108 'l'

(gdb) x/d 0x40062d  # Examine the memory location 0x40062d in decimal
0x40062d   72       # NOTE: units is 1 byte, set by previous x/4c command

(gdb) x/wd 0x400000 # Examine memory location 0x400000 as 4 bytes in decimal
0x400000   100      # NOTE: units was 1 byte set, need to reset to w
```

`set`: ضبط محتويات مواقع الـ memory والـ registers.

```
set $eax = 10                 Set the value of register eax to 10
set $esp = $esp + 4           Pop a 4-byte value off the stack
set *(int *)0x8ff4bc10 = 44   Store 44 at address 0x8ff4bc10
```

`display`: طباعة تعبير في كل مرة تُصادف فيها نقطة توقّف.

```
display $eax         Display value of register eax
```

### 3.5.4. Quick Summary of Common Commands for Assembly Debugging (ملخص سريع للأوامر الشائعة لتنقيح لغة التجميع) {#_quick_summary_of_common_commands_for_assembly_debugging}

```bash
$ ddd ./a.out
(gdb) break main
(gdb) run

(gdb) disass main         # Disassemble the main function
(gdb) break sum           # Set a breakpoint at the beginning of a function
(gdb) cont                # Continue execution of the program
(gdb) break *0x0804851a   # Set a breakpoint at memory address 0x0804851a
(gdb) ni                  # Execute the next instruction
(gdb) si                  # Step into a function call (step instruction)
(gdb) info registers      # List the register contents
(gdb) p $eax              # Print the value stored in register %eax
(gdb) p  *(int *)($ebp+8) # Print out value of an int at addr (%ebp+8)
(gdb) x/d $ebp+8          # Examine the contents of memory at the given
                          #  address (/d: prints the value as an int)
(gdb) x/s 0x0800004       # Examine contents of memory at address as a string
(gdb) x/wd 0xff5634       # After x/s, the unit size is 1 byte, so if want
                          # to examine as an int specify both the width w & d
```

قد يكون debug الـ programs متعددة الـ threads صعباً بسبب تدفقات الـ execution المتعددة وبسبب التفاعلات بين الـ threads المنفَّذة تزامنياً. وبشكل عام، إليك بعض الأمور التي تسهّل قليلاً debug الـ programs متعددة الـ threads:

- حاول، كلما أمكن، debug نسخة من الـ program بأقل عدد ممكن من الـ threads.
- عند إضافة عبارات `printf` للـ debug إلى الـ code، اطبع معرّف الـ thread الجاري تنفيذه لتحديد الـ thread الذي يطبع، وأنهِ السطر بـ `\n`.
- حدّ من كمية إخراج debugging بجعل thread واحد فقط يطبع معلوماته والمعلومات المشتركة. فمثلاً، إذا خزّن كل thread معرّفه المنطقي في متغيّر محلي باسم `my_tid`، فيمكن استخدام عبارة شرطية على value `my_tid` لقصر طباعة إخراج debugging على thread واحد، كما هو موضح في المثال التالي:

```c
if (my_tid == 1) {
    printf("Tid:%d: value of count is %d and my i is %d\n", my_tid, count, i);
    fflush(stdout);
}
```

### 3.6.1. GDB and Pthreads (GDB وPthreads) {#_gdb_and_pthreads}

يمتلك debugger GDB دعماً خاصاً لـ debug الـ programs متعددة الـ threads، بما في ذلك ضبط نقاط توقّف لـ threads فردية وفحص مكدّسات threads فردية. ومن الأمور التي يجب ملاحظتها عند debug programs Pthreads في GDB وجود ثلاثة معرّفات على الأقل لكل thread:

- معرّف مكتبة Pthreads للخيط (قيمة `pthread_t`).
- value معرّف الـ process الخفيفة (LWP) للخيط في نظام التشغيل. ويُستخدم هذا المعرّف جزئياً ليتمكن نظام التشغيل من تتبع هذا الـ thread لأغراض الجدولة.
- معرّف GDB للخيط. وهذا هو المعرّف الذي يُستخدم عند تحديد thread معيّن في أوامر GDB.

قد تختلف العلاقة المحددة بين معرّفات الـ threads من نظام تشغيل وexecution مكتبة Pthreads إلى آخر، لكن على معظم الأنظمة توجد مقابلة واحد لواحد لواحد بين معرّف Pthreads ومعرّف LWP ومعرّف thread GDB.

نعرض بعض أساسيات GDB لـ debug الـ programs متعددة الـ threads في GDB. انظر ما يلي لمزيد من المعلومات عن [debug الـ programs متعددة الـ threads في GDB](http://www.sourceware.org/gdb/current/onlinedocs/gdb/Threads.html#Threads).

### 3.6.2. GDB Thread-Specific Commands: (أوامر GDB الخاصة بالخيوط) {#_gdb_thread_specific_commands}

تمكين طباعة أحداث بدء الـ threads وخروجها:

```
set print thread-events
```

سرد جميع الـ threads الموجودة في الـ program (رقم خيط GDB هو القيمة الأولى المسرودة، ويُشار إلى الخيط الذي صادف نقطة التوقّف بـ `*`):

```
info threads
```

للتبديل إلى سياق execution thread معيّن (مثلاً لفحص مكدّسه عند تنفيذ `where`)، حدد الـ thread بمعرّفه:

```
thread <threadno>

thread 12        # Switch to thread 12's execution context
where            # Thread 12's stack trace
```

ضبط نقطة توقّف لخيط معيّن فقط. ولن تؤدي الـ threads الأخرى الجارية عند النقطة في الـ code التي ضُبطت فيها نقطة التوقّف إلى تفعيل نقطة التوقّف لإيقاف الـ program وطباعة موجّه GDB:

```javascript
break <where> thread <threadno>

break foo thread 12    # Break when thread 12 executes function foo
```

لتطبيق أمر GDB محدد على جميع الـ threads أو على مجموعة فرعية منها، بإضافة البادئة `thread apply ` إلى أمر GDB، حيث يشير `threadno` إلى معرّف thread GDB:

```
thread apply <threadno|all> command
```

لا يعمل هذا مع كل أوامر GDB، وخصوصاً ضبط نقاط التوقّف، لذا استخدم هذه الصياغة بدلاً من ذلك لضبط نقاط توقّف خاصة بخيط:

```
break <where> thread <threadno>
```

عند الوصول إلى نقطة توقّف، يوقف GDB افتراضياً جميع الـ threads حتى يكتب المستخدم `cont`. ويمكن للمستخدم تغيير السلوك ليطلب من GDB إيقاف الـ threads التي صادفت نقطة التوقّف فقط، مع السماح للـ threads الأخرى بمتابعة الـ execution.

### 3.6.3. Examples: (أمثلة) {#_examples}

نعرض بعض أوامر GDB وناتجاً من تشغيل GDB على ملف تنفيذي متعدد الـ threads مصرَّف من الملف [racecond.c](https://diveintosystems.org/book/C3-C_debug/_attachments/racecond.c).

يفتقر هذا الـ program الخاطئ إلى التزامن حول الوصولات إلى المتغيّر المشترك `count`. ونتيجةً لذلك، تنتج تشغيلات مختلفة للـ program قيماً نهائية مختلفة لـ `count` دلالةً على حالة سباق (race condition). فمثلاً، فيما يلي تشغيلان للـ program بخمسة threads ينتجان نتيجتين مختلفتين:

```
./a.out 5
hello I'm thread 0 with pthread_id 139673141077760
hello I'm thread 3 with pthread_id 139673115899648
hello I'm thread 4 with pthread_id 139673107506944
hello I'm thread 1 with pthread_id 139673132685056
hello I'm thread 2 with pthread_id 139673124292352
count = 159276966

./a.out 5
hello I'm thread 0 with pthread_id 140580986918656
hello I'm thread 1 with pthread_id 140580978525952
hello I'm thread 3 with pthread_id 140580961740544
hello I'm thread 2 with pthread_id 140580970133248
hello I'm thread 4 with pthread_id 140580953347840
count = 132356636
```

الإصلاح هو وضع الوصولات إلى `count` داخل قسم حرج (critical section) باستخدام متغيّر `pthread_mutex_t`. وإذا لم يستطع المستخدم رؤية هذا الإصلاح بفحص code C وحدها، فقد يساعد التشغيل في GDB ووضع نقاط توقّف حول الوصولات إلى متغيّر `count` المبرمجَ على اكتشاف المشكلة.

وفيما يلي بعض الأوامر المثالية من تشغيل GDB لهذا الـ program:

```
(gdb) break worker_loop   # Set a breakpoint for all spawned threads
(gdb) break 77 thread 4   # Set a breakpoint just for thread 4
(gdb) info threads        # List information about all threads
(gdb) where               # List stack of thread that hit the breakpoint
(gdb) print i             # List values of its local variable i
(gdb) thread 2            # Switch to different thread's (2) context
(gdb) print i             # List thread 2's local variables i
```

يُعرض في المثال التالي ناتج جزئي من تشغيل GDB لـ program `racecond` بثلاثة threads (`run 3`)، مع أمثلة على أوامر threads GDB في سياق جلسة debug GDB. والـ thread الرئيسي دائماً هو thread GDB رقم 1، والـ threads الثلاثة المنشأة هي threads GDB من 2 إلى 4.

عند debug الـ programs متعددة الـ threads، يجب على مستخدم GDB تتبع الـ threads الموجودة عند إصدار الأوامر. فمثلاً، عند مصادفة نقطة التوقّف في `main`، لا يوجد إلا الـ thread 1 (الخيط الرئيسي). ونتيجةً لذلك، يجب على مستخدم GDB الانتظار حتى إنشاء الـ threads قبل ضبط نقطة توقّف لخيط معيّن فقط (يوضح هذا المثال ضبط نقطة توقّف للخيط 4 فقط عند السطر 77 في البرنامج). وعند مشاهدة هذا الناتج، لاحظ متى تُضبط نقاط التوقّف وتُحذف، ولاحظ value المتغيّر المحلي `i` لكل thread عند تبديل سياقات الـ threads بأمر GDB `thread`:

```bash
$ gcc -g racecond.c -pthread

$ gdb ./a.out
(gdb) break main
Breakpoint 1 at 0x919: file racecond.c, line 28.
(gdb) run 3
Starting program: ...
[Thread debugging using libthread_db enabled] ...

Breakpoint 1, main (argc=2, argv=0x7fffffffe388) at racecond.c:28
28	    if (argc != 2) {
(gdb) list 76
71	  myid = *((int *)arg);
72
73	  printf("hello I'm thread %d with pthread_id %lu\n",
74	      myid, pthread_self());
75
76	  for (i = 0; i < 10000; i++) {
77	      count += i;
78	  }
79
80	  return (void *)0;

(gdb) break 76
Breakpoint 2 at 0x555555554b06: file racecond.c, line 76.
(gdb) cont
Continuing.

[New Thread 0x7ffff77c4700 (LWP 5833)]
hello I'm thread 0 with pthread_id 140737345505024
[New Thread 0x7ffff6fc3700 (LWP 5834)]
hello I'm thread 1 with pthread_id 140737337112320
[New Thread 0x7ffff67c2700 (LWP 5835)]
[Switching to Thread 0x7ffff77c4700 (LWP 5833)]

Thread 2 "a.out" hit Breakpoint 2, worker_loop (arg=0x555555757280)
    at racecond.c:76
76	  for (i = 0; i < 10000; i++) {
(gdb) delete 2

(gdb) break 77 thread 4
Breakpoint 3 at 0x555555554b0f: file racecond.c, line 77.
(gdb) cont
Continuing.

hello I'm thread 2 with pthread_id 140737328719616
[Switching to Thread 0x7ffff67c2700 (LWP 5835)]

Thread 4 "a.out" hit Breakpoint 3, worker_loop (arg=0x555555757288)
    at racecond.c:77
77	      count += i;
(gdb) print i
$2 = 0
(gdb) cont
Continuing.
[Switching to Thread 0x7ffff67c2700 (LWP 5835)]

Thread 4 "a.out" hit Breakpoint 3, worker_loop (arg=0x555555757288)
    at racecond.c:77
77	      count += i;
(gdb) print i
$4 = 1

(gdb) thread 3
[Switching to thread 3 (Thread 0x7ffff6fc3700 (LWP 5834))]
#0  0x0000555555554b12 in worker_loop (arg=0x555555757284) at racecond.c:77
77	      count += i;
(gdb) print i
$5 = 0

(gdb) thread 2
[Switching to thread 2 (Thread 0x7ffff77c4700 (LWP 5833))]
#0  worker_loop (arg=0x555555757280) at racecond.c:77
77	      count += i;
(gdb) print i
$6 = 1
```

يختم هذا الفصل تغطيتنا للغة البرمجة C. ومقارنةً بلغات البرمجة عالية المستوى الأخرى، فإن C لغة برمجة صغيرة نسبياً بتراكيب أساسية قليلة يبني منها المبرمج برنامجه. ولأن تجريدات لغة C أقرب إلى code الآلة الأساسية التي ينفّذها الحاسوب، يستطيع مبرمج C كتابة code تعمل بكفاءة أعلى بكثير من الـ code المكافئة المكتوبة بالتجريدات عالية المستوى التي توفّرها لغات برمجة أخرى. وبشكل خاص، يمتلك مبرمج C تحكماً أكبر بكثير في كيفية استخدام برنامجه للـ memory، وهو ما قد يكون له أثر كبير في أداء الـ program. وC لغة برمجة أنظمة الحاسوب (systems programming) حيث يكون التحكم منخفض المستوى والكفاءة أمرين حاسمين.

نستخدم في الفصول التالية أمثلة بلغة C لتوضيح كيفية تصميم نظام حاسوب لتشغيل program.
