---
title: "Reminder and overdue notification jobs (مهام التذكير والتنبيه بالمتأخرات)"
lang: ar
source: "https://www.youtube.com/watch?v=ANSO2Y9szJI&t=3000s"
---

## Running the scheduled job (تنفيذ المهمة المجدولة)

```go
func (j *DueDateRemindersJob) Run(ctx context.Context, jobCtx *JobContext) error {
	todos, err := jobCtx.Repositories.Todo.GetTodosDueInHours(
		ctx,
		jobCtx.Config.Cron.ReminderHours,
		jobCtx.Config.Cron.BatchSize,
	)
	if err != nil {
		return err
	}

	jobCtx.Server.Logger.Info().
		Int("todo_count", len(todos)).
		Int("hours", jobCtx.Config.Cron.ReminderHours).
		Msg("Found todos due soon")

	userTodos := make(map[string][]string)
	enqueuedCount := 0

	for _, todo := range todos {
		if len(userTodos[todo.UserID]) < jobCtx.Config.Cron.MaxTodosPerUserNotification {
			userTodos[todo.UserID] = append(userTodos[todo.UserID], todo.Title)
		}

		reminderTask := &job.ReminderEmailTask{
			UserID:    todo.UserID,
			TodoID:    todo.ID,
			TodoTitle: todo.Title,
			DueDate:   *todo.DueDate,
			TaskType:  "due_date_reminder",
		}

		err := job.EnqueueReminderEmail(jobCtx.JobClient, reminderTask)
		if err != nil {
			jobCtx.Server.Logger.Error().
				Err(err).
				Str("todo_id", todo.ID.String()).
				Str("user_id", todo.UserID).
				Msg("Failed to enqueue reminder email")
			continue
		}

		enqueuedCount++
		jobCtx.Server.Logger.Info().
			Str("todo_id", todo.ID.String()).
			Str("todo_title", todo.Title).
			Str("user_id", todo.UserID).
			Msg("Enqueued reminder for todo")
	}

	jobCtx.Server.Logger.Info().
		Int("enqueued_count", enqueuedCount).
		Int("total_todos", len(todos)).
		Msg("Due date reminder emails enqueued")
	for userID, titles := range userTodos {
		jobCtx.Server.Logger.Info().
			Str("user_id", userID).
			Int("reminder_count", len(titles)).
			Msg("User reminders enqueued")
	}

	return nil
}

// --------------------------

type OverdueNotificationsJob struct{}
```

اقرأ الدالة بالترتيب:

1. **الاستعلام**: `GetTodosDueInHours` تأخذ عدد الساعات وحجم الدفعة من الإعدادات. الدفعة تحدّ من حجم العمل في تشغيل واحد، فلا تتحوّل مهمة مجدولة إلى انفجار رسائل.
2. **السجلّ**: عدد المهام الملتقطة وعدد الساعات، قبل أي إرسال. هذا السطر هو الفرق بين تشغيل صامت ناجح وتشغيل صامت فاشل.
3. **التجميع**: `userTodos` تجمع المهام بحسب المستخدم. المستخدم الذي عنده خمس مهام مستحقّة غدًا يجب أن يتلقّى رسالة واحدة عنها، لا خمسًا.
4. **الدفع إلى الطابور**: لكل مستخدم تُدفع مهمة بريد واحدة تحمل بيانات مهامه.

## The four states (الحالات الأربع)

السجل نفسه يسجّل أربع مهام:

- `due-date-reminders`: تذكير بما يستحقّ قريبًا.
- `overdue-notifications`: تنبيه بما فات موعده.
- `weekly-reports`: تقرير أسبوعي بما أُنجز وما بقي.
- `auto-archive`: أرشفة المهام المكتملة القديمة.

كلها تشترك في الشكل: `Name` و`Description` و`Run`. وهذا الشكل هو الواجهة التي تُدار بها، لا أسماء دوال متفرّقة.

## References (المراجع)

- [فيديو الفصل: مهام التذكير والتنبيه بالمتأخرات](https://www.youtube.com/watch?v=ANSO2Y9szJI&t=3000s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go: الوصول إلى قواعد البيانات](https://go.dev/doc/database/)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Reminder and overdue notification jobs» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
