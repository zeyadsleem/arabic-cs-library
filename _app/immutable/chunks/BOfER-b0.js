const s="go-production",l="go",a="برمجة Go الاحترافية من الصفر",n="main-assembly",e="المعالج الأساسي والتركيب النهائي",t=[{depth:2,id:"خط-أنابيب-الطلب",text:"خطّ أنابيب الطلب"},{depth:2,id:"التحقق-كجزء-من-النوع",text:"التحقق كجزء من النوع"},{depth:2,id:"تركيب-المسارات",text:"تركيب المسارات"},{depth:2,id:"maingo",text:"main.go"},{depth:2,id:"الإغلاق-اللطيف",text:"الإغلاق اللطيف"},{depth:2,id:"المراجع",text:"المراجع"}],r=`<h2 id="خط-أنابيب-الطلب">خطّ أنابيب الطلب</h2>
<p>كل معالج في المشروع يكرّر الخطوات نفسها: اقرأ الجسم، وحوّله إلى بنية، وتحقّق من الحقول، ونفّذ المنطق، وأعد الاستجابة. وكتابة هذه الخطوات في كل معالج تُنتج مئات الأسطر المتشابهة. الحل في القالب هو دالة واحدة عامّة تتولاها:</p>
<pre><code class="language-go"><span class="hljs-comment">// HandlerFunc represents a typed handler function that processes a request and returns a response</span>
<span class="hljs-keyword">type</span> HandlerFunc[Req validation.Validatable, Res any] <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(c echo.Context, req Req)</span></span> (Res, <span class="hljs-type">error</span>)

<span class="hljs-comment">// Handle wraps a handler with validation, error handling, logging, metrics, and tracing</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Handle</span>[<span class="hljs-title">Req</span> <span class="hljs-title">validation</span>.<span class="hljs-title">Validatable</span>, <span class="hljs-title">Res</span> <span class="hljs-title">any</span>]<span class="hljs-params">(
\\th Handler,
\\thandler HandlerFunc[Req, Res],
\\tstatus <span class="hljs-type">int</span>,
\\treq Req,
)</span></span> echo.HandlerFunc {
\\treturn <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(c echo.Context)</span></span> <span class="hljs-type">error</span> {
\\t\\treturn handleRequest(c, req, <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(c echo.Context, req Req)</span></span> (<span class="hljs-keyword">interface</span>{}, <span class="hljs-type">error</span>) {
\\t\\t\\treturn handler(c, req)
\\t\\t}, JSONResponseHandler{status: status})
\\t}
}
</code></pre>
<p>المعامل <code>Req</code> مقيّد بواجهة <code>Validatable</code>، أي أن كل بنية تُمرَّر يجب أن تملك دالة <code>Validate</code> خاصة بها. والتحقّق من ذلك يحدث وقت الترجمة لا وقت التشغيل. والدالة العامة تُغلّف <code>handleRequest</code>، وهي التي تنفّذ التحقّق والتسجيل والقياس والتتبّع كلها في مكان واحد، ثم تسلّم النتيجة إلى <code>ResponseHandler</code> يعرف كيف يكتبها.</p>
<p>والنتيجة أن تسجيل المسار نفسه يصبح سطرًا واحدًا لكل مسار:</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">registerSystemRoutes</span><span class="hljs-params">(r *echo.Echo, h *handler.Handlers)</span></span> {
\\tr.GET(<span class="hljs-string">&quot;/status&quot;</span>, h.Health.CheckHealth)

\\tr.Static(<span class="hljs-string">&quot;/static&quot;</span>, <span class="hljs-string">&quot;static&quot;</span>)

\\tr.GET(<span class="hljs-string">&quot;/docs&quot;</span>, h.OpenAPI.ServeOpenAPIUI)
}
</code></pre>
<p>وفي القالب ثلاث دوال تغليف بحسب شكل الاستجابة: <code>Handle</code> لما يعيد JSON، و<code>HandleNoContent</code> لما لا يعيد جسمًا، و<code>HandleFile</code> لما يعيد ملفًا يُنزَّل. كل واحدة تمرّ بالمسار نفسه، ويختلف المعالج الأخير فقط.</p>
<h2 id="التحقق-كجزء-من-النوع">التحقق كجزء من النوع</h2>
<pre><code class="language-go"><span class="hljs-keyword">type</span> Validatable <span class="hljs-keyword">interface</span> {
\\tValidate() <span class="hljs-type">error</span>
}

<span class="hljs-keyword">type</span> CustomValidationError <span class="hljs-keyword">struct</span> {
\\tField   <span class="hljs-type">string</span>
\\tMessage <span class="hljs-type">string</span>
}

<span class="hljs-keyword">type</span> CustomValidationErrors []CustomValidationError

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(c CustomValidationErrors)</span></span> Error() <span class="hljs-type">string</span> {
\\treturn <span class="hljs-string">&quot;Validation failed&quot;</span>
}
</code></pre>
<p>و<code>BindAndValidate</code> هي المدخل: تربط جسم الطلب بالبنية، ثم تتحقّق، ثم تُعيد خطأً من نوع <code>HTTPError</code> يحمل الحقول الفاشلة:</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">BindAndValidate</span><span class="hljs-params">(c echo.Context, payload Validatable)</span></span> <span class="hljs-type">error</span> {
\\tif err := c.Bind(payload); err != <span class="hljs-literal">nil</span> {
\\t\\tmessage := strings.Split(strings.Split(err.Error(), <span class="hljs-string">&quot;,&quot;</span>)[<span class="hljs-number">1</span>], <span class="hljs-string">&quot;message=&quot;</span>)[<span class="hljs-number">1</span>]
\\t\\treturn errs.NewBadRequestError(message, <span class="hljs-literal">false</span>, <span class="hljs-literal">nil</span>, <span class="hljs-literal">nil</span>, <span class="hljs-literal">nil</span>)
\\t}

\\tif msg, fieldErrors := validateStruct(payload); fieldErrors != <span class="hljs-literal">nil</span> {
\\t\\treturn errs.NewBadRequestError(msg, <span class="hljs-literal">true</span>, <span class="hljs-literal">nil</span>, fieldErrors, <span class="hljs-literal">nil</span>)
\\t}

\\treturn <span class="hljs-literal">nil</span>
}
</code></pre>
<p>هذه الرسائل تصل إلى الواجهة الأمامية حقلًا بحقل، فيستطيع المستخدم إصلاح الخطأ بنفسه بدل أن يرى «حدث خطأ». والقيمة الثانية في <code>NewBadRequestError</code> تُسمّى <code>override</code>: تسمح للرسالة العربية أن تحلّ محلّ النصّ الإنجليزي الافتراضي في الاستجابة.</p>
<h2 id="تركيب-المسارات">تركيب المسارات</h2>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">NewRouter</span><span class="hljs-params">(s *server.Server, h *handler.Handlers, services *service.Services)</span></span> *echo.Echo {
\\tmiddlewares := middleware.NewMiddlewares(s)

\\trouter := echo.New()

\\trouter.HTTPErrorHandler = middlewares.Global.GlobalErrorHandler

\\t<span class="hljs-comment">// global middlewares</span>
\\trouter.Use(
\\t\\techoMiddleware.RateLimiterWithConfig(echoMiddleware.RateLimiterConfig{
\\t\\t\\tStore: echoMiddleware.NewRateLimiterMemoryStore(rate.Limit(<span class="hljs-number">20</span>)),
\\t\\t\\tDenyHandler: <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(c echo.Context, identifier <span class="hljs-type">string</span>, err <span class="hljs-type">error</span>)</span></span> <span class="hljs-type">error</span> {
\\t\\t\\t\\ts.Logger.Warn().
\\t\\t\\t\\t\\tStr(<span class="hljs-string">&quot;request_id&quot;</span>, middleware.GetRequestID(c)).
\\t\\t\\t\\t\\tStr(<span class="hljs-string">&quot;identifier&quot;</span>, identifier).
\\t\\t\\t\\t\\tStr(<span class="hljs-string">&quot;path&quot;</span>, c.Path()).
\\t\\t\\t\\t\\tMsg(<span class="hljs-string">&quot;rate limit exceeded&quot;</span>)
\\t\\t\\t\\treturn echo.NewHTTPError(http.StatusTooManyRequests, <span class="hljs-string">&quot;Rate limit exceeded&quot;</span>)
\\t\\t\\t},
\\t\\t}),
\\t\\tmiddlewares.Global.CORS(),
\\t\\tmiddlewares.Global.Secure(),
\\t\\tmiddleware.RequestID(),
\\t\\tmiddlewares.Tracing.NewRelicMiddleware(),
\\t\\tmiddlewares.Tracing.EnhanceTracing(),
\\t\\tmiddlewares.ContextEnhancer.EnhanceContext(),
\\t\\tmiddlewares.Global.RequestLogger(),
\\t\\tmiddlewares.Global.Recover(),
\\t)

\\t<span class="hljs-comment">// register system routes</span>
\\tregisterSystemRoutes(router, h)

\\t<span class="hljs-comment">// register versioned routes</span>
\\trouter.Group(<span class="hljs-string">&quot;/api/v1&quot;</span>)

\\treturn router
}
</code></pre>
<p>الترتيب هنا ليس اعتباطيًا: حدّ المعدّل أولًا لأنه أرخص ما يُرفض به طلب مسيء، ثم الأمان وCORS، ثم معرّف الطلب لأن كل ما بعده يسجّله، ثم التتبّع، ثم السياق المسجَّل، ثم تسجيل الطلب واستعادة الذعر. والمسارا <code>/status</code> و<code>/docs</code> للاستخدام الداخلي: فحص الصحة الذي يسأله موازن الحمل، وتوثيق OpenAPI. وكل ما هو عام يقع تحت <code>/api/v1</code>، لأن تغيير الواجهة لاحقًا بلا كسر العملاء يحتاج رقم إصدار في المسار.</p>
<h2 id="maingo">main.go</h2>
<p>الملف <code>cmd/go-boilerplate/main.go</code> هو الذي يربط كل شيء بترتيب صارم: الإعدادات، ثم خدمة الرصد، ثم المسجّل، ثم الترحيلات إن لم نكن في بيئة محلية، ثم الخادم بقاعدة بياناته وRedis ومهامه، ثم المستودعات فالخدمات فالمعالجات، ثم الموجّه.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
\\tcfg, err := config.LoadConfig()
\\tif err != <span class="hljs-literal">nil</span> {
\\t\\tpanic(<span class="hljs-string">&quot;failed to load config: &quot;</span> + err.Error())
\\t}

\\tloggerService := logger.NewLoggerService(cfg.Observability)
\\tdefer loggerService.Shutdown()

\\tlog := logger.NewLoggerWithService(cfg.Observability, loggerService)

\\tif cfg.Primary.Env != <span class="hljs-string">&quot;local&quot;</span> {
\\t\\tif err := database.Migrate(context.Background(), &amp;log, cfg); err != <span class="hljs-literal">nil</span> {
\\t\\t\\tlog.Fatal().Err(err).Msg(<span class="hljs-string">&quot;failed to migrate database&quot;</span>)
\\t\\t}
\\t}

\\tsrv, err := server.New(cfg, &amp;log, loggerService)
\\tif err != <span class="hljs-literal">nil</span> {
\\t\\tlog.Fatal().Err(err).Msg(<span class="hljs-string">&quot;failed to initialize server&quot;</span>)
\\t}

\\trepos := repository.NewRepositories(srv)
\\tservices, serviceErr := service.NewServices(srv, repos)
\\tif serviceErr != <span class="hljs-literal">nil</span> {
\\t\\tlog.Fatal().Err(serviceErr).Msg(<span class="hljs-string">&quot;could not create services&quot;</span>)
\\t}
\\thandlers := handler.NewHandlers(srv, services)

\\tr := router.NewRouter(srv, handlers, services)
\\tsrv.SetupHTTPServer(r)
\\t<span class="hljs-comment">// ... start, wait for the interrupt signal, then Shutdown with a timeout</span>
}
</code></pre>
<p>ترتيب الاعتماديات هو الخريطة نفسها: المستودع يحتاج الخادم (أي المجمّع)، والخدمة تحتاج المستودع، والمعالج يحتاج الخدمة، والموجّه يحتاج المعالج. ولأن كل وحدة تُبنى مرة في <code>main</code> وتُمرَّر، لا تحتاج أي حزمة أن تعرف كيف تُبنى الأخرى. والترحيلات تُشغَّل قبل الإقلاع في كل بيئة غير محلية، فتُطبَّق على الخادم نفسه بلا خطوة يدوية.</p>
<h2 id="الإغلاق-اللطيف">الإغلاق اللطيف</h2>
<p>الإشارة التي توقف العملية (Ctrl+C أو إشارة من منسّق الحاويات) لا تُنهي البرنامج فورًا. تُلغى سياق الانتظار، ثم يُمنح الخادم مهلة محدودة (<code>DefaultContextTimeout = 30</code>) ليُتمّ الطلبات الجارية، ثم تُغلق قاعدة البيانات ومهام الخلفية. بلا هذا الترتيب تُقطع الطلبات في منتصفها في كل نشر، ويظهر للمستخدم خطأ في عملية كانت ستنجح.</p>
<p><img src="/arabic-cs-library/images/go-production/main-assembly.png" alt="لقطة من الفيديو: المعالج الأساسي والتركيب النهائي"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li>الفيديو: <a href="https://www.youtube.com/watch?v=E4CSP_KixPM&amp;t=6800s">Production grade Go from scratch: Handlers, main</a></li>
<li><a href="https://echo.labstack.com/docs/routing">Echo: Routing</a> و<a href="https://echo.labstack.com/docs/binding">Binding</a></li>
<li><a href="https://go.dev/doc/tutorial/generics">Go generics tutorial</a> و<a href="https://github.com/go-playground/validator">go-playground/validator</a></li>
<li><a href="https://go.dev/doc/database/cancel-operations">Go: Graceful shutdown patterns</a></li>
</ul>
`,o={book:s,chapter:"go",chapterTitle:a,slug:n,title:e,headings:t,html:r};export{s as book,l as chapter,a as chapterTitle,o as default,t as headings,r as html,n as slug,e as title};
