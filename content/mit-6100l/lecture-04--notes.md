---
book: mit-6100l
chapter: lecture-04
slug: notes
lang: ar
title: "Lecture 4: Loops over strings, guess-and-check, binary (المحاضرة 4: شرائح التكرار على السلاسل والتخمين والبحث وشروح الثنائية كاملة)"
---

# Loops over strings, guess-and-check, binary (المحاضرة 4: التكرار على السلاسل النصية والتخمين والاختبار والبحث الثنائي)

## Sources, attribution and license (المصادر والنسبة والترخيص)

المادة الأصلية: **آنا بيل (Ana Bell)**، **MIT OpenCourseWare (MIT OCW)**، معهد ماساتشوستس للتكنولوجيا، مقرر **6.100L: مقدمة في علوم الحاسوب والبرمجة باستخدام Python**، **خريف 2022 (Fall 2022)**.

- [صفحة المحاضرة الرسمية](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-4-loops-over-strings-guess-and-check-binary/).
- [صفحة الشرائح الرسمية](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec04_pdf/).
- [ملف الشرائح الأصلي، PDF](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec04.pdf).
- [ملف شيفرة المحاضرة الأصلي](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec04_code.py).

هذه ترجمة وتكييف عربي غير رسمي وفق [رخصة CC BY-NC-SA 4.0: النسبة–غير التجاري–المشاركة بالمثل](https://creativecommons.org/licenses/by-nc-sa/4.0/)، ولا تعني اعتمادًا أو تأييدًا من MIT أو MIT OCW. [شروط الاستخدام والاستشهاد](https://ocw.mit.edu/terms/).

**منهج الترجمة:** لكل صفحة في ملف الشرائح عنوان مستقل ورقم مطابق. نُقلت الأشكال المتكرّرة إلى جداول تحافظ على تسلسلها. الشيفرة محفوظة بالإنجليزية. لم تُضمَّن صور أو صفحات PDF. الصورة في الشريحة 8 مستثناة صراحةً من رخصة المصدر (مصدرها غير معروف) فحُذفت مع الإشارة إلى موضعها.

## Slide 1: **Loops over strings, guess-and-check, binary numbers** (الشريحة 1: التكرار على السلاسل النصية، والتخمين والاختبار، والثنائية)

(LOOPS OVER STRINGS, GUESS-and-CHECK, BINARY)

(نزّل الشرائح وملفات `.py` لمتابعة الشرح).

6.100L، المحاضرة 4 — آنا بيل (Ana Bell).

## Slide 2: **Last time** (الشريحة 2: في المرة الماضية)

- **looping mechanisms (آليات التكرار)**:
  - **while loops (حلقات while)** و**for loops (حلقات for)**.
- while loops:
  - تكرّر ما دام الشرط صحيحًا.
  - يجب التأكد من عدم الدخول في **infinite loop (حلقة لانهائية)**.
- for loops:
  - يأخذ الـ **loop variable (متغيّر الحلقة)** القيم في تسلسل واحدًا تلو الآخر.
  - يمكنها المرور على **ranges of numbers (نطاقات من الأعداد)**.
  - ولسوف نرى قريبًا أشياء أخرى كثيرة يسهل المرور عليها بالتكرار.

## Slide 3: **break statement** (الشريحة 3: الأمر `break`)

- يخرج فورًا من أي حلقة هو فيها.
- يتخطّى بقية التعابير في كتلة الشيفرة.
- يخرج من **innermost loop (الحلقة الداخلية)** فقط!

```text
while <condition_1>:
    while <condition_2>:
        <expression_a>
        break
        <expression_b>
    <expression_c>
```

## Slide 4: **break statement, continued** (الشريحة 4: الأمر `break`)

```python
mysum = 0
for i in range(5, 11, 2):
    mysum += i
    if mysum == 5:
        break
    mysum += 1
print(mysum)
```

- ماذا يحدث في هذا البرنامج؟
- رابط Python Tutor.

## Slide 5: **You try it!** (الشريحة 5: جرّب بنفسك!)

- اكتب شيفرة تمرّر حلقة `for` على نطاق ما وتطبع كم عددًا زوجيًّا يوجد في ذلك النطاق. جرّب مع:
  - `range(5)`
  - `range(10)`
  - `range(2,9,3)`
  - `range(-4,6,2)`
  - `range(5,6)`

## Slide 6: **Strings and loops** (الشريحة 6: السلاسل النصية والتكرار)

- شيفرة للتحقق من وجود الحرف `i` أو `u` في سلسلة نصية.
- الطرق الثلاث تفعل الشيء نفسه:

```python
s = "demo loops - fruit loops"
for index in range(len(s)):
    if s[index] == 'i' or s[index] == 'u':
        print("There is an i or u")
```

```python
for char in s:
    if char == 'i' or char == 'u':
        print("There is an i or u")
```

```python
for char in s:
    if char in 'iu':
        print("There is an i or u")
```

## Slide 7: **Big idea** (الشريحة 7: الفكرة الكبرى)

تسلسل القيم في حلقة `for` ليس محدودًا بالأعداد.

## Slide 8: **Robot cheerleaders** (الشريحة 8: cheerleaders الروبوتات)

(ROBOT CHEERLEADERS)

**ملاحظة المترجم:** محتوى هذه الشريحة صورة مصدرها غير معروف وجميع الحقوق محفوظة، وهي مستثناة من رخصة CC الخاصة بالمصدر؛ لذلك حُذفت الصورة ولم تُستعَض عنها.

## Slide 9: **You try it!** (الشريحة 9: جرّب بنفسك!)

- افترض أنك أُعطيت سلسلة نصية من حروف صغيرة في المتغيّر `s`. عدّ كم **unique letter (حرفًا فريدًا)** يوجد في السلسلة. مثال: إذا كانت `s = "abca"` فتطبع شيفرتك 3.
- **تلميح:**
  - مرّ على كل محرف في `s`.
  - تتبَّع المحارف التي رأيتها في متغيّر سلسلة نصية.
  - أضف محارف من `s` إلى متغيّر `seen` إذا لم تكن موجودة بالفعل في ذلك المتغيّر.

## Slide 10: **Summary so far** (الشريحة 10: ملخص ما مرّ حتى الآن)

- الكائنات لها أنواع.
- التعابير تُقيَّم إلى قيمة واحدة، وتُربط باسم متغيّر.
- **branching (تفرّع)**: `if` و`else` و`elif`.
  - ينفّذ البرنامج مجموعة شيفرة أو مجموعة أخرى.
- looping mechanisms: while وfor loops.
  - تُنفَّذ الشيفرة تكرارًا ما دام شرط ما صحيحًا.
  - تُنفَّذ الشيفرة تكرارًا لكل القيم في تسلسل.

## Slide 11: **That is all you need to implement algorithms** (الشريحة 11: هذا كل ما تحتاجه لتنفيذ الخوارزميات)

(THAT IS ALL YOU NEED TO IMPLEMENT ALGORITHMS)

## Slide 12: **Guess-and-check** (الشريحة 12: التخمين والاختبار)

(GUESS-and-CHECK)

## Slide 13: **Guess-and-check, continued** (الشريحة 13: التخمين والاختبار)

- تُسمَّى العملية بـ**exhaustive enumeration (التعداد الشامل)**.
- ينطبق على مسألة يكون فيها:
  - بإمكانك تخمين قيمة للحل.
  - بإمكانك التحقق مما إذا كان الحل صحيحًا.
  - ويمكنك المواصلة في التخمين حتى:
    - تجد الحل، أو
    - تكون قد جرّبت كل القيم.

مخطّط الانسياب (Flowchart):

```text
        Initial guess
             ↓
    Is your guess correct?
        yes → done
        no  ↓
Choose the next guess  (Be systematic)
             ↓
      (back to guess)
```

## Slide 14: **Guess-and-check: square root** (الشريحة 14: التخمين والاختبار — الجذر التربيعي)

- الفكرة الأساسية:
  - معطى عدد صحيح، لنسمّه $x$، نريد أن نعرف إن كان هناك عدد صحيح آخر هو جذره التربيعي.
  - ابدأ بتخمين وتحقق إن كان الجواب الصحيح.
- القيم المفحوصة في المخطط: 0، 1، 2، 3، 4، 5، 6، 7، 8، 9، 10.

## Slide 15: **Guess-and-check: square root, continued** (الشريحة 15: التخمين والاختبار — الجذر التربيعي)

- الفكرة الأساسية نفسها:
  - ابدأ بتخمين وتحقق إن كان الجواب الصحيح.
  - لكي تكون **systematic (منهجيًّا)**، ابدأ بـ `guess = 0`، ثم 1، ثم 2، وهكذا.

## Slide 16: **Guess-and-check: square root, continued** (الشريحة 16: التخمين والاختبار — الجذر التربيعي)

- الفكرة الأساسية نفسها.
- إذا كان $x$ **perfect square (مربعًا كاملًا)**، فسنجد جذره في النهاية ويمكننا التوقف (انظر مربع التخمين).

- مثال في المخطط: $x = 16$، والتخمينات من 0 إلى 10.

## Slide 17: **Guess-and-check: square root, continued** (الشريحة 17: التخمين والاختبار — الجذر التربيعي)

- الفكرة الأساسية نفسها.
- **ولكن ماذا لو لم يكن $x$ مربعًا كاملًا؟**
  - نحتاج إلى معرفة متى نتوقف.
  - استخدم الـ **algebra (الجبر)**: إذا كان مربع التخمين أكبر من $x$، فيمكننا التوقف.

- مثال في المخطط: $x = 517$، والتخمينات من 0 إلى 10.

## Slide 18: **Guess-and-check: square root with while loop** (الشريحة 18: التخمين والاختبار — الجذر التربيعي بحلقة `while`)

```python
guess = 0
x = int(input("Enter an integer: "))
while guess**2 < x:
    guess = guess + 1
if guess**2 == x:
    print("Square root of", x, "is", guess)
else:
    print(x, "is not a perfect square")
```

## Slide 19: **guess-and-check: square root, continued** (الشريحة 19: التخمين والاختبار — الجذر التربيعي)

- هل يعمل هذا مع أي قيمة عددية صحيحة لـ $x$؟
- ماذا لو كان $x$ سالبًا؟
  - تنتهي حلقة `while` فورًا.
  - يمكن التحقق من وجود مدخل سالب ومعالجته بطريقة مختلفة.

- مثال في المخطط: $x = -2$، والتخمينات من -1 إلى 8.

## Slide 20: **Guess-and-check: square root with while loop, continued** (الشريحة 20: التخمين والاختبار — الجذر التربيعي بحلقة `while`)

```python
guess = 0
neg_flag = False
x = int(input("Enter a positive integer: "))
if x < 0:
    neg_flag = True
while guess**2 < x:
    guess = guess + 1
if guess**2 == x:
    print("Square root of", x, "is", guess)
else:
    print(x, "is not a perfect square")
if neg_flag:
    print("Just checking... did you mean", -x, "?")
```

## Slide 21: **Big idea** (الشريحة 21: الفكرة الكبرى)

التخمين والاختبار لا يستطيع اختبار عدد لا نهائي من القيم. **عليك التوقف عند نقطة ما!**

## Slide 22: **Guess-and-check compared: while loop** (الشريحة 22: مقارنة التخمين والاختبار)

| الخطوة | `while` loop | `for` loop |
|---|---|---|
| التخمين الأوّلي | Initial guess | — لا شيء هنا |
| هل تخمينك صحيح؟ | Is your guess correct? | Check if the guess is correct |
| اختر التخمين التالي (كن منهجيًّا) | Choose next guess (Be systematic) | Sequentially go through all possible guesses |
| — | لا | نعم |
| — | كسر الحلقة، انتهيت (Break the loop, you’re done) | مررت على كل القيم في التسلسل (Went through all vals in sequence) |
| — | — | لا يوجد حل (Did not find a solution) |
| — | — | ما زالت هناك قيم (Still more vals in sequence) |

## Slide 23: **You try it!** (الشريحة 23: جرّب بنفسك!)

- ضع عددًا كعدد سريّ (Secret Number).
- اكتب برنامجًا يمرّ على كل الأعداد من 1 إلى 10 ويطبع القيمة السريّة إذا كانت في هذا النطاق. إن لم يُعثر عليها فلا يطبع شيئًا.
- كيف يبدو البرنامج إن غيّرت الشرط إلى: إن لم يُعثر عليها، اطبع أنه لم يعثر عليها.

## Slide 24: **You try it!, continued** (الشريحة 24: جرّب بنفسك!)

- قارن بين الشيفرتين اللتين:
  - تضعان عددًا كعدد سريّ.
  - تمرّان على كل الأعداد من 1 إلى 10 وتطبعان القيمة السريّة إذا كانت في هذا النطاق.
- الأولى: إن لم يُعثر عليها لا يطبع شيئًا.
- الثانية: إن لم يُعثر عليها، يطبع أنه لم يعثر عليها.
- **الجواب:**

```python
secret = 7
found = False
for i in range(1,11):
    if i == secret:
        print("yes, it's", i)
    found = True
if not found:
    print("not found")
```

```python
secret = 7
for i in range(1,11):
    if i == secret:
        print("yes, it's", i)
```

## Slide 25: **Big idea** (الشريحة 25: الفكرة الكبرى)

يمكن استخدام **boolean values (قيم منطقية)** كـ**signals (إشارات)** إلى أن شيئًا قد حدث. ونسمّيها **boolean flags (أعلامًا منطقية)**.

## Slide 26: **while loop or for loop?** (الشريحة 26: `while` loop أم `for` loop؟)

- رأينا أن الشيفرة تبدو أنظف عند المرور على تسلسلات من القيم (أي باستخدام حلقة `for`).
  - لا تضبط الـ **iterant (العنصر المُكرَّر)** بنفسك كما في حلقة `while`.
  - احتمال إدخال أخطاء أقل.
- خذ مثالًا يستخدم حلقة `for` مع نطاق صريح من القيم.

## Slide 27: **Guess-and-check: cube root, positive cubes** (الشريحة 27: التخمين والاختبار — الجذر التكعيبي: مكعّبات موجبة)

```python
cube = int(input("Enter an integer: "))
for guess in range(cube+1):
    if guess**3 == cube:
        print("Cube root of", cube, "is", guess)
```

## Slide 28: **Guess-and-check: cube root, positive and negative cubes** (الشريحة 28: التخمين والاختبار — الجذر التكعيبي: مكعّبات موجبة وسالبة)

```python
cube = int(input("Enter an integer: "))
for guess in range(abs(cube)+1):
    if guess**3 == abs(cube):
        if cube < 0:
            guess = -guess
        print("Cube root of "+str(cube)+" is "+str(guess))
```

## Slide 29: **Guess-and-check: cube root, just a little faster** (الشريحة 29: التخمين والاختبار — الجذر التكعيبي: أسرع قليلًا)

```python
cube = int(input("Enter an integer: "))
for guess in range(abs(cube)+1):
    if guess**3 >= abs(cube):
        break
if guess**3 != abs(cube):
    print(cube, "is not a perfect cube")
else:
    if cube < 0:
        guess = -guess
    print("Cube root of "+str(cube)+" is "+str(guess))
```

## Slide 30: **Another example** (الشريحة 30: مثال آخر)

- تذكّر **word problems (مسائل الكلمات)** من طفولتك؟
- مثال:
  - أليزا وبن وسيندي يبيعون تذاكر لجمع تبرّعات.
  - بن يبيع عددًا أقل بـ 2 من أليزا.
  - سيندي تبيع ضعف ما تبيعه أليزا.
  - بيع الثلاثة 10 تذاكر في المجموع.
  - كم باعت أليزا؟
- يمكن حلّها جبريًّا، لكن يمكننا أيضًا استخدام التخمين والاختبار.

## Slide 31: **Guess-and-check with word problems** (الشريحة 31: التخمين والاختبار مع مسائل الكلمات)

```python
for alyssa in range(11):
    for ben in range(11):
        for cindy in range(11):
            total = (alyssa + ben + cindy == 10)
            two_less = (ben == alyssa-2)
            twice = (cindy == 2*alyssa)
            if total and two_less and twice:
                print(f"Alyssa sold {alyssa} tickets")
                print(f"Ben sold {ben} tickets")
                print(f"Cindy sold {cindy} tickets")
```

## Slide 32: **Example with bigger numbers** (الشريحة 32: مثال بأعداد أكبر)

- مع أعداد أكبر، يصبح تداخل الحلقات بطيئًا!
- مثال:
  - أليزا وبن وسيندي يبيعون تذاكر لجمع تبرّعات.
  - بن يبيع عددًا أقل بـ 20 من أليزا.
  - سيندي تبيع ضعف ما تبيعه أليزا.
  - بيع الثلاثة 1000 تذكرة في المجموع.
  - كم باعت أليزا؟
- الشيفرة السابقة لن تنتهي في وقت معقول.
- بدلًا من ذلك، مرّ على متغيّر واحد وكتّب المعادلات مباشرة.

## Slide 33: **More efficient solution** (الشريحة 33: حل أكثر كفاءة)

```python
for alyssa in range(1001):
    ben = max(alyssa - 20, 0)
    cindy = alyssa * 2
    if ben + cindy + alyssa == 1000:
        print("Alyssa sold " + str(alyssa) + " tickets")
        print("Ben sold " + str(ben) + " tickets")
        print("Cindy sold " + str(cindy) + " tickets")
```

## Slide 34: **Big idea** (الشريحة 34: الفكرة الكبرى)

يمكنك تطبيق الـ **computation (الحوسبة)** على مسائل كثيرة!

## Slide 35: **Binary numbers** (الشريحة 35: الأعداد الثنائية)

(BINARY NUMBERS)

## Slide 36: **Numbers in Python** (الشريحة 36: الأعداد في بايثون)

- `int`: **integers (أعداد صحيحة)**، مثل التي تعلّمتها في المدرسة الابتدائية.
- `float`: **floats (الأعداد ذات الفاصلة العائمة)**، مثل التي تعلّمتها في المرحلة الإعدادية.

## Slide 37: **Our motivation** (الشريحة 37: دافعنا — احتفظ بهذا في ذهنك للشرائح القليلة التالية)

```python
x = 0
for i in range(10):
    x += 0.1
print(x == 1)
print(x, '==', 10*0.1)
```

## Slide 38: **Big idea** (الشريحة 38: الفكرة الكبرى)

العمليات على بعض الـ **floats (الأعداد ذات الفاصلة العائمة)** تُدخل خطأً صغيرًا جدًّا. والخطأ الصغير قد يكون له أثر كبير إذا أُجريت العمليات مرات عديدة!

## Slide 39: **A closer look at floats** (الشريحة 39: نظرة أقرب على الأعداد العشرية)

- بايثون (وكل لغة برمجة أخرى) تستخدم **floating point (الفاصلة العائمة)** لتقريب الأعداد الحقيقية.
- مصطلح الـ floating point يشير إلى الطريقة التي تُخزَّن بها هذه الأعداد في الحاسوب.
- **approximation (التقريب)** لا يهم عادةً…
- **لكنه يهمّنا نحن!**
- لنرَ لماذا…

## Slide 40: **Floating point representation** (الشريحة 40: تمثيل الفاصلة العائمة)

- يعتمد على عتاد الحاسوب، لا على تنفيذ لغة البرمجة.
- أشياء أساسية يجب فهمها:
  - الأعداد (وكل شيء آخر) تُمثَّل كتسلسل من **bits (البتات)** — أي 0 أو 1.
  - حين نكتب الأعداد، تستخدم الرموز أساس 10.
  - و`0.1` يمثّل العدد الكسري $1/10$.
- هذا يسبّب **cognitive dissonance (تنافرًا معرفيًّا)** — وسيؤثّر في كيفية كتابة شيفرتنا.

## Slide 41: **Why binary? Hardware implementation** (الشريحة 41: لماذا الثنائية؟ — التنفيذ العتادي)

- سهلة التنفيذ في العتاد: ابنِ مكوّنات يمكن أن تكون في حالة واحدة من حالتين.
- عتاد الحاسوب مبنيّ حول طرق تستطيع تخزين المعلومات بكفاءة كـ 0 أو 1 وإجراء عمليات حسابية بهذا التمثيل.
  - الـ **voltage (الجهد)** «عالٍ» أو «منخفض».
  - الـ **magnetic spin (الدوران المغناطيسي)** «لأعلى» أو «لأسفل».
- مناسبة للعمليات الحسابية على الأعداد الصحيحة، لكن ماذا عن الـ floats؟

## Slide 42: **Binary numbers** (الشريحة 42: الأعداد الثنائية)

- التمثيل في الأساس 10 لعدد صحيح:
  - مجموع لقوى 10، مضروبة في أعداد صحيحة من 0 إلى 9.

$$1507 = 1\times10^3 + 5\times10^2 + 0\times10^1 + 7\times10^0 = 1000 + 500 + 7$$

- التمثيل الثنائي هو الفكرة نفسها في الأساس 2:
  - مجموع لقوى 2، مضروبة في أعداد صحيحة من 0 إلى 1.

$$1507_{10} = 1\times2^{10} + 1\times2^8 + 1\times2^7 + 1\times2^6 + 1\times2^5 + 1\times2^1 + 1\times2^0$$
$$= 1024 + 256 + 128 + 64 + 32 + 2 + 1$$
$$= 10111100011_2$$

## Slide 43: **Converting a decimal integer to binary** (الشريحة 43: تحويل عدد صحيح عشري إلى ثنائي)

- ندخل الأعداد بالنظام العشري، والحاسوب يحتاج إلى تحويلها إلى النظام الثنائي.
- خذ مثال $x = 19_{10} = 1\times2^4 + 0\times2^3 + 0\times2^2 + 1\times2^1 + 1\times2^0 = 10011_2$.
- إذا أخذنا باقي قسمة $x$ على 2، أي `x%2`، حصلت على **آخر بت ثنائي**.
- وإذا قسمنا $x$ قسمة صحيحة على 2، أي `x//2`، تحوّلت كل الـ bits إلى اليمين بمقدار واحد، أي **shift right (إزاحة يمينًا)**.
  - `x//2 = 1001_2`.
- واصل القسومات المتتالية؛ الآن يعطي الباقي البت التالي، وهكذا.
- لنحوّل إلى الصورة الثنائية.

## Slide 44: **Doing this in Python for positive numbers** (الشريحة 44: تنفيذ ذلك في بايثون للأعداد الموجبة)

```python
result = ''
if num == 0:
    result = '0'
while num > 0:
    result = str(num%2) + result
    num = num//2
```

- رابط Python Tutor.

## Slide 45: **Doing this in Python and handling negative numbers** (الشريحة 45: تنفيذ ذلك في بايثون مع معالجة الأعداد السالبة)

```python
if num < 0:
    is_neg = True
    num = abs(num)
else:
    is_neg = False

result = ''
if num == 0:
    result = '0'

while num > 0:
    result = str(num%2) + result
    num = num//2

if is_neg:
    result = '-' + result
```

## Slide 46: **Summary** (الشريحة 46: ملخص)

- الحلقات يمكنها المرور على أي تسلسل من القيم:
  - `range` للأعداد.
  - **string (سلسلة نصية)**.
- **guess and check (التخمين والاختبار)** يوفّر **algorithm (خوارزمية)** بسيطة لحل المسائل:
  - عندما تكون مجموعة الحلول المحتملة قابلة للتعداد، فإن الـ exhaustive enumeration مضمون أن ينجح (في النهاية).
- الـ binary numbers تساعدنا على فهم كيف تعمل الآلة:
  - التحويل إلى الثنائي سيساعدنا على فهم كيف تُخزَّن الأعداد العشرية.
  - وهذا مهم للخوارزمية التالية التي سنراها.

## Slide 47: **MIT OpenCourseWare** (الشريحة 47: بيانات MIT OpenCourseWare)

MIT OpenCourseWare — https://ocw.mit.edu

6.100L: مقدمة في علوم الحاسوب والبرمجة باستخدام Python.

خريف 2022.

للحصول على معلومات عن الاستشهاد بهذه المواد أو شروط استخدامها، تفضّل بزيارة https://ocw.mit.edu/terms.