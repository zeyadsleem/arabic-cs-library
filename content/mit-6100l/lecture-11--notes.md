---
book: mit-6100l
chapter: lecture-11
slug: notes
lang: ar
title: "المحاضرة 11: الأسماء المستعارة (Aliasing) والاستنساخ (Cloning)"
---

# Aliasing, cloning (الأسماء المستعارة والاستنساخ)

## Sources, attribution and license (المصادر والنسبة والترخيص)

المادة الأصلية: **آنا بيل (Ana Bell)**، **MIT OpenCourseWare (MIT OCW)**، معهد ماساتشوستس للتكنولوجيا، مقرر **6.100L: مقدمة في علوم الحاسوب والبرمجة باستخدام Python**، **خريف 2022 (Fall 2022)**.

- [صفحة المحاضرة الرسمية](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-11-aliasing-cloning/).
- [صفحة الشرائح الرسمية](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec11_pdf/).
- [ملف الشرائح الأصلي، PDF](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec11.pdf).
- [ملف شيفرة المحاضرة الأصلي](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec11_code.py).
- [تفريغ المحاضرة على OCW](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec11/) (النسخة الإنجليزية الرسمية).

هذه ترجمة وتكييف عربي غير رسمي وفق [رخصة CC BY-NC-SA 4.0: النسبة–غير التجاري–المشاركة بالمثل](https://creativecommons.org/licenses/by-nc-sa/4.0/)، ولا تعني اعتمادًا أو تأييدًا من MIT أو MIT OCW. [شروط الاستخدام والاستشهاد](https://ocw.mit.edu/terms/).

**منهج الترجمة:** لكل صفحة في ملف الشرائح عنوان مستقل ورقم مطابق. شرائح التتبّع (التي تتكرّر فيها الشيفرة نفسها مع رسم بياني متغيّر) نُقلت كلّها مع جدول القيم. شرائح «تمارين التتبّع في المنزل» (At Home Tracing Examples) في الأصل قائمة على لقطات شاشة من Python Tutor، وقد نُقل نصّها وحده؛ ولم يُخمَّن محتوى اللقطات. النصّ المستخرَج من ملف PDF يحتوي في الشرائح 33 و35 و37 و39 على عبارة `6.0001 LECTURE 5` متبقّية من عرض قديم أعاد MIT استعماله؛ وقد أُشير إليها في موضعها ولم يُنسب المحتوى إلى مقرر آخر.

## Slide 1: **aliasing, cloning (الأسماء المستعارة والاستنساخ)**
نزّل الشرائح وملفات `.py` لمتابعة الشرح.

6.100L، المحاضرة 11 — آنا بيل (Ana Bell).

## Slide 2: **making a copy of the list (إنشاء نسخة من القائمة)**
- يمكنك إنشاء نسخة من كائن قائمة بمضاعفة كل عناصره (على المستوى الأعلى — Top Level) في كائن قائمة جديد.
- `Lcopy = L[:]`
- هذا يكافئ المرور على `L` وإلحاق كل عنصر في `Lcopy`.
- هذا **لا ينشئ** نسخة من العناصر التي هي قوائم (سنرى كيف نفعل ذلك في نهاية المحاضرة).

```python
Loriginal = [4,5,6]
Lnew = Loriginal[:]
```

| الاسم | القيمة |
| --- | --- |
| `Loriginal` | `[4,5,6]` |
| `Lnew` | `[4,5,6]` |

## Slide 3: **you try it (جرّب بنفسك!)**
اكتب دالة تحقّق هذه المواصفات.

تلميح: اصنع نسخةً لحفظ العناصر، ثم استعمل `L.clear()` لإفراغ القائمة وإعادة ملئها بالعناصر التي تقرّر الاحتفاظ بها.

```python
def remove_all(L, e):
    """
    L is a list
    Mutates L to remove all elements in L that are equal to e
    Returns None
    """
L = [1,2,2,2]

remove_all(L, 2)
print(L)

# prints [1]
```

## Slide 4: **operations on lists: remove (العمليات على القوائم: remove)**
- احذف عنصرًا عند فهرس محدّد بـ `del(L[index])`.
- أزل عنصرًا من نهاية القائمة بـ `L.pop()`، وتُرجِع العنصر المُزال (ويمكن استدعاؤها بفهرس محدّد: `L.pop(3)`).
- أزل عنصرًا محدّدًا بـ `L.remove(element)`:
  - تبحث عن العنصر وتزيله (فهي تُغيّر القائمة).
  - إذا تكرّر العنصر أكثر من مرة، تُزيل أول تكرار.
  - إذا لم يكن العنصر في القائمة، تعطي خطأ.

نفّذ الأسطر التالية بالترتيب:

```python
L = [2,1,3,6,3,7,0] # do below in order
L.remove(2)   # mutates L = [1,3,6,3,7,0]
L.remove(3)   # mutates L = [1,6,3,7,0]
del(L[1])     # mutates L = [1,3,7,0]
a = L.pop()   # returns 0 and mutates L = [1,3,7]
```

## Slide 5: **exercise with remove instead of copy and clear (تمرين باستخدام remove بدلًا من copy وclear)**
- أعد كتابة الشيفرة لتزيل `e` طالما كان لا يزال في القائمة.
- تعمل جيدًا!

```python
def remove_all(L, e):
    """
    L is a list
    Mutates L to remove all elements in L that are equal to e
    Returns None.
    """
while e in L:
    L.remove(e)
```

## Slide 6: **exercise with remove: what if the code looked like this (ماذا لو كانت الشيفرة كذا)**

```python
def remove_all(L, e):
    """
    L is a list
    Mutates L to remove all elements in L that are equal to e
    Returns None.
    """
for elem in L:
    if elem == e:
        L.remove(e)

L = [1,2,2,2]
remove_all(L, 2)
print(L)
# should print [1]
```

## Slide 7: **exercise with remove: adding the name `elem` (إضافة اسم `elem`)**

الشريحة نفسها، والمخطط يُظهر اسم `elem` مربوطًا بالقيمة `2` (وهي أول قيمة في `L`):

| الاسم | القيمة |
| --- | --- |
| `L` | `[1,2,2,2]` |
| `elem` | `2` |

## Slide 8: **exercise with remove: the next step (الخطوة التالية)**

الشريحة نفسها، والقيم بعد أول تكرار:

| الاسم | القيمة |
| --- | --- |
| `L` | `[1,2,2]` |
| `elem` | `2` |

**ملاحظة المترجم:** الشرائح 7 إلى 10 تعرض القيم على جانبي السطر في المستخرَج؛ نُقلت الجداول أعلاه موحّدة، والقيم نفسها هي ما تظهر في الأصل.

## Slide 9: **exercise with remove: the next step, continued (الخطوة التالية، تابع)**

| الاسم | القيمة |
| --- | --- |
| `L` | `[1,2]` |
| `elem` | `2` |

## Slide 10: **exercise with remove: the next step, continued (الخطوة التالية، تابع)**

| الاسم | القيمة |
| --- | --- |
| `L` | `[1,2]` |

**ملاحظة المترجم:** في المستخرَج لقيم `L` المتكرّرة (`[1,2,2,2]` ثم `[1,2,2]` ثم `[1,2]`) تظهر موزّعة على الشرائح 7 إلى 11 بحسب موضع كل رسم بياني.

## Slide 11: **exercise with remove: the result (النتيجة)**

- ليس صحيحًا! لقد أزلنا عناصر أثناء ما كنّا نمرّ على القائمة!

| الاسم | القيمة |
| --- | --- |
| `L` | `[1,2]` |

المتوقّع `[1]`، والمطبوع `[1,2]`.

## Slide 12: **tricky examples overview (لمحة عامة عن الأمثلة الصعبة)**
- **المثال الصعب 1:** حلقة تمرّ على فهارس `L` وتُغيّر `L` في كل مرة (تضيف عناصر أكثر).
- **المثال الصعب 2:** حلقة تمرّ على عناصر `L` مباشرة وتُغيّر `L` في كل مرة (تضيف عناصر أكثر).
- **المثال الصعب 3:** حلقة تمرّ على عناصر `L` مباشرة لكنها تُعيد إسناد `L` إلى كائن جديد في كل مرة.
- **المثال الصعب 4:** حلقة تمرّ على عناصر `L` مباشرة وتُغيّر `L` بإزالة عناصر.

## Slide 13: **tricky example 4 (المثال الصعب 4)**

- رابط Python Tutor لمشاهدة التنفيذ خطوة بخطوة: https://www.pythontutor.com/
- نريد تغيير `L1` لإزالة أي عناصر موجودة أيضًا في `L2`.

```python
def remove_dups(L1, L2):
    for e in L1:
        if e in L2:
            L1.remove(e)

L1 = [10, 20, 30, 40]
L2 = [10, 20, 50, 60]
remove_dups(L1, L2)
```

- `L1` هي `[20,30,40]` لا `[30,40]`. لماذا؟
  - أنت تُغيّر قائمة وأنت تمرّ عليها.
  - بايثون تستعمل عدّادًا داخليًّا يتتبّع الفهرس في الحلقة على القائمة `L1`.
  - التغيير يُغيّر القائمة لكن بايثون لا تُحدّث العدّاد.
  - الحلقة لا ترى العنصر `20` أبدًا.

## Slide 14: **mutation and iteration without clone (التغيير والتكرار بلا استنساخ)**
```python
def remove_dups(L1, L2):
    for e in L1:
        if e in L2:
            L1.remove(e)

L1 = [10, 20, 30, 40]
L2 = [10, 20, 50, 60]
remove_dups(L1, L2)
```

القيم قبل التنفيذ:

| الاسم | القيمة |
| --- | --- |
| `L1` | `[10,20,30,40]` |
| `L2` | `[10,20,50,60]` |
| `e` | — |

## Slide 15: **mutation and iteration without clone: after the iteration (بعد التكرار)**

نفس الشيفرة، والقيم بعد التنفيذ:

| الاسم | القيمة |
| --- | --- |
| `L1` | `[20,30,40]` |
| `L2` | `[10,20,50,60]` |
| `e` | `40` |

## Slide 16: **mutation and iteration without clone: the values now (القيم الآن)**

نفس الشيفرة، ونفس القيم:

| الاسم | القيمة |
| --- | --- |
| `L1` | `[20,30,40]` |
| `L2` | `[10,20,50,60]` |
| `e` | `40` |

## Slide 17: **mutation and iteration without clone: the values now, continued (القيم الآن، تابع)**

نفس الشيفرة، ونفس القيم:

| الاسم | القيمة |
| --- | --- |
| `L1` | `[20,30,40]` |
| `L2` | `[10,20,50,60]` |
| `e` | `40` |

## Slide 18: **mutation and iteration with clone (التغيير والتكرار مع الاستنساخ)**
- اصنع **clone (نسخة)** بـ `[:]`.

| النسخة الصحيحة | النسخة الخاطئة |
| --- | --- |
| `def remove_dups(L1, L2):` | `def remove_dups(L1, L2):` |
| `L1_copy = L1[:]` | `for e in L1:` |
| `for e in L1_copy:` | `if e in L2:` |
| `if e in L2:` | `L1.remove(e)` |
| `L1.remove(e)` | |

- النسخة الجديدة تعمل!
  - مرّ على نسخة.
  - غيّر القائمة الأصلية، لا النسخة.
  - الفهرسة صارت متّسقة.

## Slide 19: **mutation and iteration with clone: before execution (قبل التنفيذ)**

```python
def remove_dups(L1, L2):
    L1_copy = L1[:]
    for e in L1_copy:
        if e in L2:
            L1.remove(e)

L1 = [10, 20, 30, 40]
L2 = [10, 20, 50, 60]
remove_dups(L1, L2)
```

| الاسم | القيمة |
| --- | --- |
| `L1_copy` | `[10,20,30,40]` |
| `L1` | `[10,20,30,40]` |
| `L2` | `[10,20,50,60]` |
| `e` | — |

## Slide 20: **mutation and iteration with clone: the first step (الخطوة الأولى)**

| الاسم | القيمة |
| --- | --- |
| `L1_copy` | `[10,20,30,40]` |
| `L1` | `[20,30,40]` |
| `L2` | `[10,20,50,60]` |
| `e` | `10` |

## Slide 21: **mutation and iteration with clone: the same step (الخطوة نفسها)**

| الاسم | القيمة |
| --- | --- |
| `L1_copy` | `[10,20,30,40]` |
| `L1` | `[20,30,40]` |
| `L2` | `[10,20,50,60]` |
| `e` | `20` |

## Slide 22: **mutation and iteration with clone: the second step (الخطوة الثانية)**

| الاسم | القيمة |
| --- | --- |
| `L1_copy` | `[10,20,30,40]` |
| `L1` | `[30,40]` |
| `L2` | `[10,20,50,60]` |
| `e` | `30` |

## Slide 23: **mutation and iteration with clone: the same step, continued (الخطوة نفسها، تابع)**

| الاسم | القيمة |
| --- | --- |
| `L1_copy` | `[10,20,30,40]` |
| `L1` | `[30,40]` |
| `L2` | `[10,20,50,60]` |
| `e` | `40` |

## Slide 24: **mutation and iteration with clone: after finishing (بعد الانتهاء)**

| الاسم | القيمة |
| --- | --- |
| `L1_copy` | `[10,20,30,40]` |
| `L1` | `[30,40]` |
| `L2` | `[10,20,50,60]` |

## Slide 25: **aliasing (الأسماء المستعارة)**
- قد تكون المدينة معروفة بـ**many names (أسماء كثيرة)**.
- صفات مدينة: **small (صغيرة)**، **tech-savvy (متقنة التقنية)**.
- كل الألقاب تشير إلى المدينة نفسها.

| الاسم | الصفات قبل | الصفات بعد |
| --- | --- | --- |
| Boston | `small` و`tech-savvy` | `small` و`tech-savvy` و`snowy` |
| The Hub | `small` و`tech-savvy` | `small` و`tech-savvy` و`snowy` |
| Beantown | `small` و`tech-savvy` | `small` و`tech-savvy` و`snowy` |
| Athens of America | `small` و`tech-savvy` | `small` و`tech-savvy` و`snowy` |

- أضف صفة جديدة إلى لقب واحد… ثمفكل الأسماء المستعارة تشير جميعًا إلى الصفة الجديدة.

## Slide 26: **mutation and iteration with an alias (التغيير والتكرار مع الاسم المستعار)**
`L1_copy = L1`

- علامة الإسناد `=` على كائن قابل للتغيير تنشئ **alias (اسمًا مستعارًا)**، لا **clone (نسخة)**.

| النسخة بالاسم المستعار | النسخة الصحيحة |
| --- | --- |
| `def remove_dups(L1, L2):` | `def remove_dups(L1, L2):` |
| `L1_copy = L1` | `L1_copy = L1[:]` |
| `for e in L1_copy:` | `for e in L1_copy:` |
| `if e in L2:` | `if e in L2:` |
| `L1.remove(e)` | `L1.remove(e)` |

- استعمال إسناد بسيط دون إنشاء نسخة:
  - ينشئ اسمًا مستعارًا للقائمة (الكائن نفسه مُشارًا إليه باسم آخر).
  - هذا مثل المرور على `L` نفسها، فهو لا يعمل!

## Slide 27: **mutation and iteration with an alias: the values (القيم)**

```python
def remove_dups(L1, L2):
    L1_copy = L1
    for e in L1_copy:
        if e in L2:
            L1.remove(e)

L1 = [10, 20, 30, 40]
L2 = [10, 20, 50, 60]
remove_dups(L1, L2)
```

| الاسم | القيمة |
| --- | --- |
| `L1_copy` | `10,20,30,40` |
| `L1` | `[20,30,40]` |
| `L2` | `[10,20,50,60]` |
| `e` | `40` |

**ملاحظة المترجم:** `L1_copy` و`L1` اسمان لكائن واحد، ولذلك لا تظهر لقيمة `L1_copy` قوسان مربّعان منفصلة في الأصل.

## Slide 28: **big idea (الفكرة الكبرى)**
> عندما تمرّر قائمة كـ**parameter (معامل)** إلى دالة، فأنت تصنع اسمًا مستعارًا. **actual parameter (المعامل الفعلي)**، من استدعاء الدالة هو اسم مستعار لـ**formal parameter (المعامل الصوري)**، من تعريف الدالة.

## Slide 29: **aliases: in a function call (في نداء الدالة)**

```python
def remove_dups(L1, L2):
    L1_copy = L1
    for e in L1_copy:
        if e in L2:
            L1.remove(e)

La = [10, 20, 30, 40]
Lb = [10, 20, 50, 60]
remove_dups(La, Lb)
print(La)
```

| الاسم في النطاق العام | الاسم في نطاق الدالة | القيمة |
| --- | --- | --- |
| `La` | `L1` | `[20,30,40]` |
| `Lb` | `L2` | `[10,20,50,60]` |
| — | `L1_copy` | `[10,20,30,40]` |
| — | `e` | `40` |

## Slide 30: **aliases, shallow copies and deep copies (الأسماء المستعارة والنسخ السطحي والعميق)**
شريحة عنوان تعلن موضوعًا جديدًا.

## Slide 31: **control copying (التحكّم في النسخ)**
- **assignment (الإسناد)** ينشئ فقط **new pointer (مؤشّرًا جديدًا)** إلى الكائن نفسه.

```python
old_list = [[1,2],[3,4],[5,'foo']]
new_list = old_list
new_list[2][1] = 6

print("New list:", new_list)  # New list: [[1,2],[3,4],[5,6]]
print("Old list:", old_list)  # Old list: [[1,2],[3,4],[5,6]]
```

- فالتغيير في كائن واحد يغيّر الآخر.
- الرسم البياني: كلا الاسمين `old_list` و`new_list` يشيران إلى الكائن نفسه، وفيه `[1,2]` و`[3,4]` و`[5,6]` بعد التغيير.

## Slide 32: **shallow copying (النسخ السطحي)**
- لنفترض أننا نريد إنشاء نسخة من قائمة، لا مجرّد مؤشّر مشترك.
- **shallow copying (النسخ السطحي)** يفعل هذا على المستوى الأعلى من القائمة.
- وهو مكافئ للصيغة `[:]`.
- **أي عناصر قابلة للتغيير لا تُنسخ.**
- استعمل هذا عندما تحتوي قائمتك على كائنات غير قابلة للتغيير فقط.

```python
import copy

old_list = [[1,2],[3,4],[5,6]]
new_list = copy.copy(old_list)
print("New list:", new_list)
print("Old list:", old_list)
```

**ملاحظة المترجم:** الشريحة تحمل في أصلها عبارة `6.0001 LECTURE 5` متبقّية من عرض قديم في الملف؛ وهي ليست إشارة إلى مقرر آخر، بل أثر باقٍ في ملف MIT نفسه، وقد أُشير إليها هنا للشفافية.

## Slide 33: **control copying: shallow copy code (شيفرة النسخ السطحي)**

```python
old_list = [[1,2],[3,4],[5,6]]
new_list = copy.copy(old_list)
print("New list:", new_list)  # New list: [[1,2],[3,4],[5,6]]
print("Old list:", old_list)  # Old list: [[1,2],[3,4],[5,6]]
```

الرسم البياني: `old_list` و`new_list` كائنان مختلفان في المستوى الأعلى، وفي كلٍّ منهما القوائم الفرعية نفسها `[1,2]` و`[3,4]` و`[5,6]` مشتركة.

**ملاحظة المترجم:** في هذه الشريحة أيضًا تتبقّى في الملف الأصلي عبارة `6.0001 LECTURE 5` من عرض قديم.

## Slide 34: **control copying: changing the top-level structure (تغيير البنية الأعلى)**

- الآن نغيّر البنية في المستوى الأعلى.

```python
import copy

old_list = [[1,2],[3,4],[5,6]]
new_list = copy.copy(old_list)
old_list.append([7,8])

print("New list:", new_list)
print("Old list:", old_list)
```

## Slide 35: **control copying: the result (النتيجة)**

```python
old_list = [[1,2],[3,4],[5,6]]
new_list = copy.copy(old_list)
old_list.append([7,8])

print("New list:", new_list)  # New list: [[1,2],[3,4],[5,6]]
print("Old list:", old_list)  # Old list: [[1,2],[3,4],[5,6],[7,8]]
```

الرسم البياني: `old_list` صار `[1,2]` و`[3,4]` و`[5,6]` و`[7,8]`، بينما `new_list` بقي `[1,2]` و`[3,4]` و`[5,6]`.

**ملاحظة المترجم:** في هذه الشريحة أيضًا تتبقّى في الملف الأصلي عبارة `6.0001 LECTURE 5` من عرض قديم.

## Slide 36: **control copying: changing an element in a substructure (تغيير عنصر في بنية فرعية)**

- لكن إذا غيّرنا عنصرًا في إحدى البنى الفرعية، فهما **shared (مشتركة)**!
- إذا لم تكن عناصرك قابلة للتغيير فليست هذه مشكلة.

```python
import copy

old_list = [[1,2],[3,4],[5,6]]
new_list = copy.copy(old_list)
old_list.append([7,8])
old_list[1][1] = 9

print("New list:", new_list)
print("Old list:", old_list)
```

## Slide 37: **control copying: the result (النتيجة)**

```python
old_list = [[1,2],[3,4],[5,6]]
new_list = copy.copy(old_list)
old_list.append([7,8])
old_list[1][1] = 9

print("New list:", new_list)  # New list: [[1,2],[3,9],[5,6]]
print("Old list:", old_list)  # Old list: [[1,2],[3,9],[5,6],[7,8]]
```

الرسم البياني: البنية الفرعية `[3,4]` صارت `[3,9]` في الكائنين معًا، لأنها مشتركة.

**ملاحظة المترجم:** في هذه الشريحة أيضًا تتبقّى في الملف الأصلي عبارة `6.0001 LECTURE 5` من عرض قديم.

## Slide 38: **deep copy (النسخة العميقة)**
- إذا أردنا أن تكون كل البنى نسخًا جديدة، نحتاج إلى **deep copy (نسخة عميقة)**.
- استعمل النسخة العميقة عندما قد تحتوي قائمتك على عناصر قابلة للتغيير، لضمان نسخ كل بنية في كل مستوى.

```python
import copy

old_list = [[1,2],[3,4],[5,6]]

new_list = copy.deepcopy(old_list)
old_list.append([7,8])
old_list[1][1] = 9

print("New list:", new_list)
print("Old list:", old_list)
```

## Slide 39: **control copying: the deep copy result (نتيجة النسخة العميقة)**

```python
old_list = [[1,2],[3,4],[5,6]]

new_list = copy.deepcopy(old_list)
old_list.append([7,8])
old_list[1][1] = 9

print("New list:", new_list)  # New list: [[1,2],[3,4],[5,6]]
print("Old list:", old_list)  # Old list: [[1,2],[3,9],[5,6],[7,8]]
```

الرسم البياني: في `old_list` البنية الفرعية `[3,9]`، وفي `new_list` البنية الفرعية `[3,4]` — أي نسختان مستقلّتان تمامًا.

**ملاحظة المترجم:** في هذه الشريحة أيضًا تتبقّى في الملف الأصلي عبارة `6.0001 LECTURE 5` من عرض قديم.

## Slide 40: **lists in memory (القوائم في الذاكرة)**
- افصل بين فكرة الـ **object (الكائن)** والاسم الذي نمنحه لهذا الكائن.
  - القائمة كائن في الذاكرة.
  - اسم المتغيّر يشير إلى الكائن.
- القوائم قابلة للتغيير وتتصرّف بشكل مختلف عن الأنواع غير القابلة للتغيير.
- استعمال علامة المساواة بين كائنات قابلة للتغيير ينشئ **aliases (أسماء مستعارة)**.
  - المتغيّران يشيران إلى الكائن نفسه في الذاكرة.
  - أي متغيّر يشير إلى ذلك الكائن يتأثّر بتغيير الكائن، حتى لو كان التغيير بالإشارة إلى اسم آخر.
- إذا أردت نسخة، فأنت تطلب من بايثون صراحةً أن يصنع نسخة.
- العبارة المفتاحية التي ينبغي أن تحفظها عند العمل مع القوائم هي **side effects (الآثار الجانبية)**، وبخاصة عند التعامل مع الأسماء المستعارة — اسمان يشيران إلى البنية نفسها في الذاكرة.
- Python Tutor هو أعزّ صديق يساعدك على ترتيب هذا الأمر: http://www.pythontutor.com/

## Slide 41: **why lists and tuples? (لماذا القوائم والصفوف؟)**
- إذا كان الـ **mutation (التغيير)** يسبب كل هذه المشاكل، فلماذا نريد القوائم أصلًا؟ أليست الصفوف تكفي؟
  - **efficiency (الكفاءة):** إذا كنّا نجرّسل تسلسلات كبيرة جدًا، فلا نريد نسخَها كاملة في كل مرة نغيّر فيها عنصرًا.
- إذا كانت القوائم تفعل كل ما تفعله الصفوف تقريبًا، فلماذا نريد القوائم أصلًا؟
  - **immutable structures (البنى غير القابلة للتغيير)** قد تكون ذات قيمة كبيرة في سياق أنواع الكائنات الأخرى.
  - لا نريد أن تغيّر شيفرة أخرى بالخطأ بيانات مهمة؛ الصفوف تحمي من ذلك.
  - وقد تكون أسرع قليلًا.

## Slide 42: **at home tracing examples (تمارين تتبّع في المنزل)**
أمثلة تتبّع في المنزل تعرض الـ **aliasing** والـ **cloning**.

**ملاحظة المترجم:** نصّ هذه الشريحة فقير، وقد اعتمد في الأصل على لقطات شاشة من Python Tutor والرسوم البيانية المميّزة. لم تُضمَّن اللقطات هنا لأن ترخيصها غير واضح داخل مادة OCW، ولم يُخمَّن محتواها.

## Slide 43: **aliases (الأسماء المستعارة)**
- `hot` اسم مستعار لـ`warm` — تغيير أحدهما يغيّر الآخر!
- الدالة `append()` لها أثر جانبي.

**ملاحظة المترجم:** بقية الشريحة لقطات شاشة من Python Tutor لا يمكن نقلها بترخيص واضح، ولذلك لم تُنقل.

## Slide 44: **aliases, continued (الأسماء المستعارة، تابع)**
- `hot` اسم مستعار لـ`warm` — تغيير أحدهما يغيّر الآخر!
- الدالة `append()` لها أثر جانبي.

**ملاحظة المترجم:** بقية الشريحة لقطات شاشة من Python Tutor لا يمكن نقلها بترخيص واضح، ولذلك لم تُنقل.

## Slide 45: **cloning a list (استنساخ قائمة)**
- أنشئ قائمة جديدة وانسخ كل عنصر فيها باستخدام **clone**.

```python
chill = cool[:]
```

**ملاحظة المترجم:** بقية الشريحة لقطات شاشة من Python Tutor لا يمكن نقلها بترخيص واضح، ولذلك لم تُنقل.

## Slide 46: **cloning a list, continued (استنساخ قائمة، تابع)**
- أنشئ قائمة جديدة وانسخ كل عنصر فيها باستخدام **clone**.

```python
chill = cool[:]
```

**ملاحظة المترجم:** بقية الشريحة لقطات شاشة من Python Tutor لا يمكن نقلها بترخيص واضح، ولذلك لم تُنقل.

## Slide 47: **cloning a list, continued (استنساخ قائمة، تابع)**
- أنشئ قائمة جديدة وانسخ كل عنصر فيها باستخدام **clone**.

```python
chill = cool[:]
```

**ملاحظة المترجم:** بقية الشريحة لقطات شاشة من Python Tutor لا يمكن نقلها بترخيص واضح، ولذلك لم تُنقل.

## Slide 48: **lists of lists of lists of… (قوائم من قوائم…)**
- يمكن أن تكون القوائم **nested lists**.
- **side effects** ما زالت ممكنة بعد التغيير.

**ملاحظة المترجم:** بقية الشريحة لقطات شاشة من Python Tutor لا يمكن نقلها بترخيص واضح، ولذلك لم تُنقل.

## Slide 49: **lists of lists of lists of…, continued (قوائم من قوائم…، تابع)**
- يمكن أن تكون القوائم **nested lists**.
- **side effects** ما زالت ممكنة بعد التغيير.

**ملاحظة المترجم:** بقية الشريحة لقطات شاشة من Python Tutor لا يمكن نقلها بترخيص واضح، ولذلك لم تُنقل.

## Slide 50: **lists of lists of lists of…, continued (قوائم من قوائم…، تابع)**
- يمكن أن تكون القوائم **nested lists**.
- **side effects** ما زالت ممكنة بعد التغيير.

**ملاحظة المترجم:** بقية الشريحة لقطات شاشة من Python Tutor لا يمكن نقلها بترخيص واضح، ولذلك لم تُنقل.

## Slide 51: **lists of lists of lists of…, continued (قوائم من قوائم…، تابع)**
- يمكن أن تكون القوائم **nested lists**.
- **side effects** ما زالت ممكنة بعد التغيير.

**ملاحظة المترجم:** بقية الشريحة لقطات شاشة من Python Tutor لا يمكن نقلها بترخيص واضح، ولذلك لم تُنقل.

## Slide 52: **lists of lists of lists of…, continued (قوائم من قوائم…، تابع)**
- يمكن أن تكون القوائم **nested lists**.
- **side effects** ما زالت ممكنة بعد التغيير.

**ملاحظة المترجم:** بقية الشريحة لقطات شاشة من Python Tutor لا يمكن نقلها بترخيص واضح، ولذلك لم تُنقل.

## Slide 53: **lists of lists of lists of…, continued (قوائم من قوائم…، تابع)**
- يمكن أن تكون القوائم **nested lists**.
- **side effects** ما زالت ممكنة بعد التغيير.

**ملاحظة المترجم:** بقية الشريحة لقطات شاشة من Python Tutor لا يمكن نقلها بترخيص واضح، ولذلك لم تُنقل.

## Slide 54: **MIT OpenCourseWare (بيانات النشر)**

https://ocw.mit.edu

مقرر 6.100L: مقدمة في علوم الحاسوب والبرمجة باستخدام Python، خريف 2022.

للاطّلاع على كيفية الاستشهاد بهذه المواد أو على شروط الاستخدام: https://ocw.mit.edu/terms.
