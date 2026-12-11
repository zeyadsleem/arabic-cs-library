---
title: "Update and delete (التعديل والحذف)"
lang: ar
source: "https://www.youtube.com/watch?v=KVEth4MlMLM&t=2390s"
---

## Partial update (التعديل الجزئي)

هذه النقطة `PATCH` لا `PUT`: لا يُستبدل المورد كلّه، بل تُحدَّث الحقول التي أرسلها العميل وحدها. والحِمل هنا `UpdateTodoPayload` بكل حقوله مؤشّرات (`*string`, `*int`) حتى يُفرَّق بين «لم يُرسل» و«أُرسل فارغًا».

```go
func (r *TodoRepository) UpdateTodo(ctx context.Context, userID string, payload *todo.UpdateTodoPayload) (*todo.Todo, error) {
	stmt := "UPDATE todos SET "
	args := pgx.NamedArgs{
		"todo_id": payload.ID,
		"user_id": userID,
	}
	setClauses := []string{}

	if payload.Title != nil {
		setClauses = append(setClauses, "title = @title")
		args["title"] = *payload.Title
	}
```

`stmt` نصّ ابتدائي، و`args` يحمل ما نعرفه سلفًا، و`setClauses` تُجمع فيها جمل `SET`. النتيجة تُبنى في النهاية لا في البداية.

## Every field added if present (كل حقل يُضاف إن وُجد)

```go
	if payload.Title != nil {
		setClauses = append(setClauses, "title = @title")
		args["title"] = *payload.Title
	}

	if payload.Description != nil {
		setClauses = append(setClauses, "description = @description")
		args["description"] = *payload.Description
	}

	if payload.Status != nil {
		setClauses = append(setClauses, "status = @status")
		args["status"] = *payload.Status

		// Auto-set completed_at when status changes to completed
		if *payload.Status == todo.StatusCompleted {
			setClauses = append(setClauses, "completed_at = @completed_at")
			args["completed_at"] = time.Now()
		} else if *payload.Status != todo.StatusCompleted {
			setClauses = append(setClauses, "completed_at = NULL")
		}
	}
```

النمط واحد لكل حقل: إن كان المؤشّر غير `nil` تُضاف جملة `SET` وتُضاف قيمتها. وواحد منها يستحق التوقّف: `status`. حين تصير الحالة `completed` يُضاف `completed_at` بالوقت الحالي، وحين تخرج منها يُعاد `NULL`. بهذا لا يعتمد العميل على نفسه في إرسال الطابع الزمني، ويبقى الحقل صادقًا دائمًا.

وبعد جمع الجمل، إن كانت فارغة تُعاد رسالة خطأ: نداء `PATCH` بلا حقول خطأ في الطلب نفسه، والصمت هنا يعني استجابة نجاح كاذبة.

## Deletion (الحذف)

```go
func (r *TodoRepository) DeleteTodo(ctx context.Context, userID string, todoID uuid.UUID) error {
	stmt := `
		DELETE FROM todos
		WHERE
			id=@todo_id
			AND user_id=@user_id
	`

	result, err := r.server.DB.Pool.Exec(ctx, stmt, pgx.NamedArgs{
		"todo_id": todoID,
		"user_id": userID,
	})
	if err != nil {
		return fmt.Errorf("failed to execute query: %w", err)
	}

	if result.RowsAffected() == 0 {
		code := "TODO_NOT_FOUND"
		return errs.NewNotFoundError("todo not found", false, &code)
	}

	return nil
}
```

الحذف لا يعيد صفًّا، فيُستخدم `Exec` لا `Query`، والنتيجة `result.RowsAffected()`.

وهنا قرار مهم: صفر صفوف متأثّرة يعني «لا مهمة بهذا المعرّف لهذا المستخدم»، وهذا **ليس نجاحًا** في نظر هذه الدالة. لذلك تُعاد `errs.NewNotFoundError` مع رمز `TODO_NOT_FOUND`. لاحظ أنّ الخطأ من نوع تطبيقي لا من `pgx`: المستودع هنا يعرف معنى «غير موجود» لأنّ قاعدة البيانات لا تستطيع أن تخبره بأكثر من صفر.

ولاحظ شرط `user_id` في `WHERE`. بدونه يستطيع أي مستخدم حذف مهمة غيره إن عرف المعرّف.

## References (المراجع)

- [فيديو الفصل: التعديل والحذف](https://www.youtube.com/watch?v=KVEth4MlMLM&t=2390s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go: الوصول إلى قواعد البيانات](https://go.dev/doc/database/)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Update and delete» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
