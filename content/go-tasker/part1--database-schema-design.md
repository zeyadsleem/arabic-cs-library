---
title: "Database schema design (تصميم مخطط قاعدة البيانات)"
lang: ar
source: "https://www.youtube.com/watch?v=dfcyJQEckYU&t=1546s"
---

## From the feature list to the tables (من قائمة الميزات إلى الجداول)

قبل كتابة أي شيفرة Go نكتب المخطّط. الترتيب هنا مقصود: المخطّط يحدّد ما يمكن أن تفعله الشيفرة، وإصلاح المخطّط بعد بناء الطبقات يعني إعادة كتابة استعلامات كاملة. الفصل كلّه في ملفَّي ترحيل: الأول يهيّئ دالتين مساعدتين، والثاني ينشئ الجداول والفهارس والمُشغِّلات.

## The first migration: two functions written once (الترحيل الأول: دالتان تُكتبان مرّة)

المشروع لا يكتب ترحيلات نزول، بل ترحيلات صعود فقط. والملف الأول لا ينشئ جدولًا، بل دالتين تُستخدمان لاحقًا في كل جدول:

- **دالة تحويل الأسماء إلى حالة الجمل**: قاعدة البيانات تخزّن الأسماء بحروف صغيرة وفاصل سفلي، بينما الواجهة البرمجية ترسلها بحالة الجمل. الدالة تحوّل صفًّا كاملًا عند القراءة، فلا تتكرّر التحويلات في الشيفرة.
- **دالة تُحدِّث وقت التعديل تلقائيًّا**: كل جدول فيه حقل لوقت آخر تعديل، والمُشغِّل يضبطه عند كل تحديث. الفائدة أنّ نسيان تحديثه في الشيفرة لم يعد ممكنًا.

## The first table: categories (الجدول الأول: التصنيفات)

نبدأ بالتصنيفات لأنّ المهام ستشير إليها، فلا يمكن إنشاء جدول يشير إلى جدول غير موجود:

```sql
CREATE TABLE todo_categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    
    user_id TEXT NOT NULL,
    name TEXT NOT NULL,
    color TEXT DEFAULT '#6b7280',
    description TEXT
);

CREATE INDEX idx_todo_categories_user_id ON todo_categories(user_id);
CREATE UNIQUE INDEX todo_categories_unique_name ON todo_categories(user_id, name);

CREATE TRIGGER set_updated_at_todo_categories
    BEFORE UPDATE ON todo_categories
    FOR EACH ROW
    EXECUTE FUNCTION trigger_set_updated_at();

CREATE TABLE todos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    
    user_id TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    status TEXT NOT NULL DEFAULT 'draft',
    priority TEXT NOT NULL DEFAULT 'medium',
    due_date TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    parent_todo_id UUID REFERENCES todos,
    category_id UUID REFERENCES todo_categories ON DELETE SET NULL,
    metadata JSONB,
    sort_order SERIAL
);

CREATE INDEX idx_todos_user_id ON todos(user_id);
CREATE INDEX idx_todos_category_id ON todos(category_id);
CREATE INDEX idx_todos_parent_todo_id ON todos(parent_todo_id);
CREATE INDEX idx_todos_status ON todos(status);
CREATE INDEX idx_todos_priority ON todos(priority);
CREATE INDEX idx_todos_due_date ON todos(due_date);

CREATE TRIGGER set_updated_at_todos
    BEFORE UPDATE ON todos
    FOR EACH ROW
    EXECUTE FUNCTION trigger_set_updated_at();

CREATE TABLE todo_comments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP(3) WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP(3) WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    
    todo_id UUID NOT NULL REFERENCES todos ON DELETE CASCADE,
    user_id TEXT NOT NULL,
    content TEXT NOT NULL
);

CREATE INDEX idx_todo_comments_todo_id ON todo_comments(todo_id);
CREATE INDEX idx_todo_comments_user_id ON todo_comments(user_id);

CREATE TRIGGER set_updated_at_todo_comments
    BEFORE UPDATE ON todo_comments
    FOR EACH ROW
    EXECUTE FUNCTION trigger_set_updated_at();

-- Constraints
ALTER TABLE todos 
ADD CONSTRAINT no_self_parent 
CHECK (id != parent_todo_id);

-- Index for hierarchical queries
CREATE INDEX idx_todos_hierarchy ON todos(parent_todo_id, sort_order);

-- Composite index for user todos with status and priority
CREATE INDEX idx_todos_user_status_priority ON todos(user_id, status, priority);
```

لاحظ ثلاثة قرارات في هذا الجدول. الأول أنّ لكل مستخدم تصنيفاته الخاصة، ولهذا الفهرس الفريد على الاثنين معًا: اسم التصنيف فريد داخل حساب صاحبه لا في النظام كلّه. والثاني أنّ اللون له قيمة افتراضية، فلا يُشترط إرساله. والثالث أنّ المُشغِّل مربوط بالجدول، فمن الآن كل تعديل يحدّث وقت التعديل تلقائيًّا.

## The second table: tasks (الجدول الثاني: المهام)

```sql
CREATE TABLE todos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    
    user_id TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    status TEXT NOT NULL DEFAULT 'draft',
    priority TEXT NOT NULL DEFAULT 'medium',
    due_date TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    parent_todo_id UUID REFERENCES todos,
    category_id UUID REFERENCES todo_categories ON DELETE SET NULL,
    metadata JSONB,
    sort_order SERIAL
);
```

هنا تظهر القرارات التي ستحكم كل الشيفرة بعده: المهمة قد تكون تابعة لمهمة أخرى (حقل الأب يشير إلى الجدول نفسه)، وقد تكون بلا تصنيف (المرجع يُفرَّغ عند حذف التصنيف بدل أن تُحذف المهمة)، والحالة والأولوية نصّان بقيمة افتراضية، ووقت الإنجاز منفصل عن وقت الاستحقاق. والفهارس موضوعة على الأعمدة التي ستُستعلم فعلًا: المستخدم، والتصنيف، والأب، والحالة، والأولوية، وتاريخ الاستحقاق.

![محرّر الشيفرة وفيه ملف الترحيل الثاني: أوّل جدول في الملف هو جدول التصنيفات، وفيه المعرّف ووقت الإنشاء ووقت التعديل ومعرّف المستخدم والاسم واللون والوصف](/images/go-tasker/part1--database-schema-design--migration-sql.webp)

## Applying the migrations (تطبيق الترحيلات)

تُطبَّق الترحيلات بأداة سطر أوامر تُدار من الملف نفسه، وتحتاج سلسلة اتصال بقاعدة البيانات في متغيّر بيئة. وبعد التطبيق يظهر في قاعدة البيانات جدول يعرف رقم الترحيل الحالي، وبه تعرف الأداة ما يجب أن تطبّقه في المرة القادمة. وهذه هي الفكرة كلّها: الحالة محفوظة في قاعدة البيانات، لا في ذاكرة أحد.

## References (المراجع)

- [فيديو الفصل: تصميم مخطط قاعدة البيانات](https://www.youtube.com/watch?v=dfcyJQEckYU&t=1546s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go: الوصول إلى قواعد البيانات](https://go.dev/doc/database/)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Database schema design» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
