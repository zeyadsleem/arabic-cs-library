---
title: "The base handler and the final assembly (المعالج الأساسي والتركيب النهائي)"
lang: ar
source: "https://www.youtube.com/watch?v=E4CSP_KixPM&t=10300s"
---

## The request pipeline (خطّ أنابيب الطلب)

كل معالج في المشروع يكرّر الخطوات نفسها: اقرأ الجسم، وحوّله إلى بنية، وتحقّق من الحقول، ونفّذ المنطق، وأعد الاستجابة. وكتابة هذه الخطوات في كل معالج تُنتج مئات الأسطر المتشابهة. الحل في القالب هو دالة واحدة عامّة تتولاها:

```go
// HandlerFunc represents a typed handler function that processes a request and returns a response
type HandlerFunc[Req validation.Validatable, Res any] func(c echo.Context, req Req) (Res, error)

// Handle wraps a handler with validation, error handling, logging, metrics, and tracing
func Handle[Req validation.Validatable, Res any](
	h Handler,
	handler HandlerFunc[Req, Res],
	status int,
	req Req,
) echo.HandlerFunc {
	return func(c echo.Context) error {
		return handleRequest(c, req, func(c echo.Context, req Req) (interface{}, error) {
			return handler(c, req)
		}, JSONResponseHandler{status: status})
	}
}
```

المعامل `Req` مقيّد بواجهة `Validatable`، أي أن كل بنية تُمرَّر يجب أن تملك دالة `Validate` خاصة بها. والتحقّق من ذلك يحدث وقت الترجمة لا وقت التشغيل. والدالة العامة تُغلّف `handleRequest`، وهي التي تنفّذ التحقّق والتسجيل والقياس والتتبّع كلها في مكان واحد، ثم تسلّم النتيجة إلى `ResponseHandler` يعرف كيف يكتبها.

والنتيجة أن تسجيل المسار نفسه يصبح سطرًا واحدًا لكل مسار:

```go
func registerSystemRoutes(r *echo.Echo, h *handler.Handlers) {
	r.GET("/status", h.Health.CheckHealth)

	r.Static("/static", "static")

	r.GET("/docs", h.OpenAPI.ServeOpenAPIUI)
}
```

وفي القالب ثلاث دوال تغليف بحسب شكل الاستجابة: `Handle` لما يعيد JSON، و`HandleNoContent` لما لا يعيد جسمًا، و`HandleFile` لما يعيد ملفًا يُنزَّل. كل واحدة تمرّ بالمسار نفسه، ويختلف المعالج الأخير فقط.

## Validation as part of the type (التحقق كجزء من النوع)

```go
type Validatable interface {
	Validate() error
}

type CustomValidationError struct {
	Field   string
	Message string
}

type CustomValidationErrors []CustomValidationError

func (c CustomValidationErrors) Error() string {
	return "Validation failed"
}
```

و`BindAndValidate` هي المدخل: تربط جسم الطلب بالبنية، ثم تتحقّق، ثم تُعيد خطأً من نوع `HTTPError` يحمل الحقول الفاشلة:

```go
func BindAndValidate(c echo.Context, payload Validatable) error {
	if err := c.Bind(payload); err != nil {
		message := strings.Split(strings.Split(err.Error(), ",")[1], "message=")[1]
		return errs.NewBadRequestError(message, false, nil, nil, nil)
	}

	if msg, fieldErrors := validateStruct(payload); fieldErrors != nil {
		return errs.NewBadRequestError(msg, true, nil, fieldErrors, nil)
	}

	return nil
}
```

هذه الرسائل تصل إلى الواجهة الأمامية حقلًا بحقل، فيستطيع المستخدم إصلاح الخطأ بنفسه بدل أن يرى «حدث خطأ». والقيمة الثانية في `NewBadRequestError` تُسمّى `override`: تسمح للرسالة العربية أن تحلّ محلّ النصّ الإنجليزي الافتراضي في الاستجابة.

## Wiring the routes (تركيب المسارات)

```go
func NewRouter(s *server.Server, h *handler.Handlers, services *service.Services) *echo.Echo {
	middlewares := middleware.NewMiddlewares(s)

	router := echo.New()

	router.HTTPErrorHandler = middlewares.Global.GlobalErrorHandler

	// global middlewares
	router.Use(
		echoMiddleware.RateLimiterWithConfig(echoMiddleware.RateLimiterConfig{
			Store: echoMiddleware.NewRateLimiterMemoryStore(rate.Limit(20)),
			DenyHandler: func(c echo.Context, identifier string, err error) error {
				s.Logger.Warn().
					Str("request_id", middleware.GetRequestID(c)).
					Str("identifier", identifier).
					Str("path", c.Path()).
					Msg("rate limit exceeded")
				return echo.NewHTTPError(http.StatusTooManyRequests, "Rate limit exceeded")
			},
		}),
		middlewares.Global.CORS(),
		middlewares.Global.Secure(),
		middleware.RequestID(),
		middlewares.Tracing.NewRelicMiddleware(),
		middlewares.Tracing.EnhanceTracing(),
		middlewares.ContextEnhancer.EnhanceContext(),
		middlewares.Global.RequestLogger(),
		middlewares.Global.Recover(),
	)

	// register system routes
	registerSystemRoutes(router, h)

	// register versioned routes
	router.Group("/api/v1")

	return router
}
```

الترتيب هنا ليس اعتباطيًا: حدّ المعدّل أولًا لأنه أرخص ما يُرفض به طلب مسيء، ثم الأمان وCORS، ثم معرّف الطلب لأن كل ما بعده يسجّله، ثم التتبّع، ثم السياق المسجَّل، ثم تسجيل الطلب واستعادة الذعر. والمسارا `/status` و`/docs` للاستخدام الداخلي: فحص الصحة الذي يسأله موازن الحمل، وتوثيق OpenAPI. وكل ما هو عام يقع تحت `/api/v1`، لأن تغيير الواجهة لاحقًا بلا كسر العملاء يحتاج رقم إصدار في المسار.

## main.go

الملف `cmd/go-boilerplate/main.go` هو الذي يربط كل شيء بترتيب صارم: الإعدادات، ثم خدمة الرصد، ثم المسجّل، ثم الترحيلات إن لم نكن في بيئة محلية، ثم الخادم بقاعدة بياناته وRedis ومهامه، ثم المستودعات فالخدمات فالمعالجات، ثم الموجّه.

```go
func main() {
	cfg, err := config.LoadConfig()
	if err != nil {
		panic("failed to load config: " + err.Error())
	}

	loggerService := logger.NewLoggerService(cfg.Observability)
	defer loggerService.Shutdown()

	log := logger.NewLoggerWithService(cfg.Observability, loggerService)

	if cfg.Primary.Env != "local" {
		if err := database.Migrate(context.Background(), &log, cfg); err != nil {
			log.Fatal().Err(err).Msg("failed to migrate database")
		}
	}

	srv, err := server.New(cfg, &log, loggerService)
	if err != nil {
		log.Fatal().Err(err).Msg("failed to initialize server")
	}

	repos := repository.NewRepositories(srv)
	services, serviceErr := service.NewServices(srv, repos)
	if serviceErr != nil {
		log.Fatal().Err(serviceErr).Msg("could not create services")
	}
	handlers := handler.NewHandlers(srv, services)

	r := router.NewRouter(srv, handlers, services)
	srv.SetupHTTPServer(r)
	// ... start, wait for the interrupt signal, then Shutdown with a timeout
}
```

ترتيب الاعتماديات هو الخريطة نفسها: المستودع يحتاج الخادم (أي المجمّع)، والخدمة تحتاج المستودع، والمعالج يحتاج الخدمة، والموجّه يحتاج المعالج. ولأن كل وحدة تُبنى مرة في `main` وتُمرَّر، لا تحتاج أي حزمة أن تعرف كيف تُبنى الأخرى. والترحيلات تُشغَّل قبل الإقلاع في كل بيئة غير محلية، فتُطبَّق على الخادم نفسه بلا خطوة يدوية.

## Graceful shutdown (الإغلاق اللطيف)

الإشارة التي توقف العملية (Ctrl+C أو إشارة من منسّق الحاويات) لا تُنهي البرنامج فورًا. تُلغى سياق الانتظار، ثم يُمنح الخادم مهلة محدودة (`DefaultContextTimeout = 30`) ليُتمّ الطلبات الجارية، ثم تُغلق قاعدة البيانات ومهام الخلفية. بلا هذا الترتيب تُقطع الطلبات في منتصفها في كل نشر، ويظهر للمستخدم خطأ في عملية كانت ستنجح.

![لقطة من الفيديو: المعالج الأساسي والتركيب النهائي](/images/go-production/main-assembly.webp)

## References (المراجع)

- الفيديو: [Production grade Go from scratch: Handlers, main](https://www.youtube.com/watch?v=E4CSP_KixPM&t=6800s)
- [Echo: Routing](https://echo.labstack.com/docs/routing) و[Binding](https://echo.labstack.com/docs/binding)
- [Go generics tutorial](https://go.dev/doc/tutorial/generics) و[go-playground/validator](https://github.com/go-playground/validator)
- [Go: Graceful shutdown patterns](https://go.dev/doc/database/cancel-operations)
