---
title: "Environment configuration (إعداد متغيّرات البيئة)"
lang: ar
source: "https://www.youtube.com/watch?v=dfcyJQEckYU&t=643s"
---

## Why the server fails the first time (لماذا يفشل الخادم أول مرة؟)

عند تشغيل الخادم يطبع قائمة أخطاء تحقّق، لا خطأ واحدًا. السبب أنّ الإعدادات تُعرَّف في بنى Go موسومة بوسم `required`، فإذا غاب أي متغيّر مطلوب رفض الإعداد كلّه ولم يبدأ الخادم. هذا سلوك مقصود: خدمة تبدأ بلا إعدادات صحيحة تعمل بنصف طاقتها ثم تفشل في وقت أسوأ.

## What we need before the first run (ما نحتاجه قبل أول تشغيل)

قبل أن يبدأ الخادم يحتاج المشروع إلى حسابات خارجية: مزوّد مصادقة لمفاتيح المستخدمين، وخدمة بريد لإرسال الرسائل، وحساب مراقبة لاستقبال السجلّات، وتخزين كائنات للمرفقات. وأمّا قاعدة البيانات والذاكرة المؤقتة فتعمل محلّيًّا أثناء التطوير، ثم تُستبدل بخدمة مُدارة عند النشر.

## The shape of the variables file (شكل ملف المتغيّرات)

الملف النموذجي في المستودع يبيّن كل ما يحتاجه الخادم، والأسماء كلّها مسبوقة باسم المشروع حتى لا تتعارض مع متغيّرات خدمة أخرى على الخادم نفسه:

```env
TASKER_DATABASE.HOST="localhost"
TASKER_DATABASE.PORT="5432"
TASKER_DATABASE.USER="postgres"
TASKER_DATABASE.PASSWORD=""
TASKER_DATABASE.NAME="tasker"
TASKER_DATABASE.SSL_MODE="disable"
TASKER_DATABASE.MAX_OPEN_CONNS="25"
TASKER_DATABASE.MAX_IDLE_CONNS="25"
TASKER_DATABASE.CONN_MAX_LIFETIME="300"
TASKER_DATABASE.CONN_MAX_IDLE_TIME="300"

TASKER_AUTH.SECRET_KEY="secret"

TASKER_INTEGRATION.RESEND_API_KEY="resend_key"

TASKER_REDIS.ADDRESS="redis://localhost:6379"
TASKER_REDIS.PASSWORD=
```

وإلى جانب قاعدة البيانات، يضمّ الملف إعدادات الخادم (المنفذ والمهل الزمنية وأصل الواجهة المسموح به)، وإعدادات المراقبة، وقيم التخزين الكائني.

## Authentication keys (مفاتيح المصادقة)

يُنشأ تطبيق جديد عند مزوّد المصادقة باسم المشروع، ويُختار فيه ما يُسمح للمستخدمين باستخدامه للتسجيل، ثم يُعطى مفتاحان: مفتاح عام يوضع في الواجهة الأمامية، ومفتاح سرّي يوضع في الخادم فقط. الخلط بينهما خطأ أمني شائع: المفتاح السرّي لا يُكتب في ملف يصل إلى المتصفّح.

![صفحة إنشاء تطبيق المصادقة في لوحة المزوّد، وفيها اسم التطبيق وطرق الدخول المسموحة ومعاينة شاشة الدخول](/images/go-tasker/part1--environment-configuration--env.webp)

## What changes on deploy (ما يتغيّر عند النشر)

في التطوير تعمل قاعدة البيانات والذاكرة المؤقتة على الجهاز نفسه، وفي الإنتاج تُستبدل بعنوان خدمة مُدارة وكلمة مرور. ولهذا تُقرأ كل هذه القيم من البيئة لا من الشيفرة: الشيفرة نفسها تُنشر في الحالتين، والمتغيّرات وحدها تختلف.

## References (المراجع)

- [فيديو الفصل: إعداد متغيّرات البيئة](https://www.youtube.com/watch?v=dfcyJQEckYU&t=643s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go: متغيّرات البيئة](https://go.dev/doc/code)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Environment configuration» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
