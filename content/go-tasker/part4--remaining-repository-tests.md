---
title: "Testing remaining repository methods (اختبار بقية دوال المستودع)"
lang: ar
source: "https://www.youtube.com/watch?v=wdoIff5GjFc&t=1085s"
---

## The edit (التعديل)

```go
func TestTodoRepository_UpdateTodo(t *testing.T) {
	_, testServer, cleanup := testing_pkg.SetupTest(t)
	defer cleanup()

	ctx := context.Background()
	todoRepo := repository.NewTodoRepository(testServer)

	// Create test todo
	userID := uuid.New().String()
	testTodo := createTestTodo(t, ctx, todoRepo, userID)

	t.Run("update todo title successfully", func(t *testing.T) {
		newTitle := "Updated Todo Title"
		payload := &todo.UpdateTodoPayload{
			ID:    testTodo.ID,
			Title: &newTitle,
		}

		result, err := todoRepo.UpdateTodo(ctx, userID, payload)
		require.NoError(t, err)
		require.NotNil(t, result)

		assert.Equal(t, testTodo.ID, result.ID)
		assert.Equal(t, newTitle, result.Title)
		assert.True(t, result.UpdatedAt.After(testTodo.UpdatedAt))
	})

	t.Run("update todo status to completed", func(t *testing.T) {
		status := todo.StatusCompleted
		payload := &todo.UpdateTodoPayload{
			ID:     testTodo.ID,
			Status: &status,
		}

		result, err := todoRepo.UpdateTodo(ctx, userID, payload)
		require.NoError(t, err)
		require.NotNil(t, result)

		assert.Equal(t, todo.StatusCompleted, result.Status)
		assert.NotNil(t, result.CompletedAt)
	})

	t.Run("update multiple fields successfully", func(t *testing.T) {
		newTitle := "Multi Update Todo"
		newPriority := todo.PriorityLow
		payload := &todo.UpdateTodoPayload{
			ID:       testTodo.ID,
			Title:    &newTitle,
			Priority: &newPriority,
		}

		result, err := todoRepo.UpdateTodo(ctx, userID, payload)
		require.NoError(t, err)
		require.NotNil(t, result)

		assert.Equal(t, newTitle, result.Title)
		assert.Equal(t, newPriority, result.Priority)
	})

	t.Run("update with no fields should fail", func(t *testing.T) {
		payload := &todo.UpdateTodoPayload{
			ID: testTodo.ID,
		}

		result, err := todoRepo.UpdateTodo(ctx, userID, payload)
		assert.Error(t, err)
		assert.Nil(t, result)
		assert.Contains(t, err.Error(), "no fields to update")
	})

	t.Run("update non-existent todo", func(t *testing.T) {
		nonExistentID := uuid.New()
		newTitle := "Non Existent Todo"
		payload := &todo.UpdateTodoPayload{
			ID:    nonExistentID,
			Title: &newTitle,
		}

		result, err := todoRepo.UpdateTodo(ctx, userID, payload)
		assert.Error(t, err)
		assert.Nil(t, result)
	})

	t.Run("with canceled context", func(t *testing.T) {
		canceledCtx, cancel := context.WithCancel(ctx)
		cancel()

		newTitle := "Canceled Update"
		payload := &todo.UpdateTodoPayload{
			ID:    testTodo.ID,
			Title: &newTitle,
		}

		result, err := todoRepo.UpdateTodo(canceledCtx, userID, payload)
		assert.Error(t, err)
		assert.Nil(t, result)
	})
}
```

اختبار التعديل أصعب من اختبار الإنشاء، لأنّ الـ DTO كله مؤشّرات: يجب أن تختبر «أُرسل الحقل» و«لم يُرسل» و«أُرسل فارغًا». ولهذا تُكتب له حالات متعدّدة داخل الدالة نفسها: تعديل حقل واحد، وتعديل عدّة حقول، وتعديل بحِمل فارغ.

## The rest of the functions (بقية الدوال)

على النمط نفسه تُختبر `GetTodoByID` و`GetTodos` و`DeleteTodo` و`GetTodoStats`. ولكل منها ما يستحقّ حالةً خاصة:

- **`GetTodos`**: ترشيح بالحالة والأولوية، وترتيب، وصفحة ثانية، وحالة لا نتائج فيها (قائمة فارغة لا خطأ).
- **`DeleteTodo`**: حذف موجود يعيد `nil`، وحذف غير موجود يعيد خطأ «غير موجود»، وحذف مهمة مستخدم آخر لا يمسّها.
- **`GetTodoStats`**: مستخدم بلا مهام يعطي أصفارًا لا خطأ.
- **`GetTodoByID`**: مهمة بلا تصنيف ولا تعليقات تعود بمصفوفات فارغة، لا `null`.

هذه الحالات هي ما يفصل اختبارًا يمرّ عن اختبار يحمي. الحالة السعيدة الواحدة تمرّ دائمًا؛ التي تكشف الخطأ هي حالة الحدّ.

## What it leaves the learner (ما تتركه للمتعلّم)

المؤلف يكتب اختبارات مستودع المهام ويترك التعليقات والتصنيفات للمشاهد. القصد ليس الإهمال بل التمرين: النمط واحد، وتكراره مرّةً بيدك هو ما يثبّته.

## References (المراجع)

- [فيديو الفصل: اختبار بقية دوال المستودع](https://www.youtube.com/watch?v=wdoIff5GjFc&t=1085s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go: الوصول إلى قواعد البيانات](https://go.dev/doc/tutorial/database-access)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Testing remaining repository methods» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
