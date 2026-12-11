---
title: "DTO and validation (كائنات النقل والتحقّق (DTOs))"
lang: ar
source: "https://www.youtube.com/watch?v=dfcyJQEckYU&t=3230s"
---

## Why start with the contract before the logic? (لماذا نبدأ بالعقد قبل المنطق؟)

كائن النقل هو كل ما يدخل التطبيق أو يخرج منه: جسم الطلب، ومعاملات المسار، ومعاملات الاستعلام، وجسم الردّ. والسبب في تعريفه قبل كتابة المستودع والخدمة بسيط: عندما تعرف شكل البيانات الداخلة والخارجة بدقّة، تُصمَّم الطبقات تحته لا فوقه، فتقلّ إعادة الكتابة.

## The creation contract (عقد الإنشاء)

```go
type CreateTodoPayload struct {
	Title        string     `json:"title" validate:"required,min=1,max=255"`
	Description  *string    `json:"description" validate:"omitempty,max=1000"`
	Priority     *Priority  `json:"priority" validate:"omitempty,oneof=low medium high"`
	DueDate      *time.Time `json:"dueDate"`
	ParentTodoID *uuid.UUID `json:"parentTodoId" validate:"omitempty,uuid"`
	CategoryID   *uuid.UUID `json:"categoryId" validate:"omitempty,uuid"`
	Metadata     *Metadata  `json:"metadata"`
}
```

ثلاثة أشياء تستحقّ الوقوف هنا. الأول أنّ التوسيمات تحمل اسم الحقل في JSON كما يرسله العميل، وكثيرًا ما تختلف عن اسم الحقل في Go. والثاني أنّ الحقول الاختيارية مؤشّرات، لنفس سبب النموذج: التمييز بين الغياب والقيمة الفارغة. والثالث أنّ قواعد التحقّق مكتوبة بجانب الحقل نفسه: العنوان مطلوب وطوله محدود، والأولوية يجب أن تكون واحدة من ثلاث قيم، والمعرّفات يجب أن تكون صحيحة الشكل.

## The update contract (عقد التعديل)

```go
type UpdateTodoPayload struct {
	ID           uuid.UUID  `param:"id" validate:"required,uuid"`
	Title        *string    `json:"title" validate:"omitempty,min=1,max=255"`
	Description  *string    `json:"description" validate:"omitempty,max=1000"`
	Status       *Status    `json:"status" validate:"omitempty,oneof=draft active completed archived"`
	Priority     *Priority  `json:"priority" validate:"omitempty,oneof=low medium high"`
	DueDate      *time.Time `json:"dueDate"`
	ParentTodoID *uuid.UUID `json:"parentTodoId" validate:"omitempty,uuid"`
	CategoryID   *uuid.UUID `json:"categoryId" validate:"omitempty,uuid"`
	Metadata     *Metadata  `json:"metadata"`
}
```

هنا يظهر الفرق الجوهري بين الإنشاء والتعديل: كل حقل تقريبًا مؤشّر. سبب ذلك أنّ التعديل الجزئي يجب أن يفرّق بين «لم يُرسل هذا الحقل فاتركه كما هو» و«أُرسل فارغًا فامسح قيمته». لو كانت الحقول أنواع قيمة لما أمكن التفريق بين الحالتين، ولتحوّل كل تعديل جزئي إلى استبدال كامل.

والمعرّف هنا يأتي من المسار لا من الجسم، ولهذا توسيمه مختلف: `param` بدل `json`. هذه التفاصيل الصغيرة هي ما يجعل المعالج يستخرج المعرّف من مكانه الصحيح دون شيفرة إضافية.

## Validation at the application boundary (التحقّق عند حدود التطبيق)

دالة التحقّق تُستدعى على الكائن قبل أن يصل إلى الخدمة، فترفض الطلب قبل أن يلمس قاعدة البيانات. ووضع التحقّق هنا لا في المستودع يعني أنّ كل مسار يستفيد منه تلقائيًّا، وأنّ رسالة الخطأ تصل إلى العميل قبل أي عمل جانبي.

## What this separation produces (ما ينتج عن هذا الفصل)

بعد إتمام العقود تصبح طبقة المستودع واضحة المطلوب: استعلامات تُرجع نماذج، وطبقة الخدمة تُركّب منطق العمل، والمعالجات تترجم بين العقود والنماذج. هذا هو الترتيب الذي يتبعه الجزء الثاني بأكمله.

## References (المراجع)

- [فيديو الفصل: كائنات النقل والتحقّق](https://www.youtube.com/watch?v=dfcyJQEckYU&t=3230s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go: التوسيمات](https://go.dev/ref/spec)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «DTO and validation» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
