---
title: "concurrency (التزامن)"
lang: ar
source: "https://www.youtube.com/watch?v=tgGNwG_UxFo&t=17637s"
---

## goroutine

كل برنامج Go يبدأ بـ goroutine واحدة اسمها `main`. والكلمة `go` قبل أي نداء دالة تُشغّل تلك الدالة في goroutine جديدة تعمل بالتوازي مع غيرها:

```go
func say(s string) {
	for i := 0; i < 5; i++ {
		time.Sleep(100 * time.Millisecond)
		fmt.Println(s)
	}
}

func main() {
	go say("world")
	say("hello")
}
```

الناتج يخلط `hello` و`world` بلا ترتيب ثابت. وهذا ليس عيبًا بل تعريف التزامن: تنفيذ مهام متعددة بكفاءة، دون وعد بترتيب. أما التوازي (parallelism) فميزة عتاد: تنفيذ فعلي في اللحظة نفسها على أنوية مختلفة. التزامن قرار برمجي، والتوازي نتيجة يعطيها المعالج.

الـ goroutine ليست خيط نظام تشغيل. هي كائن يديره مجدول Go (scheduler) داخل العملية، وحجمها الابتدائي 2 إلى 4 كيلوبايت ويكبر وينكمش حسب الحاجة، بينما خيط نظام التشغيل يبدأ من مئات الكيلوبايت إلى ميغابايت. الفرق هو ما يسمح بآلاف الـ goroutines في خدمة واحدة.

وقاعدة قاتلة ينساها المبتدئ: حين تعود `main`، ينتهي البرنامج وتموت كل الـ goroutines الأخرى، سواء أنجزت عملها أو لا. ولا ضمان أن goroutine بدأت قبل السطر التالي. من أراد نتيجة من goroutine فعليه أن ينتظرها صراحةً.

## Channels (القنوات)

فلسفة Go في التزامن ليست مشاركة الذاكرة، بل تمرير الرسائل: «لا تتواصل بمشاركة الذاكرة، بل شارك الذاكرة بالتواصل». والأداة هي القناة (channel)، وهي نوع يحمل قيمًا بين goroutines:

```go
ch := make(chan int)
go func() { ch <- 42 }()  // إرسال
v := <-ch                 // استقبال
```

الإرسال والاستقبال يتزامنان: قناة بلا سعة (unbuffered) تُوقف المُرسل حتى يصل مستلم، وتُوقف المستلم حتى يصل مُرسل. هذا التزامن هو ما يجعل القناة أداة تنسيق لا مجرد صندوق.

وللقناة سعة:

```go
buf := make(chan int, 3)
```

قناة بسعة 3 تقبل ثلاث قيم دون أن ينتظر المُرسل. وبعد امتلائها يتوقّف الإرسال حتى يُفرَّغ مكان. والسعة أداة ضبط للضغط، لا مجرد تحسين.

## Closing a channel and ranging over it (إغلاق القناة والمرور عليها)

```go
close(ch)

for v := range ch {
	fmt.Println(v)
}
```

`range` على قناة تستقبل القيم واحدة واحدة حتى تُغلق. وإغلاق القناة إشارة إلى «انتهى الإرسال»، لا إلى «انتهى الاستقبال». ومن يرسل على قناة مغلقة يُسبب `panic`؛ والقاعدة أن المُرسل هو من يُغلق، لا المستلم.

والاستقبال بصيغة القيمتين يخبرك إن كانت القناة مغلقة:

```go
v, ok := <-ch   // ok == false بعد الإغلاق وفراغ القناة
```

## Conventional synchronisation (المزامنة التقليدية)

Go لا تمنع أدوات التزامن الكلاسيكية. `sync.WaitGroup` للانتظار حتى تنتهي مجموعة goroutines:

```go
var wg sync.WaitGroup
for _, url := range urls {
	wg.Add(1)
	go func(u string) {
		defer wg.Done()
		fetch(u)
	}(url)
}
wg.Wait()
```

و`sync.Mutex` لحماية حالة مشتركة حين يكون التمرير بالرسائل غير مناسب. والفيديو يقول إنّ القنوات هي الخيار الأول الذي يستحق التجربة، لكن `Mutex` ليست خطأً؛ هي أداة صحيحة في مواضعها، ومنها حماية عدّاد أو خريطة يكتب فيها عدة goroutines.

## Concurrency bugs do not go away (أخطاء التزامن لا تختفي)

الفيديو صريح: القنوات تقلّل الأخطاء الكلاسيكية (الجمود، والتجويع، والقراءة المتسابقة) لأنها تُجبرك على تصميم التواصل، لكنها لا تُزيلها. الجمود يبقى ممكنًا: قناتان تنتظر كل منهما الأخرى، أو goroutine تُرسل على قناة لا يقرأ منها أحد. ولهذا فإنّ أهم مهارة هنا ليست حفظ الصياغة، بل رسم من ينتظر من.

![لقطة من الفيديو: التزامن](/images/go-production/concurrency.webp)

## References (المراجع)

- الفيديو: [The LAST Go basics video you will ever watch](https://www.youtube.com/watch?v=tgGNwG_UxFo&t=17637s) — قسم «concurrency»
- [A Tour of Go: Goroutines](https://go.dev/tour/concurrency/1) و[Channels](https://go.dev/tour/concurrency/2)
- [Effective Go: Concurrency](https://go.dev/doc/effective_go#concurrency)
- [Go Concurrency Patterns](https://go.dev/blog/concurrency-patterns) و[Share Memory By Communicating](https://go.dev/blog/codelab-share)
