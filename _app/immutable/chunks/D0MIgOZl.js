const s="patterns-dev",c="vue",a="أنماط Vue",n="async-components",l="المكوّنات غير المتزامنة",p=[{depth:2,id:"مصادر-مفيدة",text:"مصادر مفيدة"}],t=`<p>عند تطوير تطبيقات ويب كبيرة، يكون الأداء في الصدارة. فسرعة تحميل الصفحة وسرعة استجابة عناصرها التفاعلية يمكن أن يؤثّرا كثيرًا في تجربة المستخدم. ومع نمو تطبيقات الويب في الحجم والتعقيد، يصبح من المهمّ ضمان تحميل حزم الشيفرة الكبيرة فقط عند الحاجة إليها. وهنا تدخل المكوّنات غير المتزامنة في Vue.</p>
<p>من <a href="/arabic-cs-library/book/patterns-dev/vue/components">مقالنا السابق</a>، توصّلنا إلى فهم أنّ المكوّنات هي لبنات البناء الأساسية لبناء واجهة المستخدم. وعادةً، حين نستخدم المكوّنات، يتم تحميلها وتحليلها تلقائيًا، حتى لو لم تكن مطلوبة فورًا.</p>
<p>أما المكوّنات غير المتزامنة، منجهة أخرى، فتتيح لنا تعريف المكوّنات بطريقة لا يتم تحميلها وتحليلها إلا عندما تكون مطلوبة أو عندما تتحقّق شروط معيّنة. ولنمرّ على تمرين لفهم هذا فهمًا أفضل.</p>
<p>لنفترض لدينا مكوّن نافذة منبثقة (modal) بسيط يُعرض عند النقر على زرّ من المكوّن الأصل. وسيحتوي ملف المكوّن <code>Modal.vue</code> على القالب والأنماط فقط التي تحدّد كيف تظهر النافذة المنبثقة.</p>
<pre><code class="language-javascript">&lt;template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;modal-mask&quot;</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;modal-container&quot;</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;modal-body&quot;</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">h3</span>&gt;</span>This is the modal!<span class="hljs-tag">&lt;/<span class="hljs-name">h3</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;modal-footer&quot;</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;modal-default-button&quot;</span> @<span class="hljs-attr">click</span>=<span class="hljs-string">&quot;$emit(&#x27;close&#x27;)&quot;</span>&gt;</span>OK<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span>
&lt;/template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">style</span>&gt;</span><span class="language-css">
<span class="hljs-selector-class">.modal-mask</span> {
<span class="hljs-attribute">position</span>: fixed;
<span class="hljs-attribute">z-index</span>: <span class="hljs-number">9998</span>;
<span class="hljs-attribute">top</span>: <span class="hljs-number">0</span>;
<span class="hljs-attribute">left</span>: <span class="hljs-number">0</span>;
<span class="hljs-attribute">width</span>: <span class="hljs-number">100%</span>;
<span class="hljs-attribute">height</span>: <span class="hljs-number">100%</span>;
<span class="hljs-attribute">background-color</span>: <span class="hljs-built_in">rgba</span>(<span class="hljs-number">0</span>, <span class="hljs-number">0</span>, <span class="hljs-number">0</span>, <span class="hljs-number">0.5</span>);
<span class="hljs-attribute">display</span>: flex;
<span class="hljs-attribute">transition</span>: opacity <span class="hljs-number">0.3s</span> ease;
}
<span class="hljs-selector-class">.modal-container</span> {
<span class="hljs-attribute">width</span>: <span class="hljs-number">300px</span>;
<span class="hljs-attribute">margin</span>: auto;
<span class="hljs-attribute">padding</span>: <span class="hljs-number">20px</span> <span class="hljs-number">30px</span>;
<span class="hljs-attribute">background-color</span>: <span class="hljs-number">#fff</span>;
<span class="hljs-attribute">border-radius</span>: <span class="hljs-number">2px</span>;
<span class="hljs-attribute">box-shadow</span>: <span class="hljs-number">0</span> <span class="hljs-number">2px</span> <span class="hljs-number">8px</span> <span class="hljs-built_in">rgba</span>(<span class="hljs-number">0</span>, <span class="hljs-number">0</span>, <span class="hljs-number">0</span>, <span class="hljs-number">0.33</span>);
<span class="hljs-attribute">transition</span>: all <span class="hljs-number">0.3s</span> ease;
}
<span class="hljs-selector-class">.modal-body</span> <span class="hljs-selector-tag">h3</span> {
<span class="hljs-attribute">margin-top</span>: <span class="hljs-number">0</span>;
<span class="hljs-attribute">color</span>: <span class="hljs-number">#42b983</span>;
}
<span class="hljs-selector-class">.modal-default-button</span> {
<span class="hljs-attribute">float</span>: right;
}
</span><span class="hljs-tag">&lt;/<span class="hljs-name">style</span>&gt;</span></span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

في المكوّن الأصل \`</span><span class="hljs-title class_">App</span><span class="hljs-string">\`، يمكننا عرض مكوّن النافذة المنبثقة مع زرّ يبدّل مرئية مكوّن النافذة المنبثقة عند النقر عليه، بمساعدة قيمة منطقية تفاعلية (\`</span>showModal<span class="hljs-string">\`). يتم إظهار النافذة المنبثقة أو إخفاؤها بشكل مشروط بناءً على قيمة الخاصية التفاعلية \`</span>showModal<span class="hljs-string">\`.

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">id</span>=<span class="hljs-string">&quot;show-modal&quot;</span> @<span class="hljs-attr">click</span>=<span class="hljs-string">&quot;showModal = true&quot;</span>&gt;</span>Show Modal<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span>
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Modal</span> <span class="hljs-attr">v-if</span>=<span class="hljs-string">&quot;showModal&quot;</span> <span class="hljs-attr">:show</span>=<span class="hljs-string">&quot;showModal&quot;</span> @<span class="hljs-attr">close</span>=<span class="hljs-string">&quot;showModal = false&quot;</span> /&gt;</span></span>
&lt;/template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">setup</span>&gt;</span><span class="language-javascript">
<span class="hljs-keyword">import</span> { ref } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;vue&quot;</span>;
<span class="hljs-keyword">import</span> <span class="hljs-title class_">Modal</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;./components/Modal.vue&quot;</span>;
<span class="hljs-keyword">const</span> showModal = <span class="hljs-title function_">ref</span>(<span class="hljs-literal">false</span>);
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

عند النقر على الزر \`</span><span class="hljs-title class_">Show</span> <span class="hljs-title class_">Modal</span><span class="hljs-string">\`، تظهر النافذة المنبثقة على الصفحة.

![نافذة منبثقة بسيطة](/images/patterns-dev/vue-async-components-0-simple_modal.gif)

ومن هذا المثال يمكننا أن نرى أن مكوّن النافذة المنبثقة لا يظهر إلّا في ظرف معيّن — عندما ينقر المستخدم على الزر \`</span><span class="hljs-title class_">Show</span> <span class="hljs-title class_">Modal</span><span class="hljs-string">\`. ومع ذلك، فإن حزمة JavaScript المرتبطة بالمكوّن **تُحمَّل تلقائيًا عند تحميل صفحة الويب بالكامل** حتى قبل جعل النافذة المنبثقة مرئية. ويمكن رؤية ذلك من سجلّات الشبكة في المتصفّح.

![حزمة النافذة محمّلة عند فتح الصفحة](/images/patterns-dev/vue-async-components-1-modal_bundle_initial_load.gif)

هذا مقبول في أغلب الحالات. لكن في الظروف التي يكون فيها حجم حزمة النافذة المنبثقة كبيرًا حقًا و/أو يحتوي التطبيق على هذا النوع من المكوّنات بكثرة، فإن ذلك قد يؤدّي إلى تأخّر في زمن التحميل الأوّلي. ومع كل حزمة مضافة، حتى لو كانت berkaitan بمكوّنات نادرًا ما تُستخدم، يزداد الوقت الذي يستغرقه تحميل الصفحة الأوّلي.

## defineAsyncComponent

هنا يتيح لنا Vue تقسيم التطبيق إلى أجزاء أصغر عبر تحميل المكوّنات بشكل غير متزامن، بمساعدة الدالة [\`</span><span class="hljs-title function_">defineAsyncComponent</span>()<span class="hljs-string">\`](https://vuejs.org/api/general.html#defineasynccomponent).

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> { defineAsyncComponent } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;vue&quot;</span>;
<span class="hljs-keyword">const</span> <span class="hljs-title class_">AsyncComp</span> = <span class="hljs-title function_">defineAsyncComponent</span>(<span class="hljs-function">() =&gt;</span> {
<span class="hljs-keyword">return</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">Promise</span>(<span class="hljs-function">(<span class="hljs-params">resolve, reject</span>) =&gt;</span> {
<span class="hljs-comment">// ...load component from the server</span>
<span class="hljs-title function_">resolve</span>(<span class="hljs-comment">/* loaded component */</span>);
});
});<span class="hljs-string">\`\`</span><span class="hljs-string">\`

تقبل الدالة \`</span><span class="hljs-title function_">defineAsyncComponent</span>()<span class="hljs-string">\` دالة تحميل (loader function) تُعيد Promise يُحلّ إلى المكوّن المستورد. أمّا دالة \`</span>resolve<span class="hljs-string">\` الخاصة بالـ Promise فيُفترض استدعاؤها عندما يكون المكوّن قد حُمِّل بنجاح، بينما تُستدعى دالة \`</span>reject<span class="hljs-string">\` في حال وجود أي أخطاء أثناء عملية التحميل.

لكن بدلًا من تعريف دالة المكوّن غير المتزامن كما في الأعلى، يمكننا الاستفادة من [الاستيراد الديناميكي](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import) لتحميل وحدة ECMAScript (أي مكوّن في حالتنا) بشكل غير متزامن. ويتم ذلك باستخدام صيغة \`</span><span class="hljs-keyword">import</span>()<span class="hljs-string">\`.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> { defineAsyncComponent } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;vue&quot;</span>;
<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="hljs-title class_">AsyncComp</span> = <span class="hljs-title function_">defineAsyncComponent</span>(<span class="hljs-function">() =&gt;</span>
<span class="hljs-keyword">import</span>(<span class="hljs-string">&quot;./components/MyComponent.vue&quot;</span>)
);<span class="hljs-string">\`\`</span><span class="hljs-string">\`

لنرَ ذلك عمليًا في مثال النافذة المنبثقة لدينا. سننشئ ملفًا جديدًا بعنوان \`</span><span class="hljs-title class_">AsyncModal</span>.<span class="hljs-property">js</span><span class="hljs-string">\`، وفي هذا الملف سنستورد الدالة \`</span><span class="hljs-title function_">defineAsyncComponent</span>()<span class="hljs-string">\` من مكتبة \`</span>vue<span class="hljs-string">\` ونُسند ثابتًا اسمه \`</span><span class="hljs-title class_">AsyncModal</span><span class="hljs-string">\` إلى استدعاء الدالة \`</span><span class="hljs-title function_">defineAsyncComponent</span>()<span class="hljs-string">\`.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> { defineAsyncComponent } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;vue&quot;</span>;
<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="hljs-title class_">AsyncModal</span> = <span class="hljs-title function_">defineAsyncComponent</span>();<span class="hljs-string">\`\`</span><span class="hljs-string">\`

في استدعاء الدالة \`</span><span class="hljs-title function_">defineAsyncComponent</span>()<span class="hljs-string">\` لدينا، سنستخدم صيغة \`</span><span class="hljs-keyword">import</span>()<span class="hljs-string">\` لاستيراد مكوّن \`</span><span class="hljs-title class_">Modal</span><span class="hljs-string">\` الذي أنشأناه في وقت سابق بشكل غير متزامن.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> { defineAsyncComponent } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;vue&quot;</span>;
<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="hljs-title class_">AsyncModal</span> = <span class="hljs-title function_">defineAsyncComponent</span>(<span class="hljs-function">() =&gt;</span> <span class="hljs-keyword">import</span>(<span class="hljs-string">&quot;./Modal.vue&quot;</span>));<span class="hljs-string">\`\`</span><span class="hljs-string">\`

وفي المكوّن الأصل \`</span><span class="hljs-title class_">App</span><span class="hljs-string">\` لدينا، سنستورد الآن مكوّن \`</span><span class="hljs-title class_">AsyncModal</span><span class="hljs-string">\` غير المتزامن ونستخدمه بدلًا من المكوّن \`</span><span class="hljs-title class_">Modal</span><span class="hljs-string">\`.

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">id</span>=<span class="hljs-string">&quot;show-modal&quot;</span> @<span class="hljs-attr">click</span>=<span class="hljs-string">&quot;showModal = true&quot;</span>&gt;</span>Show Modal<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span>
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">AsyncModal</span> <span class="hljs-attr">v-if</span>=<span class="hljs-string">&quot;showModal&quot;</span> <span class="hljs-attr">:show</span>=<span class="hljs-string">&quot;showModal&quot;</span> @<span class="hljs-attr">close</span>=<span class="hljs-string">&quot;showModal = false&quot;</span> /&gt;</span></span>
&lt;/template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">setup</span>&gt;</span><span class="language-javascript">
<span class="hljs-keyword">import</span> { ref } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;vue&quot;</span>;
<span class="hljs-keyword">import</span> { <span class="hljs-title class_">AsyncModal</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;./components/AsyncModal&quot;</span>;
<span class="hljs-keyword">const</span> showModal = <span class="hljs-title function_">ref</span>(<span class="hljs-literal">false</span>);
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

مع هذا التغيير البسيط، سيصبح مكوّن النافذة المنبثقة لدينا محمَّلًا بشكل غير متزامن! فعند تحميل صفحة التطبيق الأوّلي، سنلاحظ أن حزمة المكوّن \`</span><span class="hljs-title class_">Modal</span><span class="hljs-string">\` *لم تعد تُحمَّل تلقائيًا عند تحميل الصفحة*.

![حزمة النافذة غير محمّلة عند فتح الصفحة](/images/patterns-dev/vue-async-components-2-modal_bundle_no_initial_load.gif)

وعند نقرنا على الزرّ الذي يشغّل إظهار النافذة المنبثقة، سنلاحظ أن الحزمة تُحمَّل عندئذٍ بشكل غير متزامن أثناء تصيير مكوّن النافذة المنبثقة.

![حزمة النافذة محمّلة بشكل غير متزامن](/images/patterns-dev/vue-async-components-3-modal_async_load.gif)

## واجهة التحميل وواجهة الخطأ

مع \`</span><span class="hljs-title function_">defineAsyncComponent</span>()<span class="hljs-string">\`، لا يقدّم Vue للمطوّرين وسيلة لتحميل المكوّنات بشكل غير متزامن فحسب، بل يوفّر أيضًا إمكانات لعرض تغذية راجعة للمستخدم أثناء عملية التحميل وللتعامل مع أي أخطاء محتملة. ويضمن ذلك تجربة مستخدم سلسة حتى في ظروف الشبكة غير المثالية و/أو في حال وقوع أي أخطاء أثناء عملية التحميل غير المتزامن.

### loadingComponent

قد تكون هناك أوقات نرغب فيها بتقديم تغذية راجعة مرئية للمستخدم أثناء جلب المكوّن، ولا سيما إذا كان زمن التحميل طويلًا. ولتحقيق ذلك، تمتلك \`</span><span class="hljs-title function_">defineAsyncComponent</span>()<span class="hljs-string">\` خيارًا اسمه \`</span>loadingComponent<span class="hljs-string">\` يتيح لنا تحديد مكوّن نعرضه أثناء مرحلة التحميل.

ولأننا سنصرّح بخيارات إضافية في دالتنا \`</span><span class="hljs-title function_">defineAsyncComponent</span>()<span class="hljs-string">\`، سنستخدم خيار الدالة \`</span><span class="hljs-title function_">loader</span>()<span class="hljs-string">\` لاستيراد مكوّن النافذة المنبثقة بشكل غير متزامن.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> { defineAsyncComponent } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;vue&quot;</span>;
<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="hljs-title class_">AsyncModal</span> = <span class="hljs-title function_">defineAsyncComponent</span>({
<span class="hljs-attr">loader</span>: <span class="hljs-function">() =&gt;</span> <span class="hljs-keyword">import</span>(<span class="hljs-string">&quot;./Modal.vue&quot;</span>),
});<span class="hljs-string">\`\`</span><span class="hljs-string">\`

لنفترض لدينا قالب مكوّن تحميل بسيط معرّف في ملف مكوّن اسمه \`</span><span class="hljs-title class_">Loading</span>.<span class="hljs-property">vue</span><span class="hljs-string">\` على النحو التالي:

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">p</span>&gt;</span>Loading...<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span></span>
&lt;/template&gt;<span class="hljs-string">\`\`</span><span class="hljs-string">\`

ويمكننا بعد ذلك تحديد مكوّن التحميل هذا كقيمة لخيار \`</span>loadingComponent<span class="hljs-string">\` في دالتنا \`</span><span class="hljs-title function_">defineAsyncComponent</span>()<span class="hljs-string">\`.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> { defineAsyncComponent } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;vue&quot;</span>;
<span class="hljs-keyword">import</span> <span class="hljs-title class_">Loading</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;./Loading.vue&quot;</span>;
<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="hljs-title class_">AsyncModal</span> = <span class="hljs-title function_">defineAsyncComponent</span>({
<span class="hljs-attr">loader</span>: <span class="hljs-function">() =&gt;</span> <span class="hljs-keyword">import</span>(<span class="hljs-string">&quot;./Modal.vue&quot;</span>),
<span class="hljs-attr">loadingComponent</span>: <span class="hljs-title class_">Loading</span>,
});<span class="hljs-string">\`\`</span><span class="hljs-string">\`

ومع أن يبدأ تحميل مكوّن النافذة المنبثقة بشكل غير متزامن، سيُعرض للمستخدم الآن رسالة \`</span><span class="hljs-title class_">Loading</span>...<span class="hljs-string">\`. وقد يكون من الصعب رؤيتها على اتصالات الإنترنت السريعة، لذا سنحاكي شبكة \`</span><span class="hljs-title class_">Slow</span> 3G<span class="hljs-string">\` في سجلّات الشبكة داخل المتصفّح حتى نلاحظ سلوك ظهور رسالة \`</span><span class="hljs-title class_">Loading</span>...<span class="hljs-string">\` أثناء ما زالت حزمة مكوّن النافذة المنبثقة قيد التحميل.

![مكوّن التحميل أثناء جلب الحزمة](/images/patterns-dev/vue-async-components-4-modal_loading_component.gif)

### errorComponent

في ظروف معيّنة (مثل اتصالات الإنترنت الضعيفة الإنترنت)، قد توجد احتمالات يفشل فيها تحميل المكوّن غير المتزامن. وفي هذه السيناريوهات، فإن تقديم تغذية راجعة عن الخطأ مهمّ للحصول على تجربة مستخدم جيّدة. وتوفّر الدالة \`</span><span class="hljs-title function_">defineAsyncComponent</span>()<span class="hljs-string">\` خيارًا اسمه \`</span>errorComponent<span class="hljs-string">\` للتعامل مع هذه المواقف، ويتيح لنا تحديد مكوّن يُعرض عند حدوث خطأ في التحميل.

لنفترض لدينا قالب مكوّن خطأ معرّف في ملف مكوّن اسمه \`</span><span class="hljs-title class_">Error</span>.<span class="hljs-property">vue</span><span class="hljs-string">\` على النحو التالي:

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">p</span>&gt;</span>Error!<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span></span>
&lt;/template&gt;<span class="hljs-string">\`\`</span><span class="hljs-string">\`

ولدمج هذا المكوّن في إعداد النافذة المنبثقة غير المتزامنة لدينا، يمكننا تحديده كقيمة لخيار \`</span>errorComponent<span class="hljs-string">\`.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> { defineAsyncComponent } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;vue&quot;</span>;
<span class="hljs-keyword">import</span> <span class="hljs-title class_">Loading</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;./Loading.vue&quot;</span>;
<span class="hljs-keyword">import</span> <span class="hljs-title class_">Error</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;./Error.vue&quot;</span>;
<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="hljs-title class_">AsyncModal</span> = <span class="hljs-title function_">defineAsyncComponent</span>({
<span class="hljs-attr">loader</span>: <span class="hljs-function">() =&gt;</span> <span class="hljs-keyword">import</span>(<span class="hljs-string">&quot;./Modal.vue&quot;</span>),
<span class="hljs-attr">loadingComponent</span>: <span class="hljs-title class_">Loading</span>,
<span class="hljs-attr">errorComponent</span>: <span class="hljs-title class_">Error</span>,
});<span class="hljs-string">\`\`</span><span class="hljs-string">\`

ولتصوير هذا عمليًا، يمكننا محاكاة وضع الشبكة \`</span><span class="hljs-title class_">Offline</span><span class="hljs-string">\` في أدوات مطوّر المتصفّح ومحاولة تشغيل النافذة المنبثقة. وسنلاحظ أنه عندما يفشل تحميل مكوّن النافذة المنبثقة، سيُعرض قالب المكوّن \`</span><span class="hljs-title class_">Error</span><span class="hljs-string">\`.

![مكوّن الخطأ عند فشل جلب الحزمة](/images/patterns-dev/vue-async-components-5-modal_error_component.gif)

ومع كل التغييرات التي أجريناها، يمكن رؤية تطبيقنا على النحو التالي.

\`</span><span class="hljs-title class_">AsyncModal</span>.<span class="hljs-property">js</span><span class="hljs-string">\`

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> { defineAsyncComponent } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;vue&quot;</span>;
  <span class="hljs-keyword">import</span> <span class="hljs-title class_">Loading</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;./Loading.vue&quot;</span>;
  <span class="hljs-keyword">import</span> <span class="hljs-title class_">Error</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;./Error.vue&quot;</span>;
  
  <span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="hljs-title class_">AsyncModal</span> = <span class="hljs-title function_">defineAsyncComponent</span>({
    <span class="hljs-attr">loader</span>: <span class="hljs-function">() =&gt;</span> <span class="hljs-keyword">import</span>(<span class="hljs-string">&quot;./Modal.vue&quot;</span>),
    <span class="hljs-attr">loadingComponent</span>: <span class="hljs-title class_">Loading</span>,
    <span class="hljs-attr">errorComponent</span>: <span class="hljs-title class_">Error</span>
  });
</code></pre>
<p><a href="https://codesandbox.io/embed/async-components-g5ldxc">Open CodeSandbox</a></p>
<p>تقبل الدالة <code>defineAsyncComponent()</code> خيارات إضافيّة مثل <code>delay</code> و<code>timeout</code> و<code>suspensible</code> و<code>onError()</code> التي تمنح المطوّرين تحكّمًا أدقّ في سلوك التحميل غير المتزامن وفي تجربة المستخدم. وبالتأكّد من الاطّلاع على <a href="https://vuejs.org/api/general.html#defineasynccomponent">توثيق الواجهة البرمجية</a> للحصول على مزيد من التفاصيل حول هذه الخصائص.</p>
<p>ويمكن للدالة <code>defineAsyncComponent()</code> أن تساعد في تقسيم التحميل الأوّلي لتطبيق Vue إلى أجزاء قابلة للإدارة عبر تأجيل تحميل مكوّنات معيّنة حتى الحاجة إليها. ويمكن أن يساعد هذا في تحسين زمن تحميل الصفحة وفي الأداء العام للتطبيق، ولا سيما عندما يحتوي التطبيق على مكوّنات عديدة ذات أحجام حزم كبيرة.</p>
<h2 id="مصادر-مفيدة">مصادر مفيدة</h2>
<ul>
<li><a href="https://vuejs.org/guide/components/async.html#async-components">المكوّنات غير المتزامنة | توثيق Vue</a></li>
</ul>
`,o={book:s,chapter:"vue",chapterTitle:a,slug:n,title:l,headings:p,html:t};export{s as book,c as chapter,a as chapterTitle,o as default,p as headings,t as html,n as slug,l as title};
