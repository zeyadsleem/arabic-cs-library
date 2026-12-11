---
book: mit-6100l
chapter: lecture-17
slug: notes
lang: ar
title: "Python classes (المحاضرة 17: الأصناف في Python)"
---

# Python classes (المحاضرة 17: الأصناف في Python)

## Sources, attribution and license (المصادر والنسبة والترخيص)

هذه ترجمة عربية لمادة مقرّرة من MIT OpenCourseWare:

> Ana Bell. 6.100L Introduction to CS and Programming using Python, Fall 2022. Massachusetts Institute of Technology: MIT OpenCourseWare, https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/. License: CC BY-NC-SA 4.0.

- صفحة المحاضرة الرسمية على OCW: <https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-17-python-classes/>
- الشرائح (ملف PDF): <https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec17_pdf/> — والملف المباشر: <https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec17.pdf>
- ملفات الشيفرة للتمرين: <https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec17_code_py/>
- **Transcript (النص الكامل)** للمحاضرة على OCW: <https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec17/>
- رخصة CC BY-NC-SA 4.0: <https://creativecommons.org/licenses/by-nc-sa/4.0/>
- شروط الاستخدام في MIT OCW: <https://ocw.mit.edu/terms/>

**منهج الترجمة:** عنوان واحد وترجمة عربية لكل شريحة من شرائح الملف الأصلي (30 شريحة). المواضع التي يعرض فيها النص المستخرَج قائمة بيانات على يسار الشريحة نُقلت إلى جداول أو إلى صيغة `code`، والرسوم التخطيطية للذاكرة نُقلت إلى جداول. الشيفرة تُركت بالإنجليزية كما هي. الأشكال لم تُضمَّن، وحيث توجد صورة غير مشمولة بالرخصة أُشير إلى ذلك صراحةً.

## Slide 1: **python classes** (الشريحة 1: عنوان المحاضرة)

- PYTHON CLASSES
- (download slides and .py files to follow along)
- 6.100L Lecture 17 — Ana Bell

## Slide 2: **objects** (الشريحة 2: الكائنات)
يدعم Python أنواعًا كثيرة مختلفة من البيانات:

```text
1234
3.14159
"Hello"
[1, 5, 7, 11, 13]
{"CA": "California", "MA": "Massachusetts"}
```

- كل واحد منها **object (كائن)**، وكل كائن له:
  - **internal data representation (تمثيل داخلي للبيانات)** — **primitive (أولي)** **composite (مركّب)**
  - **procedures (مجموعة من الإجراءات)** للتفاعل مع الكائن
- الكائن هو **instance (نسخة)** من **type (نوع)**
  - `1234` نسخة من `int`
  - `"hello"` نسخة من `str`

## Slide 3: **object oriented programming (OOP)** (الشريحة 3: البرمجة كائنية التوجه)
- **كل شيء في Python كائن** (وله نوع)
- يمكن إنشاء كائنات جديدة من نوع ما
- يمكن التعامل مع الكائنات
- يمكن إتلاف الكائنات
  - إمّا صراحةً باستخدام `del` أو بمجرد «نسيانها»
- سيستعيد نظام Python الكائنات المدمَّرة أو التي لا يمكن الوصول إليها — ويُسمّى ذلك **garbage collection (جمع القمامة)**

## Slide 4: **what are objects?** (الشريحة 4: ما هي الكائنات؟)
- الكائنات هي **data abstraction (تجريد البيانات)** يلتقط:
  1. **تمثيلًا داخليًا** — عبر **data attributes (سمات بيانات)**
  2. **interface (واجهة)** للتفاعل مع الكائن — عبر **methods (الطرائق)** (أي procedures/functions)
- **behaviors (يعرّف السلوك)** لكن **implementation (يُخفي التنفيذ)**

## Slide 5: **example: a `list` like `[1,2,3,4]`** (الشريحة 5: مثال: `list` من نوع `[1,2,3,4]`)

- (1) كيف تُمثَّل القوائم داخليًا؟
  - لا يهمّنا الأمر كثيرًا بصفتنا مستخدمين (**private representation (تمثيل خاص)**)
- التمثيل الداخلي ينبغي أن يكون خاصًا
- قد يُفسِد السلوك الصحيح إذا تعاملتَ مع التمثيل الداخلي مباشرةً

- (2) كيف تتعامل مع القوائم وتُعِدّها؟
  - `L[i]`، `L[i:j]`، `+`
  - `len()`، `min()`، `max()`، `del(L[i])`
  - `L.append()`، `L.extend()`، `L.count()`، `L.index()`، `L.insert()`، `L.pop()`، `L.remove()`، `L.reverse()`، `L.sort()`

> **ملاحظة المترجم:** رُسم في الشريحة الأصلية تمثيلان محتملان للقائمة نفسها (`L = 1 -> 2 -> 3` و`L = 1 -> 2 -> 3 ->`)، بغرض الإشارة إلى أنّ الشكل الداخلي لا يهمّ المستخدم. الأشكال غير قابلة للاسترجاع من طبقة النص، لذلك نُصَّ على المعنى ولم يُرسم شيء.

## Slide 6: **real-life examples** (الشريحة 6: أمثلة من الحياة الواقعية)
- **Elevator (المصعد)**: صندوق يمكنه تغيير الطوابق
  - يمثَّل بـ `length`، `width`، `height`، `max_capacity`، `current_floor`
  - ينقل موقعه إلى طابق مختلف، ويضيف أشخاصًا، ويزيل أشخاصًا

- **Employee (الموظف)**: شخص يعمل في شركة
  - يمثَّل بـ `name`، `birth_date`، `salary`
  - يمكنه تغيير اسمه أو راتبه

- **Queue at a store (طابور في متجر)**: أوّل زبون يصل هو أوّل من يُخدَم
  - يمثَّل الزبائن كقائمة أسماء نصّية (`str`)
  - تُضاف الأسماء إلى النهاية وتُزال الأسماء من البداية

- **Stack of pancakes (رصّة فطائر)**: أوّل فطيرة تُصنع هي آخر فطيرة تُؤكل
  - يمثَّل المكدّس كقائمة `str`
  - تُضاف الفطيرة إلى النهاية وتُزال من النهاية

## Slide 7: **advantages of oop** (الشريحة 7: مزايا البرمجة كائنية التوجه)
- تجميع البيانات في حزم مع الإجراءات التي تعمل عليها عبر واجهات محدّدة بوضوح
- تطوير على مبدأ «قسِّم وغلب» (divide-and-conquer)
  - ننفّذ ونختبر سلوك كل صنف على حدة
  - **modularity (التنميط)** تُقلّل التعقيد
- الأصناف تجعل إعادة استخدام الشيفرة سهلة
  - كثير من وحدات Python (modules) تُعرِّف أصنافًا جديدة
  - لكل صنف بيئة منفصلة (لا تعارض في أسماء الدوال)
  - **inheritance (الوراثة)** تتيح للأصناف الفرعية (subclasses) أن تُعيد تعريف سلوك محدّد من صنف أب أو توسّعه

## Slide 8: **big idea** (الشريحة 8: الفكرة الكبرى)
- أنت تكتب الصنف، وأنت من يتّخذ القرارات التصميمية.
- أنت تقرّر أي بيانات تمثّل الصنف.
- أنت تقرّر ما العمليات التي يستطيع المستخدم إجراؤها على الصنف.

## Slide 9: **creating and using your own types with classes** (الشريحة 9: إنشاء أنواعك الخاصة واستخدامها بالأصناف)
نميّز بين **creating a class (إنشاء صنف)** و**using an instance (استخدام نسخة)** من ذلك الصنف.

- إنشاء الصنف ينطوي على:
  - تعريف اسم الصنف
  - تعريف **class attributes (سمات الصنف)**
  - مثال: كتب شخصٌ شيفرةً لتنفيذ صنف قائمة (list class)
- استخدام الصنف ينطوي على:
  - إنشاء نسخ جديدة من الصنف
  - إجراء عمليات على تلك النسخ
  - مثال: `L=[1,2]` و `len(L)`

## Slide 10: **a parallel with functions** (الشريحة 10: تناظر مع الدوال)
- تعريف صنف يشبه تعريف دالة (defining a class is like defining a function)
  - مع الدوال، نخبر Python أنّ هذا الإجراء موجود
  - مع الأصناف، نخبر Python عن **blueprint (مخطّط)** لهذا النوع الجديد من البيانات
    - **data attributes (سمات البيانات الخاصة به)**
    - **procedural attributes (سماته الإجرائية)**
- إنشاء نسخ من الكائنات يشبه استدعاء الدالة (calling the function)
  - مع الدوال نُجري استدعاءات ب**actual parameters (مُدخَلات فعلية)** مختلفة
  - مع الأصناف، نُنشئ كائنات جديدة من هذا النوع في الذاكرة
  - `L1 = [1,2,3]` / `L2 = [5,6,7]`

## Slide 11: **coordinate type design decisions** (الشريحة 11: قرارات تصميم نوع الإحداثيات)
- نقرّر ما عناصر البيانات التي تُكوِّن كائنًا
  - في مستوٍى ثنائي الأبعاد (2D plane)
  - الإحداثيّ يُعرَّف بقيمة `x` وقيمة `y`

```text
(1 , 1)
```

- نقرّر ماذا نفعل بالإحداثيّات
  - تخبرنا بمدى بُعد الإحداثيّ على المحور `x` أو على المحور `y`
  - نقيس المسافة بين إحداثيّين، ب**Pythagoras (فيثاغورس)**

```text
(3 , 4)
```

يمكن إنشاء نسخ من كائن `Coordinate`.

## Slide 12: **define your own types** (الشريحة 12: عرّف أنواعك الخاصة)
- استخدم الكلمة المفتاحية `class` لتعريف نوع جديد

```python
class Coordinate(object):
    #define attributes here
```

- مشابهة لـ `def`: **indentation (المسافات البادئة)** لتبيّن أيّ الجمل تنتمي إلى تعريف الصنف
- كلمة `object` تعني أنّ `Coordinate` هو كائن في Python وأنّه يرث كل سماته (سنرى ذلك في محاضرات لاحقة)

## Slide 13: **what are attributes?** (الشريحة 13: ما هي السمات؟)
- بيانات وإجراءات «تنتمي» إلى الصنف

- **data attributes (سمات البيانات)**
  - تخيّل البيانات ككائنات/متغيّرات أخرى تُكوِّن الصنف
  - مثال: الإحداثيّ يتكوّن من عددين

- **الطرائق (Methods — سمات إجرائية procedural attributes)**
  - تخيّل الدوال كدوال تعمل مع هذا الصنف وحده
  - كيف تتفاعل مع الكائن
  - مثال: يمكنك تعريف مسافة بين كائنَي إحداثيّ، لكن لا معنى لمسافة بين كائنَي قائمة

## Slide 14: **defining how to create an instance of a class** (الشريحة 14: تعريف كيفية إنشاء نسخة من صنف)
- أوّلًا يجب أن نعرّف كيفية إنشاء نسخة من الصنف
- استخدم دالة خاصة اسمها `__init__` لتهيئة بعض سمات البيانات أو لتنفيذ عمليات تهيئة

```python
class Coordinate(object):
    def __init__(self, xval, yval):
        self.x = xval
        self.y = yval
```

- تتيح لك `self` إنشاء متغيّرات تنتمي إلى هذا الكائن
- بدون `self`، أنت لا تنشئ سوى متغيّرات عادية!

## Slide 15: **what is self? room example** (الشريحة 15: ما هي `self`؟ مثال الغرفة)
- الآن عندما تنشئ نسخة واحدة (سمِّها `living_room`)، تصبح `self` هي هذا الكائن الفعلي
- تخيّل تعريف الصنف كمخطّط (blueprint) فيه أماكن فارغة لعناصر فعلية
  - لدى `self` كرسيّ
  - لدى `self` طاولة قهوة
  - لدى `self` أريكة
- لدى `living_room` كرسيّ أزرق
- لدى `living_room` طاولة سوداء
- لدى `living_room` أريكة بيضاء
- يمكن إنشاء نسخ كثيرة باستخدام المخطّط نفسه

> **ملاحظة المترجم:** في أسفل هذه الشريحة في الأصل إشعار حقوق: «Image © source unknown. All rights reserved. This content is excluded from our Creative Commons license. For more information, see https://ocw.mit.edu/help/faq-fair-use/». الصورة من طرف ثالث مصدرها مجهول وغير مشمولة برخصة CC، لذلك حُذفت ولم تُنشر، واقتصرت الترجمة على النص أعلاه.

## Slide 16: **big idea** (الشريحة 16: الفكرة الكبرى)
- عند تعريف صنف، لا يوجد هنا كائن ملموس فعلي.
- هذا تعريف فقط.

## Slide 17: **actually creating an instance of a class** (الشريحة 17: إنشاء نسخة من صنف فعليًا)
تذكّر دالة `__init__` في تعريف الصنف:

```python
def __init__(self, xval, yval):
    self.x = xval
    self.y = yval
```

- لا تُمرِّر مُدخَلًا لـ `self`، فـ Python تفعل ذلك تلقائيًا

```python
c = Coordinate(3,4)
origin = Coordinate(0,0)
print(c.x)
print(origin.x)
```

- سمات البيانات الخاصة بنسخة ما تُسمّى **instance variables (متغيّرات النسخة)**
- عُرِّفت سمات البيانات بـ `self.XXX` وهي قابلة للوصول عبر **dot notation (ترميز النقطة)** طوال عمر الكائن
- كل النسخ لها سمات البيانات هذه، لكن بقيم مختلفة!

## Slide 18: **visualizing instances** (الشريحة 18: تمثيل النسخ)
- لنفترض أنّنا أنشأنا نسخة من إحداثيّ

```python
c = Coordinate(3,4)
```

| الكائن | النوع | `x` | `y` |
|---|---|---|---|
| `c` | `Coordinate` | 3 | 4 |

- تخيّل هذا كأنّنا ننشئ **structure (بنية)** في الذاكرة
- ثم إن قِسْنا `c.x` فإننا نبحث عن البنية التي يشير إليها `c`، ثم نبحث عن **binding (الربط)** لـ `x` داخل تلك البنية

## Slide 19: **visualizing instances: in memory** (الشريحة 19: تمثيل النسخ: في الذاكرة)
- اصنع نسخة أخرى باستخدام متغيّر

```python
a = 0
orig = Coordinate(a,a)
```

| الكائن | النوع | `x` | `y` |
|---|---|---|---|
| `c` | `Coordinate` | 3 | 4 |
| `orig` | `Coordinate` | 0 | 0 |
| `a` | `int` | 0 | — |

- كل هذه مجرّد كائنات في الذاكرة!
- نحن لا نتعامل سوى مع سمات هذه الكائنات

## Slide 20: **visualizing instances: draw it** (الشريحة 20: تمثيل النسخ: ارسمها)
```python
class Coordinate(object):
    def __init__(self, xval, yval):
        self.x = xval
        self.y = yval

c = Coordinate(3,4)
origin = Coordinate(0,0)
print(c.x)
print(origin.x)
```

| الكائن | النوع | `x` | `y` |
|---|---|---|---|
| `c` | `Coordinate` | 3 | 4 |
| `origin` | `Coordinate` | 0 | 0 |

## Slide 21: **what is a method?** (الشريحة 21: ما هي الدالة؟)
- **procedural attribute (سمة إجرائية)**
- تخيّلها كدالة تعمل مع هذا الصنف وحده
- يمرّر Python دائمًا **the object as the first argument (الكائن كالمُدخَل الأول)**
- العُرف أن نستخدم `self` كاسم المُدخَل الأول لكل الدوال

## Slide 22: **define a method for the coordinate class** (الشريحة 22: عرّف دالة لصنف `Coordinate`)
```python
class Coordinate(object):
    def __init__(self, xval, yval):
        self.x = xval
        self.y = yval

    def distance(self, other):
        x_diff_sq = (self.x-other.x)**2
        y_diff_sq = (self.y-other.y)**2
        return (x_diff_sq + y_diff_sq)**0.5
```

- بخلاف `self` وترميز النقطة، تتصرّف الدوال تمامًا كالدوال العادية (تأخذ مُدخَلات، وتنفّذ عمليات، وتُعيد قيمة)

## Slide 23: **how to call a method?** (الشريحة 23: كيف تُستدعى الدالة؟)
- يُستخدم معامل `.` للوصول إلى أي سمة
  - سمة بيانات لكائن (رأينا `c.x`)
  - دالة لكائن
- ترميز النقطة:

```text
<object_variable>.<method>(<parameters>)
```

- مألوف؟

```python
my_list.append(4)
my_list.sort()
```

## Slide 24: **how to use a method** (الشريحة 24: كيف تستخدم دالة)
تذكّر تعريف دالة `distance`:

```python
def distance(self, other):
    x_diff_sq = (self.x-other.x)**2
    y_diff_sq = (self.y-other.y)**2
    return (x_diff_sq + y_diff_sq)**0.5
```

استخدام الصنف:

```python
c = Coordinate(3,4)
orig = Coordinate(0,0)
print(c.distance(orig))
```

- لاحظ أنّ `self` تصبح الكائن الذي تستدعي عليه الدالة (الشيء الذي قبل النقطة!)

## Slide 25: **visualizing invocation** (الشريحة 25: تمثيل الاستدعاء)
- صنف `Coordinate` كائن في الذاكرة، قادمٌ من تعريف الصنف

| العنصر | القيمة |
|---|---|
| `self.x` | some code |
| `self.y` | some code |
| `__init__` | some code |
| `distance` | some code |

- أنشئ كائنَي `Coordinate`

```python
c = Coordinate(3,4)
orig = Coordinate(0,0)
```

| الكائن | النوع | `x` | `y` |
|---|---|---|---|
| `c` | `Coordinate` | 3 | 4 |
| `orig` | `Coordinate` | 0 | 0 |

## Slide 26: **visualizing invocation** (الشريحة 26: تمثيل الاستدعاء)
- قِسْ استدعاء الدالة `c.distance(orig)`
  1) الكائن هو ما قبل النقطة
  2) نبحث عن نوع `c`
  3) الدالة التي ستُستدعى هي ما بعد النقطة.
  4) نبحث عن الربط (binding) لـ `distance` في صنف الكائن ذلك
  5) نُنادي تلك الدالة بحيث `c` هي `self` و `orig` هي `other`

## Slide 27: **how to use a method** (الشريحة 27: طريقة استخدام الدالة)
- الطريقة المعتادة

```python
c = Coordinate(3,4)
zero = Coordinate(0,0)
c.distance(zero)
```

- تُكافئ تمامًا

```python
c = Coordinate(3,4)
zero = Coordinate(0,0)
Coordinate.distance(c, zero)
```

## Slide 28: **big idea** (الشريحة 28: الفكرة الكبرى)
- معامل `.` يصل إمّا إلى سمات بيانات وإمّا إلى دوال.
- سمات البيانات تُعرَّف بـ `self.something`
- الدوال هي دوال مُعرَّفة داخل الصنف مع `self` كأول مُدخَل.

## Slide 29: **the power of oop** (الشريحة 29: قوة البرمجة كائنية التوجه)
- نجمع معًا كائنات تتشارك:
  - سمات مشتركة
  - إجراءات تعمل على تلك السمات
- نستخدم **abstraction (التجريد)** للتمييز بين كيفية تنفيذ كائن وكيفية استخدامه
- نبني طبقات من تجريدات الكائنات ترث سلوكًا من أصناف كائنات أخرى
- ننشئ أصنافنا الخاصة من الكائنات فوق الأصناف الأساسية في Python

## Slide 30: **MIT OpenCourseWare** (الشريحة 30: MIT OpenCourseWare)

- <https://ocw.mit.edu>
- 6.100L Introduction to Computer Science and Programming Using Python — Fall 2022
- للاستعلام عن كيفية الاستشهاد بهذه المواد أو شروط الاستخدام، راجع: <https://ocw.mit.edu/terms>