---
title: "Paginated list (قائمة مُصفَّحة بالصفحات)"
lang: ar
source: "https://www.youtube.com/watch?v=KVEth4MlMLM&t=1786s"
---

## Signing (التوقيع)

```go
func (r *TodoRepository) GetTodos(ctx context.Context, userID string, query *todo.GetTodosQuery) (*model.PaginatedResponse[todo.PopulatedTodo], error) {
```

المدخل الثالث هنا ليس حِملًا واحدًا بل `GetTodosQuery`: كل مرشّحات الصفحة في كائن واحد، وهذا ما يجعله مناسبًا لمعاملات الاستعلام (query parameters).

المخرج نوع عام: `model.PaginatedResponse[todo.PopulatedTodo]`. أي بنية استجابة تحمل أربعة أرقام يعرفها العميل: `page` و`limit` و`total` و`total_pages`، مع البيانات نفسها. النوع العام يعني أن الصفحات في بقية الوحدات (التعليقات، التصنيفات) تستخدم البنية نفسها بلا تكرار.

## Building the conditions dynamically (بناء الشروط ديناميكيًا)

الاستعلام الأساسي هو نفسه استعلام الدرس السابق. الجديد هو جزء `WHERE`، وهو يُبنى بحسب ما وصل:

```go
	args := pgx.NamedArgs{
		"user_id": userID,
	}
	conditions := []string{"t.user_id = @user_id"}

	if query.Status != nil {
		conditions = append(conditions, "t.status = @status")
		args["status"] = *query.Status
	}

	if query.Priority != nil {
		conditions = append(conditions, "t.priority = @priority")
		args["priority"] = *query.Priority
	}

	if query.CategoryID != nil {
		conditions = append(conditions, "t.category_id = @category_id")
		args["category_id"] = *query.CategoryID
	}

	if query.ParentTodoID != nil {
		conditions = append(conditions, "t.parent_todo_id = @parent_todo_id")
		args["parent_todo_id"] = *query.ParentTodoID
	} else {
		// By default, only show root todos (no parent)
		conditions = append(conditions, "t.parent_todo_id IS NULL")
	}
```

ثلاثة أشياء تجري هنا:

1. **الشروط تُجمع في شريحة نصوص**، وكل شرط يُضاف فقط إذا أرسل العميل قيمته. لا شيء يُدمج قبل ذلك.
2. **القيم تُجمع في `pgx.NamedArgs` بالاسم نفسه**، فالشرط `t.status = @status` معه مفتاح `status` في الخريطة. لا ترتيب يجب حفظه، ولا تسلسل قيم يمكن أن يختلّ.
3. **الافتراضي قرار عمل**: إن لم يُرسل `parent_todo_id` تُعرض المهام الجذرية وحدها (`t.parent_todo_id IS NULL`). صفحة القائمة تعرض المشروع كلّه لا كل مهمة فرعية منفصلة.

## Counting before the page (العدّ قبل الصفحة)

يُبنى استعلام عدّ من الشروط نفسها: `SELECT COUNT(*) FROM todos t` مع نفس `WHERE`. ولا يُعاد استخدام استعلام البيانات لأنّ `GROUP BY` و`LIMIT` يفسدان العدّ.

لاحظ أنّ نفس خريطة معاملات الاستعلام تُمرَّر إلى العدّ، ومعها مفاتيح لا يستخدمها (`limit`، `offset` لم تُضف بعد). هذا آمن في `pgx` مع معاملات مسمّاة: ما لا يظهر في النصّ لا يُرسل.

## Ordering and limiting (الترتيب والحدّ)

```go
	if query.Sort != nil {
		stmt += " ORDER BY t." + *query.Sort
		if query.Order != nil && *query.Order == "desc" {
			stmt += " DESC"
		} else {
			stmt += " ASC"
		}
	} else {
		stmt += " ORDER BY t.created_at DESC"
	}

	stmt += " LIMIT @limit OFFSET @offset"
	args["limit"] = *query.Limit
	args["offset"] = (*query.Page - 1) * (*query.Limit)
```

`ORDER BY` يُبنى من `query.Sort` وهو نصّ يأتي من العميل، وهذه نقطة يجب الوقوف عندها: تمرير نصّ العميل إلى SQL خطر. هنا القيمة تُلحق بعد `t.` كما هي، والحماية الحقيقية أنّ الخدمة تتحقّق من قيمة الترتيب قبل أن تصل (الجزء الثالث يعرض ذلك عبر مخطّطات zod). الاتجاه محدود بـ `DESC` أو `ASC` فقط، وهذان نصّان ثابتان لا مدخلان.

ثم `LIMIT @limit OFFSET @offset`، و`offset = (page - 1) * limit`. ولهذا يحتاج العميل `total_pages`: يعرف من `total` و`limit` كم صفحة تبقّى.

## References (المراجع)

- [فيديو الفصل: قائمة مُصفَّحة بالصفحات](https://www.youtube.com/watch?v=KVEth4MlMLM&t=1786s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go: الوصول إلى قواعد البيانات](https://go.dev/doc/database/)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Paginated list» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
