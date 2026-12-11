---
title: "Configuration, Database and Logging (الإعدادات وقاعدة البيانات والتسجيل)"
lang: ar
source: "https://www.youtube.com/watch?v=E4CSP_KixPM&t=2850s"
---

## Configuration: what is imposed and what is chosen (الإعدادات: ما يُفرَض وما يُختار)

ملف الإعدادات في القالب يقرأ من متغيّرات البيئة عبر koanf، ويبني بنية واحدة تحتوي كل الأقسام: الخادم، وقاعدة البيانات، والتسجيل، والرصد.

والملاحظة الأدقّ في هذا الملف أن إعدادات الرصد **مؤشّر** لا قيمة:

```go
type Config struct {
	Primary       Primary              `koanf:"primary" validate:"required"`
	Server        ServerConfig         `koanf:"server" validate:"required"`
	Database      DatabaseConfig       `koanf:"database" validate:"required"`
	Auth          AuthConfig           `koanf:"auth" validate:"required"`
	Redis         RedisConfig          `koanf:"redis" validate:"required"`
	Integration   IntegrationConfig    `koanf:"integration" validate:"required"`
	Observability *ObservabilityConfig `koanf:"observability"`
}
```

السبب أن هذه الإعدادات اختيارية، والمؤشّر يفرّق بين «لم تُمرَّر» (`nil`) و«مُرِّرت بقيمة صفرية». فإن لم تُمرَّر، يُنشأ هيكل افتراضي، ثم يُضبط اسم الخدمة من بيئة التشغيل، ثم تُطبَّق قواعد التحقق على الناتج. وهذا الجزء من المشروع يُكتب مرة ولا يُلمس بعدها.

## The connection pool (مجمّع الاتصالات)

قبل الشيفرة، المبدأ: قاعدة البيانات خادم آخر، والاتصال بها يمرّ عبر TCP. فتح اتصال جديد لكل طلب يعني مصافحة جديدة في كل مرة. والمجمّع (pool) يحتفظ بعدد من الاتصالات مفتوحة ويعيد استخدامها، فيصبح التطبيق أسرع وأثقل الحمل.

```go
type Database struct {
	Pool *pgxpool.Pool
	log  *zerolog.Logger
}

const DatabasePingTimeout = 10
```

حقلان فقط: المجمّع، ومسجّل غير مُصدَّر (`log`) لتوثيق ما يحدث عند الاتصال. و`DatabasePingTimeout` ثابت بالثواني يمنع انتظارًا لا نهائيًا حين تكون قاعدة البيانات غير متاحة؛ بعد عشر ثوانٍ يُبلَّغ عن الخطأ بدل أن يتعلّق الطلب.

## Logging and observability in one file (التسجيل والرصد في ملف واحد)

ملف التسجيل في القالب أكبر ملف، لأنه لا يخصّ التسجيل وحده: التسجيل والرصد والتتبّع تُبنى معًا.

```go
type LoggerService struct {
	nrApp *newrelic.Application
}

func NewLoggerService(cfg *config.ObservabilityConfig) *LoggerService {
	service := &LoggerService{}

	if cfg.NewRelic.LicenseKey == "" {
		return service
	}

	var configOptions []newrelic.ConfigOption
	configOptions = append(configOptions,
		newrelic.ConfigAppName(cfg.ServiceName),
		newrelic.ConfigLicense(cfg.NewRelic.LicenseKey),
		newrelic.ConfigAppLogForwardingEnabled(cfg.NewRelic.AppLogForwardingEnabled),
		newrelic.ConfigDistributedTracerEnabled(cfg.NewRelic.DistributedTracingEnabled),
	)

	app, err := newrelic.NewApplication(configOptions...)
	if err != nil {
		return service
	}

	service.nrApp = app
	return service
}
```

لاحظ ما يحدث عند غياب مفتاح الترخيص: تعود خدمة فارغة، ويعمل التطبيق بلا رصد. هذا هو السلوك الصحيح لتطوير محلي لا يحتاج منصة مدفوعة.

و`...` بعد الشريحة هي تفريغها: تُمرَّر عناصرها وسائطَ واحدًا واحدًا. و`Shutdown` على الخدمة تُستدعى من منطق الإغلاق اللطيف، فكل وحدة تُغلق نفسها بنفسها قبل أن تُغلق العملية.

## The application logger (مسجّل التطبيق)

```go
func NewLoggerWithService(cfg *config.ObservabilityConfig, loggerService *LoggerService) zerolog.Logger {
	level := cfg.GetLogLevel()

	var logLevel zerolog.Level
	switch level {
	case "debug":
		logLevel = zerolog.DebugLevel
	case "info":
		logLevel = zerolog.InfoLevel
	case "warn":
		logLevel = zerolog.WarnLevel
	case "error":
		logLevel = zerolog.ErrorLevel
	default:
		logLevel = zerolog.InfoLevel
	}

	zerolog.TimeFieldFormat = "2006-01-02 15:04:05"
	zerolog.ErrorStackMarshaler = pkgerrors.MarshalStack

	var writer io.Writer
	if cfg.IsProduction() && cfg.Logging.Format == "json" {
		baseWriter := os.Stdout
		if loggerService != nil && loggerService.nrApp != nil {
			writer = zerologWriter.New(baseWriter, loggerService.nrApp)
		} else {
			writer = baseWriter
		}
	} else {
		writer = zerolog.ConsoleWriter{Out: os.Stdout, TimeFormat: "2006-01-02 15:04:05"}
	}

	return zerolog.New(writer).
		Level(logLevel).
		With().
		Timestamp().
		Str("service", cfg.ServiceName).
		Str("environment", cfg.Environment).
		Logger()
}
```

في الإنتاج تُرسل السجلات بصيغة JSON إلى منصة الرصد. وفي التطوير تُطبع في الطرفية بصيغة مقروءة. والحقل `env` في كل سطر يجعل التمييز بين بيئتين ممكنًا في لوحة واحدة.

## A logger for the database (مسجّل لقاعدة البيانات)

البناء نفسه يستحق القراءة: عنوان الخادم يُجمَع بـ `net.JoinHostPort`، وكلمة المرور تُرمَّز قبل وضعها في الرابط، ثم يُبنى DSN ويُمرَّر إلى `pgxpool.ParseConfig`:

```go
func New(cfg *config.Config, logger *zerolog.Logger, loggerService *loggerConfig.LoggerService) (*Database, error) {
	hostPort := net.JoinHostPort(cfg.Database.Host, strconv.Itoa(cfg.Database.Port))

	encodedPassword := url.QueryEscape(cfg.Database.Password)
	dsn := fmt.Sprintf("postgres://%s:%s@%s/%s?sslmode=%s",
		cfg.Database.User,
		encodedPassword,
		hostPort,
		cfg.Database.Name,
		cfg.Database.SSLMode,
	)

	pgxPoolConfig, err := pgxpool.ParseConfig(dsn)
	if err != nil {
		return nil, fmt.Errorf("failed to parse pgx pool config: %w", err)
	}

	if loggerService != nil && loggerService.GetApplication() != nil {
		pgxPoolConfig.ConnConfig.Tracer = nrpgx5.NewTracer()
	}

	if cfg.Primary.Env == "local" {
		globalLevel := logger.GetLevel()
		pgxLogger := loggerConfig.NewPgxLogger(globalLevel)
		localTracer := &tracelog.TraceLog{
			Logger:   pgxzero.NewLogger(pgxLogger),
			LogLevel: tracelog.LogLevel(loggerConfig.GetPgxTraceLogLevel(globalLevel)),
		}
		if pgxPoolConfig.ConnConfig.Tracer != nil {
			pgxPoolConfig.ConnConfig.Tracer = &multiTracer{
				tracers: []any{pgxPoolConfig.ConnConfig.Tracer, localTracer},
			}
		} else {
			pgxPoolConfig.ConnConfig.Tracer = localTracer
		}
	}
	// ... pool creation, ping, and Close() follow
```

ولاحظ ترتيب المتتبّعات: متتبّع الرصد أولًا، ثم متتبّع التسجيل المحلي مغلّفًا في `multiTracer`. والتسجيل المحلي مشروط بأن تكون البيئة `local`، فلا تُثقل الطرفية في الإنتاج بما يُرسَل أصلًا إلى لوحة الرصد.

## Errors and middleware (الأخطاء والوسطاء)

الخطأ في هذا القالب قيمة تحمل حالتها، لا نصًّا فقط:

```go
type HTTPError struct {
	Code     string       `json:"code"`
	Message  string       `json:"message"`
	Status   int          `json:"status"`
	Override bool         `json:"override"`
	// field level errors
	Errors []FieldError `json:"errors"`
	// action to be taken
	Action *Action `json:"action"`
}

func (e *HTTPError) Error() string {
	return e.Message
}
```

والمعالج المركزي في Echo يحوّل هذا الخطأ إلى استجابة HTTP واحدة الشكل، فيصبح كل ردّ خطأ في التطبيق بالبنية نفسها:

```go
func (global *GlobalMiddlewares) GlobalErrorHandler(err error, c echo.Context) {
	var httpErr *errs.HTTPError
	if !errors.As(err, &httpErr) {
		var echoErr *echo.HTTPError
		if errors.As(err, &echoErr) {
			if echoErr.Code == http.StatusNotFound {
				err = errs.NewNotFoundError("Route not found", false, nil)
			}
		} else {
			// sqlerr turns database errors into application errors
			err = sqlerr.HandleError(err)
		}
	}
	// ... then render code, message, status and field errors
```

والفائدة أن المعالج لا يعرف شكل الخطأ ولا كيف يُعرض، ولا يعيد كتابة الاستجابة في كل موضع: يرمي خطأ دلاليًا، ويتولّى الوسيط الباقي.

![لقطة من الفيديو: قاعدة البيانات والأخطاء والوسطاء](/images/go-production/database-and-errors.webp)

## References (المراجع)

- الفيديو: [Production grade Go from scratch: Database, logger and errors](https://www.youtube.com/watch?v=E4CSP_KixPM&t=1450s)
- [jackc/pgxpool](https://pkg.go.dev/github.com/jackc/pgx/v5/pgxpool) و[zerolog](https://github.com/rs/zerolog)
- [koanf](https://github.com/knadh/koanf) و[New Relic Go agent](https://github.com/newrelic/go-agent)
- [Go: Accessing relational databases](https://go.dev/doc/database/sql)
