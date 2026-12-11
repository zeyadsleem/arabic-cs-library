---
title: "SQL query implementation (كتابة الاستعلام وإرجاع الصفّ)"
lang: ar
source: "https://www.youtube.com/watch?v=KVEth4MlMLM&t=386s"
---

## The query (الاستعلام)

هذا هو الاستعلام الذي يُنشئ الصفّ:

```go
	stmt := `
		INSERT INTO
			todos (
				user_id,
				title,
				description,
				priority,
				due_date,
				parent_todo_id,
				category_id,
				metadata
			)
		VALUES
			(
				@user_id,
				@title,
				@description,
				@priority,
				@due_date,
				@parent_todo_id,
				@category_id,
				@metadata
			)
		RETURNING
		*
	`
```

`INSERT INTO todos (...)` بالأعمدة الثمانية التي يقابلها الـ DTO، ثم `VALUES`، ثم `RETURNING *`.

انظر إلى القيم: `@user_id`، `@title`، `@description`، وهكذا. هذه معاملات مسمّاة (named parameters) يدعمها مشغّل `pgx`. البديل الذي يغري المبتدئ هو بناء الاستعلام بدمج النصوص: أن يُكتب نصّ الاستعلام وتُلحق به قيم العميل مباشرةً بين علامتي اقتباس.

هذا هو مدخل هجوم **حقن SQL**: عنوان مهمة فيه علامة اقتباس واحدة يقلب معنى الاستعلام كلّه، ويمكن أن ينتهي بحذف جدول. المعاملات المسمّاة تمنع ذلك لأنّ القيمة لا تُدمج في نصّ الاستعلام أبدًا، بل تُرسل منفصلة عنه.

`pgx` يدعم أيضًا معاملات الاستعلام الموضعية (`$1`, `$2`, …)، وهي آمنة بالقدر نفسه، لكن ترتيبها يجب أن يطابق ترتيب القيم، وخطأ واحد في الترتيب يعطي نتيجةً خاطئة بلا رسالة. الأسماء أوضح وأقلّ عرضةً للخطأ، ولهذا اختارها المؤلف.

## Passing the values (تمرير القيم)

```go
	rows, err := r.server.DB.Pool.Query(ctx, stmt, pgx.NamedArgs{
		"user_id":        userID,
		"title":          payload.Title,
		"description":    payload.Description,
		"priority":       priority,
		"due_date":       payload.DueDate,
		"parent_todo_id": payload.ParentTodoID,
		"category_id":    payload.CategoryID,
		"metadata":       payload.Metadata,
	})
```

لاحظ أنّ الخريطة تربط كل اسم بالحقل الذي يقابله في الحِمل، وأن `priority` هنا هو المتغيّر الذي حُسب قبل قليل، لا `payload.Priority`. والنتيجة تُجمع في صفوف (`rows`) لا في صفّ واحد، لأنّ `Query` تُعيد مجموعة نتائج، ثم يأخذ `pgx` منها صفًّا واحدًا في السطر التالي.

هذا الفصل بين تنفيذ الاستعلام وقراءة نتيجته هو ما يسمح بالتحقّق من الخطأ بينهما، كما سنرى في الدرس التالي.

## References (المراجع)

- [فيديو الفصل: كتابة الاستعلام وإرجاع الصفّ](https://www.youtube.com/watch?v=KVEth4MlMLM&t=386s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go: الوصول إلى قواعد البيانات](https://go.dev/doc/database/)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «SQL query implementation» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
