---
title: "OpenAPI and Docs Generation (OpenAPI وتوليد التوثيق)"
lang: ar
source: "https://www.youtube.com/watch?v=wqL6h5n0tq0&t=0s"
---

## The first obstacle (العقبة الأولى)

هذا الدرس يبدأ من ملاحظة عن العقبات الذهنية التي تُبطئ من يبدأ Go، لا من قواعد اللغة. والعقبة الأولى هي توثيق الـ API.

كل مهندس باك-إند يعمل مع OpenAPI (المعروف أيضًا بـ Swagger): ملف يصف المسارات والمدخلات والمخرجات، ويُستخدم لتوليد التوثيق، وتوليد مكتبات العميل، والتحقق من الطلبات. وفي بيئات TypeScript وPython (ومعها FastAPI) يبدأ هذا الملف من الشيفرة نفسها: تكتب المخطط مرة في مكان واحد، فيتولّد منه كل شيء.

## The problem in Go (المشكلة في Go)

معظم مشاريع Go الشهيرة ما زالت تعتمد على التوثيق المكتوب في تعليقات فوق كل معالج:

```go
// @Summary      Create user
// @Tags         users
// @Accept       json
// @Produce      json
// @Success      201  {object}  User
// @Router       /users [post]
func createUser(c echo.Context) error { ... }
```

هذا يعمل، لكنه هشّ. التعليق ينفصل عن الشيفرة بسهولة، ويُنسى عند تغيير الحقل، ويضيع في تعارض الدمج، ويملأ الملف تعليقات لا يقرأها أحد. والفيديو يروي أنه بسبب هذه النقطة تحديدًا توقّف عن تعلّم Go أسابيع في بدايته.

## The fix: one schema in one repository (حلّه: مخطط واحد في مستودع واحد)

الطريقة التي وصل إليها تعتمد على مستودع أحادي (monorepo):

- **`backend/`**: شيفرة Go، وفيها البنى (models) التي تقابل جداول قاعدة البيانات.
- **`packages/zod/`**: مخططات Zod بالـ TypeScript، تصف الشكل نفسه.
- **`packages/openapi/`**: عقود ts-rest: لكل مسار ملخّصه ووصفه ومدخلاته ومخرجاته.

ثم سكربت توليد يقرأ العقود، ويتحقق من الحالات الحدّية، ويُخرج `openapi.json`، ويضع نسخة منه في `backend/static/`.

والثمن معلن: تكتب البنية مرتين، مرة في Go ومرة في Zod. والمقابل أن المخطط صار مصدرًا واحدًا يُستخدم في التحقق على الخادم، وفي توليد مكتبة العميل، وفي التوثيق. والفيديو يعتبر الثمن مقبولًا لأنه يمنع الانفصال بين ما يقوله التوثيق وما تفعله الشيفرة.

## Serving the file from Go (تقديم الملف من Go)

على جهة Go يبقى العمل بسيطًا: مسار نظام (`/docs`) يقرأ قالب HTML صغيرًا، ويحمّل `openapi.json`، ويعرضه بواجهة Scalar عبر سكربت من CDN.

```go
func (h *Handler) Docs(c echo.Context) error {
	return c.File("static/openapi.html")
}
```

لا مكتبة توثيق في Go، ولا تعليقات، ولا وسوم. الملف يُولَّد في مكان آخر ويُقدَّم كما هو.

## Who this is for (لمن يصلح هذا)

الفيديو صريح: من يعمل في Go وحدها ولم يمسّ بيئة TypeScript سيجد هذا التصميم غريبًا وغير ضروري. والفكرة ليست أن هذا هو الحل الوحيد، بل أن مشكلة التوثيق في Go حقيقية، وأن من يجدها عائقًا أمام التقدّم يستحق أن يعرف أن حلًّا عمليًا موجود، ولو جاء من خارج عالم Go.

![لقطة من الفيديو: OpenAPI وتوليد التوثيق](/images/go-production/openapi.webp)

## References (المراجع)

- الفيديو: [Why Learning Go Feels Slow?](https://www.youtube.com/watch?v=wqL6h5n0tq0&t=114s) — قسمَا «Introduction» و«OpenAPI and doc generation»
- [OpenAPI Specification](https://spec.openapis.org/oas/latest.html) و[Scalar](https://scalar.com/)
- [ts-rest](https://ts-rest.com/) و[Zod](https://zod.dev/)
- [swaggo/swag](https://github.com/swaggo/swag) — النمط التعليقي الشائع في Go
- [Go: Managing dependencies](https://go.dev/doc/modules/managing-dependencies) — تنظيم المستودع متعدد الحزم
