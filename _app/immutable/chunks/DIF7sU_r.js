const s="patterns-dev",a="react",n="أنماط React وNext.js",t="nextjs-vitals",l="تحسين تطبيقات Next.js وفق Core Web Vitals",p=[{depth:2,id:"مكون-image-في-nextjs",text:"مكوّن Image في Next.js"},{depth:3,id:"التحسينات-المدمجة",text:"التحسينات المدمجة"}],e=`<p>يتطلب تحسين تجربة المستخدم (user experience) وفق <a href="https://web.dev/vitals">Core Web Vitals</a> تحسين سرعة الصفحة وتفاعليتها واستقرارها البصري. ويتيح Next.js، عبر عدة مكوّنات بُنيت بالتعاون مع <a href="https://web.dev/aurora">فريق Chrome</a>، تحسين مقاييس Core Web Vitals.</p>
<ul>
<li><code>next/image</code>: مكوّن <code>next/image</code> المصمم لتحسين الصور وتحسين <a href="https://web.dev/lcp">Largest Contentful Paint</a> (LCP) و<a href="https://web.dev/cls">Cumulative Layout Shift</a> (CLS) تلقائيًا عبر تغيير حجمها وضغطها وتحميلها كسولًا. ويمكن أيضًا استخدامه لعرض صور متجاوبة تتكيف مع أحجام الشاشات المختلفة.</li>
<li><code>next/script</code>: يمكن استخدام مكوّن <code>next/script</code> لتحميل سكربتات الأطراف الثالثة بصورة غير متزامنة لتحسين سرعة الصفحة وتفاعليتها. ويمكن استخدامه أيضًا لتأجيل تحميل السكربتات غير الحرجة، مثل سكربتات التحليلات، لمنعها من إبطاء التحميل الأولي للصفحة. ويمكن لهذه التقنيات تحسين مقاييس مثل <a href="https://web.dev/fid">First Input Delay</a> (FID) و<a href="https://web.dev/inp">Interaction To Next Paint</a> (INP).</li>
<li><code>next/font</code>: يمكن استخدام مكوّن <code>next/font</code> لتحسين تحميل خطوط الويب عبر تحميلها بصورة غير متزامنة وإعطاء الأولوية لأنماط الخطوط الأهم في التحميل الأولي للصفحة. ويمكن أن يساعد ذلك على تحسين سرعة الصفحة واستقرارها البصري بمنع إزاحات التخطيط (CLS) الناتجة عن تحميل الخطوط.</li>
</ul>
<p>لنراجع ما يفعله كل مكوّن بمزيد من التفصيل.</p>
<h2 id="مكون-image-في-nextjs">مكوّن Image في Next.js</h2>
<p>مكوّن Image في Next.js، أي <a href="https://nextjs.org/docs/basic-features/image-optimization">next/image</a>، هو امتداد لعنصر HTML <code>&amp;#x3C;img&gt;</code>؛ فهو يوفر تحسينات للأداء (performance) تساعدك على تحقيق نتائج جيدة في <a href="https://web.dev/vitals">Core Web Vitals</a>. هذه الدرجات مؤشرات مهمة عن مدى جودة تجربة المستخدمين لموقعك، وقد تؤثر في ترتيب نتائج بحث Google.</p>
<p>وثائق Next.js الرسمية:</p>
<ul>
<li><a href="https://developer.chrome.com/blog/image-component/">بناء مكوّن Image فعّال</a></li>
<li><a href="https://nextjs.org/docs/basic-features/image-optimization">نظرة عامة على ميزة <code>next/image</code></a></li>
<li><a href="https://nextjs.org/docs/api-reference/next/image">مرجع واجهة <code>next/image</code></a></li>
<li><a href="https://nextjs.org/learn/seo/improve/images">وثائق تحسين محركات البحث لـ <code>next/image</code></a></li>
</ul>
<h3 id="التحسينات-المدمجة">التحسينات المدمجة</h3>
<p>تشمل بعض التحسينات المدمجة في مكوّن Image ما يلي:</p>
<ul>
<li><strong>أداء محسّن</strong>: تقديم صورة بالحجم الصحيح لكل جهاز دومًا، باستخدام صيغ الصور الحديثة</li>
<li><strong>استقرار بصري</strong>: منع <a href="https://web.dev/cls">Cumulative Layout Shift</a> تلقائيًا. <strong>تحميل أسرع للصفحات</strong>: لا تُحمَّل الصور إلا عند دخولها مجال الرؤية، مع عناصر نائبة اختيارية تُظهر نسخة ضبابية أولًا</li>
<li><strong>مرونة الأصول</strong>: تغيير حجم الصور عند الطلب، حتى الصور المخزّنة على خوادم بعيدة. استخدام مكوّن Image</li>
</ul>
<p>لإضافة صورة إلى تطبيقك، استورد مكوّن <code>next/image</code>:</p>
<pre><code class="language-javascript"><span class="hljs-keyword">import</span> <span class="hljs-title class_">Image</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;next/image&quot;</span>;
</code></pre>
<p>يمكنك الآن تعريف <code>src</code> للصورة، سواء كانت محلية أو بعيدة.</p>
<p><strong>الصور المحلية</strong> لاستخدام صورة محلية، استورد ملفات <code>.jpg</code> أو <code>.png</code> أو <code>.webp</code>:</p>
<pre><code class="language-javascript"><span class="hljs-keyword">import</span> profilePic <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;../public/me.png&quot;</span>;
</code></pre>
<p>يجب أن يكون الاستيراد ثابتًا كي يمكن تحليله وقت البناء.</p>
<p>يحدد Next.js تلقائيًا عرض الصورة وارتفاعها بناءً على الملف المستورد. وتستخدم هذه القيم لمنع Cumulative Layout Shift أثناء تحميل الصورة.</p>
<pre><code class="language-javascript"><span class="hljs-keyword">import</span> <span class="hljs-title class_">Image</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;next/image&quot;</span>;
<span class="hljs-keyword">import</span> profilePic <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;../public/me.png&quot;</span>;
<span class="hljs-keyword">function</span> <span class="hljs-title function_">Home</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">return</span> (
&amp;#x3C;&gt;
&amp;#x3C;h1&gt;<span class="hljs-title class_">My</span> <span class="hljs-title class_">Homepage</span>&amp;#x3C;/h1&gt;
&amp;#x3C;<span class="hljs-title class_">Image</span>
src={profilePic}
alt=<span class="hljs-string">&quot;Picture of the author&quot;</span>
<span class="hljs-comment">// width={500} automatically provided</span>
<span class="hljs-comment">// height={500} automatically provided</span>
<span class="hljs-comment">// blurDataURL=&quot;data:...&quot; automatically provided</span>
<span class="hljs-comment">// placeholder=&quot;blur&quot; // Optional blur-up while loading</span>
/&gt;
&amp;#x3C;p&gt;<span class="hljs-title class_">Welcome</span> to my homepage!&amp;#x3C;/p&gt;
&amp;#x3C;/&gt;
);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

#### الصور البعيدة

لاستخدام صورة بعيدة، يجب أن تكون الخاصية \`</span>src<span class="hljs-string">\` سلسلة URL، نسبية أو مطلقة. ولأن Next.js لا يمكنه الوصول إلى الملفات البعيدة أثناء عملية البناء، فستحتاج إلى توفير خصائص العرض والارتفاع و\`</span>blurDataURL<span class="hljs-string">\` الاختيارية يدويًا:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> <span class="hljs-title class_">Image</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;next/image&quot;</span>;
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Home</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">return</span> (
&amp;#x3C;&gt;
&amp;#x3C;h1&gt;<span class="hljs-title class_">My</span> <span class="hljs-title class_">Homepage</span>&amp;#x3C;/h1&gt;
&amp;#x3C;<span class="hljs-title class_">Image</span>
src=<span class="hljs-string">&quot;/me.png&quot;</span>
alt=<span class="hljs-string">&quot;Picture of the author&quot;</span>
width={<span class="hljs-number">500</span>}
height={<span class="hljs-number">500</span>}
/&gt;
&amp;#x3C;p&gt;<span class="hljs-title class_">Welcome</span> to my homepage!&amp;#x3C;/p&gt;
&amp;#x3C;/&gt;
);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

**النطاقات**

قد ترغب أحيانًا في تحسين صورة بعيدة مع الاستمرار في استخدام واجهة Next.js المدمجة لتحسين الصور. ولأجل ذلك، اترك المُحمِّل (loader) على إعداده الافتراضي وأدخل عنوان URL مطلقًا لخاصية \`</span>src<span class="hljs-string">\` في Image.

لحماية تطبيقك من المستخدمين الخبيثين، عليك تحديد قائمة بأسماء المضيفات البعيدة التي تنوي استخدامها مع مكوّن \`</span>next/image<span class="hljs-string">\`.

**المُحمِّلات** لاحظ أن المثال السابق استخدم URL جزئيًا، هو \`</span>/me.<span class="hljs-property">png</span><span class="hljs-string">\`، لصورة بعيدة. وهذا ممكن بسبب بنية المُحمِّل.

المُحمِّل دالة تولّد عناوين URL لصورتك. تعدّل \`</span>src<span class="hljs-string">\` المعطى، وتولّد عناوين URL متعددة لطلب الصورة بأحجام مختلفة. وتولّد عناوين URL هذه

**الصور البعيدة مع التحجيم التلقائي**

إذا كنت تستخدم صورة بعيدة، فعليك توفير الخاصيتين \`</span>width<span class="hljs-string">\` و\`</span>height<span class="hljs-string">\` لمكوّن Image. لكن إذا كنت لا تعرف أبعاد الصورة البعيدة، فيمكنك دمج الخاصية \`</span>layout<span class="hljs-string">\` مع الخاصية \`</span>aspectRatio<span class="hljs-string">\` كي يحسب Next.js العرض والارتفاع تلقائيًا.

على سبيل المثال، إذا أردت عرض صورة بعيدة بنسبة عرض إلى ارتفاع 16:9 وأردت لمكوّن Image أن يملأ حاويته، فيمكنك استخدام الشيفرة التالية:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> <span class="hljs-title class_">Image</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;next/image&quot;</span>;
<span class="hljs-keyword">function</span> <span class="hljs-title function_">Home</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">return</span> (
&amp;#x3C;&gt;
&amp;#x3C;h1&gt;<span class="hljs-title class_">My</span> <span class="hljs-title class_">Homepage</span>&amp;#x3C;/h1&gt;
&amp;#x3C;div style={{ <span class="hljs-attr">width</span>: <span class="hljs-string">&quot;100%&quot;</span>, <span class="hljs-attr">height</span>: <span class="hljs-string">&quot;50vh&quot;</span> }}&gt;
&amp;#x3C;<span class="hljs-title class_">Image</span>
src=<span class="hljs-string">&quot;https://example.com/my-image.jpg&quot;</span>
alt=<span class="hljs-string">&quot;My Image&quot;</span>
layout=<span class="hljs-string">&quot;fill&quot;</span>
objectFit=<span class="hljs-string">&quot;cover&quot;</span>
aspectRatio={<span class="hljs-number">16</span> / <span class="hljs-number">9</span>}
/&gt;
&amp;#x3C;/div&gt;
&amp;#x3C;p&gt;<span class="hljs-title class_">Welcome</span> to my homepage!&amp;#x3C;/p&gt;
&amp;#x3C;/&gt;
);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

في هذا المثال، تُضبط الخاصية \`</span>layout<span class="hljs-string">\` على \`</span>fill<span class="hljs-string">\`، مما يطلب من Next.js ملء أبعاد الحاوية الأصل. وتُضبط الخاصية \`</span>objectFit<span class="hljs-string">\` على \`</span>cover<span class="hljs-string">\`، مما يحجم الصورة لتغطية الحاوية كاملة مع الحفاظ على نسبة أبعادها. وتُضبط الخاصية \`</span>aspectRatio<span class="hljs-string">\` على \`</span><span class="hljs-number">16</span> / <span class="hljs-number">9</span><span class="hljs-string">\`، وهي نسبة أبعاد الصورة.

**المُحمِّلات المخصصة**

يستخدم Next.js افتراضيًا واجهة تحسين الصور المدمجة لتحسين الصور وتقديمها. لكن إذا أردت تقديم صورك من مصدر آخر، مثل CDN أو خادم صور، فيمكنك تعريف دالة مُحمِّل مخصصة.

دالة المُحمِّل هي دالة تولّد عناوين URL لصورك. تأخذ وسيط \`</span>src<span class="hljs-string">\`، وهو عنوان URL المصدر للصورة، وتعيد كائنًا بالخصائص التالية:

- \`</span>src<span class="hljs-string">\`: عنوان URL للصورة الأصلية.
- \`</span>width<span class="hljs-string">\`: عرض الصورة.
- \`</span>height<span class="hljs-string">\`: ارتفاع الصورة.
- \`</span>blurDataURL<span class="hljs-string">\`: سلسلة مرمّزة بـ base64 تمثل نسخة ضبابية من الصورة. تُستخدم كعنصر نائب أثناء تحميل الصورة.

إليك مثالًا على دالة مُحمِّل مخصصة تولّد عناوين URL للصور المخزّنة في AWS S3:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> <span class="hljs-title class_">Image</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;next/image&quot;</span>;
<span class="hljs-keyword">function</span> <span class="hljs-title function_">myLoader</span>(<span class="hljs-params">{ src, width, quality }</span>) {
<span class="hljs-keyword">return</span> <span class="hljs-string">\`https://example.com/images/<span class="hljs-subst">\${src}</span>?w=<span class="hljs-subst">\${width}</span>&amp;#x26;q=<span class="hljs-subst">\${quality || <span class="hljs-number">75</span>}</span>\`</span>;
}
<span class="hljs-keyword">function</span> <span class="hljs-title function_">Home</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">return</span> (
&amp;#x3C;&gt;
&amp;#x3C;h1&gt;<span class="hljs-title class_">My</span> <span class="hljs-title class_">Homepage</span>&amp;#x3C;/h1&gt;
&amp;#x3C;<span class="hljs-title class_">Image</span>
loader={myLoader}
src=<span class="hljs-string">&quot;my-image.jpg&quot;</span>
alt=<span class="hljs-string">&quot;My Image&quot;</span>
width={<span class="hljs-number">500</span>}
height={<span class="hljs-number">500</span>}
/&gt;
&amp;#x3C;p&gt;<span class="hljs-title class_">Welcome</span> to my homepage!&amp;#x3C;/p&gt;
&amp;#x3C;/&gt;
);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

في هذا المثال، تُضبط الخاصية \`</span>loader<span class="hljs-string">\` على \`</span>myLoader<span class="hljs-string">\`، وهي دالة مُحمِّل مخصصة تولّد عناوين URL للصور المخزّنة في AWS S3. وتُضبط الخاصية \`</span>src<span class="hljs-string">\` على \`</span>my-image.<span class="hljs-property">jpg</span><span class="hljs-string">\`، وهو اسم ملف الصورة. وتُضبط الخاصيتان \`</span>width<span class="hljs-string">\` و\`</span>height<span class="hljs-string">\` على \`</span><span class="hljs-number">500</span><span class="hljs-string">\`، وهو حجم الصورة.

### الخلاصة

باختصار، مكوّن Image في Next.js أداة قوية لتحسين الصور في تطبيق Next.js. فهو يتضمن مجموعة متنوعة من تحسينات الأداء المدمجة لمساعدتك على تحقيق نتائج جيدة في Core Web Vitals، مثل تحسين الأداء والاستقرار البصري وتحميل الصفحات بسرعة ومرونة الأصول.

يمكنك استخدام مكوّن Image لإضافة صور محلية أو بعيدة إلى تطبيقك، وسيحدد Next.js تلقائيًا عرض الصورة وارتفاعها لمنع Cumulative Layout Shift أثناء تحميل الصورة. ويمكنك أيضًا استخدام مُحمِّلات مخصصة.

## مكوّن Script في Next.js

الوثائق الرسمية:

- [تحسين تحميل السكربتات في Next.js](https://developer.chrome.com/blog/script-component/)
- [وثائق ميزة \`</span>next/script<span class="hljs-string">\`](https://nextjs.org/docs/basic-features/script)
- [مرجع واجهة \`</span>next/script<span class="hljs-string">\`](https://nextjs.org/docs/api-reference/next/script)

تمثل سكربتات الأطراف الثالثة طريقة شائعة للمطورين لتوفير الوقت والاستفادة من الحلول الموجودة لتنفيذ ميزات شائعة. لكن مطوّري هذه السكربتات كثيرًا ما يهملون تأثير شيفرتها على الأداء في المواقع التي تستخدمها، مما يؤدي إلى تجربة مستخدم دون المستوى الأمثل. كما تشكل هذه السكربتات تحديًا للمطورين، الذين قد لا يعرفون كيفية تحسين أدائها.

تمثل السكربتات كمية كبيرة من بايتات الأطراف الثالثة التي تنزلها المواقع ضمن فئات مختلفة من طلبات الأطراف الثالثة. وافتراضيًا، تعطي المتصفحات الأولوية للسكربتات وفق موقعها في المستند، وقد يؤخر ذلك اكتشاف السكربتات الحرجة لتجربة المستخدم أو تنفيذها. ينبغي تحميل مكتبات الأطراف الثالثة اللازمة للتخطيط مبكرًا من أجل عرض الصفحة، بينما ينبغي تأجيل الأطراف الثالثة غير الحرجة كي لا تحجب عمليات أخرى على الخيط الرئيسي. لدى Lighthouse فحصان لتمييز السكربتات التي تحجب العرض أو الخيط الرئيسي. من المهم مراعاة ترتيب تحميل موارد الصفحة كي لا تتأخر الموارد الحرجة ولا تحجب الموارد غير الحرجة الموارد الحرجة.

طوّر Next.js مكوّن Script يضم ميزات ترتيب تمنح المطورين تحكمًا أفضل في تحميل سكربتات الأطراف الثالثة. وينفذ المكوّن طرائق لتحميل سكربتات الأطراف الثالثة وترتيبها بكفاءة، ويقدم قالبًا للمطورين لتعريف استراتيجية تحميله. وبمجرد تحديد الاستراتيجية المناسبة، سيُحمَّل بأكفأ طريقة من دون حجب الموارد الحرجة الأخرى.

قبل مناقشة مكوّن Script في Next.js، لنراجع الإرشادات المتاحة لتقليل تأثير السكربتات التي تحجب العرض.

**طرائق لتحميل سكربتات الأطراف الثالثة وترتيبها بكفاءة**

تقدّم الإرشادات المتاحة الطرق التالية لتحميل سكربتات الأطراف الثالثة وترتيبها بكفاءة:

استخدم الخاصية \`</span><span class="hljs-keyword">async</span><span class="hljs-string">\` أو \`</span>defer<span class="hljs-string">\` مع وسوم \`</span>&amp;#x3C;script&gt;<span class="hljs-string">\` لتخبر المتصفح بتحميل سكربتات الأطراف الثالثة غير الحرجة من دون حجب محلّل المستند. ويمكن اعتبار السكربتات غير المطلوبة للتحميل الأولي للصفحة أو لأول تفاعل للمستخدم غير حرجة.

\`</span><span class="hljs-string">\`\`</span>javascript
&amp;#x3C;script src=<span class="hljs-string">&quot;https://example.com/script1.js&quot;</span> defer&gt;&amp;#x3C;/script&gt;
&amp;#x3C;script src=<span class="hljs-string">&quot;https://example.com/script2.js&quot;</span> <span class="hljs-keyword">async</span>&gt;&amp;#x3C;/script&gt;
<span class="hljs-title class_">Establish</span> early connections to required origins <span class="hljs-keyword">using</span> preconnect and
dns-prefetch. <span class="hljs-title class_">This</span> allows critical scripts to start downloading earlier.
&amp;#x3C;head&gt;
&amp;#x3C;link rel=<span class="hljs-string">&quot;preconnect&quot;</span> href=<span class="hljs-string">&quot;http://PreconnThis.com&quot;</span> /&gt;
&amp;#x3C;link rel=<span class="hljs-string">&quot;dns-prefetch&quot;</span> href=<span class="hljs-string">&quot;http://PrefetchThis.com&quot;</span> /&gt;
&amp;#x3C;/head&gt;<span class="hljs-string">\`\`</span><span class="hljs-string">\`

حمّل موارد وتضمينات الأطراف الثالثة كسولًا بعد انتهاء تحميل المحتوى الرئيسي للصفحة أو عندما يمرر المستخدم إلى الجزء الذي توجد فيه.

**مكوّن Script في Next.js**

يبني مكوّن Script في Next.js على وسم HTML \`</span>&amp;#x3C;script&gt;<span class="hljs-string">\` ويوفر خيارًا لتعيين أولوية التحميل لسكربتات الأطراف الثالثة باستخدام الخاصية \`</span>strategy<span class="hljs-string">\`. وبمجرد تحديد الاستراتيجية المناسبة، سيُحمَّل بأكفأ طريقة من دون حجب الموارد الحرجة الأخرى.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-comment">// Example for beforeInteractive:</span>
&amp;#x3C;script
src=<span class="hljs-string">&quot;https://polyfill.io/v3/polyfill.min.js?features=IntersectionObserverEntry%2CIntersectionObserver&quot;</span>
strategy=<span class="hljs-string">&quot;beforeInteractive&quot;</span>
/&gt;
<span class="hljs-comment">// Example for afterInteractive (default):</span>
&amp;#x3C;script src=<span class="hljs-string">&quot;https://example.com/samplescript.js&quot;</span> /&gt;
<span class="hljs-comment">// Example for lazyonload:</span>
&amp;#x3C;script src=<span class="hljs-string">&quot;https://connect.facebook.net/en_US/sdk.js&quot;</span> strategy=<span class="hljs-string">&quot;lazyOnload&quot;</span> /&gt;<span class="hljs-string">\`\`</span><span class="hljs-string">\`

يمكن أن تأخذ الخاصية \`</span>strategy<span class="hljs-string">\` ثلاث قيم:

- \`</span>beforeInteractive<span class="hljs-string">\`: يمكن استخدام هذا الخيار مع السكربتات الحرجة التي ينبغي أن تُنفَّذ قبل أن تصبح الصفحة تفاعلية. يضمن Next.js حقن هذه السكربتات في HTML الأولي على الخادم وتنفيذها قبل JavaScript المجمّع الذاتي. وإدارة موافقة المستخدم وسكربتات كشف الروبوتات أو مكتبات المساعدات اللازمة لعرض المحتوى الحرج مرشحات جيدة لهذه الاستراتيجية.
- \`</span>afterInteractive<span class="hljs-string">\`: هذه هي الاستراتيجية الافتراضية المطبقة، وتكافئ تحميل سكربت باستخدام الخاصية \`</span>defer<span class="hljs-string">\`.
- \`</span>lazyOnloadExternal<span class="hljs-string">\`: يمكن استخدام هذا الخيار لتحميل سكربتات ذات أولوية منخفضة مستضافة على خوادم خارجية عندما يكون المتصفح خاملًا. وهذه الاستراتيجية مفيدة خصوصًا عندما لا تكون السكربتات حرجة لعرض صفحة ويمكن تحميلها بعد التحميل الأولي. ومن أمثلتها سكربتات الإعلانات التي يمكن تحميلها بعد التحميل الأولي عندما يكون المستخدم خاملًا.

يوفر مكوّن Script كذلك آلية لتضمين سكربتات الأطراف الثالثة داخل الصفحة باستخدام الخاصية \`</span>inline<span class="hljs-string">\`. ويمكن لتضمين السكربتات أن يقلل عدد الطلبات التي يرسلها الموقع، وقد يكون ذلك مفيدًا خاصةً مع السكربتات الصغيرة. ومع ذلك، لا يُستحسن تضمين السكربتات الكبيرة لأنها قد تزيد حجم مستند HTML فتجعل تنزيله أبطأ.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-comment">// Example for inlining a script:</span>
&amp;#x3C;script inline src=<span class="hljs-string">&quot;https://example.com/inlinescript.js&quot;</span> /&gt;<span class="hljs-string">\`\`</span><span class="hljs-string">\`

إلى جانب ما سبق، يوفر مكوّن Script ميزات أخرى مثل تخزين السكربتات مؤقتًا وإزالة تكرارها وإمداد البدائل الاحتياطية لها. ويمكن لتخزين السكربتات مؤقتًا أن يحسن زمن تحميل الصفحة، ولا سيما عندما يعود المستخدمون إلى موقع. ويمكن لإزالة تكرار السكربتات أن تقلل عدد الطلبات المرسلة إلى الخادم، بما يخفف الحمل عليه. وأخيرًا، يمكن استخدام بدائل السكربتات لتحميل سكربت مختلف إذا فشل تحميل السكربت الأساسي.

## مكوّن Font في Next.js

يعد تحسين الخطوط البديلة بالغ الأهمية لأداء الويب وإمكانية الوصول. فحين يزور المستخدم موقعًا، ينبغي أن يرى المحتوى في أقرب وقت ممكن، حتى لو لم يُحمّل الخط المخصص الذي يستخدمه الموقع بعد. سنستكشف في هذه المقالة مكوّن Font في Next.js وكيف يساعد في تحسين الخطوط البديلة.

- [ميزات تحسين الخطوط في Next.js](https://nextjs.org/docs/basic-features/font-optimization)
- [أدوات إطار العمل للخطوط البديلة](https://developer.chrome.com/blog/framework-tools-font-fallback/)
- [مرجع واجهة \`</span>next/font<span class="hljs-string">\`](https://nextjs.org/docs/api-reference/next/font)

يوفر Next.js طريقة مدمجة لتفعيل تحسين الخطوط البديلة. وتكون هذه الميزة مفعّلة افتراضيًا عند تحميل الخطوط باستخدام مكوّن \`</span>@next/font<span class="hljs-string">\`. أُضيف مكوّن \`</span>@next/font<span class="hljs-string">\` في الإصدار 13 من Next.js ويوفر واجهة لاستيراد Google Fonts أو خطوط مخصصة إلى صفحاتك. ويضم كذلك استضافة ذاتية تلقائية مدمجة لملفات الخطوط.

عند الاستخدام، تُحسب مقاييس الخط البديل تلقائيًا وتُحقن في ملف CSS. ويضمن ذلك أن يطابق الخط البديل الخط المخصص في الحجم وارتفاع السطر عندما لا يكون الخط المخصص متاحًا. ويمنع ذلك إزاحات التخطيط التي قد تحدث عند تحميل الخط البديل.

**استخدام مكوّن Font في Next.js**

لنفترض أنك تستخدم خط Roboto. عادةً ما تعرّفه في CSS هكذا:

\`</span><span class="hljs-string">\`\`</span>javascript
@font-face {
font-<span class="hljs-attr">family</span>: <span class="hljs-string">&quot;Roboto&quot;</span>;
font-<span class="hljs-attr">display</span>: swap;
<span class="hljs-attr">src</span>: <span class="hljs-title function_">url</span>(<span class="hljs-string">&quot;/fonts/Roboto.woff2&quot;</span>) <span class="hljs-title function_">format</span>(<span class="hljs-string">&quot;woff2&quot;</span>), <span class="hljs-title function_">url</span>(<span class="hljs-string">&quot;/fonts/Roboto.woff&quot;</span>)
<span class="hljs-title function_">format</span>(<span class="hljs-string">&quot;woff&quot;</span>);
font-<span class="hljs-attr">weight</span>: <span class="hljs-number">700</span>;
}
body {
font-<span class="hljs-attr">family</span>: <span class="hljs-title class_">Roboto</span>;
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

للانتقال إلى مكوّن Font في Next.js، انقل تعريف خط Roboto إلى JavaScript عن طريق استيراد دالة \`</span><span class="hljs-title class_">Roboto</span><span class="hljs-string">\` من \`</span>next/font<span class="hljs-string">\`. وستعيد الدالة اسم \`</span><span class="hljs-keyword">class</span><span class="hljs-string">\` يمكنك الاستفادة منه في قالب المكوّن. تذكر إضافة \`</span><span class="hljs-attr">display</span>: swap<span class="hljs-string">\` إلى كائن الإعداد لتفعيل الميزة.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> { <span class="hljs-title class_">Roboto</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;@next/font/google&quot;</span>;
<span class="hljs-keyword">const</span> roboto = <span class="hljs-title class_">Roboto</span>({
<span class="hljs-attr">weight</span>: <span class="hljs-string">&quot;400&quot;</span>,
<span class="hljs-attr">subsets</span>: [<span class="hljs-string">&quot;latin&quot;</span>],
<span class="hljs-attr">display</span>: <span class="hljs-string">&quot;swap&quot;</span>, <span class="hljs-comment">// Using display swap automatically enables the feature</span>
});<span class="hljs-string">\`\`</span><span class="hljs-string">\`

في المكوّن، استخدم اسم \`</span><span class="hljs-keyword">class</span><span class="hljs-string">\` المولّد:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">RootLayout</span>(<span class="hljs-params">{
children,
}: {
children: React.ReactNode,
}</span>) {
<span class="hljs-keyword">return</span> (
&amp;#x3C;html lang=<span class="hljs-string">&quot;en&quot;</span> className={roboto.<span class="hljs-property">className</span>}&gt;
&amp;#x3C;body&gt;{children}&amp;#x3C;/body&gt;
&amp;#x3C;/html&gt;
);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

لاحظ أن مكوّن Font في Next.js مصمم لدعم خطي \`</span><span class="hljs-title class_">Arial</span><span class="hljs-string">\` و\`</span><span class="hljs-title class_">Times</span> <span class="hljs-title class_">New</span> <span class="hljs-title class_">Roman</span><span class="hljs-string">\` فقط كخطوط بديلة. ويرجع هذا الاختيار أساسًا إلى الدعم الواسع لهذين الخطين عبر المنصات.

**خيار الإعداد \`</span>adjustFontFallback<span class="hljs-string">\`**

يحتوي مكوّن Font في Next.js على خيار إعداد \`</span>adjustFontFallback<span class="hljs-string">\` يمكن استخدامه لتفعيل الخطوط البديلة التلقائية أو تعطيلها. وبالنسبة إلى \`</span>@next/font/google<span class="hljs-string">\`، تكون هذه قيمة منطقية تحدد ما إذا كان ينبغي استخدام خط بديل تلقائي لتقليل Cumulative Layout Shift. القيمة الافتراضية هي \`</span><span class="hljs-literal">true</span><span class="hljs-string">\`. ويضبط Next.js خطك البديل تلقائيًا على \`</span><span class="hljs-title class_">Arial</span><span class="hljs-string">\` أو \`</span><span class="hljs-title class_">Times</span> <span class="hljs-title class_">New</span> <span class="hljs-title class_">Roman</span><span class="hljs-string">\` حسب نوع الخط، أي serif أو sans-serif على التوالي.

وبالنسبة إلى \`</span>@next/font/local<span class="hljs-string">\`، تكون هذه قيمة نصية أو القيمة المنطقية \`</span><span class="hljs-literal">false</span><span class="hljs-string">\`، وتحدد ما إذا كان ينبغي استخدام خط بديل تلقائي لتقليل Cumulative Layout Shift. والقيم الممكنة هي \`</span><span class="hljs-title class_">Arial</span><span class="hljs-string">\` أو \`</span><span class="hljs-title class_">Times</span> <span class="hljs-title class_">New</span> <span class="hljs-title class_">Roman</span><span class="hljs-string">\` أو \`</span><span class="hljs-literal">false</span><span class="hljs-string">\`. والقيمة الافتراضية هي \`</span><span class="hljs-title class_">Arial</span><span class="hljs-string">\`. وإذا أردت استخدام خط serif، ففكر في ضبط هذه القيمة على \`</span><span class="hljs-title class_">Times</span> <span class="hljs-title class_">New</span> <span class="hljs-title class_">Roman</span><span class="hljs-string">\`.

**تحسين Google Fonts**

إذا لم يكن استخدام مكوّن Font في Next.js خيارًا متاحًا، فهناك طريقة أخرى لاستخدام هذه الميزة مع Google Fonts عبر علم \`</span>optimizeFonts<span class="hljs-string">\`. وتكون ميزة \`</span>optimizeFonts<span class="hljs-string">\` في Next.js مفعّلة افتراضيًا. تضمّن هذه الميزة CSS الخاص بـ Google Font داخل استجابة HTML. وفعلًا، يمكنك أيضًا تفعيل ميزة ضبط الخطوط البديلة عبر ضبط علم \`</span>experimental.<span class="hljs-property">adjustFontFallbacksWithSizeAdjust</span><span class="hljs-string">\` في \`</span>next<span class="hljs-string">\`

مع مكوّن \`</span>@next/font<span class="hljs-string">\`، يمكنك أيضًا استيراد خطوط مخصصة إلى صفحاتك. لاستخدام خط مخصص، عليك أولًا رفع ملفات الخط إلى دليل \`</span>public<span class="hljs-string">\`. بعد ذلك، يمكنك استخدام قاعدة CSS ‏\`</span>@font-face<span class="hljs-string">\` لتعريف عائلة الخط ومصادره.

إليك مثالًا على استخدام خط مخصص مع مكوّن \`</span>@next/font<span class="hljs-string">\`:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-comment">// In your component</span>
<span class="hljs-keyword">import</span> { <span class="hljs-title class_">MyCustomFont</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;@next/font/local&quot;</span>;
<span class="hljs-keyword">const</span> myCustomFont = <span class="hljs-title class_">MyCustomFont</span>({
<span class="hljs-attr">weight</span>: <span class="hljs-string">&quot;normal&quot;</span>,
<span class="hljs-attr">src</span>: <span class="hljs-string">&#x27;url(&quot;/fonts/MyCustomFont.woff2&quot;) format(&quot;woff2&quot;)&#x27;</span>,
});
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">MyComponent</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">return</span> (
&amp;#x3C;div className={myCustomFont.<span class="hljs-property">className</span>}&gt;
&amp;#x3C;h1&gt;<span class="hljs-title class_">Hello</span> <span class="hljs-title class_">World</span>&amp;#x3C;/h1&gt;
&amp;#x3C;/div&gt;
);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-comment">// In your CSS</span>
@font-face {
font-<span class="hljs-attr">family</span>: <span class="hljs-string">&quot;MyCustomFont&quot;</span>;
font-<span class="hljs-attr">weight</span>: normal;
<span class="hljs-attr">src</span>: <span class="hljs-title function_">url</span>(<span class="hljs-string">&quot;/fonts/MyCustomFont.woff2&quot;</span>) <span class="hljs-title function_">format</span>(<span class="hljs-string">&quot;woff2&quot;</span>);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

مع مكوّن \`</span>@next/font<span class="hljs-string">\`، يمكنك أيضًا تحسين تحميل الخطوط بتحميل الخطوط المطلوبة في الصفحة فقط. ولأجل ذلك، يمكنك استخدام Font Observer API للكشف عند الحاجة إلى خط في الصفحة وتحميله بصورة ديناميكية.

إليك مثالًا على استخدام Font Observer API مع مكوّن \`</span>@next/font<span class="hljs-string">\`:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-comment">// In your component</span>
<span class="hljs-keyword">import</span> { useFontObserver } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;@next/font&quot;</span>;
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">MyComponent</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">const</span> [isFontReady, fontClassName] = <span class="hljs-title function_">useFontObserver</span>(<span class="hljs-string">&quot;Inter&quot;</span>, {
<span class="hljs-attr">weight</span>: <span class="hljs-string">&quot;400&quot;</span>,
<span class="hljs-attr">subsets</span>: [<span class="hljs-string">&quot;latin&quot;</span>],
});
<span class="hljs-keyword">return</span> (
&amp;#x3C;div className={fontClassName}&gt;
{isFontReady ? (
&amp;#x3C;h1&gt;<span class="hljs-title class_">Hello</span> <span class="hljs-title class_">World</span>&amp;#x3C;/h1&gt;
) : (
&amp;#x3C;h1 style={{ <span class="hljs-attr">fontFamily</span>: <span class="hljs-string">&quot;sans-serif&quot;</span> }}&gt;<span class="hljs-title class_">Hello</span> <span class="hljs-title class_">World</span>&amp;#x3C;/h1&gt;
)}
&amp;#x3C;/div&gt;
);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

في هذا المثال، يُستخدم خطاف \`</span>useFontObserver<span class="hljs-string">\` للكشف عن الوقت الذي يحتاج فيه خط \`</span><span class="hljs-title class_">Inter</span><span class="hljs-string">\` بوزن 400 ومجموعة فرعية لاتينية إلى الاستخدام في الصفحة. ويعيد الخطاف قيمة منطقية تبين ما إذا كان الخط جاهزًا للاستخدام، واسم \`</span><span class="hljs-keyword">class</span><span class="hljs-string">\` للخط يمكن تطبيقه على المكوّن.

إذا لم يكن الخط جاهزًا بعد، يعرض المكوّن خطًا بديلًا باستخدام خاصية CSS ‏\`</span>fontFamily<span class="hljs-string">\`. وعندما يصبح الخط جاهزًا، يعرض المكوّن النص بخط \`</span><span class="hljs-title class_">Inter</span><span class="hljs-string">\`.

باختصار، يوفر مكوّن \`</span>@next/font<span class="hljs-string">\` طريقة سهلة لتحسين الخطوط البديلة في تطبيق Next.js. وباستخدام هذا المكوّن، يمكنك تحسين الأداء وتجربة المستخدم في تطبيق الويب من خلال تحميل الخطوط الضرورية فقط وتقليل Cumulative Layout Shift الناتج عن تحميل الخطوط.

## الخلاصة

يمكن لـ \`</span>next/image<span class="hljs-string">\` و\`</span>next/script<span class="hljs-string">\` و\`</span>next/font<span class="hljs-string">\` أن يكون لها تأثير كبير في تحسين Core Web Vitals. فإذا كنت تبني تطبيق Next.js وتريد ضمان تجربة ممتازة للمستخدم، ففكر في الاستفادة منها.
</span></code></pre>
`,c={book:s,chapter:a,chapterTitle:n,slug:t,title:l,headings:p,html:e};export{s as book,a as chapter,n as chapterTitle,c as default,p as headings,e as html,t as slug,l as title};
