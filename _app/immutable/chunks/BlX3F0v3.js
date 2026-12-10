const s="patterns-dev",a="react",n="أنماط React وNext.js",l="streaming-ssr",p="البث مع العرض في جانب الخادم",t=[{depth:2,id:"واجهتا-البث-في-react-18",text:"واجهتا البث في React 18+"},{depth:2,id:"البث-على-node-باستخدام-rendertopipeablestream",text:"البث على Node باستخدام renderToPipeableStream"}],e=`<p>للعرض في جانب الخادم (server-side rendering، SSR) الكلاسيكي مشكلة حجز للاستجابة (buffering). ينفذ الخادم العرض كاملًا — بما في ذلك كل عملية جلب بيانات غير متزامنة تحتاجها الصفحة — ولا يكتب استجابة HTML واحدة إلا بعدها. إذا استغرق أبطأ جلب في الصفحة 800 مللي ثانية، سينتظر المستخدم 800 مللي ثانية على الأقل قبل رسم <em>أي</em> محتوى. إذ تحتجز أسرع أجزاء الصفحة رهينة لأبطئها.</p>
<p>يعالج SSR بالبث (streaming SSR) ذلك بالسماح لـ React بإرسال HTML إلى المتصفح فور توفّره. يُرسل الهيكل (shell)، أي الترويسة والتنقل وواجهة التخطيط وكل ما لا يعتمد على بيانات غير متزامنة، فورًا. أما الأجزاء البطيئة — المغلّفة بـ \`\` — فتُبث لاحقًا كقطع ضمن استجابة HTTP نفسها، ويحل كل جزء محل بديل احتياطي (fallback) كان ظاهرًا مسبقًا.</p>
<p>يبدأ المتصفح التحليل فور وصول البايتات. ينخفض TTFB لأن الخادم لا ينتظر. وينخفض LCP عادةً لأن المحتوى الرئيسي موجود في المقطع الأول. يرى المستخدم حركة — تتحول العناصر النائبة إلى محتوى حقيقي — بدلًا من التحديق في علامة تبويب فارغة.</p>
<h2 id="واجهتا-البث-في-react-18">واجهتا البث في React 18+</h2>
<p>أعادت React 18 تصميم واجهات الخادم حول البث. وهناك واجهتان حسب بيئة التشغيل:</p>
<ul>
<li><strong><code>renderToPipeableStream</code></strong> — لـ Node.js. تُعيد تدفقًا قابلًا للتوجيه (Pipeable stream) تستدعي <code>pipe()</code> لإرساله في الاستجابة. وتستخدم الاستدعاءات <code>onShellReady</code> و<code>onAllReady</code> و<code>onError</code>.</li>
<li><strong><code>renderToReadableStream</code></strong> — لبيئات Web/Edge مثل Cloudflare Workers وVercel Edge وDeno وBun. تُعيد <code>Promise</code> تحتوي على <code>ReadableStream</code> من Web يمكنك إعادته بوصفه جسم الاستجابة.</li>
</ul>
<p>أُزيلت <code>renderToNodeStream</code> الأقدم في React 19. إذا كنت تصون خادمًا ما زال يستخدمها، فهذه هي عملية الانتقال المطلوبة؛ لأنها لا تدعم \`\` أو أيًا من ضمانات البث الموضحة أدناه.</p>
<h2 id="البث-على-node-باستخدام-rendertopipeablestream">البث على Node باستخدام <code>renderToPipeableStream</code></h2>
<p>إليك إعدادًا كاملًا لـ SSR بالبث في صفحة لوحة معلومات تحليلية. يُعرض الهيكل فورًا، بينما يعلّق كل من الرسم البياني وخلاصة النشاط الأخير تنفيذه على عمليات الجلب الخاصة به ويُبث كل منهما بصورة مستقلة.</p>
<pre><code class="language-javascript"><span class="hljs-comment">// server.jsx</span>
<span class="hljs-keyword">import</span> express <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;express&quot;</span>;
<span class="hljs-keyword">import</span> { renderToPipeableStream } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;react-dom/server&quot;</span>;
<span class="hljs-keyword">import</span> <span class="hljs-title class_">Dashboard</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;./Dashboard&quot;</span>;\\n
<span class="hljs-keyword">const</span> app = <span class="hljs-title function_">express</span>();\\n
app.<span class="hljs-title function_">get</span>(<span class="hljs-string">&quot;/&quot;</span>, <span class="hljs-function">(<span class="hljs-params">req, res</span>) =&gt;</span> {
<span class="hljs-keyword">let</span> didError = <span class="hljs-literal">false</span>;\\n
<span class="hljs-keyword">const</span> { pipe, abort } = <span class="hljs-title function_">renderToPipeableStream</span>(<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Dashboard</span> /&gt;</span></span>, {
<span class="hljs-attr">bootstrapModules</span>: [<span class="hljs-string">&quot;/static/client.js&quot;</span>],
<span class="hljs-title function_">onShellReady</span>(<span class="hljs-params"></span>) {
res.<span class="hljs-property">statusCode</span> = didError ? <span class="hljs-number">500</span> : <span class="hljs-number">200</span>;
res.<span class="hljs-title function_">setHeader</span>(<span class="hljs-string">&quot;Content-Type&quot;</span>, <span class="hljs-string">&quot;text/html&quot;</span>);
<span class="hljs-title function_">pipe</span>(res);
},
<span class="hljs-title function_">onShellError</span>(<span class="hljs-params">error</span>) {
res.<span class="hljs-property">statusCode</span> = <span class="hljs-number">500</span>;
res.<span class="hljs-title function_">setHeader</span>(<span class="hljs-string">&quot;Content-Type&quot;</span>, <span class="hljs-string">&quot;text/html&quot;</span>);
res.<span class="hljs-title function_">send</span>(<span class="hljs-string">&quot;&lt;h1&gt;Dashboard unavailable&lt;/h1&gt;&quot;</span>);
},
<span class="hljs-title function_">onError</span>(<span class="hljs-params">error</span>) {
didError = <span class="hljs-literal">true</span>;
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">error</span>(error);
},
});\\n
<span class="hljs-comment">// Drop the connection if a client hangs for too long.</span>
<span class="hljs-built_in">setTimeout</span>(abort, <span class="hljs-number">10_000</span>);
});\\n
app.<span class="hljs-title function_">listen</span>(<span class="hljs-number">3000</span>);<span class="hljs-string">\`\`</span><span class="hljs-string">\`

وها هي الصفحة نفسها، مع اعتمادَي بيانات يعلّقان التنفيذ:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-comment">// Dashboard.jsx</span>
<span class="hljs-keyword">import</span> { <span class="hljs-title class_">Suspense</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;react&quot;</span>;
<span class="hljs-keyword">import</span> <span class="hljs-title class_">ChartCard</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;./ChartCard&quot;</span>;
<span class="hljs-keyword">import</span> <span class="hljs-title class_">ActivityFeed</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;./ActivityFeed&quot;</span>;\\n
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Dashboard</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">return</span> (

<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">body</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">header</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">h1</span>&gt;</span>Analytics<span class="hljs-tag">&lt;/<span class="hljs-name">h1</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">nav</span>&gt;</span>{/* always-fast nav */}<span class="hljs-tag">&lt;/<span class="hljs-name">nav</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">header</span>&gt;</span>\\n
<span class="hljs-tag">&lt;<span class="hljs-name">Suspense</span> <span class="hljs-attr">fallback</span>=<span class="hljs-string">{</span>&lt;<span class="hljs-attr">ChartCardSkeleton</span> /&gt;</span>}&gt;
<span class="hljs-tag">&lt;<span class="hljs-name">ChartCard</span> /&gt;</span> {/* fetches a slow time series */}
<span class="hljs-tag">&lt;/<span class="hljs-name">Suspense</span>&gt;</span>\\n
<span class="hljs-tag">&lt;<span class="hljs-name">Suspense</span> <span class="hljs-attr">fallback</span>=<span class="hljs-string">{</span>&lt;<span class="hljs-attr">ActivityFeedSkeleton</span> /&gt;</span>}&gt;
<span class="hljs-tag">&lt;<span class="hljs-name">ActivityFeed</span> /&gt;</span> {/* fetches the last 50 events */}
<span class="hljs-tag">&lt;/<span class="hljs-name">Suspense</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">body</span>&gt;</span></span>

);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

ما يراه المتصفح، بالترتيب:

- **الهيكل**، أي HTML والترويسة والتنقل وهيكلَي التحميل — يُرسل عند إطلاق \`</span>onShellReady<span class="hljs-string">\`.
- **أيهما ينتهي أولًا من البيانات** — يُبث HTML الخاص به مع سكربت مضمّن يستبدل الهيكل المقابل.
- **الآخر**، عند جاهزيته.

إذا حُلّت خلاصة النشاط خلال 80 مللي ثانية والرسم البياني خلال 600 مللي ثانية، فسيرى المستخدم خلاصة النشاط عند 80 مللي ثانية بدلًا من انتظار 600 كاملة. بدت الصفحة أسرع سبع مرات.

## \`</span>onShellReady<span class="hljs-string">\` مقابل \`</span>onAllReady<span class="hljs-string">\`

تمثل الاستدعاءان نوايا مختلفة جوهريًا:

- **\`</span>onShellReady<span class="hljs-string">\`** يُطلق في اللحظة التي يصبح فيها كل ما هو *خارج* حدود \`</span><span class="hljs-string">\` قابلًا للعرض. وهذا هو الخيار الذي تريده للمستخدمين؛ أرسل الهيكل في أقرب وقت ممكن ودع البقية تبث.
- **\`</span>onAllReady<span class="hljs-string">\`** لا يُطلق إلا عند عرض الشجرة كاملة، بما في ذلك محتوى كل حدود \`</span><span class="hljs-string">\`. استخدمه مع العملاء الذين لا يستطيعون معالجة التحديثات المبثوطة أو لا يريدون ذلك، مثل بعض زواحف البحث وعرض البريد الإلكتروني وأدوات جلب معاينات بطاقات التواصل ومصدّرات RSS.

النمط الشائع هو اكتشاف \`</span>user-agent<span class="hljs-string">\` واختيار الاستدعاء المناسب:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">const</span> isCrawler = <span class="hljs-regexp">/bot|crawler|spider|crawling/i</span>.<span class="hljs-title function_">test</span>(req.<span class="hljs-property">headers</span>[<span class="hljs-string">&quot;user-agent&quot;</span>] || <span class="hljs-string">&quot;&quot;</span>);\\n
<span class="hljs-keyword">const</span> { pipe } = <span class="hljs-title function_">renderToPipeableStream</span>(<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">App</span> /&gt;</span></span>, {
<span class="hljs-attr">bootstrapModules</span>: [<span class="hljs-string">&quot;/static/client.js&quot;</span>],
[isCrawler ? <span class="hljs-string">&quot;onAllReady&quot;</span> : <span class="hljs-string">&quot;onShellReady&quot;</span>]() {
res.<span class="hljs-property">statusCode</span> = didError ? <span class="hljs-number">500</span> : <span class="hljs-number">200</span>;
res.<span class="hljs-title function_">setHeader</span>(<span class="hljs-string">&quot;Content-Type&quot;</span>, <span class="hljs-string">&quot;text/html&quot;</span>);
<span class="hljs-title function_">pipe</span>(res);
},
<span class="hljs-title function_">onError</span>(<span class="hljs-params">err</span>) {
didError = <span class="hljs-literal">true</span>;
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">error</span>(err);
},
});<span class="hljs-string">\`\`</span><span class="hljs-string">\`

## البث على الحافة (edge) باستخدام \`</span>renderToReadableStream<span class="hljs-string">\`

لا تملك بيئات الحافة تدفقات Node؛ بل تستخدم \`</span><span class="hljs-title class_">Web</span> <span class="hljs-title class_">Streams</span><span class="hljs-string">\`. الشكل مشابه، لكن الواجهة قائمة على \`</span><span class="hljs-title class_">Promise</span><span class="hljs-string">\`:

\`</span><span class="hljs-string">\`\`</span>python
<span class="hljs-comment">// edge-handler.jsx</span>
<span class="hljs-keyword">import</span> { renderToReadableStream } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;react-dom/server&quot;</span>;
<span class="hljs-keyword">import</span> <span class="hljs-title class_">App</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;./App&quot;</span>;\\n
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> {
<span class="hljs-keyword">async</span> <span class="hljs-title function_">fetch</span>(<span class="hljs-params">request</span>) {
<span class="hljs-keyword">let</span> didError = <span class="hljs-literal">false</span>;\\n
<span class="hljs-keyword">const</span> stream = <span class="hljs-keyword">await</span> <span class="hljs-title function_">renderToReadableStream</span>(<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">App</span> /&gt;</span></span>, {
<span class="hljs-attr">bootstrapModules</span>: [<span class="hljs-string">&quot;/static/client.js&quot;</span>],
<span class="hljs-title function_">onError</span>(<span class="hljs-params">err</span>) {
didError = <span class="hljs-literal">true</span>;
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">error</span>(err);
},
});\\n
<span class="hljs-comment">// Wait for the shell before responding — analogous to onShellReady.</span>
<span class="hljs-keyword">await</span> stream.<span class="hljs-property">allReady</span>; <span class="hljs-comment">// omit this to flush as early as possible</span>
<span class="hljs-comment">// Or, for crawlers, wait for the whole tree:</span>
<span class="hljs-comment">// await stream.allReady;\\n</span>
<span class="hljs-keyword">return</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">Response</span>(stream, {
<span class="hljs-attr">status</span>: didError ? <span class="hljs-number">500</span> : <span class="hljs-number">200</span>,
<span class="hljs-attr">headers</span>: { <span class="hljs-string">&quot;content-type&quot;</span>: <span class="hljs-string">&quot;text/html&quot;</span> },
});
},
};<span class="hljs-string">\`\`</span><span class="hljs-string">\`

تُحل Promise التي تعيدها \`</span>renderToReadableStream<span class="hljs-string">\` فور جاهزية الهيكل. أما التدفق نفسه فيملك Promise اسمها \`</span>allReady<span class="hljs-string">\` يمكنك انتظارها متى احتجت الشجرة كاملة، كما في حالة زاحف البحث. وإذا لم تنتظر أي شيء بعد Promise الأولية، يبدأ بث الاستجابة فورًا.

## الترطيب مع البث

الترطيب في عالم البث هو نظير العرض: فور وصول كل مقطع، يطابق React في العميل عقد DOM الجديدة بشيفرة المكوّنات ويربط مستمعي أحداثها. وهذه هي **الترطيب الانتقائي (selective hydration)**، ولها خاصيتان مهمتان:

- **يتم الترطيب على شكل مقاطع.** تُرطَّب حدود \`</span><span class="hljs-string">\` بصورة مستقلة عن بقية الصفحة. فيستطيع المستخدم التفاعل مع التنقل بينما لا يزال الرسم البياني قيد التحميل.
- **تفوق إدخال المستخدم.** إذا ضغط المستخدم زرًا في منطقة لم تُرطَّب بعد، فإن React يعطي أولوية لترطيب *تلك* المنطقة أولًا. ويمنع الترطيب الانتقائي أسوأ أشكال الوادي الغريب، حيث تضيع نقرة بصمت لأن الترطيب كان مشغولًا في مكان آخر.

في جانب العميل، استخدم \`</span>hydrateRoot<span class="hljs-string">\`:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-comment">// client.jsx</span>
<span class="hljs-keyword">import</span> { hydrateRoot } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;react-dom/client&quot;</span>;
<span class="hljs-keyword">import</span> <span class="hljs-title class_">App</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;./App&quot;</span>;\\n
<span class="hljs-title function_">hydrateRoot</span>(<span class="hljs-variable language_">document</span>, <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">App</span> /&gt;</span></span>);<span class="hljs-string">\`\`</span><span class="hljs-string">\`

أُزيلت \`</span><span class="hljs-title class_">ReactDOM</span>.<span class="hljs-property">hydrate</span><span class="hljs-string">\` في React 19. إذا ما زلت تستخدمها، فالتبديل إلى \`</span>hydrateRoot<span class="hljs-string">\` هو مسار الترقية.

## حدود الأخطاء ليست اختيارية مع البث

بعد إرسال الهيكل، لا يستطيع خطأ في مكوّن أعمق تغيير رمز حالة HTTP. الخيارات المتاحة هي فقط: (أ) استبدال المنطقة المتأثرة بديل احتياطي في التدفق، أو (ب) ترك React تفككها في العميل أثناء الترطيب. ويتطلب الخياران Error Boundary.

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;<span class="hljs-title class_">ErrorBoundary</span> fallback={<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">p</span>&gt;</span>Could not load reviews.<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span></span>}&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Suspense</span> <span class="hljs-attr">fallback</span>=<span class="hljs-string">{</span>&lt;<span class="hljs-attr">ReviewSkeleton</span> /&gt;</span>}&gt;
<span class="hljs-tag">&lt;<span class="hljs-name">Reviews</span> <span class="hljs-attr">productId</span>=<span class="hljs-string">{id}</span> /&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">Suspense</span>&gt;</span></span>
&lt;/<span class="hljs-title class_">ErrorBoundary</span>&gt;<span class="hljs-string">\`\`</span><span class="hljs-string">\`

النمط هو: لُف كل منطقة مبثوطة داخل *حد أخطاء* وحد Suspense معًا. يتولى حد Suspense حالة «ما زال قيد التحميل»، ويتولى حد الأخطاء حالة «اكتمل التحميل لكن فشل».

لاسترجاع الأخطاء بأمان، خصّص \`</span>onError<span class="hljs-string">\` في \`</span>renderToPipeableStream<span class="hljs-string">\` مكان التسجيل؛ أما حد الأخطاء فهو المكان الذي تعرض فيه واجهة بديلة.

## البث في Next.js

يتولى App Router كل ذلك نيابةً عنك. يتحول أي ملف \`</span>loading.<span class="hljs-property">tsx</span><span class="hljs-string">\` في مقطع مسار تلقائيًا إلى حد \`</span><span class="hljs-string">\`، وأي مكوّن خادمي غير متزامن يعلّق التنفيذ يُبث عند حل بياناته.

\`</span><span class="hljs-string">\`\`</span>javascript
app/dashboard/
layout.<span class="hljs-property">tsx</span>       &lt;-- always renders, flushed first
loading.<span class="hljs-property">tsx</span>      &lt;-- <span class="hljs-title class_">Suspense</span> fallback <span class="hljs-keyword">for</span> the page
page.<span class="hljs-property">tsx</span>         &lt;-- <span class="hljs-keyword">async</span>, can fetch data
@analytics/
loading.<span class="hljs-property">tsx</span>
page.<span class="hljs-property">tsx</span>       &lt;-- parallel route, streams independently
error.<span class="hljs-property">tsx</span>        &lt;-- error boundary<span class="hljs-string">\`\`</span><span class="hljs-string">\`

لا تكتب \`</span>renderToPipeableStream<span class="hljs-string">\` مباشرة؛ فـ Next.js تستدعيه، أو تكافئه على الحافة، نيابةً عنك وتربط البث وفق اصطلاحات الملفات هذه. وتكون النتيجة هي نفسها: يُرسل التخطيط الساكن فورًا، وتُبث البيانات البطيئة، ويتولى الترطيب الانتقائي التفاعلية.

## تكلفة البث

البث ليس مجانيًا. وفيما يلي بعض الأمور التي ينبغي الانتباه إليها:

- **لا يمكنك تغيير ترويسات الاستجابة بعد المقطع الأول.** رمز الحالة و\`</span><span class="hljs-title class_">Set</span>-<span class="hljs-title class_">Cookie</span><span class="hljs-string">\` وإعادة التوجيه وترويسات الأمان — تتخذ كلها قراراتها قبل الإرسال الأول. إذا كان مكوّن أعمق سيؤدي إلى 404، فيمكنك عرض رسالة خطأ داخل البث، لكن رمز حالة الاستجابة يثبت عند 200.
- **تتعطل بعض البرمجيات الوسيطة.** أي شيء يجمع الاستجابة كاملة، كضغط بصورة خاطئة أو إعدادات معينة لـ WAF أو CDN، يبطل البث كليًا. تحقق باستخدام \`</span>curl<span class="hljs-string">\` وراقب أن \`</span><span class="hljs-title class_">Transfer</span>-<span class="hljs-title class_">Encoding</span>: chunked<span class="hljs-string">\` يتصرف فعليًا كتدفق.
- **يبدو TTFB أقل من التجربة الفعلية.** تصل البايتة الأولى سريعًا، لكنها قد تكون الهيكل وحده. قارن SSR بالبث بـ SSR من دون بث عبر LCP وINP، لا TTFB وحده.
- **يغير Suspense أنماط جلب البيانات.** يجب أن يستخدم المكوّن الذي يعلّق التنفيذ طبقة بيانات متوافقة مع Suspense، إما hook \`</span><span class="hljs-title function_">use</span>()<span class="hljs-string">\` في React، أو وسيط إطار عمل مثل \`</span>fetch<span class="hljs-string">\` في Next.js و\`</span>useLoaderData<span class="hljs-string">\` في Remix، أو مكتبة تتكيف مثل \`</span>useSuspenseQuery<span class="hljs-string">\` في TanStack Query. ولا يعلّق \`</span>useEffect<span class="hljs-string">\` العادي التنفيذ.

## متى يكون SSR بالبث الخيار الصحيح

| ملف الصفحة | هل تستخدم SSR بالبث؟ |
| --- | --- |
| لوحة معلومات تضم عدة عمليات جلب بطيئة | نعم — أكبر مكسب. |
| صفحة تسويق وكل بياناتها ساكنة | لا — استخدم SSG أو PPR. |
| صفحة محمية بالمصادقة وتضم عملية جلب سريعة واحدة | اختياري — المكاسب صغيرة إذا لم يكن هناك ما يتداخل زمنيًا. |
| تحديثات بيانات مباشرة وآنية | يتولى SSR بالبث الرسم الأولي؛ استخدم WebSocket أو SSE للتحديثات المستمرة. |
| صفحات تحتاج زواحف البحث إلى عرضها كاملة | نعم، لكن استخدم \`</span>onAllReady<span class="hljs-string">\` لهذا النوع من العملاء. |

ينسجم SSR بالبث بصفة خاصة مع **العرض الجزئي المسبق (Partial Prerendering)**، حيث يُبث هيكل ساكن قبل بدء أي عمل ديناميكي، ومع **مكوّنات React الخادمية (React Server Components)**، التي تستطيع تنفيذ جلب بياناتها في الخادم من دون المساهمة في حزمة العميل. ويبدأ النمط التالي في هذه السلسلة، **الترطيب التدريجي (Progressive Hydration)**، من حيث يتوقف SSR بالبث — في حل مسألة *كم* من JavaScript ينبغي إرساله كي تصبح الصفحة تفاعلية، لا مجرد كيفية رسم HTML لها.
</span></code></pre>
`,r={book:s,chapter:a,chapterTitle:n,slug:l,title:p,headings:t,html:e};export{s as book,a as chapter,n as chapterTitle,r as default,t as headings,e as html,l as slug,p as title};
