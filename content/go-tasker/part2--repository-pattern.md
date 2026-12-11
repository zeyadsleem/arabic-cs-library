---
title: "Repository pattern setup (نمط المستودع: الطبقات والمسؤوليات)"
lang: ar
source: "https://www.youtube.com/watch?v=KVEth4MlMLM&t=71s"
---

## The shape of every new repository (شكل كل مستودع جديد)

لكل مستودع في هذا المشروع الشكل نفسه: بنية تحمل مؤشّرًا إلى الخادم، ودالة إنشاء تستقبل الخادم وتعيد البنية مهيّأة. هذه البنية هي مستودع المهام:

```go
type TodoRepository struct {
	server *server.Server
}

func NewTodoRepository(server *server.Server) *TodoRepository {
	return &TodoRepository{server: server}
}
```

الخادم (`server.Server`) هو حامل كل ما تحتاجه أي طبقة: اتصال قاعدة البيانات، والسجلّ (logger)، وخدمة المهام المؤجّلة، والإعدادات. بتضمينه داخل المستودع نحصل على كل ذلك دون استيراد عامّ (global) واحد، ودون متغيّرات مشتركة بين الملفات.

![مجلّد المستودع في محرّر الشيفرة، وفيه ملف todo.go مفتوحًا على تعريف حزمة repository، وبقية مجلّدات المشروع إلى جانبه](/images/go-tasker/part2--repository-pattern--repository-folder.webp)

ودالة الإنشاء تأخذ الخادم صراحةً وتعيد المستودع:

```go
func NewTodoRepository(server *server.Server) *TodoRepository {
	return &TodoRepository{server: server}
}
```

هذا هو **حقن التبعية (dependency injection)** بأبسط صورة: المستودع لا يبني تبعياته بنفسه، بل تُعطى له عند الإنشاء. الفائدة العملية أن الاختبار يستطيع أن يمرّر خادمًا مهيّأً لقاعدة اختبار، دون تعديل سطر في المستودع.

## Who owns this repository? (من يملك هذا المستودع؟)

بنية `Repositories` في `repositories.go` تجمع كل المستودعات في مكان واحد، ودالة `NewRepositories` تُنشئها كلّها دفعةً واحدة. الخدمات لا تستورد `TodoRepository` مباشرة، بل تأخذ `Repositories` فتحصل على ما تحتاجه من منفذ واحد. أضف مستودعًا جديدًا فتصير إضافته سطرًا واحدًا في هذه البنية وسطرًا في دالة الإنشاء، ولا يتغيّر شيء في بقية المشروع.

## The rule this pattern preserves (القاعدة التي يحفظها هذا النمط)

المستودع مسؤول عن شيء واحد: تحويل نداء Go إلى استعلام SQL وإرجاع نتيجة مكتوبة الأنواع. لا يعرف من الطالب، ولا أي رمز HTTP يُعاد عند الفشل، ولا هل العملية مسموحة. هذه الأسئلة تخصّ الطبقات الأعلى، ووضعها هنا يجعل إعادة استخدام الاستعلام مستحيلة في سياق آخر.

## References (المراجع)

- [فيديو الفصل: نمط المستودع: الطبقات والمسؤوليات](https://www.youtube.com/watch?v=KVEth4MlMLM&t=71s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go: Effective Go](https://go.dev/doc/effective_go)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Repository pattern setup» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
