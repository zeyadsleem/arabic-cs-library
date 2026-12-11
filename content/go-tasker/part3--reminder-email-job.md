---
title: "Reminder email job (مهمة بريد التذكير)"
lang: ar
source: "https://www.youtube.com/watch?v=ANSO2Y9szJI&t=1980s"
---

## Task types (أنواع المهام)

```go
const (
	TaskWelcome           = "email:welcome"
	TaskReminderEmail     = "email:reminder"
	TaskWeeklyReportEmail = "email:weekly_report"
)
```

كل نوع مفتاح نصّي ثابت. هذا المفتاح هو ما يقرأه العمّال ليعرفوا أي دالة تنفّذ المهمة، ولهذا لا يجوز أن يتغيّر بعد أن تصبح مهامّ في الطابور: التغيير يعني مهامّ بلا مُنفِّذ.

## The task payload (حِمل المهمة)

```go
type ReminderEmailTask struct {
	UserID    string    `json:"user_id"`
	TodoID    uuid.UUID `json:"todo_id"`
	TodoTitle string    `json:"todo_title"`
	DueDate   time.Time `json:"due_date"`
	TaskType  string    `json:"task_type"` // "due_date_reminder" or "overdue_notification"
}

func EnqueueReminderEmail(client *asynq.Client, task *ReminderEmailTask) error {
	payload, err := json.Marshal(task)
	if err != nil {
		return err
	}

	asynqTask := asynq.NewTask(TaskReminderEmail, payload,
		asynq.MaxRetry(3),
		asynq.Queue("default"),
		asynq.Timeout(30*time.Second))

	_, err = client.Enqueue(asynqTask)
	return err
}

type WeeklyReportEmailTask struct {
	UserID         string               `json:"user_id"`
	WeekStart      time.Time            `json:"week_start"`
	WeekEnd        time.Time            `json:"week_end"`
	CompletedCount int                  `json:"completed_count"`
	ActiveCount    int                  `json:"active_count"`
	OverdueCount   int                  `json:"overdue_count"`
	CompletedTodos []todo.PopulatedTodo `json:"completed_todos"`
	OverdueTodos   []todo.PopulatedTodo `json:"overdue_todos"`
}

func EnqueueWeeklyReportEmail(client *asynq.Client, task *WeeklyReportEmailTask) error {
	payload, err := json.Marshal(task)
	if err != nil {
		return err
	}

	asynqTask := asynq.NewTask(TaskWeeklyReportEmail, payload,
		asynq.MaxRetry(3),
		asynq.Queue("default"),
		asynq.Timeout(60*time.Second)) // Longer timeout for report generation

	_, err = client.Enqueue(asynqTask)
	return err
}
```

الحِمل بنية Go تُسلسَل إلى JSON قبل الدفع إلى الطابور. وقيمة `TaskType` تفصل حالتين: `due_date_reminder` للتنبيه قبل الاستحقاق، و`overdue` للتنبيه بعده. الحالة جزء من البيانات لا من اسم المهمة، لأنّ المعالجة واحدة والنصّ يختلف.

## Why a queue at all? (لماذا طابور أصلًا؟)

إرسال البريد عملية شبكية بطيئة وقد تفشل. لو أُرسل داخل الطلب، لانتظر المستخدم ثوانيَ، ولفقدت الرسالة كلها إن سقط الاتصال بعد حفظ البيانات. الطابور يفصل الاثنين: الطلب يدفع مهمة وينتهي، والعامل يحاول الإرسال بعد ثوانٍ، ويعيد المحاولة إن فشل.

## Authentication as an interface (المصادقة كواجهة)

خدمة المهام تحتاج بريد المستخدم، وبريده عند مزوّد المصادقة (Clerk) لا في قاعدة بياناتنا. ولهذا تُعرَّف واجهة صغيرة:

```go
type JobService struct {
	Client      *asynq.Client
	server      *asynq.Server
	logger      *zerolog.Logger
	authService AuthServiceInterface
	emailClient *email.Client
}

type AuthServiceInterface interface {
	GetUserEmail(ctx context.Context, userID string) (string, error)
}
```

`AuthServiceInterface` بدالة واحدة `GetUserEmail`. التعريف بواجهة لا بنوع محدّد يعني أن تبديل مزوّد المصادقة لا يمسّ كود المهام: يكفي أن يوفّر النوع الجديد الدالة نفسها.

## References (المراجع)

- [فيديو الفصل: مهمة بريد التذكير](https://www.youtube.com/watch?v=ANSO2Y9szJI&t=1980s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go الرسمي](https://go.dev/doc/)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Reminder email job» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
