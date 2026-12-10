const s="go-production",l="go",n="برمجة Go الاحترافية من الصفر",e="server-handlers",t="بنية الخادم والوسائط والمسارات",a=[{depth:2,id:"بنية-واحدة-تحمل-كل-شيء",text:"بنية واحدة تحمل كل شيء"},{depth:2,id:"تشغيل-الخادم-وإيقافه",text:"تشغيل الخادم وإيقافه"},{depth:2,id:"وسيط-معرف-الطلب",text:"وسيط معرّف الطلب"},{depth:2,id:"وسيط-المصادقة",text:"وسيط المصادقة"},{depth:2,id:"إطار-المهام-القابل-للتوسع",text:"إطار المهام القابل للتوسّع"},{depth:2,id:"المراجع",text:"المراجع"}],r=`<h2 id="بنية-واحدة-تحمل-كل-شيء">بنية واحدة تحمل كل شيء</h2>
<p>كل الخدمات التي بنيناها تُجمَع في بنية واحدة:</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> Server <span class="hljs-keyword">struct</span> {
	Config        *config.Config
	Logger        *zerolog.Logger
	LoggerService *loggerPkg.LoggerService
	DB            *database.Database
	Redis         *redis.Client
	httpServer    *http.Server
	Job           *job.JobService
}
</code></pre>
<p>هذا هو نمط حقن الاعتماديات الذي اخترناه: لا إطار ولا توليد شيفرة. البنية تُمرَّر كاملة إلى من يحتاجها، فيأخذ منها ما يلزمه. والتكرار مقصود: كل حزمة في المشروع تتبع النمط نفسه، بنية ثم دالة <code>New</code> تُعيد مؤشّرًا إليها.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">New</span><span class="hljs-params">(cfg *config.Config, logger *zerolog.Logger, loggerService *loggerPkg.LoggerService)</span></span> (*Server, <span class="hljs-type">error</span>) {
	db, err := database.New(cfg, logger, loggerService)
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>, fmt.Errorf(<span class="hljs-string">&quot;failed to initialize database: %w&quot;</span>, err)
	}

	redisClient := redis.NewClient(&amp;redis.Options{
		Addr: cfg.Redis.Address,
	})

	ctx, cancel := context.WithTimeout(context.Background(), <span class="hljs-number">5</span>*time.Second)
	<span class="hljs-keyword">defer</span> cancel()

	<span class="hljs-keyword">if</span> err := redisClient.Ping(ctx).Err(); err != <span class="hljs-literal">nil</span> {
		logger.Error().Err(err).Msg(<span class="hljs-string">&quot;Failed to connect to Redis, continuing without Redis&quot;</span>)
		<span class="hljs-comment">// Don&#x27;t fail startup if Redis is unavailable</span>
	}

	jobService := job.NewJobService(logger, cfg)
	jobService.InitHandlers(cfg, logger)

	<span class="hljs-keyword">if</span> err := jobService.Start(); err != <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>, err
	}

	<span class="hljs-keyword">return</span> &amp;Server{
		Config:        cfg,
		Logger:        logger,
		LoggerService: loggerService,
		DB:            db,
		Redis:         redisClient,
		Job:           jobService,
	}, <span class="hljs-literal">nil</span>
}
</code></pre>
<p>لاحظ الفرق في التعامل مع الفشل: تعذّر الاتصال بقاعدة البيانات يوقف الإقلاع، لأن التطبيق بلا قاعدة بيانات لا يخدم شيئًا. وتعذّر الاتصال بـ Redis يُسجَّل ويُكمَل، لأن المهام الخلفية ميزة لا شرط. هذا القرار يتكرّر في كل خدمة تضيفها.</p>
<h2 id="تشغيل-الخادم-وإيقافه">تشغيل الخادم وإيقافه</h2>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(s *Server)</span></span> SetupHTTPServer(handler http.Handler) {
	s.httpServer = &amp;http.Server{
		Addr:         <span class="hljs-string">&quot;:&quot;</span> + s.Config.Server.Port,
		Handler:      handler,
		ReadTimeout:  time.Duration(s.Config.Server.ReadTimeout) * time.Second,
		WriteTimeout: time.Duration(s.Config.Server.WriteTimeout) * time.Second,
		IdleTimeout:  time.Duration(s.Config.Server.IdleTimeout) * time.Second,
	}
}
</code></pre>
<p>كل توقيت هنا يأتي من الإعدادات ويحمي من نمط هجوم معروف: طلب يفتح اتصالًا ويرسل ترويساته ببطء يشغل موارد الخادم بلا نهاية. الإطار لا يضبطها افتراضيًا، فيجب ضبطها صراحةً.</p>
<p>والإغلاق اللطيف يجمع كل الوحدات:</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(s *Server)</span></span> Shutdown(ctx context.Context) <span class="hljs-type">error</span> {
	<span class="hljs-keyword">if</span> err := s.httpServer.Shutdown(ctx); err != <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">return</span> fmt.Errorf(<span class="hljs-string">&quot;failed to shutdown HTTP server: %w&quot;</span>, err)
	}

	<span class="hljs-keyword">if</span> err := s.DB.Close(); err != <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">return</span> fmt.Errorf(<span class="hljs-string">&quot;failed to close database connection: %w&quot;</span>, err)
	}

	<span class="hljs-keyword">if</span> s.Job != <span class="hljs-literal">nil</span> {
		s.Job.Stop()
	}

	<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>
}
</code></pre>
<p>الترتيب مقصود: يتوقف استقبال الطلبات أولًا، ثم تُنهى المهام الجارية، ثم تُغلق قاعدة البيانات، وأخيرًا يُغلق الرصد حتى تُرسل السجلات الأخيرة. لو أُغلقت قاعدة البيانات أولًا لسقطت الطلبات الجارية بأخطاء لا معنى لها.</p>
<h2 id="وسيط-معرف-الطلب">وسيط معرّف الطلب</h2>
<pre><code class="language-go"><span class="hljs-keyword">const</span> (
	RequestIDHeader = <span class="hljs-string">&quot;X-Request-ID&quot;</span>
	RequestIDKey    = <span class="hljs-string">&quot;request_id&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">RequestID</span><span class="hljs-params">()</span></span> echo.MiddlewareFunc {
	<span class="hljs-keyword">return</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(next echo.HandlerFunc)</span></span> echo.HandlerFunc {
		<span class="hljs-keyword">return</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(c echo.Context)</span></span> <span class="hljs-type">error</span> {
			requestID := c.Request().Header.Get(RequestIDHeader)
			<span class="hljs-keyword">if</span> requestID == <span class="hljs-string">&quot;&quot;</span> {
				requestID = uuid.New().String()
			}

			c.Set(RequestIDKey, requestID)
			c.Response().Header().Set(RequestIDHeader, requestID)

			<span class="hljs-keyword">return</span> next(c)
		}
	}
}
</code></pre>
<p>الفكرة أن الطلب قد يصل من موازن حمل أنشأ معرّفًا له بالفعل، فنحترمه بدل أن نُنشئ آخر. وإن لم يوجد، نُنشئ واحدًا بصيغة UUID. المعرّف يُخزَّن في سياق الطلب، فيظهر في كل سطر سجل يخصّ هذا الطلب، ويُعاد في الترويسة ليستطيع العميل الإبلاغ عنه عند حدوث مشكلة.</p>
<h2 id="وسيط-المصادقة">وسيط المصادقة</h2>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(auth *AuthMiddleware)</span></span> RequireAuth(next echo.HandlerFunc) echo.HandlerFunc {
	<span class="hljs-keyword">return</span> echo.WrapMiddleware(
		clerkhttp.WithHeaderAuthorization(
			clerkhttp.AuthorizationFailureHandler(http.HandlerFunc(<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(w http.ResponseWriter, r *http.Request)</span></span> {
				w.Header().Set(<span class="hljs-string">&quot;Content-Type&quot;</span>, <span class="hljs-string">&quot;application/json&quot;</span>)
				w.WriteHeader(http.StatusUnauthorized)
				<span class="hljs-comment">// ... write the JSON error body and log it</span>
			}))))(<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(c echo.Context)</span></span> <span class="hljs-type">error</span> {
		claims, ok := clerk.SessionClaimsFromContext(c.Request().Context())
		<span class="hljs-keyword">if</span> !ok {
			<span class="hljs-keyword">return</span> errs.NewUnauthorizedError(<span class="hljs-string">&quot;Unauthorized&quot;</span>, <span class="hljs-literal">false</span>)
		}
		<span class="hljs-comment">// ... store the claims and continue</span>
		<span class="hljs-keyword">return</span> next(c)
	})
}
</code></pre>
<p>الوسيط يتحقّق فقط عبر Clerk، ويرمي خطأً دلاليًا عند الفشل، ويتولّى المعالج المركزي تحويله إلى استجابة. ولا يعرف أي معالج ما الذي يجب أن يفعله عند انتهاء الجلسة، ولا تُكرَّر شيفرة التحقق في كل مسار محمي.</p>
<h2 id="إطار-المهام-القابل-للتوسع">إطار المهام القابل للتوسّع</h2>
<p>مهام الخلفية مبنية على Redis، ومنظّمة بحيث لا تتغيّر بنيتها مع كل مهمة جديدة. لإضافة نوع مهمة، تُضاف دالة معالجة في ملف جديد، وتُسجَّل في الخادم. قلب الإطار لا يُعدَّل. وهذه هي فائدة القالب: تصبح كل ميزة جديدة إضافة على بنية قائمة، لا إعادة بناء لها.</p>
<p><img src="/arabic-cs-library/images/go-production/server-handlers.webp" alt="لقطة من الفيديو: الخادم والمسارات والمعالجات"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li>الفيديو: <a href="https://www.youtube.com/watch?v=E4CSP_KixPM&amp;t=5900s">Production grade Go from scratch: Server, middlewares</a></li>
<li><a href="https://pkg.go.dev/net/http#Server"><code>net/http</code> Server</a> و<a href="https://pkg.go.dev/net/http#Server.Shutdown">Shutdown</a></li>
<li><a href="https://echo.labstack.com/docs/middleware">Echo: Middleware</a> و<a href="https://echo.labstack.com/docs/middleware/custom">Custom middleware</a></li>
<li><a href="https://go.dev/blog/context-and-structs">Go: Contexts and structs</a></li>
</ul>
`,o={book:s,chapter:"go",chapterTitle:n,slug:e,title:t,headings:a,html:r};export{s as book,l as chapter,n as chapterTitle,o as default,a as headings,r as html,e as slug,t as title};
