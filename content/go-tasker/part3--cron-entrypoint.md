---
title: "Cron entrypoint and registry (سطر الأوامر وسجلّ المهام)"
lang: ar
source: "https://www.youtube.com/watch?v=ANSO2Y9szJI&t=3360s"
---

## The log (السجلّ)

```go
func NewJobRegistry() *JobRegistry {
	registry := &JobRegistry{
		jobs: make(map[string]Job),
	}

	registry.Register(&DueDateRemindersJob{})
	registry.Register(&OverdueNotificationsJob{})
	registry.Register(&WeeklyReportsJob{})
	registry.Register(&AutoArchiveJob{})

	return registry
}
```

بنية واحدة تحمل كل المهام في خريطة بالاسم، ودالة إنشاء تسجّل الأربع. ثم `Get` بالاسم و`List` للأسماء و`Help` لوصف كل مهمة.

## Why a log and not conditions? (لماذا سجلّ لا شروط؟)

بدون السجل، كان تشغيل مهمة يعني كتلة `switch` على اسم، وسطرًا جديدًا في مكانين عند إضافة مهمة. بالسجل، إضافة مهمة سطر واحد في دالة الإنشاء، وكل شيء آخر (الأوامر، والمساعدة، والتشغيل) يعمل بها تلقائيًا.

## The command line (سطر الأوامر)

```go
func main() {
	rootCmd := &cobra.Command{
		Use:   "cron",
		Short: "Tasker Cron Job Runner",
		Long:  "Tasker Cron Job Runner - Execute scheduled jobs for the Tasker task management system",
	}

	// List command
	listCmd := &cobra.Command{
		Use:   "list",
		Short: "List available cron jobs",
		Run: func(cmd *cobra.Command, args []string) {
			registry := cron.NewJobRegistry()
			fmt.Print(registry.Help())
		},
	}
	rootCmd.AddCommand(listCmd)

	// Create subcommands for each job
	registry := cron.NewJobRegistry()
	for _, jobName := range registry.List() {
		job, _ := registry.Get(jobName)
		// Capture jobName in closure
		name := jobName
		jobCmd := &cobra.Command{
			Use:   job.Name(),
			Short: job.Description(),
			RunE: func(cmd *cobra.Command, args []string) error {
				return runJob(name)
			},
		}
		rootCmd.AddCommand(jobCmd)
	}

	if err := rootCmd.Execute(); err != nil {
		os.Exit(1)
	}
}
```

هذا الملف يبني أداة سطر أوامر بـ Cobra: أمر `list` يطبع المهام المتاحة، وأمر لكل مهمة باسمها.

السطر الذي يستحقّ التوقّف هو `for _, jobName := range registry.List()`: الأوامر تُبنى من السجل نفسه. أضف مهمة إلى السجل فتصير أمرًا في الأداة بلا لمس هذا الملف.

ولاحظ التعليق `// Capture jobName in closure`: متغيّر الحلقة في Go يتغيّر مع كل دورة، فلو أُغلق عليه مباشرةً لأشارت كل الأوامر إلى المهمة الأخيرة. لهذا تُنسخ القيمة إلى متغيّر جديد `name` قبل الإغلاق. هذا خطأ يقع كثيرًا، وأثره أن كل أمر يشغّل المهمة الخطأ.

## The invocation (الاستدعاء)

من سطر الأوامر: `cron list` يطبع المهام المتاحة، و`cron due-date-reminders` يشغّل مهمة واحدة. التشغيل من مُجدول خارجي، والمهمة تُنفّذ ثم تنتهي، ورمز الخروج يخبر المُجدول بالنتيجة.

## References (المراجع)

- [فيديو الفصل: سطر الأوامر وسجلّ المهام](https://www.youtube.com/watch?v=ANSO2Y9szJI&t=3360s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go الرسمي](https://go.dev/doc/)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Cron entrypoint and registry» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
