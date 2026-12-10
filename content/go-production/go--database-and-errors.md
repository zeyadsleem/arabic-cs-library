---
title: "الإعدادات وقاعدة البيانات والتسجيل"
lang: ar
source: "https://www.youtube.com/watch?v=E4CSP_KixPM&t=2850s"
---

## الإعدادات: ما يُفرَض وما يُختار

ملف الإعدادات في القالب يقرأ من متغيّرات البيئة عبر koanf، ويبني بنية واحدة تحتوي كل الأقسام: الخادم، وقاعدة البيانات، والتسجيل، والرصد.

والملاحظة الأدقّ في هذا الملف أن إعدادات الرصد **مؤشّر** لا قيمة:

```go
type Config struct {
	Env           string             `koanf:"env"`
	Server        ServerConfig       `koanf:"server"`
	Database      DatabaseConfig     `koanf:"database"`
	Observability *ObservabilityConfig `koanf:"observability"`
}
```

السبب أن هذه الإعدادات اختيارية، والمؤشّر يفرّق بين «لم تُمرَّر» (`nil`) و«مُرِّرت بقيمة صفرية». فإن لم تُمرَّر، يُنشأ هيكل افتراضي، ثم يُضبط اسم الخدمة من بيئة التشغيل، ثم تُطبَّق قواعد التحقق على الناتج. وهذا الجزء من المشروع يُكتب مرة ولا يُلمس بعدها.

## مجمّع الاتصالات

قبل الشيفرة، المبدأ: قاعدة البيانات خادم آخر، والاتصال بها يمرّ عبر TCP. فتح اتصال جديد لكل طلب يعني مصافحة جديدة في كل مرة. والمجمّع (pool) يحتفظ بعدد من الاتصالات مفتوحة ويعيد استخدامها، فيصبح التطبيق أسرع وأثقل الحمل.

```go
type Database struct {
	Pool   *pgxpool.Pool
	Logger zerolog.Logger
}

const pingTimeout = 10 * time.Second
```

حقلان فقط: المجمّع، ومسجّل لتوثيق ما يحدث عند الاتصال. و`pingTimeout` يمنع انتظارًا لا نهائيًا حين تكون قاعدة البيانات غير متاحة؛ بعد عشر ثوانٍ يُبلَّغ عن الخطأ بدل أن يتعلّق الطلب.

## التسجيل والرصد في ملف واحد

ملف التسجيل في القالب أكبر ملف، لأنه لا يخصّ التسجيل وحده: التسجيل والرصد والتتبّع تُبنى معًا.

```go
type LoggerService struct {
	nrApp newrelic.Application
}

func NewLoggerService(cfg *ObservabilityConfig) *LoggerService {
	service := &LoggerService{}
	if cfg == nil || cfg.LicenseKey == "" {
		return service
	}
	opts := []newrelic.ConfigOption{
		newrelic.ConfigAppName(cfg.ServiceName),
		newrelic.ConfigLicense(cfg.LicenseKey),
		newrelic.ConfigAppLogForwardingEnabled(true),
		newrelic.ConfigDistributedTracerEnabled(true),
	}
	app, err := newrelic.NewApplication(opts...)
	if err != nil {
		return service
	}
	service.nrApp = app
	return service
}
```

لاحظ ما يحدث عند غياب مفتاح الترخيص: تعود خدمة فارغة، ويعمل التطبيق بلا رصد. هذا هو السلوك الصحيح لتطوير محلي لا يحتاج منصة مدفوعة.

و`...` بعد الشريحة هي تفريغها: تُمرَّر عناصرها وسائطَ واحدًا واحدًا. و`Shutdown` على الخدمة تُستدعى من منطق الإغلاق اللطيف، فكل وحدة تُغلق نفسها بنفسها قبل أن تُغلق العملية.

## مسجّل التطبيق

```go
func newLogger(cfg *ObservabilityConfig, svc *LoggerService) zerolog.Logger {
	level := zerolog.DebugLevel
	if cfg.Env == "production" {
		level = zerolog.InfoLevel
	}
	var writer io.Writer
	if cfg.Env == "production" && cfg.LogFormat == "json" {
		writer = svc.App()
	} else {
		writer = zerolog.ConsoleWriter{Out: os.Stdout, TimeFormat: time.RFC3339}
	}
	return zerolog.New(writer).Level(level).With().Timestamp().
		Str("service", cfg.ServiceName).Str("env", cfg.Env).Logger()
}
```

في الإنتاج تُرسل السجلات بصيغة JSON إلى منصة الرصد. وفي التطوير تُطبع في الطرفية بصيغة مقروءة. والحقل `env` في كل سطر يجعل التمييز بين بيئتين ممكنًا في لوحة واحدة.

## مسجّل لقاعدة البيانات

قيمة عملية أكبر تأتي من مسجّل منفصل لمشغّل pgx: يُظهر الاستعلام المنفَّذ، ووسائطه، وزمن تنفيذه.

```go
FormatFieldValue: func(i any, value []byte) []byte {
	switch i {
	case zerolog.StringType:
		return []byte(truncate(string(value), 200))
	case zerolog.BytesType:
		var pretty bytes.Buffer
		_ = json.Indent(&pretty, value, "", "  ")
		return pretty.Bytes()
	}
	return value
}
```

الاقتطاع عند 200 حرف مقصود: استعلام بجُمَل ربط كثيرة يملأ الطرفية ويصبح غير مقروء. والوسائط تُنسَّق كـ JSON ليمكن قراءتها.

## الأخطاء والوسطاء

الخطأ في هذا القالب قيمة تحمل حالتها، لا نصًّا فقط:

```go
type Error struct {
	Status  int
	Code    string
	Message string
	Err     error
}

func (e *Error) Error() string { return e.Message }
func (e *Error) Unwrap() error { return e.Err }
```

والمعالج المركزي في Echo يحوّل هذا الخطأ إلى استجابة HTTP واحدة الشكل، فيصبح كل ردّ خطأ في التطبيق بالبنية نفسها:

```go
e.HTTPErrorHandler = func(err error, c echo.Context) {
	var appErr *Error
	if !errors.As(err, &appErr) {
		appErr = &Error{Status: http.StatusInternalServerError, Code: "internal", Message: "unexpected error"}
	}
	c.JSON(appErr.Status, map[string]string{"code": appErr.Code, "message": appErr.Message})
}
```

والفائدة أن المعالج لا يعرف شكل الخطأ ولا كيف يُعرض، ولا يعيد كتابة الاستجابة في كل موضع: يرمي خطأ دلاليًا، ويتولّى الوسيط الباقي.

## المراجع

- الفيديو: [Production grade Go from scratch: Database, logger and errors](https://www.youtube.com/watch?v=E4CSP_KixPM&t=1450s)
- [jackc/pgxpool](https://pkg.go.dev/github.com/jackc/pgx/v5/pgxpool) و[zerolog](https://github.com/rs/zerolog)
- [koanf](https://github.com/knadh/koanf) و[New Relic Go agent](https://github.com/newrelic/go-agent)
- [Go: Accessing relational databases](https://go.dev/doc/database/sql)
