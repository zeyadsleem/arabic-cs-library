---
title: "Handlers and routes (المعالجات (Handlers))"
lang: ar
source: "https://www.youtube.com/watch?v=KVEth4MlMLM&t=4094s"
---

## The shape of the handler (بنية المعالج)

```go
func NewTodoHandler(s *server.Server, todoService *service.TodoService) *TodoHandler {
	return &TodoHandler{
		Handler:     NewHandler(s),
		todoService: todoService,
	}
}
```

هنا نجد التضمين مرة أخرى: `*Handler` هي بنية أساسية في `handler/base.go` تحمل الدوال المساعدة المشتركة، و`*service.TodoService` هو العمل نفسه. المعالج يجمع بينهما ولا يحمل منطقًا خاصًّا به.

## One handler as an example (معالج واحد كمثال)

```go
func (h *TodoHandler) CreateTodo(c echo.Context) error {
	return Handle(
		h.Handler,
		func(c echo.Context, payload *todo.CreateTodoPayload) (*todo.Todo, error) {
			userID := middleware.GetUserID(c)
			return h.todoService.CreateTodo(c, userID, payload)
		},
		http.StatusCreated,
		&todo.CreateTodoPayload{},
	)(c)
}
```

الدالة قصيرة إلى حدّ يُريب: أين التحقّق من الحِمل؟ وأين كتابة الاستجابة؟ وأين رمز الحالة؟

الجواب في `Handle`، وهي تأخذ أربعة أشياء: البنية الأساسية، ودالةً تنفّذ العمل، ورمز الحالة عند النجاح (`http.StatusCreated`)، ونموذجًا فارغًا للحِمل. هذا النموذج هو ما يُقرأ إليه جسم الطلب ويُتحقَّق منه قبل نداء الخدمة، ثم تُعاد دالة جاهزة لتوقيع Echo.

الفائدة أن كل معالجات المشروع تُقرأ بالشكل نفسه: `Handle` ثم دالة صغيرة ثم رمز الحالة. لا يختلف اثنان في مكان قراءة الجسم أو كتابة الخطأ.

## The rule that governs this layer (القاعدة التي تحكم هذه الطبقة)

المعالج يعرف HTTP: الرمز، والجسم، والمسار. ولا يعرف قاعدة البيانات ولا قواعد العمل. ولهذا يبدو نحيفًا: النحافة هنا علامة صحّة لا نقص.

ولاحظ `middleware.GetUserID(c)`: المعالج لا يقرأ الرمز ولا يتحقّق منه، بل يأخذ النتيجة الجاهزة من الوسيط. المصادقة تحدث مرة واحدة في مكان واحد.

## References (المراجع)

- [فيديو الفصل: المعالجات والمسارات](https://www.youtube.com/watch?v=KVEth4MlMLM&t=4094s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go الرسمي](https://go.dev/doc/)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Handlers and routes» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
