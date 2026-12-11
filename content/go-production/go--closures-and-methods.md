---
title: "Anonymous Functions, Closures and Methods (الدوال المجهولة والإغلاقات والطرائق)"
lang: ar
source: "https://www.youtube.com/watch?v=tgGNwG_UxFo&t=12850s"
---

## Functions are values (الدوال قيم)

في Go الدالة قيمة من الدرجة الأولى: تُسند إلى متغيّر، وتُمرَّر معاملًا، وتُعاد من دالة. ويمكن تعريفها بلا اسم:

```go
hypot := func(x, y float64) float64 {
	return math.Sqrt(x*x + y*y)
}
fmt.Println(hypot(5, 12)) // 13
```

وهذا يفتح باب التركيب: دالة تقبل دالة.

```go
func compute(fn func(float64, float64) float64) float64 {
	return fn(3, 4)
}

compute(hypot)      // 5
compute(math.Pow)   // 81
```

لاحظ أنّ المعامل يُكتب بتوقيعه لا باسمه: `func(float64, float64) float64`. وأي دالة بهذا التوقيع تصلح، سواء كانت من كودك أو من المكتبة القياسية مثل `math.Pow`. هذا النوع من التركيب هو أساس كثير من أنماط Go: وسطاء الخادم (middleware) دوال تأخذ دالة وتُعيد دالة، ومعالجات الأخطاء، وخيارات التهيئة.

## Closures (الإغلاق)

الإغلاق (closure) دالة داخلية تحتفظ بمتغيّرات الدالة الخارجية بعد أن تعود:

```go
func counter() func() int {
	sum := 0
	return func() int {
		sum++
		return sum
	}
}

next := counter()
next() // 1
next() // 2
```

`sum` انتهى نطاقه حين عادت `counter`، لكن الدالة المُعادة ما زالت تحتفظ به. والمثال في الفيديو يوضّح الأثر: دالتان (`positive` و`negative`) تُنشأ كل واحدة مرة واحدة، وكل واحدة تحتفظ بمجموعها الخاص عبر الاستدعاءات، فلا تبدأ من الصفر في كل مرة.

الفيديو يقول صراحةً: إن كنت تعرف الإغلاقات من JavaScript فالأمر نفسه؛ وإن لم تكن تعرفها فلا تتوقّف عندها. هي موجودة في المكتبات وتُستخدم ضمنيًا أكثر مما تُستخدم صراحةً، وفهمها يصبح ضروريًا حين تبدأ بوسطاء الخادم والمهام الخلفية.

## Methods (الطرائق)

الطريقة (method) دالة لها مستقبِل (receiver): معامل خاص يُكتب قبل اسم الدالة، ويحدّد النوع الذي تنتمي إليه:

```go
type Vertex struct{ X, Y float64 }

func (v Vertex) Abs() float64 {
	return math.Sqrt(v.X*v.X + v.Y*v.Y)
}

v := Vertex{3, 4}
fmt.Println(v.Abs()) // 5
```

الفرق عن الدالة العادية في الشكل صغير، وفي المعنى كبير: `Abs` سلوك على النوع، فتُقرأ `v.Abs()` كجملة واحدة، ويظهر في التوثيق تحت النوع نفسه. ويمكن تعريف الطرائق على أي نوع معرَّف في الحزمة نفسها، لا على البنى فقط:

```go
type MyFloat float64

func (f MyFloat) Abs() float64 {
	if f < 0 {
		return float64(-f)
	}
	return float64(f)
}
```

## The receiver: value or pointer (المستقبِل: قيمة أم مؤشر)

هذا الفرق هو الأهم عمليًا:

```go
func (v Vertex) Scale(f float64) {  // قيمة: التعديل يضيع
	v.X = v.X * f
	v.Y = v.Y * f
}

func (v *Vertex) Scale(f float64) { // مؤشر: التعديل يصل
	v.X = v.X * f
	v.Y = v.Y * f
}
```

مع المستقبِل القيمي تصل نسخة، فأي إسناد داخل الطريقة لا يظهر خارجها. ومع مستقبِل المؤشر يصل العنوان، فيصل التعديل إلى الأصل. وفي المثال: `v.Scale(10)` ثم `v.Abs()` تُعيد 50 مع المؤشر، و5 مع القيمة.

وGo تتكفّل بالتفصيل النحوي: `v.Scale(10)` تعمل ولو كان `v` قيمة، فتحوّلها تلقائيًا إلى `&v`. لكن العكس ليس صحيحًا: دالة تقبل `Vertex` لا تقبل `*Vertex`، وهو خطأ يُظهره المترجم صريحًا.

القاعدة العملية في المشاريع: إن كانت الطريقة تعدّل الحالة فمستقبِل مؤشر، وإن كانت تقرأ فقط فالقيمة مقبولة، والأكثر شيوعًا أن تكون كل طرائق النوع الواحد على النوع نفسه من المستقبِل حتى لا يختلط على القارئ ما يعدّل وما لا يعدّل.

![لقطة من الفيديو: الدوال المجهولة والإغلاقات والطرائق](/images/go-production/closures-and-methods.webp)

## References (المراجع)

- الفيديو: [The LAST Go basics video you will ever watch](https://www.youtube.com/watch?v=tgGNwG_UxFo&t=12850s) — أقسام «anonymous functions» و«closure» و«methods»
- [A Tour of Go: Function values](https://go.dev/tour/moretypes/24) و[Methods](https://go.dev/tour/methods/1) و[Pointer receivers](https://go.dev/tour/methods/4)
- [Effective Go: Methods](https://go.dev/doc/effective_go#methods)
- [المواصفة: تصريحات الطرائق](https://go.dev/ref/spec#Method_declarations)
