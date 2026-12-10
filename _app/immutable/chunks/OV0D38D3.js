const n="hono",s="guides",e="الأدلة",o="index",c="الترحيل إلى v5",a=[{depth:2,id:"جرب-الإصدار-المرشح",text:"جرّب الإصدار المرشح"},{depth:2,id:"esm-فقط",text:"ESM فقط"},{depth:2,id:"محولات-بيئة-التشغيل-حزم-منفصلة",text:"محوّلات بيئة التشغيل حزم منفصلة"},{depth:2,id:"onerror-و-notfound-تسجيل-وسيط-قابل-للتوجيه",text:"onError() و notFound() تسجيل وسيط قابل للتوجيه"},{depth:2,id:"الأخطاء-المرمية-غير-error-تذهب-إلى-onerror",text:"الأخطاء المرميّة غير Error تذهب إلى onError"},{depth:2,id:"getcolorenabledasync-يزال",text:"getColorEnabledAsync() يُزال"},{depth:2,id:"creqquery-قد-يرجع-undefined-القيم",text:"c.req.query() قد يُرجع undefined القيم"},{depth:2,id:"creqjson-يرجع-unknown",text:"c.req.json() يُرجع unknown"},{depth:2,id:"cjson-يطلق-خطأ-لقيمة-غير-قابلة-للتسلسل-كـ-json",text:"c.json() يُطلق خطأً لقيمة غير قابلة للتسلسل كـ JSON"},{depth:2,id:"مطابقة-أحرف-البدل-متطابقة-في-كل-موجه",text:"مطابقة أحرف البدل متطابقة في كل موجّه"},{depth:2,id:"إزالة-الميزات-المهملة",text:"إزالة الميزات المهملة"},{depth:3,id:"appmount",text:"app.mount()"},{depth:3,id:"appfire",text:"app.fire()"},{depth:3,id:"creqmatchedroutes-و-creqroutepath",text:"c.req.matchedRoutes و c.req.routePath"},{depth:3,id:"خيارات-خطاف-ssg",text:"خيارات خطاف SSG"},{depth:3,id:"أخرى",text:"أخرى"}],t=`<p>يبقي Hono v5 النواة صغيرة وينقل الباقي حولها. تسرد هذه الصفحة التغييرات الجذرية (breaking changes) منذ v4 وكيفية تحديث الكود.</p>
<h2 id="جرب-الإصدار-المرشح">جرّب الإصدار المرشح</h2>
<pre><code class="language-sh">npm install hono@next
</code></pre>
<h2 id="esm-فقط">ESM فقط</h2>
<p><code>hono</code> يُنشَر كـ ESM فقط. تمت إزالة بنية CommonJS.</p>
<p>على Node.js، يُشترط الإصدار 22.12 أو أحدث. <code>require('hono')</code> لا يزال يعمل هناك، لأن Node.js 22.12 يمكنه <code>require()</code> وحدات <code>ES</code>.</p>
<h2 id="محولات-بيئة-التشغيل-حزم-منفصلة">محوّلات بيئة التشغيل حزم منفصلة</h2>
<p>محوّلات بيئة التشغيل (runtime adapters) ضمن <code>hono/&lt;runtime&gt;</code> لم تعد مُضمّنة مع <code>hono</code>. ثبِّت الحزمة المقابلة واستورِد منها.</p>
<table>
<thead>
<tr>
<th>قبل</th>
<th>بعد</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>hono/aws-lambda</code></td>
<td><code>@hono/aws-lambda</code></td>
</tr>
<tr>
<td><code>hono/bun</code></td>
<td><code>@hono/bun</code></td>
</tr>
<tr>
<td><code>hono/cloudflare-workers</code></td>
<td><code>@hono/cloudflare-workers</code></td>
</tr>
<tr>
<td><code>hono/deno</code></td>
<td><code>@hono/deno</code></td>
</tr>
<tr>
<td><code>hono/lambda-edge</code></td>
<td><code>@hono/lambda-edge</code></td>
</tr>
<tr>
<td><code>hono/netlify</code></td>
<td><code>@hono/netlify</code></td>
</tr>
<tr>
<td><code>hono/service-worker</code></td>
<td><code>@hono/service-worker</code></td>
</tr>
<tr>
<td><code>hono/vercel</code></td>
<td><code>@hono/vercel</code></td>
</tr>
</tbody>
</table>
<pre><code class="language-ts"><span class="hljs-comment">// Before</span>
<span class="hljs-keyword">import</span> { serveStatic } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;hono/bun&#x27;</span>

<span class="hljs-comment">// After</span>
<span class="hljs-keyword">import</span> { serveStatic } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@hono/bun&#x27;</span>
</code></pre>
<p><code>hono/cloudflare-pages</code> تتم إزالته دون بديل. توصي Cloudflare باستخدام Workers مع أصول ثابتة (static assets)، لذا استخدم <code>hono</code> على Workers بدلاً من ذلك.</p>
<p><code>hono/adapter</code> (<code>env()</code> و <code>getRuntimeKey()</code>) يبقى في <code>hono</code>.</p>
<h2 id="onerror-و-notfound-تسجيل-وسيط-قابل-للتوجيه"><bdi><code>onError()</code> و <code>notFound</bdi>()</code> تسجيل وسيط قابل للتوجيه</h2>
<p><code>onError()</code> يقبل الآن البرمجيات الوسيطة (middleware) باستخدام <code>(c, next)</code> التوقيع بدلاً من <code>(err, c)</code>. اقرأ الخطأ من <code>c.error</code>:</p>
<pre><code class="language-ts"><span class="hljs-comment">// From</span>
app.<span class="hljs-title function_">onError</span>(<span class="hljs-function">(<span class="hljs-params">err, c</span>) =&gt;</span> {
  <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">error</span>(err)
  <span class="hljs-keyword">return</span> c.<span class="hljs-title function_">text</span>(<span class="hljs-string">&#x27;Custom Error&#x27;</span>, <span class="hljs-number">500</span>)
})

<span class="hljs-comment">// To</span>
app.<span class="hljs-title function_">onError</span>(<span class="hljs-function">(<span class="hljs-params">c</span>) =&gt;</span> {
  <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">error</span>(c.<span class="hljs-property">error</span>)
  <span class="hljs-keyword">return</span> c.<span class="hljs-title function_">text</span>(<span class="hljs-string">&#x27;Custom Error&#x27;</span>, <span class="hljs-number">500</span>)
})
</code></pre>
<p><code>notFound((c) =&gt; c.text('Not Found', 404))</code> يحافظ على نفس صيغة المعالج الواحد (single-handler). تقبل كلتا الواجهتين أيضًا مسارًا اختياريًا وعدة وسائط:</p>
<pre><code class="language-ts">app.<span class="hljs-title function_">notFound</span>(
  <span class="hljs-string">&#x27;/api/*&#x27;</span>,
  <span class="hljs-title function_">async</span> (c, next) =&gt; {
    c.<span class="hljs-title function_">header</span>(<span class="hljs-string">&#x27;x-not-found&#x27;</span>, <span class="hljs-string">&#x27;api&#x27;</span>)
    <span class="hljs-keyword">await</span> <span class="hljs-title function_">next</span>()
  },
  <span class="hljs-function">(<span class="hljs-params">c</span>) =&gt;</span> c.<span class="hljs-title function_">text</span>(<span class="hljs-string">&#x27;API resource not found&#x27;</span>, <span class="hljs-number">404</span>)
)
</code></pre>
<p>تنطبق قواعد التوجيه التالية على كلٍّ من واجهتي API:</p>
<ul>
<li>التسجيلات تُجمَّع (compose) بدلًا من استبدال المعالج السابق. أعد استجابة لإيقاف السلسلة، أو استدعِ <code>next()</code> للتفويض.</li>
<li>المسارات مستقلة عن طريقة HTTP للطلب، وهي نسبية إلى <code>basePath()</code>. حذف المسار يسجّل <code>*</code> ضمن المسار الأساسي الحالي.</li>
<li><code>route()</code> يستورد معالجات التطبيق الفرعي (sub-app)، بما في ذلك <code>notFound()</code> المعالجات. التطبيقات الفرعية الأكثر تداخلًا بعمق لها الأولوية؛ عند نفس العمق، تعمل المعالجات بترتيب التسجيل، وليس بترتيب خصوصية المسار.</li>
<li>تتطابق النطاقات (scopes) مع مسار الطلب، بغض النظر عن التطبيق الذي سجل المسار الأصلي. لا تزال معاملات الطلب تأتي من المسار الأصلي، وليس من نطاق الاحتياط (fallback scope).</li>
</ul>
<p><code>notFound()</code> تعمل الوسيطة (middleware) لكلٍّ من الطلبات غير المتطابقة والصريحة <code>c.notFound()</code> الاستدعاءات. إذا وصلت السلسلة إلى نهايتها دون استجابة نهائية، يتم استخدام معالج الأخطاء المدمج أو معالج عدم العثور (not-found). الأخطاء المُرماة من <code>onError()</code> يتم التعامل مع الوسائط (middleware) بواسطة معالج الأخطاء المدمج (built-in error handler) بدلًا من تسربها من <code>app.fetch()</code>.</p>
<h2 id="الأخطاء-المرمية-غير-error-تذهب-إلى-onerror">الأخطاء المرميّة غير Error تذهب إلى <code>onError</code></h2>
<p>أي قيمة من نوع غير Error تُلقى من معالج أو وسيطة، مثل سلسلة نصية أو كائن بسيط، تذهب الآن إلى <code>onError</code> مُغلّف في <code>Error</code>. القيمة الأصلية متاحة كـ <code>c.error.cause</code>، وتُستخدم سلسلة نصية مرفوعة (thrown) أيضًا كـ <code>c.error.message</code>. لم يعد ينتشر خارج <code>app.fetch()</code>.</p>
<h2 id="getcolorenabledasync-يزال"><bdi><code>getColorEnabledAsync</bdi>()</code> يُزال</h2>
<p><code>getColorEnabledAsync()</code> من <code>hono/utils/color</code> أُزيل. استخدم <code>getColorEnabled()</code> وتمرير الارتباطات على Cloudflare Workers. الـ <code>logger()</code> تقوم الوسيطة (middleware) بهذا بنفسها، لذا لا تحتاج إلى أي تغيير.</p>
<pre><code class="language-ts"><span class="hljs-comment">// Before</span>
<span class="hljs-keyword">const</span> enabled = <span class="hljs-keyword">await</span> <span class="hljs-title function_">getColorEnabledAsync</span>()

<span class="hljs-comment">// After</span>
<span class="hljs-keyword">const</span> enabled = <span class="hljs-title function_">getColorEnabled</span>(c.<span class="hljs-property">env</span>)
</code></pre>
<h2 id="creqquery-قد-يرجع-undefined-القيم"><bdi><code>c.req.query</bdi>()</code> قد يُرجع <code>undefined</code> القيم</h2>
<p><code>c.req.query()</code> و <code>c.req.queries()</code> بدون مفتاح تُعيد الآن <code>Record&lt;string, string | undefined&gt;</code> و <code>Record&lt;string, string[] | undefined&gt;</code>، لأنه قد يكون المفتاح غائبًا.</p>
<pre><code class="language-ts"><span class="hljs-comment">// Before</span>
<span class="hljs-keyword">const</span> { name } = c.<span class="hljs-property">req</span>.<span class="hljs-title function_">query</span>() <span class="hljs-comment">// string</span>

<span class="hljs-comment">// After</span>
<span class="hljs-keyword">const</span> { name } = c.<span class="hljs-property">req</span>.<span class="hljs-title function_">query</span>() <span class="hljs-comment">// string | undefined</span>
</code></pre>
<h2 id="creqjson-يرجع-unknown"><bdi><code>c.req.json</bdi>()</code> يُرجع <code>unknown</code></h2>
<p><code>c.req.json()</code> يُرجع <code>Promise&lt;unknown&gt;</code> بدلاً من <code>Promise&lt;any&gt;</code>. مرّر النوع صراحةً، أو استخدم <code>c.req.valid()</code> باستخدام مُدقِّق.</p>
<pre><code class="language-ts"><span class="hljs-comment">// Before</span>
<span class="hljs-keyword">const</span> body = <span class="hljs-keyword">await</span> c.<span class="hljs-property">req</span>.<span class="hljs-title function_">json</span>() <span class="hljs-comment">// any</span>

<span class="hljs-comment">// After</span>
<span class="hljs-keyword">const</span> body = <span class="hljs-keyword">await</span> c.<span class="hljs-property">req</span>.<span class="hljs-property">json</span>&lt;{ <span class="hljs-attr">name</span>: <span class="hljs-built_in">string</span> }&gt;()
</code></pre>
<h2 id="cjson-يطلق-خطأ-لقيمة-غير-قابلة-للتسلسل-كـ-json"><bdi><code>c.json</bdi>()</code> يُطلق خطأً لقيمة غير قابلة للتسلسل كـ JSON</h2>
<p><code>c.json(undefined)</code> كان يُعيد جسمًا فارغًا. الآن يُطلق <code>TypeError</code>، مثل <code>Response.json()</code>. الأمر نفسه ينطبق على دالة أو رمز (symbol).</p>
<h2 id="مطابقة-أحرف-البدل-متطابقة-في-كل-موجه">مطابقة أحرف البدل متطابقة في كل موجّه</h2>
<p>A <code>*</code> في نهاية المقطع يكون حرف بدل (wildcard) في كل موجّه (router)، وقد لا يطابق أي شيء. <code>*</code> في منتصف مقطع (segment)، مثل <code>/x*y</code>، ليس حرف بدل. المقطع الذي يكون فقط <code>*</code> يطابق مقطعًا واحدًا غير فارغ.</p>
<table>
<thead>
<tr>
<th>المسار</th>
<th>المسار</th>
<th>v5</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>/x*/y</code></td>
<td><code>/x/y</code></td>
<td>تطابق</td>
</tr>
<tr>
<td><code>/x*/y</code></td>
<td><code>/xz/y</code></td>
<td>تطابق</td>
</tr>
<tr>
<td><code>/x*/y</code></td>
<td><code>/x/z/y</code></td>
<td>لا تطابق</td>
</tr>
<tr>
<td><code>/x*y</code></td>
<td><code>/xay</code></td>
<td>لا تطابق</td>
</tr>
<tr>
<td><code>/wild/*/card</code></td>
<td><code>/wild//card</code></td>
<td>لا تطابق</td>
</tr>
</tbody>
</table>
<p>لم يطابق TrieRouter و PatternRouter <code>/x*/y</code> إلى <code>/xz/y</code> سابقًا. في RegExpRouter، <code>/x*/y</code> و <code>/x/*</code> لا يمكن تسجيلهما معًا ويُطلق <code>UnsupportedPathError</code>، لذلك يتراجع SmartRouter إلى TrieRouter.</p>
<h2 id="إزالة-الميزات-المهملة">إزالة الميزات المهملة</h2>
<h3 id="appmount"><code>app.mount()</code></h3>
<p>استخدم <a href="https://hono.dev/docs/middleware/builtin/mount">تركيب البرمجية الوسيطة</a> بدلاً من ذلك.</p>
<pre><code class="language-ts"><span class="hljs-keyword">import</span> { mount } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;hono/mount&#x27;</span>

<span class="hljs-comment">// Before</span>
app.<span class="hljs-title function_">mount</span>(<span class="hljs-string">&#x27;/itty-router&#x27;</span>, ittyRouter.<span class="hljs-property">handle</span>)

<span class="hljs-comment">// After</span>
app.<span class="hljs-title function_">all</span>(<span class="hljs-string">&#x27;/itty-router/*&#x27;</span>, <span class="hljs-title function_">mount</span>(ittyRouter.<span class="hljs-property">handle</span>))
</code></pre>
<h3 id="appfire"><code>app.fire()</code></h3>
<p>استخدم <code>fire()</code> من <code>@hono/service-worker</code> بدلاً من ذلك.</p>
<pre><code class="language-ts"><span class="hljs-keyword">import</span> { fire } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@hono/service-worker&#x27;</span>

<span class="hljs-comment">// Before</span>
app.<span class="hljs-title function_">fire</span>()

<span class="hljs-comment">// After</span>
<span class="hljs-title function_">fire</span>(app)
</code></pre>
<h3 id="creqmatchedroutes-و-creqroutepath"><code>c.req.matchedRoutes</code> و <code>c.req.routePath</code></h3>
<p>استخدم <code>matchedRoutes()</code> و <code>routePath()</code> من <code>hono/route</code> بدلاً من ذلك.</p>
<pre><code class="language-ts"><span class="hljs-keyword">import</span> { routePath } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;hono/route&#x27;</span>

<span class="hljs-comment">// Before</span>
app.<span class="hljs-title function_">get</span>(<span class="hljs-string">&#x27;/posts/:id&#x27;</span>, <span class="hljs-function">(<span class="hljs-params">c</span>) =&gt;</span> c.<span class="hljs-title function_">text</span>(c.<span class="hljs-property">req</span>.<span class="hljs-property">routePath</span>))

<span class="hljs-comment">// After</span>
app.<span class="hljs-title function_">get</span>(<span class="hljs-string">&#x27;/posts/:id&#x27;</span>, <span class="hljs-function">(<span class="hljs-params">c</span>) =&gt;</span> c.<span class="hljs-title function_">text</span>(<span class="hljs-title function_">routePath</span>(c)))
</code></pre>
<h3 id="خيارات-خطاف-ssg">خيارات خطاف SSG</h3>
<p>الـ <code>beforeRequestHook</code>, <code>afterResponseHook</code>، و <code>afterGenerateHook</code> خيارات <code>toSSG()</code> تُزال. مرّرها كإضافة (plugin) عبر <code>plugins</code> بدلاً من ذلك. <code>defaultPlugin()</code>، الذي يتخطى الاستجابات غير 200، يُطبَّق فقط عندما <code>plugins</code> مُحذوف، لذا أضفه صراحةً إذا احتجته.</p>
<pre><code class="language-ts"><span class="hljs-keyword">import</span> { defaultPlugin, toSSG } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;hono/ssg&#x27;</span>

<span class="hljs-comment">// Before</span>
<span class="hljs-title function_">toSSG</span>(app, fs, { beforeRequestHook })

<span class="hljs-comment">// After</span>
<span class="hljs-title function_">toSSG</span>(app, fs, { <span class="hljs-attr">plugins</span>: [{ beforeRequestHook }, <span class="hljs-title function_">defaultPlugin</span>()] })
</code></pre>
<h3 id="أخرى">أخرى</h3>
<ul>
<li>برمجيات Bearer Auth الوسيطة - <code>noAuthenticationHeaderMessage</code>, <code>invalidAuthenticationHeaderMessage</code>، و <code>invalidTokenMessage</code> أُزيلت. استخدم <code>noAuthenticationHeader.message</code>, <code>invalidAuthenticationHeader.message</code>، و <code>invalidToken.message</code> بدلاً من ذلك.</li>
<li>برمجية وسيطة لخدمة الملفات الثابتة - <code>pathResolve</code> أُزيل الخيار. لم يعد يُستخدم.</li>
<li>مساعد SSG - <code>SSG_DISABLED_RESPONSE</code> أُزيل. استخدم <code>X_HONO_DISABLE_SSG_HEADER_KEY</code> بدلاً من ذلك.</li>
<li><code>timingSafeEqual()</code> في <code>hono/utils/buffer</code> يقبل السلاسل النصية فقط. أما <code>hashFunction</code> خيار وسيطي المصادقة الأساسية (Basic Auth) ومصادقة الحامل (Bearer Auth) مُعرَّف بنوع <code>(input: string) =&gt; string | null | Promise&lt;string | null&gt;</code> وفقًا لذلك.</li>
<li><code>getQueryStrings()</code> في <code>hono/utils/url</code> يُزال. استخدم <code>URL</code> <code>API</code> بدلاً من ذلك.</li>
<li><code>UnOfficalStatusCode</code> في <code>hono/utils/http-status</code> أُزيل. استخدم <code>UnofficialStatusCode</code> بدلاً من ذلك.</li>
</ul>
`,d={book:n,chapter:s,chapterTitle:e,slug:o,title:c,headings:a,html:t};export{n as book,s as chapter,e as chapterTitle,d as default,a as headings,t as html,o as slug,c as title};
