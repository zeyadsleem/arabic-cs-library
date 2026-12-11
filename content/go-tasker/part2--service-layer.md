---
title: "Service layer (طبقة الخدمة ومنطق العمل)"
lang: ar
source: "https://www.youtube.com/watch?v=KVEth4MlMLM&t=3274s"
---

## What the service adds (ما تضيفه الخدمة؟)

المستودع ينفّذ، والخدمة تقرّر. هذا هو `CreateTodo` في الخدمة:

```go
func (s *TodoService) CreateTodo(ctx echo.Context, userID string, payload *todo.CreateTodoPayload) (*todo.Todo, error) {
	logger := middleware.GetLogger(ctx)

	// Validate parent todo exists and belongs to user (if provided)
	if payload.ParentTodoID != nil {
		parentTodo, err := s.todoRepo.CheckTodoExists(ctx.Request().Context(), userID, *payload.ParentTodoID)
		if err != nil {
			logger.Error().Err(err).Msg("parent todo validation failed")
			return nil, err
		}

		if !parentTodo.CanHaveChildren() {
			err := errs.NewBadRequestError("Parent todo cannot have children (subtasks can't have subtasks)", false, nil, nil, nil)
			logger.Warn().Msg("parent todo cannot have children")
			return nil, err
		}
	}

	// Validate category exists and belongs to user (if provided)
	if payload.CategoryID != nil {
		_, err := s.categoryRepo.GetCategoryByID(ctx.Request().Context(), userID, *payload.CategoryID)
		if err != nil {
			logger.Error().Err(err).Msg("category validation failed")
			return nil, err
		}
	}

	todoItem, err := s.todoRepo.CreateTodo(ctx.Request().Context(), userID, payload)
	if err != nil {
		logger.Error().Err(err).Msg("failed to create todo")
		return nil, err
	}
```

لاحظ ما لا يوجد هنا: لا سطر SQL واحد. ولاحظ ما يوجد: التحقّقات. قبل أن تُنشأ المهمة يجب أن يتأكّد الخادم من أمرين لا يعرفهما المستودع:

1. **المهمة الأب**، إن أُرسلت، موجودة وتخصّ هذا المستخدم، وأنّها تقبل أبناءً. الدالة `CanHaveChildren()` على النموذج تحمل القاعدة: مهمة فرعية لا تصبح أبًا، فلا تتحوّل المهام إلى شجرة بلا نهاية.
2. **التصنيف**، إن أُرسل، موجود ويخصّ هذا المستخدم. `GetCategoryByID` تحمل شرط `user_id`، فتصنيف مستخدم آخر لا يُقبل.

الفرق بين التحقّقين والإنشاء هو الفرق بين طبقتين: «هل هذا مسموح؟» سؤال عمل، و«كيف يُكتب الصفّ؟» سؤال تخزين.

## The identifier from the token (المعرّف من الرمز)

`userID` يصل إلى الخدمة من المعالج، والمعالج يأخذه من السياق الذي بناه وسيط المصادقة. لا يمرّ عبر جسم الطلب في أي لحظة. هذا هو القرار الذي شرحناه في المستودع، وهنا تراه مطبَّقًا في الطريق كاملًا: من الرمز إلى الصفّ دون أن يلمس العميل المعرّف.

## The log (السجلّ)

`middleware.GetLogger(ctx)` يعيد سجلّ New Relic الذي وضعه وسيط السياق. كل فشل يُسجَّل قبل أن يُعاد، وكل نجاح يُسجَّل كحدث عمل: `event=todo_created` مع المعرّف والعنوان. سجلّ الأخطاء يقول ماذا كسر، وسجلّ الأحداث يقول ماذا حدث؛ الاثنان معًا يجعلان سؤال «ماذا فعل هذا المستخدم؟» قابلًا للإجابة بلا تخمين.

## What the service returns (ما تُعيده الخدمة)

الخطأ كما هو، دون تحويل إلى رمز HTTP. الخدمة لا تعرف HTTP، ولهذا يمكن نداؤها من معالج أو من مهمة مجدولة أو من اختبار بالشكل نفسه.

## References (المراجع)

- [فيديو الفصل: طبقة الخدمة ومنطق العمل](https://www.youtube.com/watch?v=KVEth4MlMLM&t=3274s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go: Effective Go](https://go.dev/doc/effective_go)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Service layer» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
