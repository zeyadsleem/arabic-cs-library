const s="kinney",a="tailwind",n="Tailwind CSS",t="not-utility",l="المتغيّر not-*",p=[{depth:2,id:"basic-usage-الاستخدام-الأساسي",text:"Basic usage (الاستخدام الأساسي)"},{depth:2,id:"common-patterns-أنماط-شائعة",text:"Common patterns (أنماط شائعة)"},{depth:3,id:"interactive-button-states-حالات-الأزرار-التفاعلية",text:"Interactive button states (حالات الأزرار التفاعلية)"},{depth:3,id:"responsive-visibility-الظهور-المتجاوب",text:"Responsive visibility (الظهور المتجاوب)"},{depth:2,id:"advanced-combinations-تركيبات-متقدمة",text:"Advanced combinations (تركيبات متقدمة)"},{depth:3,id:"group-interactions-تفاعلات-المجموعة",text:"Group interactions (تفاعلات المجموعة)"},{depth:3,id:"styling-across-a-sibling-التنسيق-عبر-العنصر-الشقيق",text:"Styling across a sibling (التنسيق عبر العنصر الشقيق)"},{depth:3,id:"managing-compound-state-إدارة-حالة-مركبة",text:"Managing compound state (إدارة حالة مركّبة)"},{depth:2,id:"practical-examples-أمثلة-عملية",text:"Practical examples (أمثلة عملية)"},{depth:3,id:"form-field-validation-التحقق-من-حقل-النموذج",text:"Form-field validation (التحقق من حقل النموذج)"},{depth:3,id:"styling-a-dynamic-list-تنسيق-قائمة-ديناميكي",text:"Styling a dynamic list (تنسيق قائمة ديناميكي)"},{depth:3,id:"fallbacks-for-feature-detection-بدائل-احتياطية-لكشف-الميزات",text:"Fallbacks for feature detection (بدائل احتياطية لكشف الميزات)"},{depth:2,id:"the-benefits-الفوائد",text:"The benefits (الفوائد)"}],e=`<blockquote>
<p><strong>هذا جديد في Tailwind 4!</strong></p>
</blockquote>
<p>يطبّق المتغيّر <code>not-*</code> الأنماط عندما يكون شرط ما غير صحيح، ما يبسّط التنسيق الشرطي ويقلّل الحاجة إلى أنماط افتراضية تُستبدل لاحقًا.</p>
<h2 id="basic-usage-الاستخدام-الأساسي"><bdi>Basic usage </bdi>(الاستخدام الأساسي) <span class="content-anchor" id="basic-usage"></span></h2>
<p><em>الاستخدام الأساسي — المثال 1 — <a href="https://stevekinney.com/generated/playgrounds/a4f606cc7618aed49848e37bc5930d37614e3ec68bd5d29d029ed68ba520c9df.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-comment">&lt;!-- Subtle opacity when not hovered, full opacity on hover --&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">button</span>
  <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;rounded bg-blue-500 px-4 py-2 text-white transition-opacity duration-200 not-hover:opacity-80 hover:opacity-100&quot;</span>
&gt;</span>
  Hover me
<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span>

<span class="hljs-comment">&lt;!-- Muted border when not focused, accent border on focus --&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">input</span>
  <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;rounded-md border px-3 py-2 transition-colors not-focus:border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100&quot;</span>
  <span class="hljs-attr">placeholder</span>=<span class="hljs-string">&quot;Focus to see border change&quot;</span>
/&gt;</span>
</code></pre>
<h2 id="common-patterns-أنماط-شائعة"><bdi>Common patterns </bdi>(أنماط شائعة)</h2>
<h3 id="interactive-button-states-حالات-الأزرار-التفاعلية"><bdi>Interactive button states </bdi>(حالات الأزرار التفاعلية)</h3>
<p><em>حالات الأزرار التفاعلية — المثال 2 — <a href="https://stevekinney.com/generated/playgrounds/139231ac89b4095bb75b4b0cd00108c58fa4bc81cf7c3c255e981f1cf1729763.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-comment">&lt;!-- Button that&#x27;s interactive when enabled, muted when disabled --&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">button</span>
  <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;rounded-lg bg-blue-500 px-6 py-3 font-medium text-white transition-all not-disabled:cursor-pointer not-disabled:hover:bg-blue-600 not-disabled:active:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40&quot;</span>
  <span class="hljs-attr">disabled</span>
&gt;</span>
  Submit Form
<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span>
</code></pre>
<h3 id="responsive-visibility-الظهور-المتجاوب"><bdi>Responsive visibility </bdi>(الظهور المتجاوب)</h3>
<p><em>الظهور المتجاوب — المثال 3 — <a href="https://stevekinney.com/generated/playgrounds/bf72a456193f1f7bc9e00fb4fb08ae53fac3d34eaaa7658a14e2935a37bf776f.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-comment">&lt;!-- Hide on mobile when not expanded, always show on desktop --&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">nav</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;transition-all not-open:hidden not-open:md:block&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">ul</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;space-y-2&quot;</span>&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">li</span>&gt;</span><span class="hljs-tag">&lt;<span class="hljs-name">a</span> <span class="hljs-attr">href</span>=<span class="hljs-string">&quot;#&quot;</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;block rounded p-2 hover:bg-gray-100&quot;</span>&gt;</span>Home<span class="hljs-tag">&lt;/<span class="hljs-name">a</span>&gt;</span><span class="hljs-tag">&lt;/<span class="hljs-name">li</span>&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">li</span>&gt;</span><span class="hljs-tag">&lt;<span class="hljs-name">a</span> <span class="hljs-attr">href</span>=<span class="hljs-string">&quot;#&quot;</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;block rounded p-2 hover:bg-gray-100&quot;</span>&gt;</span>About<span class="hljs-tag">&lt;/<span class="hljs-name">a</span>&gt;</span><span class="hljs-tag">&lt;/<span class="hljs-name">li</span>&gt;</span>
  <span class="hljs-tag">&lt;/<span class="hljs-name">ul</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">nav</span>&gt;</span>
</code></pre>
<h2 id="advanced-combinations-تركيبات-متقدمة"><bdi>Advanced combinations </bdi>(تركيبات متقدمة)</h2>
<h3 id="group-interactions-تفاعلات-المجموعة"><bdi>Group interactions </bdi>(تفاعلات المجموعة)</h3>
<p><em>تفاعلات المجموعة — المثال 4 — <a href="https://stevekinney.com/generated/playgrounds/27fb4f2440da13c82b24955e95c2d13656505f847cd534b710349090398235d9.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-comment">&lt;!-- Card that dims its content when parent is not hovered --&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;group rounded-lg bg-white p-6 shadow-md transition-shadow hover:shadow-lg&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">h3</span>
    <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;group-not-hover:opacity-60 mb-2 text-xl font-bold transition-opacity group-hover:opacity-100&quot;</span>
  &gt;</span>
    Interactive Card
  <span class="hljs-tag">&lt;/<span class="hljs-name">h3</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;group-not-hover:opacity-50 text-gray-600 transition-opacity group-hover:opacity-100&quot;</span>&gt;</span>
    Hover the card to see the content brighten
  <span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<h3 id="styling-across-a-sibling-التنسيق-عبر-العنصر-الشقيق"><bdi>Styling across a sibling </bdi>(التنسيق عبر العنصر الشقيق)</h3>
<p><em>التنسيق عبر العنصر الشقيق — المثال 5 — <a href="https://stevekinney.com/generated/playgrounds/2d0c49b6ad1b94194244efca9f0e3dafa55494674655e7daf7546747579b6968.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-comment">&lt;!-- Toggle switch with dependent text styling --&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;flex items-center space-x-3&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">type</span>=<span class="hljs-string">&quot;checkbox&quot;</span> <span class="hljs-attr">id</span>=<span class="hljs-string">&quot;notifications&quot;</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;peer sr-only&quot;</span> /&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">label</span>
    <span class="hljs-attr">for</span>=<span class="hljs-string">&quot;notifications&quot;</span>
    <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;relative h-6 w-11 cursor-pointer rounded-full bg-gray-200 peer-checked:bg-blue-600 before:absolute before:top-0.5 before:left-0.5 before:h-5 before:w-5 before:rounded-full before:bg-white before:transition-transform peer-checked:before:translate-x-5&quot;</span>
  &gt;</span><span class="hljs-tag">&lt;/<span class="hljs-name">label</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">span</span>
    <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;font-medium transition-colors peer-not-checked:text-gray-500 peer-checked:text-blue-600&quot;</span>
  &gt;</span>
    Notifications enabled
  <span class="hljs-tag">&lt;/<span class="hljs-name">span</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<h3 id="managing-compound-state-إدارة-حالة-مركبة"><bdi>Managing compound state </bdi>(إدارة حالة مركّبة)</h3>
<p><em>إدارة حالة مركّبة — المثال 6 — <a href="https://stevekinney.com/generated/playgrounds/307cb8811b2c124520a4ec9acaadb49e39e543fc2c0c4fcd02163dd9ae1331d9.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-comment">&lt;!-- Input with dynamic validation feedback --&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;space-y-2&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">input</span>
    <span class="hljs-attr">type</span>=<span class="hljs-string">&quot;password&quot;</span>
    <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;w-full rounded-md border px-3 py-2 transition-colors not-has-[:valid]:border-red-300 not-has-[:valid]:focus:ring-red-100 has-[:valid]:border-green-300 has-[:valid]:focus:ring-green-100&quot;</span>
    <span class="hljs-attr">minlength</span>=<span class="hljs-string">&quot;8&quot;</span>
    <span class="hljs-attr">placeholder</span>=<span class="hljs-string">&quot;Enter password (min 8 characters)&quot;</span>
  /&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">p</span>
    <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;text-sm transition-colors not-has-[input:valid]:text-red-600 has-[input:valid]:text-green-600&quot;</span>
  &gt;</span>
    Password must be at least 8 characters long
  <span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<h2 id="practical-examples-أمثلة-عملية"><bdi>Practical examples </bdi>(أمثلة عملية)</h2>
<h3 id="form-field-validation-التحقق-من-حقل-النموذج"><bdi>Form-field validation </bdi>(التحقق من حقل النموذج)</h3>
<p><em>التحقق من حقل النموذج — المثال 7 — <a href="https://stevekinney.com/generated/playgrounds/c471aae4d87486f04334de2dab3246dbef33b6f3b5f0131ca4aaf3fa095fba0b.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-comment">&lt;!-- Email field with real-time validation --&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;space-y-2&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">label</span>
    <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;block font-medium transition-colors not-has-[:valid]:text-red-700 has-[:valid]:text-green-700&quot;</span>
  &gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">span</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mb-1 block&quot;</span>&gt;</span>Email Address<span class="hljs-tag">&lt;/<span class="hljs-name">span</span>&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">input</span>
      <span class="hljs-attr">type</span>=<span class="hljs-string">&quot;email&quot;</span>
      <span class="hljs-attr">required</span>
      <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;w-full rounded-md border px-3 py-2 transition-colors not-valid:border-red-300 valid:border-green-300 not-valid:focus:ring-red-100 valid:focus:ring-green-100&quot;</span>
      <span class="hljs-attr">placeholder</span>=<span class="hljs-string">&quot;your@email.com&quot;</span>
    /&gt;</span>
  <span class="hljs-tag">&lt;/<span class="hljs-name">label</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;text-sm text-red-600 not-has-[:valid]:block has-[:valid]:hidden&quot;</span>&gt;</span>
    Please enter a valid email address
  <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<h3 id="styling-a-dynamic-list-تنسيق-قائمة-ديناميكي"><bdi>Styling a dynamic list </bdi>(تنسيق قائمة ديناميكي)</h3>
<p><em>تنسيق قائمة ديناميكي — المثال 8 — <a href="https://stevekinney.com/generated/playgrounds/e9a7e4ad3277f9c7fc85eb45adb619de20bd649c87d2a9b68bae5e42b7b61ff6.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-comment">&lt;!-- List with smart borders and hover effects --&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">ul</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;divide-y divide-gray-200 rounded-lg bg-white shadow&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">li</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;transition-colors not-last:border-b not-last:border-gray-100 hover:bg-gray-50&quot;</span>&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">a</span> <span class="hljs-attr">href</span>=<span class="hljs-string">&quot;#&quot;</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;block px-6 py-4&quot;</span>&gt;</span>First item<span class="hljs-tag">&lt;/<span class="hljs-name">a</span>&gt;</span>
  <span class="hljs-tag">&lt;/<span class="hljs-name">li</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">li</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;transition-colors not-last:border-b not-last:border-gray-100 hover:bg-gray-50&quot;</span>&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">a</span> <span class="hljs-attr">href</span>=<span class="hljs-string">&quot;#&quot;</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;block px-6 py-4&quot;</span>&gt;</span>Second item<span class="hljs-tag">&lt;/<span class="hljs-name">a</span>&gt;</span>
  <span class="hljs-tag">&lt;/<span class="hljs-name">li</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">li</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;transition-colors hover:bg-gray-50&quot;</span>&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">a</span> <span class="hljs-attr">href</span>=<span class="hljs-string">&quot;#&quot;</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;block px-6 py-4&quot;</span>&gt;</span>Last item (no border)<span class="hljs-tag">&lt;/<span class="hljs-name">a</span>&gt;</span>
  <span class="hljs-tag">&lt;/<span class="hljs-name">li</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">ul</span>&gt;</span>
</code></pre>
<h3 id="fallbacks-for-feature-detection-بدائل-احتياطية-لكشف-الميزات"><bdi>Fallbacks for feature detection </bdi>(بدائل احتياطية لكشف الميزات)</h3>
<p><em>بدائل احتياطية لكشف الميزات — المثال 9 — <a href="https://stevekinney.com/generated/playgrounds/53db83af196cc0b72a214e95c7ecb1f153adde4ee10174ed394e83519966d917.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-comment">&lt;!-- Grid layout with flexbox fallback --&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">div</span>
  <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;p-6 not-supports-[display:grid]:flex not-supports-[display:grid]:flex-wrap not-supports-[display:grid]:gap-4 supports-[display:grid]:grid supports-[display:grid]:grid-cols-3 supports-[display:grid]:gap-6&quot;</span>
&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;rounded-lg bg-blue-100 p-4&quot;</span>&gt;</span>Item 1<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;rounded-lg bg-green-100 p-4&quot;</span>&gt;</span>Item 2<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;rounded-lg bg-purple-100 p-4&quot;</span>&gt;</span>Item 3<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>

<span class="hljs-comment">&lt;!-- Modern backdrop-blur with solid background fallback --&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">div</span>
  <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;rounded-lg p-6 shadow-lg not-supports-[backdrop-filter:blur(10px)]:border not-supports-[backdrop-filter:blur(10px)]:bg-white supports-[backdrop-filter:blur(10px)]:bg-white/80 supports-[backdrop-filter:blur(10px)]:backdrop-blur-lg&quot;</span>
&gt;</span>
  Content with smart background
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<h2 id="the-benefits-الفوائد"><bdi>The benefits </bdi>(الفوائد)</h2>
<ul>
<li><strong>منطق أنظف</strong>: عبّر عن الشروط السلبية مباشرة بدلًا من استبدال الأنماط الافتراضية</li>
<li><strong>أداء أفضل</strong>: تجنّب إعادة حسابات الأنماط غير الضرورية الناتجة عن الاستبدال</li>
<li><strong>قراءة محسّنة</strong>: يجعل نية التنسيق الشرطي واضحة فورًا</li>
<li><strong>توافق شامل</strong>: يعمل مع جميع متغيّرات Tailwind (hover، focus، group، peer، إلخ)</li>
<li><strong>مشكلات تخصيص أقل</strong>: اعتماد أقل على ترتيب التسلسل في الأنماط الشرطية</li>
</ul>
`,c={book:s,chapter:a,chapterTitle:n,slug:t,title:l,headings:p,html:e};export{s as book,a as chapter,n as chapterTitle,c as default,p as headings,e as html,t as slug,l as title};
