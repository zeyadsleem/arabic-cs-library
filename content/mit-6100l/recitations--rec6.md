---
book: mit-6100l
chapter: recitations
slug: rec6
lang: ar
title: "Recitation 6 (الجلسة التطبيقية 6: الأسماء المستعارة والاستنساخ، وقوائم الفهم)"
---

# Recitation 6 (الجلسة التطبيقية 6)

## Sources, attribution and license (المصادر والنسبة والترخيص)

المادة الأصلية: ****Ana Bell (آنا بيل)****، **MIT OpenCourseWare (MIT OCW)**، معهد ماساتشوستس للتكنولوجيا، مقرر **6.100L: مقدمة في علوم الحاسوب والبرمجة باستخدام Python**، **خريف 2022 (Fall 2022)**.

- [صفحة الجلسة الرسمية على OCW](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_rec06_zip/).

هذه ترجمة وتكييف عربي غير رسمي وفق [رخصة CC BY-NC-SA 4.0: النسبة–غير التجاري–المشاركة بالمثل](https://creativecommons.org/licenses/by-nc-sa/4.0/)، ولا تعني اعتمادًا أو تأييدًا من MIT أو MIT OCW. [شروط الاستخدام والاستشهاد](https://ocw.mit.edu/terms/).

**منهج الترجمة:** لكل عنوان في الملخّص الأصلي عنوان مستقل، وحُفظ ترتيب العناوين والمحاور والتذكيرات والأمثلة كما في الأصل. الشيفرة محفوظة بالإنجليزية، ولم تُترجَم أسماء الدوال ولا الكلمات المفتاحية ولا أسماء المتغيّرات. لم تُضمَّن صور.

**ملاحظة المترجم:** المصدر ملف Word. فقد استخراج النصّ المسافات البادئة التي تدلّ على القوائم، فحُذفت، بينما حُفظت المسافات البادئة داخل الشيفرة. وعوّضت علامات التنصيص المنحنية « “ ” » و« ‘ ’ » وشرطة الطرح « – » بعلامات ASCII حتى تعمل الشيفرة كما كُتبت، وأُبقيت الأخطاء الواردة في الأصل كما هي.

## Related lecture (المحاضرة المرتبطة)

تُرافق هذه الجلسة التطبيقية [المحاضرة 12: إنشاء القوائم، والدوال ككائنات، والاختبار، وتصحيح الأخطاء (List Comprehension, Functions as Objects, Testing, Debugging)](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-12-list-comprehension-functions-as-objects-testing-debugging/). ويعرض ملخّصها **aliasing (الأسماء المستعارة)** و**Cloning (استنساخ)** في المحاضرة 11، ثم **List Comprehension (استيعاب القوائم)** **Default Parameters (والمعاملات الافتراضية)** **Testing (والاختبار)** **Debugging (تصحيح الأخطاء)** في المحاضرة 12.

## Reminders (تذكيرات)

6.100L، الجلسة التطبيقية <span dir="ltr"><span dir="ltr">6 — 21</span></span> أكتوبر 2022.

- مسابقة MQ6 الاثنين المقبل 10/24.
- التسليم المرحلي في منتصف مجموعة المسائل PS3 مستحقّ الأربعاء المقبل 10/26.

## Lecture 11: aliasing and cloning (المحاضرة 11: الأسماء المستعارة والاستنساخ)

### Cloning (الأسماء المستعارة (Aliasing) والاستنساخ)

- يمكن تغيير الكائنات القابلة للتغيير بعد إنشائها.
- ما أنواع البيانات القابلة للتغيير التي نعرفها حتى الآن؟ القوائم.
- **aliasing (الأسماء المستعارة)**: عندما يشير اسما متغيّرين إلى الكائن نفسه.
- **Cloning (الاستنساخ)**: إنشاء نسخة من كائن (وهو عادةً الخيار الآمن).

**المثال 1:** هنا لا نغيّر فعليًا نسخةَ `word`. لماذا؟ لأنّ السلاسل النصية غير قابلة للتغيير.

```python
word = "the"
word_copy = word
word += " bird"
print(word) # "the bird"
print(word_copy) # "the"
```

**المثال 2:**

```python
a = [1,2,3,4]
b = a
b += [5]
print(b)  # [1,2,3,4,5]
print(a)  # [1,2,3,4,5]
```

- الآن يشير `b` إلى `a`. ولأنّ القائمة قابلة للتغيير، فإنّك إذا أجريت تغييرات على `b` فستغيّر `a`.

### `=` in immutable vs mutable types (`=` في الأنواع غير القابلة للتغيير مقابل القابلة للتغيير)

- في الأنواع غير القابلة للتغيير، ينشئ `=` كائنًا جديدًا.
- في الأنواع القابلة للتغيير، يُسند `=` المتغيّر الجديد إلى الكائن نفسه.

### Why does mutability matter? (لماذا تهمّ قابلية التغيير؟)

- تجعل شيفرتك تفعل أمورًا غير متوقّعة. مثلًا، قد تغيّر متغيّرًا لم تقصد تغييره.

### How do I avoid mutability problems? (كيف أتفادى مشكلات قابلية التغيير؟)

- **clones (النسخ)**.

```python
List_copy = list[:]
List_copy = list.copy()
List_copy = copy.copy(list)
```

### Shallow copy vs deep copy (النسخ السطحي مقابل النسخ العميق)

- **shallow copy (نسخة سطحية)** ينشئ بنية بيانات جديدة لكنّ العناصر الفعلية مشتركة — أي نسخ من المستوى الأوّل فقط.

```python
copy.copy(example_list)  # this is a shallow copy
copy.deepcopy(example_list)  # this is a deepcopy
```

- تذكير مفيد: لا تغيّر القوائم وأنت تمرّ عليها في حلقة.

### `sort` vs `sorted` (`sort` مقابل `sorted`)

- `sort`: يغيّر القائمة، ولا يُعيد شيئًا.
- `sorted`: لا يغيّر القائمة، ويُعيد قائمة جديدة مرتّبة.

### Useful List Methods (طرائق القوائم المفيدة)

```python
my_list.copy()  # no mutation - returns copy
my_list.reverse()  # mutation
sorted(my_list)  # no mutation - returns sorted list
my_list.sort()  # mutation
my_list.extend([x,y])  # mutation
my_list[:]  # makes clone
my_list.remove(2) # mutation
my_list.pop()  # pops last element - mutation
my_list.pop(2)  # pops 3rd element
my_list.insert(1, 7)  # inserts 7 in the 2nd position - mutation
```

## Lecture 12 (المحاضرة 12)

### List Comprehension (إنشاء القوائم)

- هذه طريقة أقصر لإنشاء قائمة جديدة انطلاقًا من قيم بنية بيانات موجودة.

```python
# standard method
fruits = ["apple", "banana", "cherry", "kiwi", "mango"]
new_list = []

for x in fruits: # standard for loop
  if "a" in x:
    newlist.append(x)

# using list comprehension
newlist = [x for x in fruits if "a" in x]
```

### Default Parameters in Functions (المعاملات الافتراضية في الدوال)

**مثال:** هنا `y` معامل افتراضي.

```python
def multiply(x, y=2):
    output = x * y
    return output

print(multiply(3))  # outputs 6
print(multiply(3,4))  # outputs 12
```

### Testing (الاختبار)

- اكتب شيفرة يمكن تفكيكها إلى أجزاء ويمكن اختبارها بسهولة (بما في ذلك التعليقات والافتراضات).

**ثلاث فئات من الاختبارات:**

- **Unit testing (اختبار الوحدات)**: اختبر كلّ دالة على حدة.
- **Regression testing (اختبار الانحدار)**: أضف اختبارات للأخطاء كلّما عثرت عليها.
- **Integration testing (اختبار التكامل)**: على المستوى الأعلى — هل يفعل البرنامج ما تريده؟

**منهجيتا الاختبار الرئيسيتان:**

- الاختبار **Black box testing (اختبار الصندوق الأسود)**: يُصمَّم دون النظر في الشيفرة، ويتجنّب تحيّز المنفّذ، ويمكن إعادة استخدامه إذا تغيّر التنفيذ.
- الاختبار **Glass box testing (اختبار الصندوق الزجاجي)**: استخدم الشيفرة لتوجيه تصميم حالات الاختبار.
- تذكّر باختبار **edge cases (حالات حدّية)**.

### Debugging (تصحيح الأخطاء)

**نصائح عامّة:**

- اطبع قيم متغيّراتك.
- محرّك البحث في الويب صديقك إذا صادفت خطأً لا تفهمه.
- يُظهر **stack trace (أثر المكدّس)** أيّ سطر (أو أسطر) سبّب الخطأ — فاستفد منه.

### Common error messages (رسائل الخطأ الشائعة)

```python
test = [1,2,3]

test[4]  # will throw an IndexError since there doesn't exist an element at index 4
int(test)  # will throw a TypeError since lists cannot be converted into integer

# Any error in Python syntax will throw a SyntaxError
```