const s="patterns-dev",n="vanilla",a="أنماط JavaScript",t="view-transitions",l="تحريك انتقال العرض (view transition)",p=[{depth:2,id:"مقدمة-إلى-انتقال-العرض",text:"مقدمة إلى انتقال العرض"}],e=`<p><strong>ملاحظة:</strong> واجهة View Transitions API لتطبيقات الصفحة الواحدة متاحة في Chrome 111+.</p>
<h2 id="مقدمة-إلى-انتقال-العرض">مقدمة إلى انتقال العرض</h2>
<p>تقدّم <a href="https://developer.chrome.com/docs/web-platform/view-transitions/">View Transitions API</a> طريقة بسيطة لانتقال أي تغيير بصري في DOM من حالة إلى الحالة التالية. وقد يشمل ذلك تغييرات صغيرة مثل إظهار محتوى أو إخفائه، أو تغييرات أوسع مثل الانتقال من صفحة إلى أخرى. وفيما يلي <a href="https://astro-movies.pages.dev/">عرض توضيحي</a> لـ View Transitions API في تطبيق SPA (تطبيق صفحة واحدة) <a href="https://github.com/Charca/astro-movies">src</a>:</p>
<p>تتمركز واجهة JavaScript حول <code>document.startViewTransition(callback)</code>، حيث <code>callback</code> دالة تنشئ DOM عادةً ليحدّثه إلى الحالة الجديدة.</p>
<p>لنأخذ إظهار عنصر \`\` وإخفائه مثالًا بسيطًا:</p>
<pre><code class="language-javascript"><span class="hljs-keyword">if</span> (<span class="hljs-variable language_">document</span>.<span class="hljs-property">startViewTransition</span>) {
<span class="hljs-comment">// (check for browser support)</span>
<span class="hljs-variable language_">document</span>.<span class="hljs-title function_">addEventListener</span>(<span class="hljs-string">&quot;click&quot;</span>, <span class="hljs-keyword">function</span> (<span class="hljs-params">event</span>) {
<span class="hljs-keyword">if</span> (event.<span class="hljs-property">target</span>.<span class="hljs-title function_">matches</span>(<span class="hljs-string">&quot;summary&quot;</span>)) {
event.<span class="hljs-title function_">preventDefault</span>(); <span class="hljs-comment">// (we&#x27;ll toggle the element ourselves)</span>
<span class="hljs-keyword">const</span> details = event.<span class="hljs-property">target</span>.<span class="hljs-title function_">closest</span>(<span class="hljs-string">&quot;details&quot;</span>);
<span class="hljs-variable language_">document</span>.<span class="hljs-title function_">startViewTransition</span>(<span class="hljs-function">() =&gt;</span> details.<span class="hljs-title function_">toggleAttribute</span>(<span class="hljs-string">&quot;open&quot;</span>));
}
});
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

يأخذ \`</span><span class="hljs-variable language_">document</span>.<span class="hljs-property">startViewTransition</span><span class="hljs-string">\` لقطة شاشة من DOM الحالي قبل استدعاء \`</span>callback<span class="hljs-string">\`. وفي مثالنا، لا يفعل \`</span>callback<span class="hljs-string">\` سوى تبديل السمة \`</span>open<span class="hljs-string">\`. وبعد الاكتمال، يستطيع المتصفح الانتقال بين لقطة الشاشة الأولية والإصدار الجديد.

تُعرض النسختان القديمة والجديدة كعناصر زائفة، ويمكن الإشارة إليهما في CSS باستخدام \`</span>::view-transition-<span class="hljs-title function_">old</span>(root)<span class="hljs-string">\` و\`</span>::view-transition-<span class="hljs-title function_">new</span>(root)<span class="hljs-string">\` على الترتيب. وعلى سبيل المثال، لإبراز الانتقال، يمكننا إطالة \`</span>animation-duration<span class="hljs-string">\` هكذا:

\`</span><span class="hljs-string">\`\`</span>javascript
::view-transition-<span class="hljs-title function_">old</span>(root),
::view-transition-<span class="hljs-title function_">new</span>(<span class="hljs-params">root</span>) {
animation-<span class="hljs-attr">duration</span>: 2s;
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

يمكن أيضًا لانتقالات العرض تحريك تغييرات متعددة بحركات أكثر تقدمًا تتجاوز التلاشي المتبادل الافتراضي. ومنح عناصر محددة اسم CSS خاصًا بـ\`</span>view-transition-name<span class="hljs-string">\`، مع \`</span>containment<span class="hljs-string">\` بقيمة \`</span>layout<span class="hljs-string">\` أو \`</span>paint<span class="hljs-string">\`، يمنح المطوّرين تحكمًا دقيقًا في كيفية انتقال العناصر، بما في ذلك عرضها وارتفاعها وموضعها. ويمكن لهذه الانتقالات المتقدمة أن تساعد فعليًا في توضيح التدفق من صفحة إلى أخرى.

لنأخذ [معرض الصور](https://charming-crumble-af45ba.netlify.app/) مثالًا:

أوضح انتقال هو حجم الصورة وموضعها، إذ يتحقق تلقائيًا عند منح عنصر \`</span><span class="hljs-string">\` في كل صفحة الاسم الفريد نفسه \`</span>view-transition-name<span class="hljs-string">\`، وقيمة CSS \`</span>containment<span class="hljs-string">\` بقيمة \`</span>layout<span class="hljs-string">\`. وفي هذا العرض التوضيحي، تكون أسماء \`</span>view-transition-name<span class="hljs-string">\` مكتوبة مباشرة في سمتَي \`</span>style<span class="hljs-string">\`، لكن يمكنك إضافتها ديناميكيًا أيضًا، مثلًا في معالج \`</span>onclick<span class="hljs-string">\`، طالما كانت فريدة داخل الصفحة وأُضيفت قبل بدء الانتقال.

تحتاج تفاصيل الصورة أدناه إلى قدر قليل من التنسيق الإضافي. لاحظ أن هناك حركة منزلقة متدرجة للدخول أو الخروج لكل سطر في التفاصيل.

نمنح كل عنصر سطر اسم \`</span>view-transition-name<span class="hljs-string">\` خاصًا به:

\`</span><span class="hljs-string">\`\`</span>javascript
figcaption h2 {
<span class="hljs-attr">contain</span>: layout;
view-transition-<span class="hljs-attr">name</span>: photo-heading;
}
figcaption div {
<span class="hljs-attr">contain</span>: layout;
view-transition-<span class="hljs-attr">name</span>: photo-location-time;
}
figcaption dl {
<span class="hljs-attr">contain</span>: layout;
view-transition-<span class="hljs-attr">name</span>: photo-meta;
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

يولّد ذلك *مجموعات انتقال* لكل منطقة، وهي مثل لقطات الشاشة الجديدة والقديمة التي ذُكرت سابقًا، لكنها تغطي جزءًا من الصفحة بدل المستند بأكمله. ومثلما يمكن استهداف عناصر انتقال المستند كاملًا باستخدام \`</span>::view-transition-<span class="hljs-title function_">old</span>(root)<span class="hljs-string">\` و\`</span>::view-transition-<span class="hljs-title function_">new</span>(root)<span class="hljs-string">\`، يمكن استهداف مجموعات الانتقال هذه باستخدام \`</span>::view-transition-<span class="hljs-title function_">old</span>(<span class="hljs-variable constant_">NAME</span>)<span class="hljs-string">\` و\`</span>::view-transition-<span class="hljs-title function_">new</span>(<span class="hljs-variable constant_">NAME</span>)<span class="hljs-string">\`. لاحظ أن نص التفاصيل غير موجود في صفحة شبكة الصور، لذلك عند الانتقال من الشبكة إلى صفحة الصورة، سيوجد فقط \`</span>::view-transition-<span class="hljs-title function_">new</span>(<span class="hljs-variable constant_">NAME</span>)<span class="hljs-string">\`، *ولا يوجد* \`</span>::view-transition-<span class="hljs-title function_">old</span>(<span class="hljs-variable constant_">NAME</span>)<span class="hljs-string">\`، والعكس عند الانتقال بالاتجاه الآخر. يمكننا استهداف هذه الحالات باستخدام الصنف الزائف \`</span>:only-child<span class="hljs-string">\` وتخصيص الحركة. وبالنسبة إلى مجموعة \`</span>photo-heading<span class="hljs-string">\`:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-comment">/* Enter */</span>
::view-transition-<span class="hljs-title function_">new</span>(photo-heading):only-child {
<span class="hljs-attr">animation</span>: 300ms ease 50ms both fade-<span class="hljs-keyword">in</span>, 300ms ease 50ms both slide-up;
}
<span class="hljs-comment">/* Exit */</span>
::view-transition-<span class="hljs-title function_">old</span>(photo-heading):only-child {
<span class="hljs-attr">animation</span>: 200ms ease 150ms both fade-out, 200ms ease 150ms both slide-down;
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

هذه أساسيات الواجهة. يغطي [مقال Jake Archibald الرائع عن انتقال العرض](https://developer.chrome.com/docs/web-platform/view-transitions) التفاصيل جيدًا. للآن، لنرَ كيف يمكننا تنفيذ انتقالات تنقل الصفحات كاملة.

## التنقل بين الصفحات

يبدو التنقل المعتاد بين الصفحات كالتالي:

- ينقر المستخدم على رابط
- يُرسل طلب (request) للحصول على البيانات
- يُحدَّث DOM بالاستجابة (response)

لتطبيق انتقال عرض على هذا التدفق، هناك اعتبارات بشأنها.

أولًا، يجب تقليل الوقت الذي تبقى فيه الشاشة متجمدة. ربما لاحظت من مثال الانتقال البطيء أعلاه أن DOM يصبح غير تفاعلي بعد بدء انتقال العرض حتى تكتمل \`</span>callback<span class="hljs-string">\`. وإذا بدأنا الانتقال عندما ينقر المستخدم على الرابط، فقد ينتظر طويلًا أمام واجهة متجمدة. ولتقليل هذا الإزعاج، من المثالي استدعاء \`</span><span class="hljs-variable language_">document</span>.<span class="hljs-property">startViewTransition</span><span class="hljs-string">\` بعد اكتمال الطلب. بهذه الطريقة، نكون مستعدين للتغير، ويمكن تحديث DOM في أسرع وقت.

ثانيًا، نحتاج إلى التأكد من التقاط لقطة DOM الأولية قبل تحديث DOM. وعند العمل مع تنقل الصفحات في أطر خارجية، لا نملك تحكمًا كاملًا في عملية العرض (rendering)؛ فـDOM يُحدّث تلقائيًا عند وصول الاستجابة. لذلك لا يتوفر لدينا دالة مستقلة نمررها إلى \`</span><span class="hljs-variable language_">document</span>.<span class="hljs-property">startViewTransition</span><span class="hljs-string">\` لتحديث DOM بصورة مرتبة. قد نحتاج إلى اعتراض العرض وإيقافه ثم استئنافه لنوحي بأن لدينا دالة واحدة تحدّث DOM.

ولحسن الحظ، إذا أعدنا وعدًا من \`</span>callback<span class="hljs-string">\` تحديث DOM، فستنتظر واجهة انتقال العرض حلّه قبل تنفيذ الحركة. يمكننا استخدام هذه الميزة لمعالجة مشكلات التوقيت المذكورة أعلاه.

### مثال مكون React

لمعالجة المشكلات السابقة، سننشئ مكون صنف من React، لأن شرح التدفق أسهل منه مقارنة بمكون دالة. سنستخدم طرق دورة الحياة التالية للتحكم في العرض:

- \`</span>shouldComponentUpdate<span class="hljs-string">\`: سنعيد \`</span><span class="hljs-literal">false</span><span class="hljs-string">\` هنا ونبدأ انتقال العرض؛ وهذا يتيح لنا بعض الوقت لاكتمال التقاط لقطة الشاشة
- \`</span>forceUpdate<span class="hljs-string">\`: لإعادة عرض المكون يدويًا بعد التقاط لقطة الشاشة
- \`</span>componentDidUpdate<span class="hljs-string">\`: لإخطار واجهة انتقال العرض بأن DOM قد حُدّث

إليك الشكل:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> { <span class="hljs-title class_">Component</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;react&quot;</span>;
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">class</span> <span class="hljs-title class_">ViewTransition</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Component</span> {
<span class="hljs-title function_">shouldComponentUpdate</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">if</span> (!<span class="hljs-variable language_">document</span>.<span class="hljs-property">startViewTransition</span>) <span class="hljs-keyword">return</span> <span class="hljs-literal">true</span>; <span class="hljs-comment">// skip when not supported</span>
<span class="hljs-variable language_">document</span>.<span class="hljs-title function_">startViewTransition</span>(<span class="hljs-function">() =&gt;</span> <span class="hljs-variable language_">this</span>.#<span class="hljs-title function_">updateDOM</span>());
<span class="hljs-keyword">return</span> <span class="hljs-literal">false</span>; <span class="hljs-comment">// don&#x27;t update the component, we&#x27;ll do this manually</span>
}
#<span class="hljs-title function_">updateDOM</span>(<span class="hljs-params"></span>) {
<span class="hljs-comment">// now we know the screenshot has been taken, we can force render</span>
<span class="hljs-comment">// (which skips \`shouldComponentUpdate\`)</span>
<span class="hljs-variable language_">this</span>.<span class="hljs-title function_">forceUpdate</span>();
<span class="hljs-comment">// set up a promise that will resolve when the component renders</span>
<span class="hljs-keyword">return</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">Promise</span>(<span class="hljs-function">(<span class="hljs-params">resolve</span>) =&gt;</span> {
<span class="hljs-variable language_">this</span>.#rendered = resolve;
});
}
<span class="hljs-title function_">render</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>.<span class="hljs-property">props</span>.<span class="hljs-property">children</span>;
}
#rendered = <span class="hljs-function">() =&gt;</span> {};
<span class="hljs-title function_">componentDidUpdate</span>(<span class="hljs-params"></span>) {
<span class="hljs-comment">// resolve the \`updateDOM\` promise to notify the View Transition API</span>
<span class="hljs-comment">// that the DOM has been updated</span>
<span class="hljs-variable language_">this</span>.#<span class="hljs-title function_">rendered</span>();
}
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

**ملاحظة:** كان [Next.js App Router](https://beta.nextjs.org/docs/app-directory-roadmap) في نسخة تجريبية وقت كتابة هذا المقال، وقد تتغير أفضل الممارسات المحيطة به وبمجلد pages.

لاستخدامه في تطبيق Next.js، سنعطل أولًا وضع React الصارم في التطوير. يشغّل الوضع الصارم فحوصاته بعرض المكون مرتين. وهذا يتعارض مع تدفق العرض في \`</span><span class="hljs-title class_">ViewTransition</span><span class="hljs-string">\` أثناء التطوير، لذا سنعطله عالميًا ثم نعيد تفعيله للمكونات الفرعية بمكون \`</span><span class="hljs-title class_">StrictMode</span><span class="hljs-string">\`.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-comment">// next.config.js</span>
<span class="hljs-keyword">const</span> nextConfig = {
<span class="hljs-attr">reactStrictMode</span>: <span class="hljs-literal">false</span>,
};
<span class="hljs-variable language_">module</span>.<span class="hljs-property">exports</span> = nextConfig;<span class="hljs-string">\`\`</span><span class="hljs-string">\`

بعد ذلك، في \`</span>pages/_app.<span class="hljs-property">js</span><span class="hljs-string">\`، سنغلّف \`</span><span class="hljs-title class_">Component</span><span class="hljs-string">\` بمكونات \`</span><span class="hljs-title class_">ViewTransition</span><span class="hljs-string">\` و\`</span><span class="hljs-title class_">StrictMode</span><span class="hljs-string">\`، ونبدأ برؤية انتقالات متحركة:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-comment">// pages/_app.js</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;@/styles/globals.css&quot;</span>;
<span class="hljs-keyword">import</span> { <span class="hljs-title class_">StrictMode</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;react&quot;</span>;
<span class="hljs-keyword">import</span> <span class="hljs-title class_">ViewTransition</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;@/components/ViewTransition&quot;</span>;
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">App</span>(<span class="hljs-params">{ Component, pageProps }</span>) {
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">ViewTransition</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">StrictMode</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">Component</span> {<span class="hljs-attr">...pageProps</span>} /&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">StrictMode</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">ViewTransition</span>&gt;</span></span>
);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

شاهد [عرض Next.js التوضيحي](https://frolicking-dusk-29be0a.netlify.app/)، و[عرض Next.js المباشر](https://photography-view-transitions-nextjs.vercel.app/)، و[مصدره](https://github.com/domchristie/photography-view-transitions-nextjs).

**ملاحظة**: تنصح وثائق React بعدم استخدام \`</span>shouldComponentUpdate<span class="hljs-string">\` و\`</span>forceUpdate<span class="hljs-string">\`، وتذكر أنهما ينبغي ألا يُستخدما إلا لتحسينات الأداء (performance)، وأن استدعاء \`</span>shouldComponentUpdate<span class="hljs-string">\` غير مضمون. وبما أن حركات الصفحات تحسين إضافي، وأن هذا المكون سيعمل حتى لو لم يُستدعَ \`</span>shouldComponentUpdate<span class="hljs-string">\`، فأنا مقبول مع هذا التحفظ.

### نهج بديل من دون انتقالات العرض

من عيوب View Transitions API اللازمة لانتقالات الصفحات أنها تحتاج إلى HTML الصفحة الجديدة قبل بدء الحركة. وقد يستغرق هذا وقتًا ويترك المستخدم بلا أي تغذية راجعة بعد نقره على رابط. وقد تملأ مؤشرات التحميل الفجوة، لكن يمكننا كسب بعض الوقت بتحريك العناصر خارج الشاشة فور نقر المستخدم على الرابط، ثم تحريك HTML الجديد إلى الداخل عند وصوله. وهذا مشابه لطريقة انتقال iOS القياسية، إذ تنزلق على الشاشة الفورية أثناء تحميل الشاشة التالية.

- ينقر المستخدم على رابط
- تتحرك العناصر إلى الخارج؛ وفي هذه الأثناء يُرسل طلب البيانات
- ننتظر اكتمال الاستجابة والحركات معًا
- تتحرك الاستجابة إلى الداخل

الفرق الرئيسي بين هذا النهج ونهج View Transitions API أنه لا يستطيع *انتقال* العناصر من حالة إلى الحالة التالية، لأنه عند تحريكها إلى الخارج لا يملك HTML الجديد بعد.

كلا النهجين مفيد حسب الحالة. على سبيل المثال، إذا كانت هناك عناصر مشتركة من صفحة إلى أخرى، فقد تختار انتقال عرض. أما إذا كان التغيير كبيرًا مع وجود عناصر مشتركة قليلة، فقد تستفيد من التغذية الراجعة الفورية للحركة الخارجة.

لتنفيذ ذلك، سنحتاج إلى الارتباط بأحداث التوجيه، وسيعتمد ذلك على الإطار أو المكتبة التي تستخدمها. على وجه الخصوص، سنحتاج إلى إشعارنا عندما ينتقل المستخدم. ومع Next.js، يمكننا استخدام [حدث الموجّه \`</span>routeChangeStart<span class="hljs-string">\`](https://nextjs.org/docs/api-reference/next/router#routerevents) لبدء حركات الخروج، لكن لنرَ كيف يمكننا تحقيق ذلك *من دون* Next.js أو React أو HTML معروض بالكامل على العميل (client).

### تحريك تطبيقات الصفحات المتعددة المعروضة من الخادم باستخدام Turbo وTurn

**ملاحظة:** هناك خطط لتعمل View Transition API مع التنقل متعدد الصفحات، أي من دون JavaScript. لكن قد تبقى واجهة JavaScript ضرورية للانتقالات الأكثر تقدمًا.

يقدم [Turbo](https://turbo.hotwired.dev/)، وهو جزء من مجموعة مكتبات [Hotwire](https://hotwired.dev/) (لا ينبغي الخلط بينه وبين [Turbo من Vercel](https://turbo.build/))، نهج عرض يحسّن تطبيقات الصفحات المتعددة (MPAs) تدريجيًا. ويهدف إلى تحقيق سرعة SPA من دون الحاجة إلى هندسة شيفرتك كتطبيق معروض بالكامل على العميل (client)، وذلك من خلال التقاط نقرات الروابط وإرسال النماذج، وتنفيذ الطلب باستخدام JavaScript، واستبدال \`</span><span class="hljs-string">\` بـ\`</span><span class="hljs-string">\` الجديد من الاستجابة. وهكذا، إنه نهج هجين: يُنشأ HTML على الخادم (server)، لكن يُحدّث DOM عبر JavaScript.

[Turn](https://github.com/domchristie/turn) مكتبة لتحريك التنقل بين الصفحات باستخدام Turbo. وهي تدعم منهجَي الحركة، رغم أن انتقالات العرض تجريبية حاليًا. يضيف Turn الصنفين \`</span>turn-before-exit<span class="hljs-string">\` و\`</span>turn-exit<span class="hljs-string">\` و\`</span>turn-enter<span class="hljs-string">\` إلى عنصر \`</span><span class="hljs-string">\` في الأوقات المناسبة، مما يتيح للمطورين تخصيص الحركات.

لتشغيله، أضف السمتين \`</span>data-turn-exit<span class="hljs-string">\` و\`</span>data-turn-enter<span class="hljs-string">\` إلى العناصر التي تريد تحريكها، ثم طبّق أنماط CSS. على سبيل المثال، لحركة التلاشي عند الدخول والخروج:

\`</span><span class="hljs-string">\`\`</span>javascript
html.<span class="hljs-property">turn</span>-exit [data-turn-exit] {
animation-<span class="hljs-attr">name</span>: fade-out;
animation-<span class="hljs-attr">duration</span>: <span class="hljs-number">0.</span>3s;
animation-fill-<span class="hljs-attr">mode</span>: forwards;
}
html.<span class="hljs-property">turn</span>-enter [data-turn-enter] {
animation-<span class="hljs-attr">name</span>: fade-<span class="hljs-keyword">in</span>;
animation-<span class="hljs-attr">duration</span>: <span class="hljs-number">0.</span>6s;
animation-fill-<span class="hljs-attr">mode</span>: forwards;
}
@keyframes fade-out {
<span class="hljs-number">0</span>% {
<span class="hljs-attr">opacity</span>: <span class="hljs-number">1</span>;
}
<span class="hljs-number">100</span>% {
<span class="hljs-attr">opacity</span>: <span class="hljs-number">0</span>;
}
}
@keyframes fade-<span class="hljs-keyword">in</span> {
<span class="hljs-number">0</span>% {
<span class="hljs-attr">opacity</span>: <span class="hljs-number">0</span>;
}
<span class="hljs-number">100</span>% {
<span class="hljs-attr">opacity</span>: <span class="hljs-number">1</span>;
}
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

استورد مكتبة \`</span><span class="hljs-title class_">Turn</span><span class="hljs-string">\` إلى JavaScript في تطبيقك، ثم استدعِ \`</span><span class="hljs-title class_">Turn</span>.<span class="hljs-title function_">start</span>()<span class="hljs-string">\`.

يعمل عبر الارتباط بأحداث عرض Turbo والتحكم في التدفق حسب الحاجة:

- \`</span><span class="hljs-attr">turbo</span>:visit<span class="hljs-string">\`: قبل بدء الطلب مباشرة، أضف الصنف \`</span>turn-exit<span class="hljs-string">\`
- \`</span><span class="hljs-attr">turbo</span>:before-render<span class="hljs-string">\`: بعد اكتمال الطلب وقبل عرض HTML الجديد (شبيه بـ\`</span>shouldComponentUpdate<span class="hljs-string">\` في React)، أوقف العرض وانتظر اكتمال حركات الخروج
- \`</span><span class="hljs-attr">turbo</span>:render<span class="hljs-string">\`: بعد عرض HTML الجديد، أزل صنف \`</span>turn-exit<span class="hljs-string">\` وأضف صنف \`</span>turn-enter<span class="hljs-string">\`
- بمجرد اكتمال حركات الخروج، أزل صنف \`</span>turn-enter<span class="hljs-string">\`

كما يدعم Turn انتقالات العرض تجريبيًا، ويُفعّل بضبط \`</span><span class="hljs-title class_">Turn</span>.<span class="hljs-property">config</span>.<span class="hljs-property">experimental</span>.<span class="hljs-property">viewTransitions</span> = <span class="hljs-literal">true</span><span class="hljs-string">\`. وسيستخدم انتقالات العرض حيث كانت مدعومة، ويعود إلى نهج حركة CSS. (استكشاف كيفية تفعيل النهج حالةً بحالة عمل جارٍ :)

## الخلاصة

يمكن أن تكون انتقالات الصفحات وسيلة فعالة للإبلاغ عن التغييرات من صفحة إلى أخرى. ويمكن لواجهة View Transitions API المدمجة الجديدة تنفيذ انتقالات معقدة عند تزويدها بالحالتين القديمة والجديدة. ومن خلال الارتباط بأحداث الإطار، يمكننا إبلاغ الواجهة بتغييرات الحالة هذه. وبالنسبة إلى تنقل الصفحات، من المثالي أن تحدث الانتقالات بعد انتهاء الطلب لتجنب بقاء DOM في حالة خاملة.

الأسلوب البديل، أو التكميلي، هو تنفيذ حركات الخروج فور أن ينقر المستخدم على رابط. وتفيد هذه الطريقة في كسب بعض الوقت ليكتمل الطلب قبل وصول HTML الجديد.

#### Dom Christie

مهندس برمجيات

Twitter

الموقع

Github
</span></code></pre>
`,i={book:s,chapter:n,chapterTitle:a,slug:t,title:l,headings:p,html:e};export{s as book,n as chapter,a as chapterTitle,i as default,p as headings,e as html,t as slug,l as title};
