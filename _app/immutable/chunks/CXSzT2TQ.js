const s="patterns-dev",a="react",n="أنماط React وNext.js",t="server-side-rendering",l="العرض في جانب الخادم",e=[{depth:2,id:"ما-الذي-يكسبك-إياه-العرض-في-جانب-الخادم",text:"ما الذي يكسبك إياه العرض في جانب الخادم"},{depth:2,id:"خط-عرض-في-جانب-الخادم-حديث-باستخدام-rendertopipeablestream",text:"خط عرض في جانب الخادم حديث باستخدام renderToPipeableStream"},{depth:2,id:"الترطيب-hydration-ولماذا-هو-الجزء-المكلف",text:"الترطيب (hydration)، ولماذا هو الجزء المكلف"},{depth:2,id:"العرض-في-جانب-الخادم-مع-nextjs-app-router",text:"العرض في جانب الخادم مع Next.js App Router"}],p=`<p>العرض في جانب الخادم (Server-side rendering) يحوّل شجرة مكوّنات (component) React إلى HTML على الخادم (server) ويرسل ذلك HTML ضمن الاستجابة الأولية. يرسم المتصفح شيئًا ذا معنى قبل تحليل أي شيفرة JavaScript من التطبيق. وبعد وصول المستند، تعمل React مرة أخرى في جانب العميل (client) وتُطبّق الترطيب (hydration) على ترميز الصفحة — فترفق مستمعي الأحداث وتعيد ربط DOM بشجرة المكوّنات حتى يصبح تفاعليًا.</p>
<p>العرض في جانب الخادم هو الخيار الافتراضي المناسب عندما تعتمد محتويات الصفحة على الطلب — المستخدم المسجّل الدخول، أو كعكة (cookie)، أو مجموعة في اختبار A/B، أو ترويسة تحديد موقع جغرافي — <em>و</em> عندما تُقرأ الصفحة بكثرة تكفي لأن يستحق العرض لكل طلب تكلفته. صفحة تفاصيل منتج مخصّصة لمنطقة المشاهد، ولوحة تحكم تتطلب مصادقة، وصفحة نتائج بحث مُعامَلة بسلسلة الاستعلام (query string): هذه هي موطن العرض في جانب الخادم.</p>
<h2 id="ما-الذي-يكسبك-إياه-العرض-في-جانب-الخادم">ما الذي يكسبك إياه العرض في جانب الخادم</h2>
<table>
<thead>
<tr>
<th>الجانب</th>
<th>النتيجة مع العرض في جانب الخادم</th>
</tr>
</thead>
<tbody>
<tr>
<td>LCP في عمليات التحميل الباردة</td>
<td>أفضل — المحتوى الرئيسي موجود في HTML الأولي.</td>
</tr>
<tr>
<td>تحسين محركات البحث ومعاينات الروابط</td>
<td>ترى زواحف البحث ترميزًا مُعرضًا بالكامل، دون حاجة إلى تنفيذ JS.</td>
</tr>
<tr>
<td>التخصيص</td>
<td>أصلي — ترويسات الطلبات والكعكات وبيانات الجلسة متاحة وقت العرض.</td>
</tr>
<tr>
<td>TTFB</td>
<td>أبطأ من الثابت — العمل يحدث لكل طلب.</td>
</tr>
<tr>
<td>كلفة الخادم</td>
<td>أعلى من الثابت — كل طلب ينفّذ عملية العرض.</td>
</tr>
<tr>
<td>كلفة الترطيب (hydration)</td>
<td>حقيقية — لا يزال جانب العميل يحتاج إلى JS لجعل الواجهة تفاعلية.</td>
</tr>
</tbody>
</table>
<p>يُفهم العرض في جانب الخادم على أفضل نحو بوصفه مقايضة ضد <strong>العرض الثابت (static rendering)</strong> (TTFB أسرع، ودون عمل لكل طلب) وضد <strong>العرض في جانب العميل (CSR)</strong> (كلفة ترطيب أقل بكثير، وأول رسم أصغر حجماً).</p>
<h2 id="خط-عرض-في-جانب-الخادم-حديث-باستخدام-rendertopipeablestream">خط عرض في جانب الخادم حديث باستخدام <code>renderToPipeableStream</code></h2>
<p>استبدلت React 18 واجهات الخادم الأقدم المعتمدة على النصوص بمتغيّرات تعتمد على البث (streaming). على بيئات تشغيل Node تستخدم <code>renderToPipeableStream</code>؛ وعلى بيئات Web/Edge (Cloudflare Workers، Vercel Edge، Deno) تستخدم <code>renderToReadableStream</code>. كلاهما يدعم \`\` للبث الجزئي ويفتح ميزات React المتزامنة على الخادم.</p>
<p>الطرف المقابل في جانب العميل للعرض في جانب الخادم هو <code>hydrateRoot</code> (وليست <code>createRoot</code>، وليست <code>ReactDOM.hydrate</code> القديمة التي أُزيلت في React 19).</p>
<p>إليك خادم Express بسيطًا يعرض صفحة تفاصيل منتج:</p>
<p><code>server.jsx</code> · <code>client.jsx</code> · <code>ProductPage.jsx</code></p>
<pre><code class="language-javascript"><span class="hljs-keyword">import</span> express <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;express&quot;</span>;
<span class="hljs-keyword">import</span> { renderToPipeableStream } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;react-dom/server&quot;</span>;
<span class="hljs-keyword">import</span> <span class="hljs-title class_">ProductPage</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;./ProductPage&quot;</span>;

<span class="hljs-keyword">const</span> app = <span class="hljs-title function_">express</span>();
app.<span class="hljs-title function_">use</span>(<span class="hljs-string">&quot;/static&quot;</span>, express.<span class="hljs-title function_">static</span>(<span class="hljs-string">&quot;dist&quot;</span>));

app.<span class="hljs-title function_">get</span>(<span class="hljs-string">&quot;/products/:id&quot;</span>, <span class="hljs-title function_">async</span> (req, res) =&gt; {
  <span class="hljs-keyword">const</span> product = <span class="hljs-keyword">await</span> <span class="hljs-title function_">loadProduct</span>(req.<span class="hljs-property">params</span>.<span class="hljs-property">id</span>);

<span class="hljs-keyword">let</span> didError = <span class="hljs-literal">false</span>;
  <span class="hljs-keyword">const</span> { pipe } = <span class="hljs-title function_">renderToPipeableStream</span>(
    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">ProductPage</span> <span class="hljs-attr">product</span>=<span class="hljs-string">{product}</span> /&gt;</span></span>,
    {
      <span class="hljs-attr">bootstrapModules</span>: [<span class="hljs-string">&quot;/static/client.js&quot;</span>],
      <span class="hljs-title function_">onShellReady</span>(<span class="hljs-params"></span>) {
        res.<span class="hljs-property">statusCode</span> = didError ? <span class="hljs-number">500</span> : <span class="hljs-number">200</span>;
        res.<span class="hljs-title function_">setHeader</span>(<span class="hljs-string">&quot;Content-Type&quot;</span>, <span class="hljs-string">&quot;text/html&quot;</span>);
        <span class="hljs-title function_">pipe</span>(res);
      },
      <span class="hljs-title function_">onShellError</span>(<span class="hljs-params">err</span>) {
        res.<span class="hljs-property">statusCode</span> = <span class="hljs-number">500</span>;
        res.<span class="hljs-title function_">setHeader</span>(<span class="hljs-string">&quot;Content-Type&quot;</span>, <span class="hljs-string">&quot;text/html&quot;</span>);
        res.<span class="hljs-title function_">send</span>(<span class="hljs-string">&quot;&lt;h1&gt;Something went wrong&lt;/h1&gt;&quot;</span>);
      },
      <span class="hljs-title function_">onError</span>(<span class="hljs-params">err</span>) {
        didError = <span class="hljs-literal">true</span>;
        <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">error</span>(err);
      },
    }
  );
});

app.<span class="hljs-title function_">listen</span>(<span class="hljs-number">3000</span>);
</code></pre>
<p>هناك بعض التفاصيل التي تستحق إبرازها:</p>
<ul>
<li><strong><code>onShellReady</code></strong> يُطلق بمجرد أن يصبح الجزء <em>الخارج</em> لأي حدود من نوع \`\` قابلًا للعرض. فيُرسل الخادم ذلك الهيكل فورًا، فيبدأ المتصفح الرسم بينما تستمر البيانات الأبطأ في الوصول.</li>
<li><strong><code>onAllReady</code></strong> هو الاستدعاء البديل — انتظره بدلًا من ذلك عندما تحتاج إلى HTML الكامل (زواحف البحث التي لا تنفّذ السكربتات المتدفقة، وخلاصات RSS، وعرض البريد الإلكتروني).</li>
<li><strong><code>bootstrapModules</code></strong> تخبر React بأي السكربتات أن تحقنها، بحيث يبدأ الترطيب تلقائيًا عند وصول الهيكل.</li>
<li>يمكن لمكوّن <code>Reviews</code> أن يرمي Promise (عبر طبقة بيانات متوافقة مع Suspense). وعندما يُحلّ، تبثّ React قطعة HTML إضافية <em>مع</em> سكربت مضمّن يستبدل المحتوى الاحتياطي في موضعه. ولا حاجة إلى أي استطلاع (polling) في جانب العميل.</li>
</ul>
<h2 id="الترطيب-hydration-ولماذا-هو-الجزء-المكلف">الترطيب (hydration)، ولماذا هو الجزء المكلف</h2>
<p>الترطيب هو الخطوة التي تمشي فيها React فوق DOM المُعرض على الخادم، وتطابق كل عقدة مع شجرة المكوّنات، وترفق مستمعي الأحداث. وهو لا ينتج أي تغيير مرئي، لكنه يشغّل شجرة المكوّنات كاملةً مرة واحدة على الأقل — ولهذا فإن كلفة الترطيب تساوي تقريبًا كلفة أول عرض في جانب العميل.</p>
<p>هذا يخلق «وادي الغرابة» الخاص بالعرض في جانب الخادم: تبدو الصفحة جاهزة، لكن النقرات والمدخلات تُسقَط بصمت حتى يُحلَّل الحزمة ويكتمل الترطيب. والمقياس الذي تتابعه Google الآن لهذا الغرض هو <strong>التفاعل حتى الرسم التالي (Interaction to Next Paint, INP)</strong>، الذي حلّ محل FID في مؤشرات Core Web Vitals في مارس 2024.</p>
<p>ثلاثة أنماط تخفّض كلفة الترطيب:</p>
<ul>
<li><strong>البث من الخادم (streaming SSR) مع \`\`</strong> يتيح لأجزاء من الصفحة أن تُرطَّب عند وصول شيفرتها، بدلًا من الانتظار حتى الحزمة كاملة.</li>
<li><strong>الترطيب الانتقائي (Selective hydration)</strong> (المدمج في React 18+) يعطي الأولوية لترطيب المكوّن الذي يتفاعل معه المستخدم حاليًا.</li>
<li><strong>مكوّنات خادم React (React Server Components)</strong> تلغي الترطيب لأي مكوّن لا يحتاج إلى أن يكون تفاعليًا — فشيفرته لا تُرسَل أصلًا.</li>
</ul>
<h2 id="العرض-في-جانب-الخادم-مع-nextjs-app-router">العرض في جانب الخادم مع Next.js App Router</h2>
<p>في App Router، يكون العرض من الخادم هو الوضع الافتراضي ولا وجود لـ <code>getServerSideProps</code>. تصبح الصفحة ديناميكية — أي معروضة لكل طلب — فور قراءتها لبيانات وقت الطلب. وقراءة <code>cookies()</code> أو <code>headers()</code> أو <code>searchParams</code> تُدخل المسار تلقائيًا في العرض الديناميكي. (وفي Next.js 15 أصبحت هذه الواجهات غير متزامنة ويجب انتظارها.)</p>
<pre><code class="language-javascript"><span class="hljs-comment">// app/dashboard/page.tsx</span>
<span class="hljs-keyword">import</span> { cookies } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;next/headers&quot;</span>;\\n
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Dashboard</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">const</span> cookieStore = <span class="hljs-keyword">await</span> <span class="hljs-title function_">cookies</span>();
<span class="hljs-keyword">const</span> session = cookieStore.<span class="hljs-title function_">get</span>(<span class="hljs-string">&quot;session&quot;</span>);\\n
<span class="hljs-keyword">const</span> user = <span class="hljs-keyword">await</span> <span class="hljs-title function_">fetchUser</span>(session?.<span class="hljs-property">value</span>);
<span class="hljs-keyword">const</span> widgets = <span class="hljs-keyword">await</span> <span class="hljs-title function_">fetchWidgets</span>(user.<span class="hljs-property">id</span>);\\n
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">section</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">h1</span>&gt;</span>Welcome back, {user.name}<span class="hljs-tag">&lt;/<span class="hljs-name">h1</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">WidgetGrid</span> <span class="hljs-attr">widgets</span>=<span class="hljs-string">{widgets}</span> /&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">section</span>&gt;</span></span>
);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`\`</span>

وهناك أمور تغيّرت في <span class="hljs-title class_">Next</span>.<span class="hljs-property">js</span> <span class="hljs-number">15</span> تؤثر على العرض في جانب الخادم تحديدًا:

- لم تعد استدعاءات <span class="hljs-string">\`fetch()\`</span> **مخزّنة مؤقتًا (cached) افتراضيًا**. أنت تفعّل ذلك لكل طلب عبر <span class="hljs-string">\`fetch(url, { cache: &quot;force-cache&quot; })\`</span> أو خيار <span class="hljs-string">\`next.revalidate\`</span>. وهذا يجعل تمييز العرض من الخادم عن العرض الثابت أسهل في التفكير.
- أصبحت <span class="hljs-string">\`cookies()\`</span> و<span class="hljs-string">\`headers()\`</span> و<span class="hljs-string">\`draftMode()\`</span>، وكذلك <span class="hljs-string">\`params\`</span>/<span class="hljs-string">\`searchParams\`</span> الديناميكية، غير متزامنة ويجب انتظارها.
- يتيح لك التوجيه الجديد <span class="hljs-string">\`&#x27;use cache&#x27;\`</span> (تجريبي، خلف علم) وسم دالة أو مكوّن بأنه قابل للتخزين المؤقت (cacheable) بمعزل عن عمليات الجلب.

## العرض في جانب الخادم على الحافة (<span class="hljs-title class_">Edge</span> <span class="hljs-variable constant_">SSR</span>)

تشغيل العرض في جانب الخادم على بيئة تشغيل حافة (<span class="hljs-title class_">Cloudflare</span> <span class="hljs-title class_">Workers</span>، <span class="hljs-title class_">Vercel</span> <span class="hljs-title class_">Edge</span> <span class="hljs-title class_">Functions</span>، <span class="hljs-title class_">Deno</span> <span class="hljs-title class_">Deploy</span>) ينقل عملية العرض فعليًا إلى قرب المستخدم. ينخفض <span class="hljs-variable constant_">TTFB</span> انخفاضًا حادًا — عادةً من <span class="hljs-number">200</span>–<span class="hljs-number">600</span> مللي ثانية على مصدر مركزي إلى <span class="hljs-number">30</span>–<span class="hljs-number">80</span> مللي ثانية عند الحافة — ويقترب زمن البدء البارد (cold start) في الحوسبة بلا خوادم من الصفر على المنصات الحديثة.

والمقايضات التي يجب وزنها:

- بيئة الحافة هي **مجموعة جزئية من <span class="hljs-title class_">Node</span>** — لا وحدات أصلية (native modules)، ولا نظام ملفات، ودعم محدود لـ <span class="hljs-title class_">Buffer</span>. استخدم <span class="hljs-string">\`renderToReadableStream\`</span> لا <span class="hljs-string">\`renderToPipeableStream\`</span>.
- لدوال الحافة حدود ضيقة للمعالج والذاكرة (عادةً <span class="hljs-number">50</span>–<span class="hljs-number">128</span> ميغابايت وعشرات الأجزاء من الثانية من زمن المعالج لكل طلب).
- لا تزال عمليات جلب البيانات تحتاج إلى الوصول إلى مصدر. إذا كانت قاعدة بياناتك في <span class="hljs-string">\`us-east-1\`</span> وكان عامل الحافة لديك يعمل في ساو باولو، فقد أضفت للتو زمن تأخير. اقترن العرض على الحافة ببيانات مُكرَّرة على الحافة (<span class="hljs-title class_">Cloudflare</span> <span class="hljs-variable constant_">D1</span>، <span class="hljs-title class_">Turso</span>، <span class="hljs-title class_">Upstash</span>، نسخ القراءة في <span class="hljs-title class_">Neon</span>).

## متى *لا* تستخدم العرض في جانب الخادم

- **المحتوى الثابت تمامًا** (الصفحات التسويقية، ومنشورات المدونة، والتوثيق): استخدم العرض الثابت. <span class="hljs-variable constant_">HTML</span> نفسه، ودون كلفة لكل طلب.
- **التطبيقات عالية التفاعل ذات هيكل مستقر** (محرّر بأسلوب <span class="hljs-title class_">Figma</span>): كلفة الترطيب تفوق فائدة العرض في جانب الخادم. العرض في جانب العميل مع هيكل تطبيق يكفي.
- **الصفحات التي تتحمّل بضع دقائق من التخلّف (staleness)**: استخدم إعادة التوليد التدريجي (<span class="hljs-variable constant_">ISR</span>) مع إعادة التحقق (revalidation). تحتفظ بالتخزين المؤقت (caching) عند حافة شبكة <span class="hljs-variable constant_">CDN</span> مع الحصول على محتوى طازج.

## قائمة تحقق عملية

قبل شحن العرض في جانب الخادم إلى الإنتاج، تحقّق من الآتي:

- أنك تستخدم <span class="hljs-string">\`renderToPipeableStream\`</span> (في <span class="hljs-title class_">Node</span>) أو <span class="hljs-string">\`renderToReadableStream\`</span> (عند الحافة)، لا <span class="hljs-string">\`renderToString\`</span> المُهملة للعرض الأساسي.
- أن جانب العميل يستخدم <span class="hljs-string">\`hydrateRoot\`</span> لا <span class="hljs-string">\`ReactDOM.hydrate\`</span>.
- من أن هناك معالج <span class="hljs-string">\`onError\`</span> يسجّل أخطاء البث، وأن هناك حدًا واحدًا على الأقل يلتقط فشل العرض.
- من أن <span class="hljs-string">\`\`</span> يغلّف البيانات البطيئة كي يتمكّن الهيكل من البث أولًا.
- من أن عمليات جلب البيانات طويلة المدة لديك تملك ذاكرة مؤقتة (caching) على نطاق الطلب (لكل عملية عرض) لتفادي الاستدعاءات المكرّرة.
- من أن حزمتك مقسّمة على مستوى المسار — فترطيب الصفحة الحالية لا يحتاج إلا إلى شيفرة <span class="hljs-variable constant_">JS</span> الخاصة بها.

الأنماط التالية التي سننظر إليها — البث من الخادم، والعرض الثابت، وإعادة التوليد التدريجي (<span class="hljs-variable constant_">ISR</span>)، والترطيب التدرّجي (<span class="hljs-title class_">Progressive</span> <span class="hljs-title class_">Hydration</span>)، ومكوّنات خادم <span class="hljs-title class_">React</span> — تُحسّن كل منها جزءًا من هذه القاعدة.
</code></pre>
`,r={book:s,chapter:a,chapterTitle:n,slug:t,title:l,headings:e,html:p};export{s as book,a as chapter,n as chapterTitle,r as default,e as headings,p as html,t as slug,l as title};
