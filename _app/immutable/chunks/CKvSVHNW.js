const n="go-production",r="go",s="برمجة Go الاحترافية من الصفر",a="tracing-jobs-email",e="التتبّع والاتصال بقاعدة البيانات والترحيلات",t=[{depth:2,id:"تتبع-متعدد",text:"تتبّع متعدّد"},{depth:2,id:"بناء-سلسلة-الاتصال",text:"بناء سلسلة الاتصال"},{depth:2,id:"المجمع-والمتتبعات",text:"المجمّع والمتتبّعات"},{depth:2,id:"الترحيلات-داخل-التطبيق",text:"الترحيلات داخل التطبيق"},{depth:2,id:"صعود-فقط-بلا-نزول",text:"صعود فقط، بلا نزول"},{depth:2,id:"المراجع",text:"المراجع"}],o=`<h2 id="تتبع-متعدد">تتبّع متعدّد</h2>
<p>مشغّل pgx يسمح بتسجيل متتبّعات (tracers) تُستدعى عند بداية كل استعلام ونهايته. ولأننا نريد متتبّعًا للتطوير وآخر للإنتاج، نغلّفهما في واحد:</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> multiTracer <span class="hljs-keyword">struct</span> {
	tracers []any
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(mt *multiTracer)</span></span> TraceQueryStart(ctx context.Context, conn *pgx.Conn, data pgx.TraceQueryStartData) context.Context {
	<span class="hljs-keyword">for</span> _, tracer := <span class="hljs-keyword">range</span> mt.tracers {
		<span class="hljs-keyword">if</span> t, ok := tracer.(<span class="hljs-keyword">interface</span> {
			TraceQueryStart(context.Context, *pgx.Conn, pgx.TraceQueryStartData) context.Context
		}); ok {
			ctx = t.TraceQueryStart(ctx, conn, data)
		}
	}
	<span class="hljs-keyword">return</span> ctx
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(mt *multiTracer)</span></span> TraceQueryEnd(ctx context.Context, conn *pgx.Conn, data pgx.TraceQueryEndData) {
	<span class="hljs-keyword">for</span> _, tracer := <span class="hljs-keyword">range</span> mt.tracers {
		<span class="hljs-keyword">if</span> t, ok := tracer.(<span class="hljs-keyword">interface</span> {
			TraceQueryEnd(context.Context, *pgx.Conn, pgx.TraceQueryEndData)
		}); ok {
			t.TraceQueryEnd(ctx, conn, data)
		}
	}
}
</code></pre>
<p>و<code>TraceQueryStart</code> تُعيد سياقًا، وهذا هو بيت القصيد: البيانات التي يضيفها المتتبّع (معرّف التتبّع، ومعرّف النطاق) تُحمَل في السياق وتنتقل مع الطلب عبر المعالج والخدمة والمستودع، بلا تمرير يدوي لكل دالة. وهذا ما يجعل الخط الزمني لطلب واحد مرئيًا كاملًا في منصة الرصد.</p>
<h2 id="بناء-سلسلة-الاتصال">بناء سلسلة الاتصال</h2>
<p>اسم المستخدم وكلمة المرور لا يُوضعان في الرابط كما هما. كلمة المرور تُرمَّز أولًا:</p>
<pre><code class="language-go">hostPort := net.JoinHostPort(cfg.Database.Host, strconv.Itoa(cfg.Database.Port))

encodedPassword := url.QueryEscape(cfg.Database.Password)
dsn := fmt.Sprintf(<span class="hljs-string">&quot;postgres://%s:%s@%s/%s?sslmode=%s&quot;</span>,
	cfg.Database.User,
	encodedPassword,
	hostPort,
	cfg.Database.Name,
	cfg.Database.SSLMode,
)
</code></pre>
<p>بدون <code>url.QueryEscape</code> يفشل الاتصال بكلمة مرور فيها <code>@</code> أو <code>/</code> أو <code>#</code>، والخطأ الناتج لا يقول السبب. و<code>net.JoinHostPort</code> يتولّى الحالة التي يكون فيها العنوان IPv6 ويحتاج أقواسًا.</p>
<h2 id="المجمع-والمتتبعات">المجمّع والمتتبّعات</h2>
<pre><code class="language-go"><span class="hljs-keyword">if</span> loggerService != <span class="hljs-literal">nil</span> &amp;&amp; loggerService.GetApplication() != <span class="hljs-literal">nil</span> {
	pgxPoolConfig.ConnConfig.Tracer = nrpgx5.NewTracer()
}

<span class="hljs-keyword">if</span> cfg.Primary.Env == <span class="hljs-string">&quot;local&quot;</span> {
	pgxLogger := loggerConfig.NewPgxLogger(logger.GetLevel())
	localTracer := &amp;tracelog.TraceLog{
		Logger:   pgxzero.NewLogger(pgxLogger),
		LogLevel: tracelog.LogLevel(loggerConfig.GetPgxTraceLogLevel(logger.GetLevel())),
	}
	pgxPoolConfig.ConnConfig.Tracer = &amp;multiTracer{
		tracers: []any{pgxPoolConfig.ConnConfig.Tracer, localTracer},
	}
}

pool, err := pgxpool.NewWithConfig(context.Background(), pgxPoolConfig)
</code></pre>
<p>الترتيب مقصود: متتبّع الرصد أولًا ثم متتبّع التسجيل المحلي، فلا يُكتب في الطرفية ما لا يصل إلى لوحة الرصد في الإنتاج. والتسجيل المحلي لا يُركَّب إلّا في بيئة <code>local</code>.</p>
<p>ثم يُختبر الاتصال فعليًا:</p>
<pre><code class="language-go">ctx, cancel := context.WithTimeout(context.Background(), DatabasePingTimeout*time.Second)
<span class="hljs-keyword">defer</span> cancel()
<span class="hljs-keyword">if</span> err = pool.Ping(ctx); err != <span class="hljs-literal">nil</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>, fmt.Errorf(<span class="hljs-string">&quot;failed to ping database: %w&quot;</span>, err)
}

logger.Info().Msg(<span class="hljs-string">&quot;connected to the database&quot;</span>)
</code></pre>
<p><code>Ping</code> لا يتحقّق من الإعداد فقط: يفتح اتصالًا ويضعه في المجمّع، فيكون أول طلب جاهزًا. والتوقيت المحدود يمنع انتظارًا لا نهائيًا حين يكون الخادم مطفأً.</p>
<p>والإغلاق له دالة صريحة تُستدعى من منطق الإغلاق اللطيف:</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(db *Database)</span></span> Close() <span class="hljs-type">error</span> {
	db.log.Info().Msg(<span class="hljs-string">&quot;closing database connection pool&quot;</span>)
	db.Pool.Close()
	<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>
}
</code></pre>
<p>إغلاق العملية دون إغلاق المجمّع يُنتج اتصالات معلّقة على الخادم، ومع تكرار النشر تتراكم.</p>
<h2 id="الترحيلات-داخل-التطبيق">الترحيلات داخل التطبيق</h2>
<p>أمر <code>tern</code> من الطرفية يعمل على جهازك، لكنه لا يعمل على خادم الإنتاج. لذلك تُضمَّن ملفات الترحيل في الملف التنفيذي نفسه:</p>
<pre><code class="language-go"><span class="hljs-comment">//go:embed migrations/*.sql</span>
<span class="hljs-keyword">var</span> migrations embed.FS

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Migrate</span><span class="hljs-params">(ctx context.Context, logger *zerolog.Logger, cfg *config.Config)</span></span> <span class="hljs-type">error</span> {
	conn, err := pgx.Connect(ctx, dsn)
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">return</span> err
	}
	<span class="hljs-keyword">defer</span> conn.Close(ctx)

	m, err := tern.NewMigrator(ctx, conn, <span class="hljs-string">&quot;schema_version&quot;</span>)
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">return</span> fmt.Errorf(<span class="hljs-string">&quot;constructing database migrator: %w&quot;</span>, err)
	}
	subtree, err := fs.Sub(migrations, <span class="hljs-string">&quot;migrations&quot;</span>)
	<span class="hljs-comment">// ... load the embedded migrations into m and run them</span>
</code></pre>
<p><code>go:embed</code> تُضمّن محتوى المجلد في الملف التنفيذي وقت البناء، فيصل الترحيل مع النشر ويُطبَّق عند الإقلاع. ولا حاجة إلى اتصال SSH بالخادم ولا إلى تثبيت أداة عليه.</p>
<h2 id="صعود-فقط-بلا-نزول">صعود فقط، بلا نزول</h2>
<p>ملف الترحيل يحتوي قسمين: صعود (up) وهبوط (down). والملاحظة من التجربة أن قسم الهبوط قلّ استخدامه كثيرًا. فإن أردت التراجع عن تغيير، اكتب ترحيلًا جديدًا يُصلح ما أفسده السابق، بدل العودة خطوة إلى الوراء. هذا أسلم لأن حالة قاعدة الإنتاج لا تعود كما كانت بعد كتابات جديدة، والتراجع يفترض أنها عادت.</p>
<p><img src="/arabic-cs-library/images/go-production/tracing-jobs-email.webp" alt="لقطة من الفيديو: التتبّع والمهام الخلفية والبريد"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li>الفيديو: <a href="https://www.youtube.com/watch?v=E4CSP_KixPM&amp;t=3600s">Production grade Go from scratch: Tracing, migrations</a></li>
<li><a href="https://pkg.go.dev/github.com/jackc/pgx/v5#QueryTracer">pgx tracers</a> و<a href="https://pkg.go.dev/github.com/jackc/pgx/v5/pgxpool">pgxpool</a></li>
<li><a href="https://go.dev/blog/embed">Go: Embedding files</a> و<a href="https://pkg.go.dev/embed"><code>go:embed</code> reference</a></li>
<li><a href="https://github.com/jackc/tern">jackc/tern</a> و<a href="https://github.com/newrelic/go-agent">New Relic pgx integration</a></li>
</ul>
`,c={book:n,chapter:"go",chapterTitle:s,slug:a,title:e,headings:t,html:o};export{n as book,r as chapter,s as chapterTitle,c as default,t as headings,o as html,a as slug,e as title};
