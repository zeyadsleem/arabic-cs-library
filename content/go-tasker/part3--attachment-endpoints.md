---
title: "Upload, download and delete endpoints (نقاط الرفع والتنزيل والحذف)"
lang: ar
source: "https://www.youtube.com/watch?v=ANSO2Y9szJI&t=1140s"
---

![منصّة Scalar وفيها نقطة رفع مرفق إلى مهمة، مع حقل الملف المختار في جسم الطلب متعدّد الأجزاء](/images/go-tasker/part3--attachment-endpoints--scalar-upload.webp)

## Upload (الرفع)

```go
func (h *TodoHandler) UploadTodoAttachment(c echo.Context) error {
	return Handle(
		h.Handler,
		func(c echo.Context, payload *todo.UploadTodoAttachmentPayload) (*todo.TodoAttachment, error) {
			userID := middleware.GetUserID(c)

			form, err := c.MultipartForm()
			if err != nil {
				return nil, errs.NewBadRequestError("multipart form not found", false, nil, nil, nil)
			}

			files := form.File["file"]
			if len(files) == 0 {
				return nil, errs.NewBadRequestError("no file found", false, nil, nil, nil)
			}

			if len(files) > 1 {
				return nil, errs.NewBadRequestError("only one file allowed per upload", false, nil, nil, nil)
			}

			return h.todoService.UploadTodoAttachment(c, userID, payload.TodoID, files[0])
		},
		http.StatusCreated,
		&todo.UploadTodoAttachmentPayload{},
	)(c)
}
```

ثلاثة تحقّقات تسبق أي عمل، وكلّها أخطاء `400` لا `500`: النموذج ليس `multipart`، أو لا ملف فيه، أو أكثر من ملف واحد. هذا التفريق مهم: `400` تعني أنّ الطلب نفسه خاطئ، و`500` تعني أنّ الخلل عندنا.

ولاحظ `form.File["file"]`: الاسم `file` هو المفتاح الذي يجب أن يستخدمه العميل في النموذج. ولاحظ أيضًا أنّ الحِمل الموصوف لا يحمل الملف نفسه بل معرّف المهمة فقط؛ الملف يمرّ من `c.MultipartForm()` إلى الخدمة مباشرةً، لأنّ قراءته في بنية JSON مستحيلة.

## Download (التنزيل)

```go
func (h *TodoHandler) GetAttachmentPresignedURL(c echo.Context) error {
	return Handle(
		h.Handler,
		func(c echo.Context, payload *todo.GetAttachmentPresignedURLPayload) (*struct {
			URL string `json:"url"`
		}, error,
		) {
			userID := middleware.GetUserID(c)
			url, err := h.todoService.GetAttachmentPresignedURL(c, userID, payload.TodoID, payload.AttachmentID)
			if err != nil {
				return nil, err
			}
			return &struct {
				URL string `json:"url"`
			}{URL: url}, nil
		},
		http.StatusOK,
		&todo.GetAttachmentPresignedURLPayload{},
	)(c)
}
```

المخرج بنية مجهولة (anonymous struct) بحقل واحد `URL` موسوم `json:"url"`. لا حاجة إلى نوع مسمّى لاستجابة من حقل واحد، ولا معنى لتسريب تفاصيل التوقيع إلى العميل.

## Deletion (الحذف)

```go
func (h *TodoHandler) DeleteTodoAttachment(c echo.Context) error {
	return HandleNoContent(
		h.Handler,
		func(c echo.Context, payload *todo.DeleteTodoAttachmentPayload) error {
			userID := middleware.GetUserID(c)
			return h.todoService.DeleteTodoAttachment(c, userID, payload.TodoID, payload.AttachmentID)
		},
		http.StatusNoContent,
		&todo.DeleteTodoAttachmentPayload{},
	)(c)
}
```

هنا `HandleNoContent` لا `Handle`: الحذف الناجح لا يعيد جسمًا، ورمزه `204`. إعادة جسم فارغ مع `200` تجعل العميل يتساءل هل عاد شيء أم لا.

## What makes this handler different (ما يجعل هذا المعالج مختلفًا)

بقية معالجات المهام لا تلمس الملفات. هنا يظهر الفرق بين ما يُقرأ من JSON وما يُقرأ من نموذج متعدّد الأجزاء، وما يُعاد كـ JSON وما يُعاد كعنوان، وما يُعاد بجسم وما يُعاد بلا جسم. الطبقات تحته لم تتغيّر.

## References (المراجع)

- [فيديو الفصل: نقاط الرفع والتنزيل والحذف](https://www.youtube.com/watch?v=ANSO2Y9szJI&t=1140s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go الرسمي](https://go.dev/doc/)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Upload, download and delete endpoints» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
