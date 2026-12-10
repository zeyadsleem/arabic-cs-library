const s="patterns-dev",c="vue",a="أنماط Vue",n="script-setup",l="إعداد السكربت",t=[],p=`<p>قبل أن نتعمق في صيغة \`\` الخاصة بإعداد السكربت (script setup) وما هي، لنراجع بسرعة مفهومين — <strong>المكوّنات أحادية الملف (single-file components)</strong> و<strong>Composition API</strong>.</p>
<p>في Vue، تساعد SFCs على ربط المنطق عن طريق تمكيننا من تحديد HTML/CSS وJS للمكوّن داخل ملف <strong><code>.vue</code></strong> واحد. يتكون المكوّن أحادي الملف من ثلاثة أجزاء:</p>
<pre><code class="language-javascript">&lt;template&gt;
&lt;!-- <span class="hljs-variable constant_">HTML</span> template goes here --&gt;
&lt;/template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span>&gt;</span><span class="language-javascript">
<span class="hljs-comment">// JavaScript logic goes here</span>
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span>
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">style</span>&gt;</span><span class="language-css">
<span class="hljs-comment">/* CSS styles go here */</span>
</span><span class="hljs-tag">&lt;/<span class="hljs-name">style</span>&gt;</span></span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

يحتوي \`</span><span class="hljs-string">\` على ترميز المكوّن بصيغة HTML خالصة، ويصدّر \`</span><span class="hljs-string">\` كائن المكوّن الذي يتكون من كل منطق JS داخله، ويحتوي \`</span><span class="hljs-string">\` على جميع أنماط المكوّن.

توفر Composition API دوال مستقلة تمثل القدرات الأساسية لـ Vue. تُستخدم هذه الدوال في المقام الأول داخل خيار \`</span><span class="hljs-title function_">setup</span>()<span class="hljs-string">\` واحد، الذي يعمل كنقطة دخول لاستخدام Composition API.

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;!-- <span class="hljs-title class_">Template</span> --&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span>&gt;</span><span class="language-javascript">
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> {
<span class="hljs-attr">name</span>: <span class="hljs-string">&quot;MyComponent&quot;</span>,
<span class="hljs-title function_">setup</span>(<span class="hljs-params"></span>) {
<span class="hljs-comment">// the setup function</span>
},
};
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span>
&lt;!-- <span class="hljs-title class_">Styles</span> --&gt;<span class="hljs-string">\`\`</span><span class="hljs-string">\`

&gt; تأكد من قراءة دليل [الدوال القابلة للتركيب (composables)](/book/patterns-dev/vue/composables) للاطلاع بمزيد من التفصيل على المزايا التي توفرها Composition API مقارنة بصيغة Options API التقليدية.

## \`</span><span class="hljs-string">\` — إعداد السكربت (script setup)

\`</span><span class="hljs-string">\` هو اختصار نحوي في وقت الترجمة يتيح صيغة أكثر إيجازًا وكفاءة عند تعريف خيارات Vue باستخدام Composition API. ووفقًا لتوثيق Vue، فإن هذه هي الصيغة الموصى بها إذا [استخدمتَ SFCs وComposition API معًا](https://vuejs.org/api/sfc-script-setup.html).

باستخدام كتلة \`</span><span class="hljs-string">\`، يمكننا ضغط منطق المكوّن في كتلة واحدة، مما يلغي الحاجة إلى دالة \`</span><span class="hljs-title function_">setup</span>()<span class="hljs-string">\` صريحة. لاستخدام صيغة \`</span><span class="hljs-string">\`، يكفي أن نضيف السمة \`</span>setup<span class="hljs-string">\` إلى كتلة \`</span><span class="hljs-string">\`.

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;script setup&gt;
<span class="hljs-comment">// ...</span>
&lt;/script&gt;<span class="hljs-string">\`\`</span><span class="hljs-string">\`

لنتستكشف بعض الاختلافات الرئيسية في الصيغة التي توفرها \`</span><span class="hljs-string">\`.

### لا توجد عبارة return

مع صيغة \`</span><span class="hljs-string">\`، لم نعد بحاجة إلى تعريف عبارة \`</span><span class="hljs-keyword">return</span><span class="hljs-string">\` في نهاية الكتلة. فالارتباطات المعلنة في المستوى الأعلى (الدوال والمتغيرات والاستيرادات وما إلى ذلك) تكون متاحة ويمكن استخدامها مباشرةً في القالب.

#### قبل

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">p</span>&gt;</span>Count: {{ count }}<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">p</span>&gt;</span>Username: {{ state.username }}<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">button</span> @<span class="hljs-attr">click</span>=<span class="hljs-string">&quot;increment&quot;</span>&gt;</span>Increment Count<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span>
&lt;/template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span>&gt;</span><span class="language-javascript">
<span class="hljs-keyword">import</span> { ref, reactive, onMounted } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;vue&quot;</span>;
<span class="hljs-title function_">setup</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">const</span> count = <span class="hljs-title function_">ref</span>(<span class="hljs-number">0</span>);
<span class="hljs-keyword">const</span> state = <span class="hljs-title function_">reactive</span>({<span class="hljs-attr">username</span>: <span class="hljs-string">&quot;John&quot;</span>});
<span class="hljs-keyword">const</span> <span class="hljs-title function_">increment</span> = (<span class="hljs-params"></span>) =&gt; {
count.<span class="hljs-property">value</span>++;
};
<span class="hljs-title function_">onMounted</span>(<span class="hljs-function">() =&gt;</span> {
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-string">&quot;Component mounted&quot;</span>);
});
<span class="hljs-keyword">return</span> {
count,
state,
increment
};
},
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

#### بعد

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">p</span>&gt;</span>Count: {{ count }}<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">p</span>&gt;</span>Username: {{ state.username }}<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">button</span> @<span class="hljs-attr">click</span>=<span class="hljs-string">&quot;increment&quot;</span>&gt;</span>Increment Count<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span>
&lt;/template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">setup</span>&gt;</span><span class="language-javascript">
<span class="hljs-keyword">import</span> { ref, reactive, onMounted } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;vue&quot;</span>;
<span class="hljs-keyword">const</span> count = <span class="hljs-title function_">ref</span>(<span class="hljs-number">0</span>);
<span class="hljs-keyword">const</span> state = <span class="hljs-title function_">reactive</span>({ <span class="hljs-attr">username</span>: <span class="hljs-string">&quot;John&quot;</span> });
<span class="hljs-keyword">const</span> <span class="hljs-title function_">increment</span> = (<span class="hljs-params"></span>) =&gt; {
count.<span class="hljs-property">value</span>++;
};
<span class="hljs-title function_">onMounted</span>(<span class="hljs-function">() =&gt;</span> {
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-string">&quot;Component mounted&quot;</span>);
});
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

### لا توجد مكوّنات مسجلة محليًا

يتم التعرف على استيرادات المكوّنات وحلّها تلقائيًا داخل كتلة \`</span><span class="hljs-string">\` من دون الحاجة إلى تعريف المكوّن صراحةً ضمن خيار \`</span>components<span class="hljs-string">\`.

#### قبل

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">ButtonComponent</span> /&gt;</span></span>
&lt;/template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span>&gt;</span><span class="language-javascript">
<span class="hljs-keyword">import</span> <span class="hljs-title class_">ButtonComponent</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;./components/ButtonComponent.vue&quot;</span>;
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> {
<span class="hljs-title function_">setup</span>(<span class="hljs-params"></span>) {
<span class="hljs-comment">// the setup function</span>
},
<span class="hljs-attr">components</span>: {
<span class="hljs-title class_">ButtonComponent</span>,
},
};
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

#### بعد

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">ButtonComponent</span> /&gt;</span></span>
&lt;/template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">setup</span>&gt;</span><span class="language-javascript">
<span class="hljs-keyword">import</span> { <span class="hljs-title class_">ButtonComponent</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;./components/Button&quot;</span>;
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

### \`</span><span class="hljs-title function_">defineProps</span>()<span class="hljs-string">\`

يمكن الوصول إلى الخصائص (\`</span>props<span class="hljs-string">\`) مباشرةً داخل كتلة \`</span><span class="hljs-string">\` باستخدام دالة \`</span><span class="hljs-title function_">defineProps</span>()<span class="hljs-string">\`.

#### قبل

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span>&gt;</span>{{ buttonText }}<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span>
&lt;/template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span>&gt;</span><span class="language-javascript">
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> {
<span class="hljs-attr">props</span>: {
<span class="hljs-attr">buttonText</span>: <span class="hljs-title class_">String</span>,
},
};
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

#### بعد

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span>&gt;</span>{{ buttonText }}<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span>
&lt;/template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">setup</span>&gt;</span><span class="language-javascript">
<span class="hljs-keyword">const</span> { buttonText } = <span class="hljs-title function_">defineProps</span>({
<span class="hljs-attr">buttonText</span>: <span class="hljs-title class_">String</span>,
});
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

تتيح \`</span><span class="hljs-title function_">defineProps</span>()<span class="hljs-string">\` أيضًا الإعلان عن شكل الخصائص باستخدام TypeScript خالصًا.

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span>&gt;</span>{{ buttonText }}<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span>
&lt;/template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">setup</span> <span class="hljs-attr">lang</span>=<span class="hljs-string">&quot;ts&quot;</span>&gt;</span><span class="language-javascript">
<span class="hljs-keyword">const</span> { buttonText } = defineProps&lt;{ <span class="hljs-attr">buttonText</span>: string }&gt;();
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

لتقديم قيم افتراضية للخصائص في الإعلان الذي يعتمد على النوع فقط أعلاه، يمكننا استخدام ماكرو المُجمِّع \`</span><span class="hljs-title function_">withDefaults</span>()<span class="hljs-string">\` لتحقيق ذلك.

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span>&gt;</span>{{ buttonText }}<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span>
&lt;/template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">setup</span> <span class="hljs-attr">lang</span>=<span class="hljs-string">&quot;ts&quot;</span>&gt;</span><span class="language-javascript">
<span class="hljs-keyword">const</span> { buttonText } = <span class="hljs-title function_">withDefaults</span>(defineProps&lt;{ <span class="hljs-attr">buttonText</span>: string }&gt;(), {
<span class="hljs-attr">buttonText</span>: <span class="hljs-string">&quot;Initial button text&quot;</span>,
});
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

\`</span>defineProps<span class="hljs-string">\` متاح فقط في \`</span><span class="hljs-string">\` ويمكن استخدامه من دون الحاجة إلى استيراده.

### \`</span><span class="hljs-title function_">defineEmits</span>()<span class="hljs-string">\`

مثل الخصائص، يمكن إحداث (emit) الأحداث المخصصة مباشرةً داخل كتلة \`</span><span class="hljs-string">\` باستخدام دالة \`</span><span class="hljs-title function_">defineEmits</span>()<span class="hljs-string">\` في المكوّن.

#### قبل

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span> @<span class="hljs-attr">click</span>=<span class="hljs-string">&quot;closeButton&quot;</span>&gt;</span>Button Text<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span>
&lt;/template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span>&gt;</span><span class="language-javascript">
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> {
<span class="hljs-attr">emits</span>: [<span class="hljs-string">&quot;close&quot;</span>],
<span class="hljs-title function_">setup</span>(<span class="hljs-params">props, { emit }</span>) {
<span class="hljs-keyword">const</span> <span class="hljs-title function_">closeButton</span> = (<span class="hljs-params"></span>) =&gt; <span class="hljs-title function_">emit</span>(<span class="hljs-string">&quot;close&quot;</span>);
<span class="hljs-keyword">return</span> {
closeButton,
};
},
};
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

#### بعد

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span> @<span class="hljs-attr">click</span>=<span class="hljs-string">&quot;closeButton&quot;</span>&gt;</span>Button Text<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span>
&lt;/template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">setup</span>&gt;</span><span class="language-javascript">
<span class="hljs-keyword">const</span> emit = <span class="hljs-title function_">defineEmits</span>([<span class="hljs-string">&quot;close&quot;</span>]);
<span class="hljs-keyword">const</span> <span class="hljs-title function_">closeButton</span> = (<span class="hljs-params"></span>) =&gt; <span class="hljs-title function_">emit</span>(<span class="hljs-string">&quot;close&quot;</span>);
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

مثل \`</span>defineProps<span class="hljs-string">\`، فإن \`</span>defineEmits<span class="hljs-string">\` كلمة خاصة متاحة فقط في \`</span><span class="hljs-string">\` ويمكن استخدامها أيضًا من دون الحاجة إلى استيرادها. كما تتيح لنا تمرير الأنواع مباشرةً عند العمل ضمن إعداد TypeScript.

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span> @<span class="hljs-attr">click</span>=<span class="hljs-string">&quot;closeButton&quot;</span>&gt;</span>Button Text<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span>
&lt;/template&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">setup</span> <span class="hljs-attr">lang</span>=<span class="hljs-string">&quot;ts&quot;</span>&gt;</span><span class="language-javascript">
<span class="hljs-keyword">const</span> emit = defineEmits&lt;{ (<span class="hljs-attr">e</span>: <span class="hljs-string">&quot;close&quot;</span>): <span class="hljs-keyword">void</span> }&gt;([<span class="hljs-string">&quot;close&quot;</span>]);
<span class="hljs-keyword">const</span> <span class="hljs-title function_">closeButton</span> = (<span class="hljs-params"></span>) =&gt; <span class="hljs-title function_">emit</span>(<span class="hljs-string">&quot;close&quot;</span>);
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

## \`</span><span class="hljs-string">\` مقابل \`</span><span class="hljs-title function_">setup</span>()<span class="hljs-string">\`

في المكوّنات الأكبر التي تحتوي على عدد كبير من الخيارات المُعادة ومكوّنات فرعية مسجلة محليًا، تساعد صيغة \`</span><span class="hljs-string">\` على إزالة الكثير من شيفرة التكرار، مما يؤدي إلى تعريفات أنظف وأكثر تركيزًا للمكوّنات، ويساعد لاحقًا على جعل الشيفرة أكثر قابلية للقراءة والصيانة.

![مخطط يوضّح استخدام script setup](/images/patterns-dev/vue-script-setup-0-script_setup_breakdown.webp)

إلى جانب تقليل شيفرة التكرار، توفر صيغة \`</span><span class="hljs-string">\` أيضًا أداءً (performance) أفضل وقت التشغيل، وأداءً أفضل لاستنتاج الأنواع في IDE، والقدرة على إعلان شكل الخصائص والأحداث المُحدَّثة باستخدام TypeScript.

للاطلاع على القائمة الكاملة للتغييرات التي يجب وضعها في الاعتبار عند العمل مع صيغة \`</span><span class="hljs-string">\`، راجع توثيق Vue الرسمي أدناه.

## موارد مفيدة

- [\`</span><span class="hljs-string">\` — إعداد السكربت (script setup) | توثيق Vue](https://vuejs.org/api/sfc-script-setup.html)
</span></code></pre>
`,e={book:s,chapter:"vue",chapterTitle:a,slug:n,title:l,headings:t,html:p};export{s as book,c as chapter,a as chapterTitle,e as default,t as headings,p as html,n as slug,l as title};
