---
title: "Complex query logic (استعلام مركّب للمهمة المكتملة)"
lang: ar
source: "https://www.youtube.com/watch?v=KVEth4MlMLM&t=1202s"
---

## The full query (الاستعلام كاملًا)

هذا هو الاستعلام الذي يجمع كل ما تحتاجه صفحة المهمة في طلب واحد:

```go
	stmt := `
	SELECT
		t.*,
		CASE
			WHEN c.id IS NOT NULL THEN to_jsonb(camel (c))
			ELSE NULL
		END AS category,
		COALESCE(
			jsonb_agg(
				to_jsonb(camel (child))
				ORDER BY
					child.sort_order ASC,
					child.created_at ASC
			) FILTER (
				WHERE
					child.id IS NOT NULL
			),
			'[]'::JSONB
		) AS children,
		COALESCE(
			jsonb_agg(
				to_jsonb(camel (com))
				ORDER BY
					com.created_at ASC
			) FILTER (
				WHERE
					com.id IS NOT NULL
			),
			'[]'::JSONB
		) AS comments,
		 COALESCE(
				jsonb_agg(
					to_jsonb(camel (att))
					ORDER BY
						att.created_at DESC
				) FILTER (
					WHERE
						att.id IS NOT NULL
				),
				'[]'::JSONB
			) AS attachments
	FROM
		todos t
		LEFT JOIN todo_categories c ON c.id=t.category_id
		AND c.user_id=@user_id
		LEFT JOIN todos child ON child.parent_todo_id=t.id
		AND child.user_id=@user_id
		LEFT JOIN todo_comments com ON com.todo_id=t.id
		AND com.user_id=@user_id
		LEFT JOIN todo_attachments att ON att.todo_id=t.id
	WHERE
		t.id=@id
		AND t.user_id=@user_id
	GROUP BY
		t.id,
		c.id
`
```

## How it is read (كيف يُقرأ)

ابدأ من `FROM` لا من `SELECT`، فمنها يظهر المنطق. الجدول الأساسي `todos t`، وعليه أربع وصلات يسرى:

- `LEFT JOIN todo_categories c` لجلب التصنيف.
- `LEFT JOIN todos child` **ذاتية**: الجدول يُوصل بنفسه، لأنّ المهمة الأب تحمل أبناءها في الجدول نفسه عبر `parent_todo_id`.
- `LEFT JOIN todo_comments com` للتعليقات.
- `LEFT JOIN todo_attachments att` للمرفقات.

كل وصلة تحمل شرط `user_id` معها. هذا ليس تزيّدًا: بدونه يستطيع مستخدم أن يقرأ تعليقات غيره إذا وصل إلى معرّف مهمّة، لأنّ شرط `t.user_id` في `WHERE` يحمي صفّ المهمة فقط لا الجداول المنضمّة.

`LEFT` لا `INNER` مقصودة: مهمة بلا تصنيف أو بلا تعليقات يجب أن تُعاد لا أن تختفي.

## Grouping (التجميع)

الوصلات تُنتج صفوفًا مكرّرة: مهمة واحدة بعدد تعليقاتها. `jsonb_agg` تجمعها في مصفوفة JSON واحدة لكل مهمة، و`FILTER (WHERE ...)` تتجاهل الصفوف الفارغة الناتجة عن الوصلة اليسرى، و`COALESCE(..., '[]'::JSONB)` تضمن مصفوفةً فارغة لا `NULL`.

دالة `camel(...)` تحوّل أسماء الأعمدة إلى صيغة JSON المتوقّعة في العميل، و`to_jsonb` تحوّل الصفّ كلّه إلى كائن.

وأخيرًا `GROUP BY t.id, c.id`: كل عمود غير مجمَّع يجب أن يظهر هنا، ولهذا يظهر معرّف التصنيف أيضًا.

## The cost (الثمن)

استعلام واحد معقّد مقابل خمسة طلبات صغيرة. الثمن أنه أصعب في القراءة، والبديل الذي يبدأ به كثيرون (جلب المهمة ثم التصنيف ثم التعليقات) يعني خمس رحلات إلى قاعدة البيانات لكل فتح صفحة.

## References (المراجع)

- [فيديو الفصل: استعلام مركّب للمهمة المكتملة](https://www.youtube.com/watch?v=KVEth4MlMLM&t=1202s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go: الوصول إلى قواعد البيانات](https://go.dev/doc/database/)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Complex query logic» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
