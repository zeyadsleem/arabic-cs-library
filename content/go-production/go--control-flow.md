---
title: "Loops, conditions and switches (الحلقات والشروط والمفاتيح)"
lang: ar
source: "https://www.youtube.com/watch?v=tgGNwG_UxFo&t=5824s"
---

## One loop is enough (حلقة واحدة تكفي)

في Go حلقة واحدة: `for`. لا `while` ولا `do while`. وكل الأنماط تُبنى منها بتغيير الأجزاء الثلاثة:

```go
sum := 0
for i := 0; i < 10; i++ {
	sum += i
}
```

الترتيب هو ما تعرفه من لغات أخرى: التهيئة، ثم الشرط، ثم الزيادة بعد كل دورة. والفرق المهم أنّ المتغيّر `i` يُعلَن في نطاق الحلقة فقط: بعد انتهائها لا وجود له. هذا ما يسمّيه الفيديو النطاق المعجمي (lexical scope)، وهو قاعدة تسري على كل كتلة في Go.

وبإسقاط التهيئة والزيادة يبقى `for sum < 1000 { ... }`، وهو `while` بلغة أخرى. وبإسقاط الشرط أيضًا تصبح حلقة لا تنتهي:

```go
for {
	if sum > 100 {
		break
	}
	sum *= 2
}
```

الحلقة اللانهائية ليست خطأً في Go؛ ستكون أساس أنماط التزامن لاحقًا، حيث تنتظر goroutine إشارة في قناة وتخرج بـ `break` أو `return` حين تصلها.

والفيديو يعرض تشغيل الحلقة داخل المنقّح (debugger) في VS Code، خطوةً بخطوة، ليرى المشاهد كيف تتغيّر `i` و`sum` في كل دورة. القراءة وحدها لا تعطي الإحساس بالزمن، والمنقّح يعطيه.

## Conditions, and a small scope that helps (الشروط، ونطاق صغير مفيد)

```go
if v := compute(); v > 10 {
	fmt.Println(v)
} else {
	fmt.Println("small")
}
```

يمكن للشرط أن يبدأ بعبارة تنفيذ، ومتغيّرها (`v`) موجود داخل `if` و`else` فقط. هذه الميزة تُستخدم كثيرًا مع الأخطاء: تعلن الخطأ وتفحصه في سطر واحد، فلا يتسرّب المتغيّر إلى بقية الدالة.

## switch

المفتاح في Go (`switch`) يأخذ تعبيرًا اختياريًا، ويمكن أن يبدأ بعبارة تنفيذ كما في `if`:

```go
switch os := runtime.GOOS; os {
case "darwin":
	fmt.Println("macOS")
case "linux":
	fmt.Println("Linux")
default:
	fmt.Printf("%s\n", os)
}
```

ثلاثة فروق عن لغات أخرى: لا حاجة إلى `break` بعد كل حالة، لأن الخروج تلقائي؛ والحالات تُقيَّم بالترتيب، فأول حالة صحيحة تُنفَّذ ويُخرج منها؛ و`default` تُنفَّذ حين لا تصحّ حالة.

ويمكن حذف التعبير كليًا ليصبح `switch` بديلًا أنظف لسلسلة `if/else if`:

```go
switch {
case score >= 90:
	grade = "A"
case score >= 75:
	grade = "B"
default:
	grade = "C"
}
```

## In a real project (في مشروع حقيقي)

الأمثلة في الفيديو تُقرأ من [Fider](https://github.com/getfider/fider) ومن المكتبة القياسية: حلقة تمرّ على عدد أنوية المعالج (`runtime.NumCPU`) وتفتح goroutine لكل نواة، وحلقة أخرى تبدأ من طول قائمة محسوب وقت التشغيل، وسلاسل `if/else if` لتصنيف المدخلات. القاعدة التي يكرّرها الفيديو أنّ هذه المفاهيم لا تتغيّر حين تنتقل من المثال إلى مشروع إنتاجي؛ الذي يتغيّر هو الأسماء والسياق.

![لقطة من الفيديو: الحلقات والشروط والمفاتيح](/images/go-production/control-flow.webp)

## References (المراجع)

- الفيديو: [The LAST Go basics video you will ever watch](https://www.youtube.com/watch?v=tgGNwG_UxFo&t=5824s) — أقسام «loops» و«conditions» و«switches»
- [A Tour of Go: For](https://go.dev/tour/flowcontrol/1) و[If](https://go.dev/tour/flowcontrol/5) و[Switch](https://go.dev/tour/flowcontrol/9)
- [المواصفة: جمل التحكّم](https://go.dev/ref/spec#Statements)
- [Effective Go: Control structures](https://go.dev/doc/effective_go#control-structures)
