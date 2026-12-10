const s="go-production",r="go",n="برمجة Go الاحترافية من الصفر",a="database-and-errors",e="الإعدادات وقاعدة البيانات والتسجيل",t=[{depth:2,id:"الإعدادات-ما-يفرض-وما-يختار",text:"الإعدادات: ما يُفرَض وما يُختار"},{depth:2,id:"مجمع-الاتصالات",text:"مجمّع الاتصالات"},{depth:2,id:"التسجيل-والرصد-في-ملف-واحد",text:"التسجيل والرصد في ملف واحد"},{depth:2,id:"مسجل-التطبيق",text:"مسجّل التطبيق"},{depth:2,id:"مسجل-لقاعدة-البيانات",text:"مسجّل لقاعدة البيانات"},{depth:2,id:"الأخطاء-والوسطاء",text:"الأخطاء والوسطاء"},{depth:2,id:"المراجع",text:"المراجع"}],o=`<h2 id="الإعدادات-ما-يفرض-وما-يختار">الإعدادات: ما يُفرَض وما يُختار</h2>
<p>ملف الإعدادات في القالب يقرأ من متغيّرات البيئة عبر koanf، ويبني بنية واحدة تحتوي كل الأقسام: الخادم، وقاعدة البيانات، والتسجيل، والرصد.</p>
<p>والملاحظة الأدقّ في هذا الملف أن إعدادات الرصد <strong>مؤشّر</strong> لا قيمة:</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> Config <span class="hljs-keyword">struct</span> {
	Primary       Primary              <span class="hljs-string">\`koanf:&quot;primary&quot; validate:&quot;required&quot;\`</span>
	Server        ServerConfig         <span class="hljs-string">\`koanf:&quot;server&quot; validate:&quot;required&quot;\`</span>
	Database      DatabaseConfig       <span class="hljs-string">\`koanf:&quot;database&quot; validate:&quot;required&quot;\`</span>
	Auth          AuthConfig           <span class="hljs-string">\`koanf:&quot;auth&quot; validate:&quot;required&quot;\`</span>
	Redis         RedisConfig          <span class="hljs-string">\`koanf:&quot;redis&quot; validate:&quot;required&quot;\`</span>
	Integration   IntegrationConfig    <span class="hljs-string">\`koanf:&quot;integration&quot; validate:&quot;required&quot;\`</span>
	Observability *ObservabilityConfig <span class="hljs-string">\`koanf:&quot;observability&quot;\`</span>
}
</code></pre>
<p>السبب أن هذه الإعدادات اختيارية، والمؤشّر يفرّق بين «لم تُمرَّر» (<code>nil</code>) و«مُرِّرت بقيمة صفرية». فإن لم تُمرَّر، يُنشأ هيكل افتراضي، ثم يُضبط اسم الخدمة من بيئة التشغيل، ثم تُطبَّق قواعد التحقق على الناتج. وهذا الجزء من المشروع يُكتب مرة ولا يُلمس بعدها.</p>
<h2 id="مجمع-الاتصالات">مجمّع الاتصالات</h2>
<p>قبل الشيفرة، المبدأ: قاعدة البيانات خادم آخر، والاتصال بها يمرّ عبر TCP. فتح اتصال جديد لكل طلب يعني مصافحة جديدة في كل مرة. والمجمّع (pool) يحتفظ بعدد من الاتصالات مفتوحة ويعيد استخدامها، فيصبح التطبيق أسرع وأثقل الحمل.</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> Database <span class="hljs-keyword">struct</span> {
	Pool *pgxpool.Pool
	log  *zerolog.Logger
}

<span class="hljs-keyword">const</span> DatabasePingTimeout = <span class="hljs-number">10</span>
</code></pre>
<p>حقلان فقط: المجمّع، ومسجّل غير مُصدَّر (<code>log</code>) لتوثيق ما يحدث عند الاتصال. و<code>DatabasePingTimeout</code> ثابت بالثواني يمنع انتظارًا لا نهائيًا حين تكون قاعدة البيانات غير متاحة؛ بعد عشر ثوانٍ يُبلَّغ عن الخطأ بدل أن يتعلّق الطلب.</p>
<h2 id="التسجيل-والرصد-في-ملف-واحد">التسجيل والرصد في ملف واحد</h2>
<p>ملف التسجيل في القالب أكبر ملف، لأنه لا يخصّ التسجيل وحده: التسجيل والرصد والتتبّع تُبنى معًا.</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> LoggerService <span class="hljs-keyword">struct</span> {
	nrApp *newrelic.Application
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">NewLoggerService</span><span class="hljs-params">(cfg *config.ObservabilityConfig)</span></span> *LoggerService {
	service := &amp;LoggerService{}

	<span class="hljs-keyword">if</span> cfg.NewRelic.LicenseKey == <span class="hljs-string">&quot;&quot;</span> {
		<span class="hljs-keyword">return</span> service
	}

	<span class="hljs-keyword">var</span> configOptions []newrelic.ConfigOption
	configOptions = <span class="hljs-built_in">append</span>(configOptions,
		newrelic.ConfigAppName(cfg.ServiceName),
		newrelic.ConfigLicense(cfg.NewRelic.LicenseKey),
		newrelic.ConfigAppLogForwardingEnabled(cfg.NewRelic.AppLogForwardingEnabled),
		newrelic.ConfigDistributedTracerEnabled(cfg.NewRelic.DistributedTracingEnabled),
	)

	app, err := newrelic.NewApplication(configOptions...)
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">return</span> service
	}

	service.nrApp = app
	<span class="hljs-keyword">return</span> service
}
</code></pre>
<p>لاحظ ما يحدث عند غياب مفتاح الترخيص: تعود خدمة فارغة، ويعمل التطبيق بلا رصد. هذا هو السلوك الصحيح لتطوير محلي لا يحتاج منصة مدفوعة.</p>
<p>و<code>...</code> بعد الشريحة هي تفريغها: تُمرَّر عناصرها وسائطَ واحدًا واحدًا. و<code>Shutdown</code> على الخدمة تُستدعى من منطق الإغلاق اللطيف، فكل وحدة تُغلق نفسها بنفسها قبل أن تُغلق العملية.</p>
<h2 id="مسجل-التطبيق">مسجّل التطبيق</h2>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">NewLoggerWithService</span><span class="hljs-params">(cfg *config.ObservabilityConfig, loggerService *LoggerService)</span></span> zerolog.Logger {
	level := cfg.GetLogLevel()

	<span class="hljs-keyword">var</span> logLevel zerolog.Level
	<span class="hljs-keyword">switch</span> level {
	<span class="hljs-keyword">case</span> <span class="hljs-string">&quot;debug&quot;</span>:
		logLevel = zerolog.DebugLevel
	<span class="hljs-keyword">case</span> <span class="hljs-string">&quot;info&quot;</span>:
		logLevel = zerolog.InfoLevel
	<span class="hljs-keyword">case</span> <span class="hljs-string">&quot;warn&quot;</span>:
		logLevel = zerolog.WarnLevel
	<span class="hljs-keyword">case</span> <span class="hljs-string">&quot;error&quot;</span>:
		logLevel = zerolog.ErrorLevel
	<span class="hljs-keyword">default</span>:
		logLevel = zerolog.InfoLevel
	}

	zerolog.TimeFieldFormat = <span class="hljs-string">&quot;2006-01-02 15:04:05&quot;</span>
	zerolog.ErrorStackMarshaler = pkgerrors.MarshalStack

	<span class="hljs-keyword">var</span> writer io.Writer
	<span class="hljs-keyword">if</span> cfg.IsProduction() &amp;&amp; cfg.Logging.Format == <span class="hljs-string">&quot;json&quot;</span> {
		baseWriter := os.Stdout
		<span class="hljs-keyword">if</span> loggerService != <span class="hljs-literal">nil</span> &amp;&amp; loggerService.nrApp != <span class="hljs-literal">nil</span> {
			writer = zerologWriter.New(baseWriter, loggerService.nrApp)
		} <span class="hljs-keyword">else</span> {
			writer = baseWriter
		}
	} <span class="hljs-keyword">else</span> {
		writer = zerolog.ConsoleWriter{Out: os.Stdout, TimeFormat: <span class="hljs-string">&quot;2006-01-02 15:04:05&quot;</span>}
	}

	<span class="hljs-keyword">return</span> zerolog.New(writer).
		Level(logLevel).
		With().
		Timestamp().
		Str(<span class="hljs-string">&quot;service&quot;</span>, cfg.ServiceName).
		Str(<span class="hljs-string">&quot;environment&quot;</span>, cfg.Environment).
		Logger()
}
</code></pre>
<p>في الإنتاج تُرسل السجلات بصيغة JSON إلى منصة الرصد. وفي التطوير تُطبع في الطرفية بصيغة مقروءة. والحقل <code>env</code> في كل سطر يجعل التمييز بين بيئتين ممكنًا في لوحة واحدة.</p>
<h2 id="مسجل-لقاعدة-البيانات">مسجّل لقاعدة البيانات</h2>
<p>البناء نفسه يستحق القراءة: عنوان الخادم يُجمَع بـ <code>net.JoinHostPort</code>، وكلمة المرور تُرمَّز قبل وضعها في الرابط، ثم يُبنى DSN ويُمرَّر إلى <code>pgxpool.ParseConfig</code>:</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">New</span><span class="hljs-params">(cfg *config.Config, logger *zerolog.Logger, loggerService *loggerConfig.LoggerService)</span></span> (*Database, <span class="hljs-type">error</span>) {
	hostPort := net.JoinHostPort(cfg.Database.Host, strconv.Itoa(cfg.Database.Port))

	encodedPassword := url.QueryEscape(cfg.Database.Password)
	dsn := fmt.Sprintf(<span class="hljs-string">&quot;postgres://%s:%s@%s/%s?sslmode=%s&quot;</span>,
		cfg.Database.User,
		encodedPassword,
		hostPort,
		cfg.Database.Name,
		cfg.Database.SSLMode,
	)

	pgxPoolConfig, err := pgxpool.ParseConfig(dsn)
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>, fmt.Errorf(<span class="hljs-string">&quot;failed to parse pgx pool config: %w&quot;</span>, err)
	}

	<span class="hljs-keyword">if</span> loggerService != <span class="hljs-literal">nil</span> &amp;&amp; loggerService.GetApplication() != <span class="hljs-literal">nil</span> {
		pgxPoolConfig.ConnConfig.Tracer = nrpgx5.NewTracer()
	}

	<span class="hljs-keyword">if</span> cfg.Primary.Env == <span class="hljs-string">&quot;local&quot;</span> {
		globalLevel := logger.GetLevel()
		pgxLogger := loggerConfig.NewPgxLogger(globalLevel)
		localTracer := &amp;tracelog.TraceLog{
			Logger:   pgxzero.NewLogger(pgxLogger),
			LogLevel: tracelog.LogLevel(loggerConfig.GetPgxTraceLogLevel(globalLevel)),
		}
		<span class="hljs-keyword">if</span> pgxPoolConfig.ConnConfig.Tracer != <span class="hljs-literal">nil</span> {
			pgxPoolConfig.ConnConfig.Tracer = &amp;multiTracer{
				tracers: []any{pgxPoolConfig.ConnConfig.Tracer, localTracer},
			}
		} <span class="hljs-keyword">else</span> {
			pgxPoolConfig.ConnConfig.Tracer = localTracer
		}
	}
	<span class="hljs-comment">// ... pool creation, ping, and Close() follow</span>
</code></pre>
<p>ولاحظ ترتيب المتتبّعات: متتبّع الرصد أولًا، ثم متتبّع التسجيل المحلي مغلّفًا في <code>multiTracer</code>. والتسجيل المحلي مشروط بأن تكون البيئة <code>local</code>، فلا تُثقل الطرفية في الإنتاج بما يُرسَل أصلًا إلى لوحة الرصد.</p>
<h2 id="الأخطاء-والوسطاء">الأخطاء والوسطاء</h2>
<p>الخطأ في هذا القالب قيمة تحمل حالتها، لا نصًّا فقط:</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> HTTPError <span class="hljs-keyword">struct</span> {
	Code     <span class="hljs-type">string</span>       <span class="hljs-string">\`json:&quot;code&quot;\`</span>
	Message  <span class="hljs-type">string</span>       <span class="hljs-string">\`json:&quot;message&quot;\`</span>
	Status   <span class="hljs-type">int</span>          <span class="hljs-string">\`json:&quot;status&quot;\`</span>
	Override <span class="hljs-type">bool</span>         <span class="hljs-string">\`json:&quot;override&quot;\`</span>
	<span class="hljs-comment">// field level errors</span>
	Errors []FieldError <span class="hljs-string">\`json:&quot;errors&quot;\`</span>
	<span class="hljs-comment">// action to be taken</span>
	Action *Action <span class="hljs-string">\`json:&quot;action&quot;\`</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(e *HTTPError)</span></span> Error() <span class="hljs-type">string</span> {
	<span class="hljs-keyword">return</span> e.Message
}
</code></pre>
<p>والمعالج المركزي في Echo يحوّل هذا الخطأ إلى استجابة HTTP واحدة الشكل، فيصبح كل ردّ خطأ في التطبيق بالبنية نفسها:</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(global *GlobalMiddlewares)</span></span> GlobalErrorHandler(err <span class="hljs-type">error</span>, c echo.Context) {
	<span class="hljs-keyword">var</span> httpErr *errs.HTTPError
	<span class="hljs-keyword">if</span> !errors.As(err, &amp;httpErr) {
		<span class="hljs-keyword">var</span> echoErr *echo.HTTPError
		<span class="hljs-keyword">if</span> errors.As(err, &amp;echoErr) {
			<span class="hljs-keyword">if</span> echoErr.Code == http.StatusNotFound {
				err = errs.NewNotFoundError(<span class="hljs-string">&quot;Route not found&quot;</span>, <span class="hljs-literal">false</span>, <span class="hljs-literal">nil</span>)
			}
		} <span class="hljs-keyword">else</span> {
			<span class="hljs-comment">// sqlerr turns database errors into application errors</span>
			err = sqlerr.HandleError(err)
		}
	}
	<span class="hljs-comment">// ... then render code, message, status and field errors</span>
</code></pre>
<p>والفائدة أن المعالج لا يعرف شكل الخطأ ولا كيف يُعرض، ولا يعيد كتابة الاستجابة في كل موضع: يرمي خطأ دلاليًا، ويتولّى الوسيط الباقي.</p>
<p><img src="/arabic-cs-library/images/go-production/database-and-errors.webp" alt="لقطة من الفيديو: قاعدة البيانات والأخطاء والوسطاء"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li>الفيديو: <a href="https://www.youtube.com/watch?v=E4CSP_KixPM&amp;t=1450s">Production grade Go from scratch: Database, logger and errors</a></li>
<li><a href="https://pkg.go.dev/github.com/jackc/pgx/v5/pgxpool">jackc/pgxpool</a> و<a href="https://github.com/rs/zerolog">zerolog</a></li>
<li><a href="https://github.com/knadh/koanf">koanf</a> و<a href="https://github.com/newrelic/go-agent">New Relic Go agent</a></li>
<li><a href="https://go.dev/doc/database/sql">Go: Accessing relational databases</a></li>
</ul>
`,l={book:s,chapter:"go",chapterTitle:n,slug:a,title:e,headings:t,html:o};export{s as book,r as chapter,n as chapterTitle,l as default,t as headings,o as html,a as slug,e as title};
