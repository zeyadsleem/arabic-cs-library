---
title: "المعالج الأساسي والتركيب النهائي"
lang: ar
source: "https://www.youtube.com/watch?v=E4CSP_KixPM&t=10300s"
---

## خطّ أنابيب الطلب

كل معالج في المشروع يكرّر الخطوات نفسها: اقرأ الجسم، وحوّله إلى بنية، وتحقّق من الحقول، ونفّذ المنطق، وأعد الاستجابة. وكتابة هذه الخطوات في كل معالج تُنتج مئات الأسطر المتشابهة. الحل في القالب هو دالة واحدة عامّة تتولاها:

```go
// HandlerFunc represents a typed handler function that processes a request and returns a response
type HandlerFunc[Req validation.Validatable, Res any] func(c echo.Context, req Req) (Res, error)

// Handle wraps a handler with validation, error handling, logging, metrics, and tracing
func Handle[Req validation.Validatable, Res any](
\th Handler,
\thandler HandlerFunc[Req, Res],
\tstatus int,
\treq Req,
) echo.HandlerFunc {
\treturn func(c echo.Context) error {
\t\treturn handleRequest(c, req, func(c echo.Context, req Req) (interface{}, error) {
\t\t\treturn handler(c, req)
\t\t}, JSONResponseHandler{status: status})
\t}
}
```

المعامل `Req` مقيّد بواجهة `Validatable`، أي أن كل بنية تُمرَّر يجب أن تملك دالة `Validate` خاصة بها. والتحقّق من ذلك يحدث وقت الترجمة لا وقت التشغيل. والدالة العامة تُغلّف `handleRequest`، وهي التي تنفّذ التحقّق والتسجيل والقياس والتتبّع كلها في مكان واحد، ثم تسلّم النتيجة إلى `ResponseHandler` يعرف كيف يكتبها.

والنتيجة أن تسجيل المسار نفسه يصبح سطرًا واحدًا لكل مسار:

```go
func registerSystemRoutes(r *echo.Echo, h *handler.Handlers) {
\tr.GET("/status", h.Health.CheckHealth)

\tr.Static("/static", "static")

\tr.GET("/docs", h.OpenAPI.ServeOpenAPIUI)
}
```

وفي القالب ثلاث دوال تغليف بحسب شكل الاستجابة: `Handle` لما يعيد JSON، و`HandleNoContent` لما لا يعيد جسمًا، و`HandleFile` لما يعيد ملفًا يُنزَّل. كل واحدة تمرّ بالمسار نفسه، ويختلف المعالج الأخير فقط.

## التحقق كجزء من النوع

```go
type Validatable interface {
\tValidate() error
}

type CustomValidationError struct {
\tField   string
\tMessage string
}

type CustomValidationErrors []CustomValidationError

func (c CustomValidationErrors) Error() string {
\treturn "Validation failed"
}
```

و`BindAndValidate` هي المدخل: تربط جسم الطلب بالبنية، ثم تتحقّق، ثم تُعيد خطأً من نوع `HTTPError` يحمل الحقول الفاشلة:

```go
func BindAndValidate(c echo.Context, payload Validatable) error {
\tif err := c.Bind(payload); err != nil {
\t\tmessage := strings.Split(strings.Split(err.Error(), ",")[1], "message=")[1]
\t\treturn errs.NewBadRequestError(message, false, nil, nil, nil)
\t}

\tif msg, fieldErrors := validateStruct(payload); fieldErrors != nil {
\t\treturn errs.NewBadRequestError(msg, true, nil, fieldErrors, nil)
\t}

\treturn nil
}
```

هذه الرسائل تصل إلى الواجهة الأمامية حقلًا بحقل، فيستطيع المستخدم إصلاح الخطأ بنفسه بدل أن يرى «حدث خطأ». والقيمة الثانية في `NewBadRequestError` تُسمّى `override`: تسمح للرسالة العربية أن تحلّ محلّ النصّ الإنجليزي الافتراضي في الاستجابة.

## تركيب المسارات

```go
func NewRouter(s *server.Server, h *handler.Handlers, services *service.Services) *echo.Echo {
\tmiddlewares := middleware.NewMiddlewares(s)

\trouter := echo.New()

\trouter.HTTPErrorHandler = middlewares.Global.GlobalErrorHandler

\t// global middlewares
\trouter.Use(
\t\techoMiddleware.RateLimiterWithConfig(echoMiddleware.RateLimiterConfig{
\t\t\tStore: echoMiddleware.NewRateLimiterMemoryStore(rate.Limit(20)),
\t\t\tDenyHandler: func(c echo.Context, identifier string, err error) error {
\t\t\t\ts.Logger.Warn().
\t\t\t\t\tStr("request_id", middleware.GetRequestID(c)).
\t\t\t\t\tStr("identifier", identifier).
\t\t\t\t\tStr("path", c.Path()).
\t\t\t\t\tMsg("rate limit exceeded")
\t\t\t\treturn echo.NewHTTPError(http.StatusTooManyRequests, "Rate limit exceeded")
\t\t\t},
\t\t}),
\t\tmiddlewares.Global.CORS(),
\t\tmiddlewares.Global.Secure(),
\t\tmiddleware.RequestID(),
\t\tmiddlewares.Tracing.NewRelicMiddleware(),
\t\tmiddlewares.Tracing.EnhanceTracing(),
\t\tmiddlewares.ContextEnhancer.EnhanceContext(),
\t\tmiddlewares.Global.RequestLogger(),
\t\tmiddlewares.Global.Recover(),
\t)

\t// register system routes
\tregisterSystemRoutes(router, h)

\t// register versioned routes
\trouter.Group("/api/v1")

\treturn router
}
```

الترتيب هنا ليس اعتباطيًا: حدّ المعدّل أولًا لأنه أرخص ما يُرفض به طلب مسيء، ثم الأمان وCORS، ثم معرّف الطلب لأن كل ما بعده يسجّله، ثم التتبّع، ثم السياق المسجَّل، ثم تسجيل الطلب واستعادة الذعر. والمسارا `/status` و`/docs` للاستخدام الداخلي: فحص الصحة الذي يسأله موازن الحمل، وتوثيق OpenAPI. وكل ما هو عام يقع تحت `/api/v1`، لأن تغيير الواجهة لاحقًا بلا كسر العملاء يحتاج رقم إصدار في المسار.

## main.go

الملف `cmd/go-boilerplate/main.go` هو الذي يربط كل شيء بترتيب صارم: الإعدادات، ثم خدمة الرصد، ثم المسجّل، ثم الترحيلات إن لم نكن في بيئة محلية، ثم الخادم بقاعدة بياناته وRedis ومهامه، ثم المستودعات فالخدمات فالمعالجات، ثم الموجّه.

```go
func main() {
\tcfg, err := config.LoadConfig()
\tif err != nil {
\t\tpanic("failed to load config: " + err.Error())
\t}

\tloggerService := logger.NewLoggerService(cfg.Observability)
\tdefer loggerService.Shutdown()

\tlog := logger.NewLoggerWithService(cfg.Observability, loggerService)

\tif cfg.Primary.Env != "local" {
\t\tif err := database.Migrate(context.Background(), &log, cfg); err != nil {
\t\t\tlog.Fatal().Err(err).Msg("failed to migrate database")
\t\t}
\t}

\tsrv, err := server.New(cfg, &log, loggerService)
\tif err != nil {
\t\tlog.Fatal().Err(err).Msg("failed to initialize server")
\t}

\trepos := repository.NewRepositories(srv)
\tservices, serviceErr := service.NewServices(srv, repos)
\tif serviceErr != nil {
\t\tlog.Fatal().Err(serviceErr).Msg("could not create services")
\t}
\thandlers := handler.NewHandlers(srv, services)

\tr := router.NewRouter(srv, handlers, services)
\tsrv.SetupHTTPServer(r)
\t// ... start, wait for the interrupt signal, then Shutdown with a timeout
}
```

ترتيب الاعتماديات هو الخريطة نفسها: المستودع يحتاج الخادم (أي المجمّع)، والخدمة تحتاج المستودع، والمعالج يحتاج الخدمة، والموجّه يحتاج المعالج. ولأن كل وحدة تُبنى مرة في `main` وتُمرَّر، لا تحتاج أي حزمة أن تعرف كيف تُبنى الأخرى. والترحيلات تُشغَّل قبل الإقلاع في كل بيئة غير محلية، فتُطبَّق على الخادم نفسه بلا خطوة يدوية.

## الإغلاق اللطيف

الإشارة التي توقف العملية (Ctrl+C أو إشارة من منسّق الحاويات) لا تُنهي البرنامج فورًا. تُلغى سياق الانتظار، ثم يُمنح الخادم مهلة محدودة (`DefaultContextTimeout = 30`) ليُتمّ الطلبات الجارية، ثم تُغلق قاعدة البيانات ومهام الخلفية. بلا هذا الترتيب تُقطع الطلبات في منتصفها في كل نشر، ويظهر للمستخدم خطأ في عملية كانت ستنجح.

![لقطة من الفيديو: المعالج الأساسي والتركيب النهائي](/images/go-production/main-assembly.png)

## المراجع

- الفيديو: [Production grade Go from scratch: Handlers, main](https://www.youtube.com/watch?v=E4CSP_KixPM&t=6800s)
- [Echo: Routing](https://echo.labstack.com/docs/routing) و[Binding](https://echo.labstack.com/docs/binding)
- [Go generics tutorial](https://go.dev/doc/tutorial/generics) و[go-playground/validator](https://github.com/go-playground/validator)
- [Go: Graceful shutdown patterns](https://go.dev/doc/database/cancel-operations)
