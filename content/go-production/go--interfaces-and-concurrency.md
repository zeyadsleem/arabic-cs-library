---
title: "Interfaces and concurrency: when you actually need them (الواجهات والتزامن: متى تحتاجهما فعلًا)"
lang: ar
source: "https://www.youtube.com/watch?v=wqL6h5n0tq0&t=1051s"
---

## The pressure of «idiomatic code» (ضغط «الشيفرة الاصطلاحية»)

إن قرأت ما يُكتب في Reddit وX عن Go، أو تصفّحت مستودعات مفتوحة المصدر، فستخرج بانطباع أن شيفرتك ليست «Go اصطلاحية» حتى تضع واجهة عند كل حدّ. خدمة مستخدمين؟ واجهة. مُرسل بريد؟ واجهة. وكل واحدة لها تنفيذ واحد، ولن يأتي تنفيذ ثانٍ في أي إصدار قادم، ومع ذلك تُكتب الواجهة «لأن هذا هو الأسلوب».

النتيجة طبقة تجريد لا تخدم شيئًا إلا شكل الشيفرة: أطول، وأصعب في التتبّع، وأصعب على من ينضم إلى الفريق حديثًا. وهذا هو الدرس: الضغط نحو تجريد كل شيء في Go مضلّل، ومصدره خلط بين شيفرة المكتبات وشيفرة التطبيقات.

## Where interfaces are necessary (أين تكون الواجهات ضرورية)

في المكتبات، الواجهات ضرورية. من يكتب مكتبة مصادقة لا يعرف مزوّد المستخدم، فيصف الواجهة ويطلب التنفيذ من الخارج. ولهذا تجد الواجهات في كل مكان داخل المكتبة القياسية وفي Echo وFiber وGORM وCobra وViper: كاتب المكتبة يحتاج أكثر من تنفيذ.

وفي تطبيقك، الواجهات ضرورية في حالة واحدة واضحة: **الاختبار**. إذا كانت خدمتك تعتمد على مستودع بيانات، وتريد اختبارها بمستودع وهمي بدل قاعدة بيانات حقيقية، فالواجهة هنا هي ما يجعل ذلك ممكنًا.

```go
type UserRepository interface {
	FindByID(ctx context.Context, id string) (*User, error)
	Save(ctx context.Context, u *User) error
}

type Service struct {
	users UserRepository
}
```

أما خارج ذلك، فمرّر البنى كما هي. إذا احتجت واجهة لاحقًا فاستخراجها من بنية موجودة عملية ميكانيكية سهلة؛ أما إزالة تجريد لا لزوم له فتُلامس كل موضع استُخدم فيه.

## Concurrency: what you do not need to worry about (التزامن: ما لا تحتاج أن تقلق منه)

هذه العقبة الثالثة، والأشدّ إخافة. Go تُسوَّق كلغة عالية التزامن، ومن يبدأ بها يشعر أنه إن لم يستخدم `goroutine` و`channel` فما جدوى كتابته بها أصلًا. ثم يفتح مستودعًا فيجد دالة مثل هذه:

```go
func dispatch(workers int, wg *sync.WaitGroup, in <-chan job, out []chan result, counter *atomic.Int64) {
	for w := 0; w < workers; w++ {
		go func() {
			defer wg.Done()
			for j := range in {
				select {
				case out[j.shard] <- process(j):
				case <-j.ctx.Done():
					return
				}
			}
		}()
	}
}
```

ويُصيبه الذعر. والحقيقة أن حتى من يعمل بـ Go ثلاث سنوات يحتاج وقتًا ليتبّع دالة كهذه.

## The reassuring news: your server is already concurrent (الخبر المطمئن: خادمك متزامن أصلًا)

أول ما تفعله في تطبيق باك-إند هو تشغيل خادم HTTP. ومنذ تلك اللحظة، كل طلب يصل يُنفَّذ في `goroutine` مستقلة. أي أن تطبيقك متزامن عاليًا من أول سطر، وأنت لم تكتب حرفًا من التزامن.

وكل مكتبة تستخدمها، من المكتبة القياسية إلى Echo وFiber وCobra، تستخدم هذه الأوليات بكثافة لتقدّم لك واجهة تبدو متزامنة بسيطة. أنت لا تحتاج أن تثبت أنك تكتب Go باستخدام القنوات.

## The first real use (الاستخدام الواقعي الأول)

الحالة التي تظهر فعلًا في شيفرة التطبيقات هي عمل جانبي لا يحتاج أن ينتظره المستخدم. مستخدم سجّل للتوّ، وتريد إرسال بريد تحقّق. الشكل المتزامن:

```go
if err := h.notifier.SendVerification(ctx, user); err != nil {
	return echo.NewHTTPError(http.StatusInternalServerError, err)
}
return c.JSON(http.StatusCreated, user)
```

والشكل الآخر: أطلق الإشعار في الخلفية وأعد الرد فورًا.

```go
go func() {
	if err := h.notifier.SendVerification(context.WithoutCancel(ctx), user); err != nil {
		h.logger.Error("verification email failed", "user", user.ID, "err", err)
	}
}()
return c.JSON(http.StatusCreated, user)
```

الفرق في زمن الاستجابة صغير في هذه الحالة، لكنه يتراكم حين تتكرر. ولاحظ ما يجب أن يرافقه: سياق لا يُلغى بإلغاء الطلب، وتسجيل للخطأ، وإلا صار الإشعار الفاشل صامتًا. هذا هو النوع من القرارات التي تُتخذ حين تأتي الحاجة، لا قبلها.

## When to learn the rest (متى تتعلّم الباقي)

بعد وقت كافٍ من العمل، ومواقف حقيقية تفرض ذلك، ستصل إلى القنوات والـ `select` و`context` ومجاميع العمال وحدود المعدّل. هذه ليست أشياء تتعلّمها قبل أن تحتاجها، ولا شيئًا يُقاس به إتقانك للغة. معرفة أنها موجودة تكفي في البداية.

![لقطة من الفيديو: متى تستخدم الواجهات، وفهم التزامن](/images/go-production/interfaces-and-concurrency.webp)

## References (المراجع)

- الفيديو: [Why Learning Go Feels Slow?](https://www.youtube.com/watch?v=wqL6h5n0tq0&t=515s) — قسمَا «Interfaces» و«Concurrency»
- [Effective Go: Interfaces](https://go.dev/doc/effective_go#interfaces) و[Goroutines](https://go.dev/doc/effective_go#goroutines)
- [Go Code Review Comments: Interfaces](https://go.dev/wiki/CodeReviewComments#interfaces)
- [A Tour of Go: Concurrency](https://go.dev/tour/concurrency/1)
