---
title: "interface (الواجهات)"
lang: ar
source: "https://www.youtube.com/watch?v=tgGNwG_UxFo&t=14534s"
---

## An interface is a behavioural contract (الواجهة عقد سلوك)

الواجهة (interface) في Go ليست بنية ولا نوعًا بدائيًا؛ هي **مجموعة توقيعات طرائق**. تقول: أي نوع يملك هذه الطرائق بهذه التوقيعات «يُحقّق» هذه الواجهة.

```go
type Abser interface {
	Abs() float64
}
```

لا حقول، ولا حالة، ولا شيء غير التوقيعات. والواجهة إذن عقد: تعِد بأنّ من يُحقّقها يمكن أن يُطلب منه هذا السلوك، دون أن تعرف من هو.

## Satisfaction is implicit (التحقيق ضمني)

هنا الفرق الكبير عن اللغات الأخرى. لا يوجد `implements` ولا `extends`. النوع يُحقّق الواجهة بمجرد أن يملك طرائقها:

```go
type MyFloat float64

func (f MyFloat) Abs() float64 { ... }
```

بعد هذا التعريف يُمكن إسناد `MyFloat` إلى متغيّر من نوع `Abser`، لأن التوقيع مطابق. لا إعلان، ولا ربط صريح. والنتيجة أن الواجهة يمكن أن تُعرَّف **بعد** النوع، وفي حزمة أخرى، دون أن يعرف النوع أنها موجودة. هذا ما يجعل Go تسمح بأنواع من مكتبات خارجية تُحقّق واجهاتك أنت.

## Value receivers and pointer receivers (مستقبِل القيمة ومستقبِل المؤشر)

المثال في الفيديو يكشف تفصيلًا يُخطئ فيه المبتدئ:

```go
func (v *Vertex) Abs() float64 { ... }

var a Abser
a = &v   // يعمل
a = v    // خطأ: Vertex does not implement Abser
```

السبب: مجموعة الطرائق التي يملكها `Vertex` (القيمة) لا تتضمن `Abs`، لأن `Abs` معرَّفة على `*Vertex`. المؤشر يملك طرائق المؤشر وطرائق القيمة معًا، فـ `*Vertex` يُحقّق `Abser`. ولهذا حين تُعرَّف طريقة بمستقبِل مؤشر، يجب تمرير المؤشر إلى الواجهة.

## An interface is a container (الواجهة حاوية)

في التنفيذ، متغيّر الواجهة يحمل شيئين: النوع الديناميكي والقيمة الديناميكية. قبل الإسناد، المتغيّر `nil`، والحاوية فارغة. ومتغيّر واجهة `nil` يمكن أن تُستدعى عليه الطريقة من حيث النوع (المترجم يعرف التوقيع)، لكن التنفيذ يفشل عند التشغيل بـ `nil pointer dereference`، لأنه لا يوجد نوع ولا قيمة ليُنفَّذ عليها.

```go
var i I
i.M()      // panic: nil pointer dereference

i = T{"hello"}
i.M()      // يعمل
```

## The empty interface and any (الواجهة الفارغة وany)

`interface{}` واجهة بلا طرائق، وكل نوع في Go يُحقّقها، لأن شرط التحقيق (امتلاك كل الطرائق) محقَّق تلقائيًا حين لا توجد طرائق. و`any` اسم مستعار لها أُضيف في Go 1.18 للقراءة فقط.

ولهذا تقبل `fmt.Printf` أي عدد من الوسائط من أي نوع: توقيعها `func Printf(format string, a ...any)`. وأي واجهة فارغة تفقد المعلومة النوعية: المترجم لا يعرف ما داخلها، فتحتاج إلى استخراج النوع.

## Type assertion (تأكيد النوع)

```go
var x any = "hello"
s, ok := x.(string)   // s = "hello", ok = true
n, ok := x.(int)      // n = 0, ok = false
```

`x.(T)` يسأل: هل النوع الديناميكي في `x` هو `T`؟ وبصيغة القيمتين لا يُسبب `panic` عند الفشل، بل يعيد `false`. وبصيغة القيمة الواحدة `x.(string)` يُسبب `panic` إن لم يكن النوع مطابقًا، فتُستخدم حين تكون واثقًا.

هذه الصيغة هي المدخل إلى «مفاتيح النوع» (`type switch`) التي تفرّع على النوع الديناميكي، وإلى الواجهات الشائعة في المكتبة القياسية مثل `error` و`io.Reader` و`io.Writer` و`fmt.Stringer`.

## Why interfaces are everywhere in Go (لماذا تكثر الواجهات في Go)

لأنها الطريقة التي تُفصل بها الشيفرة عن التنفيذ. الدالة التي تقبل `io.Writer` تكتب إلى ملف أو إلى اتصال شبكي أو إلى مخزن مؤقت للاختبار، دون أن تعرف أيها. والدالة التي تقبل `error` تتعامل مع كل الأخطاء دون أن تعرف مصادرها. وهذا هو أساس الاختبار في Go: واجهة صغيرة تُحقّقها بنية وهمية، فتُختبر الشيفرة بلا قاعدة بيانات ولا شبكة.

والمبدأ الذي تتكرّر به النصيحة في مجتمع Go: عرّف الواجهة عند المستهلك لا عند المزوّد، واجعلها صغيرة. واجهة من طريقة واحدة أقوى من واجهة من عشر.

## Type switches (مفاتيح النوع)

تأكيد النوع المتكرّر مرهق، فتعطي Go صيغة `switch` على النوع الديناميكي:

```go
func describe(i any) {
	switch v := i.(type) {
	case int:
		fmt.Println("عدد:", v+2)
	case string:
		fmt.Println("نص:", len(v))
	default:
		fmt.Printf("نوع آخر: %T\n", v)
	}
}
```

داخل كل حالة يصبح `v` من نوع الحالة، فتعمل عليه عمليات ذلك النوع: الجمع في حالة `int`، و`len` في حالة `string`. خارج الحالات لا يمكن فعل شيء بـ `i`، لأن المترجم لا يعرف نوعه بعد. وهذا هو ثمن الواجهة الفارغة: تقبل كل شيء، ولا تسمح بشيء حتى تستخرج النوع.

## Stringer

`fmt` لا تطبع كل شيء بالطريقة نفسها. حين تمرّر قيمة إلى `Println` أو `Printf`، تفحص المكتبة إن كان نوعها يُحقّق الواجهة:

```go
type Stringer interface {
	String() string
}
```

إن كانت تُحقّقها، يُستدعى `String()` ويُطبع ما يعيده. وإن لم تُحقّقها، يُطبع التمثيل الافتراضي للبنية. المثال في الفيديو يوضّح الفرق: بنية لها `String()` تُطبع بصيغة يكتبها صاحبها (`Name`, `Age`)، وبعد حذف الطريقة تعود إلى الصيغة الافتراضية `{...}`. هذا أول مثال عملي على قوة الواجهات: مكتبة `fmt` كُتبت قبل نوعك، ومع ذلك تستطيع نوعك أن يشارك في سلوكها.

واللاحقة `-er` عُرف في Go: الواجهة تُسمّى بسلوكها، `Stringer`، `Reader`، `Writer`، `Closer`، `Downloader`.

## The error interface (واجهة error)

```go
type error interface {
	Error() string
}
```

هذا كل شيء. أي نوع يملك `Error() string` هو خطأ. ولهذا يمكن تعريف خطأ مخصّص ببنية تحمل وقت الحدوث ووصفه:

```go
type MyError struct {
	When time.Time
	What string
}

func (e *MyError) Error() string {
	return fmt.Sprintf("at %v, %s", e.When, e.What)
}
```

والدالة تُعلن في توقيعها أنها تعيد `error` (الواجهة) وتُعيد في الواقع `*MyError` (النوع). وهذا ممكن لأن `*MyError` يُحقّق الواجهة.

ولماذا تُعلن الواجهة لا النوع؟ لأن المستدعي يريد فحصًا واحدًا: `if err != nil`. القيمة الصفرية للواجهة `nil`، فإن نجحت الدالة أعادت `nil`، وإن فشلت أعادت قيمة تُحقّق `error`. المستدعي لا يحتاج أن يعرف نوع الخطأ ليعرف أنه فشل؛ ومن يحتاج التفصيل يستخرج النوع بتأكيد أو بـ `errors.As`.

وهذه هي القاعدة التي بُنيت عليها معالجة الأخطاء كلها في Go، وسنعود إليها في دروس المشروع.

![لقطة من الفيديو: الواجهات](/images/go-production/interfaces.webp)

## References (المراجع)

- الفيديو: [The LAST Go basics video you will ever watch](https://www.youtube.com/watch?v=tgGNwG_UxFo&t=14534s) — قسم «interface»
- [A Tour of Go: Interfaces](https://go.dev/tour/methods/9) و[Type assertions](https://go.dev/tour/methods/15)
- [Effective Go: Interfaces](https://go.dev/doc/effective_go#interfaces)
- [Go Code Review Comments: interfaces](https://go.dev/wiki/CodeReviewComments#interfaces)
- [حزمة fmt: Stringer](https://pkg.go.dev/fmt#Stringer) و[المواصفة: واجهة error](https://go.dev/ref/spec#Errors)
