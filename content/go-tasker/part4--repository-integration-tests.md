---
title: "Todo repository integration tests (اختبار إنشاء المهمة)"
lang: ar
source: "https://www.youtube.com/watch?v=wdoIff5GjFc&t=626s"
---

![محرّر الشيفرة وفيه ملف اختبار المستودع، ودالة SetupTest التي تهيّئ خادم اختبار وترجع دالة تنظيف](/images/go-tasker/part4--repository-integration-tests--test-setup.webp)

## A complete case inside the test (حالة كاملة داخل الاختبار)

```go
	t.Run("create todo successfully", func(t *testing.T) {
		userID := uuid.New().String()
		dueDate := time.Now().Add(24 * time.Hour)
		payload := &todo.CreateTodoPayload{
			Title:       "Test Todo",
			Description: testing_pkg.Ptr("Test todo description"),
			Priority:    testing_pkg.Ptr(todo.PriorityHigh),
			DueDate:     &dueDate,
		}

		result, err := todoRepo.CreateTodo(ctx, userID, payload)
		require.NoError(t, err)
		require.NotNil(t, result)

		assert.NotEqual(t, uuid.Nil, result.ID)
		assert.Equal(t, userID, result.UserID)
		assert.Equal(t, payload.Title, result.Title)
		assert.Equal(t, payload.Description, result.Description)
		assert.Equal(t, *payload.Priority, result.Priority)
		assert.Equal(t, payload.DueDate.Unix(), result.DueDate.Unix())
		assert.Equal(t, todo.StatusDraft, result.Status)
		assert.Nil(t, result.CompletedAt)
		testing_pkg.AssertTimestampsValid(t, result)
	})
```

هذه أول حالة في الملف، وهي أفضل مثال على شكل الاختبار الجيد:

**الترتيب** `Arrange, Act, Assert`: معرّف مستخدم، وحِمل كامل، ثم نداء واحد، ثم تحقّقات.

**`require.NoError` أولًا**، لأنّ الاستمرار بعد فشل الإنشاء يعني التحقّق من `nil`، وهو فشل ثانٍ يُخفي الأول.

**التحقّقات تفصيلية**: المعرّف ليس صفرًا، والمستخدم هو المستخدم، والعنوان كما أُرسل، والحالة الافتراضية `draft`، و`CompletedAt` فارغ. ولو كتبت `assert.NotNil(t, result)` فقط، لمرّ الاختبار على صفّ ناقص النصف.

**`testing_pkg.AssertTimestampsValid`** دالة مساعدة تتحقّق من أنّ `created_at` و`updated_at` مضبوطان. هذا النوع من التحقّق يُنسى عادةً، ووجود دالة واحدة له يعني أن يُطبّق في كل اختبار بنفس المعيار.

## Why `t.Run`? (لماذا `t.Run`؟)

كل حالة داخل `t.Run` تظهر باسمها في التقرير. حين يفشل اختبار واحد من عشرة، يخبرك الاسم أيّها بلا عدّ أسطر. وهذا ما يجعل مجموعة اختبارات كبيرة قابلة للقراءة.

## References (المراجع)

- [فيديو الفصل: اختبار إنشاء المهمة](https://www.youtube.com/watch?v=wdoIff5GjFc&t=626s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go: الوصول إلى قواعد البيانات](https://go.dev/doc/tutorial/database-access)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Todo repository integration tests» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
