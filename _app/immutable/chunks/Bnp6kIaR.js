const s="go-production",t="go",n="برمجة Go الاحترافية من الصفر",e="openapi",o="OpenAPI وتوليد التوثيق",a=[{depth:2,id:"العقبة-الأولى",text:"العقبة الأولى"},{depth:2,id:"المشكلة-في-go",text:"المشكلة في Go"},{depth:2,id:"حله-مخطط-واحد-في-مستودع-واحد",text:"حلّه: مخطط واحد في مستودع واحد"},{depth:2,id:"تقديم-الملف-من-go",text:"تقديم الملف من Go"},{depth:2,id:"لمن-يصلح-هذا",text:"لمن يصلح هذا"},{depth:2,id:"المراجع",text:"المراجع"}],p=`<h2 id="العقبة-الأولى">العقبة الأولى</h2>
<p>هذا الدرس يبدأ من ملاحظة عن العقبات الذهنية التي تُبطئ من يبدأ Go، لا من قواعد اللغة. والعقبة الأولى هي توثيق الـ API.</p>
<p>كل مهندس باك-إند يعمل مع OpenAPI (المعروف أيضًا بـ Swagger): ملف يصف المسارات والمدخلات والمخرجات، ويُستخدم لتوليد التوثيق، وتوليد مكتبات العميل، والتحقق من الطلبات. وفي بيئات TypeScript وPython (ومعها FastAPI) يبدأ هذا الملف من الشيفرة نفسها: تكتب المخطط مرة في مكان واحد، فيتولّد منه كل شيء.</p>
<h2 id="المشكلة-في-go">المشكلة في Go</h2>
<p>معظم مشاريع Go الشهيرة ما زالت تعتمد على التوثيق المكتوب في تعليقات فوق كل معالج:</p>
<pre><code class="language-go"><span class="hljs-comment">// @Summary      Create user</span>
<span class="hljs-comment">// @Tags         users</span>
<span class="hljs-comment">// @Accept       json</span>
<span class="hljs-comment">// @Produce      json</span>
<span class="hljs-comment">// @Success      201  {object}  User</span>
<span class="hljs-comment">// @Router       /users [post]</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">createUser</span><span class="hljs-params">(c echo.Context)</span></span> <span class="hljs-type">error</span> { ... }
</code></pre>
<p>هذا يعمل، لكنه هشّ. التعليق ينفصل عن الشيفرة بسهولة، ويُنسى عند تغيير الحقل، ويضيع في تعارض الدمج، ويملأ الملف تعليقات لا يقرأها أحد. والفيديو يروي أنه بسبب هذه النقطة تحديدًا توقّف عن تعلّم Go أسابيع في بدايته.</p>
<h2 id="حله-مخطط-واحد-في-مستودع-واحد">حلّه: مخطط واحد في مستودع واحد</h2>
<p>الطريقة التي وصل إليها تعتمد على مستودع أحادي (monorepo):</p>
<ul>
<li><strong><code>backend/</code></strong>: شيفرة Go، وفيها البنى (models) التي تقابل جداول قاعدة البيانات.</li>
<li><strong><code>packages/zod/</code></strong>: مخططات Zod بالـ TypeScript، تصف الشكل نفسه.</li>
<li><strong><code>packages/openapi/</code></strong>: عقود ts-rest: لكل مسار ملخّصه ووصفه ومدخلاته ومخرجاته.</li>
</ul>
<p>ثم سكربت توليد يقرأ العقود، ويتحقق من الحالات الحدّية، ويُخرج <code>openapi.json</code>، ويضع نسخة منه في <code>backend/static/</code>.</p>
<p>والثمن معلن: تكتب البنية مرتين، مرة في Go ومرة في Zod. والمقابل أن المخطط صار مصدرًا واحدًا يُستخدم في التحقق على الخادم، وفي توليد مكتبة العميل، وفي التوثيق. والفيديو يعتبر الثمن مقبولًا لأنه يمنع الانفصال بين ما يقوله التوثيق وما تفعله الشيفرة.</p>
<h2 id="تقديم-الملف-من-go">تقديم الملف من Go</h2>
<p>على جهة Go يبقى العمل بسيطًا: مسار نظام (<code>/docs</code>) يقرأ قالب HTML صغيرًا، ويحمّل <code>openapi.json</code>، ويعرضه بواجهة Scalar عبر سكربت من CDN.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(h *Handler)</span></span> Docs(c echo.Context) <span class="hljs-type">error</span> {
	<span class="hljs-keyword">return</span> c.File(<span class="hljs-string">&quot;static/openapi.html&quot;</span>)
}
</code></pre>
<p>لا مكتبة توثيق في Go، ولا تعليقات، ولا وسوم. الملف يُولَّد في مكان آخر ويُقدَّم كما هو.</p>
<h2 id="لمن-يصلح-هذا">لمن يصلح هذا</h2>
<p>الفيديو صريح: من يعمل في Go وحدها ولم يمسّ بيئة TypeScript سيجد هذا التصميم غريبًا وغير ضروري. والفكرة ليست أن هذا هو الحل الوحيد، بل أن مشكلة التوثيق في Go حقيقية، وأن من يجدها عائقًا أمام التقدّم يستحق أن يعرف أن حلًّا عمليًا موجود، ولو جاء من خارج عالم Go.</p>
<p><img src="/arabic-cs-library/images/go-production/openapi.webp" alt="لقطة من الفيديو: OpenAPI وتوليد التوثيق"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li>الفيديو: <a href="https://www.youtube.com/watch?v=wqL6h5n0tq0&amp;t=114s">Why Learning Go Feels Slow?</a> — قسمَا «Introduction» و«OpenAPI and doc generation»</li>
<li><a href="https://spec.openapis.org/oas/latest.html">OpenAPI Specification</a> و<a href="https://scalar.com/">Scalar</a></li>
<li><a href="https://ts-rest.com/">ts-rest</a> و<a href="https://zod.dev/">Zod</a></li>
<li><a href="https://github.com/swaggo/swag">swaggo/swag</a> — النمط التعليقي الشائع في Go</li>
<li><a href="https://go.dev/doc/modules/managing-dependencies">Go: Managing dependencies</a> — تنظيم المستودع متعدد الحزم</li>
</ul>
`,c={book:s,chapter:"go",chapterTitle:n,slug:e,title:o,headings:a,html:p};export{s as book,t as chapter,n as chapterTitle,c as default,a as headings,p as html,e as slug,o as title};
