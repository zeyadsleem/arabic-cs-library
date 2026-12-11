---
book: mit-6100l
chapter: lecture-03
slug: notes
lang: ar
title: "Lecture 3: Iteration (المحاضرة 3: شرائح التكرار كاملة)"
---

# Iteration (المحاضرة 3: شرائح التكرار)

## Sources, attribution and license (المصادر والنسبة والترخيص)

المادة الأصلية: **آنا بيل (Ana Bell)**، **MIT OpenCourseWare (MIT OCW)**، معهد ماساتشوستس للتكنولوجيا، مقرر **6.100L: مقدمة في علوم الحاسوب والبرمجة باستخدام Python**، **خريف 2022 (Fall 2022)**.

- [صفحة المحاضرة الرسمية](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-3-iteration/).
- [صفحة الشرائح الرسمية](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec03_pdf/).
- [ملف الشرائح الأصلي، PDF](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec03.pdf).
- [ملف شيفرة المحاضرة الأصلي](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec03_code.py).

هذه ترجمة وتكييف عربي غير رسمي وفق [رخصة CC BY-NC-SA 4.0: النسبة–غير التجاري–المشاركة بالمثل](https://creativecommons.org/licenses/by-nc-sa/4.0/)، ولا تعني اعتمادًا أو تأييدًا من MIT أو MIT OCW. [شروط الاستخدام والاستشهاد](https://ocw.mit.edu/terms/).

**منهج الترجمة:** لكل صفحة في ملف الشرائح عنوان مستقل ورقم مطابق، بما في ذلك شرائح البناء التدريجي المتكررة. نُقلت المخططات إلى نصوص وجداول تحافظ على تسلسلها وقيمها، ونُقلت التعليقات التوضيحية المرئية في PDF حتى حين لا تظهر في النص المستخرج. الشيفرة و**pseudocode (شبه الشيفرة)** محفوظتان بالإنجليزية. لم تُضمَّن صور أو صفحات PDF. صور Nintendo المستثناة من رخصة المصدر محذوفة صراحة في موضعيها.

## Slide 1: **Iteration** (الشريحة 1: التكرار)

**iteration (التكرار)**.

نزّل الشرائح وملفات `.py` للمتابعة.

6.100L، المحاضرة 3 — آنا بيل (Ana Bell).

## Slide 2: **Last lecture recap** (الشريحة 2: مراجعة المحاضرة السابقة)

- **strings (السلاسل النصية)** تقدم **data type (نوع بيانات)** جديدًا.
  - هي تسلسلات من **characters (المحارف)**، وأول محرف يقع عند **index (الفهرس)** `0`.
  - يمكن فهرستها واقتطاع **slices (شرائح)** منها.
- **input (الإدخال)**:
  - يتم باستخدام الأمر `input`.
  - كل ما يدخله المستخدم يُقرأ بوصفه كائن **string (سلسلة نصية)**!
- **output (الإخراج)**:
  - يتم باستخدام الأمر `print`.
  - لا تظهر في الـ **shell (الصدفة)** إلا **objects (الكائنات)** التي تُطبع في ملف شيفرة `.py`.
- **branching (التفريع)**:
  - تنفذ البرامج **code blocks (كتل الشيفرة)** عندما تكون الشروط صحيحة.
  - في بنية `if-elif-elif…`، يُنفَّذ الفرع الخاص بأول شرط قيمته `True`.
  - **indentation (المسافة البادئة)** مهمة في Python!

## Slide 3: **Branching recap** (الشريحة 3: مراجعة التفريع)

الأشكال الأربعة المعروضة:

```text
if <condition>:
    < code >
    < code >
    ...
```

```text
if <condition>:
    < code >
    < code >
    ...
else:
    < code >
    < code >
    ...
```

```text
if <condition>:
    < code >
    < code >
    ...
elif <condition>:
    < code >
    < code >
    ...
elif <condition>:
    < code >
    < code >
    ...
```

```text
if <condition>:
    < code >
    < code >
    ...
elif <condition>:
    < code >
    < code >
    ...
else:
    < code >
    < code >
    ...
```

- قيمة `<condition>` إما `True` أو `False`.
- قيّم أول كتلة شرطها المقابل `<condition>` يساوي `True`.
  - تبدأ الكتلة بتعليمة `if`.
- «Indentation matters in Python!» تُبرز الشريحة الكلمات المفتاحية والنقطتين `:` اللتين تبدآن الكتلة.

## Slide 4: **Lost in the woods, branching** (الشريحة 4: الغابة الضائعة والتفريع المتداخل)

- تخدعك **Lost Woods (الغابة الضائعة)** في Zelda.
- إذا واصلت الذهاب يمينًا، تبقى عالقًا في الموضع نفسه إلى الأبد.
- للخروج، جازف واذهب في الاتجاه المعاكس.

**حذف صريح لمادة طرف ثالث:** حُذفت صورة اللعبة المملوكة لـ Nintendo. يذكر المصدر: «© Nintendo. جميع الحقوق محفوظة. هذا المحتوى مستثنى من رخصة المشاع الإبداعي الخاصة بنا». [معلومات الاستخدام العادل في MIT OCW](https://ocw.mit.edu/help/faq-fair-use/).

**نص توضيحي مكافئ من المترجم:** تخيّل شخصية في ممر بين أشجار. يؤدي اختيار اليمين إلى عرض الممر نفسه مجددًا، بينما يؤدي اختيار اليسار إلى الخروج. تُمثّل الكتل المتداخلة محاولات متتالية، لكن كتابة عدد ثابت منها لا تغطي عددًا غير معلوم من المحاولات.

```text
if <exit right>:
    <set background to woods_background>
    if <exit right>:
        <set background to woods_background>
        if <exit right>:
            <set background to woods_background>
            and so on and on and on...
        else:
            <set background to exit_background>
    else:
        <set background to exit_background>
else:
    <set background to exit_background>
```

## Slide 5: **Lost in the woods, while loop** (الشريحة 5: الغابة الضائعة باستخدام حلقة)

- تخدعك Lost Woods في Zelda.
- إذا واصلت الذهاب يمينًا، تبقى عالقًا في الموضع نفسه إلى الأبد.
- للخروج، جازف واذهب في الاتجاه المعاكس.

**حذف صريح لمادة طرف ثالث:** حُذفت صورة Nintendo المتكررة. © Nintendo، جميع الحقوق محفوظة؛ الصورة مستثناة من رخصة المشاع الإبداعي للمصدر. [معلومات الاستخدام العادل](https://ocw.mit.edu/help/faq-fair-use/).

**نص توضيحي مكافئ من المترجم:** يظهر الممر نفسه ما دام المستخدم يختار اليمين. تسأل الحلقة عن الاتجاه من جديد في كل مرة، ثم تعرض مشهد الخروج حين لا يعود الاختيار يمينًا. بخلاف التفريع المتداخل في الشريحة السابقة، لا تتطلب هذه البنية كتابة كل محاولة منفردة.

```text
while <exit_right>:
    <set background to woods_background>
    <ask user which way to go>
<set background to exit_background>
```

## Slide 6: **while loops** (الشريحة 6: حلقات while)

(while LOOPS)

## Slide 7: **Binge all episodes of one show** (الشريحة 7: مشاهدة كل حلقات مسلسل واحد دفعة واحدة)

مخطط التدفق (Flowchart):

1. Netflix: ابدأ مشاهدة مسلسل جديد.
2. هل توجد حلقات أخرى لمشاهدتها؟
   - **نعم:** شغّل الحلقة التالية، ثم ارجع إلى السؤال نفسه.
   - **لا:** اقترح 3 مسلسلات أخرى مشابهة لهذا المسلسل.

## Slide 8: **Control flow: while loops** (الشريحة 8: تدفق التحكم — حلقات while)

```text
while <condition>:
    <code>
    <code>
    ...
```

- يُقيَّم `<condition>` إلى **boolean (قيمة منطقية)**.
- إذا كان `<condition>` يساوي `True`، نفّذ جميع الخطوات داخل كتلة شيفرة `while`.
- افحص `<condition>` مرة أخرى.
- كرر حتى يصبح `<condition>` مساويًا لـ `False`.
- إذا لم يصبح `<condition>` مساويًا لـ `False` أبدًا، تستمر الحلقة إلى الأبد!!

## Slide 9: **while loop example** (الشريحة 9: مثال لحلقة while)

أنت في الغابة الضائعة. هل تذهب يسارًا أم يمينًا؟ العرض النصي:

```text
You are in the Lost Forest.
************
************
  ☺
************
************
Go left or right?
```

مخطط الذاكرة: كان `where` مرتبطًا بـ `"right"`، ثم قُطع هذا الارتباط وأصبح مرتبطًا بـ `"left"`.

البرنامج:

```python
where = input("You're in the Lost Forest. Go left or right? ")
while where == "right":
    where = input("You're in the Lost Forest. Go left or right? ")
print("You got out of the Lost Forest!")
```

## Slide 10: **You try it!** (الشريحة 10: جرّب بنفسك!)

ما الذي يُطبع عندما تكتب `"RIGHT"`؟

```python
where = input("Go left or right? ")
while where == "right":
    where = input("Go left or right? ")
print("You got out!")
```

## Slide 11: **while loop example, continued** (الشريحة 11: مثال لحلقة while)

```python
n = int(input("Enter a non-negative integer: "))
while n > 0:
    print('x')
    n = n-1
```

مخطط الذاكرة: يُزال ارتباط `n` بالقيمة `4`، ويُعاد ربطه بالتتابع بالقيم `3`، ثم `2`، ثم `1`، ثم `0`.

## Slide 12: **while loop example, continued** (الشريحة 12: مثال لحلقة while)

```python
n = int(input("Enter a non-negative integer: "))
while n > 0:
    print('x')
    n = n-1
```

التعليق المرئي في الشريحة يشطب السطر الأخير `n = n-1` ويسأل: **ماذا يحدث من دون هذا السطر الأخير؟ جرّب ذلك!**

للإنهاء:

- اضغط `CTRL-c` أو `CMD-c` في الـ shell.
- انقر المربع الأحمر في الـ shell.

## Slide 13: **You try it!** (الشريحة 13: جرّب بنفسك!)

شغّل هذه الشيفرة وأوقف الـ **infinite loop (الحلقة اللانهائية)** في الـ **IDE (بيئة التطوير المتكاملة)** لديك.

```python
while True:
     print("noooooo")
```

## Slide 14: **Big idea** (الشريحة 14: الفكرة الكبرى)

**يمكن للـ while loops تكرار الشيفرة داخلها إلى أجل غير مسمّى!**

تحتاج أحيانًا إلى تدخلك لإنهاء البرنامج.

## Slide 15: **You try it!** (الشريحة 15: جرّب بنفسك!)

- وسّع هذه الشيفرة لتعرض وجهًا حزينًا عندما يدخل المستخدم حلقة `while` أكثر من مرتين.
- تلميح: استخدم متغيرًا بوصفه **counter (عدّادًا)**.

```python
where = input("Go left or right? ")
while where == "right":
      where = input("Go left or right? ")
print("You got out!")
```

## Slide 16: **Control flow: while loops, continued** (الشريحة 16: تدفق التحكم — حلقات while)

مرّ بالتكرار على الأعداد في **sequence (تسلسل)**.

```python
n = 0
while n < 5:
    print(n)
    n = n+1
```

التعليقات التوضيحية في الشريحة:

- اضبط الـ **loop variable (متغير الحلقة)** خارج الـ while loop: `n = 0`.
- اختبر الـ loop variable في الشرط: `n < 5`.
- زِد الـ loop variable داخل الـ while loop: `n = n+1`.
- `n = n+1` مكافئة لـ `n += 1`.

## Slide 17: **A common pattern** (الشريحة 17: نمط شائع)

- احسب `4!`، أي **factorial (مضروب)** العدد 4.
- `i` هو الـ loop variable لدينا.
- يتتبع `factorial` حاصل الضرب.

```python
x = 4
i = 1
factorial = 1
while i <= x:
    factorial *= i
    i += 1
print(f'{x} factorial is {factorial}')
```

التعليقات التوضيحية في الشريحة:

- اضبط الـ loop variable خارج الـ while loop.
- هيّئ حاصل ضرب المضروب بالقيمة `1`.
- اختبر الـ loop variable في الشرط.
- احتفظ بـ**running product (حاصل ضرب تراكمي)**: `factorial *= i` مكافئة لـ `factorial = factorial*i`.
- زِد الـ loop variable داخل الـ while loop: `i += 1` مكافئة لـ `i = i+1`.
- رابط Python Tutor (Python Tutor LINK) في الشريحة الأصلية.

## Slide 18: **for loops** (الشريحة 18: حلقات for)

(for LOOPS)

## Slide 19: **Are you still watching?** (الشريحة 19: هل ما زلت تشاهد؟)

Netflix حين يغلبك النعاس: لا يشغّل سوى 4 حلقات إذا لم تكن منتبهًا.

مخطط التدفق:

1. توجد 4 حلقات في التسلسل.
2. إذا **بقيت حلقات أخرى في التسلسل**: شغّل الحلقة التالية، ثم ارجع لفحص التسلسل.
3. إذا **مررت بجميع الحلقات في التسلسل**: يوقف المشاهدة.

## Slide 20: **Control flow: while and for loops** (الشريحة 20: تدفق التحكم — حلقات while وfor)

مرّ بالتكرار على الأعداد في تسلسل.

```python
# very verbose with while loop
n = 0
while n < 5:
    print(n)
    n = n+1
```

```python
# shortcut with for loop
for n in range(5):
    print(n)
```

معنى التعليقين: الصياغة مطوّلة جدًا بحلقة `while`، ومختصرة بحلقة `for`.

## Slide 21: **Structure of for loops** (الشريحة 21: بنية حلقات for)

```text
for <variable> in <sequence of values>:
    <code>
    ...
```

- في كل مرور في الحلقة، يأخذ `<variable>` قيمة.
- في المرة الأولى، يكون `<variable>` هو أول قيمة في التسلسل.
- في المرة التالية، يحصل `<variable>` على القيمة الثانية.
- وهكذا، حتى تنفد القيم التي يأخذها `<variable>`.

## Slide 22: **A common sequence of values** (الشريحة 22: تسلسل شائع من القيم)

```text
for <variable> in range(<some_num>):
    <code>
    <code>
    ...
```

```python
for n in range(5):
    print(n)
```

التعليق التوضيحي في الشريحة: التسلسل هو `0`، ثم `1`، ثم `2`، ثم `3`، ثم `4`.

- في كل مرور في الحلقة، يأخذ `<variable>` قيمة.
- في المرة الأولى، يبدأ `<variable>` عند `0`.
- في المرة التالية، يحصل `<variable>` على القيمة `1`.
- بعد ذلك، يحصل `<variable>` على القيمة `2`.
- …
- وهكذا، حتى يحصل `<variable>` على `some_num -1`.

## Slide 23: **A common sequence of values, continued** (الشريحة 23: تسلسل شائع من القيم)

```text
for <variable> in range(<some_num>):
    <code>
    <code>
    ...
```

```python
for n in range(5):
    print(n)
```

مخطط الذاكرة الإضافي: يُقطع ارتباط `n` بالقيمة السابقة ويُعاد ربطه بالقيم بالترتيب `0`، ثم `1`، ثم `2`، ثم `3`، ثم `4`.

- في كل مرور في الحلقة، يأخذ `<variable>` قيمة.
- في المرة الأولى، يبدأ `<variable>` عند `0`.
- في المرة التالية، يحصل `<variable>` على القيمة `1`.
- بعد ذلك، يحصل `<variable>` على القيمة `2`.
- …
- وهكذا، حتى يحصل `<variable>` على `some_num -1`.

## Slide 24: **range** (الشريحة 24: range)

- تولّد تسلسلًا من **ints (الأعداد الصحيحة)** وفق نمط.
- `range(start, stop, step)`:
  - `start`: أول عدد صحيح يُولَّد.
  - `stop`: يتحكم في آخر عدد صحيح يُولَّد؛ نصل إلى هذا العدد **دون تضمينه**.
  - `step`: تُستخدم لتوليد العدد الصحيح التالي في التسلسل.
- تشبه كثيرًا ما رأيناه في الـ **slicing (التقطيع)**.
- غالبًا ما نحذف `start` و`step`.
  - مثلًا، `for i in range(4):`:
    - القيمة الافتراضية لـ `start` هي `0`.
    - القيمة الافتراضية لـ `step` هي `1`.
  - مثلًا، `for i in range(3,5):`:
    - القيمة الافتراضية لـ `step` هي `1`.

## Slide 25: **You try it!** (الشريحة 25: جرّب بنفسك!)

ماذا تطبع هذه المقاطع؟

```python
for i in range(1,4,1):
       print(i)
```

```python
for j in range(1,4,2):
       print(j*2)
```

```python
for me in range(4,0,-1):
       print("$"*me)
```

## Slide 26: **Running sum** (الشريحة 26: المجموع التراكمي)

- `mysum` متغير لتخزين الـ **running sum (المجموع التراكمي)**.
- تجعل `range(10)` قيمة `i` تساوي `0`، ثم `1`، ثم `2`، ثم … ثم `9`.

```python
mysum = 0
for i in range(10):
    mysum += i
print(mysum)
```

| الاسم في مخطط الذاكرة | القيمة المرتبط بها |
| --- | --- |
| `i` | `0` |
| `mysum` | `0` |

## Slide 27: **Running sum, continued** (الشريحة 27: المجموع التراكمي)

- `mysum` متغير لتخزين الـ running sum.
- تجعل `range(10)` قيمة `i` تساوي `0`، ثم `1`، ثم `2`، ثم … ثم `9`.

```python
mysum = 0
for i in range(10):
    mysum += i
print(mysum)
```

| الاسم في مخطط الذاكرة | القيم المعروضة | الارتباط الحالي |
| --- | --- | --- |
| `i` | `0`، `1` | `1` |
| `mysum` | `0`، `1` | `1` |

## Slide 28: **Running sum, continued** (الشريحة 28: المجموع التراكمي)

- `mysum` متغير لتخزين الـ running sum.
- تجعل `range(10)` قيمة `i` تساوي `0`، ثم `1`، ثم `2`، ثم … ثم `9`.

```python
mysum = 0
for i in range(10):
    mysum += i
print(mysum)
```

| الاسم في مخطط الذاكرة | القيم المعروضة | الارتباط الحالي |
| --- | --- | --- |
| `i` | `0`، `1`، `2` | `2` |
| `mysum` | `1`، `3` | `3` |

## Slide 29: **Running sum, continued** (الشريحة 29: المجموع التراكمي)

- `mysum` متغير لتخزين الـ running sum.
- تجعل `range(10)` قيمة `i` تساوي `0`، ثم `1`، ثم `2`، ثم … ثم `9`.

```python
mysum = 0
for i in range(10):
    mysum += i
print(mysum)
```

| الاسم في مخطط الذاكرة | القيم المعروضة | الارتباط الحالي |
| --- | --- | --- |
| `i` | `0`، `1`، `2`، `3` | `3` |
| `mysum` | `3`، `6` | `6` |

## Slide 30: **Running sum, continued** (الشريحة 30: المجموع التراكمي)

- `mysum` متغير لتخزين الـ running sum.
- تجعل `range(10)` قيمة `i` تساوي `0`، ثم `1`، ثم `2`، ثم … ثم `9`.

```python
mysum = 0
for i in range(10):
    mysum += i
print(mysum)
```

| الاسم في مخطط الذاكرة | القيم المعروضة | الارتباط الحالي |
| --- | --- | --- |
| `i` | `0`، `1`، `2`، `3`، …، `9` | `9` |
| `mysum` | `36`، `45` | `45` |

## Slide 31: **You try it!** (الشريحة 31: جرّب بنفسك!)

- أصلح هذه الشيفرة لتستخدم المتغيرين `start` و`end` في النطاق، وتحصل على مجموع القيم بينهما بما يشمل الطرفين.
- مثلًا، إذا كان `start=3` و`end=5`، فينبغي أن يكون المجموع `12`.

```python
mysum = 0
start = ??
end = ??
for i in range(start, end):
       mysum += i
print(mysum)
```

## Slide 32: **for loops and range** (الشريحة 32: حلقات for وrange)

حساب المضروب باستخدام حلقة `while`، وقد رأيناه بالفعل، وباستخدام حلقة `for`.

```python
x = 4
i = 1
factorial = 1
while i <= x:
    factorial *= i
    i += 1
print(f'{x} factorial is {factorial}’)
```

```python
x = 4
factorial = 1
for i in range(1, x+1, 1):
    factorial *= i
print(f'{x} factorial is {factorial}')
```

**ملاحظة المترجم:** حُفظت علامة الاقتباس المنحنية `’` في نهاية سلسلة المثال الأول كما تظهر في الشريحة الأصلية؛ ليست علامة إغلاق صحيحة في Python. يستخدم ملف الشيفرة الأصلي علامة اقتباس مستقيمة، كما في النسخة الحرفية المرفقة بصفحة التمارين.

## Slide 33: **Big idea** (الشريحة 33: الفكرة الكبرى)

**لا تتكرر الـ for loops إلا بقدر طول التسلسل.**

يأخذ الـ loop variable هذه القيم بالترتيب.

## Slide 34: **Summary** (الشريحة 34: ملخص)

- **looping mechanisms (آليات التكرار)**:
  - while وfor loops.
  - تناولنا الكثير من **syntax (قواعد الصياغة)** اليوم؛ احرص على الكثير من التدريب!
- while loops:
  - تتكرر ما دام الشرط صحيحًا.
  - يجب التأكد من عدم الدخول في حلقة لانهائية.
- for loops:
  - يمكنها المرور على نطاقات من الأعداد.
  - يمكنها المرور على عناصر سلسلة نصية.
  - سنرى قريبًا أشياء أخرى كثيرة يسهل المرور عليها بالتكرار.

## Slide 35: **MIT OpenCourseWare** (الشريحة 35: بيانات MIT OpenCourseWare)

MIT OpenCourseWare — https://ocw.mit.edu

6.100L: مقدمة في علوم الحاسوب والبرمجة باستخدام Python.

خريف 2022.

للحصول على معلومات عن الاستشهاد بهذه المواد أو شروط استخدامها، تفضل بزيارة https://ocw.mit.edu/terms.
