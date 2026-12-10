const s="kinney",e="tailwind",a="Tailwind CSS",n="flexbox-multi-directional-layouts",t="التخطيطات متعددة الاتجاهات",l=[{depth:2,id:"the-directionality-challenge-تحدي-الاتجاهية",text:"The directionality challenge (تحدّي الاتجاهية)"},{depth:2,id:"adopting-logical-properties-تبني-الخصائص-المنطقية",text:"Adopting logical properties (تبنّي الخصائص المنطقية)"},{depth:2,id:"directional-utilities-and-their-variants-أدوات-tailwind-الاتجاهية-ومتغيراتها",text:"Directional utilities and their variants (أدوات Tailwind الاتجاهية ومتغيّراتها)"},{depth:3,id:"directional-variants-ltr-and-rtl-المتغيرات-الاتجاهية-ltr-وrtl",text:"Directional variants: ltr: and rtl: (المتغيّرات الاتجاهية: ltr: وrtl:)"},{depth:3,id:"logical-property-utilities-أدوات-الخصائص-المنطقية",text:"Logical-property utilities (أدوات الخصائص المنطقية)"},{depth:3,id:"combining-with-flexbox-الدمج-مع-flexbox",text:"Combining with Flexbox (الدمج مع Flexbox)"},{depth:2,id:"responsive-and-container-aware-directionality-الاتجاهية-المتجاوبة-والمكيفة-بالحاوية",text:"Responsive and container-aware directionality (الاتجاهية المتجاوبة والمكيفة بالحاوية)"},{depth:2,id:"the-takeaway-الخلاصة",text:"The takeaway (الخلاصة)"}],d=`<p>تكييف التخطيطات مع اتجاهات نصّ متعدّدة (LTR وRTL) أمر بالغ الأهمية لتطبيقات الويب العالمية. وCSS التقليدية، بخصائصها المادية مثل <code>left</code> و<code>right</code>، تجعل هذا معقّدًا. أما Tailwind 4 فيستخدم خصائص CSS المنطقية الحديثة والمتغيّرات الاتجاهية لتخطيطات متعددة الاتجاهات أكثر بديهية. وبينما يرتّب Flexbox العناصر، يعتمد Tailwind في معالجة الاتجاهية على هذه <strong>logical properties (الخصائص المنطقية)</strong> والمتغيّرات، وهي قابلة للتطبيق داخل أي تخطيط، بما في ذلك Flexbox.</p>
<h2 id="the-directionality-challenge-تحدي-الاتجاهية"><bdi>The directionality challenge </bdi>(تحدّي الاتجاهية)</h2>
<p>خصائص CSS التقليدية مثل <code>margin-left</code> خصائص مادية. في LTR تضيف <code>margin-left</code> مسافة. أما في RTL فتحتاج إلى <code>margin-right</code> مع إعادة ضبط <code>margin-left</code>، مما يقود إلى شيفرة مكرّرة ومعقّدة.</p>
<h2 id="adopting-logical-properties-تبني-الخصائص-المنطقية"><bdi>Adopting logical properties </bdi>(تبنّي الخصائص المنطقية)</h2>
<p>تتكيّف خصائص CSS المنطقية الحديثة مع نمط الكتابة واتجاه النص. فبدلًا من <code>margin-left</code> و<code>margin-right</code>، استخدم <code>margin-inline-start</code> و<code>margin-inline-end</code>. و<code>margin-inline-start</code> هي حيث يبدأ المحتوى السطري (اليسار في LTR، واليمين في RTL)، و<code>margin-inline-end</code> هي حيث ينتهي. ومن الـ logical properties المشابهة <code>padding-inline-start</code> و<code>border-inline-end</code> و<code>float: inline-start</code> و<code>clear: inline-end</code>.</p>
<p>يستخدم Tailwind CSS هذه الـ logical properties في الأدوات التي تتكيّف تلقائيًا مع اتجاه النص.</p>
<h2 id="directional-utilities-and-their-variants-أدوات-tailwind-الاتجاهية-ومتغيراتها"><bdi>Directional utilities and their variants </bdi>(أدوات Tailwind الاتجاهية ومتغيّراتها)</h2>
<p>يدير Tailwind الاتجاهية عبر:</p>
<ol>
<li>متغيّرات محدّدة (<code>ltr:</code> و<code>rtl:</code>) للتنسيق الشرطي.</li>
<li>أدوات تقابل الـ logical properties.</li>
</ol>
<h3 id="directional-variants-ltr-and-rtl-المتغيرات-الاتجاهية-ltr-وrtl"><bdi>Directional variants: <code>ltr:</code> and <code>rtl:</code> </bdi>(المتغيّرات الاتجاهية: <code>ltr:</code> و<code>rtl:</code>)</h3>
<p>طبّق أي أداة بشكل مشروط بحسب اتجاه النص باستخدام متغيّري <code>ltr:</code> و<code>rtl:</code>، على نحو مشابه للمتغيّرات المتجاوبة (<code>md:</code>) أو متغيّرات الحالة (<code>hover:</code>).</p>
<p><em>المتغيّرات الاتجاهية: ltr: و rtl: — المثال 1 — <a href="https://stevekinney.com/generated/playgrounds/13ef50714bfcb92fa53b3665639210879e18b4651cfefcecf5eac148afc3b109.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">dir</span>=<span class="hljs-string">&quot;ltr&quot;</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mb-4 rounded-lg bg-gray-100 p-6&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;rounded-lg bg-blue-500 p-4 text-left text-white rtl:text-right&quot;</span>&gt;</span>Item 1<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>

<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">dir</span>=<span class="hljs-string">&quot;rtl&quot;</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;rounded-lg bg-gray-100 p-6&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;rounded-lg bg-green-500 p-4 text-left text-white rtl:text-right&quot;</span>&gt;</span>Item 2<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<p>تُطبَّق <code>text-left</code> افتراضيًا. وإذا كانت <code>dir=&quot;rtl&quot;</code> فإن <code>rtl:text-right</code> تتجاوزها.</p>
<h3 id="logical-property-utilities-أدوات-الخصائص-المنطقية"><bdi>Logical-property utilities </bdi>(أدوات الخصائص المنطقية)</h3>
<p>أدوات Tailwind المقابلة لخصائص CSS المنطقية تُنتج تلقائيًا الخاصية المادية الصحيحة بحسب اتجاه النص (غالبًا من خاصية <code>dir</code>).</p>
<p>الإقرانات الشائعة:</p>
<ul>
<li><strong>هامش سطري:</strong> <code>ms-*</code> (<code>margin-inline-start</code>)، و<code>me-*</code> (<code>margin-inline-end</code>). وتُقابل <code>mx-*</code> قيمة <code>margin-inline</code> (كلا الجانبين). و<code>ms-4</code> تعني <code>margin-left</code> في LTR و<code>margin-right</code> في RTL. و<code>me-4</code> تعني <code>margin-right</code> في LTR و<code>margin-left</code> في RTL.
<ul>
<li><code>ms-4</code>: <code>margin-left</code> في LTR، و<code>margin-right</code> في RTL.</li>
<li><code>me-4</code>: <code>margin-right</code> في LTR، و<code>margin-left</code> في RTL.</li>
</ul>
</li>
<li><strong>المسافة بين الأبناء:</strong> تستخدم أدوات <code>space-x-*</code> قِيَم <code>margin-inline-start</code> و<code>margin-inline-end</code> للمسافات الأفقية، فتتكيّف مع الاتجاه. و<code>space-x-reverse</code> تعكس ذلك.</li>
<li><strong>حشو سطري:</strong> <code>ps-*</code> (<code>padding-inline-start</code>)، و<code>pe-*</code> (<code>padding-inline-end</code>). وتُقابل <code>px-*</code> قيمة <code>padding-inline</code>. و<code>ps-4</code> تعني <code>padding-left</code> في LTR و<code>padding-right</code> في RTL. و<code>pe-4</code> تعني <code>padding-right</code> في LTR و<code>padding-left</code> في RTL.
<ul>
<li><code>ps-4</code>: <code>padding-left</code> في LTR، و<code>padding-right</code> في RTL.</li>
<li><code>pe-4</code>: <code>padding-right</code> في LTR، و<code>padding-left</code> في RTL.</li>
</ul>
</li>
<li><strong>float (التمرير):</strong> <code>float-start</code> (<code>float: inline-start</code>)، و<code>float-end</code> (<code>float: inline-end</code>).</li>
<li><strong>clear (التنظيف):</strong> <code>clear-start</code> (<code>clear: inline-start</code>)، و<code>clear-end</code> (<code>clear: inline-end</code>).</li>
<li><strong>محاذاة النص:</strong> <code>text-start</code> (<code>text-align: start</code>)، و<code>text-end</code> (<code>text-align: end</code>).</li>
<li><strong>انحناء الحواف:</strong> <code>rounded-s-*</code> و<code>rounded-e-*</code> وغيرها تستخدم الـ logical properties.</li>
<li><strong>عرض ولون ونمط الحدّ:</strong> تستخدم <code>border-s-*</code> و<code>border-e-*</code> و<code>divide-s-*</code> و<code>divide-e-*</code> الـ logical properties للحدود السطرية. وتستخدم <code>divide-x-*</code> أيضًا الـ logical properties. و<code>divide-x-reverse</code> تعكس الفواصل الأفقية.</li>
<li><strong>الإزاحة (التموضع):</strong> <code>start-*</code> (<code>inset-inline-start</code>)، و<code>end-*</code> (<code>inset-inline-end</code>) للعناصر الموضوعة. و<code>start-0</code> يضع العنصر عند حافة البداية (اليسار في LTR، واليمين في RTL). و<code>end-0</code> يضعه عند حافة النهاية (اليمين في LTR، واليسار في RTL).
<ul>
<li><code>start-0</code>: يضع العنصر عند حافة البداية (اليسار في LTR، واليمين في RTL).</li>
<li><code>end-0</code>: يضع العنصر عند حافة النهاية (اليمين في LTR، واليسار في RTL).</li>
</ul>
</li>
</ul>
<p>(أدوات الهامش والحشو الكتلية مثل <code>my-*</code> و<code>py-*</code> تقابل <code>margin-block</code> و<code>padding-block</code> على التوالي، وهي لا تتأثر عادةً باتجاه النص LTR/RTL بل بنمطي الكتابة العموديين.)</p>
<h3 id="combining-with-flexbox-الدمج-مع-flexbox"><bdi>Combining with Flexbox </bdi>(الدمج مع Flexbox)</h3>
<p>يتكيّف المحوران الأساسي والعرضي في Flexbox مع <code>flex-direction</code> واتجاه النص. فعند <code>flex-direction: row</code> (<code>flex-row</code>)، يكون المحور الأساسي من اليسار إلى اليمين في LTR، ومن اليمين إلى اليسار في RTL. و<code>justify-content: flex-start</code> تحاذي العناصر إلى بداية المحور الأساسي (اليسار في <code>flex-row</code> مع LTR، واليمين في <code>flex-row</code> مع RTL).</p>
<p>تعمل أدوات Flexbox الأساسية في Tailwind (<code>flex</code> و<code>flex-row</code> و<code>justify-start</code> وغيرها) ضمن هذا النموذج المتكيّف.</p>
<p>وللتجاوزات الاتجاهية المحدّدة داخل Flexbox التي لا تتناولها منطقية المحاور، استخدم متغيّرات <code>rtl:</code>/<code>ltr:</code> أو أدوات الـ logical properties.</p>
<p>مثال: تجاوز المحاذاة الافتراضية في RTL.</p>
<p><em>الدمج مع Flexbox — المثال 2 — <a href="https://stevekinney.com/generated/playgrounds/90bcad8b5d2ccf9c3ea03d0a87f06c9d844c4a8213516467e14478d501e7d3f5.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;flex justify-start gap-4 rounded-lg bg-gray-100 p-6 rtl:justify-end&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;rounded-lg bg-blue-500 p-4 text-white&quot;</span>&gt;</span>Item 1<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;rounded-lg bg-green-500 p-4 text-white&quot;</span>&gt;</span>Item 2<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<p>تُحاذى العناصر إلى <code>start</code> افتراضيًا. وفي RTL، تحاذيها <code>rtl:justify-end</code> إلى <code>end</code>.</p>
<p>مثال: محاذاة عنصر مفرد.</p>
<p><em>الدمج مع Flexbox — المثال 3 — <a href="https://stevekinney.com/generated/playgrounds/989f928757cc2f3c44a837144609724bd3a7f44609f50b95613d87d3becfee37.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;flex min-h-[200px] items-center gap-4 rounded-lg bg-gray-100 p-6&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;self-start rounded-lg bg-blue-500 p-4 text-white rtl:self-end&quot;</span>&gt;</span>Item 1<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;self-center rounded-lg bg-green-500 p-4 text-white&quot;</span>&gt;</span>Item 2<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;self-end rounded-lg bg-purple-500 p-4 text-white rtl:self-start&quot;</span>&gt;</span>Item 3<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<p>العنصر 1 هو <code>self-start</code> (وفي RTL: <code>self-end</code>). والعنصر 3 هو <code>self-end</code> (وفي RTL: <code>self-start</code>). والعنصر 2 هو <code>self-center</code>.</p>
<p>أدوات الـ logical properties مثل <code>ms-*</code> و<code>ps-*</code> مفيدة للمسافات المعتمدة على الاتجاه:</p>
<p><em>الدمج مع Flexbox — المثال 4 — <a href="https://stevekinney.com/generated/playgrounds/70a8de37c3cc878ac74898e0947be5be7ebbbb0c37dc6d9a8a2fd7cea1c1449e.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;flex items-center gap-2 rounded-lg bg-gray-100 p-4&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">svg</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;me-2 size-6 text-blue-500&quot;</span>&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">rect</span> <span class="hljs-attr">width</span>=<span class="hljs-string">&quot;24&quot;</span> <span class="hljs-attr">height</span>=<span class="hljs-string">&quot;24&quot;</span> <span class="hljs-attr">fill</span>=<span class="hljs-string">&quot;currentColor&quot;</span> /&gt;</span>
  <span class="hljs-tag">&lt;/<span class="hljs-name">svg</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">span</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;text-gray-800&quot;</span>&gt;</span>Button Text<span class="hljs-tag">&lt;/<span class="hljs-name">span</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<p>تضيف <code>me-2</code> هامشًا إلى جانب «النهاية» في الأيقونة (اليمين في LTR، واليسار في RTL)، فتُنشئ مسافة بين الأيقونة والنص. (أما <code>rtl:ms-2</code> في المثال الأصلي فقد كان للتجاوزات المحدّدة إن لم تكفِ <code>me-2</code>، لكن <code>me-*</code> غالبًا تكفي.)</p>
<h2 id="responsive-and-container-aware-directionality-الاتجاهية-المتجاوبة-والمكيفة-بالحاوية"><bdi>Responsive and container-aware directionality </bdi>(الاتجاهية المتجاوبة والمكيفة بالحاوية)</h2>
<p>تنسجم متغيّرات <code>rtl:</code>/<code>ltr:</code> وأدوات الـ logical properties مع المتغيّرات المتجاوبة (<code>sm:</code> و<code>md:</code>) ومتغيّرات استعلامات الحاوية (<code>@md:</code>).</p>
<p><em>الاتجاهية المتجاوبة والمكيفة بالحاوية — المثال 5 — <a href="https://stevekinney.com/generated/playgrounds/eef75105c67deb56989369c3ec51a6cbbece6fb9b42ac12c701e9a65e0407374.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span>
  <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;@container flex flex-col gap-4 rounded-lg bg-gray-100 p-6 @md:flex-row rtl:@md:flex-row-reverse&quot;</span>
&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span>
    <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;size-full min-h-[150px] rounded-lg bg-blue-500 p-4 pe-4 text-white @md:size-1/2 rtl:pe-0 rtl:@md:ps-4&quot;</span>
  &gt;</span>
    Left/Start Column
  <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span>
    <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;size-full min-h-[150px] rounded-lg bg-green-500 p-4 ps-4 text-white @md:size-1/2 rtl:ps-0 rtl:@md:pe-4&quot;</span>
  &gt;</span>
    Right/End Column
  <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<p>يكدّس هذا التخطيط الأعمدة افتراضيًا. وعند حجم الحاوية <code>@md</code> يتحوّل إلى صف (<code>@md:flex-row</code>). وفي RTL عند <code>@md</code> أو أكبر، ينعكس الصف (<code>rtl:@md:flex-row-reverse</code>). ويُعدَّل الحشو باستخدام الـ logical properties والمتغيّرات الاتجاهية.</p>
<h2 id="the-takeaway-الخلاصة"><bdi>The takeaway </bdi>(الخلاصة) <span class="content-anchor" id="conclusion"></span></h2>
<p>في تخطيطات Flexbox متعددة الاتجاهات، يعتمد Tailwind على خصائص CSS المنطقية (<code>ms-*</code> و<code>pe-*</code> وغيرها) ومتغيّرات <code>rtl:</code>/<code>ltr:</code>. وهذه تخلق تخطيطات تتكيّف مع اتجاه النص، فتُبسّط التدويل. ومع دمجها بالتصميم المتجاوب، تتيح واجهات مستخدم متكيّفة حقًا.</p>
`,c={book:s,chapter:e,chapterTitle:a,slug:n,title:t,headings:l,html:d};export{s as book,e as chapter,a as chapterTitle,c as default,l as headings,d as html,n as slug,t as title};
