---
title: "Project overview (نظرة عامة على الجزء الثاني)"
lang: ar
source: "https://www.youtube.com/watch?v=KVEth4MlMLM&t=0s"
---

## Where do we start? (من أين نبدأ؟)

انتهى الجزء الأول عند الترحيلات (migrations) والنماذج: جداول قاعدة البيانات، وبنى Go التي تقابلها، وكائنات النقل (DTOs) التي تصف ما يدخل من العميل وما يخرج إليه. صار لدينا شكل البيانات، وبقيت الطريق التي تسلكها هذه البيانات داخل الخادم.

هذا الجزء يبني تلك الطريق طبقةً فوق طبقة:

1. **المستودعات (Repositories):** كل استعلام SQL يُكتب هنا، ولا شيء غيره. لا منطق عمل ولا تفاصيل HTTP.
2. **الخدمات (Services):** تجمع عدّة عمليات مستودع لتنفيذ قاعدة عمل واحدة، وتقرّر متى تُنشأ المهمة ومتى تُرفض.
3. **المعالجات (Handlers):** تتعامل مع دلالات HTTP: الرمز، والجسم، والأخطاء.
4. **المسارات (Routes):** تربط المسار بالمعالج.
5. **عقد OpenAPI ومخطّطات zod:** لتصبح الواجهة قابلة للاختبار في منصّة تفاعلية مثل Scalar.

## Why this order? (لماذا هذا الترتيب؟)

لأنّ كل طبقة تُختبر وتُقرأ وحدها. حين يقع خطأ في استعلام، تعرف أن مكانه المستودع؛ وحين يقع خطأ في قرار عمل، تعرف أنه الخدمة. ولو كُتب كل شيء في المعالج لاختلط الاثنان، وصار تصحيح أي خطأ بحثًا في دالة واحدة طويلة.

الطبقة الأولى التي نفتحها هي مجلّد `repository`، وفيه نضيف ملف المستودع الأوّل. وهذا المجلّد نفسه سيتكرّر بنفس الشكل مع كل مستودع جديد نضيفه لاحقًا، فما نتعلّمه هنا هو قالبٌ لا حالةٌ واحدة.

```go
package repository

import "github.com/sriniously/tasker/internal/server"

type Repositories struct {
	Todo     *TodoRepository
	Comment  *CommentRepository
	Category *CategoryRepository
}

func NewRepositories(s *server.Server) *Repositories {
	return &Repositories{
		Todo:     NewTodoRepository(s),
		Comment:  NewCommentRepository(s),
		Category: NewCategoryRepository(s),
	}
}
```

هذا الملف هو سجلّ المستودعات: بنية واحدة تحملها كلّها، ودالة إنشاء واحدة تُهيّئها. أي وحدة تحتاج مستودعًا تأخذ هذا السجلّ بدلًا من أن تستورد كل مستودع على حدة.

## References (المراجع)

- [فيديو الفصل: نظرة عامة على الجزء الثاني](https://www.youtube.com/watch?v=KVEth4MlMLM&t=0s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go الرسمي](https://go.dev/doc/)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Project overview» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
