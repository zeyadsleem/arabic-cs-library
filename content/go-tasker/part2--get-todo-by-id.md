---
title: "Get todo by id (جلب مهمة واحدة بمعرّفها)"
lang: ar
source: "https://www.youtube.com/watch?v=KVEth4MlMLM&t=1007s"
---

## Why a new struct? (لماذا بنية جديدة؟)

بنية `Todo` تحمل `category_id`، وهو رقم لا يفيد العميل وحده: لا يعرف منه اسم التصنيف ولا لونه. وعندما يفتح المستخدم مهمة يريد أن يراها كاملةً: تصنيفها، وأبناؤها، وتعليقاتها، ومرفقاتها. لذا تُعرَّف بنية تُضمّن `Todo` وتضيف فوقها:

```go
type PopulatedTodo struct {
	Todo
	Category    *category.Category `json:"category" db:"category"`
	Children    []Todo             `json:"children" db:"children"`
	Comments    []comment.Comment  `json:"comments" db:"comments"`
	Attachments []TodoAttachment   `json:"attachments" db:"attachments"`
}
```

`PopulatedTodo` هي `Todo` زائد ما يجعلها مفهومةً للمستخدم. ولأنّ `Todo` مُضمَّنة (embedded) لا مكرّرة، تبقى كل حقولها متاحةً مباشرة، ولا يُعاد تعريف شيء.

## Signing (التوقيع)

```go
func (r *TodoRepository) GetTodoByID(ctx context.Context, userID string, todoID uuid.UUID) (*todo.PopulatedTodo, error) {
```

ثلاثة مدخلات كالمعتاد، والمخرج مؤشّر إلى `PopulatedTodo`. و`todoID` من نوع `uuid.UUID` لا نصًّا: التحويل يحدث عند حدّ الخدمة، فيصل إلى المستودع مضمون الشكل، ولا يصل إلى قاعدة البيانات نصّ لا معنى له.

## The difference between this function and `CheckTodoExists` (الفرق بين هذه الدالة و`CheckTodoExists`)

المستودع فيه أيضًا دالة `CheckTodoExists` تعيد `*todo.Todo` فقط. الفصل مقصود: التحقّق من وجود مهمة قبل تعديلها أو حذفها لا يحتاج تصنيفًا ولا تعليقات، فلو استُخدمت `GetTodoByID` لكل تحقّق لدفعنا ثمن أربعة وصلات JOIN في كل مرة بلا حاجة. الاستعلام يُختار بحسب ما سيُفعل بالنتيجة.

## References (المراجع)

- [فيديو الفصل: جلب مهمة واحدة بمعرّفها](https://www.youtube.com/watch?v=KVEth4MlMLM&t=1007s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go: الوصول إلى قواعد البيانات](https://go.dev/doc/database/)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Get todo by id» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
