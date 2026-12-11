---
title: "Server structure, middleware and routes (بنية الخادم والوسائط والمسارات)"
lang: ar
source: "https://www.youtube.com/watch?v=E4CSP_KixPM&t=7510s"
---

## One struct that holds everything (بنية واحدة تحمل كل شيء)

كل الخدمات التي بنيناها تُجمَع في بنية واحدة:

```go
type Server struct {
	Config        *config.Config
	Logger        *zerolog.Logger
	LoggerService *loggerPkg.LoggerService
	DB            *database.Database
	Redis         *redis.Client
	httpServer    *http.Server
	Job           *job.JobService
}
```

هذا هو نمط حقن الاعتماديات الذي اخترناه: لا إطار ولا توليد شيفرة. البنية تُمرَّر كاملة إلى من يحتاجها، فيأخذ منها ما يلزمه. والتكرار مقصود: كل حزمة في المشروع تتبع النمط نفسه، بنية ثم دالة `New` تُعيد مؤشّرًا إليها.

```go
func New(cfg *config.Config, logger *zerolog.Logger, loggerService *loggerPkg.LoggerService) (*Server, error) {
	db, err := database.New(cfg, logger, loggerService)
	if err != nil {
		return nil, fmt.Errorf("failed to initialize database: %w", err)
	}

	redisClient := redis.NewClient(&redis.Options{
		Addr: cfg.Redis.Address,
	})

	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()

	if err := redisClient.Ping(ctx).Err(); err != nil {
		logger.Error().Err(err).Msg("Failed to connect to Redis, continuing without Redis")
		// Don't fail startup if Redis is unavailable
	}

	jobService := job.NewJobService(logger, cfg)
	jobService.InitHandlers(cfg, logger)

	if err := jobService.Start(); err != nil {
		return nil, err
	}

	return &Server{
		Config:        cfg,
		Logger:        logger,
		LoggerService: loggerService,
		DB:            db,
		Redis:         redisClient,
		Job:           jobService,
	}, nil
}
```

لاحظ الفرق في التعامل مع الفشل: تعذّر الاتصال بقاعدة البيانات يوقف الإقلاع، لأن التطبيق بلا قاعدة بيانات لا يخدم شيئًا. وتعذّر الاتصال بـ Redis يُسجَّل ويُكمَل، لأن المهام الخلفية ميزة لا شرط. هذا القرار يتكرّر في كل خدمة تضيفها.

## Starting and stopping the server (تشغيل الخادم وإيقافه)

```go
func (s *Server) SetupHTTPServer(handler http.Handler) {
	s.httpServer = &http.Server{
		Addr:         ":" + s.Config.Server.Port,
		Handler:      handler,
		ReadTimeout:  time.Duration(s.Config.Server.ReadTimeout) * time.Second,
		WriteTimeout: time.Duration(s.Config.Server.WriteTimeout) * time.Second,
		IdleTimeout:  time.Duration(s.Config.Server.IdleTimeout) * time.Second,
	}
}
```

كل توقيت هنا يأتي من الإعدادات ويحمي من نمط هجوم معروف: طلب يفتح اتصالًا ويرسل ترويساته ببطء يشغل موارد الخادم بلا نهاية. الإطار لا يضبطها افتراضيًا، فيجب ضبطها صراحةً.

والإغلاق اللطيف يجمع كل الوحدات:

```go
func (s *Server) Shutdown(ctx context.Context) error {
	if err := s.httpServer.Shutdown(ctx); err != nil {
		return fmt.Errorf("failed to shutdown HTTP server: %w", err)
	}

	if err := s.DB.Close(); err != nil {
		return fmt.Errorf("failed to close database connection: %w", err)
	}

	if s.Job != nil {
		s.Job.Stop()
	}

	return nil
}
```

الترتيب مقصود: يتوقف استقبال الطلبات أولًا، ثم تُنهى المهام الجارية، ثم تُغلق قاعدة البيانات، وأخيرًا يُغلق الرصد حتى تُرسل السجلات الأخيرة. لو أُغلقت قاعدة البيانات أولًا لسقطت الطلبات الجارية بأخطاء لا معنى لها.

## The request ID middleware (وسيط معرّف الطلب)

```go
const (
	RequestIDHeader = "X-Request-ID"
	RequestIDKey    = "request_id"
)

func RequestID() echo.MiddlewareFunc {
	return func(next echo.HandlerFunc) echo.HandlerFunc {
		return func(c echo.Context) error {
			requestID := c.Request().Header.Get(RequestIDHeader)
			if requestID == "" {
				requestID = uuid.New().String()
			}

			c.Set(RequestIDKey, requestID)
			c.Response().Header().Set(RequestIDHeader, requestID)

			return next(c)
		}
	}
}
```

الفكرة أن الطلب قد يصل من موازن حمل أنشأ معرّفًا له بالفعل، فنحترمه بدل أن نُنشئ آخر. وإن لم يوجد، نُنشئ واحدًا بصيغة UUID. المعرّف يُخزَّن في سياق الطلب، فيظهر في كل سطر سجل يخصّ هذا الطلب، ويُعاد في الترويسة ليستطيع العميل الإبلاغ عنه عند حدوث مشكلة.

## The authentication middleware (وسيط المصادقة)

```go
func (auth *AuthMiddleware) RequireAuth(next echo.HandlerFunc) echo.HandlerFunc {
	return echo.WrapMiddleware(
		clerkhttp.WithHeaderAuthorization(
			clerkhttp.AuthorizationFailureHandler(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
				w.Header().Set("Content-Type", "application/json")
				w.WriteHeader(http.StatusUnauthorized)
				// ... write the JSON error body and log it
			}))))(func(c echo.Context) error {
		claims, ok := clerk.SessionClaimsFromContext(c.Request().Context())
		if !ok {
			return errs.NewUnauthorizedError("Unauthorized", false)
		}
		// ... store the claims and continue
		return next(c)
	})
}
```

الوسيط يتحقّق فقط عبر Clerk، ويرمي خطأً دلاليًا عند الفشل، ويتولّى المعالج المركزي تحويله إلى استجابة. ولا يعرف أي معالج ما الذي يجب أن يفعله عند انتهاء الجلسة، ولا تُكرَّر شيفرة التحقق في كل مسار محمي.

## The extensible job framework (إطار المهام القابل للتوسّع)

مهام الخلفية مبنية على Redis، ومنظّمة بحيث لا تتغيّر بنيتها مع كل مهمة جديدة. لإضافة نوع مهمة، تُضاف دالة معالجة في ملف جديد، وتُسجَّل في الخادم. قلب الإطار لا يُعدَّل. وهذه هي فائدة القالب: تصبح كل ميزة جديدة إضافة على بنية قائمة، لا إعادة بناء لها.

![لقطة من الفيديو: الخادم والمسارات والمعالجات](/images/go-production/server-handlers.webp)

## References (المراجع)

- الفيديو: [Production grade Go from scratch: Server, middlewares](https://www.youtube.com/watch?v=E4CSP_KixPM&t=5900s)
- [`net/http` Server](https://pkg.go.dev/net/http#Server) و[Shutdown](https://pkg.go.dev/net/http#Server.Shutdown)
- [Echo: Middleware](https://echo.labstack.com/docs/middleware) و[Custom middleware](https://echo.labstack.com/docs/middleware/custom)
- [Go: Contexts and structs](https://go.dev/blog/context-and-structs)
