const s="patterns-dev",c="vue",a="أنماط Vue",n="data-provider",l="نمط مزوّد البيانات",p=[{depth:2,id:"نمط-مزود-البيانات-data-provider-pattern",text:"نمط مزوّد البيانات (Data Provider Pattern)"},{depth:2,id:"هل-يمكننا-استخدام-دوال-التركيب-composables-بدلا-من-ذلك",text:"هل يمكننا استخدام دوال التركيب (Composables) بدلًا من ذلك؟"},{depth:2,id:"مصادر-مفيدة",text:"مصادر مفيدة"}],t=`<p>في <a href="/arabic-cs-library/book/patterns-dev/vue/renderless-components">مقال</a> سابق، تعلّمنا كيف تساعدنا المكوّنات بلا عرض (renderless components) على فصل منطق المكوّن عن عرضه. ويصبح هذا مفيدًا عندما نحتاج إلى إنشاء منطق قابل لإعادة الاستخدام يمكن تطبيقه على تنفيذات واجهة مستخدم (UI) مختلفة.</p>
<p>كما تتيح لنا المكوّنات بلا عرض الاستفادة من نمط مفيد آخر يُعرف بـ<strong>نمط مزوّد البيانات (data provider pattern)</strong>.</p>
<h2 id="نمط-مزود-البيانات-data-provider-pattern">نمط مزوّد البيانات (Data Provider Pattern)</h2>
<p>نمط مزوّد البيانات هو نمط تصميم (design pattern) يكمّل نمط المكوّنات بلا عرض في Vue، إذ يركّز على توفير البيانات وقدرات إدارة الحالة للمكوّنات <em>دون preoccupation بكيفية عرض البيانات أو إظهارها</em>.</p>
<p>في نمط مزوّد البيانات، يتغلّف مكوّن مزوّد البيانات منطق جلب البيانات وإدارتها وإتاحتها لمكوّناته التابعة. ثم يمكن للمكوّنات التابعة استهلاك هذه البيانات واستخدامها في عرضها أو سلوكها الخاص.</p>
<p><img src="/arabic-cs-library/images/patterns-dev/vue-data-provider-0-data_provider_pattern.webp" alt="مخطط نمط مزوّد البيانات"></p>
<p>يشجّع هذا النمط على الفصل بين المسؤوليات (separation of concerns)، إذ يتولّى مكوّن مزوّد البيانات المهامّ المتعلقة بالبيانات، بينما يمكن للمكوّنات التابعة التركيز على العرض والتفاعل.</p>
<p>لنوضّح نمط مزوّد البيانات بمثال. تخيّل تطبيقًا بسيطًا يعرض مقدّمة نكتة طريفة يتبعها ردّها الطريف (punchline). وللمساعدة في إظهار نكتات مختلفة عشوائيًا، سنستخدم نقطة نهاية الواجهة البرمجية العامة المجانية <a href="https://official-joke-api.appspot.com/random_joke">https://official-joke-api.appspot.com/random_joke</a> التي تُعيد نكتة عشوائية بصيغة JSON.</p>
<pre><code class="language-javascript"># <span class="hljs-attr">https</span>:<span class="hljs-comment">//official-joke-api.appspot.com/random_joke</span>
{
<span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;general&quot;</span>,
<span class="hljs-string">&quot;setup&quot;</span>: <span class="hljs-string">&quot;How good are you at Power Point?&quot;</span>,
<span class="hljs-string">&quot;punchline&quot;</span>: <span class="hljs-string">&quot;I Excel at it.&quot;</span>,
<span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">129</span>
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

سننشئ أولًا مكوّن مزوّد للبيانات اسمه \`</span><span class="hljs-title class_">DataProvider</span><span class="hljs-string">\` يتولّى مسؤولية جلب النكتة من الواجهة البرمجية. وفي قسم \`</span><span class="hljs-string">\` من المكوّن، سنستورد الدالتين \`</span><span class="hljs-title function_">ref</span>()<span class="hljs-string">\` و\`</span><span class="hljs-title function_">reactive</span>()<span class="hljs-string">\` من مكتبة Vue، ونسنِد قيمة عنوان نقطة النهاية إلى ثابت، ونضبط خصائص \`</span>data<span class="hljs-string">\` و\`</span>loading<span class="hljs-string">\` التفاعليّتين لالتقاط البيانات وحالة التحميل لطلب الواجهة البرمجية.

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;script setup&gt;
<span class="hljs-keyword">import</span> { ref, reactive } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;vue&quot;</span>;
<span class="hljs-keyword">const</span> <span class="hljs-variable constant_">API_ENDPOINT_URL</span> = <span class="hljs-string">&quot;https://official-joke-api.appspot.com/random_joke&quot;</span>;
<span class="hljs-keyword">const</span> data = <span class="hljs-title function_">reactive</span>({
<span class="hljs-attr">setup</span>: <span class="hljs-literal">null</span>,
<span class="hljs-attr">punchline</span>: <span class="hljs-literal">null</span>,
});
<span class="hljs-keyword">const</span> loading = <span class="hljs-title function_">ref</span>(<span class="hljs-literal">false</span>);
&lt;/script&gt;<span class="hljs-string">\`\`</span><span class="hljs-string">\`

سننشئ بعد ذلك دالة غير متزامنة (async) اسمها \`</span><span class="hljs-title function_">fetchJoke</span>()<span class="hljs-string">\` مسؤولة عن جلب نكتة من نقطة نهاية الواجهة البرمجية المحدّدة. وستقوم الدالة بما يلي:

- تبدأ بضبط القيمة التفاعلية \`</span>loading<span class="hljs-string">\` على \`</span><span class="hljs-literal">true</span><span class="hljs-string">\`، ما يشير إلى أن النكتة قيد الجلب.
- تستخدم الدالة الأصلية في المتصفّح [fetch()](https://developer.mozilla.org/en-US/docs/Web/API/fetch) لإرسال طلب GET إلى نقطة نهاية الواجهة البرمجية.
- تحوّل الاستجابة من الواجهة البرمجية إلى صيغة JSON باستخدام الدالة \`</span>response.<span class="hljs-title function_">json</span>()<span class="hljs-string">\`.
- تستخرج قيمتَي \`</span>setup<span class="hljs-string">\` و\`</span>punchline<span class="hljs-string">\` من بيانات الطلب التي تمّ الحصول عليها وتسنيدهما إلى الخصائص المقابلة في كائن \`</span>data<span class="hljs-string">\`.
- وأخيرًا، تعيد ضبط القيمة \`</span>loading<span class="hljs-string">\` إلى \`</span><span class="hljs-literal">false</span><span class="hljs-string">\`، ما يشير إلى أنه تمّ جلب النكتة.

مع هذه التغييرات، ستبدو دالتنا \`</span><span class="hljs-title function_">fetchJoke</span>()<span class="hljs-string">\` على النحو التالي:

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;script setup&gt;
<span class="hljs-keyword">import</span> { ref, reactive } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;vue&quot;</span>;
<span class="hljs-keyword">const</span> <span class="hljs-variable constant_">API_ENDPOINT_URL</span> = <span class="hljs-string">&quot;https://official-joke-api.appspot.com/random_joke&quot;</span>;
<span class="hljs-keyword">const</span> data = <span class="hljs-title function_">reactive</span>({
<span class="hljs-attr">setup</span>: <span class="hljs-literal">null</span>,
<span class="hljs-attr">punchline</span>: <span class="hljs-literal">null</span>,
});
<span class="hljs-keyword">const</span> loading = <span class="hljs-title function_">ref</span>(<span class="hljs-literal">false</span>);
<span class="hljs-keyword">const</span> <span class="hljs-title function_">fetchJoke</span> = <span class="hljs-keyword">async</span> (<span class="hljs-params"></span>) =&gt; {
loading.<span class="hljs-property">value</span> = <span class="hljs-literal">true</span>;
<span class="hljs-keyword">const</span> response = <span class="hljs-keyword">await</span> <span class="hljs-title function_">fetch</span>(<span class="hljs-variable constant_">API_ENDPOINT_URL</span>);
<span class="hljs-keyword">const</span> responseData = <span class="hljs-keyword">await</span> response.<span class="hljs-title function_">json</span>();
data.<span class="hljs-property">setup</span> = responseData.<span class="hljs-property">setup</span>;
data.<span class="hljs-property">punchline</span> = responseData.<span class="hljs-property">punchline</span>;
loading.<span class="hljs-property">value</span> = <span class="hljs-literal">false</span>;
};
<span class="hljs-title function_">fetchJoke</span>();
&lt;/script&gt;<span class="hljs-string">\`\`</span><span class="hljs-string">\`

لاحظ أننا نستدعي الدالة \`</span><span class="hljs-title function_">fetchJoke</span>()<span class="hljs-string">\` في نهاية قسم \`</span><span class="hljs-string">\`؟ هذا يضمن جلب النكتة فور عرض مكوّن \`</span><span class="hljs-title class_">DataProvider</span><span class="hljs-string">\`.

آخر ما تبقّى علينا فعله هو جعل الخصائص \`</span>data<span class="hljs-string">\` و\`</span>loading<span class="hljs-string">\` متاحة في المستهلك (المكوّن الذي يستهلك) لمكوّن \`</span><span class="hljs-title class_">DataProvider</span><span class="hljs-string">\`. وللقيام بذلك، يمكننا تمرير هذه الخصائص إلى عنصر \`</span><span class="hljs-string">\` سنضعه في قسم \`</span><span class="hljs-string">\`.

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">slot</span> <span class="hljs-attr">:checkbox</span>=<span class="hljs-string">&quot;checkbox&quot;</span> <span class="hljs-attr">:toggleCheckbox</span>=<span class="hljs-string">&quot;toggleCheckbox&quot;</span>&gt;</span><span class="hljs-tag">&lt;/<span class="hljs-name">slot</span>&gt;</span></span>
&lt;/template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">setup</span>&gt;</span><span class="language-javascript">
<span class="hljs-keyword">import</span> { ref, reactive } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;vue&quot;</span>;
<span class="hljs-keyword">const</span> <span class="hljs-variable constant_">API_ENDPOINT_URL</span> = <span class="hljs-string">&quot;https://official-joke-api.appspot.com/random_joke&quot;</span>;
<span class="hljs-keyword">const</span> data = <span class="hljs-title function_">reactive</span>({
<span class="hljs-attr">setup</span>: <span class="hljs-literal">null</span>,
<span class="hljs-attr">punchline</span>: <span class="hljs-literal">null</span>,
});
<span class="hljs-keyword">const</span> loading = <span class="hljs-title function_">ref</span>(<span class="hljs-literal">false</span>);
<span class="hljs-keyword">const</span> <span class="hljs-title function_">fetchJoke</span> = <span class="hljs-keyword">async</span> (<span class="hljs-params"></span>) =&gt; {
loading.<span class="hljs-property">value</span> = <span class="hljs-literal">true</span>;
<span class="hljs-keyword">const</span> response = <span class="hljs-keyword">await</span> <span class="hljs-title function_">fetch</span>(<span class="hljs-variable constant_">API_ENDPOINT_URL</span>);
<span class="hljs-keyword">const</span> responseData = <span class="hljs-keyword">await</span> response.<span class="hljs-title function_">json</span>();
data.<span class="hljs-property">setup</span> = responseData.<span class="hljs-property">setup</span>;
data.<span class="hljs-property">punchline</span> = responseData.<span class="hljs-property">punchline</span>;
loading.<span class="hljs-property">value</span> = <span class="hljs-literal">false</span>;
};
<span class="hljs-title function_">fetchJoke</span>();
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

مع اكتمال مكوّن مزوّد البيانات بلا عرض، يمكننا الآن استخدامه في تطبيقنا. وفي مكوّن التطبيق الأب، سنستورد مكوّن \`</span><span class="hljs-title class_">DataProvider</span><span class="hljs-string">\` ونضعه داخل القالب.

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">DataProvider</span> <span class="hljs-attr">v-slot</span>=<span class="hljs-string">&quot;{ data, loading }&quot;</span>&gt;</span>
<span class="hljs-comment">&lt;!-- ... --&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">DataProvider</span>&gt;</span></span>
&lt;/template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">setup</span>&gt;</span><span class="language-javascript">
<span class="hljs-keyword">import</span> <span class="hljs-title class_">DataProvider</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;./components/DataProvider.vue&quot;</span>;
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

بمجرد عرض مكوّن \`</span><span class="hljs-string">\`، فإننا نُجري طلبًا إلى نقطة النهاية لجلب نكتة، ويمكننا الوصول إلى قيمتَي \`</span>data<span class="hljs-string">\` و\`</span>loading<span class="hljs-string">\` الخاصتين بالطلب بفضل التوجيه \`</span>v-slot<span class="hljs-string">\`.

داخل تصريح المكوّن \`</span><span class="hljs-string">\`، يمكننا إنشاء واجهة المستخدم التي تعرض رسالة تحميل إذا كان الطلب في حالة التحميل، أو تعرض مقدّمة النكتة وردّها الطريف عندما تكون البيانات متاحة.

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">DataProvider</span> <span class="hljs-attr">v-slot</span>=<span class="hljs-string">&quot;{ data, loading }&quot;</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;joke-section&quot;</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">v-if</span>=<span class="hljs-string">&quot;loading&quot;</span>&gt;</span>Joke is loading...<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">v-if</span>=<span class="hljs-string">&quot;!loading&quot;</span>&gt;</span>{{ data.setup }}<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">v-if</span>=<span class="hljs-string">&quot;!loading&quot;</span>&gt;</span>{{ data.punchline }}<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">DataProvider</span>&gt;</span></span>
&lt;/template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">setup</span>&gt;</span><span class="language-javascript">
<span class="hljs-keyword">import</span> <span class="hljs-title class_">DataProvider</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;./components/DataProvider.vue&quot;</span>;
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

عند حفظ تغييراتنا، ستظهر لنا رسالة تحميل قصيرة يتبعها نكتة عشوائية.

![مثال تطبيقي لمزوّد البيانات](/images/patterns-dev/vue-data-provider-1-data_provider_example.gif)

وإذا احتجنا عرض نسخة أخرى من مقدّمة النكتة وردّها، ربما حتى بقالب مختلف، يمكننا ببساطة إعادة استخدام مكوّن \`</span><span class="hljs-string">\` وإنشاء العناصر الفرعية الجديدة التي نرغب في إظهارها.

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">DataProvider</span> <span class="hljs-attr">v-slot</span>=<span class="hljs-string">&quot;{ data, loading }&quot;</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;joke-section&quot;</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">v-if</span>=<span class="hljs-string">&quot;loading&quot;</span>&gt;</span>Joke is loading...<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">v-if</span>=<span class="hljs-string">&quot;!loading&quot;</span>&gt;</span>{{ data.setup }}<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">v-if</span>=<span class="hljs-string">&quot;!loading&quot;</span>&gt;</span>{{ data.punchline }}<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">DataProvider</span>&gt;</span></span>
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">DataProvider</span> <span class="hljs-attr">v-slot</span>=<span class="hljs-string">&quot;{ data, loading }&quot;</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">v-if</span>=<span class="hljs-string">&quot;loading&quot;</span>&gt;</span>Hold on one sec...<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">v-else</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;joke-section&quot;</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">details</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">summary</span>&gt;</span>{{ data.setup }}<span class="hljs-tag">&lt;/<span class="hljs-name">summary</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">p</span>&gt;</span>{{ data.punchline }}<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">details</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">DataProvider</span>&gt;</span></span>
&lt;/template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">setup</span>&gt;</span><span class="language-javascript">
<span class="hljs-keyword">import</span> <span class="hljs-title class_">DataProvider</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;./components/DataProvider.vue&quot;</span>;
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

في واجهة المستخدم التي عرضناها للتو، نضع الآن ردّ النكتة الطريف داخل عنصر كشف (disclosure element) بفضل عنصري HTML \`</span><span class="hljs-string">\` و\`</span><span class="hljs-string">\`.

![مثال تطبيقي آخر لمزوّد البيانات](/images/patterns-dev/vue-data-provider-2-data_provider_example_2.gif)

مع نمط مزوّد البيانات، أصبح بإمكاننا إدارة البيانات وتوفيرها لعناصر/مكوّنات مختلفة بطريقة مفكوكة (decoupled) وقابلة لإعادة الاستخدام. وبتجريد منطق جلب الواجهة البرمجية في مكوّن بلا عرض، يمكننا إعادة استخدام طلب بيانات الواجهة البرمجية في سياقات مختلفة دون تكرار الشيفرة.

\`</span><span class="hljs-title class_">DataProvider</span>.<span class="hljs-property">vue</span><span class="hljs-string">\`

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;template&gt;
  <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">slot</span> <span class="hljs-attr">:data</span>=<span class="hljs-string">&quot;data&quot;</span> <span class="hljs-attr">:loading</span>=<span class="hljs-string">&quot;loading&quot;</span>&gt;</span><span class="hljs-tag">&lt;/<span class="hljs-name">slot</span>&gt;</span></span>
&lt;/template&gt;

<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">setup</span>&gt;</span><span class="language-javascript">
<span class="hljs-keyword">import</span> { ref, reactive } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;vue&quot;</span>;

<span class="hljs-keyword">const</span> <span class="hljs-variable constant_">API_ENDPOINT_URL</span> = <span class="hljs-string">&quot;https://official-joke-api.appspot.com/random_joke&quot;</span>;

<span class="hljs-keyword">const</span> data = <span class="hljs-title function_">reactive</span>({
  <span class="hljs-attr">setup</span>: <span class="hljs-literal">null</span>,
  <span class="hljs-attr">punchline</span>: <span class="hljs-literal">null</span>,
});
<span class="hljs-keyword">const</span> loading = <span class="hljs-title function_">ref</span>(<span class="hljs-literal">false</span>);

<span class="hljs-keyword">const</span> <span class="hljs-title function_">fetchJoke</span> = <span class="hljs-keyword">async</span> (<span class="hljs-params"></span>) =&gt; {
  loading.<span class="hljs-property">value</span> = <span class="hljs-literal">true</span>;

<span class="hljs-keyword">const</span> response = <span class="hljs-keyword">await</span> <span class="hljs-title function_">fetch</span>(<span class="hljs-variable constant_">API_ENDPOINT_URL</span>);
  <span class="hljs-keyword">const</span> responseData = <span class="hljs-keyword">await</span> response.<span class="hljs-title function_">json</span>();

data.<span class="hljs-property">setup</span> = responseData.<span class="hljs-property">setup</span>;
  data.<span class="hljs-property">punchline</span> = responseData.<span class="hljs-property">punchline</span>;
  loading.<span class="hljs-property">value</span> = <span class="hljs-literal">false</span>;
};

<span class="hljs-title function_">fetchJoke</span>();
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span>
</code></pre>
<p><a href="https://codesandbox.io/embed/data-provider-1-5s36xn">فتح CodeSandbox</a></p>
<h2 id="هل-يمكننا-استخدام-دوال-التركيب-composables-بدلا-من-ذلك">هل يمكننا استخدام دوال التركيب (Composables) بدلًا من ذلك؟</h2>
<p>نعم! بدلًا من استخدام نمط مزوّد البيانات، يمكننا ببساطة الاستفادة من دوال التركيب (composables) لاستخراج منطق الجلب إلى دالة قابلة لإعادة الاستخدام.</p>
<pre><code class="language-javascript"><span class="hljs-keyword">import</span> { ref, reactive } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;vue&quot;</span>;
<span class="hljs-keyword">const</span> <span class="hljs-variable constant_">API_ENDPOINT_URL</span> = <span class="hljs-string">&quot;https://official-joke-api.appspot.com/random_joke&quot;</span>;
<span class="hljs-keyword">export</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">useGetJoke</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">const</span> data = <span class="hljs-title function_">reactive</span>({
<span class="hljs-attr">setup</span>: <span class="hljs-literal">null</span>,
<span class="hljs-attr">punchline</span>: <span class="hljs-literal">null</span>,
});
<span class="hljs-keyword">const</span> loading = <span class="hljs-title function_">ref</span>(<span class="hljs-literal">false</span>);
<span class="hljs-keyword">const</span> <span class="hljs-title function_">fetchJoke</span> = <span class="hljs-keyword">async</span> (<span class="hljs-params"></span>) =&gt; {
loading.<span class="hljs-property">value</span> = <span class="hljs-literal">true</span>;
<span class="hljs-keyword">const</span> response = <span class="hljs-keyword">await</span> <span class="hljs-title function_">fetch</span>(<span class="hljs-variable constant_">API_ENDPOINT_URL</span>);
<span class="hljs-keyword">const</span> responseData = <span class="hljs-keyword">await</span> response.<span class="hljs-title function_">json</span>();
data.<span class="hljs-property">setup</span> = responseData.<span class="hljs-property">setup</span>;
data.<span class="hljs-property">punchline</span> = responseData.<span class="hljs-property">punchline</span>;
loading.<span class="hljs-property">value</span> = <span class="hljs-literal">false</span>;
};
<span class="hljs-title function_">fetchJoke</span>();
<span class="hljs-keyword">return</span> { data, loading };
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

في نسخ المكوّنات لدينا، يمكننا عندها استيراد دالة التركيب واستخدامها للحصول على بيانات \`</span>data<span class="hljs-string">\` وحالة \`</span>loading<span class="hljs-string">\` لطلب معيّن.

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;joke-section&quot;</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">v-if</span>=<span class="hljs-string">&quot;loading&quot;</span>&gt;</span>Joke is loading...<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">v-if</span>=<span class="hljs-string">&quot;!loading&quot;</span>&gt;</span>{{ data.setup }}<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">v-if</span>=<span class="hljs-string">&quot;!loading&quot;</span>&gt;</span>{{ data.punchline }}<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span>
&lt;/template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">setup</span>&gt;</span><span class="language-javascript">
<span class="hljs-keyword">import</span> { useGetJoke } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;./composables/useGetJoke&quot;</span>;
<span class="hljs-keyword">const</span> { data, loading } = <span class="hljs-title function_">useGetJoke</span>();
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

سيتصرّف تطبيقنا الآن تمامًا كما كان قبله مع مثال مزوّد البيانات الخاص بنا.

\`</span><span class="hljs-title class_">App</span>.<span class="hljs-property">vue</span><span class="hljs-string">\`

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;template&gt;
  <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;joke-section&quot;</span>&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">v-if</span>=<span class="hljs-string">&quot;loading&quot;</span>&gt;</span>Joke is loading...<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">v-if</span>=<span class="hljs-string">&quot;!loading&quot;</span>&gt;</span>{{ data.setup }}<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">v-if</span>=<span class="hljs-string">&quot;!loading&quot;</span>&gt;</span>{{ data.punchline }}<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
  <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span>
&lt;/template&gt;

<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">setup</span>&gt;</span><span class="language-javascript">
<span class="hljs-keyword">import</span> { useGetJoke } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;./composables/useGetJoke&quot;</span>;

<span class="hljs-keyword">const</span> { data, loading } = <span class="hljs-title function_">useGetJoke</span>();
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span>
</code></pre>
<p><a href="https://codesandbox.io/embed/data-provider-2-s3r847">فتح CodeSandbox</a></p>
<p>يساعد نمط مزوّد البيانات على فصل منطق المكوّن عن عرضه،eby جعل المكوّن الأب يتولّى عرض واجهة المستخدم المناسبة بناءً على البيانات والسلوك المُتاحَين من المكوّن بلا عرض. لكن مع القدرة على إنشاء دوال تركيب قابلة لإعادة الاستخدام في Vue 3، يمكن استخدام دوال التركيب بالمثل في أغلب الحالات التي يمكن أن يُستخدم فيها نمط مزوّد البيانات.</p>
<p>وعند المفاضلة بين استخدام نمط مزوّد البيانات أو استخدام دوال التركيب بدلًا منه، نوصي باستخدام دوال التركيب كلما أمكن، لأن ذلك يتجنّب الحاجة إلى عرض نسخة من المكوّن في كل مرة يجب فيها جلب البيانات (وهذا قد يسبب <a href="https://vuejs.org/guide/reusability/composables.html#vs-renderless-components">عبء أداء (performance overhead)</a>).</p>
<p>إضافةً إلى ذلك، إذا كنت تستخدم أداة إدارة حالة مثل <a href="https://pinia.vuejs.org/">Pinia</a> لإدارة كيفية توفير البيانات للمكوّنات، فمن المرجّح أن تكون طلبات الواجهة البرمجية لديك موجودة في <a href="https://pinia.vuejs.org/core-concepts/actions.html#actions">actions()</a> الخاصة بمخزنك (store). ومع وجود نمط إدارة الحالة هذا بالفعل، تصبح الحاجة إلى استخدام نمط مكوّن مزوّد البيانات أقل أهمية.</p>
<h2 id="مصادر-مفيدة">مصادر مفيدة</h2>
<ul>
<li><a href="https://vuejs.org/guide/components/slots.html#scoped-slots">المكوّنات بلا عرض | توثيق Vue</a></li>
</ul>
`,e={book:s,chapter:"vue",chapterTitle:a,slug:n,title:l,headings:p,html:t};export{s as book,c as chapter,a as chapterTitle,e as default,p as headings,t as html,n as slug,l as title};
