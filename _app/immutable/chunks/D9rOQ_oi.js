const s="patterns-dev",c="vue",a="أنماط Vue",n="components",l="المكوّنات",t=[{depth:2,id:"الخلاصة",text:"الخلاصة"},{depth:2,id:"مصادر-مفيدة",text:"مصادر مفيدة"}],p=`<p>مكوّنات Vue هي لبنات البناء الأساسية لتطبيقات Vue، إذ تتيح لنا دمج الترميز (HTML) والمنطق (JS) والأنماط (CSS) داخلها.</p>
<p>وحين نعمل داخل تطبيق Vue، من المهمّ أن نفهم أن كل عنصر تقريبًا يُعرض في واجهة المستخدم يكون غالبًا جزءًا من مكوّن Vue. والسبب في ذلك أن تطبيق Vue غالبًا ما يتكوّن من مكوّنات متداخلة داخل مكوّنات أخرى، مما يُشكّل بنية هرمية.</p>
<p>قابلية إعادة الاستخدام وقابلية الصيانة هما من أبرز الأسباب التي تجعل بناء تطبيق بمكوّنات ذات بنية جيدة أمرًا مهمًا بشكل خاص.</p>
<p>ولفهم المكوّنات فهمًا أفضل، سنقوم بإنشاء أحدها. وأبسط طريقة لإنشاء مكوّن Vue في تطبيق لا يحتوي على عملية بناء (build process) (مثل Webpack) هي إنشاء كائن JavaScript عادي يحتوي على خيارات خاصة بـ Vue.</p>
<pre><code class="language-javascript"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> {
<span class="hljs-attr">props</span>: [<span class="hljs-string">&quot;name&quot;</span>],
<span class="hljs-attr">template</span>: <span class="hljs-string">\`&lt;h1&gt;Hello, my name is {{ name }}&lt;/h1&gt;\`</span>,
};<span class="hljs-string">\`\`</span><span class="hljs-string">\`

يحتوي المكوّن على خاصية \`</span>props<span class="hljs-string">\` معرّفة، وهي تقبل خاصية واحدة اسمها \`</span>name<span class="hljs-string">\`. والخصائص (props) هي وسيلة لتمرير البيانات إلى مكوّن من مكوّنه الأصل.

أما خاصية \`</span>template<span class="hljs-string">\` فتعرّف قالب HTML الخاص بالمكوّن. وفي حالتنا هذه، تحتوي على وسم عنوان \`</span><span class="hljs-string">\` يعرض النص \`</span><span class="hljs-string">&quot;Hello, my name is&quot;</span><span class="hljs-string">\` تليه قيمة الخاصية \`</span>name<span class="hljs-string">\`، يتم تصييرها باستخدام صيغة الأقواس المعقوفة المزدوجة في Vue وهي \`</span>{{ }}<span class="hljs-string">\`.

![مكوّن الشارة](/images/patterns-dev/vue-components-0-badge.webp)

إلى جانب تعريف المكوّنات ككائنات JavaScript عادية، فإن الطريقة الأكثر شيوعًا لإنشاء المكوّنات في Vue هي استخدام المكوّنات أحادية الملف (SFCs). والمكوّنات أحادية الملف هي مكوّنات تتيح لنا تعريف HTML وCSS وJS الخاص بالمكوّن كلٍّ منها داخل ملف \`</span>.<span class="hljs-property">vue</span><span class="hljs-string">\` خاص، كما هو موضح أدناه:

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">h1</span>&gt;</span>Hello, my name is {{ name }}<span class="hljs-tag">&lt;/<span class="hljs-name">h1</span>&gt;</span></span>
&lt;/template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">setup</span>&gt;</span><span class="language-javascript">
<span class="hljs-keyword">const</span> { name } = <span class="hljs-title function_">defineProps</span>([<span class="hljs-string">&quot;name&quot;</span>]);
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

&gt; ملاحظة: المكوّنات أحادية الملف في Vue ممكنة بفضل أدوات البناء مثل [Vite](https://vitejs.dev/). فهذه الأدوات تساعد على ترجمة مكوّنات \`</span>.<span class="hljs-property">vue</span><span class="hljs-string">\` إلى وحدات JavaScript عادية يمكن للمتصفحات فهمها.

## المكوّنات = لبنات البناء

سنمرّ على تمرين بسيط لتوضيح كيف يمكن تقسيم المكوّنات إلى مكوّنات أصغر. خذ المكوّن الخيالي \`</span><span class="hljs-title class_">Tweet</span><span class="hljs-string">\` التالي:

![مكوّن التغريدة](/images/patterns-dev/vue-components-1-tweet_component.webp)

يمكن تنفيذ المكوّن أعلاه على النحو التالي:

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;Tweet&quot;</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">image</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;Tweet-image&quot;</span> <span class="hljs-attr">:src</span>=<span class="hljs-string">&quot;image.imageUrl&quot;</span> <span class="hljs-attr">:alt</span>=<span class="hljs-string">&quot;image.description&quot;</span> /&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;User&quot;</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">image</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;Avatar&quot;</span> <span class="hljs-attr">:src</span>=<span class="hljs-string">&quot;author.avatarUrl&quot;</span> <span class="hljs-attr">:alt</span>=<span class="hljs-string">&quot;author.name&quot;</span> /&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;User-name&quot;</span>&gt;</span>{{ author.name }}<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;Details&quot;</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;Tweet-text&quot;</span>&gt;</span>{{ text }}<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;Tweet-date&quot;</span>&gt;</span>{{ formatDate(date) }}<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-comment">&lt;!-- ... --&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span>
&lt;/template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">setup</span>&gt;</span><span class="language-javascript">
<span class="hljs-comment">// ...</span>
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

يمكن النظر إلى المكوّن أعلاه والاعتبار أنه صعب التعديل بسبب مدى ازدحام محتواه، كما قد يكون الأمر صعبًا أيضًا عند إعادة استخدام أجزاء منه على حدة. ولجعل الأمور أكثر قابلية للتركيب (composable)، يمكننا استخراج بضعة مكوّنات من هذا المكوّن الواحد.

![التفصيل الداخلي لمكوّن التغريدة](/images/patterns-dev/vue-components-2-tweet_component_diagram_breakdown.webp)

يمكن أن يكون المكوّن الرئيسي \`</span><span class="hljs-title class_">Tweet</span><span class="hljs-string">\` هو الأصل للمكوّنَي \`</span><span class="hljs-title class_">TweetUser</span><span class="hljs-string">\` و\`</span><span class="hljs-title class_">TweetDetails</span><span class="hljs-string">\`. وسيعرض \`</span><span class="hljs-title class_">TweetUser</span><span class="hljs-string">\` معلومات المستخدم، وسيكون هو الأصل لمكوّن \`</span><span class="hljs-title class_">TweetAvatar</span><span class="hljs-string">\` الذي يعرض صورة المستخدم الرمزية (avatar). وأما \`</span><span class="hljs-title class_">TweetDetails</span><span class="hljs-string">\` سيعرض ببساطة معلومات إضافية في التغريدة مثل نصّ التغريدة وتاريخ نشرها. وستبدو شجرة المكوّنات على النحو التالي:

![التسلسل الهرمي لمكوّن التغريدة ومكوّناته الفرعية](/images/patterns-dev/vue-components-3-tweet_component_breakdown_diagram.webp)

يمكننا أولًا إنشاء المكوّن الفرعي \`</span><span class="hljs-title class_">TweetAvatar</span><span class="hljs-string">\` ليحتوي على عنصر صورة المستخدم الرمزية.

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">image</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;Avatar&quot;</span> <span class="hljs-attr">:src</span>=<span class="hljs-string">&quot;author.avatarUrl&quot;</span> <span class="hljs-attr">:alt</span>=<span class="hljs-string">&quot;author.name&quot;</span> /&gt;</span></span>
&lt;/template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">setup</span>&gt;</span><span class="language-javascript">
<span class="hljs-comment">// ...</span>
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

و بعدها يمكننا إنشاء المكوّن \`</span><span class="hljs-title class_">TweetUser</span><span class="hljs-string">\` الذي يعرض المكوّن \`</span><span class="hljs-title class_">TweetAvatar</span><span class="hljs-string">\` ومعلومات المستخدم ذات الصلة.

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;User&quot;</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">TweetAvatar</span> /&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;User-name&quot;</span>&gt;</span>{{ author.name }}<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span>
&lt;/template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">setup</span>&gt;</span><span class="language-javascript">
<span class="hljs-keyword">import</span> { <span class="hljs-title class_">TweetAvatar</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;./TweetAvatar.vue&quot;</span>;
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

و يمكننا إنشاء المكوّن \`</span><span class="hljs-title class_">TweetDetails</span><span class="hljs-string">\` لعرض بقية المعلومات الموجودة في التغريدة.

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;Details&quot;</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;Tweet-text&quot;</span>&gt;</span>{{ text }}<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;Tweet-date&quot;</span>&gt;</span>{{ formatDate(date) }}<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-comment">&lt;!-- ... --&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span>
&lt;/template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">setup</span>&gt;</span><span class="language-javascript">
<span class="hljs-comment">// ...</span>
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

وأخيرًا، يمكننا استخدام هذه المكوّنات الفرعية المُنشأة حديثًا لتبسيط قالب المكوّن الأصل \`</span><span class="hljs-title class_">Tweet</span><span class="hljs-string">\`.

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;Tweet&quot;</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">image</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;Tweet-image&quot;</span> <span class="hljs-attr">:src</span>=<span class="hljs-string">&quot;image.imageUrl&quot;</span> <span class="hljs-attr">:alt</span>=<span class="hljs-string">&quot;image.description&quot;</span> /&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">TweetUser</span> <span class="hljs-attr">:author</span>=<span class="hljs-string">&quot;author&quot;</span> /&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">TweetDetails</span> <span class="hljs-attr">:text</span>=<span class="hljs-string">&quot;text&quot;</span> <span class="hljs-attr">:date</span>=<span class="hljs-string">&quot;date&quot;</span> /&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span>
&lt;/template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">setup</span>&gt;</span><span class="language-javascript">
<span class="hljs-comment">// ...</span>
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

يبدو استخراج المكوّنات عملًا مملًّا، لكن وجود مكوّنات قابلة لإعادة الاستخدام يجعل الأمور أسهل عند كتابة الشيفرة لتطبيقات أكبر. والمعيار الجيّد الذي يمكن نفكّره فيه عند تبسيط المكوّنات هو هذا — إذا كان جزء من واجهة المستخدم لديك يُستخدم عدّة مرّات (\`</span><span class="hljs-title class_">Button</span><span class="hljs-string">\`، \`</span><span class="hljs-title class_">Panel</span><span class="hljs-string">\`، \`</span><span class="hljs-title class_">Avatar</span><span class="hljs-string">\`)، أو كان معقّدًا بما يكفي بمفرده (\`</span><span class="hljs-title class_">App</span><span class="hljs-string">\`، \`</span><span class="hljs-title class_">FeedStory</span><span class="hljs-string">\`، \`</span><span class="hljs-title class_">Comment</span><span class="hljs-string">\`)، فإنّه مرشّح جيّد لاستخراجه في مكوّن منفصل.

## الحالة التفاعلية

الحالة التفاعلية (reactive state) هي مفهوم أساسي في مكوّنات Vue يتيح واجهات مستخدم ديناميكية ومتجاوبة. وهو يتيح للمكوّنات **أن تُحدِّث بيانات وتعكس تغييراتها تلقائيًا**.

في Vue، يمكننا تعريف خصائص البيانات التفاعلية باستخدام الدالة \`</span><span class="hljs-title function_">ref</span>()<span class="hljs-string">\` (للقيم الأولية المستقلّة) والدالة \`</span><span class="hljs-title function_">reactive</span>()<span class="hljs-string">\` (للكائنات). ولنأخذ مثالًا بسيطًا لمكوّن عدّاد:

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">h2</span>&gt;</span>Counter: {{ count }}<span class="hljs-tag">&lt;/<span class="hljs-name">h2</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">button</span> @<span class="hljs-attr">click</span>=<span class="hljs-string">&quot;increment&quot;</span>&gt;</span>Increment<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">button</span> @<span class="hljs-attr">click</span>=<span class="hljs-string">&quot;decrement&quot;</span>&gt;</span>Decrement<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span>
&lt;/template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">setup</span>&gt;</span><span class="language-javascript">
<span class="hljs-keyword">import</span> { ref } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;vue&quot;</span>;
<span class="hljs-keyword">const</span> count = <span class="hljs-title function_">ref</span>(<span class="hljs-number">0</span>);
<span class="hljs-keyword">const</span> <span class="hljs-title function_">increment</span> = (<span class="hljs-params"></span>) =&gt; {
count.<span class="hljs-property">value</span>++;
};
<span class="hljs-keyword">const</span> <span class="hljs-title function_">decrement</span> = (<span class="hljs-params"></span>) =&gt; {
count.<span class="hljs-property">value</span>--;
};
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

في المثال أعلاه، نعرّف خاصية تفاعلية اسمها \`</span>count<span class="hljs-string">\` ونهيّئها بقيمة 0. ثم يستخدم القالب الأقواس المعقوفة المزدوجة \`</span>{{ }}<span class="hljs-string">\` لعرض القيمة الحالية لـ \`</span>count<span class="hljs-string">\`.

يتضمّن القالب أيضًا زرّين: \`</span><span class="hljs-string">&quot;Increment&quot;</span><span class="hljs-string">\` و\`</span><span class="hljs-string">&quot;Decrement&quot;</span><span class="hljs-string">\`، وهما مربوطان بالطريقتَي \`</span><span class="hljs-title function_">increment</span>()<span class="hljs-string">\` و\`</span><span class="hljs-title function_">decrement</span>()<span class="hljs-string">\` المقابلتين باستخدام التوجيه \`</span>@click<span class="hljs-string">\`. وداخل هاتين الطريقتين، نصل إلى قيمة الخاصية التفاعلية \`</span>count<span class="hljs-string">\` ونعدّلها. **يكتشف Vue التغييرات ويحدّث عرض المكوّن تلقائيًا ليعكس القيمة الجديدة.**

![زر زيادة وإنقاص العدّاد عبر حالة تفاعلية](/images/patterns-dev/vue-components-4-components_reactivity.gif)

توفّر الحالة التفاعلية في مكوّنات Vue طريقة سلسة لإدارة تتبّع تغييرات البيانات، مما يجعل بناء واجهات مستخدم تفاعلية وديناميكية أسهل.

\`</span><span class="hljs-title class_">App</span>.<span class="hljs-property">vue</span><span class="hljs-string">\`

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;template&gt;
  <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;demo tab&quot;</span>&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">h2</span>&gt;</span>Counter: {{ count }}<span class="hljs-tag">&lt;/<span class="hljs-name">h2</span>&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">button</span> @<span class="hljs-attr">click</span>=<span class="hljs-string">&quot;increment&quot;</span>&gt;</span>Increment<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">button</span> @<span class="hljs-attr">click</span>=<span class="hljs-string">&quot;decrement&quot;</span>&gt;</span>Decrement<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span>
  <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span>
&lt;/template&gt;

<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">setup</span>&gt;</span><span class="language-javascript">
<span class="hljs-keyword">import</span> { ref } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;vue&quot;</span>;

<span class="hljs-keyword">const</span> count = <span class="hljs-title function_">ref</span>(<span class="hljs-number">0</span>);

<span class="hljs-keyword">const</span> <span class="hljs-title function_">increment</span> = (<span class="hljs-params"></span>) =&gt; {
  count.<span class="hljs-property">value</span>++;
};

<span class="hljs-keyword">const</span> <span class="hljs-title function_">decrement</span> = (<span class="hljs-params"></span>) =&gt; {
  count.<span class="hljs-property">value</span>--;
};
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span>
</code></pre>
<p><a href="https://codesandbox.io/embed/components-1-lkx35t">Open CodeSandbox</a></p>
<h2 id="الخلاصة">الخلاصة</h2>
<p>يهدف هذا المقال إلى تقديم مقدّمة بسيطة لمفهوم المكوّنات. وفي المقالات والأدلة الأخرى، سنغوص أعمق في فهم الأنماط الشائعة والمهمة عند العمل مع Vue ومكوّنات Vue. ويشمل ذلك على سبيل المثال لا الحصر:</p>
<ul>
<li><a href="/arabic-cs-library/book/patterns-dev/vue/script-setup">استخدام صيغة \`\`</a></li>
<li><a href="/arabic-cs-library/book/patterns-dev/vue/composables">إنشاء دوال مركّبة لإعادة استخدام المنطق ذي الحالة</a></li>
<li><a href="/arabic-cs-library/book/patterns-dev/vue/provide-inject">تمرير البيانات عبر عدّة مكوّنات باستخدام provide/inject</a></li>
<li><a href="/arabic-cs-library/book/patterns-dev/vue/state-management">فهم إدارة الحالة على مستوى التطبيق</a></li>
<li><a href="/arabic-cs-library/book/patterns-dev/vue/dynamic-components">استخدام المكوّنات الديناميكية للتبدّل بين المكوّنات ديناميكيًا</a></li>
<li><a href="/arabic-cs-library/book/patterns-dev/vue/render-functions">عرض قوالب المكوّنات باستخدام JSX</a></li>
<li>وغيرها الكثير.</li>
</ul>
<h2 id="مصادر-مفيدة">مصادر مفيدة</h2>
<ul>
<li><a href="https://vuejs.org/guide/essentials/component-basics.html#components-basics">أساسيات المكوّنات | توثيق Vue</a></li>
<li><a href="https://vuejs.org/guide/essentials/reactivity-fundamentals.html">أساسيات التفاعلية | توثيق Vue</a></li>
</ul>
`,e={book:s,chapter:"vue",chapterTitle:a,slug:n,title:l,headings:t,html:p};export{s as book,c as chapter,a as chapterTitle,e as default,t as headings,p as html,n as slug,l as title};
