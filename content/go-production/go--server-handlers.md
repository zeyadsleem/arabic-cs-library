---
title: "بنية الخادم والوسائط والمسارات"
lang: ar
source: "https://www.youtube.com/watch?v=E4CSP_KixPM&t=7510s"
---

## بنية واحدة تحمل كل شيء

كل الخدمات التي بنيناها تُجمَع في بنية واحدة:

```go
type Server struct {
	Config     *config.Config
	Logger     zerolog.Logger
	LoggerSvc  *logger.Service
	DB         *database.Database
	Redis      *redis.Client
	HTTPServer *http.Server
	Jobs       *jobs.Server
}
```

هذا هو نمط حقن الاعتماديات الذي اخترناه: لا إطار ولا توليد شيفرة. البنية تُمرَّر كاملة إلى من يحتاجها، فيأخذ منها ما يلزمه. والتكرار مقصود: كل حزمة في المشروع تتبع النمط نفسه، بنية ثم دالة `New` تُعيد مؤشّرًا إليها.

```go
func New(cfg *config.Config, logger zerolog.Logger, loggerSvc *logger.Service) (*Server, error) {
	db, err := database.New(cfg, logger, loggerSvc)
	if err != nil {
		return nil, fmt.Errorf("init database: %w", err)
	}

	rdb := redis.NewClient(&redis.Options{Addr: cfg.Redis.Addr})
	if loggerSvc.App() != nil {
		// hook so redis events reach the observability platform
	}
	if err := rdb.Ping(context.Background()).Err(); err != nil {
		logger.Error().Err(err).Msg("redis unreachable")
	}

	jobsServer := jobs.New(cfg, logger, rdb)

	return &Server{
		Config: cfg, Logger: logger, LoggerSvc: loggerSvc,
		DB: db, Redis: rdb, Jobs: jobsServer,
	}, nil
}
```

لاحظ الفرق في التعامل مع الفشل: تعذّر الاتصال بقاعدة البيانات يوقف الإقلاع، لأن التطبيق بلا قاعدة بيانات لا يخدم شيئًا. وتعذّر الاتصال بـ Redis يُسجَّل ويُكمَل، لأن المهام الخلفية ميزة لا شرط. هذا القرار يتكرّر في كل خدمة تضيفها.

## تشغيل الخادم وإيقافه

```go
func (s *Server) SetUpHTTPServer(handler http.Handler) error {
	if s.HTTPServer != nil {
		return errors.New("http server already configured")
	}
	s.HTTPServer = &http.Server{
		Addr:              fmt.Sprintf(":%d", s.Config.Server.Port),
		Handler:           handler,
		ReadHeaderTimeout: 5 * time.Second,
		ReadTimeout:       15 * time.Second,
		WriteTimeout:      30 * time.Second,
		IdleTimeout:       60 * time.Second,
	}
	return nil
}
```

كل توقيت هنا يحمي من نمط هجوم معروف: طلب يفتح اتصالًا ويرسل ترويساته ببطء يشغل موارد الخادم بلا نهاية. الإطار لا يضبطها افتراضيًا، فيجب ضبطها صراحةً.

والإغلاق اللطيف يجمع كل الوحدات:

```go
func (s *Server) Shutdown(ctx context.Context) error {
	if s.HTTPServer != nil {
		if err := s.HTTPServer.Shutdown(ctx); err != nil {
			return fmt.Errorf("shutdown http server: %w", err)
		}
	}
	if s.Jobs != nil {
		s.Jobs.Stop()
	}
	if err := s.DB.Close(); err != nil {
		return fmt.Errorf("close database: %w", err)
	}
	if s.LoggerSvc != nil {
		s.LoggerSvc.Shutdown()
	}
	return nil
}
```

الترتيب مقصود: يتوقف استقبال الطلبات أولًا، ثم تُنهى المهام الجارية، ثم تُغلق قاعدة البيانات، وأخيرًا يُغلق الرصد حتى تُرسل السجلات الأخيرة. لو أُغلقت قاعدة البيانات أولًا لسقطت الطلبات الجارية بأخطاء لا معنى لها.

## وسيط معرّف الطلب

```go
const (
	requestIDHeader = "X-Request-ID"
	requestIDKey    = "request_id"
)

func RequestID() echo.MiddlewareFunc {
	return func(next echo.HandlerFunc) echo.HandlerFunc {
		return func(c echo.Context) error {
			id := c.Request().Header.Get(requestIDHeader)
			if id == "" {
				id = uuid.NewString()
			}
			c.Set(requestIDKey, id)
			c.Response().Header().Set(requestIDHeader, id)
			return next(c)
		}
	}
}
```

الفكرة أن الطلب قد يصل من موازن حمل أنشأ معرّفًا له بالفعل، فنحترمه بدل أن نُنشئ آخر. وإن لم يوجد، نُنشئ واحدًا بصيغة UUID. المعرّف يُخزَّن في سياق الطلب، فيظهر في كل سطر سجل يخصّ هذا الطلب، ويُعاد في الترويسة ليستطيع العميل الإبلاغ عنه عند حدوث مشكلة.

## وسيط المصادقة

```go
func (m *AuthMiddleware) Authenticate(next echo.HandlerFunc) echo.HandlerFunc {
	return func(c echo.Context) error {
		session, err := m.clerk.Verify(c.Request())
		if err != nil {
			return &httperr.Error{Status: http.StatusUnauthorized, Code: "unauthorized", Message: "invalid or missing session"}
		}
		c.Set("session", session)
		return next(c)
	}
}
```

الوسيط يتحقّق فقط، ويرمي خطأً دلاليًا عند الفشل، ويتولّى المعالج المركزي تحويله إلى استجابة. ولا يعرف أي معالج ما الذي يجب أن يفعله عند انتهاء الجلسة، ولا تُكرَّر شيفرة التحقق في كل مسار محمي.

## إطار المهام القابل للتوسّع

مهام الخلفية مبنية على Redis، ومنظّمة بحيث لا تتغيّر بنيتها مع كل مهمة جديدة. لإضافة نوع مهمة، تُضاف دالة معالجة في ملف جديد، وتُسجَّل في الخادم. قلب الإطار لا يُعدَّل. وهذه هي فائدة القالب: تصبح كل ميزة جديدة إضافة على بنية قائمة، لا إعادة بناء لها.

## المراجع

- الفيديو: [Production grade Go from scratch: Server, middlewares](https://www.youtube.com/watch?v=E4CSP_KixPM&t=5900s)
- [`net/http` Server](https://pkg.go.dev/net/http#Server) و[Shutdown](https://pkg.go.dev/net/http#Server.Shutdown)
- [Echo: Middleware](https://echo.labstack.com/docs/middleware) و[Custom middleware](https://echo.labstack.com/docs/middleware/custom)
- [Go: Contexts and structs](https://go.dev/blog/context-and-structs)
