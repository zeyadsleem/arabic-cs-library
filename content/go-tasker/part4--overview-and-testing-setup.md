---
title: "Overview and testing setup (الاختبارات التكاملية: الإعداد)"
lang: ar
source: "https://www.youtube.com/watch?v=wdoIff5GjFc&t=16s"
---

## What we test, and why (ما نختبره ولماذا)

الاختبارات هنا ليست للخدمة ولا للمعالجات، بل **للمستودع**: الطبقة التي تكتب SQL. وهي الطبقة التي لا يكشفها اختبار وهمي، لأنّ الخطأ فيها ليس في Go بل في الاستعلام نفسه: `WHERE` ناقص، أو `JOIN` يضاعف الصفوف، أو `NULL` لم يُتوقَّع.

## The first test (أول اختبار)

```go
package repository_test

import (
	"context"
	"fmt"
	"testing"
	"time"

	"github.com/google/uuid"
	"github.com/sriniously/tasker/internal/model/todo"
	"github.com/sriniously/tasker/internal/repository"
	testing_pkg "github.com/sriniously/tasker/internal/testing"
	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
)

func TestTodoRepository_CreateTodo(t *testing.T) {
	_, testServer, cleanup := testing_pkg.SetupTest(t)
	defer cleanup()

	ctx := context.Background()
```

ثلاثة أشياء في هذه الأسطر:

**الحزمة `repository_test` لا `repository`.** الاختبار من الخارج يرى ما يراه المستخدم من الحزمة، فلا يصل إلى دوال داخلية ولا يعتمد على تفاصيل تنفيذ.

**`testing_pkg.SetupTest(t)`** تعيد خادمًا مهيّأً متّصلًا بقاعدة بيانات حاوية، و`cleanup` يُنظّف بعده. كل اختبار يبدأ من حالة معروفة، فلا يتأثّر اختبار بما تركه سابقه.

**`require` و`assert`** مختلفتان في السلوك: `require.NoError` تُوقف الاختبار فورًا عند الفشل (لا معنى لمتابعة بقية التحقّقات بعد فشل الإنشاء)، و`assert.Equal` تسجّل الفشل وتكمل. الخلط بينهما يعطي تقارير مضلّلة.

## The first case (الحالة الأولى)

```go
	_, testServer, cleanup := testing_pkg.SetupTest(t)
	defer cleanup()

	ctx := context.Background()
	todoRepo := repository.NewTodoRepository(testServer)
```

هذه الأسطر الأربعة تفتح كل اختبار في الملف: خادم اختبار، وتنظيف مؤجّل، وسياق، ومستودع مبنيّ على ذلك الخادم. و`defer cleanup()` لا يُستدعى يدويًا في نهاية الدالة: لو فشل الاختبار في المنتصف أو توقّف بـ `require`، فإنّ `defer` يضمن التنظيف على كل مسار.

## References (المراجع)

- [فيديو الفصل: الاختبارات التكاملية: الإعداد](https://www.youtube.com/watch?v=wdoIff5GjFc&t=16s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go: إضافة اختبار](https://go.dev/doc/tutorial/add-a-test)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Overview and testing setup» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
