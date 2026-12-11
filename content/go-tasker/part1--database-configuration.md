---
title: "Database configuration (إعداد قاعدة البيانات)"
lang: ar
source: "https://www.youtube.com/watch?v=dfcyJQEckYU&t=1163s"
---

## What remains after the keys (ما يتبقّى بعد المفاتيح)

بعد مفاتيح المصادقة والبريد والمراقبة والتخزين، يبقى أكبر قسم في ملف البيئة: قاعدة البيانات. المشروع يستخدم قاعدة بيانات علائقية، ويتصل بها عبر حزمة Go معروفة، وتُبنى سلسلة الاتصال من قيم البيئة لا من نصّ ثابت.

## Building the connection string (بناء سلسلة الاتصال)

لاحظ في الشيفرة أنّ كلمة المرور تُرمَّز قبل وضعها في السلسلة. هذا سطر صغير يمنع خطأً مزعجًا: كلمة مرور فيها رموز خاصة تُفسد السلسلة إن لم تُرمَّز، فيظهر الخطأ كأنّه خطأ شبكة أو اسم مستخدم، ويضيع وقت طويل في البحث عن سببه:

```go
	hostPort := net.JoinHostPort(cfg.Database.Host, strconv.Itoa(cfg.Database.Port))

	// URL-encode the password
	encodedPassword := url.QueryEscape(cfg.Database.Password)
	dsn := fmt.Sprintf("postgres://%s:%s@%s/%s?sslmode=%s",
		cfg.Database.User,
		encodedPassword,
		hostPort,
		cfg.Database.Name,
		cfg.Database.SSLMode,
	)
```

## The database and the cache (قاعدة البيانات والذاكرة المؤقتة)

في التطوير يعمل كلٌّ منهما على الجهاز نفسه: قاعدة البيانات على منفذها المعتاد، والذاكرة المؤقتة على عنوان محلّي. وفي الإنتاج يُستبدل العنوانان بعنوان خدمة مُدارة. لا يتغيّر في الشيفرة سطر واحد، لأنّ كل شيء يُقرأ من البيئة.

والمؤلف في الفيديو يشغّل خدمتيه على خادم منزلي منفصل، فيبدّل اسم المضيف فقط. هذا التفصيل مفيد: هو يبيّن أنّ الحدّ الفاصل ليس بين تطوير وإنتاج، بل بين قيمة تُقرأ وقيمة مكتوبة في الشيفرة.

## Connection health (صحة الاتصال)

آخر ما يُضبط في الملف هو فحوص الصحة: هل تُشغَّل، وبأي فاصل، وما المهلة، وأي الموارد تُفحص:

```env
TASKER_OBSERVABILITY.HEALTH_CHECKS.ENABLED="true"
TASKER_OBSERVABILITY.HEALTH_CHECKS.INTERVAL="30s"
TASKER_OBSERVABILITY.HEALTH_CHECKS.TIMEOUT="5s"
TASKER_OBSERVABILITY.HEALTH_CHECKS.CHECKS="database,redis"
```

مهلة الفحص هنا خمس ثوانٍ، والفاصل ثلاثون. وهذان الرقمان يحدّدان سلوك الخدمة عند تعطّل قاعدة البيانات: الفحص يفشل بعد خمس ثوانٍ لا بعد دقيقة، ويُعاد كل نصف دقيقة.

## The next error: the database does not exist (الخطأ التالي: قاعدة البيانات غير موجودة)

بعد ضبط كل المتغيّرات يعمل الخادم ويحاول الاتصال، فيفشل لأنّ قاعدة البيانات المطلوبة لم تُنشأ بعد. الحلّ ليس في الشيفرة: تُنشأ القاعدة من أداة إدارة قاعدة البيانات، ثم يعمل الاتصال. ولهذا يظهر في سجلّ الخادم بعد ذلك ثلاثة أسطر: اتصال قاعدة البيانات، ثم بدء خادم المهام الخلفية، ثم بدء الخادم على منفذه.

## References (المراجع)

- [فيديو الفصل: إعداد قاعدة البيانات](https://www.youtube.com/watch?v=dfcyJQEckYU&t=1163s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go: قاعدة البيانات](https://go.dev/doc/database/)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Database configuration» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
