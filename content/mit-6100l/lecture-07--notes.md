---
book: mit-6100l
chapter: lecture-07
slug: notes
lang: ar
title: "Lecture 7: Decomposition, abstraction, functions (المحاضرة 7: التفكيك والتجريد والدوال)"
---

# Decomposition, abstraction, functions (المحاضرة 7: التفكيك والتجريد والدوال)

## Sources, attribution and license (المصادر والنسبة والترخيص)

المادة الأصلية: **آنا بيل (Ana Bell)**، **MIT OpenCourseWare (MIT OCW)**، معهد ماساتشوستس للتكنولوجيا، مقرر **6.100L: مقدمة في علوم الحاسوب والبرمجة باستخدام Python**، **خريف 2022 (Fall 2022)**.

- [صفحة المحاضرة الرسمية](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-7-decomposition-abstraction-functions/).
- [صفحة الشرائح الرسمية](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec07_pdf/).
- [ملف الشرائح الأصلي، PDF](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec07.pdf).
- [ملف شيفرة المحاضرة الأصلي](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec07_code.py).
- [تفريغ المحاضرة على OCW](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec07/) (النسخة الإنجليزية الرسمية).

هذه ترجمة وتكييف عربي غير رسمي وفق [رخصة CC BY-NC-SA 4.0: النسبة–غير التجاري–المشاركة بالمثل](https://creativecommons.org/licenses/by-nc-sa/4.0/)، ولا تعني اعتمادًا أو تأييدًا من MIT أو MIT OCW. [شروط الاستخدام والاستشهاد](https://ocw.mit.edu/terms/).

**منهج الترجمة:** لكل صفحة في ملف الشرائح عنوان مستقل ورقم مطابق. الشرائح التي تبني الشيفرة تدريجيًّا نُقلت إلى جداول تحافظ على تسلسلها. الشيفرة والشفرة الوهمية محفوظة بالإنجليزية. لم تُضمَّن صور أو صفحات PDF.

## Slide 1: **Decomposition, abstraction, functions** (الشريحة 1: التفكيك والتجريد والدوال)

(نزّل الشرائح وملفات `.py` لمتابعة الشرح).

6.100L، المحاضرة 7 — آنا بيل (Ana Bell).

## Slide 2: **Example: the smartphone** (الشريحة 2: مثال: الهاتف الذكي)

- **black box (صندوق أسود)**، ويمكن النظر إليه في **terms (مصطلحات)**:
  - **inputs (مدخلاته)**.
  - **outputs (مخرجاته)**.
  - كيف relate المخرجات بالمدخلات، دون أيّ معرفة بتفاصيله الداخلية.
- الـ **implementation (التنفيذ)** **opaque (معتم)** أو أسود.

## Slide 3: **Example: the smartphone, abstraction** (الشريحة 3: مثال: الهاتف الذكي — التجريد)

- المستخدم لا يعرف تفاصيل كيفية عمله.
- لسنا بحاجة إلى معرفة كيفية عمل شيء كي نعرف كيف نستخدمه.
- لكن المستخدم يعرف الـ **interface (الواجهة)**.
- الجهاز يحوّل سلسلة من اللمسات والأصوات على الشاشة إلى وظائف مفيدة متوقّعة.
- نعرف العلاقة بين المدخل والمخرج.

## Slide 4: **Abstraction enables decomposition** (الشريحة 4: التجريد يتيح التفكيك)

- مئات الأجزاء المتمايزة.
- صُمّمت وصُنعت من شركات مختلفة.
- لا تتواصل فيما بينها إلاّ عبر **specifications for components (مواصفات الأجزاء)**.
- قد تستخدم أجزاء فرعية مشتركة مع غيرها.

- على كلّ صانع جزء أن يعرف كيف يتواصل جزؤه مع بقية الأجزاء.
- يستطيع كلّ صانع جزء حلّ المسائل الجزئية بمعزل عن بقية الأجزاء، ما دام يقدّم المدخلات الموصوفة.
- هذا صحيح في العتاد وفي البرمجيات معًا.

## Slide 5: **Big idea** (الشريحة 5: الفكرة الكبرى)

طبّق **التجريد** (الصندوق الأسود) و**التفكيك** (القسمة إلى أجزاء مكتفية ذاتيًا) على البرمجة!

## Slide 6: **Suppress details with abstraction** (الشريحة 6: أخفِ التفاصيل بالتجريد)

- في البرمجة نريد أن نفكّر في قطعة شيفرة كأنّها صندوق أسود.
  - أخفِ تفاصيل الكتابة المملّة عن المستخدم.
  - أعد استخدام الصندوق الأسود في مواضع مختلفة من الشيفرة (بلا نسخ ولصق!).

- المبرمج ينشئ التفاصيل، ويصمّم الواجهة.
- المستخدم لا يحتاج إلى رؤية التفاصيل ولا يريد ذلك.

## Slide 7: **Suppress details with abstraction, continued** (الشريحة 7: أخفِ التفاصيل بالتجريد)

- المبرمج يحقّق التجريد بواسطة الـ **function (الدالة)** أو الـ **procedure (الإجراء)**.
- لقد استخدمت الدوال من قبل!
- تتيح لك الدالة التقاط شيفرة داخل صندوق أسود.
- بمجرّد أن ننشئ دالة، فإنّها تُنتج مخرجًا من مدخلات، بينما تخفي تفاصيل كيفية إجراء الحساب.

أمثلة:

```python
max(1,4)
abs(-3)
len("mom's spaghetti")
```

## Slide 8: **Suppress details with abstraction, continued** (الشريحة 8: أخفِ التفاصيل بالتجريد)

- للدالة **specifications (مواصفات)** تُلتقط في الـ **docstrings (سلاسل التوثيق)**.
- فكّر في الـ docstring كـ**contract (عقد)** بين المبرمج والمستخدم:
  - إذا قدّم المستخدم مدخلًا يحقّق الشروط المذكورة، فإنّ الدالة ستُنتج مخرجًا وفق المواصفات، بما في ذلك **side effects (الآثار الجانبية)** المذكورة.
- لا يُتحقَّق من ذلك عادةً في Python (سنرى الـ **assertions (التحقّقات)** لاحقًا)، لكن المستخدم يعتمد على التزام المبرمج بالعقد.

مثال:

```python
abs(-3)
```

## Slide 9: **Create structure with decomposition** (الشريحة 9: أنشئ البنية بالتفكيك)

- بعد فهم فكرة التجريد كصندوق أسود، نستخدمها لتقسيم الشيفرة إلى **modules (وحدات)** تكون:
  - مكتفية ذاتيًا.
  - مصمّمة لإعادة الاستخدام.

- تُستخدم الوحدات من أجل:
  - تفكيك الشيفرة إلى قطع منطقية.
  - إبقاء الشيفرة منظّمة.
  - إبقاء الشيفرة متّسقة (مقروءة ومفهومة).

- في هذه المحاضرة نحقّق التفكيك بالدوال.
- وبعد محاضرات قليلة نحقّق التفكيك بـ**classes (الأصناف)**.
- يعتمد التفكيك على التجريد ليتيح بناء وحدات معقّدة من وحدات أبسط.

## Slide 10: **Functions** (الشريحة 10: الدوال)

- قطع شيفرة قابلة لإعادة الاستخدام، تُسمّى **functions (دوالًّا)** أو **procedures (إجراءات)**.
- تلتقط خطوات حسابٍ ما كي نتمكن من استخدامها مع أيّ مدخل.
- الدالة ليست سوى شيفرة مكتوبة بطريقة خاصة قابلة لإعادة الاستخدام.

## Slide 11: **Functions, continued** (الشريحة 11: الدوال)

- تعريف دالة يُخبر Python بأنّ شيفرة ما صارت موجودة الآن في الذاكرة.
- الدوال لا تكون نافعة إلاّ حين تُنفَّذ («تُستدعى» أو «تُنادى»).
- تكتب الدالة مرّة واحدة ويمكنك تشغيلها مرّات كثيرة!
- قارن ذلك بالشيفرة في ملف:
  - لا تعمل الشيفرة حين تحمّل الملف.
  - تعمل حين تضغط زر التشغيل.

## Slide 12: **Function characteristics** (الشريحة 12: خصائص الدالة)

- لها اسم.
  - (فكّر: متغيّر مربوط بكائن دالة).
- لها **formal parameters (معاملات)** صفر أو أكثر.
  - هذه هي المدخلات.
- لها docstring (اختيارية لكن يُنصح بها).
  - تعليق محدَّد بعلامة `"""` (ثلاث علامات تنصيص) يقدّم مواصفة للدالة — عقد يربط المخرج بالمدخل.
- لها **body (جسم)**، وهو مجموعة تعليمات تُنفَّذ عند استدعاء الدالة.
- تُعيد شيئًا.
  - الكلمة المفتاحية `return`.

## Slide 13: **How to write a function** (الشريحة 13: كيف تكتب دالة)

```python
def is_even( i ):
    """
    Input: i, a positive int
    Returns True if i is even, otherwise False
    """
    if i%2 == 0:
        return True
    else:
        return False
```

## Slide 14: **How to think about writing a function** (الشريحة 14: كيف تفكّر في كتابة دالة)

- ما المسألة؟

- **Given an int, call it i (لنأخذ عددًا صحيحًا ونسمّه i)**؛ نريد أن نعرف إن كان زوجيًّا.

- نستخدم ذلك لكتابة اسم الدالة ومواصفاتها.

```python
def is_even( i ):
    """
    Input: i, a positive int
    Returns True if i is even, otherwise False
    """
```

## Slide 15: **How to think about writing a function, continued** (الشريحة 15: كيف تفكّر في كتابة دالة)

- كيف نحلّ المسألة؟
  - يمكننا أن نتحقّق أنّ الباقي عند القسمة على 2 يساوي 0.
  - فكّر في القيمة التي عليك إعادتها.

```python
def is_even( i ):
    """
    Input: i, a positive int
    Returns True if i is even, otherwise False
    """
    if i%2 == 0:
        return True
    else:
        return False
```

## Slide 16: **How to think about writing a function, continued** (الشريحة 16: كيف تفكّر في كتابة دالة)

- هل تستطيع أن تجعل الشيفرة أنظف؟
  - `i%2` **boolean (قيمة منطقية)** تُقيَّم إلى `True`/`False` أصلًا.

```python
def is_even( i ):
    """
    Input: i, a positive int
    Returns True if i is even, otherwise False
    """
    return i%2 == 0
```

## Slide 17: **Big idea** (الشريحة 17: الفكرة الكبرى)

حتى هذه اللحظة، كلّ ما فعلناه هو إنشاء **function object (كائن دالة)**.

## Slide 18: **How to call a function** (الشريحة 18: كيف تستدعي دالة (How to Call (Invoke) a Function))

```python
is_even(3)
is_even(8)
```

- هذا كلّ شيء!

## Slide 19: **How to call a function, continued** (الشريحة 19: كيف تستدعي دالة)

```python
is_even(3)
is_even(8)
```

- هذا كلّ شيء!

## Slide 20: **All together in a file** (الشريحة 20: كلّ ذلك في ملف واحد)

- قد تكون هذه الشيفرة في ملف واحد.

```python
def is_even( i ):
    return i%2 == 0

is_even(3)
```

## Slide 21: **What happens when you call a function?** (الشريحة 21: ماذا يحدث حين تستدعي دالة؟)

- يستبدل Python الـ formal parameters في تعريف الدالة بقيم من استدعاء الدالة.

`i` ← يُستبدل بـ `3`

```python
def is_even( i ):
    return i%2 == 0

is_even(3)
```

## Slide 22: **What happens when you call a function? continued** (الشريحة 22: ماذا يحدث حين تستدعي دالة؟)

- يستبدل Python المعاملات الرسمية في تعريف الدالة بقيم من استدعاء الدالة: `i` ← `3`.
- ينفّذ Python التعبيرات في جسم الدالة:

`return 3%2 == 0`

```python
def is_even( i ):
    return i%2 == 0

is_even(3)
```

## Slide 23: **What happens when you call a function? continued** (الشريحة 23: ماذا يحدث حين تستدعي دالة؟)

- يستبدل Python المعاملات الرسمية في تعريف الدالة بقيم من استدعاء الدالة: `i` ← `3`.

```python
def is_even( i ):
    return i%2 == 0

is_even(3)

print(is_even(3))
```

## Slide 24: **Big idea** (الشريحة 24: الفكرة الكبرى)

شيفرة الدالة **لا تعمل إلاّ حين تستدعي الدالة** (وتُسمّى أيضًا استدعاءً أو نداءً).

## Slide 25: **You try it!** (الشريحة 25: جرّب بنفسك!)

- اكتب شيفرة تحقّق المواصفات التالية:

```python
def div_by(n, d):
    """ n and d are ints > 0
    Returns True if d divides n evenly and False otherwise """
```

اختبر شيفرتك مع:

- `n = 10` و `d = 3`
- `n = 195` و `d = 13`

## Slide 26: **Zooming out** (الشريحة 26: نبتعد خطوة للخلف (Zooming Out) — بلا دوال)

**program scope (نطاق البرنامج):**

```python
a = 3
b = 4
c = a+b
```

## Slide 27: **Zooming out: the black box** (الشريحة 27: نبتعد خطوة للخلف — هذا «الصندوق الأسود» لي)

```python
def is_even( i ):
    print("inside is_even")
    return i%2 == 0
```

**program scope:**

| الاسم | الربط |
|---|---|
| `is_even` | الـ function object تحوي شيفرة |

وهذا ما أقوله لصندوقي الأسود أن يفعل شيئًا:

```python
a = is_even(3)
b = is_even(10)
c = is_even(123456)
```

## Slide 28: **Zooming out, continued** (الشريحة 28: نبتعد خطوة للخلف)

```python
def is_even( i ):
    print("inside is_even")
    return i%2 == 0

a = is_even(3)
b = is_even(10)
c = is_even(123456)
```

**one function call (استدعاء دالة واحدة)**.

**program scope:**

| الاسم | القيمة |
|---|---|
| `a` | `False` |

## Slide 29: **Zooming out, continued** (الشريحة 29: نبتعد خطوة للخلف)

```python
def is_even( i ):
    print("inside is_even")
    return i%2 == 0

a = is_even(3)
b = is_even(10)
c = is_even(123456)
```

استدعاء دالة واحدة.

**program scope:**

| الاسم | القيمة |
|---|---|
| `a` | `False` |
| `b` | `True` |

## Slide 30: **Zooming out, continued** (الشريحة 30: نبتعد خطوة للخلف)

```python
def is_even( i ):
    print("inside is_even")
    return i%2 == 0

a = is_even(3)
b = is_even(10)
c = is_even(123456)
```

استدعاء دالة واحدة.

**program scope:**

| الاسم | القيمة |
|---|---|
| `a` | `False` |
| `b` | `True` |
| `c` | `True` |

## Slide 31: **Inserting functions in code** (الشريحة 31: إدراج الدوال في الشيفرة)

- تذكّر كيف كان الـ **expression (التعبير)** يُستبدل بقيمته؟
- استدعاء الدالة يُستبدل بقيمة `return`!

```python
print("Numbers between 1 and 10: even or odd")
for i in range(1,10):
    if is_even(i):
        print(i, "even")
    else:
        print(i, "odd")
```

## Slide 32: **Another example** (الشريحة 32: مثال آخر)

- لنفرض أنّنا نريد جمع كلّ الأعداد الصحيحة الفردية بين a و b (شاملةً الطرفين).

```python
def sum_odd(a, b):
```

- ما المدخل؟

```python
    # your code here
```

- قيمتا a و b

```python
    return sum_of_odds
```

- ما المخرج؟
- المجموع `sum_of_odds`.

## Slide 33: **Big idea** (الشريحة 33: الفكرة الكبرى)

لا تكتب الشيفرة فورًا!

## Slide 34: **Paper first** (الشريحة 34: الورق أولًا)

- لنفرض أنّنا نريد جمع كلّ الأعداد الصحيحة الفردية بين a و b (شاملةً الطرفين).

```python
def sum_odd(a, b):
```

- ابدأ بمثال بسيط على الورق.
- حلّ المثال بشكل منهجي.

```python
    # your code here
    return sum_of_odds
```

## Slide 35: **Simple test case** (الشريحة 35: حالة اختبار بسيطة)

- لنفرض أنّنا نريد جمع كلّ الأعداد الصحيحة الفردية بين a و b (شاملةً الطرفين).

```python
def sum_odd(a, b):
```

- ابدأ بمثال بسيط على الورق.
- `a = 2` و `b = 4`

```python
    # your code here
    return sum_of_odds
```

- ينبغي أن تكون `sum_of_odds` يساوي 3.

على خطّ الأعداد: من `a = 2` إلى `b = 4`، والأعداد 2 و 3 و 4.

## Slide 36: **More complex test case** (الشريحة 36: حالة اختبار أعقد)

- لنفرض أنّنا نريد جمع كلّ الأعداد الصحيحة الفردية بين a و b (شاملةً الطرفين).

```python
def sum_odd(a, b):
```

- ابدأ بمثال بسيط على الورق.
- `a = 2` و `b = 7`

```python
    # your code here
    return sum_of_odds
```

- ينبغي أن تكون `sum_of_odds` يساوي 15.

على خطّ الأعداد: من `a = 2` إلى `b = 7`، والأعداد 2 و 3 و 4 و 5 و 6 و 7.

## Slide 37: **Solve a similar problem** (الشريحة 37: حلّ مسألة مشابهة)

على خطّ الأعداد: `a = 2`، ثم 3، ثم 4، ثم `b`.

- ابدأ بالنظر في كلّ عدد بين a و b (شاملةً الطرفين).
- مسألة مشابهة أسهل تعرف كيف تحلّها؟
- اجمع **كلّ** الأعداد بين a و b (شاملةً الطرفين).
- ابدأ بهذه.

```python
def sum_odd(a, b):
    # your code here

    return sum_of_odds
```

## Slide 38: **Choose big-picture structure** (الشريحة 38: اختر بنية الصورة الكبرى)

على خطّ الأعداد: `a = 2` ثم 3 ثم 4 ثم `b`.

- اجمع **كلّ** الأعداد بين a و b (شاملةً الطرفين).
- هي **looping construct (بنية تكرار)**.

```python
def sum_odd(a, b):
    # your code here

    return sum_of_odds
```

- `while` أم `for`؟ — خيارك.

## Slide 39: **Write the loop** (الشريحة 39: اكتب حلقة التكرار (Write the Loop) — لجمع كلّ الأعداد)

على خطّ الأعداد: `a = 2` ثم 3 ثم 4 ثم `b`.

| حلقة `for` | حلقة `while` |
|---|---|
| `def sum_odd(a, b):` | `def sum_odd(a, b):` |
| | `    i = a` |
| `    for i in range(a, b):` | `    while i <= b:` |
| `        # do something` | `        # do something` |
| | `        i += 1` |
| `    return sum_of_odds` | `    return sum_of_odds` |

## Slide 40: **Do the summing** (الشريحة 40: نفّذ الجمع (Do the Summing) — لجمع كلّ الأعداد)

على خطّ الأعداد: `a = 2` ثم 3 ثم 4 ثم `b`.

| حلقة `for` | حلقة `while` |
|---|---|
| `def sum_odd(a, b):` | `def sum_odd(a, b):` |
| `    sum_of_odds = 0` | `    sum_of_odds = 0` |
| `    for i in range(a, b):` | `    i = a` |
| `        sum_of_odds += i` | `    while i <= b:` |
| `    return sum_of_odds` | `        sum_of_odds += i` |
| | `        i += 1` |
| | `    return sum_of_odds` |

## Slide 41: **Initialize the sum** (الشريحة 41: هيّئ المجموع (Initialize the Sum) — لجمع كلّ الأعداد)

على خطّ الأعداد: `a = 2` ثم 3 ثم 4 ثم `b`.

| حلقة `for` | حلقة `while` |
|---|---|
| `def sum_odd(a, b):` | `def sum_odd(a, b):` |
| `    sum_of_odds = 0` | `    sum_of_odds = 0` |
| `    for i in range(a, b):` | `    i = a` |
| `        sum_of_odds += i` | `    while i <= b:` |
| `    return sum_of_odds` | `        sum_of_odds += i` |
| | `        i += 1` |
| | `    return sum_of_odds` |

## Slide 42: **Test!** (الشريحة 42: اختبر! (Test!) — لجمع كلّ الأعداد)

على خطّ الأعداد: `a = 2` ثم 3 ثم 4 ثم `b`.

| حلقة `for` | حلقة `while` |
|---|---|
| `def sum_odd(a, b):` | `def sum_odd(a, b):` |
| `    sum_of_odds = 0` | `    sum_of_odds = 0` |
| `    for i in range(a, b):` | `    i = a` |
| `        sum_of_odds += i` | `    while i <= b:` |
| `    return sum_of_odds` | `        sum_of_odds += i` |
| `    print(sum_odd(2,4))` | `        i += 1` |
| | `    return sum_of_odds` |
| | `    print(sum_odd(2,4))` |

## Slide 43: **Weird results…** (الشريحة 43: نتائج غريبة… (Weird Results…) — لجمع كلّ الأعداد)

على خطّ الأعداد: `a = 2` ثم 3 ثم `b`.

| حلقة `for` | حلقة `while` |
|---|---|
| `def sum_odd(a, b):` | `def sum_odd(a, b):` |
| `    sum_of_odds = 0` | `    sum_of_odds = 0` |
| `    for i in range(a, b):` | `    i = a` |
| `        sum_of_odds += i` | `    while i <= b:` |
| `    return sum_of_odds` | `        sum_of_odds += i` |
| `    print(sum_odd(2,4))` | `        i += 1` |
| | `    return sum_of_odds` |
| | `    print(sum_odd(2,4))` |
| الناتج | `5` |

## Slide 44: **Debug! i.e. add print statements** (الشريحة 44: صحّح! أي أضف تعليمات طباعة (Debug! aka Add Print Statements) — لجمع كلّ الأعداد)

على خطّ الأعداد: `a = 2` ثم 3 ثم 4 ثم `b`.

| حلقة `for` | حلقة `while` |
|---|---|
| `def sum_odd(a, b):` | `def sum_odd(a, b):` |
| `    sum_of_odds = 0` | `    sum_of_odds = 0` |
| `    for i in range(a, b):` | `    i = a` |
| `        sum_of_odds += i` | `    while i <= b:` |
| `        print(i, sum_of_odds)` | `        print(i, sum_of_odds)` |
| `    return sum_of_odds` | `        sum_of_odds += i` |
| `    print(sum_odd(2,4))` | `        i += 1` |
| | `    return sum_of_odds` |

القيم التي طُبعتاها بالترتيب:

| الدورة | `i` | `sum_of_odds` |
|---|---|---|
| الأولى | `2` | `22` |
| الثانية | `3` | `35` |
| الثالثة | `4` | `9` |

**ملاحظة المترجم:** الشريحة تُظهر القيمَين اللتين طُبعتا عند كلّ دورة (`i` والمجموع التراكمي) للتأكّد من مسار التنفيذ، وتكشف أنّ حلقة `for` في `range(a, b)` لا تشمل `b`.

## Slide 45: **Fix the for loop end index** (الشريحة 45: أصلح فهرس نهاية حلقة `for` (Fix for Loop End Index) — لجمع كلّ الأعداد)

على خطّ الأعداد: `a = 2` ثم 3 ثم 4 ثم `b`.

| حلقة `for` | حلقة `while` |
|---|---|
| `def sum_odd(a, b):` | `def sum_odd(a, b):` |
| `    sum_of_odds = 0` | `    sum_of_odds = 0` |
| `    for i in range(a, b+1):` | `    i = a` |
| `        sum_of_odds += i` | `    while i <= b:` |
| `    return sum_of_odds` | `        print(i, sum_of_odds)` |
| `    print(sum_odd(2,4))` | `        sum_of_odds += i` |
| الناتج: `9` | `        print(i, sum_of_odds)` |
| | `        i += 1` |
| | `    return sum_of_odds` |
| | `    print(sum_odd(2,4))` |
| | الناتج: `9` |

## Slide 46: **Add in the odd part!** (الشريحة 46: أضف الجزء الخاص بالأعداد الفردية!)

على خطّ الأعداد: `a = 2` ثم 3 ثم 4 ثم `b`.

| حلقة `for` | حلقة `while` |
|---|---|
| `def sum_odd(a, b):` | `def sum_odd(a, b):` |
| `    sum_of_odds = 0` | `    sum_of_odds = 0` |
| `    for i in range(a, b+1):` | `    i = a` |
| `        if i%2 == 1:` | `    while i <= b:` |
| `            sum_of_odds += i` | `        if i%2 == 1:` |
| `    return sum_of_odds` | `            sum_of_odds += i` |
| `    print(sum_odd(2,4))` | `        print(i, sum_of_odds)` |
| الناتج | `3` | `        i += 1` |
| | `    return sum_of_odds` |
| | `    print(sum_odd(2,4))` |
| | الناتج `3` |

## Slide 47: **Big idea** (الشريحة 47: الفكرة الكبرى)

حلّ مسألة أبسط أولًا. أضِف الوظيفة الجديدة إلى الشيفرة لاحقًا.

## Slide 48: **Try it on another example** (الشريحة 48: جرّبها على مثال آخر)

على خطّ الأعداد: `a = 2` ثم 3 ثم 4 ثم 5 ثم 6 ثم `b = 7`.

| حلقة `for` | حلقة `while` |
|---|---|
| `def sum_odd(a, b):` | `def sum_odd(a, b):` |
| `    sum_of_odds = 0` | `    sum_of_odds = 0` |
| `    for i in range(a, b+1):` | `    i = a` |
| `        if i%2 == 1:` | `    while i <= b:` |
| `            sum_of_odds += i` | `        if i%2 == 1:` |
| `    return sum_of_odds` | `            sum_of_odds += i` |
| `    print(sum_odd(2,7))` | `        i += 1` |
| الناتج | `15` | `    return sum_of_odds` |
| | `    print(sum_odd(2,7))` |
| | الناتج `15` |

## Slide 49: **Python Tutor** (الشريحة 49: Python Tutor)

- أيضًا أداة ممتازة لـ**debugging (تنقيح الأخطاء)**.

## Slide 50: **Big idea** (الشريحة 50: الفكرة الكبرى)

اختبر الشيفرة كثيرًا. استخدم تعليمات الطباعة لتنقيح الأخطاء.

## Slide 51: **You try it!** (الشريحة 51: جرّب بنفسك!)

- اكتب شيفرة تحقّق المواصفات التالية:

```python
def is_palindrome(s):
    """ s is a string
    Returns True if s is a palindrome and False otherwise
    """
```

مثلًا:

- إذا كان `s = "222"` يُعيد `True`
- إذا كان `s = "2222"` يُعيد `True`
- إذا كان `s = "abc"` يُعيد `False`

## Slide 52: **Summary** (الشريحة 52: الخلاصة)

- تتيح لنا الدوال إخفاء التفاصيل عن المستخدم.
- تلتقط الدوال حسابًا داخل صندوق أسود.
- يكتب المبرمج الدوال بـ:
  - صفر أو أكثر من المدخلات.
  - شيء يُعاد.

- الدالة لا تعمل إلاّ عند استدعائها.
- يُستبدل استدعاء الدالة كاملًا بقيمة `return`.
- فكّر في التعبيرات! وكيف تستبدل تعبيرًا كاملًا بالقيمة التي يُقيَّم إليها.

## Slide 53: **MIT OpenCourseWare** (الشريحة 53: MIT OpenCourseWare)

- [MIT OpenCourseWare](https://ocw.mit.edu)
- 6.100L Introduction to Computer Science and Programming Using Python — Fall 2022.
- للاستعلام عن كيفية الاستشهاد بهذه المواد أو عن [شروط الاستخدام](https://ocw.mit.edu/terms)، زيارة: https://ocw.mit.edu/terms.
