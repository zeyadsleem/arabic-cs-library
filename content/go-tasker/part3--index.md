---
title: "Attachments models and DTOs (نظرة عامة على الجزء الثالث)"
lang: ar
source: "https://www.youtube.com/watch?v=ANSO2Y9szJI&t=0s"
---

## What is left of the project (ما بقي من المشروع)

انتهى الجزء الثاني عند واجهة برمجية تعمل: مسارات، ومعالجات، وخدمات، ومستودعات، وعقد OpenAPI مُختبَر في Scalar. لكن تطبيق مهام بلا مرفقات وبلا تذكير ليس تطبيقًا إنتاجيًا بعد.

هذا الجزء يضيف ما يجعله كذلك:

1. **المرفقات:** جدول جديد، ورفع إلى تخزين متوافق مع S3، وتنزيل برابط موقّع مسبقًا، وحذف يفرّغ التخزين أيضًا.
2. **قوالب البريد:** قوالب React Email تُصيَّر إلى HTML.
3. **المهام في الخلفية:** طابور مهام وعمّال (workers) لتنفيذ ما لا يصحّ تنفيذه داخل الطلب.
4. **العمليات المجدولة (Cron):** تذكير بالمهام القريبة، وتقرير أسبوعي، وتنبيه بالمتأخرات.
5. **الاختبارات التكاملية:** قاعدة بيانات حقيقية داخل حاوية، واختبارات للمستودعات.

## Why a new table and not a column? (لماذا جدول جديد لا عمود؟)

المرفق كائن له معرّف واسم وحجم ونوع ومن رفعه ومفتاح التنزيل. مهمة واحدة قد تحمل عدّة مرفقات، فالتخزين في عمود واحد يعني نصًّا مفكوكًا يُعاد تحليله في كل قراءة. الجدول الجديد يحمل كل ذلك بأنواعه:

```sql
CREATE TABLE todo_attachments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP(3) WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP(3) WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    
    todo_id UUID NOT NULL REFERENCES todos ON DELETE CASCADE,
    name TEXT NOT NULL,
    uploaded_by TEXT NOT NULL,
    download_key TEXT NOT NULL,
    file_size BIGINT,
    mime_type TEXT
);

-- Indexes for todo_attachments
CREATE INDEX idx_todo_attachments_todo_id ON todo_attachments(todo_id);
CREATE INDEX idx_todo_attachments_uploaded_by ON todo_attachments(uploaded_by);

-- Updated at trigger for todo_attachments
CREATE TRIGGER set_updated_at_todo_attachments
    BEFORE UPDATE ON todo_attachments
    FOR EACH ROW
    EXECUTE FUNCTION trigger_set_updated_at();
```

لاحظ ثلاثة قرارات في هذه الترحيلة:

**`REFERENCES todos ON DELETE CASCADE`.** حذف المهمة يحذف مرفقاتها من قاعدة البيانات تلقائيًا. البديل (حذف يدوي في الكود) يعني صفوفًا يتيمة كلما نُسي مسار.

**`download_key` لا `url`.** يُخزَّن مفتاح الكائن في التخزين، لا رابطًا. الروابط الموقّعة تنتهي صلاحيتها، وتخزينها يعني روابط ميتة في قاعدة البيانات.

**فهارس على `todo_id` و`uploaded_by`.** كل قراءة تقريبًا تُرشَّح بأحدهما.

## The Go struct that matches the table (بنية Go التي تقابل الجدول)

```go
package todo

import (
	"github.com/google/uuid"
	"github.com/sriniously/tasker/internal/model"
)

type TodoAttachment struct {
	model.Base
	TodoID      uuid.UUID `json:"todoId" db:"todo_id"`
	Name        string    `json:"name" db:"name"`
	UploadedBy  string    `json:"uploadedBy" db:"uploaded_by"`
	DownloadKey string    `json:"downloadKey" db:"download_key"`
	FileSize    *int64    `json:"fileSize" db:"file_size"`
	MimeType    *string   `json:"mimeType" db:"mime_type"`
}
```

`model.Base` تحمل المعرّف وطوابع الوقت المشتركة بين الجداول، ووسوم `db` تربط الأعمدة بالحقول. و`FileSize *int64` و`MimeType *string` مؤشّران لأنّ العمودين يقبلان `NULL`: قد يصل ملف بلا نوع معروف.

## References (المراجع)

- [فيديو الفصل: نظرة عامة على الجزء الثالث](https://www.youtube.com/watch?v=ANSO2Y9szJI&t=0s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go الرسمي](https://go.dev/doc/)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Attachments models and DTOs» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
