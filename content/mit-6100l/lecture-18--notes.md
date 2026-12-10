---
book: mit-6100l
chapter: lecture-18
slug: notes
lang: ar
title: "المحاضرة 18: المزيد من دوال الأصناف في Python (More Python Class Methods)"
---

# More Python class methods (المحاضرة 18: المزيد من دوال الأصناف في Python)

## Sources, attribution and license (المصادر والنسبة والترخيص)

هذه ترجمة عربية لمادة مقرّرة من MIT OpenCourseWare:

> Ana Bell. 6.100L Introduction to CS and Programming using Python, Fall 2022. Massachusetts Institute of Technology: MIT OpenCourseWare, https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/. License: CC BY-NC-SA 4.0.

- صفحة المحاضرة الرسمية على OCW: <https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-18-more-python-class-methods/>
- الشرائح (ملف PDF): <https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec18_pdf/> — والملف المباشر: <https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec18.pdf>
- ملفات الشيفرة للتمرين: <https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec18_code_py/>
- **Transcript (النص الكامل)** للمحاضرة على OCW: <https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec18/>
- رخصة CC BY-NC-SA 4.0: <https://creativecommons.org/licenses/by-nc-sa/4.0/>
- شروط الاستخدام في MIT OCW: <https://ocw.mit.edu/terms/>

**منهج الترجمة:** عنوان واحد وترجمة عربية لكل شريحة من شرائح الملف الأصلي (41 شريحة). المواضع التي يعرض فيها النص المستخرَج عمودين متجاورين (صنف ونسخة، أو `SimpleFraction` و`Fraction`) نُقلت إلى جداول. **docstrings (سلاسل التوثيق)** تُركت بالإنجليزية كما هي. الأشكال لم تُضمَّن.

## Slide 1: **more python class methods** (الشريحة 1: عنوان المحاضرة)

- MORE PYTHON CLASS METHODS
- (download slides and .py files to follow along)
- 6.100L Lecture 18 — Ana Bell

## Slide 2: **implementing the class vs. using the class** (الشريحة 2: منظوران لكتابة الشيفرة)

| **Implementing the class (تنفيذ الصنف)** | **Using the class (استخدام الصنف)** |
|---|---|
| اكتب الشيفرة من منظور جديد كائن من نوع | استعمل كائن النوع الجديد في الشيفرة |
| **Define the class (عرّف الصنف)** | **Create instances (أنشئ نسخًا)** |
| عرّف سمات البيانات (**ما هو** الكائن) | أجرِ عمليات عليها |
| عرّف الدوال (**كيف تُستخدم** الكائن) | |
| الصنف يلتزم بشكل تجريدي الخصائص والسلوكيات المشتركة | النسخ لها قيم محدّدة لسماتها |

## Slide 3: **recall the coordinate class** (الشريحة 3: تذكّر صنف الإحداثيّ)
- تعريف الصنف يخبر Python **blueprint (بالمخطّط)** لنوع `Coordinate`

```python
class Coordinate(object):
    """ A coordinate made up of an x and y value """
    def __init__(self, x, y):
        """ Sets the x and y values """
        self.x = x
        self.y = y

    def distance(self, other):
        """ Returns euclidean dist between two Coord obj """
        x_diff_sq = (self.x-other.x)**2
        y_diff_sq = (self.y-other.y)**2
        return (x_diff_sq + y_diff_sq)**0.5
```

## Slide 4: **adding methods to the coordinate class** (الشريحة 4: إضافة دوال إلى صنف `Coordinate`)
- الدوال هي دوال تعمل مع كائنات من هذا النوع وحدها

```python
class Coordinate(object):
    """ A coordinate made up of an x and y value """
    def __init__(self, x, y):
        """ Sets the x and y values """
        self.x = x
        self.y = y

    def distance(self, other):
        """ Returns euclidean dist between two Coord obj """
        x_diff_sq = (self.x-other.x)**2
        y_diff_sq = (self.y-other.y)**2
        return (x_diff_sq + y_diff_sq)**0.5

    def to_origin(self):
        """ always sets self.x and self.y to 0,0 """
        self.x = 0
        self.y = 0
```

## Slide 5: **making coordinate instances** (الشريحة 5: إنشاء نسخ `Coordinate`)
- إنشاء النسخ يُنشئ كائنات `Coordinate` فعلية في الذاكرة
- يمكن التعامل مع هذه الكائنات
- استخدم **dot notation (ترميز النقطة)** لاستدعاء الدوال والوصول إلى سمات البيانات

```python
c = Coordinate(3,4)
origin = Coordinate(0,0)
print(f"c's x is {c.x} and origin's x is {origin.x}")
print(c.distance(origin))
c.to_origin()
print(c.x, c.y)
```

## Slide 6: **class definition vs. class instance** (الشريحة 6: تعريف الصنف مقابل نسخة من الصنف)

| تعريف صنف لنوع كائن | نسخة من صنف |
|---|---|
| **type (اسم الصنف هو النوع)** | النسخة كائن واحد محدّد |
| الصنف مُعرَّف بشكل عام (generically) | قيم سمات البيانات تختلف بين النسخ |
| استخدم `self` للإشارة إلى نسخة ما أثناء تعريف الصنف | |
| `(self.x – self.y)**2` | `c1 = Coordinate(1,2)` / `c2 = Coordinate(3,4)` |
| `self` **parameter (مُدخَل)** للدوال في تعريف الصنف | لـ `c1` و `c2` قيمتا سمات بيانات مختلفتان `c1.x` و `c2.x` لأنهما كائنان مختلفان |
| النسخة تملك بنية الصنف | |
| الصنف يعرّف البيانات والدوال المشتركة عبر جميع النسخ | |

## Slide 7: **using classes to build other classes** (الشريحة 7: استخدام الأصناف لبناء أصناف أخرى)
- مثال: استخدم `Coordinate` لبناء `Circle` (دوائر)
- سيستخدم تنفيذنا سمتَي بيانات
  - كائن `Coordinate` يمثّل **center (المركز)**
  - كائن `int` يمثّل **radius (نصف القطر)**

```text
Center coordinate
radius
```

## Slide 8: **definition and instances** (الشريحة 8: صنف `Circle`: التعريف والنسخ)
```python
class Circle(object):
    def __init__(self, center, radius):
        self.center = center
        self.radius = radius

center = Coordinate(2, 2)
my_circle = Circle(center, 2)
```

## Slide 9: **you try it** (الشريحة 9: جرّب بنفسك)
- أضِف شيفرةً داخل دالة `init` تتحقّق من أنّ نوع `center` هو كائن `Coordinate` وأنّ نوع `radius` هو `int`. إن لم يكن أيٌّ منهما من هذين النوعين، **raise (ارفع)** خطأ `ValueError`.

```python
def __init__(self, center, radius):
    self.center = center
    self.radius = radius
```

## Slide 10: **definition and instances** (الشريحة 10: صنف `Circle`: التعريف والنسخ)
```python
class Circle(object):
    def __init__(self, center, radius):
        self.center = center
        self.radius = radius

    def is_inside(self, point):
        """ Returns True if point is in self, False otherwise """
        return point.distance(self.center) < self.radius

center = Coordinate(2, 2)
my_circle = Circle(center, 2)
p = Coordinate(1,1)
print(my_circle.is_inside(p))
```

## Slide 11: **you try it** (الشريحة 11: جرّب بنفسك)
- هل الدالتان التاليتان في صنف `Circle` متكافئتان وظيفيًا؟

```python
class Circle(object):
    def __init__(self, center, radius):
        self.center = center
        self.radius = radius

    def is_inside1(self, point):
        return point.distance(self.center) < self.radius

    def is_inside2(self, point):
        return self.center.distance(point) < self.radius
```

## Slide 12: **example: fractions** (الشريحة 12: مثال: الكسور)
- أنشئ نوعًا جديدًا يمثّل عددًا ككسر
- التمثيل الداخلي هو عددان صحيحان
  - **numerator (البسط)**
  - **denominator (المقام)**
- الواجهة، أي الدوال، أي كيفية التفاعل مع كائنات `Fraction`
  - الجمع، الطرح
  - **invert (عكس الكسر)**
- لنكتبها معًا!

## Slide 13: **need to create instances** (الشريحة 13: نحتاج إلى إنشاء نسخ)
```python
class SimpleFraction(object):
    def __init__(self, n, d):
        self.num = n
        self.denom = d
```

## Slide 14: **multiply fractions** (الشريحة 14: ضرب الكسور)
```python
class SimpleFraction(object):
    def __init__(self, n, d):
        self.num = n
        self.denom = d

    def times(self, oth):
        top = self.num*oth.num
        bottom = self.denom*oth.denom
        return top/bottom
```

## Slide 15: **add fractions** (الشريحة 15: جمع الكسور)
```python
class SimpleFraction(object):
    def __init__(self, n, d):
        self.num = n
        …………
        self.denom = d

    def plus(self, oth):
        top = self.num*oth.denom + self.denom*oth.num
        bottom = self.denom*oth.denom
        return top/bottom
```

## Slide 16: **let’s try it out** (الشريحة 16: لنجرّبها)
```python
f1 = SimpleFraction(3, 4)
f2 = SimpleFraction(1, 4)
print(f1.num)
print(f1.denom)
print(f1.plus(f2))
print(f1.times(f2))
```

| الأمر | النتيجة |
|---|---|
| `f1.num` | `3` |
| `f1.denom` | `4` |
| `f1.plus(f2)` | `1.0` |
| `f1.times(f2)` | `0.1875` |

## Slide 17: **you try it** (الشريحة 17: جرّب بنفسك)
- أضِف دالتين تعكسان كائن الكسر وفق المواصفات التالية:

```python
class SimpleFraction(object):
    """ A number represented as a fraction """
    def __init__(self, num, denom):
        self.num = num
        self.denom = denom

    def get_inverse(self):
        """ Returns a float representing 1/self """
        pass

    def invert(self):
        """ Sets self's num to denom and vice versa.
        Returns None. """
        pass

# Example:
f1 = SimpleFraction(3,4)
print(f1.get_inverse())
f1.invert()
print(f1.num, f1.denom)

# prints 1.33333333 (note this one returns value)
# prints 4 3
```

- الأولى تُعيد قيمة، والثانية تعمل على سمات البيانات داخليًا دون `return`.

## Slide 18: **let’s try it out with more things** (الشريحة 18: لنجرّبها مع أشياء أخرى)
```python
f1 = SimpleFraction(3, 4)
f2 = SimpleFraction(1, 4)
print(f1.num)
print(f1.denom)
print(f1.plus(f2))
print(f1.times(f2))
print(f1)
print(f1 * f2)
```

| الأمر | النتيجة |
|---|---|
| `f1.num` | `3` |
| `f1.denom` | `4` |
| `f1.plus(f2)` | `1.0` |
| `f1.times(f2)` | `0.1875` |
| `print(f1)` | `<__main__.SimpleFraction object at 0x00000234A8C41DF0>` |
| `print(f1 * f2)` | `Error!` |

## Slide 19: **special operators implemented with dunder methods** (الشريحة 19: معاملات خاصة نُنفَّذها بدوال «dunder»)
- رموز مثل `+`، `-`، `==`، `<`، `>`، `len()`، `print` وغيرها الكثير هي **shorthand notations (ترميزات مختصرة)**
- في الكواليس، تُستبدل هذه بدالة!

<https://docs.python.org/3/reference/datamodel.html#basic-customization>

- يمكنك تجاوز هذه العمليات لتعمل مع صنفك

## Slide 20: **special operators implemented with dunder methods** (الشريحة 20: المعاملات الخاصة نُنفَّذها بدوال «dunder»)

- عرِّفها بشرطة سفلية مزدوجة قبل الاسم و/أو بعده

| الدالة | المعامل المكافئ |
|---|---|
| `__add__(self, other)` | `self + other` |
| `__sub__(self, other)` | `self - other` |
| `__mul__(self, other)` | `self * other` |
| `__truediv__(self, other)` | `self / other` |
| `__eq__(self, other)` | `self == other` |
| `__lt__(self, other)` | `self < other` |
| `__len__(self)` | `len(self)` |
| `__str__(self)` | `print(self)` |
| `__float__(self)` | `float(self)` أي **cast (التحويل)** |
| `__pow__` | `self**other` |
| وغيرها | … |

## Slide 21: **printing our own data types** (الشريحة 21: طباعة أنواع البيانات الخاصة بنا)
فاصل: كيف نتحكّم في تمثيل كائناتنا عند الطباعة؟

## Slide 22: **print representation of an object** (الشريحة 22: اطبع تمثيل الكائن)
```text
>>> c = Coordinate(3,4)
>>> print(c)
<__main__.Coordinate object at 0x7fa918510488>
```

- تمثيل الطباعة الافتراضي غير مفيد
- عرّف دالة `__str__` لصنفك
- تستدعي Python دالة `__str__` عند استخدامها مع `print` على كائن صنفك
- **أنت تقرّر ماذا تفعل!** لنقل إنّنا عندما نطبع كائن `Coordinate` نريد أن نُظهر

```text
>>> print(c)
<3,4>
```

## Slide 23: **defining your own print method** (الشريحة 23: عرّف دالة الطباعة الخاصة بك)
```python
class Coordinate(object):
    def __init__(self, xval, yval):
        self.x = xval
        self.y = yval

    def distance(self, other):
        x_diff_sq = (self.x-other.x)**2
        y_diff_sq = (self.y-other.y)**2
        return (x_diff_sq + y_diff_sq)**0.5

    def __str__(self):
        return "<"+str(self.x)+","+str(self.y)+">"
```

## Slide 24: **wrapping your head around types and classes** (الشريحة 24: لنسمي الأمر أن نفهم الأنواع والأصناف)
- يمكنك سؤال Python عن نوع نسخة كائن

```text
>>> c = Coordinate(3,4)
>>> print(c)
<3,4>
>>> print(type(c))
<class __main__.Coordinate>
```

- هذا منطقيّ، لأنّ

```text
>>> print(Coordinate)
<class __main__.Coordinate>
>>> print(type(Coordinate))
<type 'type'>
```

- استخدم `isinstance()` للتحقّق ممّا إذا كان كائن ما هو `Coordinate`

```text
>>> print(isinstance(c, Coordinate))
True
```

## Slide 25: **example: fractions with dunder methods** (الشريحة 25: مثال: الكسور بدوال «dunder»)
- أنشئ نوعًا جديدًا يمثّل عددًا ككسر
- التمثيل الداخلي هو عددان صحيحان
  - البسط (numerator)
  - المقام (denominator)
- الواجهة، أي الدوال، أي كيفية التفاعل مع كائنات `Fraction`
  - الجمع، الطرح، الضرب، القسمة، للعمل مع `+`، `-`، `*`، `/`
  - طباعة التمثيل، والتحويل إلى `float`
  - عكس الكسر
- لنكتبها معًا!

## Slide 26: **create & print instances** (الشريحة 26: إنشاء النسخ والطباعة)
```python
class Fraction(object):
    def __init__(self, n, d):
        self.num = n
        self.denom = d

    def __str__(self):
        return str(self.num) + "/" + str(self.denom)
```

## Slide 27: **let’s try it out** (الشريحة 27: لنجرّبها)
```python
f1 = Fraction(3, 4)
f2 = Fraction(1, 4)
f3 = Fraction(5, 1)
print(f1)
print(f2)
print(f3)
```

| الأمر | النتيجة |
|---|---|
| `print(f1)` | `3/4` |
| `print(f2)` | `1/4` |
| `print(f3)` | `5/1` |

حسنًا، لكنه يبدو غريبًا!

## Slide 28: **you try it** (الشريحة 28: جرّب بنفسك)
- عدّل دالة `str` لتمثّل `Fraction` كبسط فقط عندما يكون المقام 1. وإلا فإنّ تمثيله هو البسط ثم `/` ثم المقام.

```python
class Fraction(object):
    def __init__(self, num, denom):
        self.num = num
        self.denom = denom

    def __str__(self):
        return str(self.num) + "/" + str(self.denom)

# Example:
a = Fraction(1,4)
b = Fraction(3,1)
print(a)
# prints 1/4
print(b)
# prints 3
```

## Slide 29: **implementing `+ - * /` and `float`** (الشريحة 29: تنفيذ المعاملات `+ - * /` و `float()` (IMPLEMENTING `+ - * /` `float()`))

فاصل: ننتقل الآن من الطباعة إلى العمليات الحسابية على الكسور.

## Slide 30: **comparing method vs. dunder method** (الشريحة 30: مقارنة بين الدالة العادية ودالة «dunder»)
| `SimpleFraction` | `Fraction` |
|---|---|
| `def times(self, oth):` | `def __mul__(self, other):` |
| `top = self.num*oth.num` | `top = self.num*other.num` |
| `bottom = self.denom*oth.denom` | `bottom = self.denom*other.denom` |
| `return top/bottom` | `return Fraction(top, bottom)` |

## Slide 31: **lets try it out** (الشريحة 31: لنجرّبها)
```python
a = Fraction(1,4)
b = Fraction(3,4)
c = a * b
print(a)
print(c)
```

| الأمر | النتيجة |
|---|---|
| `print(a)` | `1/4` |
| `print(c)` | `3/16` |

## Slide 32: **classes can hide details** (الشريحة 32: الأصناف تستطيع إخفاء التفاصيل)
هذه الثلاثة متكافئة تمامًا:

```python
print(a * b)
print(a.__mul__(b))
print(Fraction.__mul__(a, b))
```

- كل عملية في Python تعود في النهاية إلى استدعاء دالة
- النسخة الأولى تجعل العملية واضحة دون أن نهتمّ بالتفاصيل الداخلية!
- **abstraction (التجريد)** في العمل**

## Slide 33: **big idea** (الشريحة 33: الفكرة الكبرى)
- العمليات الخاصة التي كنا نستخدمها ليست سوى دوال في الكواليس.
- أشياء مثل:
  - `print`، `len`
  - `+`، `*`، `-`، `/`، `<`، `>`، `<=`، `>=`، `==`، `!=`
  - `[]`
  - وغيرها كثير!

## Slide 34: **can keep both options by adding a method to cast to a float** (الشريحة 34: يمكننا الإبقاء على الخيارين بإضافة دالة للتحويل إلى `float`)
```python
class Fraction(object):
    def __init__(self, n, d):
        self.num = n
        …………
        self.denom = d

    def __float__(self):
        return self.num/self.denom

c = a * b
print(c)
print(float(c))
```

| الأمر | النتيجة |
|---|---|
| `print(c)` | `3/16` |
| `print(float(c)) | `0.1875` |

## Slide 35: **lets try it out some more** (الشريحة 35: لنجرّبها أكثر)
```python
a = Fraction(1,4)
b = Fraction(2,3)
c = a * b
print(c)
```

| الأمر | النتيجة |
|---|---|
| `print(c)` | `2/12` |

- ليس تمامًا ما قد نتوقّعه! **not reduced (الكسر لم يُبسَّط)**.
- هل يمكننا إصلاح ذلك؟

## Slide 36: **add a method** (الشريحة 36: أضِف دالة)
```python
class Fraction(object):
    …………
    def reduce(self):
        def gcd(n, d):
            while d != 0:
                (d, n) = (n%d, d)
            return n

        if self.denom == 0:
            return None
        elif self.denom == 1:
            return self.num
        else:
            greatest_common_divisor = gcd(self.num, self.denom)
            top = int(self.num/greatest_common_divisor)
            bottom = int(self.denom/greatest_common_divisor)
            return Fraction(top, bottom)

c = a*b
print(c)
print(c.reduce())
```

| الأمر | النتيجة |
|---|---|
| `print(c)` | `2/12` |
| `print(c.reduce())` | `1/6` |

## Slide 37: **we have some improvements to make** (الشريحة 37: لدينا بعض التحسينات المطلوبة)
نفس دالة `reduce` أعلاه، لكنّها تحتوي على ملاحظة واحدة لم تُستكمل في الشريحة:

```python
class Fraction(object):
    …………
    def reduce(self):
        def gcd(n, d):
            while d != 0:
                (d, n) = (n%d, d)
            return n

        if self.denom == 0:
            return None
        elif self.denom == 1:
            s
            return self.num
        else:
            greatest_common_divisor = gcd(self.num, self.denom)
            top = int(self.num/greatest_common_divisor)
            bottom = int(self.denom/greatest_common_divisor)
            return Fraction(top, bottom)
```

> **ملاحظة المترجم:** يظهر في الشريحة سطر مبتور `s` فوق `return self.num` في فرع `self.denom == 1`. لم يُخمَّن مضمونه، ونُصَّ على ما يظهر في النص المستخرَج فقط.

## Slide 38: **check the types, they’re different** (الشريحة 38: تحقّق من الأنواع، فهي مختلفة)
```python
a = Fraction(4,1)
b = Fraction(3,9)
ar = a.reduce()
br = b.reduce()
print(ar, type(ar))
print(br, type(br))
c = ar * br
```

| الأمر | النتيجة |
|---|---|
| `print(ar, type(ar))` | `4 <class 'int'>` |
| `print(br, type(br))` | `1/3 <class '__main__.Fraction'>` |

## Slide 39: **you try it** (الشريحة 39: جرّب بنفسك)
- عدّل الشيفرة لتُعيد كائن `Fraction` عندما يكون المقام 1

```python
class Fraction(object):
    def reduce(self):
        def gcd(n, d):
            while d != 0:
                (d, n) = (n%d, d)
            return n

        if self.denom == 0:
            return None
        elif self.denom == 1:
            return self.num
        else:
            greatest_common_divisor = gcd(self.num, self.denom)
            top = int(self.num/greatest_common_divisor)
            bottom = int(self.denom/greatest_common_divisor)
            return Fraction(top, bottom)

# Example:
f1 = Fraction(5,1)
print(f1.reduce())

# prints 5/1
# not 5
```

## Slide 40: **why oop and bundling the data in this way?** (الشريحة 40: لماذا البرمجة الكينونية وتجميع البيانات بهذه الطريقة؟)
- الشيفرة منظّمة و**modular (قابلة للتقسيم إلى وحدات)**
- الشيفرة سهلة الصيانة
- من السهل البناء على الكائنات للحصول على كائنات أكثر تعقيدًا
- **decomposition (التفكيك)** والتجريد (abstraction) في العمل مع أصناف Python**
- تجميع البيانات والسلوكيات يعني أنّك تستطيع استخدام الكائنات باتّساق
- دوال «dunder» مُجرَّدة خلف عمليات مشتركة، لكنّها دوال في الكواليس!

## Slide 41: **MIT OpenCourseWare** (الشريحة 41: MIT OpenCourseWare)

- <https://ocw.mit.edu>
- 6.100L Introduction to Computer Science and Programming Using Python — Fall 2022
- للاستعلام عن كيفية الاستشهاد بهذه المواد أو شروط الاستخدام، راجع: <https://ocw.mit.edu/terms>