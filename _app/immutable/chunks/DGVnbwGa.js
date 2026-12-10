const s="kinney",n="enterprise-ui",a="واجهات المؤسسات",e="server-components-and-streaming",l="مكوّنات الخادم والتصيير المتدفّق من الخادم",t=[{depth:2,id:"server-components-are-about-where-code-runs-مكونات-الخادم-تتعلق-بأين-تعمل-الشيفرة",text:"Server components are about where code runs (مكوّنات الخادم تتعلق بأين تعمل الشيفرة)"},{depth:2,id:"the-serverclient-boundary-is-a-module-boundary-الحد-بين-الخادم-والعميل-حد-وحدات",text:"The server/client boundary is a module boundary (الحدّ بين الخادم والعميل حدّ وحدات)"},{depth:2,id:"rendertopipeablestream-is-the-node-streaming-ssr-api-rendertopipeablestream-هي-واجهة-البث-في-ssr-لبيئة-node",text:"renderToPipeableStream is the Node streaming SSR API (renderToPipeableStream هي واجهة البث في SSR لبيئة Node)"},{depth:2,id:"streaming-ssr-is-suspense-aware-html-delivery-التصيير-المتدفق-من-الخادم-تسليم-html-واع-بـsuspense",text:"Streaming SSR is Suspense-aware HTML delivery (التصيير المتدفّق من الخادم تسليم HTML واعٍ بـSuspense)"},{depth:2,id:"where-server-functions-fit-أين-تقع-دوال-الخادم",text:"Where server functions fit (أين تقع دوال الخادم)"},{depth:2,id:"a-practical-architecture-معمارية-عملية",text:"A practical architecture (معمارية عملية)"},{depth:2,id:"common-mistakes-أخطاء-شائعة",text:"Common mistakes (أخطاء شائعة)"},{depth:2,id:"the-short-version-النسخة-المختصرة",text:"The short version (النسخة المختصرة)"}],p=`<p>أنظف طريقة لفهم هذه المنظومة هي الفصل بين التنفيذ والتسليم. فمكوّنات <strong>server (الخادم)</strong> (Server Components) تقرّر أي شيفرة تعمل مسبقًا على server. و<code>'use client'</code> تحدّد أي الوحدات تنتمي إلى المتصفح. وـ <strong>rendering (التصيير)</strong> من server (SSR) يقرّر هل يحوّل React النتيجة إلى HTML على server. وـ rendering المتدفّق من server يقرّر هل يُرسل ذلك HTML دفعة واحدة أم تدريجيًا، عادةً حول حدود Suspense. ويستطيع React الجمع بين كل هذه، لكنها تحلّ مشكلات مختلفة.</p>
<p>وهذا نموذج ذهني مفيد لطلب واحد:</p>
<pre><code>request
  → render Server Components, combine with Client Component code
  → server-render the result to HTML
  → stream the shell
  → stream later Suspense chunks as they resolve
  → hydrate interactive client islands in the browser
</code></pre>
<h2 id="server-components-are-about-where-code-runs-مكونات-الخادم-تتعلق-بأين-تعمل-الشيفرة"><bdi>Server components are about where code runs </bdi>(مكوّنات الخادم تتعلق بأين تعمل الشيفرة)</h2>
<p>تُصيّر مكوّنات server في بيئة منفصلة عن تطبيق العميل—وReact <a href="https://react.dev/reference/rsc/server-components">صريح</a> في أن هذه البيئة منفصلة حتى عن خادم SSR. ويمكنها العمل مرة واحدة وقت البناء في CI أو مع كل طلب على خادم ويب. وهذا يجعلها موطنًا مناسبًا لتكوين المسارات، والوصول إلى البيانات من جهة server، وقراءات نظام الملفات، والمكتبات المكلفة التي لا تريدها في حزمة المتصفح. وهي تدعم أيضًا المكوّنات <code>async</code>، فيمكنك استخدام <code>await</code> أثناء rendering بدل التنقل عبر تأثيرات العميل وطلبات واجهة برمجية إضافية.</p>
<p>والعائد حزم عميل أصغر وتحميل بيانات أبسط. والمقايضة واضحة بالقدر نفسه: مكوّنات server لا تُرسل إلى المتصفح، فلا تستطيع استخدام واجهات المتصفح التفاعلية مثل <code>useState</code> أو معالجات الأحداث أو معظم الخُطّافات. وعندما تحتاج التفاعل، تركّب مكوّن خادم <em>مع</em> مكوّن عميل بدل محاولة جعل جزء server يؤدي عمل المتصفح الذي لم يُقصد له قط.</p>
<p>وتفصيل دقيق لكن مهم: لا توجد توجيهية تعلّم ملفًا كمكوّن خادم. فـ<a href="https://react.dev/reference/rsc/server-components">وثائق React تقول صراحةً</a> إن <code>'use server'</code> <em>ليست</em> لمكوّنات server—بل لدوال server. مهمة مختلفة، ونظام بيئي واحد. وقد ثبّت React 19 مكوّنات server نفسها، لكن واجهات المُجمِّع والإطار المستخدمة لتنفيذ RSC لا تتبع semver عبر الإصدارات الفرعية لـReact 19.x بعد. وعمليًا، هذا يعني أن معظم الفرق ينبغي أن تستخدم RSC عبر إطار بدل تنفيذ التكامل يدويًا.</p>
<h2 id="the-serverclient-boundary-is-a-module-boundary-الحد-بين-الخادم-والعميل-حد-وحدات"><bdi>The server/client boundary is a module boundary </bdi>(الحدّ بين الخادم والعميل حدّ وحدات)</h2>
<p>تنشئ <code>'use client'</code> حدًا في <strong>شجرة اعتماد الوحدات</strong>، لا في شجرة rendering. فبمجرد أن تُعلَّم وحدة بـ<code>'use client'</code>، تصير تلك الوحدة وشجرة اعتمادها العابرة بكاملها شيفرة تُقيَّم في العميل. وReact <a href="https://react.dev/reference/rsc/use-client">صريح في هذا</a>: <strong>code (الشيفرة)</strong> في شجرة وحدات العميل تُرسل إلى العميل ويعمل بها. ولهذا فإن وضع <code>'use client'</code> في أعلى الشجرة مكلف—فهو يوسّع مقدار code التي تُشحن إلى المتصفح.</p>
<p>والحدّ أيضًا لا يتبع التداخل بين الآباء والأبناء. فمكوّن عميل ما زال يستطيع تصيير مكوّن خادم باستقبال JSX مُنشأ سابقًا كخواص أو <code>children</code>. ومثال React نفسه يجعل القاعدة صريحة: علاقات rendering بين الآباء والأبناء لا تضمن بيئة تصيير واحدة، لأن الحدّ يعيش في رسم الاستيراد، لا في شجرة المكوّنات.</p>
<p>والنتيجتان العمليتان:</p>
<ol>
<li><strong>أبقِ <code>'use client'</code> في أدنى موضع ممكن</strong>—ويُفضّل على أصغر ورقة تفاعلية، لا على الصفحة أو التخطيط أو وحدة المسار.</li>
<li><strong>أبقِ البيانات العابرة للحدود قابلة للتسلسل.</strong> فوReact يشترط أن تكون الخصائص المنتقلة من مكوّنات server إلى مكوّنات العميل قابلة للتسلسل. والوحدات المساعدة المشتركة يمكن أن تُقيَّم على أي من الجانبين حسب من يستوردها، لذا يلزم أن تبقى محايدة تجاه البيئة ما لم تقسمها عن قصد.</li>
</ol>
<p>وهذا شكل ذلك عمليًا:</p>
<pre><code class="language-typescript"><span class="hljs-comment">// Expandable.tsx</span>
<span class="hljs-string">&#x27;use client&#x27;</span>;

<span class="hljs-keyword">import</span> { useState, <span class="hljs-keyword">type</span> <span class="hljs-title class_">ReactNode</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;react&#x27;</span>;

<span class="hljs-keyword">export</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Expandable</span>(<span class="hljs-params">{ children }: { children: ReactNode }</span>) {
  <span class="hljs-keyword">const</span> [open, setOpen] = <span class="hljs-title function_">useState</span>(<span class="hljs-literal">false</span>);

  <span class="hljs-keyword">return</span> (
    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">section</span>&gt;</span>
      <span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">onClick</span>=<span class="hljs-string">{()</span> =&gt;</span> setOpen((v) =&gt; !v)}&gt;{open ? &#x27;Hide&#x27; : &#x27;Show&#x27;}<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span>
      {open ? children : null}
    <span class="hljs-tag">&lt;/<span class="hljs-name">section</span>&gt;</span></span>
  );
}
</code></pre>
<pre><code class="language-typescript"><span class="hljs-comment">// Page.tsx</span>
<span class="hljs-keyword">import</span> { <span class="hljs-title class_">Expandable</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;./Expandable&#x27;</span>;

<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Page</span>(<span class="hljs-params"></span>) {
  <span class="hljs-keyword">const</span> article = <span class="hljs-keyword">await</span> <span class="hljs-title function_">getArticle</span>();

  <span class="hljs-keyword">return</span> (
    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">main</span>&gt;</span>
      <span class="hljs-tag">&lt;<span class="hljs-name">h1</span>&gt;</span>{article.title}<span class="hljs-tag">&lt;/<span class="hljs-name">h1</span>&gt;</span>
      <span class="hljs-tag">&lt;<span class="hljs-name">Expandable</span>&gt;</span>
        <span class="hljs-tag">&lt;<span class="hljs-name">ArticleBody</span> <span class="hljs-attr">article</span>=<span class="hljs-string">{article}</span> /&gt;</span>
      <span class="hljs-tag">&lt;/<span class="hljs-name">Expandable</span>&gt;</span>
    <span class="hljs-tag">&lt;/<span class="hljs-name">main</span>&gt;</span></span>
  );
}

<span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">ArticleBody</span>(<span class="hljs-params">{ article }: { article: Article }</span>) {
  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">dangerouslySetInnerHTML</span>=<span class="hljs-string">{{</span> <span class="hljs-attr">__html:</span> <span class="hljs-attr">article.html</span> }} /&gt;</span></span>;
}
</code></pre>
<p>فـ<code>Expandable</code> شيفرة عميل لأن وحدتها معلَّمة بـ<code>'use client'</code>. أما <code>ArticleBody</code> فما زال مكوّن خادم لأن server أنشأ ذلك JSX قبل تسليمه إلى غلاف العميل. الشجرة نفسها، وبيئات تنفيذ مختلفة. والقاعدة متسقة بمجرد أن تفكّر بالوحدات لا بالتداخل.</p>
<h2 id="rendertopipeablestream-is-the-node-streaming-ssr-api-rendertopipeablestream-هي-واجهة-البث-في-ssr-لبيئة-node"><bdi><code>renderToPipeableStream</code> is the Node streaming SSR API </bdi>(<code>renderToPipeableStream</code> هي واجهة البث في SSR لبيئة Node)</h2>
<p>إن كنت تُجري SSR منخفض المستوى في Node، فـ<a href="https://react.dev/reference/react-dom/server/renderToPipeableStream"><code>renderToPipeableStream</code></a> هي نقطة الدخول الأساسية للخادم. فهي تصيّر شجرة React إلى دفق Node.js وتعيد <code>pipe</code> و<code>abort</code>.</p>
<blockquote>
<p><strong>ملاحظة</strong></p>
<p>هذه الواجهة خاصة بـNode. أضاف React 19.2 دعم <code>renderToReadableStream</code> في Node، لكن فريق React ما زال يوصي بواجهات Node Streams في Node لأنها أسرع هناك، ولأن Web Streams لا تدعم الضغط افتراضيًا.</p>
</blockquote>
<p>وعلى هذا المستوى، يتوقع React أن تمثّل الشجرة المُصيَّرة المستند كاملًا، لذا يصيّر تطبيقك العلوي عادةً <code>&lt;html&gt;</code>، لا مقطع محتوى فقط. و<code>bootstrapScripts</code> يوجّه المتصفح إلى حزمة العميل، ويستخدم العميل <code>hydrateRoot</code> لوصل التفاعل بـHTML المولَّد من server.</p>
<pre><code class="language-typescript"><span class="hljs-keyword">import</span> express <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;express&#x27;</span>;
<span class="hljs-keyword">import</span> { renderToPipeableStream } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;react-dom/server&#x27;</span>;
<span class="hljs-keyword">import</span> { <span class="hljs-title class_">App</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;./App&#x27;</span>;

<span class="hljs-keyword">const</span> app = <span class="hljs-title function_">express</span>();

app.<span class="hljs-title function_">get</span>(<span class="hljs-string">&#x27;*&#x27;</span>, <span class="hljs-function">(<span class="hljs-params">req, res</span>) =&gt;</span> {
  <span class="hljs-keyword">let</span> didError = <span class="hljs-literal">false</span>;

  <span class="hljs-keyword">const</span> { pipe, abort } = <span class="hljs-title function_">renderToPipeableStream</span>(<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">App</span> <span class="hljs-attr">url</span>=<span class="hljs-string">{req.url}</span> /&gt;</span></span>, {
    <span class="hljs-attr">bootstrapScripts</span>: [<span class="hljs-string">&#x27;/static/client.js&#x27;</span>],

    <span class="hljs-title function_">onShellReady</span>(<span class="hljs-params"></span>) {
      res.<span class="hljs-property">statusCode</span> = didError ? <span class="hljs-number">500</span> : <span class="hljs-number">200</span>;
      res.<span class="hljs-title function_">setHeader</span>(<span class="hljs-string">&#x27;Content-Type&#x27;</span>, <span class="hljs-string">&#x27;text/html; charset=utf-8&#x27;</span>);
      <span class="hljs-title function_">pipe</span>(res);
    },

    <span class="hljs-title function_">onShellError</span>(<span class="hljs-params">error</span>) {
      <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">error</span>(error);
      res.<span class="hljs-property">statusCode</span> = <span class="hljs-number">500</span>;
      res.<span class="hljs-title function_">setHeader</span>(<span class="hljs-string">&#x27;Content-Type&#x27;</span>, <span class="hljs-string">&#x27;text/html; charset=utf-8&#x27;</span>);
      res.<span class="hljs-title function_">end</span>(<span class="hljs-string">&#x27;&lt;!doctype html&gt;&lt;h1&gt;Something went wrong&lt;/h1&gt;&#x27;</span>);
    },

    <span class="hljs-title function_">onError</span>(<span class="hljs-params">error</span>) {
      didError = <span class="hljs-literal">true</span>;
      <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">error</span>(error);
    },
  });

  <span class="hljs-built_in">setTimeout</span>(<span class="hljs-function">() =&gt;</span> <span class="hljs-title function_">abort</span>(), <span class="hljs-number">10_000</span>);
});
</code></pre>
<p>وتقابل النداءات الراجعة مراحل محدّدة من rendering:</p>
<ul>
<li><strong><code>onShellReady</code></strong> يعمل عندما يكون الهيكل قد صُيّر—النقطة الطبيعية لضبط الترويسات وبدء البث.</li>
<li><strong><code>onAllReady</code></strong> ينتظر حتى يكتمل rendering <em>كاملًا</em>. استخدمه عندما تريد HTML نهائيًا بدل مقاطع تدريجية (الزواحف، والتوليد الساكن).</li>
<li><strong><code>onShellError</code></strong> يعمل عند الأعطال قبل إصدار أي بايت—وما زال بوسعك إرسال مستند احتياطي ورمز 500.</li>
<li><strong><code>onError</code></strong> يرى أخطاء server القابلة للاسترداد وغير القابلة له معًا.</li>
<li><strong><code>abort()</code></strong> يوقف الانتظار، ويفرّغ الواجهات الاحتياطية أثناء التحميل، ويترك العميل يكمل الباقي.</li>
</ul>
<p>وأكبر مأخذ تشغيلي هو رموز الحالة. فبمجرد أن تبدأ البث، لا تستطيع تغيير حالة الاستجابة. وتوجيه React: فكّر من حيث الهيكل مقابل كل ما داخل حدود Suspense. فإن فشل الهيكل، فما زال <code>onShellError</code> قادرًا على إرسال 500. وإن فشل شيء <em>داخل</em> حدّ Suspense، فغالبًا يستطيع React التعافي في العميل، ويمكنك مع ذلك أن تختار بث الهيكل وإرجاع 200.</p>
<h2 id="streaming-ssr-is-suspense-aware-html-delivery-التصيير-المتدفق-من-الخادم-تسليم-html-واع-بـsuspense"><bdi>Streaming SSR is Suspense-aware HTML delivery </bdi>(التصيير المتدفّق من الخادم تسليم HTML واعٍ بـSuspense)</h2>
<p>ليس rendering المتدفّق من server مجرد «إرسال البايتات أبكر»، بل ينسّقه Suspense في React. و<strong>الهيكل</strong> هو جزء الصفحة الواقع خارج أي حدّ Suspense. وعندما تقع منطقة أبطأ داخل <code>&lt;Suspense&gt;</code>، يبثّ React الهيكل أولًا، ويصدر الواجهة الاحتياطية لتلك المنطقة، ثم يبثّ لاحقًا HTML المكتمل مع سكربت مضمّن يستبدل الواجهة الاحتياطية بالمحتوى الحقيقي. وتتيح لك حدود Suspense المتداخلة كشف الصفحة على مراحل بدل انتظار أبطأ جزء.</p>
<p>و<a href="https://react.dev/reference/react-dom/server/renderToPipeableStream">يحذّر React</a> من النسخة الكسولة من هذا النمط حيث تلفّ التطبيق كامل في حدّ Suspense جذري واحد. فإن فعلت ذلك، فليس هيكلك إلا مؤشر تحميل. والهدف الأفضل هيكل يبدو أدنى ما يمكن لكنه مكتمل—تخطيط حقيقي، وإطار الصفحة، وسياق يكفي ليتوجّه المستخدم فورًا بينما تمتلئ المناطق الأبطأ.</p>
<p>كما أن البث لا يحتاج إلى انتظار تحميل React نفسه في المتصفح قبل ظهور HTML الأولي. لكن مصادر البيانات الممكَّنة بـSuspense وحدها تشارك. ويشير React حاليًا إلى جلب البيانات عبر Suspense الذي يديره الإطار، وإلى <code>lazy</code>، وإلى <code>use</code> على وعد. وهو <a href="https://react.dev/reference/react-dom/server/renderToPipeableStream">يقول صراحةً</a> إن Suspense <em>لا</em> يكتشف البيانات المجلوبة داخل Effect أو معالج حدث. فإن كان نموذج بياناتك ما زال «صيّر، ثم <code>useEffect</code>، ثم اجلب»، فأنت لا تستفيد من rendering المتدفّق من server فعليًا.</p>
<pre><code class="language-typescript"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">Suspense</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;react&#x27;</span>;
<span class="hljs-keyword">import</span> { <span class="hljs-title class_">SearchBox</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;./SearchBox&#x27;</span>; <span class="hljs-comment">// &#x27;use client&#x27;</span>

<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Page</span>(<span class="hljs-params"></span>) {
  <span class="hljs-keyword">const</span> hero = <span class="hljs-keyword">await</span> <span class="hljs-title function_">getHero</span>();

  <span class="hljs-keyword">return</span> (
    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">main</span>&gt;</span>
      <span class="hljs-tag">&lt;<span class="hljs-name">Hero</span> <span class="hljs-attr">data</span>=<span class="hljs-string">{hero}</span> /&gt;</span>
      <span class="hljs-tag">&lt;<span class="hljs-name">SearchBox</span> /&gt;</span>
      <span class="hljs-tag">&lt;<span class="hljs-name">Suspense</span> <span class="hljs-attr">fallback</span>=<span class="hljs-string">{</span>&lt;<span class="hljs-attr">RecommendationsSkeleton</span> /&gt;</span>}&gt;
        <span class="hljs-tag">&lt;<span class="hljs-name">Recommendations</span> /&gt;</span>
      <span class="hljs-tag">&lt;/<span class="hljs-name">Suspense</span>&gt;</span>
    <span class="hljs-tag">&lt;/<span class="hljs-name">main</span>&gt;</span></span>
  );
}

<span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Recommendations</span>(<span class="hljs-params"></span>) {
  <span class="hljs-keyword">const</span> items = <span class="hljs-keyword">await</span> <span class="hljs-title function_">getRecommendations</span>();
  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">RecommendationsList</span> <span class="hljs-attr">items</span>=<span class="hljs-string">{items}</span> /&gt;</span></span>;
}
</code></pre>
<p>فالبانر الرئيسي والتخطيط جزء من الهيكل. و<code>SearchBox</code> يُثبَّت في العميل لأنه مكوّن عميل. أما <code>Recommendations</code> فيُبثّ لاحقًا خلف واجهة احتياطية. هذا هو التركيب الأساسي الذي يواصل React توجيه الناس إليه: مكوّنات server للتركيب الغني بالبيانات، ومكوّنات العميل للتفاعل، وSuspense للكشف التدريجي.</p>
<h2 id="where-server-functions-fit-أين-تقع-دوال-الخادم"><bdi>Where server functions fit </bdi>(أين تقع دوال الخادم)</h2>
<p>دوال server (Server Functions) هي نصف التغيير في هذا النموذج. فالدالة المعلَّمة بـ<a href="https://react.dev/reference/rsc/use-server"><code>'use server'</code></a> قابلة للنداء من شيفرة العميل—يسلسل React الوسائط، ويرسل طلب شبكة إلى server، ويشغّل الدالة هناك، ويسلسل النتيجة عائدةً. وReact صريح جدًا في أن هذه الدوال يجب أن تكون غير متزامنة، وأن تعامل وسائطها كمدخلات غير موثوقة وتصرّح بأي تغييرات.</p>
<p>وعندما تُمرَّر دالة خادم إلى <a href="https://react.dev/reference/react-dom/components/form"><code>&lt;form action&gt;</code></a> من مكوّن خادم، يُحسَّن النموذج تدريجيًا. فيمكن للنموذج أن يُرسل حتى بلا JavaScript أو قبل تحميل شيفرة العميل—وهي قاعدة أفضل بكثير من التجربة المعتادة: «انقر الزر، ولا شيء يحدث حتى تكتمل حزمة التنزيل».</p>
<pre><code class="language-typescript"><span class="hljs-comment">// actions.ts</span>
<span class="hljs-string">&#x27;use server&#x27;</span>;

<span class="hljs-keyword">export</span> <span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">saveSearch</span>(<span class="hljs-params"><span class="hljs-attr">formData</span>: <span class="hljs-title class_">FormData</span></span>) {
  <span class="hljs-keyword">const</span> query = <span class="hljs-title class_">String</span>(formData.<span class="hljs-title function_">get</span>(<span class="hljs-string">&#x27;query&#x27;</span>) ?? <span class="hljs-string">&#x27;&#x27;</span>);
  <span class="hljs-keyword">await</span> <span class="hljs-title function_">persistSearch</span>(query);
}
</code></pre>
<pre><code class="language-typescript"><span class="hljs-comment">// SearchForm.tsx</span>
<span class="hljs-string">&#x27;use client&#x27;</span>;

<span class="hljs-keyword">import</span> { saveSearch } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;./actions&#x27;</span>;

<span class="hljs-keyword">export</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">SearchForm</span>(<span class="hljs-params"></span>) {
  <span class="hljs-keyword">return</span> (
    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">form</span> <span class="hljs-attr">action</span>=<span class="hljs-string">{saveSearch}</span>&gt;</span>
      <span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">name</span>=<span class="hljs-string">&quot;query&quot;</span> /&gt;</span>
      <span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">type</span>=<span class="hljs-string">&quot;submit&quot;</span>&gt;</span>Save<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span>
    <span class="hljs-tag">&lt;/<span class="hljs-name">form</span>&gt;</span></span>
  );
}
</code></pre>
<h2 id="a-practical-architecture-معمارية-عملية"><bdi>A practical architecture </bdi>(معمارية عملية)</h2>
<p>وهذا إعداد افتراضي معقول: أبقِ الصفحات والتخطيطات وتكوين المسارات وقراءات البيانات من جهة server في مكوّنات server. وضع الأدوات التي تحتاج حالة أو تأثيرات أو واجهات متصفح أو معالجات أحداث في مكوّنات العميل. وضع التغييرات في دوال server. وضع حدود Suspense حول المناطق الأبطأ أو الأدنى أولوية كي يستطيع الهيكل البث بأسرع ما يمكن.</p>
<p>وذلك التقسيم يتوافق مع مزايا مكوّنات server وحدودها كما توثقها React، ومع كيف يعرّف <code>renderToPipeableStream</code> الهيكل. وما لم تكن تبني أدوات إطار، دع إطارًا ما يملك نقل RSC وتكامل المُجمِّع—فما زال React يصف تلك الواجهات منخفضة المستوى بأنها غير مستقرة عبر الإصدارات الفرعية 19.x.</p>
<h2 id="common-mistakes-أخطاء-شائعة"><bdi>Common mistakes </bdi>(أخطاء شائعة)</h2>
<p>أسرع طريقة لتضيع هنا هي أن تتعلّم الأسماء وتفوّت الحدود.</p>
<ul>
<li><strong>الظن أن <code>'use server'</code> تعلّم مكوّن خادم.</strong> ليست كذلك. فلا توجد توجيهية لمكوّنات server. و<code>'use server'</code> تعلّم دوال server.</li>
<li><strong>الظن أن الحدّ يتبع تداخل المكوّنات.</strong> لا يتبعه. فالحدّ في شجرة اعتماد الوحدات، لا في شجرة rendering.</li>
<li><strong>تعليم صفحة أو تخطيط بـ<code>'use client'</code>.</strong> فشجرة العميل تضم الاعتمادات العابرة، لذا يمكن أن يتضخم حجم الحزمة أبعد بكثير مما قصدت.</li>
<li><strong>توقع أن يعمل Suspense مع جلب البيانات في <code>useEffect</code>.</strong> لا يكتشف Suspense البيانات المجلوبة في التأثيرات أو معالجات الأحداث. فمصادر البيانات الممكَّنة بـSuspense وحدها (جلب بيانات الإطار، و<code>lazy</code>، و<code>use</code> على وعد) تشارك.</li>
<li><strong>نسيان أن رمز الحالة يُثبَّت بمجرد بدء البث.</strong> فالبث يمنح رسمًا أبكر، لكنه يغيّر نموذج معالجة الأخطاء لديك.</li>
<li><strong>تنفيذ بنية RSC يدويًا.</strong> فواجهات تكامل الإطار والمُجمِّع لا تتبع semver عبر الإصدارات الفرعية 19.x من React. دع إطارًا ما يتولّى ذلك.</li>
</ul>
<h2 id="the-short-version-النسخة-المختصرة"><bdi>The short version </bdi>(النسخة المختصرة)</h2>
<p>مكوّنات server للقراءات الخادمية فقط وتكوين المسارات. ومكوّنات العميل للتفاعل. ودوال server للتغييرات. وSuspense لتقرير ما ينتمي إلى الهيكل وما يمكن كشفه لاحقًا. و<code>renderToPipeableStream</code> عند نقطة دخول Node عندما تريد rendering المتدفّق من server. وبمجرد فصل هذه المسؤوليات، يتوقف النموذج عن الإحساس بأنه غامض ويبدأ في الإحساس بأنه خط أنابيب معقول جدًا—وهذا مذعج، لأنه يعني أن React كانت محقة هذه المرة.</p>
`,r={book:s,chapter:n,chapterTitle:a,slug:e,title:l,headings:t,html:p};export{s as book,n as chapter,a as chapterTitle,r as default,t as headings,p as html,e as slug,l as title};
