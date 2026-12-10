const s="patterns-dev",e="vue",a="أنماط Vue",n="container-presentational",p="نمط الحاوية/العرضية",l=[{depth:2,id:"المكون-العرضي-presentational-component",text:"المكوّن العرضي (Presentational Component)"},{depth:2,id:"دوال-التركيب-composables",text:"دوال التركيب (Composables)"},{depth:2,id:"مصادر-مفيدة",text:"مصادر مفيدة"}],t=`<p>في عام 2015، كتب Dan Abramov مقالًا بعنوان <a href="https://medium.com/@dan_abramov/smart-and-dumb-components-7ca2f9a7c7d0">“المكوّنات العرضية والحاويات” (Presentational and Container Components)</a> غيّر طريقة تفكير كثير من المطوّرين في بنية المكوّنات (component architecture) داخل React. وقد طرح نمطًا يقسم المكوّنات إلى فئتين:</p>
<ul>
<li><strong>المكوّنات العرضية (Presentational Components) أو “الغبيّة” (Dumb Components)</strong>: تهتمّ بكيفية ظهور الأشياء. فهي لا تحدّد كيفية تحميل البيانات أو تعديلها، بل تتلقّى البيانات والاستدعاءات (callbacks) حصريًا عبر الخصائص (props).</li>
<li><strong>المكوّنات الحاوية (Container Components) أو “الذكية” (Smart Components)</strong>: تهتمّ بكيفية عمل الأشياء. فهي توفّر البيانات والسلوك للمكوّنات العرضية أو لمكوّنات حاوية أخرى.</li>
</ul>
<p>رغم أن هذا النمط ارتبط في الأصل بـ React، فإن مبدئه الأساسي تمّ تبنّيه وتكييفه بصيغ مختلفة عبر مكتبات وأطر عمل أخرى.</p>
<p>قدّم تمييز Dan طريقة أوضح وأكثر قابلية للتوسّع لهيكلة تطبيقات JavaScript. فبتحديد مسؤوليات أنواع المكوّنات المختلفة بوضوح، تمكّن المطوّرون من ضمان قابلية استخدام أفضل لعناصر الواجهة (العرضية) والمنطق (الحاويات). وكانت الفكرة أنه إذا أردنا تغيير طريقة ظهور شيء ما (مثل تصميم زر)، فيمكننا فعل ذلك دون المساس بمنطق التطبيق. وبالمقابل، إذا احتجنا تغيير كيفية تدفّق البيانات أو معالجتها، فإن المكوّنات العرضية تبقى دون مساس، مما يضمن بقاء الواجهة متّسقة.</p>
<p>لكن مع ظهور <a href="https://react.dev/learn/reusing-logic-with-custom-hooks">الخطافات (hooks)</a> في React و<a href="https://vuejs.org/guide/extras/composition-api-faq.html">Composition API</a> في Vue 3، بدأت حدود الفصل الواضحة بين المكوّنات العرضية والحاوية تتلاشى. فقد أتاحت الخطافات وComposition API للمطوّرين تغليف الحالة والمنطق وإعادة استخدامهما دون أن يكونوا ملتزمين بالضرورة بمكوّن حاوية قائم على الأصناف (class-based) أو بـ Options API. ونتيجةً لذلك، لم يعد نمط الحاوية/العرضية مُتّبعًا بهذه الدرجة من الصرامة التي كان عليها. ومع ذلك، سنقضي بعض الوقت في هذا المقال في مناقشة النمط، لأنه لا يزال مفيدًا في أوقات معيّنة.</p>
<p>لنفترض أننا نريد إنشاء تطبيق يجلب 6 صور لكلاب، ويعرض هذه الصور على الشاشة.</p>
<p><img src="/arabic-cs-library/images/patterns-dev/vue-container-presentational-0-browse_dogs.webp" alt="تطبيق «تصفّح الكلاب»"></p>
<p>ولكي نتبع نمط الحاوية/العرضية، نريد فرض الفصل بين المسؤوليات (separation of concerns) بفصل هذه العملية إلى جزأين:</p>
<ul>
<li><strong>المكوّنات العرضية (presentational components)</strong>: مكوّنات تهتمّ بكيفية عرض البيانات للمستخدم. وفي هذا المثال، يكون ذلك بعرض قائمة صور الكلاب.</li>
<li><strong>المكوّنات الحاوية (container components)</strong>: مكوّنات تهتمّ بأيّ بيانات تُعرض للمستخدم. وفي هذا المثال، يكون ذلك بجلب صور الكلاب.</li>
</ul>
<p>يتعلّم جلب صور الكلاب بـ<strong>منطق التطبيق (application logic)</strong>، بينما يقتصر عرض الصور على <strong>العرض (view)</strong> فقط.</p>
<h2 id="المكون-العرضي-presentational-component">المكوّن العرضي (Presentational Component)</h2>
<p>يتلقّى المكوّن العرضي بياناته عبر الخصائص (<code>props</code>). وتتمثّل وظيفته الأساسية ببساطة في <strong>عرض البيانات التي يتلقّاها</strong> بالطريقة التي نريدها، بما في ذلك الأنماط (styles)، <em>دون تعديل</em> تلك البيانات.</p>
<p>لننظر إلى المثال الذي يعرض صور الكلاب. وعند عرض صور الكلاب، نريد ببساطة المرور على كل صورة كلاب تمّ جلبها من الواجهة البرمجية وعرض تلك الصور. ولِفعل ذلك، يمكننا إنشاء مكوّن <code>DogImages</code> يتلقّى البيانات عبر الخصائص ويعرض ما يتلقّاه.</p>
<pre><code class="language-javascript">&lt;!-- <span class="hljs-title class_">DogImages</span>.<span class="hljs-property">vue</span> --&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">template</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">img</span> <span class="hljs-attr">v-for</span>=<span class="hljs-string">&quot;(dog, index) in dogs&quot;</span> <span class="hljs-attr">:src</span>=<span class="hljs-string">&quot;dog&quot;</span> <span class="hljs-attr">:key</span>=<span class="hljs-string">&quot;index&quot;</span> <span class="hljs-attr">alt</span>=<span class="hljs-string">&quot;Dog&quot;</span> /&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">template</span>&gt;</span></span>
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">setup</span>&gt;</span><span class="language-javascript">
<span class="hljs-keyword">import</span> { defineProps } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;vue&quot;</span>;
<span class="hljs-keyword">const</span> { dogs } = <span class="hljs-title function_">defineProps</span>([<span class="hljs-string">&quot;dogs&quot;</span>]);
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

يمكن اعتبار مكوّن \`</span><span class="hljs-title class_">DogImages</span><span class="hljs-string">\` مكوّنًا عرضيًا. والمكوّنات العرضية عادةً عديمة الحالة (stateless): فهي لا تحتوي على حالتها الخاصة، إلا إذا احتاجت إلى حالة لأغراض الواجهة. والبيانات التي تتلقّاها لا يغيّرها المكوّنات العرضية نفسها.

وتتلقّى المكوّنات العرضية بياناتها من **المكوّنات الحاوية (container components)**.

## المكوّنات الحاوية (Container Components)

الوظيفة الأساسية للمكوّنات الحاوية هي **تمرير البيانات (pass data)** إلى المكوّنات العرضية التي تحتوي عليها. أما المكوّنات الحاوية نفسها فعادةً لا تعرض أيّ مكوّنات أخرى سوى المكوّنات العرضية التي تهتمّ ببياناتها. ولأنها لا تعرض أيّ شيء بنفسها، فإنها عادةً لا تحتوي على أيّ أنماط (styling) أيضًا.

في مثالنا، نريد تمرير صور الكلاب إلى المكوّن العرضي \`</span><span class="hljs-title class_">DogsImages</span><span class="hljs-string">\`. وقبل أن نتمكّن من ذلك، نحتاج إلى جلب الصور من واجهة برمجية خارجية (API). نحتاج إلى إنشاء **مكوّن حاوية** يجلب هذه البيانات، ويمرّرها إلى المكوّن العرضي \`</span><span class="hljs-title class_">DogImages</span><span class="hljs-string">\` لعرضها على الشاشة. وسنسمّي هذا المكوّن الحاوية \`</span><span class="hljs-title class_">DogImagesContainer</span><span class="hljs-string">\`.

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;!-- <span class="hljs-title class_">DogImagesContainer</span>.<span class="hljs-property">vue</span> --&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">template</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">DogImages</span> <span class="hljs-attr">:dogs</span>=<span class="hljs-string">&quot;dogs&quot;</span> /&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">template</span>&gt;</span></span>
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">setup</span>&gt;</span><span class="language-javascript">
<span class="hljs-keyword">import</span> { ref, onMounted } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;vue&quot;</span>;
<span class="hljs-keyword">import</span> <span class="hljs-title class_">DogImages</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;./DogImages.vue&quot;</span>;
<span class="hljs-keyword">const</span> dogs = <span class="hljs-title function_">ref</span>([]);
<span class="hljs-title function_">onMounted</span>(<span class="hljs-title function_">async</span> () =&gt; {
<span class="hljs-keyword">const</span> response = <span class="hljs-keyword">await</span> <span class="hljs-title function_">fetch</span>(
<span class="hljs-string">&quot;https://dog.ceo/api/breed/labrador/images/random/6&quot;</span>
);
<span class="hljs-keyword">const</span> { message } = <span class="hljs-keyword">await</span> response.<span class="hljs-title function_">json</span>();
dogs.<span class="hljs-property">value</span> = message;
});
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

يجمع هذان المكوّنان معًا بين جعل معالجة منطق التطبيق مفصولة عن العرض ممكنة.

ولباختصار، هذا هو نمط الحاوية/العرضية. وعند التكامل مع حلول إدارة الحالة مثل [Pinia](https://pinia.vuejs.org/)، يمكن الاستفادة من المكوّنات الحاوية للتفاعل مباشرةً مع المخزن (store)، بجلب الحالة أو تعديلها حسب الحاجة. ويتيح ذلك أن تظل المكوّنات العرضية نقية (pure) وغير واعية بمنطق التطبيق الأوسع، فلا تركز إلا على عرض واجهة المستخدم بناءً على الخصائص التي تتلقّاها.

\`</span><span class="hljs-title class_">DogImagesContainer</span>.<span class="hljs-property">vue</span><span class="hljs-string">\`

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;template&gt;
  <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">DogImages</span> <span class="hljs-attr">:dogs</span>=<span class="hljs-string">&quot;dogs&quot;</span> /&gt;</span></span>
&lt;/template&gt;

<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">setup</span>&gt;</span><span class="language-javascript">
<span class="hljs-keyword">import</span> { ref, onMounted } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;vue&quot;</span>;
<span class="hljs-comment">/* eslint-disable-next-line no-unused-vars */</span>
<span class="hljs-keyword">import</span> <span class="hljs-title class_">DogImages</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;./DogImages.vue&quot;</span>;

<span class="hljs-keyword">const</span> dogs = <span class="hljs-title function_">ref</span>([]);

<span class="hljs-title function_">onMounted</span>(<span class="hljs-title function_">async</span> () =&gt; {
  <span class="hljs-keyword">const</span> response = <span class="hljs-keyword">await</span> <span class="hljs-title function_">fetch</span>(
    <span class="hljs-string">&quot;https://dog.ceo/api/breed/labrador/images/random/6&quot;</span>
  );
  <span class="hljs-keyword">const</span> { message } = <span class="hljs-keyword">await</span> response.<span class="hljs-title function_">json</span>();
  dogs.<span class="hljs-property">value</span> = message;
});
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span>
</code></pre>
<p><a href="https://codesandbox.io/embed/container-presentational-1-p7xssh">فتح CodeSandbox</a></p>
<h2 id="دوال-التركيب-composables">دوال التركيب (Composables)</h2>
<blockquote>
<p>اقرأ أيضًا دليل <a href="/arabic-cs-library/book/patterns-dev/vue/composables">دوال التركيب (Composables)</a> لتتعمّق في فهم دوال التركيب.</p>
</blockquote>
<p>في حالات كثيرة، يمكن استبدال نمط الحاوية/العرضية بدوال التركيب (composables). فقد جعل تقديم دوال التركيب من السهل على المطوّرين إضافة حالة ذاتها <strong>دون الحاجة إلى مكوّن حاوية يوفّر تلك الحالة</strong>.</p>
<p>بدلًا من وضع منطق جلب البيانات داخل مكوّن <code>DogImagesContainer</code>، يمكننا إنشاء دالة تركيب تجلب الصور وتُعيد مصفوفة الكلاب.</p>
<pre><code class="language-javascript"><span class="hljs-keyword">import</span> { ref, onMounted } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;vue&quot;</span>;
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">useDogImages</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">const</span> dogs = <span class="hljs-title function_">ref</span>([]);
<span class="hljs-title function_">onMounted</span>(<span class="hljs-title function_">async</span> () =&gt; {
<span class="hljs-keyword">const</span> response = <span class="hljs-keyword">await</span> <span class="hljs-title function_">fetch</span>(
<span class="hljs-string">&quot;https://dog.ceo/api/breed/labrador/images/random/6&quot;</span>
);
<span class="hljs-keyword">const</span> { message } = <span class="hljs-keyword">await</span> response.<span class="hljs-title function_">json</span>();
dogs.<span class="hljs-property">value</span> = message;
});
<span class="hljs-keyword">return</span> { dogs };
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

باستخدام هذا الخطّاف، لم نعد بحاجة إلى مكوّن الحاوية \`</span><span class="hljs-title class_">DogImagesContainer</span><span class="hljs-string">\` المغلِّف لجلب البيانات وإرسالها إلى المكوّن العرضي \`</span><span class="hljs-title class_">DogImages</span><span class="hljs-string">\`. وبدلًا من ذلك، يمكننا استخدام هذا الخطّاف مباشرةً داخل مكوّننا العرضي \`</span><span class="hljs-title class_">DogImages</span><span class="hljs-string">\`!

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">img</span> <span class="hljs-attr">v-for</span>=<span class="hljs-string">&quot;(dog, index) in dogs&quot;</span> <span class="hljs-attr">:src</span>=<span class="hljs-string">&quot;dog&quot;</span> <span class="hljs-attr">:key</span>=<span class="hljs-string">&quot;index&quot;</span> <span class="hljs-attr">alt</span>=<span class="hljs-string">&quot;Dog&quot;</span> /&gt;</span></span>
&lt;/template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">setup</span>&gt;</span><span class="language-javascript">
<span class="hljs-keyword">import</span> useDogImages <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;../composables/useDogImages&quot;</span>;
<span class="hljs-comment">/* eslint-disable-next-line no-unused-vars */</span>
<span class="hljs-keyword">const</span> { dogs } = <span class="hljs-title function_">useDogImages</span>();
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

باستخدام الخطّاف \`</span><span class="hljs-title function_">useDogImages</span>()<span class="hljs-string">\`، فإننا ما زلنا نفصل منطق التطبيق عن العرض. فنحن نكتفي باستخدام البيانات المُعادة من الخطّاف \`</span>useDogImages<span class="hljs-string">\`، دون تعديل تلك البيانات داخل مكوّن \`</span><span class="hljs-title class_">DogImages</span><span class="hljs-string">\`.

ومع كل التغييرات التي أجريناها، يمكن تلخيص تطبيقنا على النحو التالي.

\`</span>useDogImages.<span class="hljs-property">js</span><span class="hljs-string">\`

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> { ref, onMounted } <span class="hljs-keyword">from</span> &amp;#x27;vue&amp;#x27;;

<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">useDogImages</span>(<span class="hljs-params"></span>) {
  <span class="hljs-keyword">const</span> dogs = <span class="hljs-title function_">ref</span>([]);

<span class="hljs-title function_">onMounted</span>(<span class="hljs-title function_">async</span> () =&gt; {
    <span class="hljs-keyword">const</span> response = <span class="hljs-keyword">await</span> <span class="hljs-title function_">fetch</span>(<span class="hljs-string">&quot;https://dog.ceo/api/breed/labrador/images/random/6&quot;</span>);
    <span class="hljs-keyword">const</span> { message } = <span class="hljs-keyword">await</span> response.<span class="hljs-title function_">json</span>();
    dogs.<span class="hljs-property">value</span> = message;
  });

<span class="hljs-keyword">return</span> { dogs };
}
</code></pre>
<p><a href="https://codesandbox.io/embed/container-presentational-2-7sllj7">فتح CodeSandbox</a></p>
<p>تجعل دوال التركيب فصل المنطق عن العرض داخل المكوّن سهلًا، تمامًا كما يفعل نمط الحاوية/العرضية. وهي توفر علينا الطبقة الإضافية التي كانت ضرورية لتغليف المكوّن العرضي داخل المكوّن الحاوية.</p>
<h2 id="مصادر-مفيدة">مصادر مفيدة</h2>
<ul>
<li><a href="/arabic-cs-library/book/patterns-dev/vue/composables">دوال التركيب في Vue | Patterns.dev</a></li>
</ul>
`,o={book:s,chapter:"vue",chapterTitle:a,slug:n,title:p,headings:l,html:t};export{s as book,e as chapter,a as chapterTitle,o as default,l as headings,t as html,n as slug,p as title};
