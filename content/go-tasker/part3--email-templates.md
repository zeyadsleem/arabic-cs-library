---
title: "Email templates with React Email (قوالب البريد بـ React Email)"
lang: ar
source: "https://www.youtube.com/watch?v=ANSO2Y9szJI&t=1620s"
---

## The template as a component (القالب كمكوّن)

قوالب البريد في هذا المشروع مكتوبة بـ React Email، أي كمكوّنات React تُصيَّر إلى HTML يصلح للبريد. هذا هو رأس قالب التذكير:

```tsx
import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Text,
  Tailwind,
} from "@react-email/components";

interface DueDateReminderEmailProps {
  todoTitle: string;
  todoID: string;
  dueDate: string;
  daysUntilDue: string;
}

export const DueDateReminderEmail = ({
  todoTitle = "{{.TodoTitle}}",
  todoID = "{{.TodoID}}",
  dueDate = "{{.DueDate}}",
  daysUntilDue = "{{.DaysUntilDue}}",
}: DueDateReminderEmailProps) => {
```

ثلاثة أشياء تُقرأ من هنا:

**الخصائص** هي بيانات القالب: عنوان المهمة، ومعرّفها، وتاريخ الاستحقاق، وعدد الأيام الباقية. لا شيء يُقرأ من الشبكة داخل القالب، فالتصيير قابل للاختبار بلا خدمة.

**القيم الافتراضية** `{{.TodoTitle}}` وأخواتها ليست زينة: هذه هي العلامات التي يبحث عنها مُصيِّر Go ويستبدلها بالقيم الحقيقية. ولهذا يستطيع القالب الواحد أن يُصيَّر من الخادم بلا Node.js في وقت التشغيل.

**اللون يتغيّر بالمعطى**، `daysUntilDue <= 1` أحمر وإلا برتقالي. قرار العرض يُتّخذ في القالب لا في الخادم.

## From the template to the server (من القالب إلى الخادم)

القوالب تُصيَّر إلى ملفات HTML في مجلّد القوالب، والخادم يعرفها بالاسم:

```go
package email

type Template string

const (
	TemplateWelcome             Template = "welcome"
	TemplateDueDateReminder     Template = "due-date-reminder"
	TemplateOverdueNotification Template = "overdue-notification"
	TemplateWeeklyReport        Template = "weekly-report"
)
```

`Template` نوع نصّي لا `string` عادي: يمنع تمرير أي نصّ عشوائي إلى دالة الإرسال، ويجعل أسماء القوالب الأربعة قائمةً مغلقة يتحقّق منها المُصرِّف.

## Why ready-made HTML? (لماذا HTML جاهز؟)

تصيير البريد في وقت الإرسال يعني أن ينتظر المستخدم ثوانيَ إضافية، وأن يتحمّل الخادم تكلفة محرّك تصيير في كل رسالة. تصييره مرة واحدة عند البناء يجعل الإرسال قراءة ملف وإرساله.

## References (المراجع)

- [فيديو الفصل: قوالب البريد بـ React Email](https://www.youtube.com/watch?v=ANSO2Y9szJI&t=1620s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go الرسمي](https://go.dev/doc/)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Email templates with React Email» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
