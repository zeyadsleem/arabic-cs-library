const s="patterns-dev",n="vanilla",a="أنماط JavaScript",t="prpl",l="نمط PRPL (PRPL Pattern)",p=[{depth:2,id:"مراجعة-سريعة-للأعمدة-الأربعة",text:"مراجعة سريعة للأعمدة الأربعة"},{depth:2,id:"لماذا-وجد-prpl-في-المقام-الأول",text:"لماذا وُجد PRPL في المقام الأول"},{depth:2,id:"الدفع-من-دفع-الخادم-إلى-early-hints",text:"الدفع: من دفع الخادم إلى Early Hints"}],e=`<p>PRPL — <strong>الدفع، العرض، التخزين المسبق، التحميل الكسول (Push, Render, Pre-cache, Lazy-load)</strong> — هي استراتيجية طورتها Google عام 2016 لجعل تطبيقات الويب قابلة للاستخدام على شبكات الهاتف المحمول المتقطعة والهواتف ضعيفة الإمكانات. كان هذا النمط سائدًا في التسليم ذو الأولوية الأولى من نحو 2016 حتى 2019؛ ولا تزال أعمدتها نصائح جيدة اليوم، لكن <em>التنفيذات</em> تطورت. زال دفع الخادم (server push) من Chrome، وامتزجت هياكل التطبيقات (app shells) إلى حد كبير مع SSR الحديث مع البث، وأصبحت المقاييس التي نقيسها LCP وINP بدلاً من تقديرات time-to-interactive.</p>
<p>يحافظ هذا المقال على تأطير الأعمدة الأربعة الأصلي لأنه لا يزال قائمة تحقق مفيدة، ثم يوضح شكل كل عمود اليوم.</p>
<h2 id="مراجعة-سريعة-للأعمدة-الأربعة">مراجعة سريعة للأعمدة الأربعة</h2>
<table>
<thead>
<tr>
<th>العمود</th>
<th>نية عام 2016</th>
<th>التنفيذ الحالي</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>الدفع</strong></td>
<td>تسليم الموارد الحرجة إلى جانب المستند عبر دفع خادم HTTP/2</td>
<td><code>، </code>، و<code>103 Early Hints</code> عبر HTTP</td>
</tr>
<tr>
<td><strong>العرض</strong></td>
<td>جعل أول مسار تفاعلي في أقرب وقت ممكن</td>
<td>تحسين LCP وINP عبر SSR والبث وتقسيم الشيفرة على مستوى المسار</td>
</tr>
<tr>
<td><strong>التخزين المسبق</strong></td>
<td>استخدام عامل خدمة لملء ذاكرة المسارات المرجّحة التالية</td>
<td>ذاكرة Workbox وقت التشغيل، \`\`، والجلب المسبق على مستوى الإطار (Next/Remix/SvelteKit)</td>
</tr>
<tr>
<td><strong>التحميل الكسول</strong></td>
<td>تأجيل كل ما ليس ضروريًا لأول رسم</td>
<td><code>import()</code> الديناميكي، التحميل الكسول الأصلي (<code>loading=&quot;lazy&quot;</code>)، تلميحات الأولوية (<code>fetchpriority</code>)، <code>content-visibility</code></td>
</tr>
</tbody>
</table>
<h2 id="لماذا-وجد-prpl-في-المقام-الأول">لماذا وُجد PRPL في المقام الأول</h2>
<p>تحميل صفحة ساذج هو سلسلة من رحلات الذهاب والإياب. يطلب المتصفح HTML، يحلله، يكتشف ورقة أنماط، يطلبها، يكتشف سكربتًا، يطلبه، يكتشف خطًا، وهكذا. في اتصال 4G بزمن استجابة دائري يزيد على 100ms، تكون كل خطوة ظاهرة للمستخدم. كان PRPL استجابة لذلك: افعل كل ما تستطيع لتقليل تلك الرحلات، ثم خزّن النتيجة بقوة بحيث تدفع <em>الزيارة التالية</em> تكلفة أقل.</p>
<p>اعتمد مقال PRPL الأصلي بقوة على دفع خادم HTTP/2 كحل لمشكلة رحلات الذهاب والإياب. لقد تغيرت هذه القصة.</p>
<h2 id="الدفع-من-دفع-الخادم-إلى-early-hints">الدفع: من دفع الخادم إلى Early Hints</h2>
<p>عند نشر PRPL، كانت التوصية بدفع CSS الحرج وأجزاء JavaScript الأولية مع استجابة HTML كي لا يضطر المتصفح إلى اكتشافها وطلبها. كانت الآلية هي دفع خادم HTTP/2.</p>
<p><strong>دفع الخادم مات عمليًا.</strong> عطّل Chrome <a href="https://developer.chrome.com/blog/removing-push">دفع خادم HTTP/2 افتراضيًا في الإصدار 106 (أواخر 2022)</a> بعد أن أظهرت سنوات من القياس أنه لم يكن ناجحًا؛ إذ استخدمه نحو 1.25% فقط من مواقع HTTP/2، وفي كثير من الحالات كررت الموارد المدفوعة بايتات كانت الذاكرة المؤقتة تحتوي عليها بالفعل. وتخلت مواصفة HTTP/3 من الدفع إلى حد كبير.</p>
<p>ما الذي حل محل ذلك:</p>
<p><strong>\`\`</strong> يعلن جلبًا عالي الأولوية مباشرة في HTML. إنه الأداة الأساسية لإخبار المتصفح: «سوف تحتاج إلى هذا الخط أو السكربت أو الصورة؛ لا تنتظر حتى تحلل ما يكفي لاكتشافه».</p>
<pre><code class="language-javascript">&lt;link rel=<span class="hljs-string">&quot;preload&quot;</span> href=<span class="hljs-string">&quot;/fonts/inter.woff2&quot;</span> <span class="hljs-keyword">as</span>=<span class="hljs-string">&quot;font&quot;</span> type=<span class="hljs-string">&quot;font/woff2&quot;</span> crossorigin&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">link</span> <span class="hljs-attr">rel</span>=<span class="hljs-string">&quot;modulepreload&quot;</span> <span class="hljs-attr">href</span>=<span class="hljs-string">&quot;/assets/app.js&quot;</span>&gt;</span>\`\`\`

**\`103 Early Hints\` عبر HTTP** هو الوريث الحديث لدفع الخادم، وهو الحل الذي يعالج فعلاً مشكلة رحلات الذهاب والإياب التي كان PRPL يهتم بها. قبل أن ينتهي الخادم من إنشاء الاستجابة الكاملة، يمكنه إرسال استجابة مؤقتة \`103\` مع رؤوس \`Link\` تخبر المتصفح بما يبدأ في جلبه:

\`\`\`javascript
HTTP/1.1 103 Early Hints
Link: &lt;/assets/app.js&gt;</span>; rel=preload; <span class="hljs-keyword">as</span>=script
<span class="hljs-title class_">Link</span>: &lt;<span class="hljs-regexp">/assets/</span>app.<span class="hljs-property">css</span>&gt;; rel=preload; <span class="hljs-keyword">as</span>=style
<span class="hljs-variable constant_">HTTP</span>/<span class="hljs-number">1.1</span> <span class="hljs-number">200</span> <span class="hljs-variable constant_">OK</span>
<span class="hljs-title class_">Content</span>-<span class="hljs-title class_">Type</span>: text/html
...<span class="hljs-string">\`\`</span><span class="hljs-string">\`

على عكس دفع الخادم، تترك Early Hints المتصفح مسؤولًا: يمكنه تجاهل التلميح إذا كان المورد مخزنًا بالفعل، فلا تهدر بايتات. وهي مدعومة في Chrome وEdge وFirefox، وتتاح عبر Cloudflare وFastly وVercel.

**تلميحات الأولوية** (\`</span>fetchpriority=<span class="hljs-string">&quot;high&quot;</span><span class="hljs-string">\`) و\`</span><span class="hljs-string">\` تكملان مجموعة الأدوات. استخدم preconnect مع مضيفات الأصول عبر النطاقات، واستخدم \`</span>fetchpriority<span class="hljs-string">\` لدفع صورة LCP إلى مقدمة قائمة الانتظار.

## العرض: تحسين LCP، لا «التفاعلية»

كان حرف «R» في PRPL يعني عرض المسار الأولي في أسرع وقت ممكن. النصيحة نفسها؛ لكن المقياس قد تغير.

الأرقام المهمة حاليًا هي Core Web Vitals: **LCP** (Largest Contentful Paint، الهدف ≤ 2.5s)، و**INP** (Interaction to Next Paint، الذي [حل محل FID في مارس 2024](https://web.dev/articles/inp)، الهدف ≤ 200ms)، و**CLS** (Cumulative Layout Shift، الهدف ≤ 0.1). LCP هو المقياس الأكثر تأثرًا بعمود العرض.

أساليب ملموسة تحسّن LCP اليوم:

- **اعرض المحتوى الموجود أعلى الطية من جانب الخادم** بحيث يكون عنصر LCP في HTML الأولي. تفعل أطر مثل Next.js وRemix وSvelteKit وNuxt وAstro ذلك افتراضيًا.
- **بث الاستجابة** كي يبدأ المتصفح في تحليل الأصول واكتشافها قبل أن ينتهي الخادم من العرض. تجعل \`</span>renderToPipeableStream<span class="hljs-string">\` في React 18 و\`</span><span class="hljs-string">\` الحدود هذا التقدم تدريجيًا: تُشحن القشرة فورًا وتصل الأجزاء الأبطأ مع حلها.
- **ضمّن CSS الحرج** الخاص بأنماط أعلى الطية كي لا يتأخر أول رسم بسبب رحلة ذهاب وإياب إلى ورقة أنماط.
- **استضف الخطوط محليًا وحمّلها مسبقًا** مع \`</span>crossorigin<span class="hljs-string">\`؛ فالخطوط على الويب سبب شائع للتراجع في LCP.
- **امنح صورة LCP أولوية \`</span>fetchpriority=<span class="hljs-string">&quot;high&quot;</span><span class="hljs-string">\`** وتجاوز التحميل الكسول لها.

كُتب مقال PRPL الأصلي قبل أن يصبح لـ«render» معايير نجاح موحدة. الارتباط بـ LCP/INP يجعل العمود قابلًا للاختبار؛ فيمكنك إثبات أن التغيير ساعد بدل التخمين.

## التخزين المسبق: عامل الخدمة، الجلب المسبق، وحواف CDN

يستخدم العمود الثالث وقت الخمول للتحضير لطلب المستخدم *التالي*. هناك ثلاث طبقات يجدر استخدامها معًا:

**التخزين المؤقت وقت التشغيل باستخدام عامل خدمة.** [Workbox](https://developer.chrome.com/docs/workbox) هي المكتبة الفعلية: اختر استراتيجية لكل مسار (\`</span><span class="hljs-title class_">StaleWhileRevalidate</span><span class="hljs-string">\` لهيكل التطبيق، و\`</span><span class="hljs-title class_">CacheFirst</span><span class="hljs-string">\` مع انتهاء الصلاحية للصور، و\`</span><span class="hljs-title class_">NetworkFirst</span><span class="hljs-string">\` لاستجابات API)، ويولّد Workbox عامل الخدمة نيابةً عنك. هذه هي الطبقة التي توفر لك تجربة غير متصلة مفيدة.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> { registerRoute } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;workbox-routing&quot;</span>;
<span class="hljs-keyword">import</span> { <span class="hljs-title class_">StaleWhileRevalidate</span>, <span class="hljs-title class_">CacheFirst</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;workbox-strategies&quot;</span>;
<span class="hljs-keyword">import</span> { <span class="hljs-title class_">ExpirationPlugin</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;workbox-expiration&quot;</span>;
<span class="hljs-title function_">registerRoute</span>(
<span class="hljs-function">(<span class="hljs-params">{ request }</span>) =&gt;</span> request.<span class="hljs-property">destination</span> === <span class="hljs-string">&quot;script&quot;</span>,
<span class="hljs-keyword">new</span> <span class="hljs-title class_">StaleWhileRevalidate</span>({ <span class="hljs-attr">cacheName</span>: <span class="hljs-string">&quot;scripts&quot;</span> })
);
<span class="hljs-title function_">registerRoute</span>(
<span class="hljs-function">(<span class="hljs-params">{ request }</span>) =&gt;</span> request.<span class="hljs-property">destination</span> === <span class="hljs-string">&quot;image&quot;</span>,
<span class="hljs-keyword">new</span> <span class="hljs-title class_">CacheFirst</span>({
<span class="hljs-attr">cacheName</span>: <span class="hljs-string">&quot;images&quot;</span>,
<span class="hljs-attr">plugins</span>: [<span class="hljs-keyword">new</span> <span class="hljs-title class_">ExpirationPlugin</span>({ <span class="hljs-attr">maxEntries</span>: <span class="hljs-number">60</span>, <span class="hljs-attr">maxAgeSeconds</span>: <span class="hljs-number">30</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span> })],
})
);<span class="hljs-string">\`\`</span><span class="hljs-string">\`

**الجلب المسبق للروابط على مستوى الإطار.** جلب Next.js وRemix وSvelteKit وNuxt حزم JavaScript للروابط الموجودة في إطار العرض (أو عند التحويم) كي يبدو التنقل فوريًا. لا تحتاج عادةً إلى إعداد ذلك؛ فهو مفعّل افتراضيًا. إذا كنت تبني يدويًا، فإن \`</span><span class="hljs-string">\` هي الأولية منخفضة المستوى.

**التخزين المؤقت على حافة CDN.** الكثير مما كان يفعله إعداد هيكل التطبيق مع عامل الخدمة صار الآن مشمولًا عبر وضع ذاكرة مؤقتة على الحافة (Cloudflare أو Fastly أو Vercel أو Netlify) أمام المصدر وتخزين HTML الخاص بـ SSR طالما تسمح البيانات بذلك. أصبحت ISR (Next.js) والتخزين مع إعادة التحقق على الحافة هما البديلان الحديثان لـ«تسخين الصفحة التالية في الخلفية».

## التحميل الكسول: الأوليات الأصلية تكفي عادةً

كان التحميل الكسول أكثر الأعمدة تطلبًا للعمل عام 2016؛ إذ كان يعني تقسيم الشيفرة حسب المسار، والاستيرادات الديناميكية اليدوية، وتحميل الصور بواسطة IntersectionObserver. معظم ذلك مدمج الآن في منصة الويب.

- **\`</span><span class="hljs-keyword">import</span>()<span class="hljs-string">\` الديناميكي** هو الطريقة الأصلية لتقسيم JavaScript وقت التشغيل. تحوّل أدوات التجميع كل استدعاء \`</span><span class="hljs-keyword">import</span>()<span class="hljs-string">\` تلقائيًا إلى جزء منفصل.
- **\`</span><span class="hljs-string">\`** و**\`</span><span class="hljs-string">\`** يؤجلان الوسائط خارج الشاشة من دون سطر واحد من JavaScript. ادمجهما مع \`</span>decoding=<span class="hljs-string">&quot;async&quot;</span><span class="hljs-string">\` للصور.
- **\`</span>content-<span class="hljs-attr">visibility</span>: auto<span class="hljs-string">\`** يتيح للمتصفح تخطي التخطيط والرسم للأقسام خارج الشاشة، وهو مكسب كبير للصفحات الطويلة.
- **التقسيم على مستوى المسار** هو الوضع الافتراضي في كل إطار عمل حديث؛ ونادرًا ما تحتاج إلى تهيئته.

المكان الوحيد الذي لا يزال التحميل الكسول يحتاج فيه إلى العناية هو عنصر LCP. لا تحمّل صورة الغلاف كسولًا أبدًا، ولا تقسم المكوّن الذي يحتويها إلى أجزاء أبدًا.

## هل ما زال هيكل التطبيق موجودًا؟

اعتمد العرض الأصلي لـ PRPL على **نموذج هيكل التطبيق**: شحن قشرة HTML+JS دنيا أولًا، ثم عرض الهياكل العظمية، ثم ملء المحتوى. كان منطقيًا لتطبيقات SPA التي يعرضها العميل على هواتف بطيئة.

حاليًا، حُلّ هيكل التطبيق إلى حد كبير بواسطة:

- **SSR مع البث** (React 18 وSolid وAstro وQwik) — الخادم *هو* القشرة، وحواجز Suspense هي الهيكل العظمي.
- **PWA مع Workbox** لتجربة عدم الاتصال والتثبيت.
- **العرض على الحافة** كي تكون البايت الأول سريعًا بغض النظر عن مسافة المستخدم عن المصدر.

لا يزال بإمكانك بناء PWA بهيكل تطبيق، وللطبيقات الويب شديدة التفاعل (المحررات التعاونية ولوحات المعلومات) غالبًا ما يكون الخيار الصحيح، لكنه لم يعد الإجابة *الافتراضية* لـ«اجعل هذا التحميل سريعًا».

## هل ما زال PRPL الإطار الصحيح؟

يمكن فهم PRPL على أفضل صورة كحزمة أفكار من عام 2016 لا تزال كل فكرة منها صحيحة منفردة. لكن الحزمة نفسها تبدو قديمة: زال دفع الخادم، واندمجت رواية هيكل التطبيق في SSR المتدفق، وانتقل ما نقيسه من «زمن حتى التفاعل» إلى LCP وINP.

لا تزال الأعمدة الأربعة قائمة تحقق مفيدة عند تدقيق صفحة:

- **الدفع:** هل تستخدم \`</span>preload<span class="hljs-string">\` و\`</span>modulepreload<span class="hljs-string">\` وEarly Hints للموارد التي تعرف أن المتصفح سيحتاجها؟
- **العرض:** هل عنصر LCP موجود في HTML الأولي، وهل LCP أقل من 2.5 ثانية عند المئين الـ75 من بيانات المستخدمين الحقيقيين؟
- **التخزين المسبق:** هل التنقل المرجح التالي مجلب مسبقًا؟ وهل لديك عامل خدمة للزيارات المتكررة؟
- **التحميل الكسول:** هل كل ما ليس ضروريًا لأول تفاعل مؤجل، وهل عنصر LCP *ليس* في هذه المجموعة؟

إذا أردت الصيغة الحديثة: ابنِ على إطار عمل حديث يوفر SSR متدفقًا، وضعه خلف CDN حافي، وفعّل Early Hints، واتبع Core Web Vitals، لتحصل على PRPL دون التفكير فيه بوصفه PRPL.

## المراجع

- [إزالة دفع خادم HTTP/2 من Chrome](https://developer.chrome.com/blog/removing-push) - Chrome Developers
- [Early Hints](https://developer.chrome.com/docs/web-platform/early-hints) - Chrome Developers
- [التفاعل حتى الرسم التالي (INP)](https://web.dev/articles/inp) - web.dev
- [Workbox](https://developer.chrome.com/docs/workbox) - Chrome Developers
- [نمط PRPL](https://web.dev/articles/apply-instant-loading-with-prpl) - web.dev (مؤرشف)
</span></code></pre>
`,r={book:s,chapter:n,chapterTitle:a,slug:t,title:l,headings:p,html:e};export{s as book,n as chapter,a as chapterTitle,r as default,p as headings,e as html,t as slug,l as title};
