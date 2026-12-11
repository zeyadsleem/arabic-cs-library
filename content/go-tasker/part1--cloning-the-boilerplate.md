---
title: "Cloning the boilerplate (نسخ المشروع الأساسي (Boilerplate))"
lang: ar
source: "https://www.youtube.com/watch?v=dfcyJQEckYU&t=281s"
---

## Why start from a ready-made project? (لماذا نبدأ من مشروع جاهز؟)

المشروع الأساسي الذي بناه المؤلف في فيديو سابق ليس تطبيقًا، بل هيكل خدمة: خادم Go، وواجهة React، ومعهما ما يتكرّر في كل مشروع خلفي — التسجيل، والمراقبة، وإعدادات البيئة، واتصال قاعدة البيانات، وأدوات TypeScript المشتركة في حزم مستقلة. إعادة بناء هذا كل مرة تُهدر ساعات في ما لا علاقة له بمنطق العمل.

لهذا تُنفَّذ الدورة على نسخة منسوخة من ذلك المستودع، لا على مشروع جديد: كل ما نكتبه من الآن يُضاف إلى هيكل قائم يعمل، وكلّ خطأ نرتكبه يظهر في مكان معروف.

## Copying the project (نسخ المشروع)

الخطوة الأولى أمر نسخ واحد من صفحة المستودع على GitHub، ثم تسمية المشروع الجديد `tasker`، ثم فتح مجلّده في المحرّر. اسم المشروع هنا ليس تفصيلًا: سيتكرّر في أسماء الحزم، وفي متغيّرات البيئة، وفي مسار الأمر الذي يشغّل الخادم.

![شجرة مشروع tasker بعد نسخه وفتحه في المحرّر: مجلّد apps وفيه backend وfrontend، ومجلّد packages وفيه emails وopenapi وzod، وملف Taskfile.yml في جذر الخادم](/images/go-tasker/part1--cloning-the-boilerplate--cloned-tree.webp)

## What the command that starts the server does (ما يفعله الأمر الذي يشغّل الخادم)

المشروع يضع أوامر التطوير في ملف `Taskfile.yml` بدلًا من سكربتات متناثرة، وهذا مكسب عملي: الأمر واحد ومعروف، وتفاصيله مخفيّة في مكان واحد. أوّل مهمّة فيه تشغّل الخادم مباشرة من مجلّد الأوامر:

```yaml
  run:
    desc: run the cmd/tasker application
    cmds:
    - go run ./cmd/tasker
```

والمهمّة الثانية هي التي سنستخدمها كثيرًا في هذا الجزء: إنشاء ملف ترحيل جديد لقاعدة البيانات. لاحظ أنّها تمنع التنفيذ إن لم يُمرَّر اسم للترحيل، وتطبع طريقة الاستخدام بدلًا من إنشاء ملف بلا اسم:

```yaml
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
```

## The three shared packages (الحزم الثلاث المشتركة)

داخل مجلّد الحزم ثلاث حزم تعمل على TypeScript وتخدم الطرفين: `openapi` يولّد عقد الواجهة البرمجية من شيفرة الخادم، و`zod` يصدّر مخططات التحقّق المشتركة، و`emails` يبني قوالب البريد. الواجهة الأمامية تستهلك العقد نفسه، فتكون أنواعها مطابقة لما يرسله الخادم دون كتابة عناوين أو أنواع يدويًّا.

هذه الحزم لن نعدّلها كثيرًا في هذا الجزء، لكن معرفتها ضرورية: هي سبب وجود مجلّد الحزم أصلًا، وسبب أن تعديل عقد الواجهة يجب أن يمرّ من الخادم لا من الواجهة.

## References (المراجع)

- [فيديو الفصل: نسخ المشروع الأساسي](https://www.youtube.com/watch?v=dfcyJQEckYU&t=281s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go: تنظيم الشيفرة](https://go.dev/doc/code)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Cloning the boilerplate» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
