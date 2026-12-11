---
title: "Stats and category repository (الإحصاءات ومستودع التصنيفات)"
lang: ar
source: "https://www.youtube.com/watch?v=KVEth4MlMLM&t=2622s"
---

## The shape of the statistics (بنية الإحصاءات)

لوحة المهام في العميل تحتاج أرقامًا، لا صفوفًا. فتُعرَّف بنية صغيرة تحملها:

```go
type TodoStats struct {
	Total     int `json:"total"`
	Draft     int `json:"draft"`
	Active    int `json:"active"`
	Completed int `json:"completed"`
	Archived  int `json:"archived"`
	Overdue   int `json:"overdue"`
}
```

ستة حقول صحيحة، ولكل منها وسم JSON. لا معرّفات ولا طوابع وقت: هذه استجابة حسابية لا كائن مخزَّن، ولهذا لا تحتاج وسوم `db`.

## One query for six numbers (استعلام واحد لستة أرقام)

```go
	stmt := `
		SELECT
			COUNT(*) AS total,
			COUNT(
				CASE
					WHEN status='draft' THEN 1
				END
			) AS draft,
			COUNT(
				CASE
					WHEN status='active' THEN 1
				END
			) AS active,
			COUNT(
				CASE
					WHEN status='completed' THEN 1
				END
			) AS completed,
			COUNT(
				CASE
					WHEN status='archived' THEN 1
				END
			) AS archived,
			COUNT(
				CASE
					WHEN due_date<NOW()
					AND status!='completed' THEN 1
				END
			) AS overdue
		FROM
			todos
		WHERE
			user_id=@user_id
	`
```

الشرط الأساسي `WHERE user_id=@user_id` كما في كل دالة. والمختار هو `COUNT` متكرّر، لا ستة استعلامات.

انظر إلى `COUNT(CASE WHEN status='draft' THEN 1 END)`. هذه طريقة العدّ الشرطي: كل صفّ يعطي `1` إن تحقّق الشرط و`NULL` إن لم يتحقّق، و`COUNT` لا تحسب `NULL`. والنتيجة عدد الحالات المطابقة.

وحالة `overdue` وحدها بشرطين: تاريخ استحقاق مضى **و**الحالة ليست `completed`. مهمة مكتملة تأخّرت أمس ليست متأخّرة اليوم؛ هي منتهية. هذا نوع القرارات التي ينبغي أن تُكتب في SQL صريحةً، لا أن يتركها الخادم للعميل ليحسبها بنفسه في كل مكان.

## Categories (التصنيفات)

مستودع التصنيفات يتبع النمط نفسه الذي بنيناه: بنية تحمل الخادم، ودالة إنشاء، ودوال `CreateCategory` و`GetCategoryByID` و`GetCategories` و`UpdateCategory` و`DeleteCategory`.

استعلام الإنشاء يعيد الصفّ بـ `RETURNING *` كما في المهام، وكل شرط يحمل `user_id` معه. لا شيء جديد في الشكل، وهذا هو المقصود: بعد أن يُفهم النمط مرةً، تصير كل وحدة جديدة قراءةً سريعة لا تصميمًا من جديد.

## References (المراجع)

- [فيديو الفصل: الإحصاءات ومستودع التصنيفات](https://www.youtube.com/watch?v=KVEth4MlMLM&t=2622s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go: الوصول إلى قواعد البيانات](https://go.dev/doc/database/)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Stats and category repository» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
