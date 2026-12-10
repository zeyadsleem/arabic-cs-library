---
title: "المعالج الأساسي والتركيب النهائي"
lang: ar
source: "https://www.youtube.com/watch?v=E4CSP_KixPM&t=10300s"
---

## خطّ أنابيب الطلب

كل معالج في المشروع يكرّر الخطوات نفسها: اقرأ الجسم، وحوّله إلى بنية، وتحقّق من الحقول، ونفّذ المنطق، وأعد الاستجابة. وكتابة هذه الخطوات في كل معالج تُنتج مئات الأسطر المتشابهة. الحل في القالب هو دالة واحدة عامّة تتولاها:

```go
func Handle[Req Validatable, Res any](
	h *Handler,
	fn func(ctx context.Context, req Req) (Res, error),
	status int,
) echo.HandlerFunc {
	return func(c echo.Context) error {
		var req Req
		if err := c.Bind(&req); err != nil {
			return httperr.BadRequest("invalid payload", err)
		}
		if err := ValidateStruct(&req); err != nil {
			return httperr.BadRequest("validation failed", err)
		}
		res, err := fn(c.Request().Context(), req)
		if err != nil {
			return err
		}
		return c.JSON(status, res)
	}
}
```

المعامل `Req` مقيّد بواجهة `Validatable`، أي أن كل بنية تُمرَّر يجب أن تملك دالة `Validate` خاصة بها. والتحقّق من ذلك يحدث وقت الترجمة لا وقت التشغيل. والنتيجة أن المعالج نفسه يصبح سطرًا أو سطرين:

```go
func (h *Handler) CreateUser(c echo.Context) error {
	return Handle(h, h.svc.CreateUser, http.StatusCreated)(c)
}
```

## التحقق كجزء من النوع

```go
type Validatable interface {
	Validate() error
}

type FieldError struct {
	Field   string `json:"field"`
	Message string `json:"message"`
}

type ValidationErrors []FieldError

func (v ValidationErrors) Error() string { return "validation failed" }
```

دالة `Validate` على البنية تستخدم مكتبة `go-playground/validator` وتُعيد أخطاءً مترجمة إلى رسائل تُفهم:

```go
func (r CreateUserRequest) Validate() error {
	if err := validate.Struct(r); err != nil {
		return extractValidationErrors(err)
	}
	return nil
}
```

و`extractValidationErrors` تقرأ وسم الحقل الفاشل وتبني رسالة مناسبة: `required` تعني «مطلوب»، و`email` تعني «بريد غير صالح»، و`uuid` تعني «معرّف غير صالح». هذه الرسائل تصل إلى الواجهة الأمامية حقلًا بحقل، فيستطيع المستخدم إصلاح الخطأ بنفسه بدل أن يرى «حدث خطأ».

## تركيب المسارات

```go
func (s *Server) Router() *echo.Echo {
	e := echo.New()
	e.Validator = validator.New()
	e.HTTPErrorHandler = errorHandler(s.Logger)

	e.Use(middleware.RequestID())
	e.Use(middleware.Recover())
	e.Use(echomw.RequestID())

	sys := e.Group("/system")
	sys.GET("/health", h.Health)
	sys.GET("/docs", h.Docs)

	v1 := e.Group("/v1")
	v1.Use(auth.Authenticate)
	v1.POST("/users", h.CreateUser)

	return e
}
```

مسارا `/system` للاستخدام الداخلي: فحص الصحة الذي يسأله موازن الحمل، وتوثيق OpenAPI. وكل ما هو عام يقع تحت إصدار (`/v1`)، لأن تغيير الواجهة لاحقًا بلا كسر العملاء يحتاج رقم إصدار في المسار.

## main.go

```go
func main() {
	cfg, err := config.Load()
	if err != nil {
		log.Fatal().Err(err).Msg("load config")
	}
	logger := logger.New(cfg)
	loggerSvc := logger.NewService(cfg.Observability)

	srv, err := server.New(cfg, logger, loggerSvc)
	if err != nil {
		logger.Fatal().Err(err).Msg("init server")
	}
	if err := database.Migrate(context.Background(), srv.DB); err != nil {
		logger.Fatal().Err(err).Msg("migrate")
	}
	if err := srv.SetUpHTTPServer(srv.Router()); err != nil {
		logger.Fatal().Err(err).Msg("setup http")
	}

	go func() {
		if err := srv.Start(); err != nil && !errors.Is(err, http.ErrServerClosed) {
			logger.Fatal().Err(err).Msg("server stopped")
		}
	}()

	stop := make(chan os.Signal, 1)
	signal.Notify(stop, syscall.SIGINT, syscall.SIGTERM)
	<-stop

	ctx, cancel := context.WithTimeout(context.Background(), 20*time.Second)
	defer cancel()
	if err := srv.Shutdown(ctx); err != nil {
		logger.Error().Err(err).Msg("graceful shutdown failed")
	}
}
```

الملف قصير، ولا منطق عمل فيه: يقرأ الإعدادات، ويبني، ويطبّق الترحيلات، ويشغّل الخادم، وينتظر إشارة، ثم يُغلق بهدوء. كل ما عدا ذلك يعيش في `internal`.

## لماذا بنية المعالج مضمَّنة في الخادم

بنية `Handler` لا تحمل سوى مؤشّر إلى `Server`، وكل ما تحتاجه من مسجّل وقاعدة بيانات وإعدادات يُقرأ من هناك. والسبب أن المعالج يحتاج إلى عدد من الاعتماديات يزيد مع كل ميزة، وتمريرها واحدة واحدة في كل دالة يعني تعديل التوقيع في كل مكان عند إضافة اعتمادية. أما التضمين فيجعل الإضافة موضعًا واحدًا.

والثمن أن المعالج يعرف كل شيء عن التطبيق، وهذا مقبول في طبقة المعالجات تحديدًا لأنها آخر نقطة قبل الاستجابة، وليس مقبولًا في المستودعات أو الخدمات التي يجب أن تبقى ضيّقة الاعتماديات. وإذا وجدت نفسك تُضمّن الخادم في حزمة منطق عمل، فاعلم أن الحدّ بين الطبقتين اختلّ.

## ما بعد القالب

المستودع في هذه اللحظة جاهز للنسخ: انسخه، غيّر الاسم، واحذف ما لا تحتاجه، وابدأ بمنطق عملك. المخططات في `packages`، والتوثيق يُولَّد منها إلى `static/openapi.json` ويُقدَّم عبر `/docs`. والقالب الذي تكتبه مرة واحدة يوفّر عليك أسابيع الإعداد في كل مشروع لاحق.

## المراجع

- الفيديو: [Production grade Go from scratch: Handlers and main](https://www.youtube.com/watch?v=E4CSP_KixPM&t=8900s)
- [Go: Generics tutorial](https://go.dev/doc/tutorial/generics) و[Type parameters proposal](https://go.dev/blog/intro-generics)
- [`os/signal`](https://pkg.go.dev/os/signal) و[`context`](https://pkg.go.dev/context)
- [Echo: Request binding](https://echo.labstack.com/docs/binding) و[Error handling](https://echo.labstack.com/docs/error-handling)
