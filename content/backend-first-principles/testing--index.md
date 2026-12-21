---
title: "The point of a test: catching regressions (غاية الاختبار: منع الارتداد)"
lang: ar
# name is the closing card's name for this page, for the card renderer and the gate
# only. It never reaches the title tag, the h1, a listing, the sitemap, the search
# index or an og: tag; the page keeps printing `title` everywhere it did.
name: "اختبارات الوحدة والتكامل"
source: "https://www.youtube.com/watch?v=HgVrfHX92y4&t=0s"
---

## Why no test was written in twenty-five videos (لماذا لم يُكتب اختبار في خمسة وعشرين فيديو)

لم يُكتب اختبار واحد في السلسلة حتى هذه الحلقة، وكان ذلك اختيارًا لا سهوًا. والسبب أن الاختبار المتعجَّل أو الناقص أضرّ من غيابه: يعطيك ثقة زائفة في كودك، فتظنّ ما لم تُثبته.

والاختبار في أبسط تعريفه برنامج آخر يشغّل برنامجك، ويقول ما حدث: يُعطي مدخلات قرّرتها سابقًا، وينظر في المخرجات، فإن خالفت ما تتوقّعه صرخ.

## The minimum (الحدّ الأدنى)

لو لم تكن هناك أي مكتبة، لكفى أن تكتب دالّة تُنادي جزءًا من خدمتك، ثم شرطًا يقول: إن لم يكن الناتج كذا فارجع خطأً. هذا اختبار.

وما جاءت المكتبات إلا لأن كتابة الشروط وأدوات التشغيل والبدائل يدويًّا في كل مرّة لا تتوسّع. فالمكتبة تحلّ المشكلة مرّة، وتترك لك مشكلتك.

```go
func TestMoveChangesColumn(t *testing.T) {
	b := New(50)
	ev, err := b.Move("t_1", "doing", "ava")
	if err != nil { t.Fatalf("move returned %v", err) }
	if ev.Task.Column != "done" {
		t.Errorf("task t_1 is in %q, want %q", ev.Task.Column, "done")
	}
}
```

## What the runner gives you (ما يعطيه المشغّل)

المشغّل يجد ملفات الاختبار في المستودع كله، ويبني منها برنامجًا له دالّة رئيسية، ثم يشغّله ويجمع النتائج. ولذلك يطبع لك عند الفشل اسم الملف والسطر، وما أراده وما وجده.

## The real purpose (الغاية الحقيقية)

كل ما سيأتي في هذا الفصل تفريع على غاية واحدة: منع الارتداد. أي أن شيئًا أصلحته سابقًا يعود فيكسر بصمت. ومع مجموعة اختبارات تعمل في التكامل المستمر، تعرف لحظة فتح التغيير أنه يكسر ما كان سليمًا، لا حين يشكو مستخدم.

![لقطة من الفيديو تظهر ملف اختبار بلغة جو ومخرجات تشغيل فاشلة، تحتها اسم الملف والسطر والفرق بين ما كان وما كان يجب](/images/backend-first-principles/testing--index--failing-test.jpg)

## References (المراجع)

- [الفيديو على يوتيوب](https://www.youtube.com/watch?v=HgVrfHX92y4&t=0s)
- [إضافة اختبار في توثيق جو](https://go.dev/doc/tutorial/add-a-test)
