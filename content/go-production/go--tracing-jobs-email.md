---
title: "التتبّع والاتصال بقاعدة البيانات والترحيلات"
lang: ar
source: "https://www.youtube.com/watch?v=E4CSP_KixPM&t=4430s"
---

## تتبّع متعدّد

مشغّل pgx يسمح بتسجيل متتبّعات (tracers) تُستدعى عند بداية كل استعلام ونهايته. ولأننا نريد متتبّعًا للتطوير وآخر للإنتاج، نغلّفهما في واحد:

```go
type multiTracer struct {
	tracers []any
}

func (t *multiTracer) TraceQueryStart(ctx context.Context, conn *pgx.Conn, data pgx.TraceQueryStartData) context.Context {
	for _, tracer := range t.tracers {
		ctx = tracer.(pgx.QueryTracer).TraceQueryStart(ctx, conn, data)
	}
	return ctx
}
```

و`TraceQueryStart` تُعيد سياقًا، وهذا هو بيت القصيد: البيانات التي يضيفها المتتبّع (معرّف التتبّع، ومعرّف النطاق) تُحمَل في السياق وتنتقل مع الطلب عبر المعالج والخدمة والمستودع، بلا تمرير يدوي لكل دالة. وهذا ما يجعل الخط الزمني لطلب واحد مرئيًا كاملًا في منصة الرصد.

## بناء سلسلة الاتصال

اسم المستخدم وكلمة المرور لا يُوضعان في الرابط كما هما. كلمة المرور تُرمَّز أولًا:

```go
dsn := fmt.Sprintf("postgres://%s:%s@%s/%s?sslmode=%s",
	cfg.User,
	url.QueryEscape(cfg.Password),
	net.JoinHostPort(cfg.Host, strconv.Itoa(cfg.Port)),
	cfg.Name,
	sslMode,
)
```

بدون `url.QueryEscape` يفشل الاتصال بكلمة مرور فيها `@` أو `/` أو `#`، والخطأ الناتج لا يقول السبب. و`net.JoinHostPort` يتولّى الحالة التي يكون فيها العنوان IPv6 ويحتاج أقواسًا.

## المجمّع والمتتبّعات

```go
poolCfg, err := pgxpool.ParseConfig(dsn)
if err != nil {
	return nil, fmt.Errorf("parse database config: %w", err)
}

tracers := []any{}
if db.Logger != nil {
	tracers = append(tracers, newPgxLogger(level))
}
if svc := loggerService.App(); svc != nil {
	tracers = append(tracers, nrpgx5.NewTracer())
}
poolCfg.ConnConfig.Tracer = &multiTracer{tracers: tracers}

pool, err := pgxpool.NewWithConfig(context.Background(), poolCfg)
```

الترتيب مقصود: متتبّع الرصد أولًا ثم متتبّع التسجيل المحلي، فلا يُكتب في الطرفية ما لا يصل إلى لوحة الرصد في الإنتاج.

ثم يُختبر الاتصال فعليًا:

```go
ctx, cancel := context.WithTimeout(context.Background(), pingTimeout)
defer cancel()
if err := pool.Ping(ctx); err != nil {
	return nil, fmt.Errorf("ping database: %w", err)
}
```

`Ping` لا يتحقّق من الإعداد فقط: يفتح اتصالًا ويضعه في المجمّع، فيكون أول طلب جاهزًا. والتوقيت المحدود يمنع انتظارًا لا نهائيًا حين يكون الخادم مطفأً.

والإغلاق له دالة صريحة تُستدعى من منطق الإغلاق اللطيف:

```go
func (d *Database) Close() error {
	d.Logger.Info().Msg("closing database connection pool")
	d.Pool.Close()
	return nil
}
```

إغلاق العملية دون إغلاق المجمّع يُنتج اتصالات معلّقة على الخادم، ومع تكرار النشر تتراكم.

## الترحيلات داخل التطبيق

أمر `tern` من الطرفية يعمل على جهازك، لكنه لا يعمل على خادم الإنتاج. لذلك تُضمَّن ملفات الترحيل في الملف التنفيذي نفسه:

```go
//go:embed migrations/*.sql
var migrationsFS embed.FS

func Migrate(ctx context.Context, db *Database) error {
	migrator, err := migrate.NewMigrator(ctx, db.Pool, "schema_version")
	if err != nil {
		return fmt.Errorf("create migrator: %w", err)
	}
	if err := migrator.LoadMigrations(migrationsFS); err != nil {
		return fmt.Errorf("load migrations: %w", err)
	}
	_, err = migrator.Migrate(ctx)
	return err
}
```

`go:embed` تُضمّن محتوى المجلد في الملف التنفيذي وقت البناء، فيصل الترحيل مع النشر ويُطبَّق عند الإقلاع. ولا حاجة إلى اتصال SSH بالخادم ولا إلى تثبيت أداة عليه.

## صعود فقط، بلا نزول

ملف الترحيل يحتوي قسمين: صعود (up) وهبوط (down). والملاحظة من التجربة أن قسم الهبوط قلّ استخدامه كثيرًا. فإن أردت التراجع عن تغيير، اكتب ترحيلًا جديدًا يُصلح ما أفسده السابق، بدل العودة خطوة إلى الوراء. هذا أسلم لأن حالة قاعدة الإنتاج لا تعود كما كانت بعد كتابات جديدة، والتراجع يفترض أنها عادت.

## المراجع

- الفيديو: [Production grade Go from scratch: Tracing, migrations](https://www.youtube.com/watch?v=E4CSP_KixPM&t=3600s)
- [pgx tracers](https://pkg.go.dev/github.com/jackc/pgx/v5#QueryTracer) و[pgxpool](https://pkg.go.dev/github.com/jackc/pgx/v5/pgxpool)
- [Go: Embedding files](https://go.dev/blog/embed) و[`go:embed` reference](https://pkg.go.dev/embed)
- [jackc/tern](https://github.com/jackc/tern) و[New Relic pgx integration](https://github.com/newrelic/go-agent)
