---
book: mit-6100l
chapter: lecture-06
slug: notes
lang: ar
title: "Lecture 6: Bisection search (المحاضرة 6: البحث بالتنصيف)"
---

# Bisection search (المحاضرة 6: البحث بالتنصيف)

## Sources, attribution and license (المصادر والنسبة والترخيص)

المادة الأصلية: **آنا بيل (Ana Bell)**، **MIT OpenCourseWare (MIT OCW)**، معهد ماساتشوستس للتكنولوجيا، مقرر **6.100L: مقدمة في علوم الحاسوب والبرمجة باستخدام Python**، **خريف 2022 (Fall 2022)**.

- [صفحة المحاضرة الرسمية](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-6-bisection-search/).
- [صفحة الشرائح الرسمية](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec06_pdf/).
- [ملف الشرائح الأصلي، PDF](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec06.pdf).
- [ملف شيفرة المحاضرة الأصلي](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec06_code.py).
- [تفريغ المحاضرة على OCW](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec06/) (النسخة الإنجليزية الرسمية).

هذه ترجمة وتكييف عربي غير رسمي وفق [رخصة CC BY-NC-SA 4.0: النسبة–غير التجاري–المشاركة بالمثل](https://creativecommons.org/licenses/by-nc-sa/4.0/)، ولا تعني اعتمادًا أو تأييدًا من MIT أو MIT OCW. [شروط الاستخدام والاستشهاد](https://ocw.mit.edu/terms/).

**منهج الترجمة:** لكل صفحة في ملف الشرائح عنوان مستقل ورقم مطابق. نُقلت الأشكال المتكرّرة إلى جداول تحافظ على تسلسلها. الشيفرة والشفرة الوهمية (pseudocode) محفوظة بالإنجليزية. لم تُضمَّن صور أو صفحات PDF.

## Slide 1: **Bisection search** (الشريحة 1: البحث بالتنصيف)

(نزّل الشرائح وملفات `.py` لمتابعة الشرح).

6.100L، المحاضرة 6 — آنا بيل (Ana Bell).

## Slide 2: **Last lecture** (الشريحة 2: المحاضرة الماضية)

- **floating point numbers (الأعداد العشرية)** تضيف تحديات جديدة:
  - لا يمكن تمثيلها في الذاكرة تمثيلًا تامًّا.
  - العمليات على الأعداد العشرية تُدخل أخطاءً ضئيلة.
  - عمليات متعدّدة على الأعداد العشرية تُضخّم الأخطاء.

- **guess and check (تخمين وتحقّق)** يعدّ **ints (الأعداد الصحيحة)** واحدًا تلو الآخر بوصفه حلًّا للمشكلة.
- **approximation methods (طرق التقريب)** تعدّ باستخدام **float increment (زيادة عشرية)**.
  - لا يمكن التحقق من حلّ ما، لكن يمكن التحقق ممّا إذا كان الحلّ يعطي قيمة ضمن **epsilon (إبسيلون)**.

## Slide 3: **Recap: square root finding** (الشريحة 3: مراجعة: إيجاد الجذر التربيعي مع شرط التوقّف وبزيادة كبيرة)

- السهم الأزرق هو الـ **guess (التخمين)**.
- السهم الأخضر هو `guess**2`.

القيمة `x = 54321`، ومعها إيبسيلون.

::: {.kind recap}
**ملاحظة المترجم:** يبيّن الرسم على خطّ الأعداد موضع التخمين وموضع `guess**2` بالأسهم، وهما متغيّران يتغيّران مع كلّ خطوة في محاضرة 5. أُعيد هنا ذكر المبدأ فقط لأنّ نصّ PDF المستخرَج لا يحفظ مواضع الأسهم على المحور، ولم يُستدلّ على أرقام لم تُذكر في الملف.
:::

## Slide 4: **Recap of the approximation method** (الشريحة 4: مراجعة على طريقة التقريب لإيجاد جذر تربيعي «قريب كفاية»)

```python
x = 54321
epsilon = 0.01
num_guesses = 0
guess = 0.0
increment = 0.0001
while abs(guess**2 - x) >= epsilon and guess**2 <= x:
    guess += increment
    num_guesses += 1
print('num_guesses =', num_guesses)
if abs(guess**2 - x) >= epsilon:
    print('Failed on square root of', x)
else:
    print(guess, 'is close to square root of', x)
```

## Slide 5: **Bisection search** (الشريحة 5: البحث بالتنصيف)

شريحة عنوان.

## Slide 6: **Chance to win big bucks** (الشريحة 6: فرصة لربح مبلغ كبير)

- لنفرض أنّني ألصقت ورقةً من مئة دولار في صفحة معيّنة من كتاب مدرسي طوله 448 صفحة.
- إن استطعت تخمين الصفحة في 8 محاولات أو أقلّ حصلتَ على مبلغ كبير.
- وإن أخفقتَ حصلتَ على تقدير راسب (F).
- هل ترغب في اللعب؟
- والآن لنفرض أنّني في كلّ محاولة أخبرك إن كنتَ مصيبًا، أم أنها أقلّ من المطلوب، أم أعلى من المطلوب.
- هل ترغب في اللعب في هذه الحالة؟

## Slide 7: **Bisection search, continued** (الشريحة 7: البحث بالتنصيف)

- يصلح لتطبيقه على المسائل التي تكون فيها إجاباتها الممكنة ذات **inherent order (ترتيب متأصّل)**.
- لنفرض أنّنا نعرف الإجابة تقع داخل **interval (مجال)** ما.
  - خمّن الـ **midpoint (نقطة المنتصف)** في هذا المجال.
  - إن لم تكن الإجابة، فافحص: هل الإجابة أكبر أم أصغر من نقطة المنتصف؟
  - غيّر المجال.
  - كرّر.

- يقسم هذا العملية مجموعة الأشياء المطلوب فحصها إلى نصفها في كلّ مرحلة.
- **exhaustive search (البحث الشامل)** يقلّصها من N إلى N-1 في كلّ خطوة.
- الـ bisection search يقلّصها من N إلى N/2.

## Slide 8: **Logarithmic growth is better** (الشريحة 8: النموّ اللوغاريتمي (Logarithmic Growth) أفضل)

- يقسم هذا العملية مجموعة الأشياء المطلوب فحصها إلى نصفها في كلّ مرحلة.
- هذه هي الخاصية المميِّزة للنموّ اللوغاريتمي.

- مقارنة بين **algorithms (خوارزميتين)**: guess and check مقابل bisection search.
  - الفحص واحدًا تلو الآخر بشكل تكراري **linear (خطّي)** في عدد التخمينات الممكنة.
  - الفحص بتخمين نقطة المنتصف **logarithmic (لوغاريتمي)** في عدد التخمينات الممكنة.
  - الخوارزمية اللوغاريتميّة أكثر كفاءة بكثير.

## Slide 9: **An analogy** (الشريحة 9: تشبيه)

- لنفرض أنّنا أجبرناك على الجلوس في الصفّ مرتّبين أبجديًّا، من الزاوية الأمامية اليسرى إلى الزاوية الخلفية اليمنى.
- للعثور على طالب بعينه، أستطيع أن أسأل الشخص الموجود في منتصف القاعة عن اسمه.
- وبناءً على الإجابة، أستطيع أن أستبعد النصف الخلفي أو النصف الأمامي من القاعة كلها.
- وأكرر هذه العملية حتى أعثر على الشخص الذي أبحث عنه.

## Slide 10: **Bisection search for square root** (الشريحة 10: البحث بالتنصيف للجذر التربيعي)

- لنفرض أنّنا نعرف أنّ الإجابة تقع بين 0 و x.
- بدلًا من تجريب الأشياء واحدًا تلو الآخر بدءًا من الصفر، لننتقل بدلًا من ذلك إلى اختيار رقم من منتصف هذا المجال.

على خطّ الأعداد: من 0 إلى x، وعند g نقطة مختارة.

- إن كنّا محظوظين تكون هذه الإجابة قريبة كفاية.

## Slide 11: **Bisection search for square root, continued** (الشريحة 11: البحث بالتنصيف للجذر التربيعي)

- إن لم تكن قريبة كفاية: هل التخمين `g` كبيرٌ أم صغير؟
- إن كان `g**2 > x` نعرف أنّ `g` كبير؛ إذن نبحث الآن في المجال الأصغر.

على خطّ الأعداد: من 0 إلى x، وعند `g` و `new g` نقطتان متتاليتان.

## Slide 12: **Bisection search for square root, continued** (الشريحة 12: البحث بالتنصيف للجذر التربيعي)

- وإن كان هذا `g` الجديد مثلًا بحيث `g**2 < x`، نعرف أنه صغير؛ إذن نبحث الآن في المجال الأكبر.

على خطّ الأعداد: من 0 إلى x، وعند `g` و `new g` و `next g`.

- في كلّ مرحلة نُقلّص مجال القيم التي نبحث فيها إلى النصف.

## Slide 13: **Bisection search for square root, continued** (الشريحة 13: البحث بالتنصيف للجذر التربيعي)

- وإن كان هذا `g` التالي مثلًا بحيث `g**2 < x`، نعرف أنه صغير؛ إذن نبحث الآن في المجال الأكبر.

على خطّ الأعداد: من 0 إلى x، وعند `g` و `next g` و `latest g`.

- في كلّ مرحلة نُقلّص مجال القيم التي نبحث فيها إلى النصف.

## Slide 14: **Big idea** (الشريحة 14: الفكرة الكبرى)

البحث بالتنصيف (bisection search) يستفيد من خصائص المسألة:

1. **search space (فضاء البحث)** له ترتيب.
2. يمكننا أن نعرف إن كان التخمين أقلّ من اللازم أو أعلى من اللازم.

## Slide 15: **You try it!** (الشريحة 15: جرّب بنفسك!)

- أنت تخمّن رمز دخول من 4 أرقام. كلّ ما يخبرك به الهاتف هو: هل تخمينك صحيح أم لا. هل تستطيع استخدام البحث بالتنصيف لتخمّن الرمز بسرعة وبالصحّة؟

**ملاحظة المترجم:** السؤال يمثّل حالة لا يصلح فيها البحث بالتنصيف، لأنّ لوحة المفاتيح لا تقدّم ترتيبًا أو تغذية راجعة «أعلى/أدنى» — وهذا هو المقصود من التمرين.

## Slide 16: **You try it!, continued** (الشريحة 16: جرّب بنفسك!)

- أنت تلعب لعبة تخمين قاسية جدًا: أن تخمّن رقمًا **تمامًا**. صديقٌ في ذهنه رقم عشري بين 0 و 10 (بدقّة غير محدودة). التغذية الراجعة على تخمينك هي: صحيح، أم أعلى، أم أدنى. هل تستطيع استخدام البحث بالتنصيف لتخمّن الرقم بسرعة وبالصحّة؟

## Slide 17: **Slow square root using approximation methods** (الشريحة 17: الجذر التربيعي البطيء باستخدام طرق التقريب)

```python
x = 54321
epsilon = 0.01
num_guesses = 0
guess = 0.0
increment = 0.00001
while abs(guess**2 - x) >= epsilon and guess**2 <= x:
    guess += increment
    num_guesses += 1
print('num_guesses =', num_guesses)
if abs(guess**2 - x) >= epsilon:
    print('Failed on square root of', x)
else:
    print(guess, 'is close to square root of', x)
```

## Slide 18: **Fast square root** (الشريحة 18: الجذر التربيعي السريع)

```python
x = 54321
epsilon = 0.01
num_guesses = 0

while abs(guess**2 - x) >= epsilon:

    num_guesses += 1
print('num_guesses =', num_guesses)
print(guess, 'is close to square root of', x)
```

## Slide 19: **Fast square root, continued** (الشريحة 19: الجذر التربيعي السريع)

```python
x = 54321
epsilon = 0.01
num_guesses = 0
low = 0
high = x
guess = (high + low)/2.0
while abs(guess**2 - x) >= epsilon:

    num_guesses += 1
print('num_guesses =', num_guesses)
print(guess, 'is close to square root of', x)
```

## Slide 20: **Fast square root, continued** (الشريحة 20: الجذر التربيعي السريع)

```python
x = 54321
epsilon = 0.01
num_guesses = 0
low = 0
high = x
guess = (high + low)/2.0
while abs(guess**2 - x) >= epsilon:
    if guess**2 < x :
    else:
    num_guesses += 1
print('num_guesses =', num_guesses)
print(guess, 'is close to square root of', x)
```

## Slide 21: **Fast square root, continued** (الشريحة 21: الجذر التربيعي السريع)

```python
x = 54321
epsilon = 0.01
num_guesses = 0
low = 0
high = x
guess = (high + low)/2.0
while abs(guess**2 - x) >= epsilon:
    if guess**2 < x :
        low = guess
    else:
    num_guesses += 1
print('num_guesses =', num_guesses)
print(guess, 'is close to square root of', x)
```

## Slide 22: **Fast square root, continued** (الشريحة 22: الجذر التربيعي السريع)

```python
x = 54321
epsilon = 0.01
num_guesses = 0
low = 0
high = x
guess = (high + low)/2.0
while abs(guess**2 - x) >= epsilon:
    if guess**2 < x :
        low = guess
    else:
        high = guess
    num_guesses += 1
print('num_guesses =', num_guesses)
print(guess, 'is close to square root of', x)
```

## Slide 23: **Fast square root, continued** (الشريحة 23: الجذر التربيعي السريع)

(رابط Python Tutor لمتابعة تنفيذ الشيفرة خطوة بخطوة).

```python
x = 54321
epsilon = 0.01
num_guesses = 0
low = 0
high = x
guess = (high + low)/2.0
while abs(guess**2 - x) >= epsilon:
    if guess**2 < x :
        low = guess
    else:
        high = guess
    guess = (high + low)/2.0
    num_guesses += 1
print('num_guesses =', num_guesses)
print(guess, 'is close to square root of', x)
```

## Slide 24: **Logarithmic growth is better** (الشريحة 24: النموّ اللوغاريتمي أفضل)

- **brute force search (البحث بالقوة الغاشمة)** عن جذر 54321 استغرق أكثر من 23 مليون تخمين (23M).
- بالـ bisection search انخفض العدد إلى 30 تخمينًا فقط!
- سنقضي وقتًا أطول في هذا لاحقًا، لكننا نقول إنّ طريقة الـ brute force search **خطّية** في حجم المسألة، لأنّ عدد الخطوات ينمو خطّيًّا كلّما زاد حجم المسألة.
- الـ bisection search **لوغاريتمي** في حجم المسألة، لأنّ عدد الخطوات ينمو لوغاريتميًا مع حجم المسألة.

| فضاء البحث | التخمين |
|---|---|
| التخمين الأوّل | $N/2$ |
| التخمين الثاني | $N/4$ |
| التخمين $k$-th | $N/2^k$ |

- التخمين يتقارب في رتبة $\log_2 N$ خطوة.

## Slide 25: **Why?** (الشريحة 25: لماذا؟)

$$N/2^k = 1$$

$$N = 2^k$$

$$k = \log(N)$$

- نصل إلى $N/2^k = 1$، أي بعد $k$ تخمينات يكون متبقٍّ تخمين واحد فقط لفحصه.
- هذا يخبرنا بـ $N$ بدلالة $k$.
- نحلّ المعادلة لإيجاد $k$.
- هذا يخبرنا بـ $k$ بدلالة $N$.
- إذن: يستغرق الأمر $k$ خطوة عند استخدام البحث بالتنصيف.
- أي: يستغرق الأمر $\log(N)$ خطوة عند استخدام البحث بالتنصيف.

## Slide 26: **Does it always work?** (الشريحة 26: هل ينجح هذا دائمًا؟)

- جرّب تشغيل الشيفرة عند قيمة $x$ بحيث $0 < x < 1$.
- إن كان $x < 1$ فنحن نبحث من 0 إلى x.
- لكنّنا نعرف أنّ الجذر التربيعي أكبر من x وأصغر من 1.
- عدّل الشيفرة لتختار فضاء البحث حسب قيمة x.

## Slide 27: **You try it: bisection search for square root with 0 < x < 1** (الشريحة 27: جرّب بنفسك: البحث بالتنصيف — الجذر التربيعي عند 0 < x < 1)

```python
x = 0.5
epsilon = 0.01

guess = (high + low)/2
while abs(guess**2 - x) >= epsilon:
    if guess**2 < x:
        low = guess
    else:
        high = guess
    guess = (high + low)/2.0
print(f'{str(guess)} is close  to square root of {str(x)}')
```

## Slide 28: **Bisection search for square root for all x values** (الشريحة 28: البحث بالتنصيف — الجذر التربيعي لكل قيم x)

```python
x = 0.5
epsilon = 0.01
if x >= 1:
    low = 1.0
    high = x
else:
    low = x
    high = 1.0
guess = (high + low)/2
while abs(guess**2 - x) >= epsilon:
    if guess**2 < x:
        low = guess
    else:
        high = guess
    guess = (high + low)/2.0
print(f'{str(guess)} is close  to square root of {str(x)}')
```

## Slide 29: **Some observations** (الشريحة 29: بعض الملاحظات)

- البحث بالتنصيف يخفض زمن الحساب بشكل جذري — التميّز في اختيار طريقة توليد التخمينات مهم.
- فضاء البحث يصغر بسرعة في البداية ثم ببطء (بالمقياس المطلق، لكن ليس كنسبة من فضاء البحث).
- ينجح في المسائل التي تملك خاصية **ordering (الترتيب)**.

## Slide 30: **You try it!** (الشريحة 30: جرّب بنفسك!)

- اكتب شيفرة تنفّذ البحث بالتنصيف لتجد الجذر التكعيبي لمكعّبات موجبة ضمن الـ epsilon معيّن. ابدأ بـ:

```python
cube = 27
epsilon = 0.01
low = 0
high = cube
```

## Slide 31: **Newton-Raphson** (الشريحة 31: نيوتن–رافسون)

- **algorithm (خوارزمية)** تقريبية عامّة لإيجاد جذور **polynomial (كثير الحدود)** في متغيّر واحد:

$$p(x) = a_n x^n + a_{n-1}x^{n-1} + \dots + a_1 x + a_0$$

- أثبت نيوتن ورافسون أنّه إذا كان $g$ تقريبًا للجذر، فإنّ

$$g - \frac{p(g)}{p'(g)}$$

تقريبٌ أفضل؛ حيث $p'$ هو مشتقّة $p$.

- جرّب أن تستخدم هذه الفكرة لإيجاد الجذر التربيعي لـ x.
- نريد أن نجد $r$ بحيث $p(r) = 0$.
- مثلًا: لإيجاد الجذر التربيعي لـ 24، نجد جذر $p(x) = x^2 - 24$.

## Slide 32: **Intuition — link** (الشريحة 32: حدس — رابط)

شريحة تحوي رابطًا ومشاهد متحرّكة لشرح الفكرة بصريًا.

## Slide 33: **Newton-Raphson root finder** (الشريحة 33: برنامج إيجاد الجذر بنيوتن–رافسون)

- حالة بسيطة لكثير الحدود: $x^2 - k$
- المشتقّة الأولى: $2x$
- تقول طريقة نيوتن–رافسون: إن كان لدينا تخمين $g$ لجذر $k$، فإنّ تخمينًا أفضل هو:

$$g - \frac{g^2 - k}{2g}$$

- وهذا يجد في النهاية تقريبًا للجذر التربيعي لـ $k$!

## Slide 34: **Newton-Raphson root finder, continued** (الشريحة 34: برنامج إيجاد الجذر بنيوتن–رافسون)

- طريقة أخرى لتوليد تخمينات يمكننا فحصها؛ وهي **كفؤة جدًّا**.

```python
epsilon = 0.01
k = 24.0
guess = k/2.0
num_guesses = 0
while abs(guess*guess - k) >= epsilon:
    num_guesses += 1
    guess = guess - (((guess**2) - k)/(2*guess))
print('num_guesses = ' + str(num_guesses))
print('Square root of ' + str(k) + ' is about ' + str(guess))
```

## Slide 35: **Iterative algorithms** (الشريحة 35: الخوارزميات التكرارية)

- طرق **guess and check (تخمين وتحقّق)** تقوم على إعادة استخدام الشيفرة نفسها.
  - استخدم **looping construct (بنية تكرار)**.
  - ولّد **guesses (تخمينات)** (هذا هو الفارق المهم بين الـ algorithms).
  - افحص وتابع.

- توليد التخمينات:
  - **exhaustive enumeration (التعداد الشامل)**.
  - **approximation algorithm (خوارزمية تقريبية)**.
  - bisection search.
  - Newton-Raphson (لإيجاد الجذور).

## Slide 36: **Summary** (الشريحة 36: الخلاصة)

- في مسائل كثيرة لا يمكننا إيجاد الإجابة الدقيقة.
  - نحتاج إلى السعي وراء إجابة «جيدة كفاية» باستخدام التقريب.
- عند اختبار الأعداد العشرية:
  - من المهمّ أن نفهم كيف يمثّلها الحاسوب في النظام الثنائي.
  - من المهمّ أن نفهم لماذا نستخدم «قريب كفاية» ولا نستخدم `==`.

- الـ bisection search سريع، لكنّه يعمل في المسائل التي تملك:
  - طرفين.
  - ترتيبًا في القيم.
  - **feedback (تغذية راجعة)** على التخمينات (أدنى، أعلى، صحيح، إلخ).

- Newton-Raphson طريقة ذكية لإيجاد جذور كثير الحدود.

## Slides 37–41: **Introduction to the next lecture: decomposition and abstraction** (الشرائح <span dir="ltr"><span dir="ltr">37–42</span></span>: مقدّمة إلى المحاضرة التالية (التفكيك والتجريد))

**ملاحظة المترجم:** الشرائح من 37 إلى 42 في ملف PDF هي في الحقيقة مقدّمة للمحاضرة 7 (التفكيك والتجريد)، وقد أدرجها MIT في نهاية ملف المحاضرة 6. نُقلت هنا بترتيبها كما في الملف.

### Slide 37 (الشريحة 37: **decomposition and abstraction (التفكيك والتجريد)**)

شريحة عنوان للمقدّمة.

### Slide 38 (الشريحة 38: **learning to create code (تعلّم إنشاء الشيفرة)**)

- حتى الآن غطّينا آليات اللغة الأساسية: **primitives (أوامر أوّلية)**، تعبيرات معقّدة، **branching (تفرّع)**، **iteration (التكرار)**.
- من حيث المبدأ، أنت تعرف كلّ ما تحتاجه لإنجاز أيّ شيء يمكن إنجازه بالحساب.
- لكنّنا في الواقع لم نعلّمك شيئًا عن مفهومين من أهمّ المفاهيم في البرمجة…

### Slide 39: Decomposition and abstraction (الشريحة 39: التفكيك والتجريد)

- **decomposition (التفكيك)**: كيف نقسم برنامجًا إلى أجزاء مكتفية ذاتيًا يمكن دمجها لحلّ المسألة الحالية.

### Slide 40: Decomposition and abstraction (الشريحة 40: التفكيك والتجريد)

- **abstraction (التجريد)**: كيف نتجاهل التفصيل غير الضروري.

### Slide 41: Decomposition and abstraction (الشريحة 41: التفكيك والتجريد)

- decomposition:
  - في الحالة المثلى يمكن إعادة استخدام الأجزاء في برامج أخرى.
  - «مكتفية ذاتيًا» تعني أنّ الأجزاء ينبغي أن تُنجز الحساب باستخدام المدخلات الممرَّرة إليها والعمليات «الأساسية» فقط.

```python
a = 3.14*2.2*2.2

pi = 3.14
r = 2.2
area = pi*r**2
```

- abstraction:
  - يُستخدم لفصل ما يفعله الشيء عن كيفية فعله له فعلًا.
  - إنشاء الأجزاء وتجريد التفاصيل يتيح لنا كتابة شيفرة معقّدة مع إخفاء التفاصيل، حتى لا نغمر بذلك التعقيد.

```python
# calculate the area of a circle
```

## Slide 42: **Big idea** (الشريحة 42: الفكرة الكبرى)

اجعل الشيفرة سهلة:

- الإنشاء.
- التعديل.
- الصيانة.
- الفهم.

## Slide 43: **MIT OpenCourseWare** (الشريحة 43: MIT OpenCourseWare)

- [MIT OpenCourseWare](https://ocw.mit.edu)
- 6.100L Introduction to Computer Science and Programming Using Python — Fall 2022.
- للاستعلام عن كيفية الاستشهاد بهذه المواد أو عن [شروط الاستخدام](https://ocw.mit.edu/terms)، زيارة: https://ocw.mit.edu/terms.
