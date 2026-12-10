const s="patterns-dev",a="vanilla",n="أنماط JavaScript",t="third-party",l="تحسين تحميل الأطراف الثالثة",p=[{depth:2,id:"تقييم-تأثير-موارد-الأطراف-الثالثة-3p-على-الأداء",text:"تقييم تأثير موارد الأطراف الثالثة (3P) على الأداء"},{depth:2,id:"استراتيجيات-التحسين",text:"استراتيجيات التحسين"},{depth:3,id:"تحميل-سكربتات-الأطراف-الثالثة-3p-بكفاءة",text:"تحميل سكربتات الأطراف الثالثة (3P) بكفاءة"}],e=`<blockquote>
<p>tl;dr: يمكن للموارد من طرف ثالث (third-party) أن تُبطئ المواقع وأن تكون تحديًا في التحسين. يمكنك اتباع أفضل ممارسات معينة لتحميل أنواع مختلفة من الأطراف الثالثة أو تأخيرها (delay) بكفاءة. ويمكنك أيضًا استخدام مكوّنات على مستوى الأطر مثل <a href="https://nextjs.org/docs/basic-features/script">مكوّن Script في Next.js</a>، الذي يوفّر قالبًا لتحديد «متى» و«كيف» لتحميل سكربتات الأطراف الثالثة. وبدلًا من ذلك، قد تكون أفكار تجريبية مثل <a href="https://github.com/BuilderIO/partytown">Partytown</a> موضع اهتمام.</p>
</blockquote>
<p>من الصعب العثور على موقع حديث يعمل في عزلة. معظم المواقع تتعايش وتعتمد على عدة مصادر أخرى على الويب للحصول على البيانات والوظائف والمحتوى وغيرها الكثير. وأي مورد يقع على نطاق (domain) آخر ويستهلكه موقعك يُعد موردًا من طرف ثالث (3P) لموقعك. ومن بين موارد الأطراف الثالثة المعتادة التي تُضمَّن في المواقع:</p>
<ul>
<li>تضمينات الخرائط والفيديوهات ووسائل التواصل الاجتماعي وخدمات المحادثة</li>
<li>الإعلانات</li>
<li>مكوّنات التحليلات ومديرو الوسوم (tag managers)</li>
<li>سكربتات اختبارات A/B والتخصيص</li>
<li>مكتبات الأدوات المساعدة التي تقدّم دوالّ مساعدة جاهزة للاستخدام مثل المستخدمة في تصوير البيانات أو الرسوم المتحركة.</li>
<li><a href="https://www.google.com/recaptcha/about/">reCAPTCHA</a> أو CAPTCHA للكشف عن الروبوتات (bots).</li>
</ul>
<p>يمكنك استخدام الأطراف الثالثة لدمج ميزات أخرى تضيف قيمة إلى محتواك أو لتقليل بعض الأعمال المرهقة التي تنطوي عليها بناء موقع من الصفر. ووفقًا لتقرير Web Almanac لعام 2021، فإن أكثر من <a href="https://almanac.httparchive.org/en/2021/third-parties#prevalence">94% من الصفحات</a> على الويب تستخدم الأطراف الثالثة — وتُشكّل <a href="https://almanac.httparchive.org/en/2020/third-parties#content-types">الصور وJavaScript</a> المساهمين الأكثر أهمية في محتوى الأطراف الثالثة. وفيما يلي <a href="https://almanac.httparchive.org/en/2021/third-parties#fig-10">تفصيل مفيد</a> لطلبات (requests) الأطراف الثالثة حسب نوع المحتوى (content type) والفئة (category):</p>
<p><img src="/arabic-cs-library/images/patterns-dev/vanilla-third-party-0-optimizingthir__wwfbjeoqhxl.webp" alt="طلبات الطرف الثالث حسب نوع المحتوى والفئة"></p>
<p>رغم أن موارد الأطراف الثالثة تضيف إلى موقعك ميزات قيّمة، فإنها يمكن أيضاً أن تُبطّئه في الحالات التالية:</p>
<ul>
<li>تسبب رحلات ذهاب وإياب إضافية إلى نطاق الطرف الثالث لكل مورد مطلوب.</li>
<li>تستهلك كثيرًا من JavaScript (ما يؤثر في زمن التنزيل والتنفيذ (execution)) أو تكون ضخمة الحجم بسبب صور/فيديوهات غير محسّنة.</li>
<li>لا يستطيع مالكو المواقع الأفراد التأثير في التنفيذ، وقد يكون سلوكهم غير متوقع.</li>
<li>يمكنها حجب العرض (render) لموارد حرجة أخرى في الصفحة والتأثير في <a href="https://web.dev/vitals/">مؤشرات Web Vitals الأساسية</a> (CWV).</li>
</ul>
<p>على الرغم من هذه المشكلات، قد تكون الأطراف الثالثة ضرورية لأعمالك. وإذا لم تستطع الاستغناء عن الأطراف الثالثة (3P)، فإن ثاني أفضل شيء هو تحسينها لتقليل تأثيرها على الأداء — وهذا ما سنتناوله في هذا القسم.</p>
<p>لقد أدرجنا بعض الاستراتيجيات وأفضل الممارسات التي تنطبق على أنواع مختلفة من سكربتات الأطراف الثالثة. ويضم مكوّن Script في Next.js كثيرًا من أفضل الممارسات هذه، ويمكنك التعرّف عليه في النصف الثاني من هذه المقالة. لنرَ أولًا كيف يمكنك اكتشاف ما إذا كان سكربت من طرف ثالث يضر بأداء الصفحة.</p>
<h2 id="تقييم-تأثير-موارد-الأطراف-الثالثة-3p-على-الأداء">تقييم تأثير موارد الأطراف الثالثة (3P) على الأداء</h2>
<p>يمكنك استخدام مجموعة من التقنيات لمعرفة كيف يؤثر كود الأطراف الثالثة في موقعك.</p>
<ul>
<li>تساعد عمليات تدقيق Lighthouse التالية في تحديد سكربتات الأطراف الثالثة البطيئة التي تؤثر في CWV: <a href="https://web.dev/third-party-summary/">تقليل تأثير كود الأطراف الثالثة</a> للسكربتات التي تحجب الخيط الرئيسي (main thread).</li>
<li><a href="https://web.dev/bootup-time/">تقليل زمن تنفيذ JavaScript</a> للسكربتات التي تستغرق وقتًا طويلًا في التنفيذ</li>
<li><a href="https://web.dev/total-byte-weight/">تجنّب أحمال الشبكة (network payloads) الضخمة</a> للسكربتات الكبيرة</li>
</ul>
<p><img src="/arabic-cs-library/images/patterns-dev/vanilla-third-party-1-optimizingthir__3tr5286cg4z.webp" alt="تقليل أثر شيفرة الطرف الثالث"></p>
<p><img src="/arabic-cs-library/images/patterns-dev/vanilla-third-party-2-optimizingthir__t68otdbvv1.webp" alt="تقليل زمن تنفيذ JavaScript"></p>
<p><img src="/arabic-cs-library/images/patterns-dev/vanilla-third-party-3-optimizingthir__aaavejhhjgm.webp" alt="تجنّب حِمل شبكة ضخم"></p>
<ul>
<li>استخدم مخطط شلال Waterfall الخاص بـ WebPageTest (WPT) لتحديد <a href="https://nooshu.com/blog/2019/10/02/how-to-read-a-wpt-waterfall-chart/#third-party-blocking-javascript">سكربتات الأطراف الثالثة التي تحجب</a>، أو استخدم مقارنة WPT جنبًا إلى جنب لـ<a href="https://andydavies.me/blog/2018/02/19/using-webpagetest-to-measure-the-impact-of-3rd-party-tags/">قياس تأثير وسوم الأطراف الثالثة</a>.</li>
<li>تساعد مواقع مثل <a href="https://bundlephobia.com/">Bundlephobia</a> في تقييم تكلفة إضافة حزم npm المتاحة إلى حزمك (bundles). ويمكنك أيضًا معرفة الحجم والاعتماديات المتضمّنة في أي حزمة باستخدام <a href="https://www.npmjs.com/package/">بحث حزم npm</a>.</li>
</ul>
<p>بعد هذا الطرح حول تحديد كود الأطراف الثالثة الذي يمثّل مشكلة، فلنستكشف طرق تحسينه.</p>
<h2 id="استراتيجيات-التحسين">استراتيجيات التحسين</h2>
<p>نظرًا لأن كود الأطراف الثالثة ليس تحت سيطرتك، فلا يمكنك تحسين المكتبات مباشرة. وهذا يترك لك خيارين.</p>
<ul>
<li><strong>الاستبدال أو الإزالة</strong>: إذا كانت القيمة التي يقدّمها سكربت الطرف الثالث لا تتناسب مع تكلفته من حيث الأداء، ففكّر في إزالته. ويمكنك أيضًا تقييم بدائل أخرى خفيفة الوزن لكنها تقدّم وظائف مماثلة. وفي <a href="https://www.patterns.dev/posts/nextjs-casestudy/#packages-switched">دراسة الحالة هذه</a>، نناقش كيف حسّنا أداء تطبيق أفلام بالاستبدال إلى بدائل أخف وزنًا ذات ميزات مماثلة.</li>
<li><strong>تحسين تسلسل التحميل</strong>: تتضمن عملية تحميل عدة موارد من الطرف الأول (first-party) ومن أطراف ثالثة في المتصفح. ولتصميم استراتيجية تحميل مثلى، ستحتاج إلى مراعاة الأولوية التي يمنحها المتصفح للموارد المختلفة، وموضعها في الصفحة، وقيمة كل مورد بالنسبة إلى صفحة الويب. وقد اقترحنا <a href="https://www.patterns.dev/posts/loading-sequence/#what-is-the-ideal-loading-sequence">تسلسل تحميل مثاليًا لتطبيق React/Next.js</a>. وسنرى الآن كيف ينطبق هذا على موارد الأطراف الثالثة المختلفة والخطوات التي يمكننا اتخاذها لتحميلها على النحو الأمثل.</li>
</ul>
<h3 id="تحميل-سكربتات-الأطراف-الثالثة-3p-بكفاءة">تحميل سكربتات الأطراف الثالثة (3P) بكفاءة</h3>
<p>فيما يلي أفضل الممارسات المجرَّبة عبر الزمن التي يمكن أن تقلل تأثير موارد الأطراف الثالثة على الأداء عند استخدامها بصورة صحيحة.</p>
<h4>استخدم async أو defer لمنع السكربتات من حجب بقية المحتوى</h4>
<p><strong>ينطبق على:</strong> السكربتات غير الحرجة (مديرو الوسوم، التحليلات)</p>
<p>تنزيل JavaScript وتنفيذه متزامن افتراضيًا، ويمكنه حجب محلّل HTML وبناء DOM في الخيط الرئيسي (main thread). ويؤدي استخدام سمتَي <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/script#attr-async">async</a> أو <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/script#attr-defer">defer</a> في العنصر <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/script">\`\`</a> إلى إخبار المتصفح بتنزيل السكربتات بشكل غير متزامن (async). ويمكنك استخدامهما لتنزيل أي سكربت ليس ضروريًا لمسار العرض الحرج (critical rendering path) (مثل المكوّن الرئيسي لواجهة المستخدم)</p>
<ul>
<li><strong><code>defer</code></strong>: يُجلب السكربت بالتوازي أثناء تنفيذ المحلّل، ويصبح تنفيذ السكربت مؤجَّلًا (defer) حتى يكتمل التحليل (parse). وينبغي أن يكون التأجيل هو الخيار الافتراضي لتأجيل التنفيذ حتى ما بعد بناء DOM.</li>
<li><strong><code>async</code></strong>: يُجلب السكربت بالتوازي أثناء التحليل، لكن يُنفَّذ فور توفره عندما يحجب المحلّل. أما سكربتات الوحدات ذات الاعتماديات، فيُنفَّذ السكربت وجميع اعتمادياته في طابور التأجيل (defer queue). استخدم <code>async</code> للسكربتات التي تحتاج إلى التشغيل مبكرًا في عملية التحميل. على سبيل المثال، قد ترغب في تنفيذ سكربتات تحليلات معيّنة مبكرًا دون فقدان أي بيانات تحميل مبكر للصفحة.</li>
</ul>
<pre><code class="language-javascript">&lt;script src=<span class="hljs-string">&quot;https://example.com/deferthis.js&quot;</span> defer&gt;&lt;/script&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">src</span>=<span class="hljs-string">&quot;https://example.com/asyncthis.js&quot;</span> <span class="hljs-attr">async</span>&gt;</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

![مقارنة بين async وdefer](/images/patterns-dev/vanilla-third-party-4-optimizingthir__k6owmtevvl.webp)

&gt; المصدر: [developers.google.com](https://developers.google.com/web/fundamentals/performance/optimizing-content-efficiency/loading-third-party-javascript)

من التحذيرات التي تستحق الإشارة هنا أن async وdefer يخفضان الأولوية التي يمنحها المتصفح للموارد، مما يجعلها تُحمَّل متأخرًا بشكل ملحوظ. ويمكن أن تساعد ميزة جديدة من ميزات [تلميحات الأولوية (priority hints)](https://web.dev/priority-hints/) في تجاوز هذه المشكلة.

### إنشاء اتصالات مبكرة بالمصادر المطلوبة باستخدام تلميحات الموارد (resource hints)

**ينطبق على:** السكربتات الحرجة والخطوط وCSS والصور من شبكات CDN الخاصة بالأطراف الثالثة

قد يكون الاتصال بمصادر الأطراف الثالثة بطيئًا بسبب عمليات بحث DNS وإعادة التوجيه والرحلات المتعددة ذهابًا وإيابًا التي قد تكون مطلوبة لكل خادم من خوادم الأطراف الثالثة. وتساعد تلميحات الموارد dns-prefetch وpreconnect على تقليل الوقت اللازم لهذا الإعداد عبر بدء الاتصالات مبكرًا في دورة الحياة.

سيؤدي تضمين تلميح مورد من نوع [dns-prefetch](https://developer.mozilla.org/en-US/docs/Web/Performance/dns-prefetch) يقابل نطاقًا ما إلى إجراء بحث DNS مبكرًا، مما يقلل زمن الاستجابة المرتبط بعمليات بحث DNS. ويمكنك الجمع بين هذا و[preconnect](https://developer.mozilla.org/en-US/docs/Web/HTML/Link_types/preconnect) للموارد الأكثر أهمية. ويبدأ preconnect اتصالًا مع نطاق الطرف الثالث عبر إجراء رحلات TCP ذهابًا وإيابًا والتعامل مع مفاوضات TLS، بالإضافة إلى بحث DNS.

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;head&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">link</span> <span class="hljs-attr">rel</span>=<span class="hljs-string">&quot;preconnect&quot;</span> <span class="hljs-attr">href</span>=<span class="hljs-string">&quot;http://example.com&quot;</span> /&gt;</span></span>
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">link</span> <span class="hljs-attr">rel</span>=<span class="hljs-string">&quot;dns-prefetch&quot;</span> <span class="hljs-attr">href</span>=<span class="hljs-string">&quot;http://example.com&quot;</span> /&gt;</span></span>
&lt;/head&gt;<span class="hljs-string">\`\`</span><span class="hljs-string">\`

توفّر مقالتنا حول [تسلسل التحميل المثالي](https://www.patterns.dev/posts/loading-sequence/#proposed-sequence-with-3p) قائمة بموارد الأطراف الثالثة حيث ينبغي استخدام preconnect.

فوائد استخدام تلميحات الموارد واضحة في دراسة الحالة هذه، حيث يناقش Andy Davies كيف ساعد استخدام [preconnect في تقليل زمن التحميل](https://andydavies.me/blog/2019/03/22/improving-perceived-performance-with-a-link-rel-equals-preconnect-http-header/) لصورة المنتج الرئيسية عبر بدء اتصال مبكر مع شبكة CDN لصور الأطراف الثالثة.

&gt; «أظهرت المقاييس الواقعية تحسّنًا بمقدار 400 مللي ثانية عند الوسيط (median)، وتحسّنًا يتجاوز ثانية واحدة عند المئين 95 (95th percentile).»

على نحو مماثل، يمكنك استخدام تلميحات الموارد لتحسين زمن التحميل للأطراف الثالثة الحرجة مثل الكشف عن الروبوتات (reCaptcha) وإدارة الموافقة على ملفات تعريف الارتباط (consent management).

### التحميل الكسول (lazy) لموارد الأطراف الثالثة أسفل الطية

**ينطبق على:** تضمينات مثل YouTube والخرائط والإعلانات ووسائل التواصل الاجتماعي

يمكن للتضمينات من الأطراف الثالثة، مثل المستخدمة في تغذيات وسائل التواصل الاجتماعي والإعلانات وفيديوهات YouTube والخرائط، أن تُبطئ صفحات الويب. لكن هذه التضمينات ليست جميعها مرئية للمستخدمين عند تحميل الصفحة، ويمكن تحميلها كسولًا عندما يمرّر المستخدم إليها. ويمكنك استخدام طرق تحميل كسول مختلفة حسب مستوى دعم المتصفح المطلوب.

- يمكن استخدام السمة [loading](https://web.dev/iframe-lazy-loading/) مع الصور وإطارات iframe المستخدمة عادةً لتحميل تضمينات الأطراف الثالثة مثل تضمينات YouTube أو خرائط Google.
- تتيح لك تنفيذية مخصصة باستخدام [IntersectionObserver API](https://developers.google.com/web/updates/2016/04/intersectionobserver) كشف اللحظة التي يدخل فيها العنصر المرصود نطاق عرض المتصفح أو يخرج منه.
- [Lazy-sizes](https://github.com/aFarkas/lazysizes) — مكتبة JavaScript شائعة تنفّذ التحميل الكسول نيابةً عنك.

أحد صيغ التحميل الكسول للتضمينات يستخدم واجهة ثابتة أو ديناميكية (facade) تُعرض للمستخدمين عند تحميل الصفحات. بدلاً من تضمين الخريطة، يمكنك استخدام صورة ثابتة للتضمين الفعلي لإظهار منطقة محددة في تضمين الخريطة. وبدلًا من ذلك، يمكنك استخدام واجهة تبدو مثل التضمين لكنها لا تُحمَّل إلا عندما ينقر المستخدم عليها أو يتفاعل معها. من بين طرق تنفيذ الواجهات للتضمينات الشائعة: [Map Static API](https://developers.google.com/maps/documentation/maps-static/overview) للخرائط، و[Tweetpik](https://tweetpik.com/) لتضمينات Twitter، و[lite-youtube-embed](https://github.com/paulirish/lite-youtube-embed) لـYouTube، و[React-live-chat-loader](https://github.com/calibreapp/react-live-chat-loader) لأدوات المحادثة. ويتوفر نقاش شامل حول هذه التقنيات [هنا](https://web.dev/embed-best-practices/).

بعض التحذيرات المتعلقة بالتحميل الكسول والواجهات

- يختلف سلوك واجهة YouTube قليلًا على iOS وعلى Safari في macOS 11+. والنقر/اللمس في المرة الأولى يحمّل تضمين الفيديو الفعلي. وسيحتاج المستخدمون إلى النقر مرة أخرى لتشغيل الفيديو.
- قد يؤدي التحميل الكسول إلى إزاحات في التخطيط (layout shifts) تؤثر في تجربة المستخدم إذا لم يُحدَّد حجم التضمين. ولمنع إزاحات التخطيط، ينبغي أن تحدد الحجم لجميع التضمينات المحمَّلة كسولًا أو لعناصر حاوياتها.

### استضافة سكربتات الأطراف الثالثة (3P) ذاتيًا لمنع الرحلات ذهابًا وإيابًا

**ينطبق على:** ملفات JavaScript والخطوط

على الرغم من أن preconnect أو dns-prefetch يتيح لك بدء اتصالات بمصادر الأطراف الثالثة مبكرًا، فإن هذه الاتصالات لا تزال مطلوبة. كذلك، مع مصادر الأطراف الثالثة، عليك الاعتماد على استراتيجية التخزين المؤقت الخاصة بها، والتي قد لا تكون مثلى.

تمنحك استضافة نسخة من السكربتات على المصدر نفسه ذاتيًا تحكمًا أكبر في عملية التحميل والتخزين المؤقت المستخدمة للسكربتات. وتقلل الاستضافة الذاتية الوقت اللازم لبحث DNS وتتيح لك تحسين استراتيجية التخزين المؤقت للسكربتات باستخدام [التخزين المؤقت عبر HTTP](https://developers.google.com/web/fundamentals/performance/optimizing-content-efficiency/http-caching). ويمكنك أيضًا استخدام [HTTP/2 server push](https://www.smashingmagazine.com/2017/04/guide-http2-server-push/) لدفع السكربتات التي تعرف أن المستخدم سيحتاجها. و[Casper.com](https://casper.com/) هو [مثال رائع](https://medium.com/caspertechteam/we-shaved-1-7-seconds-off-casper-com-by-self-hosting-optimizely-2704bcbff8ec) على كيفية استضافة سكربتات الأطراف الثالثة ذاتيًا، حيث حسّن زمن بدء العرض لصفحته الرئيسية بمقدار 1.7 ثانية عبر استضافة سكربتات الأطراف الثالثة التي يوفّرها [Optimizely](https://www.optimizely.com/) ذاتيًا.

مع وجود نسخ مستضافة ذاتيًا من سكربتات الأطراف الثالثة، عليك التأكد من تحديث نسختك بانتظام وفق التغييرات في الأصل. وبدون تحديثات، قد تصبح السكربت قديمة وتفتقد إصلاحات أو تغييرات مهمة مرتبطة بالاعتماديات. وستمنعك الاستضافة الذاتية على خادم بدلًا من CDN أيضًا من الاستفادة من آليات [التخزين المؤقت على الحافة (edge-caching)](https://www.cloudflare.com/learning/cdn/glossary/edge-server/) التي تستخدمها شبكات CDN.

### استخدم service workers لتخزين السكربتات مؤقتًا حيثما أمكن

**ينطبق على:** ملفات JavaScript والخطوط

قد لا تكون الاستضافة الذاتية خيارًا متاحًا للسكربتات التي تتغير كثيرًا. يمكنك استخدام service workers لتحسين التخزين المؤقت لمثل هذه السكربتات من الأطراف الثالثة مع الاستفادة أيضًا من التخزين المؤقت على حافة CDN. وتمنحك هذه التقنية تحكمًا أفضل في تكرار إعادة الجلب عبر الشبكة. ويمكن جمع هذه التقنية مع preconnect لتقليل تكلفة الشبكة لعملية الجلب. ويمكنك أيضًا تحميل الموارد بحيث تُؤجَّل طلبات السكربتات غير الأساسية من الأطراف الثالثة حتى تصل الصفحة إلى لحظة تفاعل رئيسية لدى المستخدم.

### اتباع تسلسل التحميل المثالي

خذ الإرشادات أعلاه بالحسبان وفق أنواع الأطراف الثالثة المختلفة وقيمتها للصفحة. وبناءً على الاستخدام المقصود لكل مورد، يمكنك اتباع [تسلسل تحميل الموارد المثالي](https://www.patterns.dev/posts/loading-sequence/#proposed-sequence-with-3p) لمزج موارد الطرف الأول والأطراف الثالثة بصورة مثالية من أجل تحميلات أسرع للصفحة.

## أفضل الممارسات حسب نوع السكربت

بعض السكربتات أسهل في التحسين من غيرها. وقد أدت مناقشة مع خبراء أداء الويب حول تحسين الأطراف الثالثة المختلفة، وبعض القيود المعتادة التي لوحظت، وقائمة أمنياتهم لتحميل الأطراف الثالثة، إلى بعض الاستنتاجات المثيرة للاهتمام. وكان الاتفاق العام أن معظم المستخدمين لا يتفاعلون (interaction) مع الموقع حتى تصبح نسبة معينة من المحتوى مرئية. وفيما يلي الإرشادات الخاصة بأنواع السكربتات المختلفة.

### JavaScript غير الحرج

معظم الأطراف الثالثة مثل أدوات المحادثة أو سكربتات التحليلات ليست حرجة لتجربة المستخدم ويمكن تأخيرها. واستخدام سمة \`</span>defer<span class="hljs-string">\` هو الطريقة الأكثر شيوعًا لتأخير تحميل هذه السكربتات وتنفيذها.

قد تقلق فرق الإعلانات أو التحليلات من أثر تأجيل السكربتات في ظهور التطبيق وإيرادات الإعلانات. وتُذكر [دراسة حالة The Telegraph](https://medium.com/the-telegraph-engineering/improving-third-party-web-performance-at-the-telegraph-a0a1000be5) كثيرًا في هذا السياق، حيث لم يُحِد أيًا من مقاييس التحليلات أو الإعلانات عند تأجيل جميع السكربتات. بل تحسّن مقياس First Ad Loaded بمتوسط 4 ثوانٍ. وقد صمم بعض المطورين أيضًا حلولًا لـ[تأجيل تحميل الأطراف الثالثة حتى تصبح الصفحة تفاعلية](https://www.renderbetter.com/guides/improving-shopify-site-speed-can-increase-conversions-case-study).

### الكشف عن الروبوتات / ReCaptcha

نظرًا لأنك ترغب في منع الروبوتات من الوصول إلى نماذج الويب، فإن المطورين يعمَّدون عادةً على تحميل هذه السكربتات في أقرب وقت ممكن. لكن لدى ReCaptcha حِمل JS كبير وبصمة كبيرة على الخيط الرئيسي، لذا هناك دوافع لتأجيل تحميله حتى الحاجة إليه. ومن بين طرق قليلة لتحسين هذا السكربت:

- حمّله فقط في عدد قليل من الصفحات التي تحتوي على حقول إدخال نموذج من المستخدم قد تتعرض للإرسال العشوائي من روبوت.
- [حمّل السكربت كسولًا](https://dev.to/uf4no/improve-page-performance-lazy-loading-recaptcha-442o) عندما يتفاعل المستخدم مع عناصر النموذج، على سبيل المثال، عند التركيز على النموذج.
- استخدم تلميحات الموارد لإنشاء اتصالات مبكرة عندما تحتاج السكربت إلى التنفيذ عند تحميل الصفحة.

### Google Tag Manager (GTM)

تمنح المواقع الكبيرة غالبًا وصول [Google Tag Manager](https://marketingplatform.google.com/about/resources/tag-manager-product-overview/) لفرق التسويق أو الوكالات. ويتيح لهم ذلك إضافة وسوم تسويقية جديدة إلى جميع صفحات الموقع لتحسين التتبّع. والأداء ليس اعتبارًا أوليًا لدى فريق التسويق، وقد لا يعرف جميعهم أن إضافة الوسوم دون اعتبار يمكن أن تُبطئ الموقع. وتحسين سكربتات GTM يتعلق أكثر بـ[التحكم في من يمكنه الوصول إلى GTM](https://www.tunetheweb.com/blog/adding-controls-to-google-tag-manager/) ومراقبة التغييرات التي يجرونها.

يمكنك البدء بالتأكد من أن الحساب مملوك لمالكي الموقع لا لوكالة خارجية. يتيح لك ذلك تحديد أذونات وصول دقيقة لمن يمكنه إضافة الوسوم وتحريرها ونشرها. ويمكن إعداد [تعاون أفضل](https://medium.com/the-telegraph-engineering/improving-third-party-web-performance-at-the-telegraph-a0a1000be5) بين إدارتي التطوير والتسويق لتدقيق الوسوم الجديدة وإزالة الوسوم غير المستخدمة.

قد لا يحتاج موقعك إلى GTM في جميع الصفحات. (على سبيل المثال، لا يوجد سبب يدفع فريق التسويق لتتبع الأحداث في صفحة الدفع لموقع تجارة إلكترونية). وينبغي تدقيق الصفحات على حدة بحيث يمكن إزالة تضمينات GTM غير الضرورية. ويمكن للمواقع التي تستخدم لافتات ملفات تعريف الارتباط (cookie banners) أيضًا ألا تحمّل GTM إذا رفض المستخدم ملفات تعريف الارتباط. وأخيرًا، إذا كان عليك تحميل GTM في صفحة ما، فيمكنك تأجيل السكربتات لتُنفَّذ بعد تحميل المحتوى الرئيسي.

ويعتبط تحسين آخر ينطبق على وسوم السكربتات القديمة من الأطراف الثالثة بـ [document.write()](https://developer.mozilla.org/en-US/docs/Web/API/Document/write). فحقن السكربتات باستخدام document.write() غير آمن وقد يؤدي إلى تحذيرات أو أخطاء بحسب المتصفح ونوع السكربت. وما زالت بعض سكربتات الأطراف الثالثة تستخدم هذه الطريقة. ويوفّر GTM إعدادًا في [واجهة إنشاء وسم HTML المخصص](https://support.google.com/tagmanager/answer/6107167?hl=en) يُسمى *Support document.write()*. وإذا كان هذا مفعّلًا، فإن Google Tag Manager يستبدل مؤقتًا الدالة الافتراضية document.write() بنسخة آمنة خاصة به.

### اختبارات A/B والتخصيص

تجري المواقع [اختبارات A/B](https://www.optimizely.com/optimization-glossary/ab-testing/) للتحقق من أي نسخة من صفحة الويب أفضل أداءً. وتُحمَّل إحدى نسختَي الصفحة لمستخدمين مختلفين ضمن العينة المحدَّدة من المستخدمين. ويمكن لاختبارات A/B أن تؤثر بشكل كبير في أداء الصفحات التي تُجرى عليها، مع إضافة كل اختبار لما يصل إلى ثانية واحدة إلى زمن التحميل. وفي الوقت الحالي، يُمثَّل كثير من اختبارات A/B من مصادر خارجية عبر الأطراف الثالثة، ويتحكم المطورون تحكمًا ضئيلًا في كود JavaScript الذي يُنفَّذ لتغيير واجهة المستخدم لهذه الاختبارات.

[تخصيص الموقع](https://www.dynamicyield.com/lesson/web-personalization/) هو مفهوم مرتبط ينطوي على تشغيل سكربتات لتوفير تجربة مخصصة لمستخدمين مختلفين بناءً على بيانات معروفة. وهذه السكربتات ثقيلة أيضًا وصعبة التحسين. ومثل سكربتات اختبارات A/B، تحتاج سكربتات التخصيص أيضًا إلى التشغيل مبكرًا لأن واجهة المستخدم المعروضة تعتمد على مخرجات السكربت. وتطوير [حل مخصص قائم على الخادم لاختبارات A/B](https://www.fasterize.com/en/blog/a-b-testing-imperative-to-marketing-perilous-to-web-performance/) والتخصيص هو الطريقة المثلى لتحسين اختبارات A/B. لكن هذا قد لا يكون قابلًا للتنفيذ دائمًا.

لتحسين سكربتات اختبارات A/B من الأطراف الثالثة، يمكنك الحدّ من عدد المستخدمين الذين يتلقون السكربت. ويحدّد السكربت النسخة التي ستُعرض استنادًا إلى قواعد استدلال، ويمكّن النسخة الصحيحة للمستخدم. وقد يبطئ هذا الصفحة لجميع المستخدمين. وتتيح أداة Optimize من Google إعداد [قواعد لاستهداف المستخدمين](https://support.google.com/optimize/answer/6283420#zippy=%2Cin-this-article). ويمكن تقييم كثير من هذه القواعد على خوادم Google، بحيث يكون [تأثير الأداء منخفضًا](https://support.google.com/optimize/answer/7071747?hl=en) للمستخدمين غير المستهدفين.

### تضمينات YouTube والخرائط

هذه التضمينات ثقيلة، ويجب على المطورين استكشاف أنماط التحميل الكسول أو التحميل عند النقر لتحميل التضمينات وتحسينها. ويُشجَّع على استخدام حلول مثل [lite-youtube-embed](https://github.com/paulirish/lite-youtube-embed)، مع التنبيه إلى أن النقر/اللمس المزدوج مطلوب في iOS/macOS-Safari لتشغيل الفيديو باستخدام هذه الواجهة.

### تضمينات وسائل التواصل الاجتماعي

توفّر بعض تضمينات وسائل التواصل الاجتماعي خيارًا لتحميل سكربتاتها كسولًا (مثل [data-lazy في تضمينات Facebook](https://developers.facebook.com/docs/plugins/embedded-posts/)). ويمكنك استكشاف ذلك لتحسين الأداء. والبديل الآخر هو استخدام واجهات صور تُنشأ يدويًا أو باستخدام أدوات مثل [tweetpik](https://tweetpik.com/).

## التحسين الجاهز مسبقًا

لتحسين الأطراف الثالثة، ينبغي أن تفهم فرق التطوير الفروق الدقيقة لتلميحات الموارد والتحميل الكسول والتخزين المؤقت عبر HTTP وservice workers ثم أن تنفّذها في حلولها. وقد ضمّت بعض الأطر والمكتبات أفضل الممارسات هذه بحيث يمكن للمطورين استخدامها بسهولة.

[Partytown من إنشاء Builder.io](https://github.com/BuilderIO/partytown) هي مكتبة تجريبية تساعد على تشغيل السكربتات كثيفة الموارد على [web worker](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API) بدلاً من الخيط الرئيسي. وفلسفتهم أن الخيط الرئيسي يجب أن يكون مخصصًا لكودك، وأن أي سكربتات ليست مطلوبة من المسار الحرج يمكن وضعها في بيئة معزولة (sandbox) وعزلها داخل web worker. ويتيح لك Partytown ضبط الوصول إلى واجهات الخيط الرئيسي مثل ملفات تعريف الارتباط وlocalStorage وuserAgent وغيرها. وقد تُسجَّل استدعاءات الواجهات مع وسائطها للحصول على فهم أفضل لما تفعله السكربتات.

تتولى وكلاء JavaScript (JavaScript proxies) مع service worker إدارة الاتصال بين web worker والخيط الرئيسي. ويجب أن تكون سكربتات Partytown مستضافة ذاتيًا على الخادم نفسه الذي يحمل مستندات HTML. ويمكن استخدامها مع تطبيقات React أو Next.js أو حتى دون أي إطار. وينبغي لكل سكربت من طرف ثالث يمكن تنفيذه في web worker أن يضبط سمة type في وسم script الافتتاحي له على text/partytown كما يلي.

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;script type=<span class="hljs-string">&quot;text/partytown&quot;</span>&gt;<span class="hljs-comment">// Third-party analytics scripts&lt;/script&gt;</span>
</code></pre>
<p>توفّر المكتبة أيضًا <a href="https://github.com/BuilderIO/partytown#react">مكوّن Partytown لـReact</a> يمكنك تضمينه مباشرة في مشاريع React أو Next.js. ويمكن تضمينه في المستند \`\` كما هو موضح أدناه لمستند Next.js.</p>
<pre><code class="language-javascript"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">Partytown</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@builder.io/partytown/react&#x27;</span>;
<span class="hljs-keyword">import</span> <span class="hljs-title class_">Document</span>, { <span class="hljs-title class_">Html</span>, <span class="hljs-title class_">Head</span>, <span class="hljs-title class_">Main</span>, <span class="hljs-title class_">NextScript</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;next/document&#x27;</span>;
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">class</span> <span class="hljs-title class_">MyDocument</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Document</span> {
<span class="hljs-title function_">render</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">return</span> (

<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Head</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">Partytown</span> /&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">Head</span>&gt;</span></span>
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">body</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">Main</span> /&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">NextScript</span> /&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">body</span>&gt;</span></span>

);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

يتضمن Partytown أيضًا مكوّنات React لمكتبات التحليلات الشائعة مثل [Google Tag Manager](https://github.com/BuilderIO/partytown#integrations). ويوضح المثال التالي كيف يمكنك إضافة هذا إلى مشاريع React/Next.js الخاصة بك.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> { <span class="hljs-title class_">Partytown</span>, <span class="hljs-title class_">GoogleTagManager</span>, <span class="hljs-title class_">GoogleTagManagerNoScript</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@builder.io/partytown/react&#x27;</span>;
<span class="hljs-keyword">import</span> <span class="hljs-title class_">Document</span>, { <span class="hljs-title class_">Html</span>, <span class="hljs-title class_">Head</span>, <span class="hljs-title class_">Main</span>, <span class="hljs-title class_">NextScript</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;next/document&#x27;</span>;
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">class</span> <span class="hljs-title class_">MyDocument</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Document</span> {
<span class="hljs-title function_">render</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">return</span> (

<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Head</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">GoogleTagManager</span> <span class="hljs-attr">containerId</span>=<span class="hljs-string">{</span>&#x27;<span class="hljs-attr">GTM-XXXXX</span>&#x27;} /&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">Partytown</span> /&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">Head</span>&gt;</span></span>
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">body</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">GoogleTagManagerNoScript</span> <span class="hljs-attr">containerId</span>=<span class="hljs-string">{</span>&#x27;<span class="hljs-attr">GTM-XXXXX</span>&#x27;} /&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">Main</span> /&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">NextScript</span> /&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">body</span>&gt;</span></span>

);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

يوفّر Next.js نفسه تحسينًا جاهزًا مسبقًا لسكربتات الأطراف الثالثة من خلال مكوّن Script. ولنتعرّف كيف يتيح لنا ذلك تحسين أداء التحميل لمختلف الأطراف الثالثة.

## مكوّن Next.js \`</span><span class="hljs-title class_">Script</span><span class="hljs-string">\`

صدر Next.js 11 في منتصف عام 2021 مع مكوّنات قائمة على منهجية [Conformance](https://web.dev/conformance/) التي قدّمها فريق Aurora من Google. وConformance نظام يوفّر حلولًا وقواعد مصمَّمة بعناية لدعم التحميل الأمثل ومؤشرات Web Vitals الأساسية. ويحوّل Conformance أفضل الممارسات إلى مجموعات قواعد يمكن للمطورين تنفيذها بسهولة. وتشكل الإعدادات الافتراضية القوية والقواعد القابلة للتنفيذ أساس هذا النظام. فهي تجعل من السهل على المطورين فعل الصواب وتمنع تسلل الأنماط المضادة.

ويستخدم [مكوّن Script في Next.js](https://nextjs.org/docs/basic-features/script) منهجية conformance من خلال توفير قالب قابل للتخصيص يحسّن أداء التحميل. ويغلّف مكوّن Script الوسم \`</span><span class="hljs-string">\` ويتيح لك ضبط أولوية التحميل لسكربتات الأطراف الثالثة باستخدام السمة strategy. ويمكن أن تأخذ السمة strategy ثلاث قيم.

- beforeInteractive: استخدم هذا مع السكربتات الحرجة التي ينبغي أن ينفّذها المتصفح قبل أن تصبح الصفحة تفاعلية (interaction). (مثل الكشف عن الروبوتات)
- afterInteractive: استخدم هذا مع السكربتات التي يمكن للمتصفح تشغيلها بعد أن تصبح الصفحة تفاعلية. (مثل مديري الوسوم) وهذه هي الاستراتيجية الافتراضية المطبَّقة، وهي مكافئة لتحميل السكربت باستخدام \`</span>defer<span class="hljs-string">\`
- lazyOnload: استخدم هذا مع السكربتات التي يمكن تحميلها كسولًا عندما يكون المتصفح خاملًا.

يساعد ضبط الاستراتيجية Next.js على تطبيق التحسينات وأفضل الممارسات تلقائيًا لتحميل السكربت مع ضمان أفضل تسلسل تحميل. ويمكنك استخدام وسم script مع السمة strategy، كما هو موضح أدناه. وخلافًا لوسم script الأصلي في HTML، يجب ألا تضع وسم next/script في المكوّن \`</span>next/head<span class="hljs-string">\` أو في \`</span>pages/<span class="hljs-variable language_">document</span>.<span class="hljs-property">js</span><span class="hljs-string">\`.

قبل:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> <span class="hljs-title class_">Head</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;next/head&quot;</span>;
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Home</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="hljs-tag">&lt;&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">Head</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">async</span> <span class="hljs-attr">src</span>=<span class="hljs-string">&quot;https://example.com/samplescript.js&quot;</span> /&gt;</span><span class="language-javascript">
&lt;/<span class="hljs-title class_">Head</span>&gt;
&lt;/&gt;</span></span>
);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

بعد:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-comment">// pages/index.js</span>
<span class="hljs-comment">// default strategy afterinteractive will apply when strategy not specified.</span>
<span class="hljs-keyword">import</span> <span class="hljs-title class_">Script</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;next/script&#x27;</span>
&lt;br&gt;
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Home</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="language-javascript">&lt;&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Script</span> <span class="hljs-attr">src</span>=<span class="hljs-string">&quot;https://example.com/samplescript.js&quot;</span> /&gt;</span></span>
&lt;/&gt;</span></span>
)
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

يسمح لك مكوّن Script بمعالجة العديد من حالات الاستخدام التي ناقشناها سابقًا. ويمكنك استخدامه لتحميل سكربتات الأطراف الثالثة للتحليلات ووسائل التواصل الاجتماعي والمكتبات المساعدة وغيرها. وتوضح الأمثلة التالية كيف يمكنك تطبيق الاستراتيجيات أعلاه على أنواع مختلفة من سكربتات الأطراف الثالثة.

### تحميل polyfills مبكرًا

في الحالات التي تريد فيها تحميل polyfills معيّنة تنطبق على المحتوى الأساسي مبكرًا، يمكنك استخدام استراتيجية beforeInteractive لتحميل polyfill كما هو موضح في المثال التالي من [وثائق Next.js](https://nextjs.org/docs/basic-features/script#loading-polyfills).

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> <span class="hljs-title class_">Script</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;next/script&quot;</span>;
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Home</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="language-javascript">&lt;&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Script</span>
<span class="hljs-attr">src</span>=<span class="hljs-string">&quot;https://polyfill.io/v3/polyfill.min.js?features=IntersectionObserverEntry%2CIntersectionObserver&quot;</span>
<span class="hljs-attr">strategy</span>=<span class="hljs-string">&quot;beforeInteractive&quot;</span>
/&gt;</span></span>
&lt;/&gt;</span></span>
);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

### التحميل الكسول لتضمينات وسائل التواصل الاجتماعي

يمكن تأخير تضمينات وسائل التواصل الاجتماعي، وخاصة تلك غير المرئية عند تحميل الصفحة، أو تحميلها كسولًا عندما يمرّر المستخدم إليها أو أثناء فترات الخمول. ويمكنك استخدام استراتيجية \`</span>lazyonload<span class="hljs-string">\` كما هو موضح في [المقتطف](https://nextjs.org/docs/basic-features/script#lazy-loading) التالي.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> <span class="hljs-title class_">Script</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;next/script&quot;</span>;
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Home</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="language-javascript">&lt;&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Script</span>
<span class="hljs-attr">src</span>=<span class="hljs-string">&quot;https://connect.facebook.net/en_US/sdk.js&quot;</span>
<span class="hljs-attr">strategy</span>=<span class="hljs-string">&quot;lazyOnload&quot;</span>
/&gt;</span></span>
&lt;/&gt;</span></span>
);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

### تنفيذ التعليمات البرمجية بشكل مشروط عند التحميل

قد تكون هناك بعض التعليمات البرمجية التي تحتاج إلى التنفيذ بعد تحميل طرف ثالث معيّن. ويمكن تحديد ذلك في السمة onload الخاصة بمكوّن script. فعلى سبيل المثال، يوضح [المقتطف](https://nextjs.org/blog/next-11#script-optimization) التالي كيفية تضمين تعليمات برمجية ستُنفَّذ بناءً على موافقة المستخدمين.

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;<span class="hljs-title class_">Script</span>
src={url} <span class="hljs-comment">// consent management</span>
strategy=<span class="hljs-string">&quot;beforeInteractive&quot;</span>
onLoad={<span class="hljs-function">() =&gt;</span> {
<span class="hljs-comment">// If loaded successfully, then you can load other scripts in sequence</span>
}}
/&gt;<span class="hljs-string">\`\`</span><span class="hljs-string">\`

### استخدام السكربتات المضمَّنة داخل وسم script

يمكن أيضًا تضمين السكربتات المضمَّنة التي تحتاج إلى التنفيذ بناءً على تحميل مكوّن من طرف ثالث في مكوّن Script كما هو موضح [هنا](https://nextjs.org/docs/basic-features/script#inline-scripts).

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> <span class="hljs-title class_">Script</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;next/script&#x27;</span>
&lt;<span class="hljs-title class_">Script</span> id=<span class="hljs-string">&quot;show-banner&quot;</span> strategy=<span class="hljs-string">&quot;lazyOnload&quot;</span>&gt;
{<span class="hljs-string">\`document.getElementById(&#x27;banner&#x27;).removeClass(&#x27;hidden&#x27;)\`</span>}
&lt;/<span class="hljs-title class_">Script</span>&gt;
<span class="hljs-comment">// or</span>
<span class="language-xml"><span class="language-javascript">&lt;<span class="hljs-title class_">Script</span>
id=<span class="hljs-string">&quot;show-banner&quot;</span>
dangerouslySetInnerHTML={{
<span class="hljs-attr">__html</span>: <span class="hljs-string">\`document.getElementById(&#x27;banner&#x27;).removeClass(&#x27;hidden&#x27;)\`</span>
}}
/&gt;</span></span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

هنا يُستخدم السكربت المضمَّن لتغيير وضوح إعلان بانر من طرف ثالث بعد تحميله كسولًا. ولاحظ أنه يمكن أيضًا تضمين السكربتات المضمَّنة باستخدام السمة dangerouslySetInnerHTML.

### تمرير السمات إلى سكربتات الأطراف الثالثة

يمكنك ضبط قيم سمات معيّنة يمكن لسكربت الطرف الثالث استخدامها في مكوّن Script. ويعرض [المثال](https://nextjs.org/docs/basic-features/script#forwarding-attributes) التالي كيفية تمرير سمتَي كهاتين إلى سكربت تحليلات.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> <span class="hljs-title class_">Script</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;next/script&quot;</span>;
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Home</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="language-javascript">&lt;&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Script</span>
<span class="hljs-attr">src</span>=<span class="hljs-string">&quot;https://www.google-analytics.com/analytics.js&quot;</span>
<span class="hljs-attr">id</span>=<span class="hljs-string">&quot;analytics&quot;</span>
<span class="hljs-attr">nonce</span>=<span class="hljs-string">&quot;XUENAJFW&quot;</span>
<span class="hljs-attr">data-test</span>=<span class="hljs-string">&quot;analytics&quot;</span>
/&gt;</span></span>
&lt;/&gt;</span></span>
);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

### تحميل سكربتات التحليلات

هناك طرق مختلفة لتضمين التحليلات في موقعك، باستخدام Google Analytics (GA) وGoogle Tag Manager (GTM). ويمكنك استخدام مكوّن Script لتحميل سكربتات [gtag.js](https://developers.google.com/analytics/devguides/collection/gtagjs) أو [analytics.js](https://developers.google.com/analytics/devguides/collection/analyticsjs) على نحو أمثل في موقع Next.js الخاص بك. وبناءً على المكان الذي تريد تنفيذ هذه السكربتات فيه، يمكنك تحميلها في _app.js (ينطبق على جميع الصفحات) أو في صفحات محددة.

يمكن تفعيل GTM لجميع صفحات الموقع من خلال تضمين مكوّن script داخل _app.js كما يلي:

\`</span><span class="hljs-string">\`\`</span>python
<span class="hljs-keyword">import</span> <span class="hljs-title class_">Script</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;next/script&quot;</span>;
<span class="hljs-comment">// + other imports</span>
<span class="hljs-keyword">function</span> <span class="hljs-title function_">MyApp</span>(<span class="hljs-params">{ Component, pageProps }</span>) {
<span class="hljs-comment">// Other app code</span>
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="language-javascript">&lt;&gt;
{<span class="hljs-comment">/* Google Tag Manager - Global base code */</span>}
&lt;<span class="hljs-title class_">Script</span>
strategy=<span class="hljs-string">&quot;afterInteractive&quot;</span>
dangerouslySetInnerHTML={{
<span class="hljs-attr">__html</span>: <span class="hljs-string">\`
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({&#x27;gtm.start&#x27;:
new Date().getTime(),event:&#x27;gtm.js&#x27;});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!=&#x27;dataLayer&#x27;?&#x27;&amp;l=&#x27;+l:&#x27;&#x27;;j.async=true;j.src=
&#x27;https://www.googletagmanager.com/gtm.js?id=&#x27;+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,&#x27;script&#x27;,&#x27;dataLayer&#x27;, &#x27;<span class="hljs-subst">\${GTM_ID}</span>&#x27;);
\`</span>,
}}
/&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Component</span> {<span class="hljs-attr">...pageProps</span>} /&gt;</span></span>
&lt;/&gt;</span></span>
);
}
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-title class_">MyApp</span>;<span class="hljs-string">\`\`</span><span class="hljs-string">\`

وبدلًا من ذلك، إذا أردت تحميل analytics.js في صفحات محددة، فيمكنك تضمينه في الصفحة كما هو موضح.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> <span class="hljs-title class_">Script</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;next/script&quot;</span>;
<span class="hljs-comment">//other imports</span>
<span class="hljs-keyword">const</span> <span class="hljs-title function_">Home</span> = (<span class="hljs-params"></span>) =&gt; {
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="language-javascript">&lt;div <span class="hljs-keyword">class</span>=<span class="hljs-string">&quot;container&quot;</span>&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Script</span> <span class="hljs-attr">id</span>=<span class="hljs-string">&quot;google-analytics&quot;</span> <span class="hljs-attr">strategy</span>=<span class="hljs-string">&quot;afterInteractive&quot;</span>&gt;</span><span class="language-javascript">
{<span class="hljs-string">\`
(function(i,s,o,g,r,a,m){i[&#x27;GoogleAnalyticsObject&#x27;]=r;i[r]=i[r]||function(){
(i[r].q=i[r].q||[]).push(arguments)},i[r].l=1*new Date();a=s.createElement(o),
m=s.getElementsByTagName(o)[0];a.async=1;a.src=g;m.parentNode.insertBefore(a,m)
})(window,document,&#x27;script&#x27;,&#x27;https://www.google-analytics.com/analytics.js&#x27;,&#x27;ga&#x27;);
ga(&#x27;create&#x27;, &#x27;UA-XXXXX-Y&#x27;, &#x27;auto&#x27;);
ga(&#x27;send&#x27;, &#x27;pageview&#x27;);
\`</span>}
</span></span></span><span class="hljs-tag">&lt;/<span class="hljs-name">Script</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span>
<span class="hljs-comment">//Other UI related HTML</span>
);
};<span class="hljs-string">\`\`</span><span class="hljs-string">\`

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> <span class="hljs-title class_">Script</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;next/script&quot;</span>;
<span class="hljs-comment">//other imports</span>
<span class="hljs-keyword">const</span> <span class="hljs-title function_">Home</span> = (<span class="hljs-params"></span>) =&gt; {
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;container&quot;</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">Script</span> <span class="hljs-attr">id</span>=<span class="hljs-string">&quot;google-analytics&quot;</span> <span class="hljs-attr">strategy</span>=<span class="hljs-string">&quot;afterInteractive&quot;</span>&gt;</span><span class="language-javascript">
{<span class="hljs-string">\`
(function(i,s,o,g,r,a,m){i[&#x27;GoogleAnalyticsObject&#x27;]=r;i[r]=i[r]||function(){
(i[r].q=i[r].q||[]).push(arguments)},i[r].l=1*new Date();a=s.createElement(o),
m=s.getElementsByTagName(o)[0];a.async=1;a.src=g;m.parentNode.insertBefore(a,m)
})(window,document,&#x27;script&#x27;,&#x27;https://www.google-analytics.com/analytics.js&#x27;,&#x27;ga&#x27;);
ga(&#x27;create&#x27;, &#x27;UA-XXXXX-Y&#x27;, &#x27;auto&#x27;);
ga(&#x27;send&#x27;, &#x27;pageview&#x27;);
\`</span>}
</span><span class="hljs-tag">&lt;/<span class="hljs-name">Script</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span>
<span class="hljs-comment">//Other UI related HTML</span>
);
};
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-title class_">Home</span>;<span class="hljs-string">\`\`</span><span class="hljs-string">\`

ولاحظ أن في كلا المثالين أعلاه، يتم تحميل سكربتات التحليلات مع strategy = afterInteractive.

## الخلاصة

عند تأليف صفحات الويب الخاصة بك ودمج موارد خوادمك مع موارد من أنحاء أخرى من الويب، عليك مراقبة التفاعل بين هذه الموارد بشكل متكرر. ويمكنك البدء بترتيب الموارد تسلسلًا صحيحًا واتباع أفضل الممارسات. ويمكنك أيضًا الاعتماد على أطر أو حلول طبّقت أفضل الممارسات هذه في تصميمها.

ومع نمو الموقع، يمكن لتقارير الأداء والتدقيقات الدورية أن تساعد في إزالة التكرار وتحسين السكربتات التي تؤثر في الأداء. وأخيرًا، يمكننا دائمًا الأمل بأن تحسّن الأطراف الثالثة ذات مشكلات الأداء المعروفة شيفرتها من جانبها، أو توفّر واجهات برمجية (APIs) تتيح حلولاً عملية للتعامل مع هذه المشكلات.
</span></code></pre>
`,c={book:s,chapter:a,chapterTitle:n,slug:t,title:l,headings:p,html:e};export{s as book,a as chapter,n as chapterTitle,c as default,p as headings,e as html,t as slug,l as title};
