---
title: "Introduction to the deployment (نظرة عامة على الجزء الرابع)"
lang: ar
source: "https://www.youtube.com/watch?v=wdoIff5GjFc&t=0s"
---

![شريحة عنوان الجزء الرابع من الدورة: اختبارات التكامل والنشر، ومعها شعارات الأدوات المستخدمة: Redis وNew Relic وClerk وSevalla وPostgres وResend](/images/go-tasker/part4--index--part-four-slide.webp)

## The last part (آخر جزء)

الأجزاء الثلاثة السابقة بنت الخدمة: قاعدة بيانات ونماذج، ثم مستودعات وخدمات ومعالجات وعقد OpenAPI، ثم مرفقات وبريدًا وطابورًا ومهامّ مجدولة. هذا الجزء يجيب عن السؤال الذي يقرّر هل المشروع جاهز فعلًا: هل يعمل؟ وهل يعمل على الإنترنت؟

أربعة أشياء فيه:

1. **الاختبارات التكاملية:** قاعدة بيانات حقيقية في حاوية، ومستودع يُختبر باستعلاماته الفعلية.
2. **الواجهة الأمامية:** تشغيلها، واستعراض ما بُني على هذه الواجهة البرمجية، ولماذا يغيّر عقد TS-REST شكل الكود في العميل.
3. **النشر:** إعدادات الإنتاج، ونشر الخلفية والواجهة وقاعدة البيانات و Redis على منصّة واحدة.
4. **التحقّق بعد النشر:** هل تعمل النقاط؟ وهل تعمل المهامّ المجدولة في الإنتاج؟ وما الذي تقوله المراقبة؟

## The development loop (حلقة التطوير)

الأوامر التي يُدار بها المشروع مجموعة في ملف واحد:

```yaml
  run:
    desc: run the cmd/tasker application
    cmds:
    - go run ./cmd/tasker

  migrations:new:
    desc: create a new database migration
    vars:
      NAME: '{{.name | default ""}}'
    cmds:
    - |
      if [ -z "{{.NAME}}" ]; then
        echo "Error: name parameter is required"
        echo "Usage: task migrations:new name=migration_name"
        exit 1
      fi
    - echo 'Creating migration file for {{.NAME}}...'
    - tern new -m ./internal/database/migrations {{.NAME}}

  migrations:up:
    desc: apply all up database migrations
    deps: [ confirm ]
    cmds:
    - echo 'Running up migrations...'
    - tern migrate -m ./internal/database/migrations --conn-string {{.TASKER_DB_DSN}}
```

`task run` يشغّل الخادم، و`task migrations:new name=...` يُنشئ ترحيلة، و`task migrations:up` يطبّقها بسلسلة الاتصال من متغيّر البيئة. الفائدة أنّ ما يجب أن يعرفه القادم الجديد هو أمر واحد: `task --list-all`. لا حفظ أوامر طويلة ولا اختلاف بين جهاز وجهاز.

## References (المراجع)

- [فيديو الفصل: نظرة عامة على الجزء الرابع](https://www.youtube.com/watch?v=wdoIff5GjFc&t=0s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go الرسمي](https://go.dev/doc/)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Introduction to the deployment» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
