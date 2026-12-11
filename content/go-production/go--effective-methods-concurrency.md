---
title: "Initialization, Methods and Concurrency (التهيئة والطرائق والتزامن)"
lang: ar
source: "https://www.youtube.com/watch?v=pstmrHZeJd4&t=2414s"
---

## Initialisation order (ترتيب التهيئة)

قبل أن يعمل أي شيء في برنامج Go، يحدث ترتيب محدّد: تُهيَّأ الحزم المستوردة أولًا بحسب تسلسل اعتمادياتها، ثم تُقيَّم متغيّرات مستوى الحزمة، ثم تُنفَّذ دوال `init`. وكل ملف يمكن أن يملك `init` خاصة به، وتُستدعى قبل أي شيء في ذلك الملف.

```go
var config = loadDefaults()

func init() {
	if os.Getenv("ENV") == "production" {
		config = loadProduction()
	}
}
```

هذا الترتيب يفسّر خطأً شائعًا: من يظن أن `init` تعمل قبل المتغيّرات العامة، فيقرأ في `init` متغيّرًا لم يُقيَّم بعد. القاعدة: المتغيّرات أولًا، ثم `init`. ويُستخدم `init` عادةً لتسجيل نوع في مصنع، أو ضبط إعدادات، أو التحقق من شرط لا يمكن التحقق منه في تعريف متغيّر.

## The blank identifier (المعرّف الفارغ)

المترجم يرفض متغيّرًا مُصرَّحًا لا يُستخدم. وحين تريد تجاهل قيمة صريحةً، استخدم `_`:

```go
_, err := fmt.Fprintln(w, "hello")
```

وله استخدام ثانٍ في الاستيراد: حزمة تُستورد لأثرها الجانبي فقط (تسجيل، أو تهيئة سائق قاعدة بيانات) تُستورد بالاسم الفارغ:

```go
import _ "github.com/lib/pq"
```

هذا السطر لا يجلب أسماء إلى ملفك، لكنه ينفّذ `init` الحزمة، وهو ما تحتاجه لتسجيل السائق.

## Checking an interface at compile time (فحص الواجهة وقت الترجمة)

للتأكد من أن نوعًا يُحقّق واجهة، تُكتب جملة تصريح فارغة:

```go
var _ io.Writer = (*File)(nil)
```

إن توقّف `*File` عن تحقيق `io.Writer`، صار هذا السطر خطأ ترجمة، لا خطأ يظهر في أول استخدام. هذه الجملة تظهر في كل مشروع Go ناضج تقريبًا.

## Embedding instead of inheritance (التضمين بدل الوراثة)

```go
type Logger struct{ prefix string }

func (l *Logger) Log(msg string) { ... }

type Server struct {
	*Logger
	Addr string
}
```

`Server` لا يرث `Logger`، لكنه يضمّها، فترتفع طرائقها وحقولها إلى `Server`: `s.Log("...")` تعمل. والفرق عن الوراثة أن العلاقة ليست «هو نوع من»، بل «يملك هذه القدرة». ويمكن تضمين واجهة بدل بنية، فيصبح الحاوي يُحقّق الواجهة بلا كتابة طرائق، وهو نمط شائع في الاختبار.

## panic وrecover

`panic` توقف التنفيذ الطبيعي وتبدأ تفريغ المؤجَّلات (`defer`) في الدوال المتتابعة. و`recover` تُوقف `panic` إذا نُوديت داخل دالة مؤجَّلة:

```go
defer func() {
	if r := recover(); r != nil {
		log.Printf("recovered: %v", r)
	}
}()
```

وهذا هو الاستخدام الصحيح: حماية حدود النظام، مثل معالج HTTP، حتى لا يُسقط خطأ في طلب واحد الخادم كله. أما داخل منطق العمل فالخطأ يُعاد كقيمة، لا يُرفع كـ `panic`. والقاعدة التي يكرّرها مجتمع Go: `panic` للأخطاء البرمجية التي لا يمكن الاستمرار بعدها، و`error` لكل ما يمكن توقّعه.

## Channels as values (القنوات كقيم)

القناة نوع، فيمكن أن تحمل قناة:

```go
type request struct {
	reply chan<- string
}

func worker(in <-chan request) {
	for req := range in {
		req.reply <- "done"
	}
}
```

هذا النمط هو أساس تجمّعات العمال (worker pools): طلبات تدخل، وكل طلب يحمل قناته الخاصة للرد. وسنستخدمه في مشروع القالب عند معالجة المهام الخلفية.

![لقطة من الفيديو: التهيئة والطرائق والتزامن](/images/go-production/effective-methods-concurrency.webp)

## References (المراجع)

- الفيديو: [Effective GO](https://www.youtube.com/watch?v=pstmrHZeJd4&t=2414s) — أقسام «Initialization and init» و«Blank identifier» و«Interfaces and embedding» و«Concurrency and channels» و«Panic and recover»
- [Effective Go: The blank identifier](https://go.dev/doc/effective_go#blank) و[Embedding](https://go.dev/doc/effective_go#embedding)
- [Effective Go: Panic](https://go.dev/doc/effective_go#panic) و[Recover](https://go.dev/doc/effective_go#recover)
- [Go Code Review Comments: Interface checks](https://go.dev/wiki/CodeReviewComments#interface-checks)
