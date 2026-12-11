---
title: "Functions and return values (الدوال والتخصيص)"
lang: ar
source: "https://www.youtube.com/watch?v=pstmrHZeJd4&t=1683s"
---

## Why Go returns more than one value (لماذا تُعيد Go أكثر من قيمة)

في C، تُشير الدالة إلى فشلها بإرجاع `-1` أو رمز خاص، فيضطر المستدعي إلى التحقق من كل نداء بطريقة مختلفة حسب الدالة. Go حلّت ذلك بإرجاع قيمتين: القيمة والخطأ معًا. المستدعي يعرف دائمًا أين يبحث عن الخطأ، ويستطيع أن يقرّر المسار فورًا.

```go
func readConfig(path string) (Config, error)
```

التوقيع نفسه يعلن الاحتمالين. وهذا هو الفرق الجوهري عن الاستثناءات: لا شيء يحدث خلف ظهرك؛ الخطأ قيمة تُعاد وتُعالج.

## Named result parameters (قيم الإرجاع المسمّاة)
يمكن تسمية قيم الإرجاع، فتُهيّأ بقيمها الصفرية قبل التنفيذ، ويمكن أن تنتهي الدالة بـ `return` وحدها:

```go
func split(sum int) (x, y int) {
	x = sum * 4 / 9
	y = sum - x
	return
}
```

الوثيقة تعرضها ثم ينصح الفيديو بتجنّبها، والسبب عملي: في دالة طويلة، `return` عارية تُخفي ما يُعاد، ويصبح على القارئ أن يتتبّع قيم `x` و`y` من أول الدالة. الأنواع في التوقيع و`return x, y` صريحة أوضح.

## Allocation: new and make (التخصيص: new وmake)

هما أداتان مختلفتان، والخلط بينهما مصدر ارتباك دائم.

**`new(T)`** تُخصّص ذاكرة لنوع `T`، وتهيّئها بقيمتها الصفرية، وتُعيد مؤشرًا:

```go
b := new(Book)   // *Book، وb.Name == ""
```

**`make`** لا تعمل إلا على ثلاثة أنواع: القطاعات والقوائم والقنوات. والسبب أن قيمتها الصفرية `nil`، وهي غير صالحة للاستخدام، فتحتاج إلى تهيئة حقيقية داخلية:

```go
s := make([]int, 10, 100)  // طول 10، سعة 100
m := make(map[string]int)
ch := make(chan int, 5)
```

فـ `new([]int)` ممكنة نحويًا لكنها عديمة الفائدة: تُعيد مؤشرًا إلى قطاع `nil`. والقاعدة التي تُحفظ: **`new` لأي نوع، و`make` للثلاثة فقط**.

## Constructor (البانِي)

لأن القيمة الصفرية ليست دائمًا حالة صالحة، تُكتب دالة إنشاء:

```go
func NewFile(name string, perm os.FileMode) (*File, error) {
	if name == "" {
		return nil, errors.New("name required")
	}
	return &File{name: name, perm: perm}, nil
}
```

العُرف أن تُسمّى `New` أو `NewX`، وأن تُعيد النوع والخطأ معًا، وأن ترفض المدخلات غير الصالحة قبل أن تُنشئ شيئًا. والقيمة الحرفية `&File{...}` تُغني عن `new` في أغلب الحالات.

## Printing (الطباعة)
`fmt` توفر أربع دوال تختلف في الوجهة لا في التنسيق: `Printf` إلى المخرج القياسي، و`Fprintf` إلى `io.Writer` (ملف أو اتصال أو سجل)، و`Sprintf` تُعيد النص دون طباعة، و`Println` تطبع القيم وتضيف سطرًا.

والأفعال: `%d` لعدد صحيح، و`%s` لنص، و`%q` لنص بين علامتي تنصيص، و`%T` لنوع القيمة، و`%v` فعل عام يطبع أي قيمة بصيغتها الافتراضية، و`%+v` يضيف أسماء الحقول في البنى. وهذا الأخير هو ما ستستخدمه في السجل والتشخيص.

## Stringer

لتخصيص شكل الطباعة، عرّف طريقة `String() string` على نوعك، فيستخدمها `fmt` تلقائيًا:

```go
type MyString string

func (m MyString) String() string {
	return fmt.Sprintf("MyString=%s", string(m))
}
```

وهذه أول مرة ترى فيها فائدة عملية للواجهات في المكتبة القياسية: `fmt` كُتبت قبل نوعك، وتستدعي طريقتك إن وجدتها.

![لقطة من الفيديو: الدوال والتخصيص](/images/go-production/effective-functions.webp)

## References (المراجع)

- الفيديو: [Effective GO](https://www.youtube.com/watch?v=pstmrHZeJd4&t=1683s) — أقسام «Functions and return values» و«Allocation with new» و«Constructors» و«Allocation with make» و«Printing»
- [Effective Go: Functions](https://go.dev/doc/effective_go#functions) و[Allocation with new](https://go.dev/doc/effective_go#allocation_new)
- [حزمة fmt](https://pkg.go.dev/fmt) — الأفعال والقواعد
- [Go Code Review Comments: Named Result Parameters](https://go.dev/wiki/CodeReviewComments#named-result-parameters)
