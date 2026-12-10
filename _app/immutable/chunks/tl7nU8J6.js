const s="patterns-dev",a="react",n="أنماط React وNext.js",l="static-rendering",p="العرض الساكن",t=[{depth:2,id:"أين-يتقدم-العرض-الساكن",text:"أين يتقدم العرض الساكن"},{depth:2,id:"الصفحات-الساكنة-في-app-router",text:"الصفحات الساكنة في App Router"}],c=`<p>يُنتج العرض الساكن (static rendering) — الذي يُسمى أيضًا توليد المواقع الساكنة (static site generation، SSG) — ملف HTML لكل مسار (route) وقت البناء. يقابل كل عنوان URL ملفًا على القرص يمكن لـ CDN تقديمه من ذاكرة المؤقتة (cache) خلال أجزاء من الثانية، بغض النظر عن موقع المستخدم أو عدد الطلبات الأخرى الجاري تنفيذها في الوقت نفسه. لا يؤدي الخادم أي عمل لكل طلب، لذا لا يتجاوز TTFB سوى زمن استجابة الشبكة.</p>
<p>هذه هي استراتيجية العرض ذات ملف الأداء (performance profile) الأبسط وتكلفة التشغيل الأدنى. لكنها أيضًا الاستراتيجية الأكثر تقييدًا: كل زائر يرى HTML نفسه. إذا كان مستخدمان مختلفان سيريان محتوى مختلفًا، فلن يكفي العرض الساكن وحده، لكنه ينسجم جيدًا مع عمليات الجلب في جانب العميل وISR والعرض الجزئي المسبق (partial prerendering) للتعامل مع البيانات الديناميكية من دون التخلي عن الذاكرة المؤقتة.</p>
<h2 id="أين-يتقدم-العرض-الساكن">أين يتقدم العرض الساكن</h2>
<p>العرض الساكن هو الخيار الصحيح عندما:</p>
<ul>
<li>يُحدَّث المحتوى وفق جدول نشر، لا وفق وتيرة الطلبات، مثل صفحات التسويق والتوثيق ومنشورات المدونات وسجلات التغييرات وصفحات الوصول والصفحات القانونية.</li>
<li>يكون HTML نفسه صحيحًا لكل زائر، أو يمكن جعله كذلك بتأجيل الأجزاء الخاصة بكل مستخدم إلى مكوّن في جانب العميل.</li>
<li>تريد تكلفة تشغيل ثابتة — فاتورة CDN بدل فاتورة دالة عديمة الخوادم.</li>
<li>تحتاج إلى مرونة: يظل الموقع المعروض مسبقًا بالكامل في الخدمة حتى لو تعطل الأصل أو قاعدة البيانات.</li>
</ul>
<p>لا يناسبه عندما:</p>
<ul>
<li>يتغير المحتوى مع كل طلب، مثل نتائج البحث ولوحات المعلومات وكل ما يتطلب مصادقة.</li>
<li>تكبر أوقات البناء بما يكفي لإبطاء دورة النشر، وستتعلم المزيد عن ذلك أدناه.</li>
<li>تحتاج إلى مراعاة موقع المستخدم الجغرافي أو ملفات تعريف الارتباط أو مجموعة اختبار A/B داخل HTML.</li>
</ul>
<p><img src="/arabic-cs-library/images/patterns-dev/react-static-rendering-0-Screen_Shot_2021_04_03_at_5.52.41_PM.webp" alt="صفحة مُولَّدة ساكناً كما تظهر في المتصفح"></p>
<h2 id="الصفحات-الساكنة-في-app-router">الصفحات الساكنة في App Router</h2>
<p>في App Router الخاص بـ Next.js، يُعرض أي مكوّن خادمي (server component) لا يملك مصادر بيانات ديناميكية تلقائيًا بصورة ساكنة. لا حاجة إلى استدعاء <code>getStaticProps</code>؛ فالمكوّن نفسه يعمل وقت البناء.</p>
<pre><code class="language-javascript"><span class="hljs-comment">// app/pricing/page.tsx</span>
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Pricing</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">main</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">h1</span>&gt;</span>Pricing<span class="hljs-tag">&lt;/<span class="hljs-name">h1</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">p</span>&gt;</span>Three tiers, no surprises.<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">main</span>&gt;</span></span>
);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

نفّذ \`</span>next build<span class="hljs-string">\`، فيُصدر Next ملف HTML ساكنًا للمسار \`</span>/pricing<span class="hljs-string">\`. لا يُشرك أي خادم وقت التشغيل عند وصول الطلب.

هناك أمور تجعل المسار *يخرج* من العرض الساكن ويدخل العرض الديناميكي:

- قراءة \`</span><span class="hljs-title function_">cookies</span>()<span class="hljs-string">\` أو \`</span><span class="hljs-title function_">headers</span>()<span class="hljs-string">\` أو \`</span><span class="hljs-title function_">draftMode</span>()<span class="hljs-string">\`.
- استخدام \`</span>searchParams<span class="hljs-string">\` في مكوّن خادمي؛ وهي غير متزامنة في Next.js 15.
- استدعاء \`</span><span class="hljs-title function_">fetch</span>()<span class="hljs-string">\` مع \`</span><span class="hljs-attr">cache</span>: <span class="hljs-string">&quot;no-store&quot;</span><span class="hljs-string">\` أو \`</span><span class="hljs-attr">next</span>: { <span class="hljs-attr">revalidate</span>: <span class="hljs-number">0</span> }<span class="hljs-string">\`.
- تصدير \`</span>dynamic = <span class="hljs-string">&quot;force-dynamic&quot;</span><span class="hljs-string">\` من ملف المسار.

إذا لم يحدث أي من ذلك، فالمسار ساكن.

## العرض الساكن مع البيانات

تسحب معظم المواقع الحقيقية المحتوى من CMS أو قاعدة بيانات أو نظام ملفات. في App Router يكون ذلك مكوّنًا خادميًا غير متزامن عاديًا؛ إذ ينفذه Next وقت البناء ويخزّن نتيجته مؤقتًا.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-comment">// app/blog/page.tsx</span>
<span class="hljs-keyword">import</span> <span class="hljs-title class_">Link</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;next/link&quot;</span>;\\n
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">BlogIndex</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">const</span> posts = <span class="hljs-keyword">await</span> <span class="hljs-title function_">getAllPosts</span>();
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">ul</span>&gt;</span>
{posts.map((post) =&gt; (
<span class="hljs-tag">&lt;<span class="hljs-name">li</span> <span class="hljs-attr">key</span>=<span class="hljs-string">{post.slug}</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">Link</span> <span class="hljs-attr">href</span>=<span class="hljs-string">{</span>\`/<span class="hljs-attr">blog</span>/\${<span class="hljs-attr">post.slug</span>}\`}&gt;</span>{post.title}<span class="hljs-tag">&lt;/<span class="hljs-name">Link</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">li</span>&gt;</span>
))}
<span class="hljs-tag">&lt;/<span class="hljs-name">ul</span>&gt;</span></span>
);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

سيكتشف Next.js أن هذا المكوّن لا يملك مدخلات مرتبطة بالطلب، ومن ثم سيعرض \`</span>/blog<span class="hljs-string">\` مسبقًا وقت البناء. يُنفَّذ جلب البيانات مرة واحدة على خادم البناء، ثم يُرسل HTML المعروض إلى CDN.

## المسارات الديناميكية باستخدام \`</span>generateStaticParams<span class="hljs-string">\`

البديل في App Router لـ \`</span>getStaticPaths<span class="hljs-string">\` هو \`</span>generateStaticParams<span class="hljs-string">\`. صدّره من ملف مسار ذي مقطع ديناميكي، فيعرض Next ملف HTML واحدًا لكل مجموعة معاملات يُعيدها.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-comment">// app/blog/[slug]/page.tsx</span>
<span class="hljs-keyword">import</span> { notFound } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;next/navigation&quot;</span>;\\n
<span class="hljs-keyword">export</span> <span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">generateStaticParams</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">const</span> posts = <span class="hljs-keyword">await</span> <span class="hljs-title function_">getAllPosts</span>();
<span class="hljs-keyword">return</span> posts.<span class="hljs-title function_">map</span>(<span class="hljs-function">(<span class="hljs-params">post</span>) =&gt;</span> ({ <span class="hljs-attr">slug</span>: post.<span class="hljs-property">slug</span> }));
}\\n
<span class="hljs-comment">// Reject params not returned above. Default in Next 15 is true.</span>
<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> dynamicParams = <span class="hljs-literal">false</span>;\\n
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Post</span>(<span class="hljs-params">{ params }</span>) {
<span class="hljs-keyword">const</span> { slug } = <span class="hljs-keyword">await</span> params; <span class="hljs-comment">// params is async in Next 15</span>
<span class="hljs-keyword">const</span> post = <span class="hljs-keyword">await</span> <span class="hljs-title function_">getPost</span>(slug);
<span class="hljs-keyword">if</span> (!post) <span class="hljs-title function_">notFound</span>();\\n
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">article</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">h1</span>&gt;</span>{post.title}<span class="hljs-tag">&lt;/<span class="hljs-name">h1</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">dangerouslySetInnerHTML</span>=<span class="hljs-string">{{</span> <span class="hljs-attr">__html:</span> <span class="hljs-attr">post.html</span> }} /&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">article</span>&gt;</span></span>
);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

اضبط \`</span>dynamicParams = <span class="hljs-literal">true</span><span class="hljs-string">\` أو احذفه لعرض المعرّفات غير المعروفة عند الطلب ثم خزّن النتيجة مؤقتًا. هذا هو مجال ISR، وسنغطيه في النمط التالي.

## العرض الساكن مع جلب في جانب العميل

عندما يكون معظم الصفحة ساكنًا لكن جزءًا واحدًا يعتمد فعليًا على كل طلب — مثل عدّاد «المشاهدون الآن» أو شريط توصيات مخصص أو ترحيب لمن سجّل الدخول — يمكنك إبقاء الصفحة ساكنة وطلب من مكوّن في جانب العميل (client component) أن يملأ الجزء الديناميكي بعد الترطيب (hydration).

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-comment">// app/products/[id]/page.tsx</span>
<span class="hljs-keyword">import</span> <span class="hljs-title class_">RecommendationsClient</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;./RecommendationsClient&quot;</span>;\\n
<span class="hljs-keyword">export</span> <span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">generateStaticParams</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">const</span> products = <span class="hljs-keyword">await</span> <span class="hljs-title function_">getAllProducts</span>();
<span class="hljs-keyword">return</span> products.<span class="hljs-title function_">map</span>(<span class="hljs-function">(<span class="hljs-params">p</span>) =&gt;</span> ({ <span class="hljs-attr">id</span>: p.<span class="hljs-property">id</span> }));
}\\n
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Product</span>(<span class="hljs-params">{ params }</span>) {
<span class="hljs-keyword">const</span> { id } = <span class="hljs-keyword">await</span> params;
<span class="hljs-keyword">const</span> product = <span class="hljs-keyword">await</span> <span class="hljs-title function_">getProduct</span>(id);\\n
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="hljs-tag">&lt;&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">ProductDetails</span> <span class="hljs-attr">product</span>=<span class="hljs-string">{product}</span> /&gt;</span>
{/* hydrated separately, fetches at runtime */}
<span class="hljs-tag">&lt;<span class="hljs-name">RecommendationsClient</span> <span class="hljs-attr">productId</span>=<span class="hljs-string">{product.id}</span> /&gt;</span>
<span class="hljs-tag">&lt;/&gt;</span></span>
);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

لا يزال HTML يصل معروضًا مسبقًا. ترطب أداة التوصيات وتنفّذ عملية جلب خاصة بها، عادةً عبر TanStack Query أو SWR من أجل التخزين المؤقت وإعادة التحقق (revalidation). يمنحك هذا النمط TTFB الخاص بالعرض الساكن للمحتوى الرئيسي وحداثة البيانات لكل مستخدم في المكان الذي يهم.

## العرض الجزئي المسبق: هيكل ساكن + فتحات ديناميكية مبثوثة

العرض الجزئي المسبق (Partial Prerendering، PPR) هو ميزة تجريبية في Next.js تمزج المحتوىين الساكن والديناميكي في عملية عرض *واحدة*. تُرسَل الأجزاء الساكنة من الصفحة هيكلًا معروضًا مسبقًا. أما الأجزاء الديناميكية — المغلّفة بـ \`</span><span class="hljs-string">\` — فتُبث من بيئة تشغيل الخادم ضمن الاستجابة نفسها.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-comment">// app/page.tsx</span>
<span class="hljs-keyword">import</span> { <span class="hljs-title class_">Suspense</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;react&quot;</span>;
<span class="hljs-keyword">import</span> { cookies } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;next/headers&quot;</span>;\\n
<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> experimental_ppr = <span class="hljs-literal">true</span>;\\n
<span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">GreetingForUser</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">const</span> cookieStore = <span class="hljs-keyword">await</span> <span class="hljs-title function_">cookies</span>(); <span class="hljs-comment">// dynamic</span>
<span class="hljs-keyword">const</span> session = cookieStore.<span class="hljs-title function_">get</span>(<span class="hljs-string">&quot;session&quot;</span>);
<span class="hljs-keyword">const</span> name = session ? <span class="hljs-keyword">await</span> <span class="hljs-title function_">lookupName</span>(session.<span class="hljs-property">value</span>) : <span class="hljs-string">&quot;there&quot;</span>;
<span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">p</span>&gt;</span>Hello, {name}<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span></span>;
}\\n
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Home</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">main</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">h1</span>&gt;</span>Welcome to the store<span class="hljs-tag">&lt;/<span class="hljs-name">h1</span>&gt;</span> {/* static */}
<span class="hljs-tag">&lt;<span class="hljs-name">Hero</span> /&gt;</span> {/* static */}\\n
<span class="hljs-tag">&lt;<span class="hljs-name">Suspense</span> <span class="hljs-attr">fallback</span>=<span class="hljs-string">{</span>&lt;<span class="hljs-attr">p</span>&gt;</span>Hello...<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>}&gt;
<span class="hljs-tag">&lt;<span class="hljs-name">GreetingForUser</span> /&gt;</span> {/* dynamic, streamed */}
<span class="hljs-tag">&lt;/<span class="hljs-name">Suspense</span>&gt;</span>\\n
<span class="hljs-tag">&lt;<span class="hljs-name">FeaturedProducts</span> /&gt;</span> {/* static, data fetched at build */}
<span class="hljs-tag">&lt;/<span class="hljs-name">main</span>&gt;</span></span>
);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

يحصل المستخدم على الهيكل الساكن بسرعة CDN. تُبث الفتحة الديناميكية كإضافة مجزأة إلى الاستجابة نفسها، بينما يسدّ البديل الاحتياطي (fallback) الفجوة المؤقتة. فتحصل على TTFB الخاص بالعرض الساكن في الأجزاء الساكنة، وحداثة SSR في بقية الأجزاء، من دون تقسيم الصفحة إلى مسارات منفصلة.

فعّل PPR في \`</span>next.<span class="hljs-property">config</span>.<span class="hljs-property">js</span><span class="hljs-string">\` باستخدام \`</span>experimental.<span class="hljs-property">ppr</span> = <span class="hljs-string">&quot;incremental&quot;</span><span class="hljs-string">\` لتفعيله على مستوى كل مسار.

## ملف الأداء

| المقياس | SSG خالص | SSG مع جلب في العميل | SSR | PPR |
| --- | --- | --- | --- | --- |
| TTFB | ممتاز (ذاكرة CDN المؤقتة) | ممتاز | بطيء (لكل طلب) | ممتاز (يُبث الهيكل الساكن أولًا) |
| LCP | ممتاز | جيد | متغير | ممتاز |
| التخصيص داخل HTML | لا | بعد الترطيب | نعم | نعم (داخل الفتحات الديناميكية) |
| تكلفة الخادم لكل طلب | $0 | منخفضة | لكل عملية عرض | لكل مقطع ديناميكي |
| إبطال الذاكرة المؤقتة | إعادة البناء وإعادة النشر | لا ينطبق على الجزء الديناميكي | لا ينطبق | إعادة التحقق لكل مقطع |

## اعتبارات وقت البناء

للعرض الساكن تكلفة تشغيلية واحدة تتناسب مع حجم المحتوى: زمن البناء. إذا كان موقع التجارة الإلكترونية لديك يملك 200,000 منتج واستغرق عرض كل صفحة تفصيلية 50 مللي ثانية، فإن البناء الكامل يستغرق نحو 3 ساعات من العرض أحادي الخيط. وتساعدك الاستراتيجيات التالية:

- **اعرض الصفحات N الأولى مسبقًا فقط** باستخدام \`</span>generateStaticParams<span class="hljs-string">\`، واعرض الباقي ديناميكيًا عند أول طلب مع التخزين المؤقت عبر ISR. هذا ما تفعله معظم المواقع الكبيرة.
- **وازِن البناء بالتوازي** عبر عدة عمّال؛ فمعظم أطر العمل الحديثة تفعل ذلك تلقائيًا، لكنه يتوسع مع عدد أنوية المعالج.
- **خزّن عمليات الجلب مؤقتًا بين عمليات البناء** باستخدام ذاكرة المؤقتة التدريجية (incremental cache)؛ إذ يحفظ Next.js نتائج الجلب السابقة ويعيد استخدامها عند عدم تغيرها.
- **استخدم إعادة التحقق عند الطلب (on-demand revalidation)** بدلًا من إعادة بناء الموقع بأكمله عند تغير صفحة واحدة.

## متى لا يكفي العرض الساكن

القيد الأساسي للعرض الساكن — HTML نفسه لكل زائر، لا يتغير إلا وقت البناء — هو ما يجعله رخيصًا وسريعًا. وعندما يسبب هذا القيد مشكلة، يخفّف النمط التالي، **التوليد الساكن التزايدي (Incremental Static Regeneration، ISR)**، جانب «لا يُحدَّث إلا وقت البناء». وبعد ذلك، يعالج **البث مع SSR** و**مكوّنات React الخادمية** جانب «HTML نفسه للجميع».
</span></code></pre>
`,e={book:s,chapter:a,chapterTitle:n,slug:l,title:p,headings:t,html:c};export{s as book,a as chapter,n as chapterTitle,e as default,t as headings,c as html,l as slug,p as title};
