---
title: "Deployment preparation (التهيئة للنشر)"
lang: ar
source: "https://www.youtube.com/watch?v=wdoIff5GjFc&t=1193s"
---

## The problem: one repository and two applications (المشكلة: مستودع واحد وتطبيقان)

منصّة الاستضافة تبني ما تجد: إن وجدت `package.json` بنت مشروع Node، وإن وجدت `go.mod` بنت مشروع Go. أما هنا فالمستودع يحتوي الاثنين معًا، وحزمًا مشتركة، وتطبيقين لهما مسارا بناء مختلفان. ولهذا تُكتب إعدادات البناء صراحةً.

## Background (الخلفية)

```text
[phases.setup]
nixPkgs = ['go']

[phases.install]
cmds = ['go mod download']

[phases.build]
cmds = [
    'go build -o tasker ./cmd/tasker',
    'go build -o cron ./cmd/cron'
]

[start]
cmd = './tasker'

[variables]
GO111MODULE = 'on'
CGO_ENABLED = '0'
```

المنصّة تستخدم Nixpacks خلف الستار، وهذا الملف يصف المراحل:

**`setup`** يثبّت Go.
**`install`** ينزّل الاعتماديات.
**`build`** يبني **اثنين**: `./cmd/tasker` للخادم و`./cmd/cron` للمهامّ المجدولة.
**`start`** يشغّل `./tasker`.
**`variables`** تثبّت `CGO_ENABLED=0`، فيخرج ملف تنفيذي واحد لا يعتمد على مكتبات النظام.

السطر الذي يستحقّ التوقّف هو بناء `cron`: هو ما يجعل المهامّ المجدولة ممكنة لاحقًا، لأنّ المنصّة ستشغّل الملف نفسه بأمر مختلف.

## The interface (الواجهة)

```text
[phases.setup]
nixPkgs = ['nodejs_22', 'bun']
aptPkgs = ['git']

[phases.install]
workDir = '/app'
cmds = [
    'bun install --frozen-lockfile',
    'bun run build --filter=@tasker/openapi --filter=@tasker/zod'
]

[phases.build]
workDir = '/app/apps/frontend'
cmds = ['bun run build']

[start]
cmd = 'cd /app/apps/frontend && bun run start -- -l ${PORT:-3000}'

[variables]
NODE_ENV = 'production'
```

هنا يظهر شكل المستودع: `workDir = '/app'`، ثم بناء الحزمتين المشتركتين **قبل** الواجهة (`--filter=@tasker/openapi --filter=@tasker/zod`)، ثم البناء داخل `apps/frontend`.

الترتيب ليس اختياريًا: الواجهة تستورد العقد والمخطّطات من الحزمتين، فبناؤها قبل بناء الحزمتين يفشل.

و`--frozen-lockfile` في `bun install` يمنع تحديث القفل أثناء النشر: نسخة الإنتاج تُبنى من الاعتماديات التي اختُبرت، لا من أحدث نسخة متاحة.

## References (المراجع)

- [فيديو الفصل: التهيئة للنشر](https://www.youtube.com/watch?v=wdoIff5GjFc&t=1193s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go الرسمي](https://go.dev/doc/)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Deployment preparation» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
