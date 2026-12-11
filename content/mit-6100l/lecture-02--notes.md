---
book: mit-6100l
chapter: lecture-02
slug: notes
lang: ar
title: "Lecture 2: Strings, input/output, and branching (المحاضرة 2: شرائح السلاسل النصية والإدخال/الإخراج والتفريع كاملة)"
---

# Strings, input/output, and branching (المحاضرة 2: السلاسل النصية والإدخال/الإخراج والتفريع)

## Sources, attribution and license (المصادر والنسبة والترخيص)

المادة الأصلية: **آنا بيل (Ana Bell)**، **MIT OpenCourseWare (MIT OCW)**، معهد ماساتشوستس للتكنولوجيا، مقرر **6.100L: مقدمة في علوم الحاسوب والبرمجة باستخدام Python**، **خريف 2022 (Fall 2022)**.

- [صفحة المحاضرة الرسمية](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-2-strings-inputoutput-branching/).
- [صفحة الشرائح الرسمية](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec02_pdf/).
- [ملف الشرائح الأصلي، PDF](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec02.pdf).
- [ملف شيفرة المحاضرة الأصلي](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec02_code.py).

هذه ترجمة وتكييف عربي غير رسمي وفق [رخصة CC BY-NC-SA 4.0: النسبة–غير التجاري–المشاركة بالمثل](https://creativecommons.org/licenses/by-nc-sa/4.0/)، ولا تعني اعتمادًا أو تأييدًا من MIT أو MIT OCW. [شروط الاستخدام والاستشهاد](https://ocw.mit.edu/terms/).

**منهج الترجمة:** لكل صفحة في ملف الشرائح عنوان مستقل ورقم مطابق، بما في ذلك الشرائح المتكرّرة التي تُبنى تدريجيًا (من 15 إلى 25). نُقلت الجداول والمخططات إلى نصوص وجداول تحافظ على تسلسلها وقيمها. الشيفرة و**pseudocode (شبه الشيفرة)** محفوظتان بالإنجليزية، وأسطر أوامر Python داخل الحصار مُترجمة. لم تُضمَّن صور أو صفحات PDF.

## Slide 1: **Strings, input/output, branching** (الشريحة 1: السلاسل النصية والإدخال/الإخراج والتفريع)

(STRINGS, INPUT/OUTPUT, and BRANCHING)

(نزّل الشرائح وملفات `.py` لمتابعة الشرح).

6.100L، المحاضرة 2 — آنا بيل (Ana Bell).

## Slide 2: **Review** (الشريحة 2: مراجعة)

- **objects (الكائنات)**:
  - الـ objects في الذاكرة لها أنواع.
  - الأنواع تخبر بايثون ما العمليات التي يمكنك إجراؤها على الـ objects.
  - الـ **expressions (التعابير)** تُقيَّم إلى قيمة واحدة، وتشمل objects وعمليات.
  - الـ **variables (المتغيّرات)** تربط الأسماء بالـ objects.
  - علامة `=` هي **assignment (إسناد)**، مثل `var = type(5*4)`:

```python
var = type(5*4)
```

النتيجة: `var` مربوطة بالقيمة `int`.

- **programs (البرامج)**:
  - البرامج لا تفعل إلا ما تأمرها به.
  - أسطر الشيفرة تُنفَّذ بالترتيب.
  - أسماء الـ variables الجيدة والتعليقات تساعدك على قراءة الشيفرة لاحقًا.

مثال المراجعة:

```python
pi = 3.14
radius = 2.2
area = pi*(radius**2)
radius = radius+1
```

| المتغيّر | القيمة |
|---|---|
| `pi` | 3.14 |
| `radius` | 2.2 |
| `radius` بعد إعادة الربط | 3.2 |
| `area` | 15.1976 |

## Slide 3: **Strings** (الشريحة 3: السلاسل النصية)

(STRINGS)

## Slide 4: **Strings, continued** (الشريحة 4: السلاسل النصية)

- تخيّل السلسلة `str` على أنها تسلسل من محارف **case sensitive (حسّاسة لحالة الأحرف)**:
  - حروف، ومحارف خاصة، ومسافات، وأرقام.
- تُحصر بين **quotation marks (علامتَي تنصيص)** مزدوجتين أو مفردتين.
  - يكفي أن تكون متّسقة في استخدام علامتَي التنصيص:

```python
a = "me"
z = 'you'
```

- يمكنك دمج strings وتكرارها:

```python
b = "myself"
c = a + b
d = a + " " + b
silly = a * 3
```

| المتغيّر | القيمة |
|---|---|
| `a` | "me" |
| `b` | "myself" |
| `c` | "memyself" |
| `d` | "me myself" |
| `silly` | "mememe" |

## Slide 5: **You try it!** (الشريحة 5: جرّب بنفسك!)

ما قيمتا `s1` و`s2`؟

```python
b = ":"
c = ")"
s1 = b + 2*c
```

```python
f = "a"
g = " b"
h = "3"
s2 = (f+g)*int(h)
```

## Slide 6: **String operations** (الشريحة 6: عمليات السلاسل النصية)

- الـ **function (الدالة)** `len()` تُستخدم لجلب طول السلسلة النصية بين الأقواس:

```python
s = "abc"
len(s)      # تُقيَّم إلى 3
chars = len(s)
```

## Slide 7: **Slicing to get a substring** (الشريحة 7: التقطيع (Slicing) للحصول على محرف واحد في سلسلة نصية)

- تُستخدم **square brackets (الأقواس المربّعة)** لإجراء **indexing (الفهرسة)** داخل السلسلة النصية للحصول على القيمة عند **index (فهرس/موضع)** معيّن:

```python
s = "abc"
```

| الفهرس | 0 | 1 | 2 |
|---|---|---|---|
| الفهرس الموجب | 0 | 1 | 2 |
| الفهرس السالب | -3 | -2 | -1 |

- الفهرسة تبدأ دائمًا عند 0.
- فهرس آخر عنصر هو `len(s) - 1` أي `-1`.

| التعبير | النتيجة |
|---|---|
| `s[0]` | يُقيَّم إلى `"a"` |
| `s[1]` | يُقيَّم إلى `"b"` |
| `s[2]` | يُقيَّم إلى `"c"` |
| `s[3]` | محاولة فهرسة خارج الحدود، خطأ |
| `s[-1]` | يُقيَّم إلى `"c"` |
| `s[-2]` | يُقيَّم إلى `"b"` |
| `s[-3]` | يُقيَّم إلى `"a"` |

## Slide 8: **Slicing to get a substring, continued** (الشريحة 8: التقطيع للحصول على سلسلة جزئية)

- يمكنك تقطيع السلاسل النصية باستخدام `[start:stop:step]`:
  - خذ المحارف من `start` حتى `stop - 1` ضمنًا.
  خُذ كل `step` من المحارف (taking every `step` characters).
- إذا أعطيت رقمين، أي `[start:stop]`، فإن `step = 1` بشكل افتراضي.
- إذا أعطيت رقمًا واحدًا، فأنت تعود إلى الفهرسة للحصول على المحرف عند موضع واحد (الشريحة السابقة).
- يمكنك أيضًا حذف الأرقام وترك نقطتين فقط (جرّب ذلك!).

## Slide 9: **Slicing examples** (الشريحة 9: أمثلة التقطيع)

- يمكنك تقطيع السلاسل النصية باستخدام `[start:stop:step]`.
- انظر إلى `step` أولًا:
  - قيمة موجبة تعني الاتجاه من اليسار إلى اليمين.
  - قيمة سالبة تعني الاتجاه من اليمين إلى اليسار.

```python
s = "abcdefgh"
```

| الفهرس الموجب | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| الفهرس السالب | -8 | -7 | -6 | -5 | -4 | -3 | -2 | -1 |

| التعبير | النتيجة |
|---|---|
| `s[3:6]` | يُقيَّم إلى `"def"`، أي ما يعادل `s[3:6:1]` |
| `s[3:6:2]` | يُقيَّم إلى `"df"` |
| `s[:]` | يُقيَّم إلى `"abcdefgh"`، أي ما يعادل `s[0:len(s):1]` |
| `s[::-1]` | يُقيَّم إلى `"hgfedcba"` |
| `s[4:1:-2]` | يُقيَّم إلى `"ec"` |

## Slide 10: **You try it!** (الشريحة 10: جرّب بنفسك!)

```python
s = "ABC d3f ghi"
s[3:len(s)-1]
s[4:0:-1]
s[6:3]
```

## Slide 11: **Immutable strings** (الشريحة 11: السلاسل النصية غير قابلة للتغيير)

- السلاسل النصية «غير قابلة للتغيير» — لا يمكن تعديلها.
- يمكنك إنشاء كائنات جديدة تكون نسخًا من الأصل.
- اسم المتغيّر لا يمكن أن يُربط إلا بكائن واحد:

```python
s = "car"
s[0] = 'b'
```

← يعطي خطأً.

```python
s = 'b'+s[1:len(s)]
```

← مسموح، و`s` مربوطة بكائن جديد.

| قبل | بعد |
|---|---|
| "car" | "bar" |

## Slide 12: **Big idea** (الشريحة 12: الفكرة الكبرى)

إن كنت تتساءل «ماذا يحدث لو…» فجرّبها في **console (وحدة الطرفية)**!

## Slide 13: **Input/output** (الشريحة 13: الإدخال/الإخراج)

(INPUT/OUTPUT)

## Slide 14: **Printing** (الشريحة 14: الطباعة)

- تُستخدم لإخراج الأشياء إلى الـ console.

```text
In [11]: 3+2
Out[11]: 5
```

- الأمر هو `print`:

```text
In [12]: print(3+2)
5
```

- طباعة كائنات كثيرة في الأمر نفسه:
  - افصل بين الكائنات بفواصل لطباعتها مفصولة بمسافات.
  - استخدم `+` لدمج strings معًا وطباعتها ككائن واحد.

```python
a = "the"
b = 3
c = "musketeers"
print(a, b, c)
print(a + str(b) + c)
```

## Slide 15: **Input** (الشريحة 15: الإدخال)

- `x = input(s)`:
  - يطبع قيمة السلسلة النصية `s`.
  - يكتب المستخدم شيئًا ويضغط Enter.
  - تُسنَد تلك القيمة إلى المتغيّر `x`.
- تُربط تلك القيمة بمتغيّر.

```python
text = input("Type anything: ")
print(5*text)
```

- مخرجات الـ **shell (الصدفة)** في هذه الشريحة:

```text
Type anything:
```

## Slide 16: **Input** (الشريحة 16: الإدخال (INPUT) — تُضاف كتابة المستخدم)

```python
text = input("Type anything: ")
print(5*text)
```

```text
Type anything: howdy
```

## Slide 17: **Input** (الشريحة 17: الإدخال (INPUT) — القيمة تُربط بالمتغيّر `text`)

- في الذاكرة:

```text
text
"howdy"
```

## Slide 18: **Input** (الشريحة 18: الإدخال)

```text
text
"howdy"
```

## Slide 19: **Input** (الشريحة 19: الإدخال)

```text
text
"howdy"
```

```text
Type anything: howdy
howdyhowdyhowdyhowdyhowdy
```

## Slide 20: **Input** (الشريحة 20: الإدخال (INPUT) — `input` يُعيد دائمًا نوع `str`)

- `input` يُعيد دائمًا **string (str)**، ويجب **casting (التحويل)** إذا كنت تعمل مع أعداد:

```python
num1 = input("Type a number: ")
print(5*num1)
num2 = int(input("Type a number: "))
print(5*num2)
```

```text
Type a number: 3
```

```text
num1
"3"
```

## Slide 21: **Input** (الشريحة 21: الإدخال (INPUT) — تكرار السلسلة)

```text
num1
"3"
```

```text
Type a number: 3
33333
```

- بما أن `num1` string، فإن `5*num1` يكرّرها خمس مرات.

## Slide 22: **Input** (الشريحة 22: الإدخال (INPUT) — الخطوة الثانية)

```text
Type a number: 3
```

## Slide 23: **Input** (الشريحة 23: الإدخال (INPUT) — المتغيّر `num2`)

```text
num1
"3"
num2
3
```

- `num2` عدد صحيح لأننا استخدمنا `int(...)`.

## Slide 24: **Input** (الشريحة 24: الإدخال (INPUT) — النتيجة)

```text
Type a number: 3
33333
Type a number: 3
15
```

## Slide 25: **You try it!** (الشريحة 25: جرّب بنفسك!)

- اكتب برنامجًا:
  - يطلب من المستخدم **verb (فعلًا)**.
  - يطبع «I can _ better than you» مع استبدال `_` بالفعل.
  - ثم يطبع الفعل خمس مرات متتالية مفصولة بمسافات.
- مثال: إذا أدخل المستخدم `run`، فيُطبع:

```text
I can run better than you!
run run run run run
```

## Slide 26: **An important algorithm** (الشريحة 26: خوارزمية مهمّة: طريقة نيوتن)

- تجد جذور **polynomial (متعدّد الحدود)**:

$$f(g, x) = g^3 - x = 0$$

- الـ algorithm تستخدم **successive approximation (التقريب المتتالي)**:

$$next\_guess = guess - \frac{f(guess)}{f'(guess)}$$

- شيفرة جزئية من الخوارزمية تأخذ المدخلات وتجد التخمين التالي:

```python
# Try Newton Raphson for cube root
x = int(input('What x to find the cube root of? '))
g = int(input('What guess to start with? '))
print('Current estimate cubed = ', g**3)
next_g = g - ((g**3 - x)/(3*g**2))
print('Next guess to try = ', next_g)
```

## Slide 27: **f-strings** (الشريحة 27: سلاسل f)

- متاحة منذ بايثون 3.6.
- محرف `f` يتبعه **formatted string literal (سلسلة نصية منسّقة)**.
- يقبل أي شيء يمكن أن يظهر في سلسلة نصية عادية.
- تُحاط التعبيرات بأقواس معقوفة `{ }`.
- التعبيرات داخل الأقواس المعقوفة تُقيَّم في **runtime (وقت التشغيل)**، وتُحوَّل تلقائيًا إلى strings، وتُدمج مع الـ string التي تسبقها:

```python
num = 3000
fraction = 1/3
print(num*fraction, 'is', fraction*100, '% of', num)
print(num*fraction, 'is', str(fraction*100) + '% of', num)
print(f'{num*fraction} is {fraction*100}% of {num}')
```

## Slide 28: **Big idea** (الشريحة 28: الفكرة الكبرى)

يمكن وضع التعابير في أي مكان، وبايثون تقيّمها!

## Slide 29: **Conditions for branching** (الشريحة 29: شروط التفريع)

(CONDITIONS for BRANCHING)

## Slide 30: **Binding variables and values** (الشريحة 30: ربط المتغيّرات بالقيم، واختبار المساواة)

- في علوم الحاسوب، هناك مفهومان مختلفان للتساوي:
  - الـ assignment.
  - **equality test (اختبار المساواة)**.

| الصيغة | المعنى |
|---|---|
| `variable = value` | غيّر القيمة المخزَّنة في المتغيّر إلى `value`. لا شيء لنا لنحلّه، الحاسوب فقط يفعل الفعل. |
| `some_expression == other_expression` | اختبار تساوٍ. لا يحدث ربط. يُستبدل التعبيران بالقيمتين والحاسوب يفرّق بينهما فقط. يستبدل السطر كله بـ `True` أو `False`. |

## Slide 31: **Comparison operators** (الشريحة 31: عوامل المقارنة)

- `i` و`j` أسماء متغيّرات.
- يمكن أن تكون من نوع `int` أو `float` أو سلاسل نصية، إلخ.
- المقارنات التالية تُقيَّم إلى **boolean (النوع البولياني)**.
- النوع البولياني له قيمتان فقط: `True` و`False`.

| العامل | المعنى |
|---|---|
| `i > j` | أكبر من |
| `i >= j` | أكبر من أو يساوي |
| `i < j` | أصغر من |
| `i <= j` | أصغر من أو يساوي |
| `i == j` | اختبار التساوي، `True` إذا كان `i` هو نفسه `j` |
| `i != j` | اختبار عدم التساوي، `True` إذا كان `i` ليس نفسه `j` |

## Slide 32: **Logical operators on bool** (الشريحة 32: العوامل المنطقية على `bool`)

- `a` و`b` أسماء متغيّرات (بقيم بوليانية).
- `not a` ← `True` إذا كان `a` هو `False`، و`False` إذا كان `a` هو `True`.
- `a and b` ← `True` إذا كان كلاهما `True`.
- `a or b` ← `True` إذا كان أحدهما أو كلاهما `True`.

| A | B | A and B | A or B |
|---|---|---|---|
| True | True | True | True |
| True | False | False | True |
| False | True | False | True |
| False | False | False | False |

## Slide 33: **Comparison example** (الشريحة 33: مثال على المقارنة)

```python
pset_time = 15
sleep_time = 8

print(sleep_time > pset_time)
derive = True
drink = False

both = drink and derive
print(both)
```

| المتغيّر | القيمة |
|---|---|
| `pset_time` | 15 |
| `sleep_time` | 8 |
| `derive` | True |
| `drink` | False |
| `both` | False |

## Slide 34: **You try it!** (الشريحة 34: جرّب بنفسك!)

- اكتب برنامجًا:
  - يحفظ عددًا سريًّا في متغيّر.
  - يطلب من المستخدم تخمينًا.
  - يطبع قيمة بوليانية `False` أو `True` حسب ما إذا كان التخمين يطابق العدد السري.

## Slide 35: **Why bool?** (الشريحة 35: لماذا `bool`؟)

- عندما نصل إلى **flow of control (تدفّق التحكم)**، أي التفريع إلى تعابير مختلفة حسب القيم، نحتاج طريقة لمعرفة ما إذا كان الشرط صحيحًا.
- مثال: إذا كان شيء ما صحيحًا، فافعل هذا، وإلا فافعل ذاك.

## Slide 36: **Interesting algorithms** (الشريحة 36: الخوارزميات الممتعة تنطوي على قرارات)

- الساعة منتصف الليل:
  - هل وصل بريد «طعام مجاني»؟ → انهبض واذهب تجلبه!
  - وإلا → نَم.

## Slide 37: **Branching flow chart** (الشريحة 37: مخطط التفريع)

- إذا كان اليمين خاليًا، فاذهب يمينًا.
- إذا كان اليمين مسدودًا والأمام خالًا، فاذهب يسارًا.
- إذا كان اليمين مسدودًا، فاذهب إلى الأمام.
- إذا كان اليمين والأمام واليسار مسدودة، فارجع للخلف.

## Slide 38: **Branching in Python** (الشريحة 38: التفريع في بايثون)

```text
if <condition>:
    <code>
    <code>
    ...
<rest of program>
```

- لـ`<condition>` قيمة `True` أو `False`.
- الـ **indentation (المسافة البادئة)** مهمة في بايثون!
- نفّذ الشيفرة داخل كتلة `if` إذا كان الشرط `True`.

## Slide 39: **Branching in Python, continued** (الشريحة 39: التفريع في بايثون — `else`)

```text
if <condition>:
    <code>
    <code>
    ...
else:
    <expression>
    <expression>
    ...
<rest of program>
```

- لـ`<condition>` قيمة `True` أو `False`.
- المسافة البادئة مهمة في بايثون!
- نفّذ الشيفرة داخل كتلة `if` عندما يكون الشرط `True`، أو الشيفرة داخل كتلة `else` عندما يكون الشرط `False`.

## Slide 40: **Branching in Python, elif** (الشريحة 40: التفريع في بايثون — `elif`)

```text
if <condition>:
    <code>
    <code>
    ...
<rest of program>

if <condition>:
    <code>
    <code>
    ...
else:
    <code>
    <code>
    ...
<rest of program>

if <condition>:
    <code>
    <code>
    ...
elif <condition>:
    <code>
    <code>
    ...
elif <condition>:
    <code>
    <code>
    ...
<rest of program>
```

- لـ`<condition>` قيمة `True` أو `False`.
- المسافة البادئة مهمة في بايثون!
- شغّل الكتلة الأولى التي يقابلها شرط قيمته `True`.

## Slide 41: **Branching in Python, else at the end** (الشريحة 41: التفريع في بايثون — `else` في النهاية)

```text
if <condition>:
    <code>
    <code>
    ...
elif <condition>:
    <code>
    <code>
    ...
else:
    <code>
    <code>
    ...
<rest of program>
```

- لـ`<condition>` قيمة `True` أو `False`.
- المسافة البادئة مهمة في بايثون!
- شغّل الكتلة الأولى التي يقابلها شرط قيمته `True`. وتُشغَّل كتلة `else` عندما لا يكون أي شرط `True`.

## Slide 42: **Branching example** (الشريحة 42: مثال على التفريع)

```python
pset_time = ???
sleep_time = ???

if (pset_time + sleep_time) > 24:
    print("impossible!")
elif (pset_time + sleep_time) >= 24:
    print("full schedule!")
else:
    leftover = abs(24-pset_time-sleep_time)
    print(leftover,"h of free time!")

print("end of day")
```

## Slide 43: **You try it!** (الشريحة 43: جرّب بنفسك!)

- البنية الدلالية تطابق البنية المرئية.
- صحّح هذه الشيفرة المعطوبة (تلميح: فيها مسافة بادئة خاطئة!):

```python
x = int(input("Enter a number for x: "))
y = int(input("Enter a different number for y: "))
if x == y:
print(x,"is the same as",y)
print("These are equal!")
```

## Slide 44: **Indentation and nested branching** (الشريحة 44: المسافة البادئة والتفريع المتداخل)

- المسافة البادئة مهمة في بايثون.
- هي الطريقة التي تدلّ بها على كتل الشيفرة.

```python
x = float(input("Enter a number for x: "))
y = float(input("Enter a number for y: "))
if x == y:
    print("x and y are equal")
    if y != 0:
        print("therefore, x / y is", x/y)
    else:
        print("thanks!")
elif x < y:
    print("x is smaller")
else:
    print("y is smaller")
```

- الشريحة تعرض هذا المقتطف نفسه ثلاث مرات، وبجانب كل فرع نتيجة الشرط المقابلة: `True`، ثم `False`، ثم `True`، مع القيم التي أدخلها المستخدم في كل مرة.

## Slide 45: **Big idea** (الشريحة 45: الفكرة الكبرى)

- التدريب يساعدك على بناء **mental model (نموذج ذهني)** لتتبّع الشيفرة.
- المسافة البادئة تقوم بجزء كبير من العمل نيابةً عنك!

## Slide 46: **You try it!** (الشريحة 46: جرّب بنفسك!)

- ماذا يطبع هذا الشيفرة مع:
  - `y = 2`
  - `y = 20`
  - `y = 11`
- وماذا لو تحوّل `if x <= y:` إلى `elif x <= y:`؟

```python
answer = ''
x = 11
if x == y:
    answer = answer + 'M'
if x >= y:
    answer = answer + 'i'
else:
    answer = answer + 'T'
print(answer)
```

## Slide 47: **You try it!** (الشريحة 47: جرّب بنفسك!)

- اكتب برنامجًا:
  - يحفظ عددًا سريًّا.
  - يطلب من المستخدم تخمينًا.
  - يطبع ما إذا كان التخمين أقل من اللازم، أو أكبر من اللازم، أو مساويًا للعدد السري.

## Slide 48: **Big idea** (الشريحة 48: الفكرة الكبرى)

- صحّح الأخطاء مبكرًا، وصحّحها كثيرًا.
- اكتب قليلًا واختبر قليلًا.
- لا تكتب برنامجًا كاملًا دفعة واحدة، فهذا يقدّم أخطاء كثيرة.
- استخدم **Python Tutor** لتنفّذ الشيفرة خطوة بخطوة عندما ترى شيئًا غير متوقّع!

## Slide 49: **Summary** (الشريحة 49: ملخص)

- السلاسل النصية (Strings) توفّر نوع بيانات جديدًا:
  - وهي تسلسلات من المحارف، أول محرف عند الفهرس 0.
  - ويمكن فهرستها وتقطيعها.
- الإدخال (Input):
  - يتم بالأمر `input`.
  - كل ما يدخله المستخدم يُقرأ على أنه كائن سلسلة نصية!
- الإخراج (Output):
  - يتم بالأمر `print`.
  - لا تظهر في الصدفة (Shell) إلا الكائنات التي تُطبع في ملف شيفرة `.py`.
- التفريع (Branching):
  - تنفّذ البرامج كتل الشيفرة عندما تكون الشروط صحيحة.
  - في بنية `if-elif-elif…`، يُنفَّذ أول شرط قيمته `True`.
  - المسافة البادئة مهمة في بايثون!

## Slide 50: **MIT OpenCourseWare** (الشريحة 50: بيانات MIT OpenCourseWare)

MIT OpenCourseWare — https://ocw.mit.edu

6.100L: مقدمة في علوم الحاسوب والبرمجة باستخدام Python.

خريف 2022.

للحصول على معلومات عن الاستشهاد بهذه المواد أو شروط استخدامها، تفضّل بزيارة https://ocw.mit.edu/terms.