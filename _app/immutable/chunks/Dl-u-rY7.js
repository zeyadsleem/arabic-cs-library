const e="kinney",t="tailwind",i="Tailwind CSS",o="built-in-animations",n="الحركات المدمجة",r=[{depth:2,id:"core-transform-properties-خصائص-التحويل-الأساسية",text:"Core Transform Properties (خصائص التحويل الأساسية)"},{depth:3,id:"the-transform-property-الخاصية-transform",text:"The transform Property (الخاصية transform)"},{depth:3,id:"the-transform-origin-property-الخاصية-transform-origin",text:"The transform-origin Property (الخاصية transform-origin)"},{depth:3,id:"the-transform-style-property-الخاصية-transform-style",text:"The transform-style Property (الخاصية transform-style)"},{depth:3,id:"the-perspective-property-الخاصية-perspective",text:"The perspective Property (الخاصية perspective)"},{depth:3,id:"the-perspective-origin-property-الخاصية-perspective-origin",text:"The perspective-origin Property (الخاصية perspective-origin)"},{depth:2,id:"tailwinds-transform-utilities-أصناف-tailwind-المساعدة-للتحويل",text:"Tailwind’s Transform Utilities (أصناف Tailwind المساعِدة للتحويل)"},{depth:3,id:"enabling-transforms-تفعيل-التحويلات",text:"Enabling Transforms (تفعيل التحويلات)"},{depth:3,id:"translating-elements-إزاحة-العناصر",text:"Translating Elements (إزاحة العناصر)"},{depth:3,id:"rotating-elements-تدوير-العناصر",text:"Rotating Elements (تدوير العناصر)"},{depth:3,id:"scaling-elements-تحجيم-العناصر",text:"Scaling Elements (تحجيم العناصر)"},{depth:3,id:"skewing-elements-إمال-العناصر",text:"Skewing Elements (إمال العناصر)"},{depth:2,id:"setting-the-transform-origin-ضبط-نقطة-أصل-التحويل",text:"Setting the Transform Origin (ضبط نقطة أصل التحويل)"},{depth:2,id:"working-with-3d-transforms-العمل-مع-التحويلات-ثلاثية-الأبعاد",text:"Working with 3D Transforms (العمل مع التحويلات ثلاثية الأبعاد)"},{depth:2,id:"combining-transforms-دمج-التحويلات",text:"Combining Transforms (دمج التحويلات)"},{depth:2,id:"conditional-transforms-التحويلات-الشرطية",text:"Conditional Transforms (التحويلات الشرطية)"},{depth:3,id:"responsive-variants-مبدلات-الاستجابة",text:"Responsive Variants (مُبدّلات الاستجابة)"},{depth:3,id:"state-variants-مبدلات-الحالة",text:"State Variants (مُبدّلات الحالة)"},{depth:3,id:"other-variants-مبدلات-أخرى",text:"Other Variants (مُبدّلات أخرى)"},{depth:2,id:"customizing-transforms-تخصيص-التحويلات",text:"Customizing Transforms (تخصيص التحويلات)"},{depth:3,id:"customizing-theme-values-تخصيص-قيم-السمة",text:"Customizing Theme Values (تخصيص قيم السمة)"},{depth:3,id:"using-arbitrary-values-استخدام-القيم-التعسفية",text:"Using Arbitrary Values (استخدام القيم التعسّفية)"},{depth:3,id:"using-theme-variables-in-custom-css-استخدام-متغيرات-السمة-في-css-المخصص",text:"Using Theme Variables in Custom CSS (استخدام متغيّرات السمة في CSS المخصّص)"},{depth:2,id:"performance-optimization-تحسين-الأداء",text:"Performance Optimization (تحسين الأداء)"},{depth:2,id:"removing-transforms-إزالة-التحويلات",text:"Removing Transforms (إزالة التحويلات)"}],d=`<p>تضيف تحويلات CSS (الدوران، والتحجيم، والإمالة، والإزاحة) حضورًا بصريًا لواجهات المستخدم. ويوفّر Tailwind CSS <strong>utilities (أصنافًا مساعدة)</strong> لهذه الخصائص، فتسمح لك بتطبيقها مباشرةً داخل HTML.</p>
<h2 id="core-transform-properties-خصائص-التحويل-الأساسية"><bdi>Core Transform Properties </bdi>(خصائص التحويل الأساسية)</h2>
<p>فهم خصائص CSS هذه هو مفتاح استخدام التحويلات:</p>
<h3 id="the-transform-property-الخاصية-transform"><bdi>The <code>transform</code> Property </bdi>(الخاصية <code>transform</code>)</h3>
<p>تطبّق هذه الخاصية دوال التحويل (مثل <code>rotate()</code>، <code>scale()</code>). وتضبطها utilities الـ Tailwind، وغالبًا باستخدام متغيّرات CSS لدمج عدة تأثيرات.</p>
<h3 id="the-transform-origin-property-الخاصية-transform-origin"><bdi>The <code>transform-origin</code> Property </bdi>(الخاصية <code>transform-origin</code>)</h3>
<p>تنشأ التحويلات من مركز العنصر افتراضيًا. وتغيّر <code>transform-origin</code> هذه النقطة. ويوفّر Tailwind utilities للتحكّم فيها.</p>
<h3 id="the-transform-style-property-الخاصية-transform-style"><bdi>The <code>transform-style</code> Property </bdi>(الخاصية <code>transform-style</code>)</h3>
<p>في التحويلات ثلاثية الأبعاد، تحدّد <code>transform-style</code> على عنصر أب ما إذا كانت العناصر الفرعية في فضاء ثلاثي الأبعاد (<code>preserve-3d</code>) أم مسطّحة (<code>flat</code>). ويوفّر Tailwind utilities لذلك.</p>
<h3 id="the-perspective-property-الخاصية-perspective"><bdi>The <code>perspective</code> Property </bdi>(الخاصية <code>perspective</code>)</h3>
<p>للتأثيرات ثلاثية الأبعاد، تضبط <code>perspective</code> على عنصر أب منظورًا لعناصره الفرعية، فتؤثّر في العمق المُدرَك. ويملك Tailwind أصنافًا مساعِدة لذلك.</p>
<h3 id="the-perspective-origin-property-الخاصية-perspective-origin"><bdi>The <code>perspective-origin</code> Property </bdi>(الخاصية <code>perspective-origin</code>)</h3>
<p>تضبط <code>perspective-origin</code> نقطة التلاشي لتأثير <code>perspective</code>، وتكون في الوسط افتراضيًا. وتضبطها utilities الـ Tailwind.</p>
<h2 id="tailwinds-transform-utilities-أصناف-tailwind-المساعدة-للتحويل"><bdi>Tailwind’s Transform Utilities </bdi>(أصناف Tailwind المساعِدة للتحويل)</h2>
<p>يوفّر Tailwind utilities لمختلف عمليات التحويل، تُدمج كثيرًا باستخدام متغيّرات CSS.</p>
<h3 id="enabling-transforms-تفعيل-التحويلات"><bdi>Enabling Transforms </bdi>(تفعيل التحويلات)</h3>
<p>تطبيق أي utility تحويل (مثل <code>translate-x-*</code>، <code>rotate-*</code>) يضبط تلقائيًا متغيّرات CSS الضرورية والخاصية <code>transform</code>.</p>
<h3 id="translating-elements-إزاحة-العناصر"><bdi>Translating Elements </bdi>(إزاحة العناصر)</h3>
<p>الإزاحة تنقل عنصرًا على محور ما.</p>
<h4><bdi>2D Translation </bdi>(الإزاحة ثنائية الأبعاد)</h4>
<ul>
<li><code>translate-x-&lt;number&gt;</code>: حركة أفقية.</li>
<li><code>translate-y-&lt;number&gt;</code>: حركة رأسية.</li>
<li><code>translate-&lt;number&gt;</code>: حركة أفقية ورأسية متساوية.</li>
</ul>
<p>استخدم قيم مقياس المسافات (مثل <code>translate-4</code>)، أو نسبًا مئوية (مثل <code>translate-1/2</code>)، أو قيمًا سالبة (مثل <code>-translate-x-2</code>)، أو قيمًا مخصّصة (<code>translate-x-[10px]</code>).</p>
<h4><bdi>3D Translation </bdi>(الإزاحة ثلاثية الأبعاد)</h4>
<ul>
<li><code>translate-z-&lt;number&gt;</code>: تتحرّك على محور Z. وتحتاج عادةً إلى <code>transform-3d</code> على العنصر الأب.</li>
</ul>
<h3 id="rotating-elements-تدوير-العناصر"><bdi>Rotating Elements </bdi>(تدوير العناصر)</h3>
<p>الدوران يُدير عنصرًا.</p>
<h4><bdi>2D Rotation </bdi>(الدوران ثنائي الأبعاد)</h4>
<ul>
<li><code>rotate-&lt;number&gt;</code>: يدوّر في المستوى ثنائي الأبعاد (بالدرجات). والقيم السالبة تدوّر عكس عقارب الساعة (مثل <code>-rotate-45</code>). والقيم المخصّصة: <code>rotate-[10deg]</code>.</li>
</ul>
<h4><bdi>3D Rotation </bdi>(الدوران ثلاثي الأبعاد)</h4>
<ul>
<li><code>rotate-x-&lt;number&gt;</code>: يدور حول محور X.</li>
<li><code>rotate-y-&lt;number&gt;</code>: يدور حول محور Y.</li>
<li><code>rotate-z-&lt;number&gt;</code>: يدور حول محور Z.</li>
</ul>
<p>اجمعها لدورات ثلاثية الأبعاد معقّدة. والقيم المخصّصة: <code>rotate-x-[20deg]</code>.</p>
<h3 id="scaling-elements-تحجيم-العناصر"><bdi>Scaling Elements </bdi>(تحجيم العناصر)</h3>
<p>التحجيم يغيّر حجم العنصر.</p>
<h4><bdi>2D Scaling </bdi>(التحجيم ثنائي الأبعاد)</h4>
<ul>
<li><code>scale-x-&lt;number&gt;</code>: يحجّم أفقيًا.</li>
<li><code>scale-y-&lt;number&gt;</code>: يحجّم رأسيًا.</li>
<li><code>scale-&lt;number&gt;</code>: يحجّم بالتساوي.</li>
</ul>
<p>القيم نسب مئوية (مثل <code>scale-75</code> لـ 75%). والقيم السالبة تعكس (مثل <code>-scale-x-100</code>). والقيم المخصّصة: <code>scale-[1.5]</code>.</p>
<h4><bdi>3D Scaling </bdi>(التحجيم ثلاثي الأبعاد)</h4>
<ul>
<li><code>scale-z-&lt;number&gt;</code>: يحجّم على محور Z.</li>
</ul>
<h3 id="skewing-elements-إمال-العناصر"><bdi>Skewing Elements </bdi>(إمال العناصر)</h3>
<p>الإمالة تُميل عنصرًا.</p>
<ul>
<li><code>skew-x-&lt;number&gt;</code>: يميل أفقيًا.</li>
<li><code>skew-y-&lt;number&gt;</code>: يميل رأسيًا.</li>
<li><code>skew-&lt;number&gt;</code>: يميل على المحورين.</li>
</ul>
<p>القيم درجات (مثل <code>skew-6</code>). والقيم السالبة: <code>-skew-y-3</code>. والقيم المخصّصة: <code>skew-x-[10deg]</code>.</p>
<h2 id="setting-the-transform-origin-ضبط-نقطة-أصل-التحويل"><bdi>Setting the Transform Origin </bdi>(ضبط نقطة أصل التحويل)</h2>
<p>غيّر نقطة الأصل الافتراضية في الوسط باستخدام utilities الـ <code>origin-*</code>:</p>
<ul>
<li><code>origin-center</code>، <code>origin-top</code>، <code>origin-top-right</code>، <code>origin-right</code>، <code>origin-bottom-right</code>، <code>origin-bottom</code>، <code>origin-bottom-left</code>، <code>origin-left</code>، <code>origin-top-left</code>.</li>
</ul>
<p>القيم المخصّصة: <code>origin-[25%_75%]</code>.</p>
<h2 id="working-with-3d-transforms-العمل-مع-التحويلات-ثلاثية-الأبعاد"><bdi>Working with 3D Transforms </bdi>(العمل مع التحويلات ثلاثية الأبعاد)</h2>
<p>يدعم Tailwind التحويلات ثلاثية الأبعاد عبر utilities <code>transform-style</code> و<code>perspective</code> و<code>perspective-origin</code>، إضافةً إلى دوال التحويل ثلاثية الأبعاد.</p>
<ul>
<li><code>transform-3d</code>: يضبط <code>transform-style: preserve-3d;</code> على الأب من أجل العناصر الفرعية ثلاثية الأبعاد.</li>
<li><code>transform-flat</code>: يضبط <code>transform-style: flat;</code>.</li>
<li><code>perspective-&lt;value&gt;</code>: يضبط <code>perspective</code> على الأب (مثل <code>perspective-normal</code>، أو قيمة مخصّصة).</li>
<li><code>perspective-origin-&lt;position&gt;</code>: يضبط <code>perspective-origin</code> (مثل <code>perspective-origin-top</code>، أو قيمة مخصّصة).</li>
<li><code>translate-z-&lt;number&gt;</code>، <code>rotate-x-&lt;number&gt;</code>، <code>rotate-y-&lt;number&gt;</code>، <code>rotate-z-&lt;number&gt;</code>، <code>scale-z-&lt;number&gt;</code>: تحويلات ثلاثية الأبعاد بعينها.</li>
</ul>
<h2 id="combining-transforms-دمج-التحويلات"><bdi>Combining Transforms </bdi>(دمج التحويلات)</h2>
<p>اجمع utilities التحويل بسهولة (مثل <code>translate-x-4 rotate-45 scale-110</code>). ويستخدم Tailwind متغيّرات CSS (<code>--tw-translate-x</code>، <code>--tw-rotate</code>) بحيث تُطبَّق عدة تحويلات في الوقت نفسه.</p>
<h2 id="conditional-transforms-التحويلات-الشرطية"><bdi>Conditional Transforms </bdi>(التحويلات الشرطية)</h2>
<p>طَبِّق التحويلات بشكل شرطي عبر المُبدّلات.</p>
<h3 id="responsive-variants-مبدلات-الاستجابة"><bdi>Responsive Variants </bdi>(مُبدّلات الاستجابة)</h3>
<p>استخدم بادئات الاستجابة (<code>md:</code>، <code>lg:</code>) أو مُبدّلات استعلامات الحاوية (<code>@md:</code>) للتحويلات الخاصة بنقاط توقّف بعينها (مثل <code>md:rotate-90</code>).</p>
<h3 id="state-variants-مبدلات-الحالة"><bdi>State Variants </bdi>(مُبدّلات الحالة)</h3>
<p>استخدم مُبدّلات الحالة (<code>hover:</code>، <code>focus:</code>، <code>group-hover:</code>) للتحويلات المبنية على التفاعل (مثل <code>hover:scale-110</code>).</p>
<h3 id="other-variants-مبدلات-أخرى"><bdi>Other Variants </bdi>(مُبدّلات أخرى)</h3>
<p>طَبِّق التحويلات بحسب الوضع الداكن (<code>dark:</code>)، أو تفضيل الحركة (<code>motion-reduce:</code>)، أو سمات البيانات (<code>data-[state=active]:</code>).</p>
<h2 id="customizing-transforms-تخصيص-التحويلات"><bdi>Customizing Transforms </bdi>(تخصيص التحويلات)</h2>
<p>خصّص utilities التحويل في Tailwind 4 باستخدام التوجيه <code>@theme</code> داخل CSS.</p>
<h3 id="customizing-theme-values-تخصيص-قيم-السمة"><bdi>Customizing Theme Values </bdi>(تخصيص قيم السمة)</h3>
<p>عرّف قيمًا مخصّصة للدوران والتحجيم وغيرها في <code>@theme</code>.</p>
<pre><code class="language-css"><span class="hljs-keyword">@import</span> <span class="hljs-string">&#x27;tailwindcss&#x27;</span>;

<span class="hljs-keyword">@theme</span> {
  <span class="hljs-attr">--perspective-custom</span>: <span class="hljs-number">2000px</span>;
  <span class="hljs-attr">--transform-origin-fancy</span>: top left;
}
</code></pre>
<p>يتيح هذا utilities مثل <code>perspective-custom</code> و<code>origin-fancy</code>.
استخدم <code>@theme inline</code> للقيم التي تشير إلى متغيّرات أخرى.</p>
<h3 id="using-arbitrary-values-استخدام-القيم-التعسفية"><bdi>Using Arbitrary Values </bdi>(استخدام القيم التعسّفية)</h3>
<p>للقيم أحادية الاستخدام، استخدم الأقواس المربّعة: <code>rotate-[30deg]</code>، <code>scale-[1.7]</code>، <code>translate-y-[50px]</code>، <code>perspective-[100px]</code>، <code>origin-[25%_75%]</code>. وفي Tailwind 4، أشِر إلى متغيّرات CSS مثل <code>w-(--sidebar-width)</code>.</p>
<h3 id="using-theme-variables-in-custom-css-استخدام-متغيرات-السمة-في-css-المخصص"><bdi>Using Theme Variables in Custom CSS </bdi>(استخدام متغيّرات السمة في CSS المخصّص)</h3>
<p>تُتاح قيم السمة المخصّصة كمتغيّرات CSS (مثل <code>--perspective-custom</code>) لاستخدامها في CSS الخاص بك.</p>
<pre><code class="language-css"><span class="hljs-selector-class">.custom-element</span> {
  <span class="hljs-attribute">transform-origin</span>: <span class="hljs-built_in">var</span>(--transform-origin-fancy);
}
</code></pre>
<h2 id="performance-optimization-تحسين-الأداء"><bdi>Performance Optimization </bdi>(تحسين الأداء)</h2>
<p>أداء تحويلات CSS جيد عادةً. أمّا في المشكلات المحدّدة:</p>
<ul>
<li><code>transform-gpu</code>: قد يُجبر التسريع العتادي (<code>translateZ(0)</code>).</li>
<li><code>transform-cpu</code>: يرجع إلى التصيير على المعالج.</li>
</ul>
<p>استخدم هذه بحذر. ويمكن لـ<code>will-change-transform</code> أن يلتفت انتباه المتصفحات إلى التغييرات القادمة.</p>
<h2 id="removing-transforms-إزالة-التحويلات"><bdi>Removing Transforms </bdi>(إزالة التحويلات)</h2>
<p>استخدم <code>transform-none</code> لإزالة التحويلات، وهو أمر مفيد للتغييرات الاستجابة.</p>
<p>وإتقانك لـ utilities Tailwind المساعدة للتحويل يتيح لك تأثيرات بصرية ديناميكية مباشرةً داخل HTML.</p>
`,s={book:e,chapter:t,chapterTitle:i,slug:o,title:n,headings:r,html:d};export{e as book,t as chapter,i as chapterTitle,s as default,r as headings,d as html,o as slug,n as title};
