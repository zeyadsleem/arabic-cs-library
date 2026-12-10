const e="kinney",s="enterprise-ui",t="واجهات المؤسسات",n="runtime-composition-exercise",o="تمرين 1: التركيب وقت التشغيل",a=[{depth:2,id:"why-it-matters-لماذا-يهم",text:"Why it matters (لماذا يهم)"},{depth:2,id:"prerequisites-المتطلبات-المسبقة",text:"Prerequisites (المتطلبات المسبقة)"},{depth:2,id:"setup-الإعداد",text:"Setup (الإعداد)"},{depth:2,id:"explore-the-federation-setup-استكشف-إعداد-الاتحاد",text:"Explore the federation setup (استكشف إعداد الاتحاد)"},{depth:3,id:"explore-in-the-browser-استكشف-في-المتصفح",text:"Explore in the browser (استكشف في المتصفح)"},{depth:3,id:"what-to-look-at-ما-الذي-تنظر-إليه",text:"What to look at (ما الذي تنظر إليه)"},{depth:3,id:"checkpoint-نقطة-تحقق",text:"Checkpoint (نقطة تحقق)"},{depth:2,id:"shared-dependency-negotiation-تفاوض-الاعتمادات-المشتركة",text:"Shared dependency negotiation (تفاوض الاعتمادات المشتركة)"},{depth:3,id:"what-to-look-at-ما-الذي-تنظر-إليه-1",text:"What to look at (ما الذي تنظر إليه)"},{depth:3,id:"checkpoint-نقطة-تحقق-1",text:"Checkpoint (نقطة تحقق)"},{depth:2,id:"the-auth-context-problem-مشكلة-سياق-المصادقة",text:"The auth context problem (مشكلة سياق المصادقة)"},{depth:3,id:"spot-the-bug-اكتشف-العطل",text:"Spot the bug (اكتشف العطل)"},{depth:3,id:"why-this-happens-لماذا-يحدث-هذا",text:"Why this happens (لماذا يحدث هذا)"},{depth:3,id:"checkpoint-نقطة-تحقق-2",text:"Checkpoint (نقطة تحقق)"},{depth:2,id:"cross-boundary-communication-التواصل-العابر-للحدود",text:"Cross-boundary communication (التواصل العابر للحدود)"},{depth:3,id:"create-the-auth-store-أنشئ-مخزن-المصادقة",text:"Create the auth store (أنشئ مخزن المصادقة)"},{depth:3,id:"write-to-the-store-from-the-host-اكتب-إلى-المخزن-من-المضيف",text:"Write to the store from the host (اكتب إلى المخزن من المضيف)"},{depth:3,id:"read-from-the-store-in-the-remote-اقرأ-من-المخزن-في-الوحدة-البعيدة",text:"Read from the store in the remote (اقرأ من المخزن في الوحدة البعيدة)"},{depth:3,id:"why-this-works-لماذا-ينجح-هذا",text:"Why this works (لماذا ينجح هذا)"},{depth:3,id:"checkpoint-نقطة-تحقق-3",text:"Checkpoint (نقطة تحقق)"},{depth:2,id:"stretch-goals-أهداف-إضافية",text:"Stretch goals (أهداف إضافية)"},{depth:2,id:"runtime-vs-build-time-composition-التركيب-وقت-التشغيل-مقابل-وقت-البناء",text:"Runtime vs. build-time composition (التركيب وقت التشغيل مقابل وقت البناء)"},{depth:3,id:"where-runtime-composition-wins-أين-يتفوق-التركيب-وقت-التشغيل",text:"Where runtime composition wins (أين يتفوق التركيب وقت التشغيل)"},{depth:3,id:"where-it-costs-you-أين-تكلفك",text:"Where it costs you (أين تكلّفك)"},{depth:3,id:"the-decision-القرار",text:"The decision (القرار)"},{depth:2,id:"whats-next-ما-التالي",text:"What's next (ما التالي)"}],r=`<p>لنلقِ نظرة على إعداد واجهة مصغّرة <strong>runtime (وقت التشغيل)</strong>. سنربط قشرة مضيف ووحدة تحليلات بعيدة باستخدام <a href="https://stevekinney.com/courses/enterprise-ui/module-federation">اتحاد الوحدات</a>. فحمّل تطبيق <strong>host (المضيف)</strong> (المنفذ <code>3000</code>) لوحة التحليلات من وحدة بعيدة تُبنى وتُقدَّم بشكل منفصل (المنفذ <code>3001</code>) runtime. وعلى الطريق ستهيّئ تفاوض <strong>shared dependencies (الاعتمادات المشتركة)</strong>، وتكتشف أن <a href="https://react.dev/reference/react/createContext">سياق React</a> لا يستطيع عبور حدود <strong>federation (الاتحاد)</strong>، وتحلّ مشكلة التواصل العابر للحدود باستخدام <a href="https://github.com/nanostores/nanostores">nanostores</a>.</p>
<h2 id="why-it-matters-لماذا-يهم"><bdi>Why it matters </bdi>(لماذا يهم)</h2>
<p>تمنح الواجهات المصغّرة runtime الفرق عمليات بناء ونشرًا مستقلة—لكنها تأتي بكلف تشغيلية حقيقية. خادما تطوير، وبيانات مدخل <strong>remote module (الوحدة البعيدة)</strong>، وتفاوض shared dependencies، وإدارة حالة عابرة للحدود. وفي رأيي المتواضع، تحتاج إلى أن تعيش تلك الكلف بنفسك كي تتخذ قرارًا معماريًا مستنيرًا بشأن ما إذا كنت تحتاج فعلًا التركيب runtime أم أن التركيب <strong>build time (وقت البناء)</strong> (<a href="https://stevekinney.com/courses/enterprise-ui/build-time-composition-exercise">التمرين 2</a>) هو الأنسب.</p>
<h2 id="prerequisites-المتطلبات-المسبقة"><bdi>Prerequisites </bdi>(المتطلبات المسبقة) <span class="content-anchor" id="prerequisites"></span></h2>
<p>تستطيع <em>على الأرجح</em> أن تكتفي بإصدارات أقدم قليلًا من كليهما. لكن، من أجل سلامة عقلك، لنفترض أن لديك الإصدارات التالية من المتطلبات المسبقة.</p>
<p>في هذا التمرين، نعمل عبر مستودع <a href="https://github.com/stevekinney/enterprise-ui-federation">enterprise-ui-federation</a>.</p>
<ul>
<li><a href="https://nodejs.org/">Node</a> 24+</li>
<li><a href="https://pnpm.io/">pnpm</a> 10+</li>
</ul>
<h2 id="setup-الإعداد"><bdi>Setup </bdi>(الإعداد)</h2>
<pre><code class="language-bash">pnpm install
pnpm dev
</code></pre>
<p>افتح <a href="http://localhost:3000/">http://localhost:3000</a> (<strong>تطبيق host</strong>) و<a href="http://localhost:3001/">http://localhost:3001</a> (<strong>remote module المستقلة</strong>).</p>
<h2 id="explore-the-federation-setup-استكشف-إعداد-الاتحاد"><bdi>Explore the federation setup </bdi>(استكشف إعداد الاتحاد)</h2>
<p>لنبدأ بمشاهدة التطبيق العامل، ثم نفهم كيف يربط <a href="https://stevekinney.com/courses/enterprise-ui/module-federation">اتحاد الوحدات</a> القطع معًا.</p>
<h3 id="explore-in-the-browser-استكشف-في-المتصفح"><bdi>Explore in the browser </bdi>(استكشف في المتصفح)</h3>
<ol>
<li>افتح <a href="http://localhost:3000/">http://localhost:3000</a></li>
<li>افتح <strong>DevTools</strong> → تبويب <strong>الشبكة (Network)</strong></li>
<li>ابحث عن <code>mf-manifest.json</code> وهو يُحمَّل من المنفذ 3001</li>
<li>سترى أيضًا ملفات الحزم محمَّلة من remote module—وهي شيفرة لوحة التحليلات، مُقدَّمة من خادم تطوير remote module.</li>
</ol>
<p><a href="https://gist.github.com/stevekinney/47acdccfd1a3e3a7230d4d8f28b16023">وإليك مثال</a> عمّا يمكن أن تتوقعه من <code>mf-manifest.json</code>.</p>
<p>على أي حال، <em>ينبغي</em> أن ترى لوحة التحليلات تُحمَّل داخل قشرة host. ويعرض الشريط الجانبي <strong>Grace Hopper</strong> وتحته <strong>admin</strong> بنص رمادي، وتعرض المساحة الرئيسية شاشة التحليلات مع بطاقات إحصاءات ومخطط. وفي تبويب الشبكة، يمكنك رؤية <code>mf-manifest.json</code> وملفات الحزم قادمة من <code>localhost:3001</code>.</p>
<p><img src="/arabic-cs-library/images/kinney/f645da17213f4c60.webp" alt="قشرة المضيف تعرض شارة «Not authenticated»"></p>
<blockquote>
<p><strong>ملاحظة</strong></p>
<p>ستلاحظ أيضًا شارة كهرمانية «Not authenticated» في ترويسة لوحة التحليلات—رغم أن الشريط الجانبي يعرض مستخدمًا مسجّل الدخول. وهذا مقصود. إنه العطل الذي ستحقّق فيه في الخطوة 3 وتصلحه في الخطوة 4.</p>
</blockquote>
<p>والآن لننظر إلى التهيئة التي تجعل هذا يعمل.</p>
<h3 id="what-to-look-at-ما-الذي-تنظر-إليه"><bdi>What to look at </bdi>(ما الذي تنظر إليه)</h3>
<p>افتح <a href="https://github.com/stevekinney/enterprise-ui-federation/blob/main/host/rsbuild.config.ts"><code>host/rsbuild.config.ts</code></a> وابحث عن تهيئة <code>remotes</code>:</p>
<p><em>host/rsbuild.config.ts</em></p>
<pre><code class="language-typescript"><span class="hljs-attr">remotes</span>: {
  <span class="hljs-attr">remoteAnalytics</span>:
    <span class="hljs-string">&quot;remoteAnalytics@http://localhost:3001/mf-manifest.json&quot;</span>,
},
</code></pre>
<p>يخبر هذا host بمكان إيجاد بيان وحدات remote module runtime. والبيان (<code>mf-manifest.json</code>) هو العقد بين host وـ remote module: فهو يسرد كل وحدة تكشفها remote module، وأي حزم JavaScript تنفّذها، وأي اعتمادات مشتركة تعلنها remote module. ويجلب host ملف JSON هذا في <strong>runtime</strong>، <em>قبل</em> تحميل أي شيفرة من remote module، فيعرف ما هو متاح ويستطيع التفاوض على shared dependencies. ولهذا يجب أن يعمل خادما التطوير <em>كليهما</em> في الوقت نفسه: فـ host يُجري طلب شبكة إلى المنفذ <code>3001</code> عند كل تحميل صفحة.</p>
<blockquote>
<p><strong>ملاحظة</strong></p>
<p>رأيت <code>mf-manifest.json</code> بالفعل في تبويب الشبكة. ذلك الطلب هو تفاوض اتحاد الوحدات runtime في أبهى صوره: يتفق host وـ remote module على shared dependencies والوحدات المتاحة قبل تنفيذ أي شيفرة من remote module.</p>
</blockquote>
<p>افتح <a href="https://github.com/stevekinney/enterprise-ui-federation/blob/main/remote-analytics/rsbuild.config.ts"><code>remote-analytics/rsbuild.config.ts</code></a> وابحث عن تهيئة <code>exposes</code>:</p>
<p><em>remote-analytics/rsbuild.config.ts</em></p>
<pre><code class="language-typescript"><span class="hljs-attr">exposes</span>: {
  <span class="hljs-string">&quot;./analytics-dashboard&quot;</span>: <span class="hljs-string">&quot;./src/analytics-dashboard&quot;</span>,
},
</code></pre>
<p>يعلن هذا الوحدات التي تتيحها remote module للمستهلكين. فكّر في <code>exposes</code> كسطح الواجهة البرمجية العام للوحدة البعيدة: فالمسارات المدرجة هنا وحدها قابلة للاستيراد من المستهلكين. ويصير المفتاح على اليسار (<code>&quot;./analytics-dashboard&quot;</code>) مسار الاستيراد الذي يستخدمه المستهلكون (مثل <code>import(&quot;remoteAnalytics/analytics-dashboard&quot;)</code>)، أما القيمة على اليمين فهي ملف المصدر الفعلي.</p>
<p>افتح <a href="https://github.com/stevekinney/enterprise-ui-federation/blob/main/host/src/app.tsx"><code>host/src/app.tsx</code></a> لترى الاستيراد الديناميكي:</p>
<p><em>host/src/app.tsx</em></p>
<pre><code class="language-typescript"><span class="hljs-keyword">const</span> <span class="hljs-title class_">AnalyticsDashboard</span> = <span class="hljs-title class_">React</span>.<span class="hljs-title function_">lazy</span>(<span class="hljs-function">() =&gt;</span> <span class="hljs-keyword">import</span>(<span class="hljs-string">&#x27;remoteAnalytics/analytics-dashboard&#x27;</span>));
</code></pre>
<p>يحمّل host مكوّن remote module تحميلًا متأخرًا runtime. فهو غير محزَّم في بناء host. أما <a href="https://react.dev/reference/react/lazy"><code>React.lazy</code></a> مقترنًا بـ<code>import()</code> الديناميكي فيعني أن المتصفح لا ينزّل حزم JavaScript الخاصة بـ remote module إلا عندما يُصيَّر <code>&lt;AnalyticsDashboard /&gt;</code> أول مرة، لا عند تحميل الصفحة الأولى.</p>
<blockquote>
<p><strong>ماذا لو تجاهلت <code>React.lazy</code> واستخدمت استيرادًا ساكنًا؟</strong></p>
<p>قد تجرّب <code>import AnalyticsDashboard from 'remoteAnalytics/analytics-dashboard'</code>—وهو استيراد عادي في المستوى الأعلى. سيفشل هذا build time. فوحدة <code>remoteAnalytics</code> غير موجودة في <code>node_modules</code> لدى host: فحلّها يحدث <em>runtime</em> من وقت تشغيل اتحاد الوحدات، لا build time من المُجمِّع. فالاستيراد الساكن يخبر المُجمِّع أن يحلّ الوحدة ويحزمها أثناء خطوة البناء، والمُجمِّع لا يعرف ما هو <code>remoteAnalytics</code>. أما <code>import()</code> الديناميكي فيعمل لأن اتحاد الوحدات يعترضه runtime ويوجّهه عبر حلّ الوحدات الخاص به، فيجلب شيفرة remote module عبر الشبكة. و<code>React.lazy</code> مجرد غلاف مريح يحوّل ذلك <code>import()</code> الديناميكي إلى مكوّن يعرف React كيف يصيّره مع حدّ <code>&lt;Suspense&gt;</code>.</p>
</blockquote>
<p>افتح <a href="https://github.com/stevekinney/enterprise-ui-federation/blob/main/host/src/index.tsx"><code>host/src/index.tsx</code></a>—وستلاحظ أنه مجرد <code>import(&quot;./bootstrap&quot;)</code>. فهذا الحدّ غير المتزامن مطلوب كي يعمل تفاوض الوحدات المشتركة في اتحاد الوحدات. وبدونه، تفشل الوحدات المشتركة المتلهّفة في الحلّ.</p>
<blockquote>
<p><strong>لماذا يحتوي <code>index.tsx</code> على استيراد ديناميكي فحسب</strong></p>
<p>تفاوض الوحدات المشتركة في اتحاد الوحدات غير متزامن: فعلى runtime أن يتصل بكل الـ remote modules المسجَّلة ويحلّ أي إصدار من كل اعتماد مشترك سيُستخدم قبل أن تعمل أي شيفرة تطبيق. ولو استورد <code>index.tsx</code> شيفرة تطبيق بشكل تزامني، لنُفّذت تلك الشيفرة قبل اكتمال التفاوض وحصلت على خطأ وقت تشغيل: <code>Uncaught Error: Shared module is not available for eager consumption</code>. أما <code>import(&quot;./bootstrap&quot;)</code> الديناميكي فيؤجّل كل شيء حتى يصير وقت تشغيل federation جاهزًا.</p>
</blockquote>
<h3 id="checkpoint-نقطة-تحقق"><bdi>Checkpoint </bdi>(نقطة تحقق)</h3>
<p>رأيت التطبيق العامل في المتصفح وفهمت التهيئة التي تشغّله: <code>remotes</code> لدى host وهي تشير إلى عنوان البيان، و<code>exposes</code> لدى remote module وهي تعلن وحداتها العامة، والاستيراد الديناميكي المتأخر في host، والحدّ غير المتزامن في <code>index.tsx</code>.</p>
<h2 id="shared-dependency-negotiation-تفاوض-الاعتمادات-المشتركة"><bdi>Shared dependency negotiation </bdi>(تفاوض الاعتمادات المشتركة)</h2>
<p>يستخدم كل من host وـ remote module React. وبلا تهيئة shared dependencies، سيحزم كل منهما نسخته الخاصة—وهو ما يكسر الخطافات والسياق وكل ما يعتمد على نسخة React واحدة.</p>
<h3 id="what-to-look-at-ما-الذي-تنظر-إليه-1"><bdi>What to look at </bdi>(ما الذي تنظر إليه)</h3>
<p>في ملفي تهيئة rsbuild (<a href="https://github.com/stevekinney/enterprise-ui-federation/blob/main/host/rsbuild.config.ts"><code>host/rsbuild.config.ts</code></a> و<a href="https://github.com/stevekinney/enterprise-ui-federation/blob/main/remote-analytics/rsbuild.config.ts"><code>remote-analytics/rsbuild.config.ts</code></a>)، ابحث عن تهيئة <code>shared</code>. ويضبط الملفان <code>singleton: true</code> و<code>eager: true</code> على كل shared dependencies:</p>
<p><em>rsbuild.config.ts (shared)</em></p>
<pre><code class="language-typescript"><span class="hljs-attr">shared</span>: {
  <span class="hljs-attr">react</span>: { <span class="hljs-attr">singleton</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">eager</span>: <span class="hljs-literal">true</span> },
  <span class="hljs-string">&quot;react-dom&quot;</span>: { <span class="hljs-attr">singleton</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">eager</span>: <span class="hljs-literal">true</span> },
  <span class="hljs-attr">nanostores</span>: { <span class="hljs-attr">singleton</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">eager</span>: <span class="hljs-literal">true</span> },
  <span class="hljs-string">&quot;@nanostores/react&quot;</span>: { <span class="hljs-attr">singleton</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">eager</span>: <span class="hljs-literal">true</span> },
  <span class="hljs-string">&quot;@pulse/shared&quot;</span>: { <span class="hljs-attr">singleton</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">eager</span>: <span class="hljs-literal">true</span> },
},
</code></pre>
<ul>
<li><strong><code>singleton: true</code></strong>: لا تُحمَّل إلا نسخة واحدة من React، حتى لو أعلن host وـ remote module إصدارين مختلفين. ويختار وقت تشغيل اتحاد الوحدات أعلى إصدار متوافق متاح ويفرض استخدام نسخة واحدة بالضبط. وبدون ذلك، يحمّل كل مشارك نسخته الخاصة، وهو ما يكسر كل ما يعتمد على نسخة وحدة واحدة: فخطافات React والسياق وـ <strong>stores (المخازن)</strong> كلها تقع في هذه الفئة. وهذا القيد عام: فإن أعلن <em>أي</em> مشارك وحدة كأحادية النسخة، فرضها runtime على الجميع، فيستطيع host حماية سلامته حتى إن نسيَت وحدة بعيدة ضبطها.</li>
<li><strong><code>eager: true</code></strong>: يحمّل الجانبان الوحدات المشتركة فورًا. وبدون <code>eager: true</code>، تتوقع remote module أن يوفّر <em>host</em> وحدات مشتركة مثل React runtime. وهذا يعمل عند التحميل عبر مضيف، لكنه يعني أن remote module لا تستطيع الإقلاع وحدها: فليس لديها من أين تحصل على React. أما <code>eager: true</code> فتحزم React مباشرةً في مخرجات remote module كبديل احتياطي مكتفٍ بذاته. وما زال وقت تشغيل federation يزيل التكرار runtime عند وجود host، فلن تنتهي بنسختين من React في الإنتاج؛ و<code>eager</code> تضمن فقط أن يبقى النمط المستقل (<code>localhost:3001</code>) عاملًا.</li>
</ul>
<blockquote>
<p><strong>عن Nanostores</strong></p>
<p>يظهر <a href="https://npm.im/@nanostores/react"><code>@nanostores/react</code></a> في تهيئة المشاركة لدى remote module رغم أنه ليس في <code>package.json</code> الخاصة بها بعد—وهذا مقصود. فقد هُيّئ مسبقًا كي تكون إزالة التكرار في federation جاهزة عندما تثبّت الحزمة في <strong>الخطوة 4c</strong>. ولن تحتاج إلى لمس التهيئة لاحقًا.</p>
</blockquote>
<p><strong>تجربة:</strong> أضف <code>requiredVersion</code> و<code>strictVersion</code> إلى مدخل React القائم لديك في <a href="https://github.com/stevekinney/enterprise-ui-federation/blob/main/remote-analytics/rsbuild.config.ts"><code>rsbuild.config.ts</code></a> الخاص بـ remote module. أبقِ <code>singleton: true</code> و<code>eager: true</code> في مكانهما، وأضف الحقلين الجديدين فقط:</p>
<p><em>rsbuild.config.ts (shared)</em></p>
<pre><code class="language-typescript"><span class="hljs-attr">shared</span>: {
  <span class="hljs-attr">react</span>: {
    <span class="hljs-attr">singleton</span>: <span class="hljs-literal">true</span>,
    <span class="hljs-attr">eager</span>: <span class="hljs-literal">true</span>,
    <span class="hljs-attr">requiredVersion</span>: <span class="hljs-string">&quot;^19.0.0&quot;</span>,
    <span class="hljs-attr">strictVersion</span>: <span class="hljs-literal">true</span>,
  },
  <span class="hljs-comment">// ... other shared entries unchanged</span>
},
</code></pre>
<p>مع <code>strictVersion: true</code>، يرمي اتحاد الوحدات خطأً إن لم يلبِّ الإصدار الموفَّر شرط <code>requiredVersion</code>. واستخدام <code>&quot;^19.0.0&quot;</code> هنا سيُشغّل الخطأ لأن هذا المشروع يستخدم React 18. أوقف خوادم التطوير (<code>Ctrl+C</code>)، وشغّل <code>pnpm dev</code> مرة أخرى، ثم افتح <code>http://localhost:3001</code>. وستصير الصفحة <strong>فارغة</strong> (فلا يبدأ React أبدًا)، وسترى عدم توافق الإصدار في <strong>DevTools → Console</strong>:</p>
<pre><code>Error: [ Federation Runtime ]: Version 18.3.1 from remoteAnalytics of shared singleton module react does not satisfy the requirement of remoteAnalytics which needs ^19.0.0)
</code></pre>
<p>وهذا مقصود: فقد رفضت remote module إصدار React المتاح قبل أن تُصيَّر أي واجهة. وهكذا تلتقط انحراف الإصدارات بين remote modules تُنشر باستقلال.</p>
<p><img src="/arabic-cs-library/images/kinney/e30f5dd1ded90d7d.webp" alt="صفحة فارغة بعد خطأ عدم توافق الإصدار"></p>
<p><strong>أزل الحقلين وأعد التهيئة الأصلية قبل المتابعة.</strong> أوقف خوادم التطوير وشغّل <code>pnpm dev</code> مرة أخرى لالتقاط التهيئة المُرجَعة.</p>
<h3 id="checkpoint-نقطة-تحقق-1"><bdi>Checkpoint </bdi>(نقطة تحقق)</h3>
<p>ينبغي أن تكون الطرفية نظيفة: بلا أخطاء وحدات مشتركة. ولا تُحمَّل إلا نسخة واحدة من React. وإن كانت React DevTools مثبَّتة لديك، فسترى شجرة React واحدة تمتد عبر مكونات host وـ remote module معًا.</p>
<blockquote>
<p><strong>رسائل <code>[Federation Runtime] Warn</code></strong></p>
<p>قد ترى هذه في الطرفية طوال التمرين. وتظهر كلما هُيّئ اعتماد مشترك بلا <code>requiredVersion</code> صريحة (وهو حال معظم المدخلات في تهيئة المشاركة لدينا). وليست أخطاء، بل رسائل إعلامية فحسب من وقت تشغيل اتحاد الوحدات عن تفاوض الإصدارات. ويمكنك تجاهلها بأمان.</p>
</blockquote>
<h2 id="the-auth-context-problem-مشكلة-سياق-المصادقة"><bdi>The auth context problem </bdi>(مشكلة سياق المصادقة)</h2>
<p>والآن انظر إلى لوحة التحليلات بعناية أكبر. ثمة شيء خطأ.</p>
<h3 id="spot-the-bug-اكتشف-العطل"><bdi>Spot the bug </bdi>(اكتشف العطل)</h3>
<ol>
<li>انظر إلى <strong>التنقل في الشريط الجانبي</strong>: فهو يعرض «Grace Hopper» بدور «admin». ولدى host بيانات المصادقة.</li>
<li>انظر إلى ترويسة <strong>لوحة التحليلات</strong>: فهي تعرض شارة كهرمانية <strong>«Not authenticated»</strong>. أما remote module فـ<em>لا</em> تملك بيانات المصادقة.</li>
</ol>
<h3 id="why-this-happens-لماذا-يحدث-هذا"><bdi>Why this happens </bdi>(لماذا يحدث هذا)</h3>
<p>يعتمد سياق React على هوية الكائن: فيجب أن يُنتج استدعاء <code>createContext()</code> نفسه الكائن نفسه على الجانبين. وفي إعداد اتحادي، تنشئ الحزم المبنية منفصلةً كائنات سياق منفصلة، فلا يتطابق الموفّر والمستهلك أبدًا.</p>
<pre><code>sequenceDiagram
    participant Host as Host Bundle
    participant Context as React Context Registry
    participant Remote as Remote Bundle

    Host-&gt;&gt;Context: createContext() → ContextA
    Host-&gt;&gt;Context: Provide value via ContextA
    Remote-&gt;&gt;Context: createContext() → ContextB
    Remote-&gt;&gt;Context: useContext(ContextB)
    Context--&gt;&gt;Remote: Default value (no match)
    Note over Host,Remote: ContextA !== ContextB—different object identity
</code></pre>
<p>افتح <a href="https://github.com/stevekinney/enterprise-ui-federation/blob/main/host/src/shell/auth-provider.tsx"><code>host/src/shell/auth-provider.tsx</code></a>. فـ host يجلب المستخدم الحالي من <code>/api/users/me</code> ويوفّره عبر سياق React:</p>
<p><em>host/src/shell/auth-provider.tsx</em></p>
<pre><code class="language-typescript"><span class="hljs-keyword">const</span> <span class="hljs-title class_">AuthContext</span> = createContext&lt;<span class="hljs-title class_">AuthContextType</span>&gt;({ ... });

<span class="hljs-keyword">export</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">AuthProvider</span>(<span class="hljs-params">{ children }</span>) {
  <span class="hljs-comment">// Fetches user, provides via context</span>
  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">AuthContext.Provider</span> <span class="hljs-attr">value</span>=<span class="hljs-string">{value}</span>&gt;</span>{children}<span class="hljs-tag">&lt;/<span class="hljs-name">AuthContext.Provider</span>&gt;</span></span>;
}
</code></pre>
<p>والآن افتح <a href="https://github.com/stevekinney/enterprise-ui-federation/blob/main/remote-analytics/src/analytics-dashboard.tsx"><code>remote-analytics/src/analytics-dashboard.tsx</code></a>. وابحث عن قيم المصادقة المكتوبة مباشرةً قرب أعلى المكوّن:</p>
<p><em>remote-analytics/src/analytics-dashboard.tsx</em></p>
<pre><code class="language-typescript"><span class="hljs-comment">// THE <span class="hljs-doctag">BUG:</span> This component has no access to the host&#x27;s auth context.</span>
<span class="hljs-comment">// It cannot read the current user or auth token.</span>
<span class="hljs-comment">// On the main branch, this is intentionally broken.</span>
<span class="hljs-keyword">const</span> isAuthenticated = <span class="hljs-literal">false</span>;
<span class="hljs-keyword">const</span> <span class="hljs-attr">userName</span>: <span class="hljs-built_in">string</span> | <span class="hljs-literal">null</span> = <span class="hljs-literal">null</span>;
</code></pre>
<p><em>ملاحظة:</em> هذه مكتوبة مباشرةً لأن سياق React لا يستطيع عبور حدود federation</p>
<p>لا سبيل للوحدة البعيدة إلى الوصول إلى سياق React لدى host. فرغم أن <code>&lt;AnalyticsDashboard /&gt;</code> يُصيَّر <em>داخل</em> <code>&lt;AuthProvider&gt;</code> لدى host، فإن شيفرة المكوّن <em>بُنيت منفصلة</em>. ولا يعبر سياق React حدود اتحاد الوحدات: فحلّ وحدة React لدى remote module يرى كائن سياق مختلفًا عن الذي يراه host.</p>
<blockquote>
<p><strong>يُطابَق سياق React بهوية الكائن، لا بالنوع.</strong></p>
<p>عندما ينادي host <code>createContext(...)</code>، يعود إليه كائن JavaScript محدد—لنسمّه <code>ContextA</code>. وعندما تنادي الحزمة المبنية منفصلةً في remote module <code>createContext(...)</code> كذلك (أو تستورد ما يبدو أنه السياق نفسه من ملف مشترك)، يعود إليها كائن JavaScript <em>مختلف</em> هو <code>ContextB</code>. ويعمل خُطّاف <a href="https://react.dev/reference/react/useContext"><code>useContext</code></a> في React بالصعود في شجرة المكوّنات للعثور على <code>&lt;Context.Provider&gt;</code> يكون كائن سياقه <code>===</code> للكائن الممرَّر. فـ<code>&lt;AuthContext.Provider&gt;</code> لدى host يوفّر <code>ContextA</code>؛ أما <code>useContext(AuthContext)</code> لدى remote module فيطلب <code>ContextB</code>. ولا يتطابقان أبدًا—فتقرأ remote module القيمة الافتراضية دائمًا.</p>
<p>قد تظن: «صدّر السياق من <code>@pulse/shared</code> واستورده في الموضعين». حتى هذا لن يعمل: فهوية سياق React تقوم على <em>نسخة الوحدة</em>، لا على النوع. فأنواع TypeScript تُمحى وقت التصريف؛ وما يهم runtime هو هل تلقّى جزءا الشيفرة <em>كائن JavaScript نفسه</em>. ومع اتحاد الوحدات، ما لم تُعلَن حزمة كاعتماد مشترك أحادي النسخة، يقيّمها host وـ remote module باستقلال—فيُشغَّل <code>createContext()</code> مرتين، منتجًا كائنين متمايزين. ونقل <code>createContext</code> إلى حزمة مشتركة لا يفيد إلا إن كانت تلك الحزمة نفسها وحدة مشتركة أحادية النسخة.</p>
</blockquote>
<h3 id="checkpoint-نقطة-تحقق-2"><bdi>Checkpoint </bdi>(نقطة تحقق)</h3>
<p>فهمت لماذا تعرض لوحة التحليلات <strong>Not authenticated</strong>: فأشجار سياق React لا تمتد عبر حدود federation. ولدى host بيانات المصادقة، لكن remote module لا تستطيع الوصول إليها عبر آليات React المدمجة.</p>
<h2 id="cross-boundary-communication-التواصل-العابر-للحدود"><bdi>Cross-boundary communication </bdi>(التواصل العابر للحدود)</h2>
<p>الحل هو استخدام مكتبة إدارة حالة مستقلة عن إطار العمل يستطيع host وـ remote module مشاركتها. و<code>nanostores</code> مثبَّتة بالفعل في <code>@pulse/shared</code>، وكل ما تحتاجه هو إنشاء store وربطه.</p>
<h3 id="create-the-auth-store-أنشئ-مخزن-المصادقة"><bdi>Create the auth store </bdi>(أنشئ مخزن المصادقة)</h3>
<p>أنشئ ملفًا جديدًا <code>shared/src/auth-store.ts</code> (ملاحظة: <a href="https://github.com/stevekinney/enterprise-ui-federation/blob/main/shared/src/auth.ts"><code>auth.ts</code></a> موجود بالفعل في ذلك المجلد، وهو يحوي أدوات قناة البث ولا علاقة له بما تحتاجه هنا):</p>
<blockquote>
<p><strong>ما هي ذرّة nanostore؟</strong></p>
<p><code>atom</code> أبسط عنصر أولي في nanostores: حاوية تفاعلية لقيمة واحدة. واستدعاء <code>atom(initialValue)</code> يعيد كائن مخزن بثلاث دوال: <code>.get()</code> لقراءة القيمة الحالية، و<code>.set(newValue)</code> لكتابة قيمة جديدة وإخطار كل المشتركين، و<code>.subscribe(callback)</code> للاستماع إلى التغييرات. ويغلّف خُطّاف <code>useStore</code> من <a href="https://github.com/nanostores/react"><code>@nanostores/react</code></a> الدالة <code>.subscribe()</code> في خُطّاف React، فيعيد تصيير المكوّن كلما تغيّرت قيمة الذرّة. والذرّة نفسها بلا أي اعتماد على React: فهي JavaScript صرفة، ولهذا بالضبط تستطيع عبور حدود أطر العمل وـ federation التي لا تستطيع العناصر الأولية الخاصة بـReact عبورها.</p>
</blockquote>
<p><em>shared/src/auth-store.ts</em></p>
<pre><code class="language-typescript"><span class="hljs-keyword">import</span> { atom } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;nanostores&#x27;</span>;
<span class="hljs-keyword">import</span> <span class="hljs-keyword">type</span> { <span class="hljs-title class_">AuthContext</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;./types&#x27;</span>;

<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> authStore = atom&lt;<span class="hljs-title class_">AuthContext</span>&gt;({
  <span class="hljs-attr">user</span>: <span class="hljs-literal">null</span>,
  <span class="hljs-attr">isAuthenticated</span>: <span class="hljs-literal">false</span>,
  <span class="hljs-attr">token</span>: <span class="hljs-literal">null</span>,
});
</code></pre>
<p>ثم أضف التصدير التالي إلى <a href="https://github.com/stevekinney/enterprise-ui-federation/blob/main/shared/src/index.ts"><code>shared/src/index.ts</code></a>:</p>
<p><em>shared/src/index.ts</em></p>
<pre><code class="language-typescript"><span class="hljs-keyword">export</span> * <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;./auth-store&#x27;</span>;
</code></pre>
<h3 id="write-to-the-store-from-the-host-اكتب-إلى-المخزن-من-المضيف"><bdi>Write to the store from the host </bdi>(اكتب إلى المخزن من المضيف)</h3>
<p>افتح <a href="https://github.com/stevekinney/enterprise-ui-federation/blob/main/host/src/shell/auth-provider.tsx"><code>host/src/shell/auth-provider.tsx</code></a>. واستورد store وحدّثه عند تغيّر حالة المصادقة.</p>
<p>أضف استيرادًا ثانيًا من <code>@pulse/shared</code>—وأبقِه منفصلًا عن الاستيراد الحالي الخاص بالأنواع وحده، لأن هذا استيراد لقيمة وقت تشغيل:</p>
<blockquote>
<p><strong>ملاحظة</strong></p>
<p>تُمحى صيغة <code>import type</code> في TypeScript كليًا وقت التصريف: فهي موجودة لفحص الأنواع فقط ولا تنتج أي مخرجات JavaScript. ولا يمكن تضمين قيمة وقت تشغيل مثل <code>authStore</code> في عبارة <code>import type</code>. وإبقاؤهما في سطري <code>import</code> منفصلين أوضح طريقة للإشارة إلى أي الاستيرادات للأنواع وحدها وأيها يحمل شيفرة وقت تشغيل.</p>
</blockquote>
<p><em>host/src/shell/auth-provider.tsx</em></p>
<pre><code class="language-typescript"><span class="hljs-keyword">import</span> <span class="hljs-keyword">type</span> { <span class="hljs-title class_">User</span>, <span class="hljs-title class_">AuthContext</span> <span class="hljs-keyword">as</span> <span class="hljs-title class_">AuthContextType</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@pulse/shared&#x27;</span>;
<span class="hljs-keyword">import</span> { authStore } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@pulse/shared&#x27;</span>;
</code></pre>
<p>داخل <code>useEffect</code>، اكتب إلى مخزن nanostores مباشرةً بعد استدعائي الحالة القائمين في كتلة <code>try</code>:</p>
<p><em>host/src/shell/auth-provider.tsx</em></p>
<pre><code class="language-typescript"><span class="hljs-keyword">try</span> {
  <span class="hljs-keyword">const</span> response = <span class="hljs-keyword">await</span> <span class="hljs-title function_">fetch</span>(<span class="hljs-string">&#x27;/api/users/me&#x27;</span>);
  <span class="hljs-keyword">const</span> <span class="hljs-attr">data</span>: <span class="hljs-title class_">User</span> = <span class="hljs-keyword">await</span> response.<span class="hljs-title function_">json</span>();
  <span class="hljs-title function_">setUser</span>(data);
  <span class="hljs-title function_">setToken</span>(<span class="hljs-string">&#x27;mock-jwt-token-&#x27;</span> + data.<span class="hljs-property">id</span>);
  authStore.<span class="hljs-title function_">set</span>({
    <span class="hljs-attr">user</span>: data,
    <span class="hljs-attr">isAuthenticated</span>: <span class="hljs-literal">true</span>,
    <span class="hljs-attr">token</span>: <span class="hljs-string">&#x27;mock-jwt-token-&#x27;</span> + data.<span class="hljs-property">id</span>,
  });
} <span class="hljs-keyword">catch</span> (error) {
  <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">error</span>(<span class="hljs-string">&#x27;Failed to fetch current user:&#x27;</span>, error);
}
</code></pre>
<p><em>ملاحظة:</em> يكتب إلى مخزن nanostores المشترك كي تستطيع remote module قراءته</p>
<h3 id="read-from-the-store-in-the-remote-اقرأ-من-المخزن-في-الوحدة-البعيدة"><bdi>Read from the store in the remote </bdi>(اقرأ من المخزن في الوحدة البعيدة)</h3>
<p>أولًا، أضف <code>@nanostores/react</code> إلى remote module كي تستطيع استخدام ارتباطات React. وفي طرفية منفصلة (لا التي تشغّل <code>pnpm dev</code>)، شغّل من جذر المستودع:</p>
<pre><code class="language-bash">pnpm --filter @pulse/remote-analytics add @nanostores/react
</code></pre>
<blockquote>
<p><strong>لماذا؟</strong></p>
<p>يستخدم pnpm عزلًا صارمًا للوحدات: فلا تستطيع كل حزمة أن تستورد إلا اعتماداتها المعلنة. فرغم أن <code>@pulse/shared</code> يعتمد بالفعل على <code>@nanostores/react</code>، تحتاج remote module إلى إعلانها الخاص لحلّ الاستيراد build time. أما runtime، فتهيئة الأحادية النسخة في اتحاد الوحدات تضمن ألا تُحمَّل إلا نسخة واحدة.</p>
</blockquote>
<p>والآن افتح <a href="https://github.com/stevekinney/enterprise-ui-federation/blob/main/remote-analytics/src/analytics-dashboard.tsx"><code>remote-analytics/src/analytics-dashboard.tsx</code></a>. واستبدل قيم المصادقة المكتوبة مباشرةً بمخزن nanostores.</p>
<p>أضف هذين الاستيرادين:</p>
<p><em>remote-analytics/src/analytics-dashboard.tsx</em></p>
<pre><code class="language-typescript"><span class="hljs-keyword">import</span> { useStore } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@nanostores/react&#x27;</span>;
<span class="hljs-keyword">import</span> { authStore } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@pulse/shared&#x27;</span>;
</code></pre>
<p>داخل المكوّن، ابحث عن كتلة التعليق <code>// THE BUG</code> وسطري <code>const</code> المكتوبين مباشرةً تحتها واحذفها، ثم استبدلها بمخزن nanostores:</p>
<pre><code class="language-typescript"><span class="hljs-comment">// Delete these five lines:</span>
<span class="hljs-comment">// THE <span class="hljs-doctag">BUG:</span> This component has no access to the host&#x27;s auth context.</span>
<span class="hljs-comment">// It cannot read the current user or auth token.</span>
<span class="hljs-comment">// On the main branch, this is intentionally broken.</span>
<span class="hljs-keyword">const</span> isAuthenticated = <span class="hljs-literal">false</span>;
<span class="hljs-keyword">const</span> <span class="hljs-attr">userName</span>: <span class="hljs-built_in">string</span> | <span class="hljs-literal">null</span> = <span class="hljs-literal">null</span>;
</code></pre>
<p><em>remote-analytics/src/analytics-dashboard.tsx</em></p>
<pre><code class="language-typescript"><span class="hljs-comment">// Add these three lines in their place:</span>
<span class="hljs-keyword">const</span> auth = <span class="hljs-title function_">useStore</span>(authStore);
<span class="hljs-keyword">const</span> isAuthenticated = auth.<span class="hljs-property">isAuthenticated</span>;
<span class="hljs-keyword">const</span> userName = auth.<span class="hljs-property">user</span>?.<span class="hljs-property">name</span> ?? <span class="hljs-literal">null</span>;
</code></pre>
<p><em>ملاحظة:</em> يقرأ من نسخة الذرّة نفسها التي يكتب إليها host</p>
<h3 id="why-this-works-لماذا-ينجح-هذا"><bdi>Why this works </bdi>(لماذا ينجح هذا)</h3>
<p>ثمة أمران يجعلان هذا ينجح:</p>
<ol>
<li><strong><code>@pulse/shared</code> اعتماد مشترك أحادي النسخة</strong> في ملفي تهيئة rsbuild. هذا يعني أن host وـ remote module يتشاركان نسخة الوحدة نفسها بالضبط من <code>@pulse/shared</code> runtime: فالذرّة <code>authStore</code> التي ينشئها <code>atom(...)</code> في <code>auth-store.ts</code> هي الكائن نفسه في host وـ remote module معًا.</li>
<li><strong><code>nanostores</code> و<code>@nanostores/react</code> اعتمادان مشتركان أحاديا النسخة أيضًا.</strong> وهذا يضمن أن مكتبة store وارتباطاتها بـReact نسخة واحدة على الجانبين، فيشترك <code>useStore()</code> في remote module في الذرّة نفسها التي يكتب إليها host.</li>
</ol>
<p>وعندما ينادي host <code>authStore.set(...)</code>، يرى خُطّاف <code>useStore(authStore)</code> في remote module التحديث فورًا، لأنهما حرفيًا الكائن نفسه في الذاكرة.</p>
<blockquote>
<p><strong>ارتباط الأحادية النسخة حمولة إنشائية.</strong></p>
<p>كل جزء من هذا الحل يعتمد على إعلان <code>@pulse/shared</code> كاعتماد مشترك أحادي النسخة في ملفي تهيئة rsbuild. فلو غاب عن <code>shared</code>، لحزم اتحاد الوحدات نسخة منفصلة من <code>@pulse/shared</code> في host وـ remote module معًا. وحينها يكتب <code>authStore.set(...)</code> لدى host إلى كائن ذرّة واحد، بينما يشترك <code>useStore(authStore)</code> لدى remote module في كائن ذرّة مختلف تمامًا لا يتلقى أي تحديثات قط. وسترى «Not authenticated» إلى الأبد، بلا خطأ وبلا سبب ظاهر. وينطبق الأمر نفسه على <code>nanostores</code> نفسها: فلو تكررت المكتبة التي تنفّذ <code>.subscribe()</code> و<code>.set()</code>، لغدت الاشتراكات المُنشأة على إحدى النسختين غير مرئية للأخرى. ويجب أن تكون الحزم الثلاث كلها—<code>@pulse/shared</code> و<code>nanostores</code> و<code>@nanostores/react</code>—أحادية النسخة كي تعمل التفاعلية العابرة للحدود.</p>
</blockquote>
<blockquote>
<p><strong>إن كانت الشارة ما زالت تقول «Not authenticated»</strong></p>
<p>بعد إجراء هذه التغييرات، تحقق من إدراج <code>@pulse/shared</code> في تهيئة <code>shared</code> في ملفي <code>rsbuild.config.ts</code>. فبدون ذلك، تحزم كل جهة نسختها الخاصة من <code>@pulse/shared</code> وتنشئ نسخ ذرّات منفصلة: يكتب host إلى ذرّة وتقرأ remote module من أخرى مختلفة.</p>
</blockquote>
<p>وهذا هو الإدراك الجوهري: <strong>الحالة المستقلة عن إطار العمل (nanostores، وBroadcastChannel، والأحداث المخصصة) تعبر الحدود التي لا تستطيع الحالة الخاصة بإطار العمل (سياق React) عبورها</strong>—لكن فقط إن كانت الوحدة التي تنشئ الحالة مشتركة بين الجانبين.</p>
<p>أوقف خوادم التطوير (<code>Ctrl+C</code>) وشغّل <code>pnpm dev</code> مرة أخرى لالتقاط الملف الجديد، والتصدير الجديد، والاعتماد المثبَّت حديثًا. ثم افتح <a href="http://localhost:3000/">http://localhost:3000</a>.</p>
<h3 id="checkpoint-نقطة-تحقق-3"><bdi>Checkpoint </bdi>(نقطة تحقق)</h3>
<p>تعرض لوحة التحليلات الآن شارة خضراء <strong>«Viewing as: Grace Hopper»</strong> بدل الشارة الكهرمانية «Not authenticated». فسياق المصادقة يتدفق من host إلى remote module عبر مخزن nanostores المشترك.</p>
<p><img src="/arabic-cs-library/images/kinney/257dcc36abbba701.webp" alt="التطبيق بعد الإصلاح يعرض Viewing as Grace Hopper"></p>
<h2 id="stretch-goals-أهداف-إضافية"><bdi>Stretch goals </bdi>(أهداف إضافية)</h2>
<ul>
<li><a href="https://stevekinney.com/courses/enterprise-ui/broadcast-channel">BroadcastChannel للتواصل العابر للحدود</a>: طبّق المصادقة العابرة للحدود نفسها باستخدام واجهة <code>BroadcastChannel</code> في المتصفح بدل nanostores—بلا حاجة إلى اعتمادات مشتركة أحادية النسخة.</li>
<li><a href="https://stevekinney.com/courses/enterprise-ui/error-boundaries-and-federation">حدود الأخطاء واتحاد الوحدات</a>: أوقف خادم تطوير remote module، وأعد تحميل host، واكتشف لماذا لا تستطيع حدود أخطاء React التقاط أعطال federation.</li>
<li><a href="https://stevekinney.com/courses/enterprise-ui/standalone-remotes">الوحدات البعيدة المستقلة</a>: زُر <code>localhost:3001</code> مباشرةً وافهم لماذا النمط المستقل أهم قرار لتجربة المطوّر في معمارية اتحادية.</li>
</ul>
<h2 id="runtime-vs-build-time-composition-التركيب-وقت-التشغيل-مقابل-وقت-البناء"><bdi>Runtime vs. build-time composition </bdi>(التركيب وقت التشغيل مقابل وقت البناء)</h2>
<p>لقد خضت الآن الكلفة التشغيلية الكاملة لاتحاد الوحدات. وقبل المتابعة، يجدر أن نكون صادقين بشأن أين تبرَّر تلك الكلفة وأين لا تبرَّر.</p>
<h3 id="where-runtime-composition-wins-أين-يتفوق-التركيب-وقت-التشغيل"><bdi>Where runtime composition wins </bdi>(أين يتفوق التركيب وقت التشغيل)</h3>
<p><strong>عمليات النشر المستقلة.</strong> هذا هو السبب الوحيد للتوجه إلى اتحاد الوحدات. فعندما تصدر فرقة التحليلات وفرقة القشرة وفق جدولين مختلفين، يتيح لهما التركيب runtime النشر باستقلال: فيجلب host ما تقدمه remote module حاليًا بلا إصدار منسّق. ولا تمنحك أي استراتيجية تركيب أخرى ذلك.</p>
<p><strong>عزل التقنيات.</strong> لأن الحدّ عقد شبكي (البيان ومسارات الوحدات المكشوفة)، تستطيع remote modules مختلفة استخدام أطر عمل مختلفة، أو إصدارات React مختلفة، أو حتى أدوات بناء مختلفة—ما دامت تكشف واجهة متوافقة. فيمكن أن يحمّل مضيف React 18 وحدة بعيدة بـReact 19، أو تمزج React وVue، بطرق لا تستطيع حزمة مشتركة استيعابها.</p>
<p><strong>الخنق التدريجي.</strong> تستطيع وحدة بعيدة أن تلفّ شيفرة قديمة وتكشفها كمكوّن حديث. ولا يحتاج host إلى معرفة ذلك أبدًا. وهذا يجعل اتحاد الوحدات أداة عملية لترحيل التطبيقات القديمة الكبيرة بلا إعادة كتابة جذرية—وهو ما ستستكشفه مباشرةً في <a href="https://stevekinney.com/courses/enterprise-ui/strangler-fig-and-codemods-exercise">التمرين 9</a>.</p>
<h3 id="where-it-costs-you-أين-تكلفك"><bdi>Where it costs you </bdi>(أين تكلّفك)</h3>
<p><strong>تجربة المطوّر.</strong> شغّلت خادمَي تطوير، وهيّأت عناوين بيانات، ونقّحت أخطاء إقلاع غير متزامن، وتصارعت مع علمَي <code>singleton</code>/<code>eager</code>. لا شيء من ذلك موجود في مستودع أحادي بمساحة عمل. وضريبة تجربة المطوّر حقيقية ومستمرة: فكل مطوّر جديد في الفريق يحتاج إلى فهم طوبولوجيا federation قبل أن ينقّح بفعالية.</p>
<p><strong>سلامة الأنواع تتوقف عند الحدّ.</strong> فلا يستطيع TypeScript أن يرى عبر مدخل وحدة بعيدة. ويعيد <code>import('remoteAnalytics/analytics-dashboard')</code> لدى host النوع <code>any</code> إلا إن كنت تحافظ يدويًا على بدائل تعريفات أنواع أو تستخدم إضافة تولّدها. والأخطاء التي كانت ستُلتقط وقت التصريف في مستودع أحادي تصير أعطالًا runtime في الإنتاج.</p>
<p><strong>إدارة الحالة تصير قيدًا.</strong> فسياق React، ومخازن Zustand، وRedux، وأي مكتبة حالة أخرى تعتمد على نسخة الوحدة، تنكسر بصمت عبر حدود federation. وعليك أن تتوجه إلى عناصر أولية مستقلة عن إطار العمل—nanostores، وBroadcastChannel، والأحداث المخصصة—وأن تعلن كل شيء مشترك كأحادي النسخة. وهذا يعمل، لكنه يضيف طبقة تعقيد لا وجود لها في التركيب build time.</p>
<p><strong>أنماط الفشل غير مرئية.</strong> فعندما يفشل تحميل وحدة بعيدة، لا تستطيع حدود أخطاء React التقاط خطأ وقت تشغيل federation: فتحصل على قسم فارغ بلا أي إشارة مرئية إلى ما جرى. ويتطلب التنقيح أن تعرف أن تفحص تبويب الشبكة بحثًا عن طلب البيان، ثم الطرفية بحثًا عن تحذيرات وقت تشغيل federation، ثم عنوان remote module المستقل للتأكد من أنها تعمل أصلًا.</p>
<h3 id="the-decision-القرار"><bdi>The decision </bdi>(القرار)</h3>
<table>
<thead>
<tr>
<th></th>
<th>runtime (federation)</th>
<th>build time (مساحة العمل)</th>
</tr>
</thead>
<tbody>
<tr>
<td>عمليات النشر المستقلة</td>
<td>نعم</td>
<td>لا</td>
</tr>
<tr>
<td>فحص الأنواع وقت التصريف</td>
<td>لا (تعريفات يدوية)</td>
<td>نعم، عبر كل الحزم</td>
</tr>
<tr>
<td>إعادة التحميل الساخن عبر الحدود</td>
<td>لا (أعد بناء remote module)</td>
<td>نعم</td>
</tr>
<tr>
<td>الحالة العابرة للحدود</td>
<td>nanostores / BroadcastChannel</td>
<td>سياق React</td>
</tr>
<tr>
<td>تهيئة shared dependencies</td>
<td>مطلوبة (<code>singleton</code>, <code>eager</code>)</td>
<td>لا حاجة لأي منها</td>
</tr>
<tr>
<td>خوادم التطوير</td>
<td>واحد لكل وحدة بعيدة + host</td>
<td>واحد</td>
</tr>
<tr>
<td>تعقيد التنقيح</td>
<td>مرتفع</td>
<td>منخفض</td>
</tr>
</tbody>
</table>
<p>الاختيار الصحيح هو التركيب build time في الغالبية العظمى من الحالات—إلى أن لا يكون. فإن كانت فرقك تنشر وفق جداول مختلفة، أو كان مستودعك يمتد عبر حدود تقنية لا يمكن توحيدها، فاتحاد الوحدات يستحق كلفته. وإلا فأنت تدفع كلفة تشغيلية إضافية لمشكلة لا تملكها.</p>
<h2 id="whats-next-ما-التالي"><bdi>What's next </bdi>(ما التالي)</h2>
<p>لقد لمست فعلًا ما تكلّفه التركيب runtime. والسؤال التالي الطبيعي: ماذا لو استهلكت وحدة التحليلات نفسها كحزمة مساحة عمل عادية—بلا مدخل وحدة بعيدة، ولا بيان، ولا تفاوض اعتمادات مشتركة؟ المنتج نفسه، ومعمار أبسط جذريًا. وهذا ما يستكشفه <a href="https://stevekinney.com/courses/enterprise-ui/build-time-composition-exercise">التركيب وقت البناء</a>.</p>
`,c={book:e,chapter:s,chapterTitle:t,slug:n,title:o,headings:a,html:r};export{e as book,s as chapter,t as chapterTitle,c as default,a as headings,r as html,n as slug,o as title};
