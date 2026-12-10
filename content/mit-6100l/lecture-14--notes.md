---
book: mit-6100l
chapter: lecture-14
slug: notes
lang: ar
title: "المحاضرة 14: القواميس (Dictionaries)"
---

# Dictionaries (المحاضرة 14: القواميس)

## Sources, attribution and license (المصادر والنسبة والترخيص)

هذه ترجمة عربية لمادة مقرّرة من MIT OpenCourseWare:

> Ana Bell. 6.100L Introduction to CS and Programming using Python, Fall 2022. Massachusetts Institute of Technology: MIT OpenCourseWare, https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/. License: CC BY-NC-SA 4.0.

- صفحة المحاضرة الرسمية على OCW: <https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-14-dictionaries/>
- الشرائح (ملف PDF): <https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec14_pdf/> — والملف المباشر: <https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec14.pdf>
- ملفات الشيفرة للتمرين: <https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec14_code_py/>
- **Transcript (النص الكامل)** للمحاضرة على OCW: <https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec14/>
- رخصة CC BY-NC-SA 4.0: <https://creativecommons.org/licenses/by-nc-sa/4.0/>
- شروط الاستخدام في MIT OCW: <https://ocw.mit.edu/terms/>

**منهج الترجمة:** عنوان واحد وترجمة عربية لكل شريحة من شرائح الملف الأصلي (40 شريحة). المواضع التي يعرض فيها النص المستخرَج عمودين متجاورين (القائمة والقاموس) نُقلت إلى جداول. شرائح مخططات الذاكرة (memory block) نُقلت إلى جداول، وعمودا «المفتاح» و«القيمة» في جدول المقارنة أُعيد إقرانهما وفق ترتيب الشرائح. الأشكال لم تُضمَّن.

## Slide 1: **dictionaries** (الشريحة 1: عنوان المحاضرة)

- DICTIONARIES
- (download slides and .py files to follow along)
- 6.100L Lecture 14 — Ana Bell

## Slide 2: **how to store student info** (الشريحة 2: كيف نخزّن معلومات الطلبة؟)
- لنفترض أننا نريد تخزين معلومات درجات مجموعة من الطلبة واستخدامها.
- يمكننا التخزين باستخدام **قوائم منفصلة لكل نوع من المعلومات**:

```python
names = ['Ana', 'John', 'Matt', 'Katy']
grades = ['A+' , 'B' , 'A' , 'A' ]
microquizzes = ...
psets = ...
```

- تُخزَّن المعلومات موزّعة على قوائم عند **index (المؤشر)** نفسه**، وكل مؤشر يشير إلى معلومات شخص مختلف.
- الوصول إلى المعلومات غير مباشر: تجد الموضع في القوائم المقابل للشخص، ثم تستخرج.

## Slide 3: **how to access student info** (الشريحة 3: كيف نصل إلى معلومات الطلبة؟)
```python
def get_grade(student, name_list, grade_list):
    i = name_list.index(student)
    grade = grade_list[i]
    return (student, grade)
```

- تصبح الشيفرة فوضوية إذا كان لدينا الكثير من المعلومات المختلفة التي يجب تتبّعها، مثل: قائمة منفصلة لدرجات الاختبارات المصغّرة (microquiz)، وقائمة لدرجات الواجبات (pset)، وهكذا.
- يجب صيانة قوائم كثيرة وتمريرها كوسائط.
- يجب دائمًا الفهرسة باستخدام أعداد صحيحة.
- يجب تذكّر تغيير عدّة قوائم عند إضافة معلومات أو تحديثها.

## Slide 4: **how to store and access student info** (الشريحة 4: كيف نخزّن معلومات الطلبة ونصل إليها؟)
- البديل هو استخدام **قائمة من القوائم**:

```python
eric = ['eric', ['ps', [8, 4, 5]], ['mq', [6, 7]]]
ana = ['ana', ['ps', [10, 10, 10]], ['mq', [9, 10]]]
john = ['john', ['ps', [7, 6, 5]], ['mq', [8, 5]]]
grades = [eric, ana, john]
```

- عندئذ يمكننا الوصول بالبحث في القوائم، لكن الشيفرة تبقى فوضوية:

```python
def get_grades(who, what, data):
    for stud in data:
        if stud[0] == who:
            for info in stud[1:]:
                if info[0] == what:
                    return who, info

print(get_grades('eric', 'mq', grades))
print(get_grades('ana', 'ps', grades))
```

## Slide 5: **a better and cleaner way – a dictionary** (الشريحة 5: طريقة أفضل وأنظف — قاموس)
- من الجيد أن نستخدم **بنية بيانات واحدة**، بلا قوائم منفصلة.
- من الجيد أن نفهرس العنصر الذي يهمّنا مباشرةً.
- **dictionary (قاموس)** في Python يحتوي على **entries (مُدخَلات)** تربط **key:value (مفتاحًا بقيمة)**.

مقارنة تخطيطية بين قائمة وقاموس:

| القائمة | القاموس |
|---|---|
| `0` → Elem 1 | Key 1 → Val 1 |
| `1` → Elem 2 | Key 2 → Val 2 |
| `2` → Elem 3 | Key 3 → Val 3 |
| `3` → Elem 4 | Key 4 → Val 4 |
| … | … |

## Slide 6: **big idea** (الشريحة 6: الفكرة الكبرى)
- **Dict value (قيمة القاموس)** تشير إلى القيمة المرتبطة **key (بمفتاح)**.
- قد تختلط هذه المصطلحات أحيانًا مع **regular value (القيمة العادية)** لمتغيّر ما.

## Slide 7: **a python dictionary** (الشريحة 7: قاموس في Python)
- نخزّن أزواج البيانات في مُدخَل واحد:
  - **key (مفتاح)**: أي كائن غير قابل للتغيير (any immutable object):
    - `str` و `int` و `float` و `bool` و `tuple` وغيرها.
  - **value (قيمة)**: أي كائن بيانات:
    - كل ما سبق، إضافةً إلى القوائم والقواميس الأخرى.

مثال:

```python
my_dict = {}
d = {4:16}

grades = {'Ana':'B', 'Matt':'A', 'John':'B', 'Katy':'A'}
```

والتخطيط:

| المفتاح | القيمة |
|---|---|
| `'Ana'` | `'B'` |
| `'Matt'` | `'A'` |
| `'John'` | `'B'` |
| `'Katy'` | `'A'` |

## Slide 8: **dictionary lookup** (الشريحة 8: البحث في القاموس)
- شبيهة بالفهرسة في قائمة:

```python
grades = {'Ana':'B', 'Matt':'A', 'John':'B', 'Katy':'A'}
grades['John']   # → يُقوَّم إلى 'B'
grades['Grace']  # → يعطي KeyError
```

- يبحث عن **key (المفتاح)**.
- يُعيد **value (القيمة)** المرتبطة بهذا المفتاح.
- إذا لم يُعثر على المفتاح، تحصل على خطأ.
- لا يوجد تعبير بسيط يُعيد المفتاح انطلاقًا من قيمة ما!

## Slide 9: **you try it** (الشريحة 9: جربها بنفسك!)
- اكتب دالة وفق هذه المواصفة:

```python
def find_grades(grades, students):
    """ grades is a dict mapping student names (str) to grades (str)
    students is a list of student names
    Returns a list containing the grades for students (in same order) """
    # for example
    d = {'Ana':'B', 'Matt':'C', 'John':'B', 'Katy':'A'}
    print(find_grades(d, ['Matt', 'Katy']))  # returns ['C', 'A']
```

## Slide 10: **big idea** (الشريحة 10: الفكرة الكبرى)
- الحصول على قيمة من القاموس مسألة **indexing with a key (فهرسة بمفتاح)** فقط.
- **لا حاجة** إلى **loop (حلقة)**.

## Slide 11: **dictionary operations: add, change and delete** (الشريحة 11: عمليات القاموس (DICTIONARY OPERATIONS) — الإضافة والتغيير والحذف)

```python
grades = {'Ana':'B', 'Matt':'A', 'John':'B', 'Katy':'A'}
```

- **إضافة مُدخَل:**

```python
grades['Grace'] = 'A'
```

- **تغيير مُدخَل:**

```python
grades['Grace'] = 'C'
```

- **حذف مُدخَل:**

```python
del(grades['Ana'])
```

## Slide 12: **dictionary operations: checking whether a key exists** (الشريحة 12: عمليات القاموس — الاختبار عن وجود مفتاح)

```python
grades = {'Ana':'B', 'Matt':'A', 'John':'B', 'Katy':'A'}
```

- **اختبار هل المفتاح موجود في القاموس:**

```python
'John' in grades    # → يُعيد True
'Daniel' in grades  # → يُعيد False
'B' in grades       # → يُعيد False
```

لاحظ أن `'B'` هي **قيمة** لا مفتاح، لذا النتيجة `False`.

## Slide 13: **you try it** (الشريحة 13: جربها بنفسك!)
- اكتب دالة وفق هذه المواصفات:

```python
def find_in_L(Ld, k):
    """ Ld is a list of dicts
    k is an int
    Returns True if k is a key in any dicts of Ld and False otherwise """
    # for example
    d1 = {1:2, 3:4, 5:6}
    d2 = {2:4, 4:6}
    d3 = {1:1, 3:9, 4:16, 5:25}
    print(find_in_L([d1, d2, d3], 2)   # returns True
    print(find_in_L([d1, d2, d3], 25)  # returns False
```

## Slide 14: **dictionary operations: iterating over the dictionary** (الشريحة 14: عمليات القاموس — المرور على القاموس)

- يمكن المرور على القواميس، لكن **افترض أنه **no guaranteed order (لا يوجد ترتيب مضمون)**.

```python
grades = {'Ana':'B', 'Matt':'A', 'John':'B', 'Katy':'A'}
```

- **الحصول على **iterable (كائن قابل للتكرار)** يشبه مجموعة كل المفاتيح:**

```python
grades.keys()
# → يُعيد dict_keys(['Ana', 'Matt', 'John', 'Katy'])

list(grades.keys())  # → يُعيد ['Ana', 'Matt', 'John', 'Katy']
```

- **الحصول على كائن قابل للتكرار يشبه مجموعة كل قيم القاموس:**

```python
grades.values()
# → يُعيد dict_values(['B', 'A', 'B', 'A'])

list(grades.values())  # → يُعيد ['B', 'A', 'B', 'A']
```

## Slide 15: **dictionary operations: iterating over the entries** (الشريحة 15: عمليات القاموس — المرور على المُدخَلات (المفاتيح والقيم معًا))

هذه **أنفع طريقة** للمرور على مُدخَلات القاموس (كل من المفاتيح والقيم).

- يمكن المرور على القواميس، لكن افترض أنه لا يوجد ترتيب مضمون.

```python
grades = {'Ana':'B', 'Matt':'A', 'John':'B', 'Katy':'A'}
```

- **الحصول على كائن قابل للتكرار يشبه مجموعة كل المُدخَلات:**

```python
grades.items()
# → يُعيد dict_items([('Ana', 'B'), ('Matt', 'A'), ('John', 'B'), ('Katy', 'A')])

list(grades.items())
# → يُعيد [('Ana', 'B'), ('Matt', 'A'), ('John', 'B'), ('Katy', 'A')]
```

- الاستخدام المعتاد هو المرور على زوج (مفتاح، قيمة):

```python
for k,v in grades.items():
    print(f"key {k} has value {v}")
```

## Slide 16: **you try it** (الشريحة 16: جربها بنفسك!)
- اكتب دالة تحقّ هذه المواصفة:

```python
def count_matches(d):
    """ d is a dict
    Returns how many entries in d have the key equal to its value """
    # for example
    d = {1:2, 3:4, 5:6}
    print(count_matches(d))

    # prints 0

    d = {1:2, 'a':'a', 5:5}
    print(count_matches(d))

    # prints 2
```

## Slide 17: **dictionary keys & values** (الشريحة 17: مفاتيح القاموس وقيمه)
- القواميس كائنات **mutable (قابلة للتغيير)**، لذا تنطبق قواعد **aliasing (الأسماء المستعارة)** و**cloning (الاستنساخ)**.
- استخدم علامة `=` لإنشاء **alias (اسم مستعار)**.
- استخدم `d.copy()` لإنشاء نسخة.
- افترض أنه لا يوجد ترتيب للمفاتيح أو القيم!

**Dict values (قيم القاموس)**:
- أي نوع (غير قابل للتغيير وقابل للتغيير معًا).
- يمكن أن تكون قيم القاموس قوائم، بل وحتى قواميس أخرى!
- **Can be duplicates (يمكن أن تتكرّر)**.

**Keys (المفاتيح)**:
- يجب أن تكون **unique (فريدة)**.
- من نوع **immutable (غير قابل للتغيير)**: `int`، `float`، `string`، `tuple`، `bool`.
- في الحقيقة نحتاج كائنًا يكون **hashable (قابلًا للتجزئة)**، لكن فكّر فيها على أنها غير قابلة للتغيير لأن كل الأنواع غير القابلة للتغيير قابلة للتجزئة.
- كن حذرًا عند استخدام نوع `float` كمفتاح.

## Slide 18: **why immutable/hashable keys?** (الشريحة 18: لماذا المفاتيح غير القابلة للتغيير/القابلة للتجزئة؟)
- يُخزَّن القاموس في الذاكرة بطريقة خاصة (الشرائح التالية تعرض مثالًا).
- **الخطوة 1:** تُشغَّل دالة (دالة التجزئة — hash function) على مفتاح القاموس:
  - الدالة تُسقِط أي كائن إلى **int (عدد صحيح)**.
  - مثال: تُسقِط `"a"` إلى `1`، و`"b"` إلى `2`، وهكذا، فيمكن لـ `"ab"` أن تُسقِط إلى `3`.
  - العدد الصحيح يقابل **position (موضعًا)** في كتلة من عناوين الذاكرة.
- **الخطوة 2:** عند عنوان الذاكرة ذلك، تُخزَّن قيمة القاموس.
- لإجراء بحث بمفتاح، تُشغَّل الدالة نفسها:
  - إذا كان الكائن غير قابل للتغيير/قابل للتجزئة، تحصل على العدد الصحيح نفسه.
  - إذا تغيّر الكائن، فإن الدالة تُعيد عددًا صحيحًا مختلفًا!

## Slide 19: **hash function** (الشريحة 19: دالة التجزئة)
قواعد دالة التجزئة في هذا المثال:
1. نجمع (نُجموع) قيم الحروف.
2. نأخذ الباقي عند القسمة على 16 (`mod 16`) (حتى يناسب كتلة ذاكرة من 16 مُدخَلًا).

**الحساب الأول** (اسمه غير ظاهر في النص المستخرَج من الملف، ولا نخمّنه):

```text
1 + 14 + 1 = 16
16%16 = 0
```

**Ana:**

```text
5 + 18 + 9 + 3 = 35
35%16 = 3
```

**Eric:**

```text
10 + 15 + 8 + 14 = 47
47%16 = 15
```

**John:**

```text
11 + 1 + 20 + 5 = 37
37%16 = 5
```

**[K, a, t, e]:**

```text
11 + 1 + 20 + 5 = 37
37%16 = 5
```

ونتيجة ذلك في **memory block (كتلة الذاكرة)** — مثل القائمة، وتحتوي على 16 خانة (0 إلى 15):

| الخانة | ما فيها |
|---|---|
| 0 | القيمة الناتجة عن الحساب الأول |
| 3 | `Ana: C` |
| 5 | `John: B` |
| 5 | `[K,a,t,e]: B` |
| 15 | `Eric: A` |

**ملاحظة المترجم:** يلاحظ أن `John` و`[K, a, t, e]` يُسقطان إلى الموضع نفسه (5)، فتخزّنان في الخانة نفسها. هذا هو **collision (التصادم)** الذي تنبّه إليه الشريحة التالية.

## Slide 20: **hash function: changing the name** (الشريحة 20: دالة التجزئة — تغيير الاسم)

القواعد نفسها: اجمع قيم الحروف، ثم خذ الباقي عند القسمة على 16.

- **Kate تغيّر اسمها إلى Cate.** الشخص نفسه، والاسم مختلف. كيف نجد درجتها؟

```text
3 + 1 + 20 + 5 = 29
29%16 = 13
```

أي أن `[C, a, t, e]` تُسقط إلى الموضع 13.

وفي **memory block (كتلة الذاكرة)** إلى جانب الحسابات السابقة:

| الخانة | ما فيها |
|---|---|
| 0 | — |
| 3 | `Ana: C` |
| 5 | `[K,a,t,e]: B` |
| 13 | **غير موجودة** — الموضع الذي كانت ستوضع فيه `Cate` |
| 15 | `Eric: A` |

النص الأصلي يشير إلى الموضع 13 بسهم وعلامة استفهام: **not here! (ليس هنا!)** أي أن البحث بالاسم الجديد لن يجد الدرجة، لأن البحث يجري على **المفتاح القديم** `[K, a, t, e]` لا على الاسم الجديد.

**ملاحظة المترجم:** جدول الذاكرة أعلاه بيّن المواضع التي تخصّ الأمثلة؛ أما بقية الخانات (1، 2، 4، …) فهي فارغة في الشريحة.

## Slide 21: **a python dictionary for student grades** (الشريحة 21: قاموس Python لدرجات الطلبة)
- كل طالب منفصل هو مُدخَل منفصل في القاموس.
- تُفصل المُدخَالات بفاصلة.

```python
grades = {'Ana':{'mq':[5,4,4], 'ps': [10,9,9], 'fin': 'B'},
'Bob':{'mq':[6,7,8], 'ps': [8,9,10], 'fin': 'A'}}
```

## Slide 22: **a Python dictionary for student grades** (الشريحة 22: قاموس Python لدرجات الطلبة — كل مُدخَل يربط مفتاحًا بقيمة)

- كل مُدخَل في القاموس يربط مفتاحًا بقيمة.
- يتم الربط بواسطة المحرف `:`.
- إذن `grades` تربط `str` بـ `dict`.

| `'Ana'` — المفتاح 1 | `'Bob'` — المفتاح 2 |
|---|---|
| `'mq'` | `'mq'` |
| `'ps'` | `'ps'` |
| `'fin'` | `'fin'` |
| `[5,4,4]` — القيمة 1 | `[6,7,8]` — القيمة 2 |
| `[10,9,9]` | `[8,9,10]` |
| `'B'` | `'A'` |

## Slide 23: **a Python dictionary for student grades** (الشريحة 23: قاموس Python لدرجات الطلبة — قيم `grades` هي قواميس)

- قيم `grades` هي **dicts (قواميس)**.
- كل قيمة تربط… (الباقي في الشريحة على الرسم التخطيطي).

| | `'Ana'` — المفتاح 1 | `'Bob'` — المفتاح 1 |
|---|---|---|
| `'mq'` | `str:list` → `[5,4,4]` | `str:list` → `[6,7,8]` |
| `'ps'` | `str:list` → `[10,9,9]` | `str:list` → `[8,9,10]` |
| `'fin'` | `str:str` → `'B'` | `str:str` → `'A'` |

## Slide 24: **a Python dictionary for student grades** (الشريحة 24: قاموس Python لدرجات الطلبة — الوصول عبر مستويات متعدّدة)

- قيم `grades` هي **dicts (قواميس)**.
- كل قيمة تربط مفتاحًا (`'mq'`) بقائمة، ومفتاحًا (`'fin'`) بسلسلة.

```python
grades = {'Ana':{'mq':[5,4,4], 'ps': [10,9,9], 'fin': 'B'},
'Bob':{'mq':[6,7,8], 'ps': [8,9,10], 'fin': 'A'}}

grades['Ana']['mq'][0]  # يُعيد 5
```

## Slide 25: **you try it** (الشريحة 25: جربها بنفسك!)
```python
my_d ={'Ana':{'mq':[10], 'ps':[10,10]},
'Bob':{'ps':[7,8], 'mq':[8]},
'Eric':{'mq':[3], 'ps':[0]}
}
def get_average(data, what):
    all_data = []
    for stud in data.keys():
        INSERT LINE HERE
    return sum(all_data)/len(all_data)
```

السؤال: «بمعطى القاموس `my_d`، والهيكل الناقص لدالة تحسب متوسّطًا، أي سطر يجب أن يُدرج في الموضع المُحدَّد بحيث تكون `get_average(my_d, 'mq')` تحسب المتوسّط لكل مُدخَلات `'mq'`؟ أي: ابحث عن متوسّط كل درجات `mq` لكل الطلبة.»

- A) `all_data = all_data + data[stud][what]`
- B) `all_data.append(data[stud][what])`
- C) `all_data = all_data + data[stud[what]]`
- D) `all_data.append(data[stud[what]])`

## Slide 26: **list vs dict** (الشريحة 26: قائمة مقابل قاموس)
| القائمة | القاموس |
|---|---|
| تتلسل مرتَّب من العناصر | يطابق «المفاتيح» بـ«القيم» |
| تبحث عن العناصر بفهرس عدد صحيح | يبحث عن مُدخَل واحد بواسطة مُدخَل آخر |
| الفهارس لها ترتيب | لا ترتيب مضمون |
| الفهرس عدد صحيح | المفتاح قد يكون أي نوع غير قابل للتغيير |
| القيمة قد تكون أي نوع | القيمة قد تكون أي نوع |

## Slide 27: **example: find most common words in a song’s lyrics** (الشريحة 27: مثال: إيجاد الكلمات الأكثر تكرارًا في كلمات أغنية)
1. أنشئ **frequency dictionary (قاموس تكرارات)** يربط `str` بـ `int`.
2. ابحث عن الكلمة الأكثر تكرارًا وعدد مراتها:
   - استخدم **قائمة**، تحسّبًا لأن أكثر من كلمة قد تتساوى في التكرار.
   - أرجع **tuple (مجموعة)** من نوع `(list, int)` لـ `(words_list, highest_freq)`.
3. ابحث عن الكلمات التي تتكرّر **مرّة X على الأقل**:
   - دع المستخدم يختار «مرّة X على الأقل»، فاسمح بذلك ك**parameter (معامل)**.
   - أرجع قائمة من المجموعات، كل مجموعة منها `(list, int)` تحتوي على قائمة الكلمات مرتّبة حسب تكرارها.
   - **IDEA (الفكرة)**: من قاموس الأغنية، ابحث عن الكلمة الأكثر تكرارًا. احذف الكلمة الأكثر شيوعًا. كرّر. تعمل هذه الطريقة لأنك تُعدّل (mutate) قاموس الأغنية.

## Slide 28: **creating a dictionary** (الشريحة 28: إنشاء قاموس)
مع رابط إلى Python Tutor:

```python
song = "RAH RAH AH AH AH ROM MAH RO MAH MAH"

def generate_word_dict(song):
    song_words = song.lower()
    words_list = song_words.split()
    word_dict = {}
    for w in words_list:
        if w in word_dict:
            word_dict[w] += 1
        else:
            word_dict[w] = 1
    return word_dict
```

## Slide 29: **using the dictionary** (الشريحة 29: استخدام القاموس)
مع رابط إلى Python Tutor:

```python
word_dict = {'rah':2, 'ah':3, 'rom':1, 'mah':3, 'ro':1}

def find_frequent_word(word_dict):
    words = []
    highest = max(word_dict.values())
    for k,v in word_dict.items():
        if v == highest:
            words.append(k)
    return (words, highest)
```

## Slide 30: **finding words with frequency greater than x=1** (الشريحة 30: إيجاد الكلمات التي تكرارها أكبر من x=1)

- كرّر الخطوات التالية طالما كان أعلى تكرار أكبر من `x`.
- **ابحث عن أعلى تكرار.**

```python
word_dict = {'rah':2, 'ah':3, 'rom':1, 'mah':3, 'ro':1}
```

## Slide 31: **finding words with frequency greater than x=1** (الشريحة 31: إيجاد الكلمات التي تكرارها أكبر من x=1)

- استخدم الدالة `find_frequent_word` للحصول على الكلمات ذات أعلى تكرار.

```python
word_dict = {'rah':2, 'ah':3, 'rom':1, 'mah':3, 'ro':1}
```

## Slide 32: **finding words with frequency greater than x=1** (الشريحة 32: إيجاد الكلمات التي تكرارها أكبر من x=1)

- **احذف المُدخَلات** المقابلة لهذه الكلمات من القاموس **by mutation (عن طريق التعديل)**:

```python
word_dict = {'rah':2, 'ah':3, 'rom':1, 'mah':3, 'ro':1}
```

بعد الحذف صارت:

```python
word_dict = {'rah':2,
'rom':1,
'ro':1}
```

- **احفظها في النتيجة:**

```python
freq_list = [(['ah','mah'],3)]
```

## Slide 33: **finding words with frequency greater than x=1** (الشريحة 33: إيجاد الكلمات التي تكرارها أكبر من x=1)

- **ابحث عن أعلى تكرار في القاموس بعد تعديله.**

```python
word_dict = {'rah':2,
'rom':1,
'ro':1}
```

- النتيجة حتى الآن:

```python
freq_list = [(['ah','mah'],3)]
```

## Slide 34: **finding words with frequency greater than x=1** (الشريحة 34: إيجاد الكلمات التي تكرارها أكبر من x=1)

- **استخدم الدالة `find_frequent_word`** للحصول على الكلمات التي لها ذلك التكرار.

```python
word_dict = {'rah':2,
'rom':1,
'ro':1}
```

- النتيجة حتى الآن:

```python
freq_list = [(['ah','mah'],3)]
```

## Slide 35: **finding words with frequency greater than x=1** (الشريحة 35: إيجاد الكلمات التي تكرارها أكبر من x=1)

- **احذف المُدخَلات** المقابلة لهذه الكلمات من القاموس **عن طريق التعديل**.

```python
word_dict = {'rah':2,
'rom':1,
'ro':1}
```

تصبح بعد الحذف:

```python
word_dict = {
'rom':1,
'ro':1}
```

- **أضفها إلى النتيجة حتى الآن:**

```python
freq_list = [(['ah','mah'],3), (['rah'],2)]
```

## Slide 36: **finding words with frequency greater than x=1** (الشريحة 36: إيجاد الكلمات التي تكرارها أكبر من x=1)

- أعلى تكرار صار الآن أصغر من `x=2`، فتوقّف.

```python
word_dict = {
'rom':1,
'ro':1}
```

- **النتيجة النهائية:**

```python
freq_list = [(['ah','mah'],3), (['rah'],2)]
```

**ملاحظة المترجم:** الشرائح من 30 إلى 36 تعرض حالة القاموس قبل وبعد كل خطوة؛ النص المستخرَج من الملف يضع سطور القاموس المتبقّية في نهاية الشريحة بعد رقمها، وقد رُتّبت هنا لتُقرأ في تسلسلها المنطقي.

## Slide 37: **leveraging dict properties** (الشريحة 37: الاستفادة من خواص القاموس)
مع رابط إلى Python Tutor:

```python
word_dict = {'rah':2, 'ah':3, 'rom':1, 'mah':3, 'ro':1}

def occurs_often(word_dict, x):
    freq_list = []
    word_freq_tuple = find_frequent_word(word_dict)
    while word_freq_tuple[1] > x:
        word_freq_tuple = find_frequent_word(word_dict)
        freq_list.append(word_freq_tuple)
        for word in word_freq_tuple[0]:
            del(word_dict[word])
    return freq_list
```

## Slide 38: **some observations** (الشريحة 38: بعض الملاحظات)
- تحويل **string (السلسلة)** إلى قائمة كلمات يتيح استخدام دوال القوائم:
  - استُخدم `words_list = song_words.split()`.
- المرور على القائمة يمرّ بشكل طبيعي من بنية القوائم:
  - استُخدم `for w in words_list:`.
- خزّن القاموس البيانات نفسها بطريقة أنسب:
  - القدرة على الوصول إلى كل قيم القاموس وكل مفاتيحه تتيح **looping methods (دوال مرور)** طبيعية.
  - استُخدم `for k,v in word_dict.items():`.
- **mutability (قابلية تغيير القاموس)** تتيح المعالجة التكرارية:
  - استُخدم `del(word_dict[word])`.
- أعدنا استخدام دوال كتبناها من قبل!

## Slide 39: **summary** (الشريحة 39: الخلاصة)
- القواميس تحتوي مُدخَلات تربط مفتاحًا بقيمة.
- المفاتيح كائنات **immutable/hashable (غير قابلة للتغيير/قابلة للتجزئة)** و**unique (فريدة)**.
- القيم يمكن أن تكون أي كائن.
- يمكن للقواميس أن تجعل الشيفرة أكثر كفاءة:
  - **Implementation-wise (من ناحية التنفيذ)**.
  - **Runtime-wise (من ناحية زمن التشغيل)**.

## Slide 40: **MIT OpenCourseWare** (الشريحة 40: MIT OpenCourseWare)

شريحة الختام: شعار MIT OpenCourseWare مع الروابط الرسمية:

- <https://ocw.mit.edu>
- 6.100L Introduction to Computer Science and Programming Using Python — Fall 2022
- للاستفسار عن كيفية الاستشهاد بهذه المواد أو عن شروط الاستخدام، زر <https://ocw.mit.edu/terms>