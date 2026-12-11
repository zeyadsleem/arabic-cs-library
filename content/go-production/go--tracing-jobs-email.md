---
title: "Tracing, the database connection and migrations (التتبّع والاتصال بقاعدة البيانات والترحيلات)"
lang: ar
source: "https://www.youtube.com/watch?v=E4CSP_KixPM&t=4430s"
---

## Multiple tracers (تتبّع متعدّد)

مشغّل pgx يسمح بتسجيل متتبّعات (tracers) تُستدعى عند بداية كل استعلام ونهايته. ولأننا نريد متتبّعًا للتطوير وآخر للإنتاج، نغلّفهما في واحد:

```go
type multiTracer struct {
	tracers []any
}

func (mt *multiTracer) TraceQueryStart(ctx context.Context, conn *pgx.Conn, data pgx.TraceQueryStartData) context.Context {
	for _, tracer := range mt.tracers {
		if t, ok := tracer.(interface {
			TraceQueryStart(context.Context, *pgx.Conn, pgx.TraceQueryStartData) context.Context
		}); ok {
			ctx = t.TraceQueryStart(ctx, conn, data)
		}
	}
	return ctx
}

func (mt *multiTracer) TraceQueryEnd(ctx context.Context, conn *pgx.Conn, data pgx.TraceQueryEndData) {
	for _, tracer := range mt.tracers {
		if t, ok := tracer.(interface {
			TraceQueryEnd(context.Context, *pgx.Conn, pgx.TraceQueryEndData)
		}); ok {
			t.TraceQueryEnd(ctx, conn, data)
		}
	}
}
```

و`TraceQueryStart` تُعيد سياقًا، وهذا هو بيت القصيد: البيانات التي يضيفها المتتبّع (معرّف التتبّع، ومعرّف النطاق) تُحمَل في السياق وتنتقل مع الطلب عبر المعالج والخدمة والمستودع، بلا تمرير يدوي لكل دالة. وهذا ما يجعل الخط الزمني لطلب واحد مرئيًا كاملًا في منصة الرصد.

## Building the connection string (بناء سلسلة الاتصال)

اسم المستخدم وكلمة المرور لا يُوضعان في الرابط كما هما. كلمة المرور تُرمَّز أولًا:

```go
hostPort := net.JoinHostPort(cfg.Database.Host, strconv.Itoa(cfg.Database.Port))

encodedPassword := url.QueryEscape(cfg.Database.Password)
dsn := fmt.Sprintf("postgres://%s:%s@%s/%s?sslmode=%s",
	cfg.Database.User,
	encodedPassword,
	hostPort,
	cfg.Database.Name,
	cfg.Database.SSLMode,
)
```

بدون `url.QueryEscape` يفشل الاتصال بكلمة مرور فيها `@` أو `/` أو `#`، والخطأ الناتج لا يقول السبب. و`net.JoinHostPort` يتولّى الحالة التي يكون فيها العنوان IPv6 ويحتاج أقواسًا.

## The pool and the tracers (المجمّع والمتتبّعات)

```go
if loggerService != nil && loggerService.GetApplication() != nil {
	pgxPoolConfig.ConnConfig.Tracer = nrpgx5.NewTracer()
}

if cfg.Primary.Env == "local" {
	pgxLogger := loggerConfig.NewPgxLogger(logger.GetLevel())
	localTracer := &tracelog.TraceLog{
		Logger:   pgxzero.NewLogger(pgxLogger),
		LogLevel: tracelog.LogLevel(loggerConfig.GetPgxTraceLogLevel(logger.GetLevel())),
	}
	pgxPoolConfig.ConnConfig.Tracer = &multiTracer{
		tracers: []any{pgxPoolConfig.ConnConfig.Tracer, localTracer},
	}
}

pool, err := pgxpool.NewWithConfig(context.Background(), pgxPoolConfig)
```

الترتيب مقصود: متتبّع الرصد أولًا ثم متتبّع التسجيل المحلي، فلا يُكتب في الطرفية ما لا يصل إلى لوحة الرصد في الإنتاج. والتسجيل المحلي لا يُركَّب إلّا في بيئة `local`.

ثم يُختبر الاتصال فعليًا:

```go
ctx, cancel := context.WithTimeout(context.Background(), DatabasePingTimeout*time.Second)
defer cancel()
if err = pool.Ping(ctx); err != nil {
	return nil, fmt.Errorf("failed to ping database: %w", err)
}

logger.Info().Msg("connected to the database")
```

`Ping` لا يتحقّق من الإعداد فقط: يفتح اتصالًا ويضعه في المجمّع، فيكون أول طلب جاهزًا. والتوقيت المحدود يمنع انتظارًا لا نهائيًا حين يكون الخادم مطفأً.

والإغلاق له دالة صريحة تُستدعى من منطق الإغلاق اللطيف:

```go
func (db *Database) Close() error {
	db.log.Info().Msg("closing database connection pool")
	db.Pool.Close()
	return nil
}
```

إغلاق العملية دون إغلاق المجمّع يُنتج اتصالات معلّقة على الخادم، ومع تكرار النشر تتراكم.

## Migrations inside the application (الترحيلات داخل التطبيق)

أمر `tern` من الطرفية يعمل على جهازك، لكنه لا يعمل على خادم الإنتاج. لذلك تُضمَّن ملفات الترحيل في الملف التنفيذي نفسه:

```go
//go:embed migrations/*.sql
var migrations embed.FS

func Migrate(ctx context.Context, logger *zerolog.Logger, cfg *config.Config) error {
	conn, err := pgx.Connect(ctx, dsn)
	if err != nil {
		return err
	}
	defer conn.Close(ctx)

	m, err := tern.NewMigrator(ctx, conn, "schema_version")
	if err != nil {
		return fmt.Errorf("constructing database migrator: %w", err)
	}
	subtree, err := fs.Sub(migrations, "migrations")
	// ... load the embedded migrations into m and run them
```

`go:embed` تُضمّن محتوى المجلد في الملف التنفيذي وقت البناء، فيصل الترحيل مع النشر ويُطبَّق عند الإقلاع. ولا حاجة إلى اتصال SSH بالخادم ولا إلى تثبيت أداة عليه.

## Up only, no down (صعود فقط، بلا نزول)

ملف الترحيل يحتوي قسمين: صعود (up) وهبوط (down). والملاحظة من التجربة أن قسم الهبوط قلّ استخدامه كثيرًا. فإن أردت التراجع عن تغيير، اكتب ترحيلًا جديدًا يُصلح ما أفسده السابق، بدل العودة خطوة إلى الوراء. هذا أسلم لأن حالة قاعدة الإنتاج لا تعود كما كانت بعد كتابات جديدة، والتراجع يفترض أنها عادت.

![لقطة من الفيديو: التتبّع والمهام الخلفية والبريد](/images/go-production/tracing-jobs-email.webp)

## References (المراجع)

- الفيديو: [Production grade Go from scratch: Tracing, migrations](https://www.youtube.com/watch?v=E4CSP_KixPM&t=3600s)
- [pgx tracers](https://pkg.go.dev/github.com/jackc/pgx/v5#QueryTracer) و[pgxpool](https://pkg.go.dev/github.com/jackc/pgx/v5/pgxpool)
- [Go: Embedding files](https://go.dev/blog/embed) و[`go:embed` reference](https://pkg.go.dev/embed)
- [jackc/tern](https://github.com/jackc/tern) و[New Relic pgx integration](https://github.com/newrelic/go-agent)
