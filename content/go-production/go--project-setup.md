---
title: "إعداد المستودع وبنية المجلدات"
lang: ar
source: "https://www.youtube.com/watch?v=E4CSP_KixPM&t=601s"
---

## من مجلد فارغ

يبدأ الإعداد بمجلد فارغ، ويُبنى في طبقتين: طبقة مستودع أحادي في الجذر، وطبقة وحدة Go في مجلد `backend`.

سبب المستودع الأحادي معلن من البداية: نريد استخدام أدوات من نظام TypeScript البيئي، وتحديدًا Zod وts-rest، لوصف عقود OpenAPI وتوليد عميل آمن الأنواع لواجهة أمامية لاحقًا. ولمّا كان الباك-إند والحزم والواجهة في مستودع واحد، صار من الممكن مشاركة المخططات بينها.

```text
go-boilerplate/
  package.json
  turbo.json
  .gitignore
  backend/
    cmd/go-boilerplate/main.go
    internal/
    migrations/
    static/
    .env.sample
    .golangci.yaml
    Taskfile.yml
    go.mod
  packages/
    zod/
    openapi/
```

## طبقة الجذر

```bash
npm init -y
bun add -d turbo typescript
```

في `package.json` يُضاف مفتاح `workspaces` ليشمل `packages/*` و`apps/*`. مع pnpm يكون الملف `pnpm-workspace.yaml` بدلًا من ذلك. والسكربتات في الجذر تمرّ على كل الحزم بأمر واحد: `turbo run lint`، `turbo run format`.

ثم `turbo.json` لتعريف المهام (بناء، تدقيق، تشغيل)، و`.gitignore` يستثني ما لا يُرفع، وأهمّه اسم الملف التنفيذي الذي يُنتجه البناء. والسبب عملي: مستودع باسم `go-boilerplate` سيُنتج ملفًا تنفيذيًا بالاسم نفسه، ودفعه إلى Git خطأ متكرّر.

## طبقة الـ backend

البنية تتبع `golang-standards/project-layout` في أغلبه:

- **`cmd/go-boilerplate/`**: مجلد باسم المشروع، وفيه `main.go`. الاسم يتبع اسم الملف التنفيذي.
- **`internal/`**: كل منطق التطبيق: التوجيه، والمعالجات، والخدمات، والمستودعات، وقاعدة البيانات، والإعدادات، والمسجّلات.
- **`migrations/`**: ملفات SQL للترحيلات.
- **`static/`**: ملفات ثابتة، ومنها `openapi.json`.
- **`.env`** و**`.env.sample`**: الأول لا يُرفع، والثاني يوثّق المتغيّرات لمن ينضم إلى المشروع.
- **`.golangci.yaml`**: إعداد التدقيق. التدقيق اختياري عمليًا، لكنه في قالب إنتاجي ضروري، ويمكن نسخ الإعداد الموصى به من التوثيق الرسمي بدل فهم كل خيار فيه.
- **`Taskfile.yml`**: بديل حديث لـ Make، بصيغة أخفّ.

## تهيئة وحدة Go

```bash
cd backend
go mod init github.com/<username>/go-boilerplate
```

يُشترط أن يبدأ اسم الوحدة بمسار مستودعك، لأن هذا الاسم هو ما سيستورده الآخرون ويستورده كودك الداخلي. الأمر يُنشئ `go.mod` بإصدار Go المثبّت، ومنه تُدار كل المكتبات.

## Taskfile: اختصار للأوامر

الهدف من `Taskfile.yml` أن يصبح تشغيل الخادم أمرًا واحدًا بدل سطر طويل:

```yaml
version: '3'

vars:
  DSN: '{{.GO_BOILERPLATE_DB_DSN | default "postgres://localhost:5432/app?sslmode=disable"}}'

tasks:
  run:
    desc: Start the API server
    cmds:
      - go run ./cmd/go-boilerplate

  migrations:new:
    desc: Create a new migration
    cmds:
      - tern new -m {{.CLI_ARGS}} ./migrations

  migrations:up:
    desc: Apply pending migrations
    cmds:
      - tern migrate --migrations ./migrations --conn-string {{.DSN}}
```

لاحظ `migrations:up`: أمره طويل، ويُنسى ترتيب وسائطه. ولهذا يُختصر، ولهذا أيضًا يُضاف تأكيد قبل تنفيذه، لأن تطبيق ترحيل خاطئ على قاعدة بيانات حقيقية لا رجعة فيه.

## ما يُثبَّت الآن وما يُؤجَّل

في هذه المرحلة لا شيفرة Go بعد. المستودع جاهز، والوحدة مهيّأة، والأوامر مختصرة. الحزم تُضاف عند الحاجة إليها في الدروس التالية، لا كلها في البداية، لأن كل حزمة تُضاف بلا سبب تصبح دَينًا تُدفعه في كل ترقية.

## المراجع

- الفيديو: [Production grade Go from scratch: Project setup](https://www.youtube.com/watch?v=E4CSP_KixPM&t=397s)
- [golang-standards/project-layout](https://github.com/golang-standards/project-layout)
- [Go: Organizing a Go module](https://go.dev/doc/modules/layout) و[Tutorial: Create a Go module](https://go.dev/doc/tutorial/create-module)
- [Task](https://taskfile.dev/) و[Turborepo](https://turborepo.com/docs)
