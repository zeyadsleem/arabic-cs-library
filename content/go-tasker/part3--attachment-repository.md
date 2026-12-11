---
title: "Attachment repository and service (مستودع المرفقات وخدمتها)"
lang: ar
source: "https://www.youtube.com/watch?v=ANSO2Y9szJI&t=885s"
---

## Uploading an attachment (رفع مرفق)

```go
func (r *TodoRepository) UploadTodoAttachment(
	ctx context.Context,
	todoID uuid.UUID,
	userID string,
	s3Key string,
	fileName string,
	fileSize int64,
	mimeType string,
) (*todo.TodoAttachment, error) {
	stmt := `
		INSERT INTO
			todo_attachments (
				todo_id,
				name,
				uploaded_by,
				download_key,
				file_size,
				mime_type
			)
		VALUES
			(
				@todo_id,
				@name,
				@uploaded_by,
				@download_key,
				@file_size,
				@mime_type
			)
		RETURNING
			*
	`

	rows, err := r.server.DB.Pool.Query(ctx, stmt, pgx.NamedArgs{
		"todo_id":      todoID,
		"name":         fileName,
		"uploaded_by":  userID,
		"download_key": s3Key,
		"file_size":    fileSize,
		"mime_type":    mimeType,
	})
	if err != nil {
		return nil, fmt.Errorf("failed to create todo attachment for todo_id=%s: %w", todoID.String(), err)
	}

	attachment, err := pgx.CollectOneRow(rows, pgx.RowToStructByName[todo.TodoAttachment])
	if err != nil {
		return nil, fmt.Errorf("failed to collect row from table:todo_attachments: %w", err)
	}

	return &attachment, nil
}

// CRON REQUIREMENTS
```

هذه الدالة لا ترفع شيئًا إلى التخزين: مفتاح الكائن (`s3Key`) يصل إليها جاهزًا بعد أن رفعه عميل S3. فصلٌ مقصود بين مسؤوليتين: المستودع يسجّل ما حدث، وعميل التخزين ينفّذه. ولهذا تستطيع أن تختبر المستودع بلا تخزين، وأن تختبر التخزين بلا قاعدة بيانات.

`RETURNING *` هنا أيضًا، فيعود المرفق بمعرّفه وطوابع وقته كما استقرّا في الجدول.

## Reading one attachment (قراءة مرفق واحد)

```go
func (r *TodoRepository) GetTodoAttachment(
	ctx context.Context,
	todoID uuid.UUID,
	attachmentID uuid.UUID,
) (*todo.TodoAttachment, error) {
	stmt := `
		SELECT
			*
		FROM
			todo_attachments
		WHERE
			todo_id = @todo_id
			AND id = @attachment_id
	`

	rows, err := r.server.DB.Pool.Query(ctx, stmt, pgx.NamedArgs{
		"todo_id":       todoID,
		"attachment_id": attachmentID,
	})
	if err != nil {
		return nil, fmt.Errorf("failed to get todo attachment: %w", err)
	}

	attachment, err := pgx.CollectOneRow(rows, pgx.RowToStructByName[todo.TodoAttachment])
	if err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			code := "ATTACHMENT_NOT_FOUND"
			return nil, errs.NewNotFoundError("attachment not found", false, &code)
		}
		return nil, fmt.Errorf("failed to collect row from table:todo_attachments: %w", err)
	}

	return &attachment, nil
}
```

## Reading the attachments of a task (قراءة مرفقات مهمة)

```go
func (r *TodoRepository) GetTodoAttachments(
	ctx context.Context,
	todoID uuid.UUID,
) ([]todo.TodoAttachment, error) {
	stmt := `
		SELECT
			*
		FROM
			todo_attachments
		WHERE
			todo_id = @todo_id
		ORDER BY
			created_at DESC
	`

	rows, err := r.server.DB.Pool.Query(ctx, stmt, pgx.NamedArgs{
		"todo_id": todoID,
	})
	if err != nil {
		return nil, fmt.Errorf("failed to get todo attachments: %w", err)
	}

	attachments, err := pgx.CollectRows(rows, pgx.RowToStructByName[todo.TodoAttachment])
	if err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return []todo.TodoAttachment{}, nil
		}
		return nil, fmt.Errorf("failed to collect rows from table:todo_attachments: %w", err)
	}

	return attachments, nil
}
```

الترتيب `created_at DESC` لأنّ آخر ما رُفع هو ما يهمّ المستخدم أولًا.

## Deleting an attachment (حذف مرفق)

```go
func (r *TodoRepository) DeleteTodoAttachment(
	ctx context.Context,
	todoID uuid.UUID,
	attachmentID uuid.UUID,
) error {
	stmt := `
		DELETE FROM todo_attachments
		WHERE
			todo_id = @todo_id
			AND id = @attachment_id
	`

	result, err := r.server.DB.Pool.Exec(ctx, stmt, pgx.NamedArgs{
		"todo_id":       todoID,
		"attachment_id": attachmentID,
	})
	if err != nil {
		return fmt.Errorf("failed to delete todo attachment: %w", err)
	}

	if result.RowsAffected() == 0 {
		code := "ATTACHMENT_NOT_FOUND"
		return errs.NewNotFoundError("attachment not found", false, &code)
	}

	return nil
}
```

لاحظ الفرق عن `DeleteTodo`: هنا صفر صفوف متأثّرة يعني `attachment not found` كخطأ تطبيقي بالرمز نفسه الذي استُخدم في المهام. وهنا يظهر سبب إضافة `DeleteObject` في عميل S3: حذف الصفّ من قاعدة البيانات لا يحرّر بايتًا واحدًا في التخزين. الخدمة تنادي الاثنين: تُفرّغ التخزين ثم تحذف الصفّ، حتى لا يبقى ملف يتيم يدفع صاحبه ثمن تخزينه.

## References (المراجع)

- [فيديو الفصل: مستودع المرفقات وخدمتها](https://www.youtube.com/watch?v=ANSO2Y9szJI&t=885s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go: الوصول إلى قواعد البيانات](https://go.dev/doc/database/)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Attachment repository and service» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
