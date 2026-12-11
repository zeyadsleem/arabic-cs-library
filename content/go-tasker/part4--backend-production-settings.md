---
title: "Backend production settings (إعدادات الإنتاج في الخلفية)"
lang: ar
source: "https://www.youtube.com/watch?v=wdoIff5GjFc&t=1403s"
---

## All the settings in one struct (الإعدادات كلها في بنية واحدة)

```go
type Config struct {
	Primary       Primary              `koanf:"primary" validate:"required"`
	Server        ServerConfig         `koanf:"server" validate:"required"`
	Database      DatabaseConfig       `koanf:"database" validate:"required"`
	Auth          AuthConfig           `koanf:"auth" validate:"required"`
	Redis         RedisConfig          `koanf:"redis" validate:"required"`
	Integration   IntegrationConfig    `koanf:"integration" validate:"required"`
	Observability *ObservabilityConfig `koanf:"observability"`
	AWS           AWSConfig            `koanf:"aws" validate:"required"`
	Cron          *CronConfig          `koanf:"cron"`
}
```

هذه البنية هي عقد الإعداد: `Primary` للبيئة، و`Server` للمنافذ والمهل، و`Database` و`Redis`، و`Auth`، و`Integration`، و`Observability`، و`AWS`، و`Cron`. ووسم `validate:"required"` يعني أنّ الخادم يرفض الإقلاع إن نقص قسم كامل بدل أن يعمل بنصف إعداد.

## The difference between local and production (الفرق بين المحلي والإنتاج)

محليًا تُقرأ المتغيّرات مسطّحة: `DATABASE_HOST`، `DATABASE_PORT`. وفي المنصّة تصل مجموعةً تحت بادئة واحدة: كل ما يبدأ بـ `DATABASE_` يصل كخريطة واحدة، لا كمتغيّرات منفصلة. ولهذا تحتاج طبقة الإعداد خطوة إضافية تمرّ على الخريطة وتضع كل مفتاح في مكانه.

هذا نوع الفروق التي لا تظهر إلا عند النشر: الكود صحيح، والبيئة مختلفة. ولهذا يستحقّ النشر تحقّقًا مستقلًا لا مجرّد «البناء نجح».

## What must stay secret (ما يجب أن يبقى سرًّا)

مفتاح Clerk، وكلمة سرّ قاعدة البيانات، وبيانات اعتماد Redis، ومفتاحا S3. كلها متغيّرات بيئة في المنصّة لا قيمًا في المستودع. ولهذا أيضًا يعمل المشروع محليًا بملف `.env` لا يُرفع.

## References (المراجع)

- [فيديو الفصل: إعدادات الإنتاج في الخلفية](https://www.youtube.com/watch?v=wdoIff5GjFc&t=1403s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go الرسمي](https://go.dev/doc/)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Backend production settings» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
