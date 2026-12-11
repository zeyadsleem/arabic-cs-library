---
title: "Data model creation (بناء النماذج (Models))"
lang: ar
source: "https://www.youtube.com/watch?v=dfcyJQEckYU&t=2553s"
---

## What the model is here (ما هو النموذج هنا؟)

النموذج بنية Go تقابل جدولًا في قاعدة البيانات، حقلًا بحقل. وجوده يفصل عالمين: الشيفرة تتعامل مع أنواع Go، وقاعدة البيانات تتعامل مع أعمدة. والوسيط بينهما هو ما يجعل الخطأ يظهر عند البناء لا عند التشغيل.

## The shared fields first (الحقول المشتركة أولًا)

كل جدول في هذا المشروع فيه ثلاثة حقول: المعرّف ووقت الإنشاء ووقت التعديل. بدل تكرارها في كل نموذج تُجمع في بنية واحدة تُضمَّن في غيرها:

```go
type Base struct {
	BaseWithId
	BaseWithCreatedAt
	BaseWithUpdatedAt
}
```

التضمين هنا ليس وراثة، بل تركيب: كل نموذج يحصل على الحقول الثلاثة ويبقى قادرًا على إضافة ما يخصّه.

## Constrained types: status and priority (الأنواع المحدودة: الحالة والأولوية)

قيمتا الحالة والأولوية في قاعدة البيانات نصّيتان، لكنّ الشيفرة لا تقبل أي نص: تُعرَّف أنواع خاصة لا تحمل إلّا قيمًا معدودة معروفة وقت البناء:

```go
type Status string

const (
	StatusDraft     Status = "draft"
	StatusActive    Status = "active"
	StatusCompleted Status = "completed"
	StatusArchived  Status = "archived"
)

type Priority string

const (
	PriorityLow    Priority = "low"
	PriorityMedium Priority = "medium"
	PriorityHigh   Priority = "high"
)

```

هذا يحوّل خطأً كان سيظهر في وقت التشغيل (نصّ غير معروف في عمود الحالة) إلى خطأ في وقت البناء، ويجعل قائمة القيم المسموحة مقروءة في مكان واحد.

## The model itself (النموذج نفسه)

```go
type Todo struct {
	model.Base
	UserID       string     `json:"userId" db:"user_id"`
	Title        string     `json:"title" db:"title"`
	Description  *string    `json:"description" db:"description"`
	Status       Status     `json:"status" db:"status"`
	Priority     Priority   `json:"priority" db:"priority"`
	DueDate      *time.Time `json:"dueDate" db:"due_date"`
	CompletedAt  *time.Time `json:"completedAt" db:"completed_at"`
	ParentTodoID *uuid.UUID `json:"parentTodoId" db:"parent_todo_id"`
	CategoryID   *uuid.UUID `json:"categoryId" db:"category_id"`
	Metadata     *Metadata  `json:"metadata" db:"metadata"`
	SortOrder    int        `json:"sortOrder" db:"sort_order"`
}
```

القاعدة التي تحكم هذا النموذج بسيطة وتُطبَّق على كل النماذج: كل عمود لا يقبل الفراغ يصير نوع قيمة، وكل عمود يقبل الفراغ يصير مؤشّرًا. السبب أنّ القيمة الصفرية للنصّ هي نصّ فارغ، وللعدد صفر، فلو استُخدم نوع قيمة لعمود يقبل الفراغ لما أمكن التمييز بين «لم يُرسَل» و«أُرسل فارغًا». أمّا المؤشّر فقيمته الصفرية لا شيء، وهي إشارة صريحة إلى الغياب.

والتوسيمات في نهاية كل سطر تحمل وظيفتين معًا: اسم الحقل في JSON الذي تراه الواجهة، واسم العمود في قاعدة البيانات الذي تقرأه الاستعلامات.

## What is built on the model (ما يُبنى على النموذج)

إلى جانب النموذج الأساسي تُعرَّف بنى مشتقّة منه: نسخة «مكتملة» تضمّ التصنيف والأبناء والتعليقات والمرفقات، وبنية إحصاءات للمستخدم، ودالتان صغيرتان على النموذج نفسه: هل المهمة متأخّرة، وهل يمكن أن يكون لها أبناء. هذه الدوال تمنع تكرار الشرط نفسه في كل مكان لاحقًا.

## References (المراجع)

- [فيديو الفصل: بناء النماذج](https://www.youtube.com/watch?v=dfcyJQEckYU&t=2553s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go: الأنواع والبنى](https://go.dev/ref/spec)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Data model creation» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
