---
book: mit-6100l
chapter: lecture-24
slug: notes
lang: ar
title: "المحاضرة 24: خوارزميات الترتيب (Sorting Algorithms)"
---

# Sorting Algorithms (خوارزميات الترتيب)

## Sources, attribution and license (المصادر والنسبة والترخيص)

> Ana Bell. 6.100L Introduction to CS and Programming using Python, Fall 2022. Massachusetts Institute of Technology: MIT OpenCourseWare, https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/. License: CC BY-NC-SA 4.0.

- صفحة المحاضرة على MIT OpenCourseWare: https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-24-sorting-algorithms/
- ملف الشرائح (صفحة الوصف): https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec24_pdf/
- ملف الشرائح (PDF مباشر): https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec24.pdf
- ملف الشيفرة: https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec24_code_py/
- تفريغ المحاضرة على MIT OpenCourseWare (بالإنجليزية): https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec24/
- الترخيص: CC BY-NC-SA 4.0 — https://creativecommons.org/licenses/by-nc-sa/4.0/
- شروط الاستخدام في MIT OpenCourseWare: https://ocw.mit.edu/terms/

**منهج الترجمة:** نُقلت هذه المحاضرة ترجمةً عربية كاملة أمينة لمحتوى ملف الشرائح الأصلي في MIT OpenCourseWare، تحت رخصة CC BY-NC-SA 4.0 التي تسمح بإعادة التوزيع مع الإبقاء على الإسناد والتأهيل والإشارة إلى التغيير، وبشرط أن يكون الاستخدام غير تجاري وأن تُوزَّع كل ترجمة مشتقّة تحت الرخصة نفسها. **pseudocode (أُبقيت الشيفرة الخوارزمية والشيفرة الكاذبة)** كما هي بالإنجليزية، ولم تُترجَم الأسماء والمكتبة ولا الكلمات المفتاحية في Python. لكل شريحة من الشرائح السبع والعشرين عنوانها الخاص. **لم تُضمَّن الرسوم التوضيحية** لأن حقوقها مستقلّة عن رخصة MIT؛ وقد أَوردت الشرائحُ 5 و7 و9 إشعار حقوقٍ صريحًا بصيغة «هذا المحتوى مستثنى من رخصة المشتقّ الإبداعي الخاصة بنا»، وقد نُقل نصُّ الإشعار هنا حرفيًّا مع بيان عدم إعادة نشر الصور.

> **ملاحظة المترجم:** تحمل تذييل شرائح هذه المحاضرة سطرًا متبقّيًا من عرض أقدم (``6.0001 LECTURE 9``) استُخدمت الشرائح فيه كقالب. هذا أثرٌ موجود في ملف MIT الأصلي، وليس إشارة إلى مقرر آخر.

## Slide 1: **Sorting Algorithms (خوارزميات الترتيب)**
هذه المحاضرة عن خوارزميات الترتيب. يُرفق ملف الشرائح وملفات `.py` للمتابعة الجانبيًا.

## Slide 2: **searching a sorted list (البحث في قائمة مرتّبة)**

- باستخدام البحث الخطّي، البحث عن عنصر هو $\Theta(n)$.
- باستخدام البحث الثنائي، يمكننا البحث عن عنصر في $\Theta(\log n)$ — بافتراض أن القائمة مرتّبة!
- متى يكون من المعقول أن نرتب أولًا ثم نبحث؟

$$SORT + \Theta(\log n) < \Theta(n)$$

$$\Rightarrow SORT < \Theta(n) - \Theta(\log n)$$

«متى يكون الترتيب أصغر من $\Theta(n)$؟!؟ هذا لا يحدث أبدًا!»

## Slide 3: **amortized cost (التكلفة المُطفَّرة)** — حيث `n` هو `len(L)`

- لماذا نرتّب أولًا إذن؟
- رتّب القائمة مرّة واحدة ثم أجرِ عمليات بحث كثيرة.
- **amortize (نُطفئ)** كلفة الترتيب على عمليات البحث الكثيرة.
- $SORT + K * \Theta(\log n) < K * \Theta(n)$، أي إن كان `K` كبيرًا فإن زمن الترتيب يصبح غير ذي أثر.

## Slide 4: **sorting algorithms (خوارزميات الترتيب)**

شريحة فاصلة.

## Slide 5: **bogo / random / monkey sort (الترتيب العشوائي)**
- تُعرف أيضًا بـ: bogosort، stupidsort، slowsort، randomsort، shotgunsort.
- **deck of cards (مجموعة ورق)**:
  - ارمِها في الهواء.
  - اجمعها.
  - هل هي مرتّبة؟
  - كرّر إن لم تكن مرتّبة.

> **إشعار حقوق في الشريحة الأصلية (نُقل نصًّا):**
> © Nmnogueira at English Wikipedia. License: CC-BY-SA. All rights reserved. This content is excluded from our Creative Commons license. For more information, see https://ocw.mit.edu/help/faq-fair-use/
>
> **ملاحظة المترجم:** صور Wikimedia هذه مرخّصة بـ CC BY-SA وهي **مستثناة صراحةً** من رخصة MIT OpenCourseWare، لذلك لم تُعَد نشرها هنا. الوصف النصّي أعلاه كافٍ لفهم الخوارزمية.

## Slide 6: **complexity of bogo sort (تعقيد الترتيب العشوائي)**
```python
def bogo_sort(L):
    while not is_sorted(L):
        random.shuffle(L)
```

- أفضل حالة: $\Theta(n)$ حيث $n$ هو `len(L)`، للتحقّق من كون القائمة مرتّبة.
- أسوأ حالة: $\Theta(?)$ — **unbounded (غير محدودة)** إن كانت الحظّ سيّئًا جدًّا.

## Slide 7: **bubble sort (الترتيب الفقاعي)**
- قارن أزواجًا متتالية من العناصر.
- بدّل العنصرين في كل زوج بحيث يكون الأصغر أولًا.
- عند بلوغ نهاية القائمة، ابدأ من جديد.
- **swaps (مبادلات)** بعد اليوم.

> **إشعار حقوق في الشريحة الأصلية (نُقل نصًّا):**
> © Nmnogueira at English Wikipedia. License: CC-BY-SA. All rights reserved. This content is excluded from our Creative Commons license. For more information, see https://ocw.mit.edu/help/faq-fair-use/

 quoting Donald Knuth في كتابه «The Art of Computer Programming»:

> «يبدو للترتيب الفقاعي **bubble sort (الترتيب الفقاعي)** أنه لا شيء يروّج له، إلا اسمًا سهل التلقّي وحقيقة أنه يقود إلى بعض المسائل النظرية المثيرة».

## Slide 8: **complexity of bubble sort (تعقيد الترتيب الفقاعي)**

```python
def bubble_sort(L):
    did_swap = True
    while did_swap:
        did_swap = False
        for j in range(1, len(L)):
            if L[j-1] > L[j]:
                did_swap = True
                L[j],L[j-1] = L[j-1],L[j]
```

- الحلقة `for` الداخلية تُجري المقارنات.
- الحلقة `while` **passes (تمريرات)** حتى تصير المبادلات معدومة.
- $\Theta(n^2)$ حيث $n$ هو `len(L)`، يلزم `len(L)-1` مقارنة و `len(L)-1` تمريرة.

## Slide 9: **selection sort (الترتيب بالاختيار)**
**الخطوة الأولى:**
- **minimum element (العنصر الأصغر)**.
- بدّله مع العنصر الموجود عند الفهرس 0.

**الخطوة الثانية:**
- في القائمة الفرعية المتبقّية، استخرج العنصر الأصغر.
- بدّله مع العنصر الموجود عند الفهرس 1.

**احتفظ بالجزء الأيسر من القائمة مرتّبًا:**
- عند الخطوة `i`، تكون أول `i` عناصر في القائمة مرتّبة، وكل العناصر الأخرى أكبر من هذه العناصر الأولى.

> **إشعار حقوق في الشريحة الأصلية (نُقل نصًّا):**
> © Nmnogueira at English Wikipedia. License: CC-BY-SA. All rights reserved. This content is excluded from our Creative Commons license. For more information, see https://ocw.mit.edu/help/faq-fair-use/

## Slide 10: **complexity of selection sort (تعقيد الترتيب بالاختيار)**

```python
def selection_sort(L):
    for i in range(len(L)):
        for j in range(i, len(L)):
            if L[j] < L[i]:
                L[i], L[j] = L[j], L[i]
```

- تعقيد الترتيب بالاختيار هو $\Theta(n^2)$ حيث $n$ هو `len(L)`.
- الحلقة الخارجية تُنفَّذ `len(L)` مرّة.
- الحلقة الداخلية تُنفَّذ `len(L) – i` مرّة، أي `len(L)/2` في المتوسط.
- ويمكن أيضًا التفكير في عدد مرات المقارنة عبر الحلقتين معًا: لنفرض $n = len(L)$:

$$1 + 2 + 3 + \dots + n = (n)(n+1)/2 = n^2/2 + n/2 = \Theta(n^2)$$

## Slide 11: **a different version of selection sort: not swapping every time (نسخة مختلفة: لا تبدّل في كل مرّة)**

شريحة فاصلة تعرض تغيّرًا بسيطًا في الخوارزمية.

## Slide 12: **merge sort (الترتيب بالدمج)**
استخدِم منهج «اقسم وانتصر» (divide-and-conquer):

- إذا كان طول القائمة 0 أو 1 فهي مرتّبة أصلًا.
- إذا كان في القائمة أكثر من عنصر:
  - قسّمها إلى قائمتين، ورتّب كلًّا منهما.
  - ادمج القائمتين الفرعيتين المرتّبتين:
    - انظر إلى العنصر الأول من كلٍّ منهما، وانقل الأصغر إلى نهاية النتيجة.
    - عندما تفرغ إحدى القائمتين، انسخ بقيّة الأخرى.

## Slide 13: **merge sort: divide and conquer (اقسم وانتصر)**

رسم شجري يقسّم القائمة إلى أنصاف متساوية حتى القوائم الفرعية من عنصر واحد فقط:

| المرحلة | القوائم |
|---|---|
| المستوى الأعلى | `unsorted` واحدة |
| التقسيم الأول | `unsorted`, `unsorted` |
| التقسيم التالي | أربع قوائم `unsorted` |

- قسّم القائمة إلى نصفين حتى تحصل على قوائم فرعية من عنصر واحد فقط.

> **ملاحظة المترجم:** رسم الشجرة في الأصل يحوي خطوطًا متّصلة وحوافّ لا تحفظها طبقة النصّ المستخرَجة؛ وقد صيغت الشجرة هنا على شكل جدول يبيّن التقسيم فقط.

## Slide 14: **merge sort: divide and conquer, after the first sorts (بعد أول عمليات الفرز)**

نفس الشجرة، وقد صارت أربع من القوائم الفرعية `sort` (مرتّبة):

| المرحلة | القوائم |
|---|---|
| المستوى الأعلى | `unsorted` |
| المستوى الثاني | `unsorted`, `unsorted` |
| المستوى الثالث | أربع قوائم، اثنتان منها `sort` واثنتان `unsorted` |
| المستوى الرابع | `sort` و `merge` يتناوبان على الجانبين |

- ادمج بحيث تصير القوائم الفرعية مرتّبة بعد الدمج.

## Slide 15: **merge sort: divide and conquer, after the second merge (بعد الدمج الثاني)**

| المرحلة | القوائم |
|---|---|
| المستوى الأعلى | `unsorted` |
| المستوى الثاني | `unsorted`, `sorted` |
| المستوى الثالث | ثلاث قوائم `sorted` و واحدة `unsorted` |
| المستوى الرابع | `sorted` مع `merge` |

- ادمج القوائم الفرعية المرتّبة؛ set صارت القوائم الفرعية مرتّبة بعد الدمج.

> **ملاحظة المترجم:** الرقم التسلسلي الظاهر في نسخة نصّ هذه الشريحة هو بقايا الرسم ولا يمثّل جزءًا من الخوارزمية.

## Slide 16: **merge sort: divide and conquer, after the third merge (بعد الدمج الثالث)**

| المرحلة | القوائم |
|---|---|
| المستوى الأعلى | `unsorted` |
| المستوى الثاني | `sorted` |
| المستوى الثالث | `sorted` |

- ادمج القوائم الفرعية المرتّبة؛ set صارت القوائم الفرعية مرتّبة بعد الدمج.

## Slide 17: **merge sort: divide and conquer, done (انتهى)**

| المستوى | الحالة |
|---|---|
| الجذر | `sorted` |

## Slide 18: **a demonstration of merge sort (عرض توضيحي)**

1. قسّم المسألة إلى مشكلات فرعية بالاستدعاء الذاتي.
2. رتّب كل مسألة فرعية باستخدام دمج خطّي.
3. ادمج المشكلات الفرعية (المرتّبة) في قائمة المُخرج.

## Slide 19: **a wider look at the merge step, an example (نظرة أوسع على خطوة الدمج)**

| الباقي في القائمة ١ | الباقي في القائمة ٢ | المقارنة | النتيجة |
|---|---|---|---|
| `[1,5,12,18,19,20]` | `[2,3,4,17]` | `1, 2` | `[]` |
| `[5,12,18,19,20]` | `[2,3,4,17]` | `5, 2` | `[1]` |
| `[5,12,18,19,20]` | `[3,4,17]` | `5, 3` | `[1,2]` |
| `[5,12,18,19,20]` | `[4,17]` | `5, 4` | `[1,2,3]` |
| `[5,12,18,19,20]` | `[17]` | `5, 17` | `[1,2,3,4]` |
| `[12,18,19,20]` | `[17]` | `12, 17` | `[1,2,3,4,5]` |
| `[18,19,20]` | `[17]` | `18, 17` | `[1,2,3,4,5,12]` |
| `[18,19,20]` | `[]` | `18, --` | `[1,2,3,4,5,12,17]` |
| `[]` | `[]` | | `[1,2,3,4,5,12,17,18]` |
| | | | `[1,2,3,4,5,12,17,18,19,20]` |

## Slide 20: **the merge step of sublists (خطوة دمج القوائم الفرعية)**

```python
def merge(left, right):
    result = []
    i,j = 0, 0
    while i < len(left) and j < len(right):
        if left[i] < right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    while (i < len(left)):
        result.append(left[i])
        i += 1
    while (j < len(right)):
        result.append(right[j])
        j += 1
    return result
```

## Slide 21: **complexity of the merge step (تعقيد خطوة الدمج)**

- نمرّ على قائمتين في تمريرة واحدة فقط.
- نقارن أصغر عنصر في كل قائمة فرعية فقط.
- $\Theta(len(left) + len(right))$ عنصرًا يُنسخ.
- أسوأ حالة: $\Theta(len(longer list))$ مقارنة.
- خطّي في طول القوائم.

## Slide 22: **the full merge sort algorithm, with recursion (كاملة بالاستدعاء الذاتي)**

```python
def merge_sort(L):
    if len(L) < 2:
        return L[:]
    else:
        middle = len(L)//2
        left = merge_sort(L[:middle])
        right = merge_sort(L[middle:])
        return merge(left, right)
```

- يقسم القائمة تباعًا إلى أنصاف.
- **depth-first (بعمق أولًا)** بحيث يخضع أصغر القطع في فرع واحد قبل الانتقال إلى قطع أكبر.

## Slide 23: **the recursion tree of merge sort (شجرة الاستدعاء الذاتي)**

المدخل `84165920`، والناتج `01245689`. الشجرة المقروءة من الجذر إلى الأور:

```text
84165920  (Merge → 01245689)
├── 8416 (Merge)
│   ├── 84 (Merge)
│   │   ├── 8 (base case)
│   │   └── 4 (base case)
│   └── 16 (Merge)
│       ├── 1 (base case)
│       └── 6 (base case)
└── 5920 (Merge)
    ├── 59 (Merge)
    │   ├── 5 (base case)
    │   └── 9 (base case)
    └── 20 (Merge)
        ├── 2 (base case)
        └── 0 (base case)
```

## Slide 24: **complexity of merge sort (تعقيد الترتيب بالدمج)**

**كل مستوى:**

- **عند مستوى الاستدعاء الذاتي الأول:**
  - $n/2$ عنصرًا في كل قائمة، وقائمتان.
  - دمج واحد $\Rightarrow \Theta(n) + \Theta(n) = \Theta(n)$ حيث $n$ هو `len(L)`.
- **عند مستوى الاستدعاء الذاتي الثاني:**
  - $n/4$ عنصرًا في كل قائمة، وأربع قوائم.
  - دمجان $\Rightarrow \Theta(n)$ حيث $n$ هو `len(L)`.
- وهكذا…

**عدد المستويات:**

- تقسيم القائمة إلى نصفين عند كل استدعاء ذاتي يعطينا مستوياتنا:
  - $\Theta(\log n)$ حيث $n$ هو `len(L)`.
  - مثل البحث بالتنصيف: $1 = n/2^i$ تخبرنا بعدد التقسيمات المطلوبة للوصول إلى عنصر واحد.

**الإجمالي:** كل مستوى استدعاء ذاتي يؤدّي $\Theta(n)$ من العمل، وعدد المستويات $\Theta(\log n)$، حيث $n$ هو `len(L)`. إذن التعقيد الإجمالي هو:

$$\Theta(n \log n) \text{ حيث } n = len(L)$$

## Slide 25: **summary of sorting algorithms (خلاصة خوارزميات الترتيب)**

| الخوارزمية | التعقيد | ملاحظة |
|---|---|---|
| **bogo sort (الترتيب العشوائي)** | $\Theta(?)$ غير محدود | عشوائية |
| **bubble sort (الترتيب الفقاعي)** | $\Theta(n^2)$ | |
| **selection sort (الترتيب بالاختيار)** | $\Theta(n^2)$ | يضمن أنّ أول `i` عناصر كانت مرتّبة |
| **merge sort (الترتيب بالدمج)** | $\Theta(n \log n)$ | |

$\Theta(n \log n)$ هو أسرع ما يمكن أن يكون عليه أي ترتيب.

## Slide 26: **summary of complexity (خلاصة التعقيد)**

- **قارن كفاءة الخوارزميات:**
  - **asymptotic order of growth (الرتبة الحتمية)** بالحرف **Big Theta (ثيتا الكبير)**.
  - **worst case analysis (تحليل الحالة الأسوأ)**.
  - رأينا أصناف تعقيد مختلفة:
    - **Constant (ثابت)**
    - **Log (لوغاريتمي)**
    - **Linear (خطّي)**
    - **Log linear (خطّي لوغاريتمي)**
    - **Polynomial (متعدّد الحدود)**
    - **Exponential (أُسّي)**
  - **a priori evaluation (التقييم القبلي)** — قبل كتابة الشيفرة أو تشغيلها:
    - يقيّم الخوارزمية بمعزل عن الآلة وعن التنفيذ.
    - يمنح رؤيةً مباشرة في تصميم الخوارزميات الفعّالة.

## Slide 27: **MIT OpenCourseWare**

```
MITOpenCourseWare
https://ocw.mit.edu

6.100L Introduction to Computer Science and Programming Using Python
Fall 2022

For information about citing these materials or our Terms of Use, visit: https://ocw.mit.edu/terms.
```