---
book: mit-6100l
chapter: lecture-08
slug: notes
lang: ar
title: "المحاضرة 8: الدوال ككائنات (Functions as Objects)"
---

# Functions as objects (المحاضرة 8: الدوال ككائنات)

## Sources, attribution and license (المصادر والنسبة والترخيص)

المادة الأصلية: **آنا بيل (Ana Bell)**، **MIT OpenCourseWare (MIT OCW)**، معهد ماساتشوستس للتكنولوجيا، مقرر **6.100L: مقدمة في علوم الحاسوب والبرمجة باستخدام Python**، **خريف 2022 (Fall 2022)**.

- [صفحة المحاضرة الرسمية](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-8-functions-as-objects/).
- [صفحة الشرائح الرسمية](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec08_pdf/).
- [ملف الشرائح الأصلي، PDF](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec08.pdf).
- [ملف شيفرة المحاضرة الأصلي](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec08_code.py).
- [تفريغ المحاضرة على OCW](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec08/) (النسخة الإنجليزية الرسمية).

هذه ترجمة وتكييف عربي غير رسمي وفق [رخصة CC BY-NC-SA 4.0: النسبة–غير التجاري–المشاركة بالمثل](https://creativecommons.org/licenses/by-nc-sa/4.0/)، ولا تعني اعتمادًا أو تأييدًا من MIT أو MIT OCW. [شروط الاستخدام والاستشهاد](https://ocw.mit.edu/terms/).

**منهج الترجمة:** لكل صفحة في ملف الشرائح عنوان مستقل ورقم مطابق. شرائح «الابتعاد» (**zooming out**) وشرائح تتبّع الـ **scope (النطاق)** تتكرّر فيها الشيفرة نفسها مع جدول جديد من أسماء الكائنات وقيمها؛ نُقلت كل شريحة على حدة مع جدولها، لأن معنى الشريحة هو الجدول لا الشيفرة. الشيفرة والشفرة الوهمية محفوظة بالإنجليزية، ولم تُترجَم أسماء الدوال ولا الكلمات المفتاحية ولا أسماء المتغيّرات. ولم تُضمَّن صور أو صفحات من ملف PDF.

## Slide 1: **Functions as objects** (الشريحة 1: الدوال ككائنات)

نزّل الشرائح وملفات `.py` لمتابعة الشرح.

6.100L، المحاضرة 8 — آنا بيل (Ana Bell).

## Slide 2: **Function from last lecture** (الشريحة 2: الدالة من المحاضرة السابقة)

```python
def is_even( i ):
    """
    Input: i, a positive int

    Returns True if i is even and False otherwise
    """
    return i%2 == 0
```

- الدالة تُرجِع دائمًا قيمة.

## Slide 3: **What if there is no return keyword** (الشريحة 3: ماذا لو لم تكن هناك الكلمة المفتاحية `return`؟)

```python
def is_even( i ):
    """
    Input: i, a positive int

    Does not return anything
    """
    i%2 == 0
```

- بايثون تُرجِع القيمة `None` إذا لم يُعطَ أي `return`.
- تمثّل `None` **absence of a value (غياب القيمة)**.
- إذا استدعيتَها في **shell (صدفة)** فلا يُطبع شيء.
- لا يُولِّد ذلك **static semantic error (خطأً دلاليًّا ساكنًا)**.

## Slide 4: **Adding `return None` explicitly** (الشريحة 4: إضافة `return None` صراحةً)

```python
def is_even( i ):
    """
    Input: i, a positive int

    Does not return anything
    """
    i%2 == 0
    return None
```

## Slide 5: **You try it!** (الشريحة 5: جرّب بنفسك!)

ما الذي يُطبع إذا شغّلتَ هذه الشيفرة كملف؟

```python
def add(x,y):
    return x+y

def mult(x,y):
    print(x*y)

add(1,2)
print(add(2,3))
mult(3,4)
print(mult(4,5))
```

## Slide 6: **`return` vs. `print`** (الشريحة 6: `print` مقابل `return`)

| `print` | `return` |
| --- | --- |
| يمكن استعماله خارج الدوال. | لا معنى له إلا داخل دالة. |
| يمكن تنفيذ عبارات `print` كثيرة داخل الدالة. | يُنفَّذ واحد فقط من `return` داخل الدالة. |
| يمكن تنفيذ الشيفرة داخل الدالة بعد عبارة `print`. | الشيفرة داخل الدالة بعد عبارة `return` لا تُنفَّذ. |
| له قيمة مرتبطة به، تُخرَج إلى الـ **console (الطرفية)**. | له قيمة مرتبطة به، تُسلَّم إلى **calling function (الدالة المستدعِيَة)**. |
| تعبير `print` نفسه يُرجِع القيمة `None`. | — |

## Slide 7: **You try it! Fix the function** (الشريحة 7: جرّب بنفسك! — أصلح الدالة)

أصلح الشيفرة التي تحاول كتابة هذه الدالة:

```python
def is_triangular(n):
    """ n is an int > 0
    Returns True if n is triangular, i.e. equals a continued
    summation of natural numbers (1+2+3+...+k), False otherwise """
    total = 0
    for i in range(n):
        total += i
    if total == n:
        print(True)
    print(False)
```

## Slide 8: **Functions support modularity** (الشريحة 8: الدوال تدعم التعدُّد الوحداتي)

إليك **bisection square root method (طريقة الجذر التربيعي بالتنصيف)** بوصفها دالة:

```python
def bisection_root(x):
    # Initialize variables
    epsilon = 0.01
    low = 0
    high = x
    ans = (high + low)/2.0
    while abs(ans**2 - x) >= epsilon:
        # iterate
        if ans**2 < x:
            low = ans
        else:
            high = ans
        ans = (high + low)/2.0
    # print(ans, 'is close to the root of', x)
    return ans
```

## Slide 9: **Functions support modularity, continued** (الشريحة 9: الدوال تدعم التقسيم إلى وحدات، تابع)

ملاحظات الشريحة مربوطة بأسطر الشيفرة في الشريحة السابقة:

| الملاحظة في الشريحة | موضعها في الشيفرة |
| --- | --- |
| guess not close enough — التخمين ليس قريبًا كفاية | شرط `while abs(ans**2 - x) >= epsilon:` |
| update low or high, depends on guess too small or too large — حدّث `low` أو `high` حسب هل التخمين صغير جدًا أم كبير جدًا | الفرع `if ans**2 < x: low = ans` و`else: high = ans` |
| new value for guess — القيمة الجديدة للتخمين | `ans = (high + low)/2.0` داخل الحلقة |
| return result — إرجاع النتيجة | `return ans` |

نادِها بقيم مختلفة:

```python
print(bisection_root(4))

print(bisection_root(123))
```

اكتب دالة تستدعي هذه الدالة!

## Slide 10: **You try it!** (الشريحة 10: جرّب بنفسك!)

اكتب دالة تحقّق المواصفات التالية:

```python
def count_nums_with_sqrt_close_to (n, epsilon):
    """ n is an int > 2
    epsilon is a positive number < 1
    Returns how many integers have a square root within epsilon of n """
```

استعمل `bisection_root` التي كتبناها للحصول على **approximation (تقريب)** للجذر التربيعي لعدد صحيح.

مثلًا: `print(count_nums_with_sqrt_close_to(10, 0.1))` يطبع `4` لأن جذر كل هذه الأعداد الصحيحة على مسافة أقل من `0.1`:

- جذر `99` هو `9.949699401855469`
- جذر `100` هو `9.999847412109375`
- جذر `101` هو `10.049758911132812`
- جذر `102` هو `10.099456787109375`

## Slide 11: **Zooming out (نبتعد خطوة للخلف)**

البرنامج:

```python
def sum_odd(a, b):
    sum_of_odds = 0
    for i in range(a, b+1):
        if i%2 == 1:
            sum_of_odds += i
    return sum_of_odds

low = 2
high = 7
my_sum = sum_odd(low, high)
```

جدول **program scope (نطاق البرنامج)**:

| الاسم | القيمة | ملاحظة |
| --- | --- | --- |
| `sum_odd` | Some function code object — كائن دالة فيه شيفرة | مُعرَّفة بـ`def` |
| `low` | `2` | |
| `high` | `7` | |
| `my_sum` | — | بعد **one function call (استدعاء دالة واحدة)** |

## Slide 12: **Zooming out, continued (نبتعد خطوة للخلف، تابع)**

الشريحة نفسها، وجدول نطاق البرنامج فيه الآن اسمًا إضافيًّا بعد تنفيذ جسم الدالة:

| الاسم | القيمة | ملاحظة |
| --- | --- | --- |
| `sum_odd` | Some function code object | |
| `low` | `2` | |
| `high` | `7` | |
| `my_sum` | — | لم يُنفَّذ استدعاء بعد |

## Slide 13: **Zooming out, continued (نبتعد خطوة للخلف، تابع)**

الشريحة نفسها، وجدول نطاق البرنامج بعد اكتمال الاستدعاء:

| الاسم | القيمة | ملاحظة |
| --- | --- | --- |
| `sum_odd` | Some function code object | الصندوق الأسود |
| `low` | `2` | |
| `high` | `7` | |
| `my_sum` | `15` | |

## Slide 14: **Function scope** (الشريحة 14: نطاق الدالة)

شريحة فاصلة: ترقيم الشرائح من 11 إلى 13 يتبع ترتيب الصفحات في ملف PDF، وهذه الشريحة تعلن انتقال المحاضرة إلى فهم استدعاءات الدوال.

## Slide 15: **Understanding function calls** (الشريحة 15: فهم استدعاءات الدوال)

- كيف ينفّذ بايثون استدعاء دالة؟
- كيف يعرف بايثون أي قيمة مرتبطة باسم متغيّر؟
- ينشئ **new environment (بيئة جديدة)** مع كل استدعاء دالة!
- مثل **mini program (برنامج مصغّر)** عليه أن يُنجزه.
- يعمل هذا البرنامج المصغّر بعد إسناد **parameters (معاملاته)** إلى بعض **inputs (المدخلات)**.
- يؤدّي العمل، أي **body of the function (جسم الدالة)**.
- يُرجِع قيمة.
- تختفي البيئة بعد أن يُرجِع القيمة.

## Slide 16: **Environments** (الشريحة 16: البيئات)

- **global environment (البيئة العامة)**:
  - حيث يتفاعل المستخدم مع **Python interpreter (مفسّر بايثون)**.
  - حيث يبدأ البرنامج.
- استدعاء دالة يُنشئ بيئة جديدة (Frame / Scope).

## Slide 17: **Variable scope** (الشريحة 17: نطاق المتغيّرات)

- **formal parameters (المعاملات الصورية)** تُربط بقيمة **input parameters (معاملات المدخلات)**.
- الـ **scope (النطاق)** هو **mapping (خريطة)** من الأسماء إلى **objects (الكائنات)**:
  - يعرّف الـ **context (السياق)** الذي يُقيَّم فيه جسم الدالة.
  - قيم المتغيّرات تُعطى بـ**bindings of names (ارتباطات الأسماء)**.
- تعبيرات جسم الدالة تُقيَّم بالنسبة إلى هذا النطاق الجديد.

```python
def f( x ):
    x = x + 1
    print('in f(x): x =', x)
    return x

x = 3
y = f( x )
```

**ملاحظة المترجم:** في النصّ المستخرَج ظهر سطران متباعدان هما `xy = 3` و`z = f( y` `x )` بسبب انتقال الأعمدة في ملف PDF؛ والمقصود `x = 3` ثم `y = f( x )` كما هو واضح من الشرائح 18 إلى 24. اعتُمد التصحيح الظاهر من بقية الشرائح.

## Slide 18: **Variable scope: after evaluating `def`** (الشريحة 18: نطاق المتغيّرات — بعد تقييم `def`)

جدول **global scope (النطاق العام)**:

| الاسم | القيمة | ملاحظة |
| --- | --- | --- |
| `x` | — | لم يُسنَد بعد |
| `f` | Some function code object | كائن الدالة |

## Slide 19: **Variable scope: after the first assignment** (الشريحة 19: نطاق المتغيّرات — بعد تنفيذ أول إسناد)

جدول النطاق العام:

| الاسم | القيمة | ملاحظة |
| --- | --- | --- |
| `x` | `3` | |
| `f` | Some function code object | |

## Slide 20: **Variable scope: after `f` is invoked** (الشريحة 20: نطاق المتغيّرات — بعد استدعاء `f`)

الجداول صارت ثلاثة: النطاق العام، ونطاق جديد باسم `f scope`.

| النطاق | الاسم | القيمة | ملاحظة |
| --- | --- | --- | --- |
| Global scope | `x` | `3` | |
| Global scope | `f` | Some function code object | |
| f scope | `x` | `3` | المعامل الصوري مربوط بالمُدخل `3` |

## Slide 21: **Variable scope: after `f` is invoked, continued** (الشريحة 21: نطاق المتغيّرات — بعد استدعاء `f` مع المتغيّر `y`)

النطاق العام فيه `y = 3` بدلًا من `x = 3`، ونطاق `f` كما هو.

| النطاق | الاسم | القيمة |
| --- | --- | --- |
| Global scope | `y` | `3` |
| Global scope | `f` | Some function code object |
| f scope | `x` | `3` |

## Slide 22: **Variable scope: evaluating the body of `f`** (الشريحة 22: نطاق المتغيّرات — تقييم جسم `f` في نطاق `f`)

يُطبع `in f(x): x = 4`، واسم `x` في النطاق العام ما زال `3`.

| النطاق | الاسم | القيمة |
| --- | --- | --- |
| Global scope | `x` | `3` |
| Global scope | `f` | Some function code object |
| f scope | `x` | `4` |

## Slide 23: **Variable scope: during return** (الشريحة 23: نطاق المتغيّرات — أثناء `return`)

نفس جداول الشريحة 22، مع عبارة `returns 4` بجوار نطاق `f`.

## Slide 24: **Variable scope: after the second assignment** (الشريحة 24: نطاق المتغيّرات — بعد تنفيذ الإسناد الثاني)

نطاق `f` اختفى، وظهر اسم جديد في النطاق العام.

| النطاق | الاسم | القيمة |
| --- | --- | --- |
| Global scope | `x` | `3` |
| Global scope | `f` | Some function code object |
| Global scope | `z` | `4` |

## Slide 25: **Big idea** (الشريحة 25: الفكرة الكبرى)

عليك أن تعرف أي تعبيرٍ تنفّذه لتعرف في أي نطاقٍ أنت.

## Slide 26: **Another scope example** (الشريحة 26: مثال آخر على النطاق)

- داخل الدالة، يمكنك الوصول إلى متغيّر مُعرَّف في الخارج.
- داخل الدالة، لا يمكنك تعديل متغيّر مُعرَّف في الخارج. يمكن ذلك باستعمال المتغيّرات العامة `global`، لكن هذا غير مُستحسن.
- استعمل Python Tutor لتنفّذ هذه الأمثلة خطوة بخطوة!

```python
def f(y):
    x = 1
    x += 1
    print(x)

x = 5
f(x)
print(x)
```

المُخرَج: `2` ثم `5`.

```python
def g(y):
    print(x)
    print(x + 1)

x = 5
g(x)
print(x)
```

المُخرَج: `5` ثم `6` ثم `5`.

```python
def h(y):
    x += 1

x = 5
h(x)
print(x)
```

المُخرَج: **error (خطأ)**.

## Slide 27: **Functions as arguments** (الشريحة 27: الدوال كوسائط)

شريحة فاصلة تعلن موضوعًا جديدًا.

## Slide 28: **Higher order procedures** (الشريحة 28: الإجراءات من الرتبة العليا)

- **objects (الكائنات)** في بايثون لها **type (نوع)**: `int` و`float` و`str` و`Boolean` و`NoneType` و`function`.
- الـ objects يمكن أن تظهر في الطرف الأيمن (**RHS**) من **assignment (عبارة إسناد)**: تربط اسمًا بكائن.
- الـ objects يمكن استعمالها كـ **argument (وسيط)** لإجراء، ويمكن إرجاعها كقيمة من إجراء.
- الدوال **first class objects (كائنات من الفئة الأولى)** أيضًا:
  - تعامل الدوال معاملة الأنواع الأخرى بالضبط.
  - يمكن أن تكون الدوال وسائط لدالة أخرى.
  - يمكن أن تُرجِع دالة أخرى دوالًا كقيم.

## Slide 29: **Objects in a program** (الشريحة 29: الكائنات في البرنامج)

```python
def is_even(i):
    return i%2 == 0

r = 2
pi = 22/7
my_func = is_even
a = is_even(3)
b = my_func(4)
```

جدول الكائنات في النطاق العام:

| الاسم | ملاحظات | القيمة |
| --- | --- | --- |
| `is_even` | Some function code object — كائن دالة فيه شيفرة | |
| `my_func` | Some function code object — مرتبط بالكائن نفسه | |
| `r` | int object | `2` |
| `pi` | float object | `3.14285714` |
| `a` | | `False` |
| `b` | | `True` |

## Slide 30: **Big idea** (الشريحة 30: الفكرة الكبرى)

كل شيء في بايثون **object (كائن)**.

## Slide 31: **Function as a parameter** (الشريحة 31: دالة كمعامل)

```python
def calc(op, x, y):
    return op(x,y)

def add(a,b):
    return a+b

def div(a,b):
    if b != 0:
        return a/b
    print("Denominator was 0.")

print(calc(add, 2, 3))
```

## Slide 32: **Step through the code** (الشريحة 32: نفّذ الشيفرة خطوة بخطوة)

الشيفرة نفسها، ومعها جدول نطاق البرنامج:

| الاسم | ملاحظات |
| --- | --- |
| `calc` | Some function code object |
| `add` | Some function code object |
| `div` | Some function code object |
| `res` | — |

السطر المطلوب تنفيذه هو `res = calc(add, 2, 3)`.

## Slide 33: **Create `calc` scope** (الشريحة 33: أنشئ نطاق `calc`)

الشريحة نفسها، وجدول نطاق البرنامج كما هو، وقد ظهر نطاق جديد فارغ باسم `calc scope`.

## Slide 34: **Match formal params in `calc`** (الشريحة 34: طابِق المعاملات الصورية في `calc`)

| النطاق | الاسم | القيمة | ملاحظات |
| --- | --- | --- | --- |
| Program Scope | `calc` | — | Some function code object |
| Program Scope | `add` | — | Some function code object |
| Program Scope | `div` | — | Some function code object |
| Program Scope | `res` | — | |
| calc scope | `op` | `add` | Some function code object |
| calc scope | `x` | `2` | |
| calc scope | `y` | `3` | |

## Slide 35: **First line in `calc`** (الشريحة 35: السطر الأول والوحيد في `calc`)

الشريحة نفسها، بنفس جداول الشريحة 34، والموجَّه الآن على تنفيذ `return op(x,y)`.

## Slide 36: **Create scope of `add`** (الشريحة 36: أنشئ نطاق `add`)

الشريحة نفسها، بنفس جداول الشريحة 34، وقد ظهر نطاق ثالث باسم `add scope`.

## Slide 37: **Match formal params in `add`** (الشريحة 37: طابِق المعاملات الصورية في `add`)

| النطاق | الاسم | القيمة | ملاحظات |
| --- | --- | --- | --- |
| Program Scope | `calc` | — | Some function code object |
| Program Scope | `add` | — | Some function code object |
| Program Scope | `div` | — | Some function code object |
| Program Scope | `res` | — | |
| calc scope | `op` | `add` | Some function code object |
| calc scope | `x` | `2` | |
| calc scope | `y` | `3` | |
| add scope | `a` | `2` | |
| add scope | `b` | `3` | |

## Slide 38: **Execute line of `add`** (الشريحة 38: نفّذ سطر `add`)

الشريحة نفسها، بنفس جداول الشريحة 37، مع عبارة `returns 5` بجوار نطاق `add`.

## Slide 39: **Replace function call with return** (الشريحة 39: استبدل استدعاء الدالة بقيمة `return`)

الشريحة نفسها، ونطاق `add` اختفى من الجداول بعد انتهاء الدالة:

| النطاق | الاسم | القيمة | ملاحظات |
| --- | --- | --- | --- |
| Program Scope | `calc` | — | Some function code object |
| Program Scope | `add` | — | Some function code object |
| Program Scope | `div` | — | Some function code object |
| Program Scope | `res` | — | |
| calc scope | `op` | `add` | Some function code object |
| calc scope | `x` | `2` | |
| calc scope | `y` | `3` | |

## Slide 40: **Execute line of `calc`** (الشريحة 40: نفّذ سطر `calc`)

الشريحة نفسها، بنفس جداول الشريحة 39، مع عبارة `returns 5` بجوار نطاق `calc`.

## Slide 41: **Replace function call with return** (الشريحة 41: استبدل استدعاء الدالة بقيمة `return`)

الشريحة نفسها، وبقي جدول النطاق العام فقط:

| النطاق | الاسم | القيمة | ملاحظات |
| --- | --- | --- | --- |
| Program Scope | `calc` | — | Some function code object |
| Program Scope | `add` | — | Some function code object |
| Program Scope | `div` | — | Some function code object |
| Program Scope | `res` | `5` | |

## Slide 42: **You try it!** (الشريحة 42: جرّب بنفسك!)

نفّذ **similar trace (تتبّعًا مشابهًا)** لاستدعاء الدالة:

```python
def calc(op, x, y):
    return op(x,y)

def div(a,b):
    if b != 0:
        return a/b
    print("Denom was 0.")

res = calc(div,2,0)
```

ما قيمة `res`؟ وما الذي يُطبع؟

## Slide 43: **Another example: functions as params** (الشريحة 43: مثال آخر — الدوال كمعاملات)

```python
def func_a():
    print('inside func_a')

def func_b(y):
    print('inside func_b')
    return y

def func_c(f, z):
    print('inside func_c')
    return f(z)

print(func_a())

print(5 + func_b(2))

print(func_c(func_b, 3))
```

## Slide 44: **Functions as parameters** (الشريحة 44: الدوال كمعاملات — النطاق العام)

جدول النطاق العام:

| الاسم | ملاحظات |
| --- | --- |
| `func_a` | Some function code object |
| `func_b` | Some function code object |
| `func_c` | Some function code object |

## Slide 45: **Functions as parameters: `func_a` scope** (الشريحة 45: الدوال كمعاملات — نطاق `func_a`)

نفس جدول النطاق العام، وقد ظهر `func_a scope`، وأصبح في النطاق العام اسم جديد قيمته `None`.

**ملاحظة المترجم:** يبيّن النصّ أن تنفيذ `print(func_a())` ينشئ اسمًا في النطاق العام قيمته `None`؛ وهذا يوافق كون `func_a` لا تُرجِع شيئًا، فتُرجِع `None` ضمنًا.

## Slide 46: **Functions as parameters: completing the trace** (الشريحة 46: الدوال كمعاملات — إكمال تنفيذ `print(func_a())`)

الشريحة نفسها، بنفس جداول الشريحة 45.

## Slide 47: **Functions as parameters: `func_b` scope** (الشريحة 47: الدوال كمعاملات — نطاق `func_b`)

ظهر `func_b scope` بالمحتوى:

| النطاق | الاسم | القيمة |
| --- | --- | --- |
| func_b scope | `y` | `2` |

وبقي جدول النطاق العام كما في الشريحة 44 مع اسم إضافي قيمته `None`.

## Slide 48: **Functions as parameters: executing `func_b`** (الشريحة 48: الدوال كمعاملات — تنفيذ جسم `func_b`)

الشريحة نفسها، والاسم في النطاق العام صارت قيمته `7`، لأن `5 + func_b(2)` تُنتج `7`.

## Slide 49: **Functions as parameters: `func_b` returns** (الشريحة 49: الدوال كمعاملات — `func_b` تُرجِع)

عبارة `returns 2` بجوار نطاق `func_b` الذي صار:

| النطاق | الاسم | القيمة |
| --- | --- | --- |
| func_b scope | `y` | `2` |

## Slide 50: **Functions as parameters: completing the trace** (الشريحة 50: الدوال كمعاملات — إكمال السطر)

الشريحة نفسها، وجدول النطاق العام فيه `7`، وبقي `func_b scope` بقيمة `y = 2`.

## Slide 51: **Functions as parameters: `func_c` scope** (الشريحة 51: الدوال كمعاملات — نطاق `func_c`)

ظهر `func_c scope`:

| النطاق | الاسم | القيمة | ملاحظات |
| --- | --- | --- | --- |
| func_c scope | `f` | `func_b` | Some function code object |
| func_c scope | `z` | — | |

## Slide 52: **Functions as parameters: matching formal params** (الشريحة 52: الدوال كمعاملات — مطابقة المعاملات في `func_c`)

| النطاق | الاسم | القيمة | ملاحظات |
| --- | --- | --- | --- |
| func_c scope | `f` | `func_b` | Some function code object |
| func_c scope | `z` | `3` | |
| func_b scope | `y` | `3` | |

مع عبارة `returns 3` بجوار نطاق `func_b`.

## Slide 53: **Functions as parameters: executing `func_c`** (الشريحة 53: الدوال كمعاملات — تنفيذ جسم `func_c`)

جدول النطاق العام فيه `7` و`3`، ويظهر نطاقا `func_c` و`func_b`، مع عبارة `returns 3` بجوار نطاق `func_c`.

## Slide 54: **You try it!** (الشريحة 54: جرّب بنفسك!)

اكتب دالة تحقّق هذه المواصفات:

```python
def apply(criteria,n):
    """
    * criteria is a func that takes in a number and returns a bool
    * n is an int
    Returns how many ints from 0 to n (inclusive) match
    the criteria (i.e. return True when run with criteria)
    """
```

## Slide 55: **Summary** (الشريحة 55: الخلاصة)

- الدوال first class objects:
  - لها نوع.
  - يمكن إسنادها قيمة تُربط باسم.
  - يمكن استعمالها كوسيط لإجراء آخر.
  - يمكن إرجاعها كقيمة من إجراء آخر.
- يجب الحذر من الـ environments:
  - البرنامج الرئيسي يعمل في الـ global environment.
  - كل استدعاء دالة يحصل على بيئة مؤقتة جديدة.
- هذا يتيح إنشاء شيفرة موجزة وسهلة القراءة.

## Slide 56: **MIT OpenCourseWare** (الشريحة 56: MIT OpenCourseWare)

https://ocw.mit.edu

مقرر 6.100L: مقدمة في علوم الحاسوب والبرمجة باستخدام Python، خريف 2022.

للاطّلاع على كيفية الاستشهاد بهذه المواد أو على شروط الاستخدام: https://ocw.mit.edu/terms.
