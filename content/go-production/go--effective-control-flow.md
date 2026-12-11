---
title: "Effective control structures in Go (بنى التحكّم في Go الفعّالة)"
lang: ar
source: "https://www.youtube.com/watch?v=pstmrHZeJd4&t=1072s"
---

## Names: one last detail (الأسماء: تفصيل أخير)

Go تستخدم `mixedCaps` أو `MixedCaps`، ولا تستخدم الشرطة السفلية. والاختيار بين الصيغتين ليس ذوقًا: الحرف الأول الكبير يعني التصدير، فما كان داخليًا بدأ صغيرًا، وما كان مصدَّرًا بدأ كبيرًا. ولا يوجد في Go اسم مثل `user_name`؛ تُكتب `userName`.

## The semicolon and the brace (الفاصلة المنقوطة والقوس)

لا تكتب فواصل منقوطة، والمترجم يُدخلها تلقائيًا عند نهاية السطر حسب قواعد المواصفة. والقاعدة العملية الوحيدة التي تنتج عنها: لا تضع `{` في سطر جديد، لأن المترجم يُدخل فاصلة منقوطة قبلها فيرى جملة منتهية ثم قوسًا لا معنى له.

## if بلا أقواس، لكن بأقواس معقوفة

```go
if err != nil {
	return err
}
```

لا أقواس حول الشرط، والأقواس المعقوفة إلزامية ولو كانت الجملة واحدة. السبب معلن في الوثيقة: الشكل الذي يجبر على الأقواس يبقى مقروءًا حين يُضاف سطر ثانٍ لاحقًا، بخلاف السطر الواحد الذي يُضاف إليه سطر فيفسد الشكل.

ويمكن أن يبدأ الشرط بعبارة تنفيذ، ونطاق متغيّرها هو الكتلة وما يليها من `else if` و`else`.

## Handle the error first, then the happy path (معالجة الأخطاء أولًا، ثم المسار السعيد)

هذا أهم عُرف في القسم كله. الشكل المعتاد في Go ليس «إن نجح فافعل، وإلا فافعل»، بل:

```go
value, err := doWork()
if err != nil {
	return err
}
// المسار السعيد هنا، بلا else
```

الأخطاء تُعالج في الأعلى وتُعاد، ثم يمضي التنفيذ في الحالة الطبيعية بلا تعشيش. والنتيجة أن الجسم الرئيسي للدالة يبقى في العمود الأيسر من الشاشة، لا في عمق خمسة مستويات من `if`.

والوثيقة تضيف: لا تُستخدم `if/else` حين يكون في الفرعين إرجاع، ولا حين تكون القيمة الابتدائية صحيحة ولا تحتاج تغييرًا إلا عند الفشل. أما إذا كان الفرعان يُسنِدان قيمة مختلفة إلى المتغيّر نفسه، فـ `if/else` هو الشكل الصحيح.

## Redeclaration and reassignment (إعادة التصريح والإسناد)

```go
data, err := loadA()
if err != nil { return err }

other, err := loadB()   // err جديدة؟ لا، إسناد
```

في السطر الثاني، `:=` لا تُنشئ `err` جديدة، لأن `err` موجودة في النطاق نفسه؛ تُنشئ `other` وتُسند إلى `err` القيمة الجديدة. هذه القاعدة مقصودة، وتسمح بإعادة استخدام متغيّر خطأ واحد في دالة طويلة بدل تسمية `err1`, `err2`. الشرط: أن يكون أحد المتغيّرات على يسار `:=` جديدًا، وإلا رفض المترجم.

## Loops and switches (الحلقات والمفاتيح)

`for` بثلاث صور: بالتهيئة والشرط والزيادة، وبشرط وحده (وهو `while`)، وبلا شيء (لانهائية تحتاج `break` أو `return`). و`range` للمرور على القطاعات والقوائم والقنوات والنصوص.

و`switch` لا تنفّذ الحالة التالية تلقائيًا، فلا حاجة إلى `break`. ولتجميع عدة قيم في حالة واحدة تُفصل بفواصل: `case 'a', 'e', 'i', 'o', 'u':`. وحذف التعبير يجعلها سلسلة شروط مقروءة.

و`type switch` تُفحص بها الأنواع الديناميكية لقيمة واجهة:

```go
switch v := x.(type) {
case bool:
	fmt.Println("bool", v)
case int:
	fmt.Println("int", v)
default:
	fmt.Printf("other %T\n", v)
}
```

![لقطة من الفيديو: بنى التحكّم في Go الفعّالة](/images/go-production/effective-control-flow.webp)

## References (المراجع)

- الفيديو: [Effective GO](https://www.youtube.com/watch?v=pstmrHZeJd4&t=1144s) — أقسام «Semicolon insertion» و«Control structures» و«Redeclaration and reassignment» و«For loop variants» و«Switch and type switch»
- [Effective Go: Control structures](https://go.dev/doc/effective_go#control-structures)
- [Go Code Review Comments: Indent Error Flow](https://go.dev/wiki/CodeReviewComments#indent-error-flow)
- [المواصفة: For statements](https://go.dev/ref/spec#For_statements) و[Switch statements](https://go.dev/ref/spec#Switch_statements)
