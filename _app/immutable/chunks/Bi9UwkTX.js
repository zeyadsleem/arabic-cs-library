const e="go-production",i="go",n="برمجة Go الاحترافية من الصفر",o="stdlib-and-di",s="المكتبة القياسية وحقن الاعتماديات",t=[{depth:2,id:"النصيحة-الشائعة-وتكلفتها",text:"النصيحة الشائعة، وتكلفتها"},{depth:2,id:"مثال-حقيقي",text:"مثال حقيقي"},{depth:2,id:"من-أنت-الآن",text:"من أنت الآن"},{depth:2,id:"الترتيب-الصحيح",text:"الترتيب الصحيح"},{depth:2,id:"حقن-الاعتماديات",text:"حقن الاعتماديات"},{depth:2,id:"القاعدة-العامة",text:"القاعدة العامة"},{depth:2,id:"المراجع",text:"المراجع"}],a=`<h2 id="النصيحة-الشائعة-وتكلفتها">النصيحة الشائعة، وتكلفتها</h2>
<p>اسأل في مجتمعات Go عن أفضل مصدر أو أسلوب عمل، وستسمع الجواب نفسه غالبًا: لا حاجة إلى أي حزمة، المكتبة القياسية تكفي، اكتب كل شيء بنفسك. بل إن من يستخدم إطارًا مثل Echo أو Gin أو Fiber يُنظر إليه في بعض المجتمعات بشيء من الرفض.</p>
<p>والنصيحة صحيحة في جزء منها: منذ إصدار Go 1.22 صار <code>net/http</code> غنيًا بما يكفي لبناء باك-إند كامل بلا حزم خارجية. لكن الصحيح ليس مجانيًا. المكتبة القياسية تفرض عليك كتابة البنية المتكررة بنفسك: الوسائط (middlewares)، وتحويل JSON ذهابًا وإيابًا، وربط الطلب ببنية (binding)، والتحقق من الحقول.</p>
<h2 id="مثال-حقيقي">مثال حقيقي</h2>
<p>هناك مستودعات مفتوحة المصدر بُنيت بالكامل على المكتبة القياسية، مثل مستودع لإدارة الملاحظات والآراء. فيه وسائط CORS والأمان والتتبّع مكتوبة يدويًا، وحزمة تحقق فيها دوال لكل حالة، وحزمة <code>web</code> فيها <code>binder</code> يحوّل الطلب إلى بنية Go باستخدام الانعكاس، ودوال مساعدة للسياق والجلسات.</p>
<p>هذا ممكن، وجودته عالية. لكن اقرأ ما يتطلّبه: لكتابة وسيط CORS يجب أن تعرف أي ترويسات تُضبط وكيف تُعالج الأصول، ولكتابة الربط يجب أن تفهم <code>encoding/json</code> والانعكاس والأداء، ولكتابة التحقق يجب أن تعرف كيف تفعل ذلك دون أن تخسر الأداء. مئات التفاصيل.</p>
<p>والمشكلة أن هذه التفاصيل تستهلك وقتًا ودافعًا. وحتى لو نسخت الشيفرة من مستودع مفتوح، ستبقى مضطرًا إلى فهمها: ملفات لا تفهمها في مشروعك تُنتج قلقًا وأخطاء.</p>
<h2 id="من-أنت-الآن">من أنت الآن</h2>
<p>إن كنت تعمل في Node.js أو Python وتتعلّم Go في وقت فراغك بعد عمل كامل، فأنت لا تملك الأسابيع التي تحتاجها لكتابة كل طبقة من الصفر. وفي بيئتك السابقة كان Django أو FastAPI يتولّى كل هذا، وأنت تكتب منطق العمل فقط. الانتقال إلى كتابة كل شيء يدويًا صدمة، لا تمرين تربوي.</p>
<h2 id="الترتيب-الصحيح">الترتيب الصحيح</h2>
<p>النصيحة هنا: ابنِ شيئًا ذا قيمة أولًا، ثم انزل إلى التجريدات.</p>
<ul>
<li>تحتاج خادمًا؟ استخدم Echo أو Fiber، واختر ما ترتاح لقواعده.</li>
<li>تحتاج تحققًا؟ استخدم <code>go-playground/validator</code> بدل كتابة مئات الدوال.</li>
<li>تحتاج JSON وربطًا ووسائط؟ الإطار يعطيها.</li>
</ul>
<p>ثم، بعد أن تعمل خدمتك وتفهم مشكلاتها الحقيقية، قرّر ما إذا كنت تريد إزالة الإطار وكتابة البديل بالمكتبة القياسية. في تلك اللحظة ستكون لديك الخبرة والوقت للاستفادة من التمرين. أما إن بدأت به فستنفق طاقتك على البنية التحتية قبل أن تكتب أول ميزة.</p>
<h2 id="حقن-الاعتماديات">حقن الاعتماديات</h2>
<p>النقطة الأخيرة أصغر حجمًا لكنها تستحق الانتباه. حقن الاعتماديات (DI) نمط شائع في مستودعات Go: بناء الاعتماديات في <code>main</code> وتمريرها إلى من يحتاجها. وبعض المشاريع تستخدم إطارًا لذلك، وأشهره Wire، الذي يعتمد على وسوم بناء ودالة <code>wire.Build</code> تُولّد ملفًا يبني الاعتماديات بالترتيب.</p>
<pre><code class="language-go"><span class="hljs-comment">//go:build wireinject</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">InitializeServer</span><span class="hljs-params">(cfg Config)</span></span> (*Server, <span class="hljs-type">error</span>) {
	wire.Build(NewLogger, NewDB, NewUserRepo, NewUserService, NewServer)
	<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>, <span class="hljs-literal">nil</span>
}
</code></pre>
<p>هذا يقلّل الشيفرة المكتوبة يدويًا، لكنه يضيف لغة جديدة: ما معنى provider، وما ترتيب الوسائط، وما <code>wire.Struct</code> و<code>wire.Bind</code>. وهذه المعرفة لا تفيدك خارج Wire، ولا علاقة لها بـ Go نفسها.</p>
<p>والبديل بسيط ومقروء:</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	cfg := config.Load()
	logger := NewLogger(cfg)
	db := NewDB(cfg, logger)
	users := NewUserRepo(db)
	svc := NewUserService(users, logger)
	srv := NewServer(svc, logger)
	log.Fatal(srv.Run(cfg.Addr))
}
</code></pre>
<p>عشر أسطر تقرأها من أول نظرة، وتتبّعها دون أداة توليد. في المشاريع الصغيرة والمتوسطة هذا أوضح من إطار حقن، والوقت الذي توفّره الأداة يعود عليك في تعلّمها.</p>
<h2 id="القاعدة-العامة">القاعدة العامة</h2>
<p>حين تزيد الحزمة تعقيدًا بدل أن تنقصه، اكتبها بنفسك. وحين تنقص التعقيد المتكرر في مشروعك، استخدمها. والفرق بين الحالتين يُعرف بالتجربة، لا بالشعارات.</p>
<p><img src="/arabic-cs-library/images/go-production/stdlib-and-di.webp" alt="لقطة من الفيديو: المكتبة القياسية وحقن التبعيات"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li>الفيديو: <a href="https://www.youtube.com/watch?v=wqL6h5n0tq0&amp;t=944s">Why Learning Go Feels Slow?</a> — قسمَا «Standard library» و«Dependency injection»</li>
<li><a href="https://go.dev/blog/routing-enhancements">Go 1.22 <code>net/http</code> routing enhancements</a></li>
<li><a href="https://go.dev/wiki/CodeReviewComments">Go Code Review Comments</a> — مرجع للأسلوب المقبول</li>
<li><a href="https://github.com/google/wire">google/wire</a> و<a href="https://github.com/go-playground/validator">go-playground/validator</a></li>
</ul>
`,d={book:e,chapter:"go",chapterTitle:n,slug:o,title:s,headings:t,html:a};export{e as book,i as chapter,n as chapterTitle,d as default,t as headings,a as html,o as slug,s as title};
