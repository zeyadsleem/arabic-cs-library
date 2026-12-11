---
title: "Comment and category logic (التعليقات ومنطق التصنيفات)"
lang: ar
source: "https://www.youtube.com/watch?v=KVEth4MlMLM&t=2728s"
---

## Comments (التعليقات)

التعليق في هذا المشروع كائن تابع لمهمة: لا وجود له بدونها، وكل استعلام فيه يحمل `todo_id` و`user_id` معًا. وهذا توقيع الإضافة:

```go
func (r *CommentRepository) AddComment(ctx context.Context, userID string, todoID uuid.UUID,
	payload *comment.AddCommentPayload,
) (*comment.Comment, error) {
```

ومعرّف المهمة جزء من التوقيع لا من الحِمل: التعليق يُضاف **إلى** مهمة، والمسار هو الذي يحدّد أي مهمة (`/todos/:id/comments`)، فلا يُترك للعميل أن يذكرها في الجسم أيضًا. ذكرها في مكانين يعني احتمال تناقضهما.

ولقراءة التعليقات:

```go
func (r *CommentRepository) GetCommentsByTodoID(ctx context.Context, userID string, todoID uuid.UUID) ([]comment.Comment, error) {
```

`[]comment.Comment` لا مؤشّرًا واحدًا: النتيجة قائمة قد تكون فارغة. والقائمة الفارغة ليست خطأً؛ المهمة التي لا تعليقات لها حالة طبيعية، وإرجاع خطأ «غير موجود» هنا يجعل كل صفحة مهمة جديدة تبدو معطوبة.

## Why comments in a separate repository? (لماذا التعليقات في مستودع منفصل؟)

لأنّها جدول آخر ونمط وصول آخر. لو حُشيت في مستودع المهام لصار ملف واحد يعرف جدولين وثلاث عشرة دالة. الفصل هنا رأسي (جدول لكل مستودع) لا أفقي (دالة لكل ملف)، وهو ما يجعل كل ملف مفهومًا كاملًا وحده.

## Categories (التصنيفات)

مستودع التصنيفات يضيف فوق ذلك قرارًا لا يظهر في SQL: التصنيف الذي يُحذف لا تُحذف مهامه، بل تفقد تصنيفها ويبقى `category_id` فارغًا. هذا القرار يُتّخذ في الخدمة لأنه قرار عمل: «ماذا يعني حذف تصنيف؟» سؤال يخصّ المستخدم لا قاعدة البيانات.

## References (المراجع)

- [فيديو الفصل: التعليقات ومنطق التصنيفات](https://www.youtube.com/watch?v=KVEth4MlMLM&t=2728s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go الرسمي](https://go.dev/doc/)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Comment and category logic» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
