---
title: "Schema and API testing (المسارات، عقد OpenAPI واختبار الواجهة)"
lang: ar
source: "https://www.youtube.com/watch?v=KVEth4MlMLM&t=4421s"
---

## Why `/v1`? (لماذا `/v1`؟)

قبل كتابة أي مسار يُوضع المجلّد `router/v1`. الإصدار في المسار ليس زينة: هو ما يسمح بإصدار ثانٍ لاحقًا يغيّر الشكل دون كسر عملاء لا يزالون على الأول. بلا إصدار، كل تغيير في الاستجابة تغيير كاسر.

## Registering the routes (تسجيل المسارات)

```go
package v1

import (
	"github.com/labstack/echo/v4"
	"github.com/sriniously/tasker/internal/handler"
	"github.com/sriniously/tasker/internal/middleware"
)

func registerTodoRoutes(r *echo.Group, h *handler.TodoHandler, ch *handler.CommentHandler, auth *middleware.AuthMiddleware) {
	// Todo operations
	todos := r.Group("/todos")
	todos.Use(auth.RequireAuth)

	// Collection operations
	todos.POST("", h.CreateTodo)
	todos.GET("", h.GetTodos)
	todos.GET("/stats", h.GetTodoStats)

	// Individual todo operations
	dynamicTodo := todos.Group("/:id")
	dynamicTodo.GET("", h.GetTodoByID)
	dynamicTodo.PATCH("", h.UpdateTodo)
	dynamicTodo.DELETE("", h.DeleteTodo)

	// Todo comments
	todoComments := dynamicTodo.Group("/comments")
	todoComments.POST("", ch.AddComment)
	todoComments.GET("", ch.GetCommentsByTodoID)

	// Todo attachments
	todoAttachments := dynamicTodo.Group("/attachments")
	todoAttachments.POST("", h.UploadTodoAttachment)
	todoAttachments.DELETE("/:attachmentId", h.DeleteTodoAttachment)
	todoAttachments.GET("/:attachmentId/download", h.GetAttachmentPresignedURL)
}
```

هذا هو الملف الذي يحوّل المعالجات إلى واجهة برمجية. ثلاث ملاحظات عليه:

**المجموعة تحمل البادئة.** `r.Group("/todos")` تعني أن كل ما بعدها يبدأ بـ `/todos` دون تكرار النصّ في كل سطر. والمجموعة الفرعية `dynamicTodo` تحمل `/:id`، فتصير المسارات `/todos/:id/comments` و`/todos/:id/attachments/:attachmentId/download`.

**المصادقة على المجموعة لا على كل مسار.** `todos.Use(auth.RequireAuth)` تعني أن كل نقطة تحتها محميّة، بما فيها النقاط التي ستُضاف بعد سنة. العكس، أي إضافة الوسيط مسارًا مسارًا، يجعل نسيان سطر واحد ثغرةً صامتة.

**الأفعال HTTP بأسمائها.** `POST` للإنشاء، و`GET` للقراءة، و`PATCH` للتعديل الجزئي، و`DELETE` للحذف. والمسار `/todos/stats` مُسجَّل قبل `/:id` لأنّ Echo يطابق بالترتيب: لو جاء بعده لاعتُبر `stats` معرّفًا.

![ملف router.go في محرّر الشيفرة عند دالة NewRouter، وفيها تسجيل الوسائط العامة ثم مجموعة المسارات /api/v1](/images/go-tasker/part2--schema-and-api-testing--router-registration.webp)

## The contract and the test (العقد والاختبار)

بعد المسارات يُكتب عقد OpenAPI، وتُكتب مخطّطات zod التي تتحقّق من الشكل نفسه. ثم تُفتح المنصّة التفاعلية Scalar: كل نقطة تظهر بجسمها ومخطّطها، فتُجرَّب بالنداء مباشرةً بدل كتابة `curl` وتخمين سبب الرفض.

هذا الترتيب مقصود: العقد لا يُكتب أولًا ثم يُطابَق الكود، بل يُشتقّ مما بُني فعلًا، ولهذا يبقى صادقًا.

## References (المراجع)

- [فيديو الفصل: عقد OpenAPI واختبار الواجهة](https://www.youtube.com/watch?v=KVEth4MlMLM&t=4421s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go الرسمي](https://go.dev/doc/)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Schema and API testing» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
