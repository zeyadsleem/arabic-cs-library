---
book: mit-6100l
chapter: recitations
slug: rec2
lang: ar
title: "Recitation 2 (الجلسة التطبيقية 2: النصوص، والتكرار)"
---

# Recitation 2 (الجلسة التطبيقية 2)

## Sources, attribution and license (المصادر والنسبة والترخيص)

المادة الأصلية: ****Ana Bell (آنا بيل)****، **MIT OpenCourseWare (MIT OCW)**، معهد ماساتشوستس للتكنولوجيا، مقرر **6.100L: مقدمة في علوم الحاسوب والبرمجة باستخدام Python**، **خريف 2022 (Fall 2022)**.

- [صفحة الجلسة الرسمية على OCW](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_rec02_zip/).

هذه ترجمة وتكييف عربي غير رسمي وفق [رخصة CC BY-NC-SA 4.0: النسبة–غير التجاري–المشاركة بالمثل](https://creativecommons.org/licenses/by-nc-sa/4.0/)، ولا تعني اعتمادًا أو تأييدًا من MIT أو MIT OCW. [شروط الاستخدام والاستشهاد](https://ocw.mit.edu/terms/).

**منهج الترجمة:** لكل عنوان في الملخّص الأصلي عنوان مستقل، وحُفظ ترتيب العناوين والمحاور والشيفرة والتذكيرات كما في الأصل. الشيفرة محفوظة بالإنجليزية، ولم تُترجَم أسماء الدوال ولا الكلمات المفتاحية ولا أسماء المتغيّرات. لم تُضمَّن صور.

**ملاحظة المترجم:** المصدر ملف Word. فقد استخراج النصّ بعض المسافات البادئة، وفصل سهمَي الشرح اللذين كانا داخل سطر واحد إلى نصّ مستقل. وعوّضت علامات التنصيص المنحنية « “ ” » و« ‘ ’ » وشرطة الطرح « – » بعلامات ASCII حتى تعمل الشيفرة كما كُتبت، وأُبقيت الأخطاء الواردة في الأصل كما هي.

## Related lecture (المحاضرة المرتبطة)

تُرافق هذه الجلسة التطبيقية [المحاضرة 3: **Iteration (التكرار)**](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-3-iteration/). ويعرض ملخّصها مراجعةً لما في المحاضرتين 2 و3: **Strings (النصوص)** والإدخال/الإخراج (Input/Output) و**Branching (تفرّع)**، ثم **Looping Mechanisms (آليات التكرار)**.

## Reminders (تذكيرات)

6.100L، الجلسة التطبيقية <span dir="ltr"><span dir="ltr">2 — 16</span></span> سبتمبر 2022.

- مسابقة MQ 2 الأربعاء المقبل.
- التسليم المرحلي في منتصف مجموعة المسائل PS1 مستحقّ الأربعاء المقبل.
- تمارين الإصبع قبل كلّ محاضرة.

## Lecture 2 recap: strings, input/output and branching (مراجعة المحاضرة 2: النصوص، والإدخال/الإخراج، والتفريع)

### Strings (النصوص)

- نوع بيانات جديد — وهو تسلسل من المحارف.

```python
my_string = "Hello world!"
```

- يمكن فهرستها وتقطيعها:

```python
my_string[0]  # outputs "H"
my_string[2]  # outputs "l"
my_string[-1]  # outputs "!"
my_string[-2]  # outputs "d"
my_string[1:3]  # outputs "el"
```

- ويمكننا دمج النصوص:

```python
my_new_string = my_string + ' ' + my_string
```

### Input (الإدخال)

- انتهينا من الأمر `input`.
- أيّ شيء يدخله المستخدم يُقرأ ككائن **string object (كائن السلسلة النصية)**!

```python
x = input("Enter a string:  ")  # what the user inputs is assigned to x as a string
```

- ويمكن تحويل مُدخل المستخدم إلى عدد صحيح:

```python
x_as_int = int(input("enter and int: "))  # here x will be an integer
```

### Output (الإخراج)

- انتهينا من الأمر `print`.

```python
print(x)
```

- الفاصلة تُدمج مع مسافة بينها:

```python
print(("x = ", x)
```

- عبارات `print` مفيدة جدًّا في **debugging (تصحيح الأخطاء)**! وخصوصًا لرؤية ما يحدث داخل الحلقات.

### Branching (التفريع)

- الفكرة أنّنا نريد تنفيذ كتل معيّنة فقط إذا تحقّقت شروط محدّدة.
- ننشئ بنية شيفرة تتحقّق من حاجتنا.

**مثال **example branching (مثال على التفريع)**:**

```python
x = 2
if x == 3:
    print("x is 3!")
elif x == 2:
    print("x is 2!")
else:
    print("x is neither 2 or 3")
```

## Lecture 3 recap: loops and iteration (مراجعة المحاضرة 3: الحلقات وطرق التكرار)

### Looping Mechanisms (آليات التكرار)

- المرور على مجالات من الأعداد.
- المرور على عناصر سلسلة نصية.
- الفكرة الرئيسة — نريد تكرار الأشياء عدّة مرّات، أي إعادة استخدام الشيفرة.

### `for` loops (حلقات `for`)

- لحلقات `for` مجال محدَّد مسبقًا تعمل ضمنه.

```python
for i in range(x):
```

- حيث `i` يمرّ من 0 إلى `x-1`.

```python
for char in s:
```

- حيث `char` سلسلة نصية تأخذ قيمة كلّ محرف في `s` على التوالي.

### `while` loops (حلقات `while`)

- لحلقات `while` شرط تفحصه لتقرّر هل تواصل العمل؛ فهي تعمل إلى أن لم يعد ذلك الشرط محقَّقًا.

```python
counter = 0
while counter < 3:
print(counter)
counter += 1
```