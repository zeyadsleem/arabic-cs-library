const s="go-production",p="go",e="برمجة Go الاحترافية من الصفر",n="effective-methods-concurrency",a="التهيئة والطرائق والتزامن",c=[{depth:2,id:"ترتيب-التهيئة",text:"ترتيب التهيئة"},{depth:2,id:"المعرف-الفارغ",text:"المعرّف الفارغ"},{depth:2,id:"فحص-الواجهة-وقت-الترجمة",text:"فحص الواجهة وقت الترجمة"},{depth:2,id:"التضمين-بدل-الوراثة",text:"التضمين بدل الوراثة"},{depth:2,id:"panic-وrecover",text:"panic وrecover"},{depth:2,id:"القنوات-كقيم",text:"القنوات كقيم"},{depth:2,id:"المراجع",text:"المراجع"}],o=`<h2 id="ترتيب-التهيئة">ترتيب التهيئة</h2>
<p>قبل أن يعمل أي شيء في برنامج Go، يحدث ترتيب محدّد: تُهيَّأ الحزم المستوردة أولًا بحسب تسلسل اعتمادياتها، ثم تُقيَّم متغيّرات مستوى الحزمة، ثم تُنفَّذ دوال <code>init</code>. وكل ملف يمكن أن يملك <code>init</code> خاصة به، وتُستدعى قبل أي شيء في ذلك الملف.</p>
<pre><code class="language-go"><span class="hljs-keyword">var</span> config = loadDefaults()

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">init</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">if</span> os.Getenv(<span class="hljs-string">&quot;ENV&quot;</span>) == <span class="hljs-string">&quot;production&quot;</span> {
		config = loadProduction()
	}
}
</code></pre>
<p>هذا الترتيب يفسّر خطأً شائعًا: من يظن أن <code>init</code> تعمل قبل المتغيّرات العامة، فيقرأ في <code>init</code> متغيّرًا لم يُقيَّم بعد. القاعدة: المتغيّرات أولًا، ثم <code>init</code>. ويُستخدم <code>init</code> عادةً لتسجيل نوع في مصنع، أو ضبط إعدادات، أو التحقق من شرط لا يمكن التحقق منه في تعريف متغيّر.</p>
<h2 id="المعرف-الفارغ">المعرّف الفارغ</h2>
<p>المترجم يرفض متغيّرًا مُصرَّحًا لا يُستخدم. وحين تريد تجاهل قيمة صريحةً، استخدم <code>_</code>:</p>
<pre><code class="language-go">_, err := fmt.Fprintln(w, <span class="hljs-string">&quot;hello&quot;</span>)
</code></pre>
<p>وله استخدام ثانٍ في الاستيراد: حزمة تُستورد لأثرها الجانبي فقط (تسجيل، أو تهيئة سائق قاعدة بيانات) تُستورد بالاسم الفارغ:</p>
<pre><code class="language-go"><span class="hljs-keyword">import</span> _ <span class="hljs-string">&quot;github.com/lib/pq&quot;</span>
</code></pre>
<p>هذا السطر لا يجلب أسماء إلى ملفك، لكنه ينفّذ <code>init</code> الحزمة، وهو ما تحتاجه لتسجيل السائق.</p>
<h2 id="فحص-الواجهة-وقت-الترجمة">فحص الواجهة وقت الترجمة</h2>
<p>للتأكد من أن نوعًا يُحقّق واجهة، تُكتب جملة تصريح فارغة:</p>
<pre><code class="language-go"><span class="hljs-keyword">var</span> _ io.Writer = (*File)(<span class="hljs-literal">nil</span>)
</code></pre>
<p>إن توقّف <code>*File</code> عن تحقيق <code>io.Writer</code>، صار هذا السطر خطأ ترجمة، لا خطأ يظهر في أول استخدام. هذه الجملة تظهر في كل مشروع Go ناضج تقريبًا.</p>
<h2 id="التضمين-بدل-الوراثة">التضمين بدل الوراثة</h2>
<pre><code class="language-go"><span class="hljs-keyword">type</span> Logger <span class="hljs-keyword">struct</span>{ prefix <span class="hljs-type">string</span> }

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(l *Logger)</span></span> Log(msg <span class="hljs-type">string</span>) { ... }

<span class="hljs-keyword">type</span> Server <span class="hljs-keyword">struct</span> {
	*Logger
	Addr <span class="hljs-type">string</span>
}
</code></pre>
<p><code>Server</code> لا يرث <code>Logger</code>، لكنه يضمّها، فترتفع طرائقها وحقولها إلى <code>Server</code>: <code>s.Log(&quot;...&quot;)</code> تعمل. والفرق عن الوراثة أن العلاقة ليست «هو نوع من»، بل «يملك هذه القدرة». ويمكن تضمين واجهة بدل بنية، فيصبح الحاوي يُحقّق الواجهة بلا كتابة طرائق، وهو نمط شائع في الاختبار.</p>
<h2 id="panic-وrecover">panic وrecover</h2>
<p><code>panic</code> توقف التنفيذ الطبيعي وتبدأ تفريغ المؤجَّلات (<code>defer</code>) في الدوال المتتابعة. و<code>recover</code> تُوقف <code>panic</code> إذا نُوديت داخل دالة مؤجَّلة:</p>
<pre><code class="language-go"><span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">if</span> r := <span class="hljs-built_in">recover</span>(); r != <span class="hljs-literal">nil</span> {
		log.Printf(<span class="hljs-string">&quot;recovered: %v&quot;</span>, r)
	}
}()
</code></pre>
<p>وهذا هو الاستخدام الصحيح: حماية حدود النظام، مثل معالج HTTP، حتى لا يُسقط خطأ في طلب واحد الخادم كله. أما داخل منطق العمل فالخطأ يُعاد كقيمة، لا يُرفع كـ <code>panic</code>. والقاعدة التي يكرّرها مجتمع Go: <code>panic</code> للأخطاء البرمجية التي لا يمكن الاستمرار بعدها، و<code>error</code> لكل ما يمكن توقّعه.</p>
<h2 id="القنوات-كقيم">القنوات كقيم</h2>
<p>القناة نوع، فيمكن أن تحمل قناة:</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> request <span class="hljs-keyword">struct</span> {
	reply <span class="hljs-keyword">chan</span>&lt;- <span class="hljs-type">string</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">worker</span><span class="hljs-params">(in &lt;-<span class="hljs-keyword">chan</span> request)</span></span> {
	<span class="hljs-keyword">for</span> req := <span class="hljs-keyword">range</span> in {
		req.reply &lt;- <span class="hljs-string">&quot;done&quot;</span>
	}
}
</code></pre>
<p>هذا النمط هو أساس تجمّعات العمال (worker pools): طلبات تدخل، وكل طلب يحمل قناته الخاصة للرد. وسنستخدمه في مشروع القالب عند معالجة المهام الخلفية.</p>
<p><img src="/arabic-cs-library/images/go-production/effective-methods-concurrency.webp" alt="لقطة من الفيديو: التهيئة والطرائق والتزامن"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li>الفيديو: <a href="https://www.youtube.com/watch?v=pstmrHZeJd4&amp;t=2414s">Effective GO</a> — أقسام «Initialization and init» و«Blank identifier» و«Interfaces and embedding» و«Concurrency and channels» و«Panic and recover»</li>
<li><a href="https://go.dev/doc/effective_go#blank">Effective Go: The blank identifier</a> و<a href="https://go.dev/doc/effective_go#embedding">Embedding</a></li>
<li><a href="https://go.dev/doc/effective_go#panic">Effective Go: Panic</a> و<a href="https://go.dev/doc/effective_go#recover">Recover</a></li>
<li><a href="https://go.dev/wiki/CodeReviewComments#interface-checks">Go Code Review Comments: Interface checks</a></li>
</ul>
`,t={book:s,chapter:"go",chapterTitle:e,slug:n,title:a,headings:c,html:o};export{s as book,p as chapter,e as chapterTitle,t as default,c as headings,o as html,n as slug,a as title};
