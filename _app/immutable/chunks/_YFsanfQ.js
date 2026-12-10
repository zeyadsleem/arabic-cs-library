const s="patterns-dev",a="react",n="أنماط React وNext.js",p="incremental-static-rendering",l="التوليد الساكن التزايدي",t=[{depth:2,id:"نمطان-ضمن-isr",text:"نمطان ضمن ISR"},{depth:2,id:"إعادة-التحقق-المبنية-على-الوقت",text:"إعادة التحقق المبنية على الوقت"}],c=`<p>للتوليد الساكن (static generation) الصِرف حدٌّ صارم: أي تغيير في الصفحة يستلزم إعادة البناء والنشر بالكامل. بالنسبة إلى موقع توثيق صغير، يستغرق ذلك بضع ثوانٍ ولا يلاحظه أحد. أما في سوق تضم مئة ألف صفحة منتج، فهو خط أنابيب يستغرق ساعات ويوقف إصلاح كل خطأ مطبعي.</p>
<p>يخفف <strong>التوليد الساكن التزايدي (Incremental Static Regeneration، ISR)</strong> هذا القيد. يظل الموقع معروضًا إلى HTML ويُقدَّم من ذاكرة CDN المؤقتة (cache)، لكن يمكن تحديث مدخلات الذاكرة <em>بعد</em> النشر — إما وفق مؤقت، أو استجابة مباشرة لحدث ما، مثل «جرى تحرير منتج، فأبطِل هذه الصفحة». ويمكن عرض المسارات (routes) الجديدة التي لم تكن جزءًا من البناء عند أول طلب، ثم تخزينها لكل من يأتي بعدها.</p>
<p>نموذج السلوك هو الأسلوب الكلاسيكي في ذاكرة HTTP، <strong>stale-while-revalidate</strong>: يحصل الطلب على HTML المخزّن فورًا، وإذا تجاوز المدخل نافذة حداثته، أعاد الإطار توليده في الخلفية من أجل الزائر التالي. لا ينتظر أحد إعادة التوليد، وتلحق الذاكرة المؤقتة بالواقع في النهاية.</p>
<h2 id="نمطان-ضمن-isr">نمطان ضمن ISR</h2>
<p>يمثل ISR في الحقيقة قدرتين مترابطتين أُدمجتا معًا:</p>
<ul>
<li><strong>التوليد الفوري للمسارات الجديدة</strong> — اعرض صفحة في أول مرة يطلبها أحد، ثم خزّنها مؤقتًا.</li>
<li><strong>إعادة التحقق (revalidation) للمسارات الحالية</strong> — حدّث صفحة سبق عرضها إما بعد فاصل زمني أو بعد طلب إبطال صريح.</li>
</ul>
<p>يعرض App Router هاتين القدرتين عبر أدوات تحكم مختلفة عن تلك التي كان يقدّمه Pages Router القديم. لم يعد هناك <code>getStaticProps({ revalidate })</code> أو <code>fallback: true</code>.</p>
<h2 id="إعادة-التحقق-المبنية-على-الوقت">إعادة التحقق المبنية على الوقت</h2>
<p>الحالة الأبسط: اعرض صفحة مسبقًا، ثم حدّثها كل <code>N</code> ثانية على الأكثر. يبقى HTML المخزّن حيًا حتى انقضاء <code>N</code> ثانية وطلب أحدهم الصفحة مجددًا، وعندها يعيد الإطار عرضها في الخلفية.</p>
<p>في App Router، تضبط ذلك إما على مستوى المسار أو لكل عملية جلب.</p>
<pre><code class="language-javascript"><span class="hljs-comment">// app/blog/page.tsx</span>
<span class="hljs-comment">// Re-render at most once every 5 minutes.</span>
<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> revalidate = <span class="hljs-number">300</span>;\\n
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">BlogIndex</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">const</span> posts = <span class="hljs-keyword">await</span> <span class="hljs-title function_">getAllPosts</span>();
<span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">PostList</span> <span class="hljs-attr">posts</span>=<span class="hljs-string">{posts}</span> /&gt;</span></span>;
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

تمنحك إعادة التحقق لكل عملية جلب تحكمًا أدق؛ إذ يمكن لبيانات مختلفة في الصفحة نفسها أن تمتلك نوافذ حداثة مختلفة:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-comment">// app/dashboard/page.tsx</span>
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Dashboard</span>(<span class="hljs-params"></span>) {
<span class="hljs-comment">// Hourly: company-wide stats</span>
<span class="hljs-keyword">const</span> stats = <span class="hljs-keyword">await</span> <span class="hljs-title function_">fetch</span>(<span class="hljs-string">&quot;/api/stats&quot;</span>, {
<span class="hljs-attr">next</span>: { <span class="hljs-attr">revalidate</span>: <span class="hljs-number">3600</span> },
}).<span class="hljs-title function_">then</span>(<span class="hljs-function">(<span class="hljs-params">r</span>) =&gt;</span> r.<span class="hljs-title function_">json</span>());\\n
<span class="hljs-comment">// Every 30 seconds: live notifications</span>
<span class="hljs-keyword">const</span> alerts = <span class="hljs-keyword">await</span> <span class="hljs-title function_">fetch</span>(<span class="hljs-string">&quot;/api/alerts&quot;</span>, {
<span class="hljs-attr">next</span>: { <span class="hljs-attr">revalidate</span>: <span class="hljs-number">30</span> },
}).<span class="hljs-title function_">then</span>(<span class="hljs-function">(<span class="hljs-params">r</span>) =&gt;</span> r.<span class="hljs-title function_">json</span>());\\n
<span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">DashboardView</span> <span class="hljs-attr">stats</span>=<span class="hljs-string">{stats}</span> <span class="hljs-attr">alerts</span>=<span class="hljs-string">{alerts}</span> /&gt;</span></span>;
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

تحدد عملية الجلب ذات نافذة إعادة التحقق الأقصر مدى تكرار إعادة عرض الصفحة نفسها. ولاحظ أن \`</span>fetch<span class="hljs-string">\` في Next.js 15 **لم يعد مخزّنًا مؤقتًا افتراضيًا**؛ فعّل ذلك عبر \`</span>next.<span class="hljs-property">revalidate</span><span class="hljs-string">\` أو \`</span><span class="hljs-attr">cache</span>: <span class="hljs-string">&quot;force-cache&quot;</span><span class="hljs-string">\`.

## إعادة التحقق الفورية باستخدام المسارات والوسوم

ISR على أساس الوقت مناسب لفهرس مدونة يُسمح له بأن يكون قديمًا خمس دقائق. لكنه غير صحيح للمحتوى الذي لا تُقبل فيه البيانات القديمة — فحين ينشر محرر منشورًا أو يتغير سعر، ينبغي أن تُحدَّث الصفحة المخزنة *الآن*، لا عند انتهاء نافذة اعتباطية.

يوفر App Router لك أداتين دقيقتين: \`</span>revalidatePath<span class="hljs-string">\` و\`</span>revalidateTag<span class="hljs-string">\`.

**\`</span>revalidatePath<span class="hljs-string">\`** يبطّل عنوان URL محددًا.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-comment">// app/api/revalidate/route.ts</span>
<span class="hljs-keyword">import</span> { revalidatePath } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;next/cache&quot;</span>;
<span class="hljs-keyword">import</span> { <span class="hljs-title class_">NextResponse</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;next/server&quot;</span>;\\n
<span class="hljs-keyword">export</span> <span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">POST</span>(<span class="hljs-params">req: Request</span>) {
<span class="hljs-keyword">const</span> { secret, slug } = <span class="hljs-keyword">await</span> req.<span class="hljs-title function_">json</span>();
<span class="hljs-keyword">if</span> (secret !== process.<span class="hljs-property">env</span>.<span class="hljs-property">REVALIDATE_SECRET</span>) {
<span class="hljs-keyword">return</span> <span class="hljs-title class_">NextResponse</span>.<span class="hljs-title function_">json</span>({ <span class="hljs-attr">ok</span>: <span class="hljs-literal">false</span> }, { <span class="hljs-attr">status</span>: <span class="hljs-number">401</span> });
}\\n
<span class="hljs-title function_">revalidatePath</span>(<span class="hljs-string">\`/blog/<span class="hljs-subst">\${slug}</span>\`</span>);
<span class="hljs-keyword">return</span> <span class="hljs-title class_">NextResponse</span>.<span class="hljs-title function_">json</span>({ <span class="hljs-attr">revalidated</span>: <span class="hljs-literal">true</span> });
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

اربط CMS ليستدعي نقطة النهاية هذه عند النشر. خلال ثانية أو ثانيتين، سيحصل الطلب التالي إلى \`</span>/blog/<span class="hljs-string">\` على النسخة الحديثة.

**\`</span>revalidateTag<span class="hljs-string">\`** يبطّل *كل* عملية جلب وُسمت بالسلسلة المعطاة، مهما كان المسار الذي تقع فيه.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-comment">// app/products/[id]/page.tsx</span>
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Product</span>(<span class="hljs-params">{ params }</span>) {
<span class="hljs-keyword">const</span> { id } = <span class="hljs-keyword">await</span> params;
<span class="hljs-keyword">const</span> product = <span class="hljs-keyword">await</span> <span class="hljs-title function_">fetch</span>(<span class="hljs-string">\`https://api/products/<span class="hljs-subst">\${id}</span>\`</span>, {
<span class="hljs-attr">next</span>: { <span class="hljs-attr">tags</span>: [<span class="hljs-string">\`product:<span class="hljs-subst">\${id}</span>\`</span>, <span class="hljs-string">&quot;products&quot;</span>] },
}).<span class="hljs-title function_">then</span>(<span class="hljs-function">(<span class="hljs-params">r</span>) =&gt;</span> r.<span class="hljs-title function_">json</span>());
<span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">ProductView</span> <span class="hljs-attr">product</span>=<span class="hljs-string">{product}</span> /&gt;</span></span>;
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

عندما يتغير المنتج، تستدعي \`</span><span class="hljs-title function_">revalidateTag</span>(<span class="hljs-string">&quot;product:&quot;</span> + id)<span class="hljs-string">\` فتتحدث صفحات ذلك المنتج وحدها. وعندما تغيّر الأسعار في الكتالوج كله، يبطّل \`</span><span class="hljs-title function_">revalidateTag</span>(<span class="hljs-string">&quot;products&quot;</span>)<span class="hljs-string">\` كل صفحة استخدمت جلب منتج. وهذه أنظف طريقة لنمذجة إبطال الذاكرة المؤقتة في موقع يدعم CMS؛ إذ تتوافق وسومك مع نموذج التحرير، لا مع بنية عناوين URL.

يمكنك أيضًا استدعاء \`</span>revalidateTag<span class="hljs-string">\` و\`</span>revalidatePath<span class="hljs-string">\` مباشرة من **Server Action**، وهي الطريقة غالبًا أنظف من إنشاء نقطة نهاية منفصلة لإعادة التحقق:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-string">&quot;use server&quot;</span>;
<span class="hljs-keyword">import</span> { revalidateTag } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;next/cache&quot;</span>;\\n
<span class="hljs-keyword">export</span> <span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">publishPost</span>(<span class="hljs-params">formData: FormData</span>) {
<span class="hljs-keyword">const</span> post = <span class="hljs-keyword">await</span> db.<span class="hljs-property">posts</span>.<span class="hljs-title function_">create</span>({
<span class="hljs-attr">title</span>: formData.<span class="hljs-title function_">get</span>(<span class="hljs-string">&quot;title&quot;</span>),
<span class="hljs-attr">body</span>: formData.<span class="hljs-title function_">get</span>(<span class="hljs-string">&quot;body&quot;</span>),
});
<span class="hljs-title function_">revalidateTag</span>(<span class="hljs-string">&quot;posts&quot;</span>);
<span class="hljs-keyword">return</span> post;
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

## توليد الصفحات عند الطلب

بالنسبة إلى المواقع التي تملك عددًا كبيرًا جدًا من المسارات الممكنة يتعذر عرضها جميعًا مسبقًا — مثل سوق يضم ملايين وحدات المخزون أو CMS بأسماء غير محدودة — فاعرض المسارات الشائعة مسبقًا ودع الباقي يُعرض عند أول طلب.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-comment">// app/products/[id]/page.tsx\\n</span>
<span class="hljs-comment">// Prerender the top 1,000 most-viewed products at build time.</span>
<span class="hljs-keyword">export</span> <span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">generateStaticParams</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">const</span> top = <span class="hljs-keyword">await</span> <span class="hljs-title function_">getTopProducts</span>(<span class="hljs-number">1000</span>);
<span class="hljs-keyword">return</span> top.<span class="hljs-title function_">map</span>(<span class="hljs-function">(<span class="hljs-params">p</span>) =&gt;</span> ({ <span class="hljs-attr">id</span>: p.<span class="hljs-property">id</span> }));
}\\n
<span class="hljs-comment">// Allow other ids to render on demand and be cached afterward.</span>
<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> dynamicParams = <span class="hljs-literal">true</span>;\\n
<span class="hljs-comment">// Re-render any cached entry at most once an hour.</span>
<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> revalidate = <span class="hljs-number">3600</span>;\\n
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Product</span>(<span class="hljs-params">{ params }</span>) {
<span class="hljs-keyword">const</span> { id } = <span class="hljs-keyword">await</span> params;
<span class="hljs-keyword">const</span> product = <span class="hljs-keyword">await</span> <span class="hljs-title function_">getProduct</span>(id);
<span class="hljs-keyword">if</span> (!product) <span class="hljs-title function_">notFound</span>();
<span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">ProductView</span> <span class="hljs-attr">product</span>=<span class="hljs-string">{product}</span> /&gt;</span></span>;
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

يؤدي أول طلب لمنتج غير مخزّن إلى تشغيل العرض على الخادم، ثم تدخل النتيجة ذاكرة CDN المؤقتة لتخدم الجميع. يبقى البناء سريعًا، إذ يضم 1,000 صفحة لا 1,000,000 صفحة، ويظل الذيل الطويل سريع التحميل بعد إحمائه الأول، وتتحدث المدخلات القديمة تلقائيًا في الخلفية.

إذا أردت للمعاملات غير المعروفة أن تُعيد 404 بدل أن تُولَّد عند أول استخدام، فاضبط \`</span>dynamicParams = <span class="hljs-literal">false</span><span class="hljs-string">\`.

## أين يعمل ISR

يكون ISR أقوى ما يكون عند تشغيله على الحافة (edge). تنفذ Vercel وNetlify وCloudflare عمليات إعادة التوليد الفورية من بيئة تشغيل الحافة وتحفظ النتيجة في ذاكرة مؤقتة عالمية. يرى الزوار في كل قارة ردودًا ساكنة سريعة من دون أن يضطر أحد إلى رحلة ذهاب وعودة إلى أصل مركزي.

هناك نقطة دقيقة لكنها مهمة: **إعادة التحقق لا تنتشر فورًا إلى كل نقطة حضور (POP) على الحافة**. عندما تستدعي \`</span>revalidatePath<span class="hljs-string">\`، تُوسم مدخلة الذاكرة المؤقتة *قديمة*. ويؤدي الطلب التالي إلى نقطة حضور بعينها إلى إعادة توليدها هناك. تنتشر معظم المنصات إشارة الإبطال بسرعة، لكن إذا احتاج محرروك إلى اتساق عالمي دقيق بمجرد الضغط على نشر، فخطط أيضًا لمسح ذاكرة CDN المؤقتة مباشرة.

## متى تكون ISR الأداة المناسبة

| نوع الصفحة | مناسبة؟ |
| --- | --- |
| صفحات تسويق تُحدَّث أسبوعيًا | نعم — \`</span><span class="hljs-attr">revalidate</span>: <span class="hljs-number">86400</span><span class="hljs-string">\`. |
| مقالات أخبار ومنشورات مدونات | نعم — إعادة التحقق بالوسوم عند النشر. |
| صفحات فئات التجارة الإلكترونية | نعم — بالوسوم، مع إعادة التحقق عند تغير المخزون. |
| صفحات تفاصيل المنتج | نعم — اعرض المنتجات الأكثر مبيعًا مسبقًا، والذيل الطويل عند الطلب. |
| النتائج الرياضية المباشرة | لا — استخدم SSR أو SSR بالبث. |
| لوحة معلومات مخصصة | لا — استخدم SSR أو PPR مع فتحات ديناميكية. |
| نتائج البحث | لا — عدد التوليفات كبير جدًا؛ استخدم SSR. |

## المقايضات

**إبطال الذاكرة المؤقتة مشكلة حقيقية** — وهي المسألة الصعبة الثانية في علوم الحاسوب. يضع ISR الصعوبة بين يديك: عليك تذكّر الوسوم أو المسارات التي يجب إبطالها عند تغير البيانات، ونسيان أي منها يعني أن يرى المستخدمون أسعارًا أو مخزونًا أو عناوين قديمة. تجعل إعادة التحقق بالوسوم هذه المهمة قابلة للإدارة، لكن عاملها كأداة انضباط لا كميزة.

**توليد سيئ يبقى في المكان.** إذا أعاد مصدر البيانات استجابة جزئية أو فشل عرض ما، فقد تُخزَّن النسخة السيئة وتُقدَّم للزائر التالي. ضع جلب البيانات داخل حد أخطاء حقيقي وأعد خطأً عند الفشل للحفاظ على آخر HTML جيد في الذاكرة المؤقتة؛ إذ لن يستبدل Next.js مدخلة ذاكرة صالحة بمدخلة أخرى في حالة الخطأ.

**قابلية مراقبة ISR مهارة قائمة بذاتها.** نسب الإصابة/الخطأ لكل مسار، ومتوسط زمن إعادة التوليد، وعدد عمليات إعادة التحقق في الخلفية — لا شيء من ذلك موجود في حزمة المراقبة الافتراضية. تعرض معظم المنصات مقاييس له؛ فتعرّف على مقاييس منصتك.

**المحتوى الذي يتطلب مصادقة لا ينتمي هنا.** الفكرة الأساسية لـ ISR هي أن HTML واحدًا معروضًا يخدم مستخدمين كثيرين. وإذا كان HTML يجب أن يختلف لكل مستخدم، فاستخدم SSR، أو هيكلًا ساكنًا مع منطقة مخصصة يجلبها العميل.

## ISR مقابل SSR مقابل SSG، نظرة سريعة

| الخاصية | SSG | ISR | SSR |
| --- | --- | --- | --- |
| زمن العرض | البناء | البناء + عند الطلب + في الخلفية | لكل طلب |
| الحداثة | حتى النشر التالي | حتى إشارة إعادة التحقق التالية | محدّثة دائمًا |
| TTFB | ذاكرة الحافة (ممتاز) | ذاكرة الحافة (ممتاز)، مع إعادة توليد أحيانًا | الأصل أو الحافة (جيد) |
| التخصيص | لا | لا | نعم |
| تكلفة التشغيل | الأدنى | منخفضة | الأعلى |
| وضع الفشل | يلزم إعادة البناء بالكامل لإصلاحه | إعادة تحقق سيئة؛ يقدَّم آخر إصدار جيد | يفشل الطلب برمز 500 |

تكون ISR هي الحل الصحيح عندما تستحق معظم حركاتك اقتصاديات SSG، لكن *المحتوى* يحتاج إلى الاستمرار في التغير. يعالج النمط التالي — SSR بالبث — مشكلة مختلفة: الصفحات التي تحتاج فعلًا إلى أن تكون ديناميكية، لكن يجب ألا تجعل المستخدم ينتظر حتى تصبح كل بايت جاهزة قبل بدء الرسم.
</span></code></pre>
`,e={book:s,chapter:a,chapterTitle:n,slug:p,title:l,headings:t,html:c};export{s as book,a as chapter,n as chapterTitle,e as default,t as headings,c as html,p as slug,l as title};
