---
book: mit-6100l
chapter: lecture-12
slug: notes
lang: ar
title: "List Comprehension, Functions as Objects, Testing, and Debugging (المحاضرة 12: قوائم الفهم، والدوال ككائنات، والاختبار، وتصحيح الأخطاء)"
---

# List comprehensions, functions as objects, testing, debugging (المحاضرة 12: قوائم الفهم (List Comprehensions)، والدوال ككائنات (Functions as Objects)، والاختبار (Testing)، وتصحيح الأخطاء)

## Sources, attribution and license (المصادر والنسبة والترخيص)

هذه ترجمة عربية لمادة مقرّرة من MIT OpenCourseWare:

> Ana Bell. 6.100L Introduction to CS and Programming using Python, Fall 2022. Massachusetts Institute of Technology: MIT OpenCourseWare, https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/. License: CC BY-NC-SA 4.0.

- صفحة المحاضرة الرسمية على OCW: <https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-12-list-comprehension-functions-as-objects-testing-debugging/>
- الشرائح (ملف PDF): <https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec12_pdf/> — والملف المباشر: <https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec12.pdf>
- ملفات الشيفرة للتمرين: <https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec12_code_zip/>
- **transcript (النص الكامل)** للمحاضرة على OCW: <https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec12/>
- رخصة CC BY-NC-SA 4.0: <https://creativecommons.org/licenses/by-nc-sa/4.0/>
- شروط الاستخدام في MIT OCW: <https://ocw.mit.edu/terms/>

**منهج الترجمة:** عنوان واحد وترجمة عربية لكل شريحة من شرائح الملف الأصلي (47 شريحة)، بما في ذلك الشرائح التي تُبنى فيها الشيفرة خطوةً خطوة. أُبقيت الشيفرة كما هي بالإنجليزية دون تغيير؛ والنصوص التي كانت سطرًا سطرًا (trace) تُنقل إلى جداول قيم. الأشكال (diagrams) والمخططات لم تُضمَّن ولم يُخمَّن مضمونها.

## Slide 1: **list comprehension, functions as objects, testing and debugging** (الشريحة 1: عنوان المحاضرة)

- LIST COMPREHENSION, FUNCTIONS AS OBJECTS, TESTING, DEBUGGING
- (download slides and .py files to follow along)
- 6.100L Lecture 12 — Ana Bell

أي: «قوائم الفهم، والدوال ككائنات، والاختبار، وتصحيح الأخطاء»، مع تنويه بأن الشرائح وملفات `.py` متاحة للتنزيل لمتابعة الدرس عمليًا.

## Slide 2: **section title: list comprehensions** (الشريحة 2: عنوان القسم — قوائم الفهم)
شريحة عنوان للقسم الأول من المحاضرة.

## Slide 3: **list comprehensions** (الشريحة 3: قوائم الفهم)
- **applying a function (تطبيق دالة)** على كل عنصر في **sequence (تتابع)**، ثم إنشاء قائمة جديدة بهذه القيم، هو مفهوم شائع.
- مثال:

```python
def f(L):
    Lnew = []
    for e in L:
        Lnew.append(e**2)
    return Lnew
```

- توفّر Python طريقة مختصرة من سطر واحد للقيام بذلك، تُسمّى **list comprehension (قائمة الفهم)**:
  - تنشئ قائمة جديدة.
  - تطبّق دالة على كل عنصر في **iterable (كائن قابل للتكرار)** آخر.
  - اختياريًا: تطبَّق فقط على العناصر التي تحقّق **test (اختبارًا)** معيّنًا.

```text
[expression for elem in iterable if test]
```

## Slide 4: **list comprehensions: the short form with no condition (صيغة مختصرة بلا شرط)**

نفس المثال السابق:

```python
def f(L):
    Lnew = []
    for e in L:
        Lnew.append(e**2)
    return Lnew
```

تُختصر في:

```python
Lnew = [e**2 for e in L]
```

## Slide 5: **list comprehensions: adding the test** (الشريحة 5: قوائم الفهم — إضافة الاختبار)

الصيغة الموسَّعة: إنشاء قائمة جديدة بتطبيق دالة على كل عنصر في كائن قابل للتكرار آخر **يحقّق اختبارًا**:

```python
def f(L):
    Lnew = []
    for e in L:
        if e%2==0:
            Lnew.append(e**2)
    return Lnew
```

## Slide 6: **list comprehensions: the test inside the brackets** (الشريحة 6: قوائم الفهم — صيغة الاختبار داخل الأقواس)

لاحظ أن الاختبار انتقل إلى **داخل الأقواس المربّعة**، في نهاية التعبير:

```python
Lnew = [e**2 for e in L if e%2==0]
```

## Slide 7: **list comprehensions: the form again** (الشريحة 7: قوائم الفهم — تذكير الصيغة)

تظهر صيغة الاختصار مرة أخرى إلى جانب الطريقتين الطويلتين (بشرط وبدون شرط):

- `Lnew = [e**2 for e in L]`
- `Lnew = [e**2 for e in L if e%2==0]`

## Slide 8: **list comprehensions: the equivalent as a function** (الشريحة 8: قوائم الفهم — المعنى المكافئ كدالة)

هذه الشريحة تعطي **المعنى المكافئ** لقائمة الفهم: أي أنها تعادل استدعاء هذه الدالة، حيث `expression` هي دالة تحسب ذلك التعبير:

```python
def f(expr, old_list, test = lambda x: True):
    new_list = []
    for e in old_list:
        if test(e):
            new_list.append(expr(e))
    return new_list
```

مع أمثلة تنفيذية:

```python
[e**2 for e in range(6)]
# → [0, 1, 4, 9, 16, 25]

[e**2 for e in range(8) if e%2 == 0]
# → [0, 4, 16, 36]

[[e,e**2] for e in range(4) if e%2 != 0]
# → [[1,1], [3,9]]
```

## Slide 9: **you try it** (الشريحة 9: جربها بنفسك!)
- ما القيمة التي يُعيدها هذا التعبير؟

```python
[len(x) for x in ['xy', 'abcd', 7, '4.0'] if type(x) == str]
```

- الخطوات:
  1. الخطوة 1: ما كل القيم الموجودة في التتابع؟
  2. الخطوة 2: أي مجموعة جزئية من القيم يستبعدها الشرط؟
  3. الخطوة 3: طبّق الدالة على تلك القيم.

## Slide 10: **section title: functions, default parameters** (الشريحة 10: عنوان القسم — الدوال: المعاملات الافتراضية)
شريحة عنوان للقسم التالي.

## Slide 11: **square root with bisection** (الشريحة 11: الجذر التربيعي بالبحث بالتنصيف)
نعود إلى دالة الجذر التربيعي بالبحث بالتنصيف التي كتبناها في محاضرات سابقة:

```python
def bisection_root(x):
    epsilon = 0.01
    low = 0
    high = x
    guess = (high + low)/2.0
    while abs(guess**2 - x) >= epsilon:
        if guess**2 < x:
            low = guess
        else:
            high = guess
        guess = (high + low)/2.0
    return guess

print(bisection_root(123))
```

## Slide 12: **another parameter** (الشريحة 12: معامل آخر)
- الدافع: نريد **a more accurate answer (إجابة أدق)**.

```python
def bisection_root(x)
```

يمكن تحسينها.

- الخيارات؟

  - تغيير `epsilon` داخل الدالة (سيؤثّر في كل استدعاءات الدالة).
  - استخدام `epsilon` خارج الدالة (**global variables (المتغيّرات العامة)** سيّئة).
  - إضافة `epsilon` **argument (كوسيط)** للدالة.

## Slide 13: **epsilon as a parameter** (الشريحة 13: epsilon كمعامل)
نُضيف `epsilon` إلى قائمة المعاملات:

```python
def bisection_root(x, epsilon):
    low = 0
    high = x
    guess = (high + low)/2.0
    while abs(guess**2 - x) >= epsilon:
        if guess**2 < x:
            low = guess
        else:
            high = guess
        guess = (high + low)/2.0
    return guess

print(bisection_root(123, 0.01))
```

## Slide 14: **keyword parameters and default values** (الشريحة 14: المعاملات المسمّاة (KEYWORD PARAMETERS) والقيم الافتراضية)

```python
def bisection_root(x, epsilon)
```

يمكن تحسينها.

- أضفنا `epsilon` كوسيط للدالة.
- معظم الوقت نريد **standard value (قيمة معيارية)** وهي `0.01`.
- وأحيانًا قد نريد قيمة أخرى.

الحل: استخدم **keyword parameter (معاملًا مسمّى)** ويُعرف أيضًا بـ **default parameter (المعامل الافتراضي)**.

## Slide 15: **epsilon as a keyword parameter** (الشريحة 15: epsilon كمعامل مسمّى)
```python
def bisection_root(x, epsilon=0.01):
    low = 0
    high = x
    guess = (high + low)/2.0
    while abs(guess**2 - x) >= epsilon:
        if guess**2 < x:
            low = guess
        else:
            high = guess
        guess = (high + low)/2.0
    return guess

print(bisection_root(123))

print(bisection_root(123, 0.5))
```

## Slide 16: **rules for keyword parameters** (الشريحة 16: قواعد المعاملات المسمّاة)
- في تعريف الدالة:
  - يجب أن تأتي المعاملات الافتراضية في النهاية: **default parameters must go at the end**.

- هذه الاستدعاءات صحيحة:

```python
bisection_root_new(123)
bisection_root_new(123, 0.001)
bisection_root_new(123, epsilon=0.001)
bisection_root_new(x=123, epsilon=0.1)
bisection_root_new(epsilon=0.1, x=123)
```

- وهذه غير صحيحة:

```python
bisection_root_new(epsilon=0.001, 123)  # خطأ
bisection_root_new(0.001, 123)          # لا خطأ نحوي، لكنه خاطئ
```

في الاستدعاء الثاني غير الصحيح، القيمة `0.001` تذهب إلى المعامل `x` لأنها تُعطى **positionally (بالموضع)**، و`123` تذهب إلى `epsilon`، وهو عكس المقصود تمامًا.

## Slide 17: **section title: functions returning functions** (الشريحة 17: عنوان القسم — الدوال التي تُعيد دوالًا)
شريحة عنوان للقسم التالي.

## Slide 18: **objects in a program** (الشريحة 18: الكائنات داخل البرنامج)
تُظهر الشريحة أن في البرنامج أشياء من أنواع مختلفة: **function object (كائن دالة)** باسم `is_even`، و**int object (كائن عدد صحيح)** بقيمة `2` مرتبط بالاسم `r`، وكائن عدد عشري (float object) بقيمة `3.14285714` مرتبط بالاسم `pi`، وقيمتان منطقيّتان (boolean) `False` و`True` مرتبطتان بالاسمين `a` و`b`، وكائن دالة آخر مرتبط بالاسم `my_func`.

والشيفرة التي تُنتج ذلك:

```python
def is_even(i):
    return i%2 == 0

r = 2
pi = 22/7
my_func = is_even
a = is_even(3)
b = my_func(4)
```

## Slide 19: **functions can return functions** (الشريحة 19: الدوال يمكن أن تُعيد دوالًا)
```python
def make_prod(a):
    def g(b):
        return a*b
    return g

val = make_prod(2)(3)

doubler = make_prod(2)

print(val)

val = doubler(3)
print(val)
```

انتبه إلى الشيفرة `make_prod(2)(3)`: نستدعي `make_prod` أولًا فتحصل على **كائن دالة**، ثم نستدعي هذا الكائن فورًا بالمعامل `3`.

## Slide 20: **scope details for way 1** (الشريحة 20: تفاصيل النطاق للطريقة الأولى)
```python
def make_prod(a):
    def g(b):
        return a*b
    return g

val = make_prod(2)(3)
print(val)
```

## Slide 21: **scope details for way 1: the global scope** (الشريحة 21: تفاصيل النطاق للطريقة الأولى — النطاق العام)

الشريحة نفسها، ومعها الرسم الأول: **global scope (النطاق العام)** يحتوي على الكائن `make_prod`، ويحتوي أيضًا على **some code (بعض الشيفرة)** هي `val = make_prod(2)(3)` و`print(val)`.

**ملاحظة المترجم:** الرسم في الشريحة يوضّح عملية استدعاء الدالة و**stack frame (إطار المكدّس)** الذي تنشئه؛ النص المستخرَج من الملف لا يحفظ مواضع الأسهم، فوصفنا الشريحة وصفًا لا شكلًا.

## Slide 22: **scope details for way 1: `make_prod` scope** (الشريحة 22: تفاصيل النطاق للطريقة الأولى — نطاق make_prod)

تظهر في الرسم **make_prod scope (نطاق make_prod)** إلى جانب النطاق العام، وهو الإطار الذي أُنشئ عند تنفيذ `make_prod(2)`.

## Slide 23: **scope details for way 1: `g` bound inside `make_prod` scope** (الشريحة 23: تفاصيل النطاق للطريقة الأولى — g مرتبطة داخل نطاق make_prod)

الشريحة نفسها بتفصيل أكثر، وتنصّ على ما يلي:

- تعريف `g` يتم **داخل نطاق** `make_prod`، لذا فإن **binding (ربط)** الاسم `g` يقع داخل ذلك الإطار/النطاق.
- ولأن `g` مرتبطة في هذا الإطار، فلا يمكن الوصول إليها بالتقييم داخل الإطار العام.
- يمكن الوصول إلى `g` فقط **داخل الاستدعاء لـ `make_prod`**، وكل استدعاء يُنشئ نسخة داخلية جديدة من `g`.

## Slide 24: **scope details for way 1: calling `make_prod`** (الشريحة 24: تفاصيل النطاق للطريقة الأولى — استدعاء make_prod(2) يُعيد دالة مجهولة)

نصّ الشريحة: تقييم `make_prod(2)` قد أعاد **anonymous procedure (procedure مجهولة)**، أي مؤشّرًا إلى شيفرة `g`.

## Slide 25: **scope details for way 1: the pointer to `g`'s code** (الشريحة 25: تفاصيل النطاق للطريقة الأولى — المؤشّر إلى شيفرة g)

نصّ الشريحة: «يعيد مؤشّرًا إلى شيفرة `g`» **returns pointer to g code**.

## Slide 26: **scope details for way 1: `g` scope** (الشريحة 26: تفاصيل النطاق للطريقة الأولى — نطاق g)

الشريحة نفسها، ومعها **g scope (نطاق g)** الذي تظهر فيه `b` بقيمة `3`. وتوجد في الشريحة ملاحظتان مهمّتان:

- كيف تحصل `g` على قيمة `a`؟
- يستطيع **interpreter (المُفسِّر)** أن يصعد في **hierarchy of frames (تسلسل الإطارات)** ليرى قيمتَي `b` و`a` معًا.

## Slide 27: **scope details for way 2** (الشريحة 27: تفاصيل النطاق للطريقة الثانية)
نفس الدالة، لكن الاستدعاء مكتوب على خطوتين منفصلتين:

```python
def make_prod(a):
    def g(b):
        return a*b
    return g

doubler = make_prod(2)
val = doubler(3)
print(val)
```

الفرق الجوهري: في الشريحة `val` صارت الآن تشير إلى نتيجة الاستدعاء الثاني (`doubler(3)`) لا إلى نتيجة الاستدعاء المتسلسل.

## Slide 28: **scope details for way 2: after `doubler = make_prod`** (الشريحة 28: تفاصيل النطاق للطريقة الثانية — بعد `doubler = make_prod(2)`)

الشريحة نفسها، ومعها الرسم الذي فيه:

- **global scope (النطاق العام)**: فيه `make_prod` و«بعض الشيفرة» واسم `doubler`.
- **make_prod scope (نطاق make_prod)**: فيه `a` بقيمة `2` وشيفرة `g`.

## Slide 29: **scope details for way 2: the full global scope** (الشريحة 29: تفاصيل النطاق للطريقة الثانية — النطاق العام كاملًا)

الشريحة نفسها مع توضيح شيفرة النطاق العام كاملة:

```python
doubler = make_prod(2)
val = doubler(3)
print(val)
```

## Slide 30: **scope details for way 2: `doubler` scope** (الشريحة 30: تفاصيل النطاق للطريقة الثانية — نطاق doubler)

الشريحة نفسها، ومعها **doubler scope (نطاق doubler)** الذي تظهر فيه `b` بقيمة `3`، ويظهر فيه أيضًا `val`، ونصّها: «يعيد قيمة» (Returns value).

**ملاحظة المترجم:** الرسم هنا يُظهر أن نطاق الاستدعاء الثاني هو **`doubler`** لا `g`: أي أن الإطار الذي أنشئه `doubler(3)` يحمل اسم الكائن الدالة الذي استُدعي، وهذا ما يفسّر لماذا لا يظهر اسم `g` في الرسم. أما الوصول إلى `a` فيبقى بالتصعيد في تسلسل الإطارات كما في الشريحة 26.

## Slide 31: **why bother returning functions?** (الشريحة 31: لماذا نُعيد الدوال أصلًا؟)
- يمكن إعادة كتابة الشيفرة دون إعادة كائنات دوال.
- **good software design (تصميم برمجيات جيد)**.
- تبنّي أفكار **decomposition (التفكيك)** **abstraction (والتجريد)**.
- أداة أخرى لبناء بنية الشيفرة.
- **interrupting execution (قطع التنفيذ)**:
  - مثال على **control flow (تدفّق التحكم)**.
  - وسيلة لتحقيق تنفيذ جزئي واستخدام النتيجة في مكان آخر **قبل** إتمام التقييم الكامل.

## Slide 32: **section title: testing and debugging** (الشريحة 32: عنوان القسم — الاختبار وتصحيح الأخطاء)
شريحة عنوان للقسم الأخير.

## Slide 33: **three pillars: defensive programming** (الشريحة 33: ثلاثة أعمدة: البرمجة الدفاعية، الاختبار/التحقّق، تصحيح الأخطاء)

العمود الأول — **defensive programming (البرمجة الدفاعية)**:
- اكتب **specifications (مواصفات)** للدوال.
- فكّك البرنامج إلى وحدات: **modularize programs (تقسيم البرامج إلى وحدات)**.
- افحص شروط المدخلات والمخرجات (تأكيدات — assertions).

العمود الثاني — **testing/validation (الاختبار/التحقّق)**:
- قارن أزواج المدخلات/المخرجات بالمواصفة.
- «لا يعمل!»
- «كيف أكسر برنامجي؟»

العمود الثالث — **debugging (تصحيح الأخطاء)**:
- ادرس الأحداث التي أدّت إلى الخطأ.
- «لماذا لا يعمل؟»
- «كيف أصلح برنامجي؟»

## Slide 34: **set yourself up for easy testing and debugging** (الشريحة 34: هيّئ نفسك لتسهيل الاختبار وتصحيح الأخطاء)
- ابدأ من الأول: صمّم الشيفرة لتسهّل هذه المرحلة.
- قسّم البرنامج إلى **modules (وحدات)** يمكن اختبارها وتصحيحها كلٌّ على حدة.
- وثّق **constraints (القيود)** على الوحدات:
  - ما المدخل الذي تتوقعه؟
  - ما المخرج الذي تتوقعه؟
- وثّق **assumptions (الافتراضات)** الكامنة وراء تصميم الشيفرة.

## Slide 35: **when are you ready to test?** (الشريحة 35: متى تكون جاهزًا للاختبار؟)
- تأكّد أن الشيفرة تعمل:
  - أزل **syntax errors (أخطاء الصياغة)**.
  - أزل **static semantic errors (أخطاء المعنى الساكنة)**.
  - يستطيع مُفسِّر Python عادةً أن يجد هذين النوعين نيابةً عنك.
- جهّز مجموعة نتائج متوقّعة:
  - مجموعة مدخلات.
  - لكل مدخل، المخرج المتوقّع.

## Slide 36: **classes of tests** (الشريحة 36: أصناف الاختبارات)
- **unit testing (اختبار الوحدات)**:
  - تحقّق من كل قطعة في البرنامج.
  - اختبار كل دالة على حدة.
- **regression testing (اختبار الانحدار)**:
  - أضف اختبارًا لكل خطأ تكتشفه.
  - التقط الأخطاء التي أُعيد إدخالها بعد إصلاحها سابقًا.
- **integration testing (اختبار التكامل)**:
  - هل يعمل البرنامج ككل؟
  - عادةً ما نُسرع إلى.package هذا النوع.

## Slide 37: **testing approaches** (الشريحة 37: أساليب الاختبار)
- الحدس بشأن الحدود الطبيعية للمشكلة:

```python
def is_bigger(x, y):
    """ Assumes x and y are ints
    Returns True if y is less than x, else False """
```

  - هل تستطيع أن تأتي ببعض التقسيمات الطبيعية؟
- إن لم توجد تقسيمات طبيعية، يمكن إجراء **random testing (اختبار عشوائي)**:
  - احتمال صحة الشيفرة يزداد مع زيادة عدد الاختبارات.
  - هناك خيارات أفضل ( فيما يلي).
- **black box testing (الاختبار الصندوق الأسود)**:
  - استكشف المسارات عبر المواصفة.
- **glass box testing (الاختبار الصندوق الزجاجي)**:
  - استكشف المسارات عبر الشيفرة.

## Slide 38: **black box testing** (الشريحة 38: الاختبار الصندوق الأسود)
```python
def sqrt(x, eps):
    """ Assumes x, eps floats, x >= 0, eps > 0
    Returns res such that x-eps <= res*res <= x+eps """
```

- مصمَّم دون النظر في الشيفرة.
- يمكن أن يقوم به **implementer (شخص غير منفِّذ)** لتجنّب بعض تحيّزات المنفّذ.
- يمكن إعادة استخدام الاختبار إذا تغيّرت النسخة المنفَّذة.
- المسارات عبر المواصفة:
  - ابنِ حالات اختبار في تقسيمات المكان الطبيعية المختلفة.
  - راعِ أيضًا **boundary conditions (الشروط الحدّية)**: قوائم فارغة، قائمة بعنصر واحد، أعداد كبيرة، أعداد صغيرة.

## Slide 39: **black box testing: the case table** (الشريحة 39: الاختبار الصندوق الأسود — جدول الحالات)

| الحالة | x | eps |
|---|---|---|
| **boundary (الحدّ)** | `0` | `0.0001` |
| **perfect square (مربع كامل)** | `25` | `0.0001` |
| **less than 1 (أصغر من 1)** | `0.05` | `0.0001` |
| **irrational square root (جذر تربيعي غير ناطق)** | `2` | `0.0001` |
| **extremes (التطرف)** | `2` | `1.0/2.0**64.0` |
| التطرف | `1.0/2.0**64.0` | `1.0/2.0**64.0` |
| التطرف | `2.0**64.0` | `1.0/2.0**64.0` |
| التطرف | `1.0/2.0**64.0` | `2.0**64.0` |
| التطرف | `2.0**64.0` | `2.0**64.0` |

**ملاحظة المترجم:** أُعيد ترتيب صفوف الجدول لتطابق تسلسل «الحالة» و«x» و«eps»؛ فالنص المستخرَج فصل الأعمدة الثلاثة عن بعضها، وجاء العمود `x` بعد العمود `eps` فيبتل الترتيب.

## Slide 40: **glass box testing** (الشريحة 40: الاختبار الصندوق الزجاجي)
- استخدم الشيفرة نفسها لتوجيه تصميم حالات الاختبار.
- يُسمّى **path-complete (كامل المسارات)** إذا اختُبر كل مسار محتمل عبر الشيفرة مرة واحدة على الأقل.
- ما بعض عيوب هذا النوع من الاختبار؟
  - قد يمرّ عبر الحلقات عددًا عشوائيًا من المرات.
  - **missing paths (مسارات مفقودة)**.
- إرشادات:
  - **branches (الفروع)**.
  - حلقات `for`.
  - حلقات `while`.

## Slide 41: **glass box testing: testing every path may fail** (الشريحة 41: الاختبار الصندوق الزجاجي — اختبار كامل المسارات قد يفوّت خطأً)

```python
def abs(x):
    """ Assumes x is an int
    Returns x if x>=0 and –x otherwise """
    if x < -1:
        return –x
    else:
        return x
```

- قد تفوّت مجموعة اختبار كاملة المسارات خطأً.
- مجموعة اختبار كاملة المسارات: `2` و`-2`.
- لكن `abs(-1)` يُعيد خطأً `-1` بدل `1`.
- لذلك يجب أن تختبر **boundary cases (حالات الحدّ)** رغم ذلك.

## Slide 42: **debugging** (الشريحة 42: تصحيح الأخطاء)
- بمجرّد أن تكتشف أن شيفرتك لا تعمل بشكل صحيح، تريد أن:
  - **isolate the bug(s) (تعزل الأخطاء)**.
  - **eradicate the bug(s) (تقضي على الأخطاء)**.
  - تعيد الاختبار حتى تعمل الشيفرة صحيحًا في كل الحالات.
- **steep learning curve (منحنى تعلّم شديد الانحدار)**.
- الهدف: برنامج خالٍ من الأخطاء.
- الأدوات:
  - مدمجة في IDLE و Anaconda.
  - Python Tutor.
  - تعليمة `print`.
  - استخدم عقلك، وكن منهجيًا في مطاردتك للخطأ.

## Slide 43: **error messages – easy** (الشريحة 43: رسائل الأخطاء — السهلة)
- **trying to access beyond the limits of a list (محاولة الوصول إلى ما وراء حدود قائمة)**:

```python
test = [1,2,3]
test[4]
```

  - ← `IndexError`

- **trying to convert an inappropriate type (محاولة تحويل نوع غير مناسب)**:

```python
int(test)
```

  - ← `TypeError`

- **referencing a non-existent variable (الإشارة إلى متغيّر غير موجود)**:

```python
a
```

  - ← `NameError`

- **mixing data types without appropriate coercion (الخلط بين أنواع البيانات دون تحويل مناسب)**:

```python
'3'/4
```

  - ← `TypeError`

- **forgetting to close parenthesis, quotation, etc. (نسيان إغلاق قوس أو علامة اقتباس)**:

```python
a = len([1,2,3]
print(a)
```

  - ← `SyntaxError`

**ملاحظة المترجم:** الشيفرة أعلاه ناقصة القوس بالعمد، وهذا هو مثال الخطأ الذي تعرضه الشريحة نفسها، فلم أُكمله.

## Slide 44: **logic errors – hard** (الشريحة 44: الأخطاء المنطقية — الصعبة)
- **think before writing new code (فكّر قبل أن تكتب شيفرة جديدة)**.
- **draw pictures, take a break (ارسم صورًا، وخذ استراحة)**.
- اشرح الشيفرة:
  - لشخص آخر.
  - أو لـ **a rubber ducky (بطة مطاطية)**.

## Slide 45: **debugging steps** (الشريحة 45: خطوات تصحيح الأخطاء)
- ادرس شيفرة البرنامج:
  - لا تسأل: ما الخطأ؟
  - اسأل: كيف وصلت إلى هذه النتيجة غير المتوقّعة؟
  - هل هو جزء من **family (عائلة)** من الأخطاء؟
- **the scientific method (المنهج العلمي)**:
  - ادرس البيانات المتاحة.
  - **form hypothesis (صُغ فرضية)**.
  - نفّذ **repeatable experiments (تجارب قابلة للتكرار)**.
  - اختر أبسط مدخل للاختبار به.

## Slide 46: **print statements** (الشريحة 46: تعليمة print)
- طريقة جيدة لاختبار الفرضية.
- متى نطبع؟
  - عند دخول الدالة.
  - **parameters (المعاملات)**.
  - نتائج الدالة.
- استخدم **bisection method (طريقة التنصيف)**:
  - ضع `print` في منتصف الشيفرة.
  - قرّر أين قد يكون الخطأ بحسب القيم.

## Slide 47: **MIT OpenCourseWare** (الشريحة 47: MIT OpenCourseWare)

شريحة الختام: شعار MIT OpenCourseWare مع الروابط الرسمية:

- <https://ocw.mit.edu>
- 6.100L Introduction to Computer Science and Programming Using Python — Fall 2022
- للاستفسار عن كيفية الاستشهاد بهذه المواد أو عن شروط الاستخدام، زر <https://ocw.mit.edu/terms>
