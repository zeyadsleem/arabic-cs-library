---
title: "Error handling and project structure (معالجة الأخطاء وبنية المشروع)"
lang: ar
source: "https://www.youtube.com/watch?v=wqL6h5n0tq0&t=2609s"
---

## Error handling: the declared price (معالجة الأخطاء: الثمن المعلن)

أكثر ما يُنتقد في Go هو إسهاب معالجة الأخطاء. في لغات `try/catch` ترمي الخطأ ويُلتقط في مكان ما أعلى، وإن لم يُلتقط فسيتصاعد حتى يُسقط البرنامج. أما في Go فستكتب هذا النمط ألف مرة:

```go
user, err := h.repo.FindByID(ctx, id)
if err != nil {
	return nil, fmt.Errorf("find user %s: %w", id, err)
}
```

الانتقاد عادل: النمط مطوّل. والفيديو لا يدافع عنه بالشرح، بل يقول ما يقوله كل من عمل باللغة: تقبّله، لأنه في مصلحتك، ولأن اللغة لن تسمح لك بتجاهله. وبعد وقت كافٍ ستفهم لماذا هو أفضل: كل موضع يمكن أن يفشل فيه الخطأ مكتوب أمامك، ولا يوجد خطأ يتصاعد بصمت ثم يظهر في مكان لا علاقة له بسببه.

والقيمة العملية التي تُستخرج من النمط مباشرة:

- أضف سياقًا حين تُمرّر الخطأ: `fmt.Errorf("...: %w", err)`، ولا تُعِد الخطأ عاريًا.
- لا تُسجّل الخطأ وتُعيده في الوقت نفسه؛ اختر أحدهما في كل طبقة.
- الأخطاء المتوقّعة تُعاد كقيمة، والبرمجية فقط تُرفع بـ `panic`.

## Project structure: two weeks of searching with no answer (بنية المشروع: أسبوعان من البحث بلا نتيجة)

هذه العقبة الثانية، وقد كلّفت الفيديو أسبوعين من البحث قبل أن يبدأ. السؤال «ما أفضل بنية مشروع Go؟» بلا جواب واحد، والبحث فيه يُنتج قوائم متعارضة.

البداية العملية موجودة في مستودع `golang-standards/project-layout`، وهي بنية صغيرة:

```text
myapp/
  cmd/
    server/
      main.go
  internal/
    user/
    order/
  pkg/
    httperr/
  api/
  web/
  configs/
  scripts/
```

والقاعدة التي تفصل المجلدات:

- **`cmd/`**: نقطة الدخول. ملف `main.go` يبني الاعتماديات ويشغّل الخادم، ولا منطق عمل فيه.
- **`internal/`**: كل منطق تطبيقك. لا يستطيع أي كود خارج المستودع استيراده، وهذا حماية لا قيد.
- **`pkg/`**: ما يمكن نسخه إلى مشروع آخر بلا تعديل، مثل حزمة أخطاء HTTP أو حزمة تحقق.
- **`api/` و`web/` و`configs/` و`scripts/`**: مواصفات OpenAPI، والقوالب والأصول الثابتة، والإعدادات، وسكربتات البناء.

## Why the flat structure (لماذا البنية المسطّحة)

أهم سبب لتفضيل بنية بسيطة ومسطّحة هو الاعتماديات الدائرية. من يبدأ في Go ويخترع بنية عميقة يلتقي سريعًا بخطأ ترجمة يقول إن حزمتين تستوردان بعضهما. البنية المسطّحة القائمة على نطاقات العمل (`internal/user`، `internal/order`) تجعل اتجاه الاعتماد واضحًا: الطبقة الأعلى تستورد الأدنى، ولا العكس.

وفي مشروع القالب الذي نبنيه في هذا الكورس ستجد هذا الشكل بالضبط:

```text
cmd/api/main.go
internal/config
internal/database
internal/user
static/openapi.json
templates/
```

## What not to do (ما لا يجب فعله)

لا تبحث عن «البنية الصحيحة» قبل أن تكتب أول سطر. اقرأ مستودعات مفتوحة المصدر وتعلّم منها، لكن اعلم أن تلك المشاريع مرّت بسنوات وترحيلات كثيرة، ولا سبيل لمعرفة سبب كل ملف في مكانه. ابحث عن القاسم المشترك، طبّقه، وابدأ. البنية تُعدّل لاحقًا بسهولة؛ الوقت الذي ينفد في البحث عنها لا يعود.

![لقطة من الفيديو: معالجة الأخطاء وبنية المشروع](/images/go-production/errors-and-structure.webp)

## References (المراجع)

- الفيديو: [Why Learning Go Feels Slow?](https://www.youtube.com/watch?v=wqL6h5n0tq0&t=1381s) — قسمَا «Error handling» و«Project structure»
- [golang-standards/project-layout](https://github.com/golang-standards/project-layout)
- [Go: Organizing a Go module](https://go.dev/doc/modules/layout)
- [Working with Errors in Go 1.13](https://go.dev/blog/go1.13-errors) — `%w` و`errors.Is/As`
