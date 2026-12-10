const s="kinney",a="tailwind",n="Tailwind CSS",t="container-queries",l="استعلامات الحاويات",p=[{depth:2,id:"container-vs-viewport-queries-استعلامات-الحاوية-مقابل-استعلامات-إطار-العرض",text:"Container Vs Viewport Queries (استعلامات الحاوية مقابل استعلامات إطار العرض)"},{depth:2,id:"basic-usage-الاستخدام-الأساسي",text:"Basic Usage (الاستخدام الأساسي)"},{depth:2,id:"container-breakpoints-نقاط-توقف-الحاويات",text:"Container Breakpoints (نقاط توقف الحاويات)"},{depth:2,id:"common-patterns-أنماط-شائعة",text:"Common Patterns (أنماط شائعة)"},{depth:3,id:"card-component-مكون-البطاقة",text:"Card Component (مكوّن البطاقة)"},{depth:3,id:"sidebar-layout-تخطيط-الشريط-الجانبي",text:"Sidebar Layout (تخطيط الشريط الجانبي)"},{depth:2,id:"named-containers-الحاويات-المسماة",text:"Named Containers (الحاويات المسمّاة)"},{depth:2,id:"container-query-ranges-نطاقات-استعلامات-الحاوية",text:"Container Query Ranges (نطاقات استعلامات الحاوية)"},{depth:3,id:"maximum-width-الحد-الأقصى-للعرض",text:"Maximum Width (الحد الأقصى للعرض)"},{depth:3,id:"specific-ranges-نطاقات-محددة",text:"Specific Ranges (نطاقات محدّدة)"},{depth:2,id:"arbitrary-container-sizes-أحجام-حاويات-عشوائية",text:"Arbitrary Container Sizes (أحجام حاويات عشوائية)"},{depth:2,id:"container-types-أنواع-الحاويات",text:"Container Types (أنواع الحاويات)"},{depth:2,id:"container-units-وحدات-الحاوية",text:"Container Units (وحدات الحاوية)"},{depth:2,id:"customizing-container-sizes-تخصيص-أحجام-الحاويات",text:"Customizing Container Sizes (تخصيص أحجام الحاويات)"},{depth:2,id:"real-world-example-مثال-من-العالم-الحقيقي",text:"Real-World Example (مثال من العالم الحقيقي)"},{depth:2,id:"best-practices-أفضل-الممارسات",text:"Best Practices (أفضل الممارسات)"}],c=`<p>تتيح لك <strong>container queries (استعلامات الحاويات)</strong> تنسيق العناصر بحسب حجم العنصر الأم لا بحسب إطار العرض. وهي مثالية للـ <strong>components (المكوّنات)</strong> القابلة لإعادة الاستخدام.</p>
<h2 id="container-vs-viewport-queries-استعلامات-الحاوية-مقابل-استعلامات-إطار-العرض"><bdi>Container Vs Viewport Queries </bdi>(استعلامات الحاوية مقابل استعلامات إطار العرض)</h2>
<table>
<thead>
<tr>
<th>النوع</th>
<th>معيار القياس</th>
<th>حالة الاستخدام</th>
</tr>
</thead>
<tbody>
<tr>
<td>viewport (<code>md:</code>)</td>
<td>نافذة المتصفح</td>
<td>layouts الصفحات</td>
</tr>
<tr>
<td>container (<code>@md:</code>)</td>
<td>العنصر الأم</td>
<td>components</td>
</tr>
</tbody>
</table>
<h2 id="basic-usage-الاستخدام-الأساسي"><bdi>Basic Usage </bdi>(الاستخدام الأساسي) <span class="content-anchor" id="basic-usage"></span></h2>
<p>ضع علامة على العنصر الأم كـ container، ونسّق أبناءه بحسب حجمها:</p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;@container&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">article</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;flex flex-col @sm:flex-row @lg:grid @lg:grid-cols-3&quot;</span>&gt;</span>
    <span class="hljs-comment">&lt;!-- Adapts to container width --&gt;</span>
  <span class="hljs-tag">&lt;/<span class="hljs-name">article</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<h2 id="container-breakpoints-نقاط-توقف-الحاويات"><bdi>Container Breakpoints </bdi>(نقاط توقف الحاويات)</h2>
<p>الأحجام الافتراضية تطابق viewport breakpoints:</p>
<ul>
<li><code>@sm</code>: حاوية بعرض 640px</li>
<li><code>@md</code>: حاوية بعرض 768px</li>
<li><code>@lg</code>: حاوية بعرض 1024px</li>
<li><code>@xl</code>: حاوية بعرض 1280px</li>
<li><code>@2xl</code>: حاوية بعرض 1536px</li>
</ul>
<h2 id="common-patterns-أنماط-شائعة"><bdi>Common Patterns </bdi>(أنماط شائعة)</h2>
<h3 id="card-component-مكون-البطاقة"><bdi>Card Component </bdi>(مكوّن البطاقة)</h3>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;@container&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;p-4 @sm:p-6 @md:p-8&quot;</span>&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">h3</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;text-lg @sm:text-xl @lg:text-2xl&quot;</span>&gt;</span>Responsive heading<span class="hljs-tag">&lt;/<span class="hljs-name">h3</span>&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mt-2 grid gap-4 @sm:mt-4 @md:grid-cols-2&quot;</span>&gt;</span>
      <span class="hljs-comment">&lt;!-- Content --&gt;</span>
    <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
  <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<h3 id="sidebar-layout-تخطيط-الشريط-الجانبي"><bdi>Sidebar Layout </bdi>(تخطيط الشريط الجانبي)</h3>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">aside</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;@container&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">nav</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;flex flex-wrap gap-2 @sm:flex-col @sm:gap-1&quot;</span>&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">a</span> <span class="hljs-attr">href</span>=<span class="hljs-string">&quot;#&quot;</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;@sm:py-2&quot;</span>&gt;</span>Link<span class="hljs-tag">&lt;/<span class="hljs-name">a</span>&gt;</span>
  <span class="hljs-tag">&lt;/<span class="hljs-name">nav</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">aside</span>&gt;</span>
</code></pre>
<h2 id="named-containers-الحاويات-المسماة"><bdi>Named Containers </bdi>(الحاويات المسمّاة)</h2>
<p>استهدف containers محدّدة في الـ layouts المتداخلة:</p>
<pre><code class="language-html"><span class="hljs-comment">&lt;!-- Main content area --&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">main</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;@container/main&quot;</span>&gt;</span>
  <span class="hljs-comment">&lt;!-- Sidebar --&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">aside</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;@container/sidebar&quot;</span>&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">nav</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;@sm/sidebar:block&quot;</span>&gt;</span>
      <span class="hljs-comment">&lt;!-- Responds to sidebar width --&gt;</span>
    <span class="hljs-tag">&lt;/<span class="hljs-name">nav</span>&gt;</span>
  <span class="hljs-tag">&lt;/<span class="hljs-name">aside</span>&gt;</span>

  <span class="hljs-comment">&lt;!-- Article --&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">article</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;@lg/main:prose-lg&quot;</span>&gt;</span>
    <span class="hljs-comment">&lt;!-- Responds to main width --&gt;</span>
  <span class="hljs-tag">&lt;/<span class="hljs-name">article</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">main</span>&gt;</span>
</code></pre>
<h2 id="container-query-ranges-نطاقات-استعلامات-الحاوية"><bdi>Container Query Ranges </bdi>(نطاقات استعلامات الحاوية)</h2>
<h3 id="maximum-width-الحد-الأقصى-للعرض"><bdi>Maximum Width </bdi>(الحد الأقصى للعرض)</h3>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;@container&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;@max-md:hidden&quot;</span>&gt;</span>Hidden in small containers<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<h3 id="specific-ranges-نطاقات-محددة"><bdi>Specific Ranges </bdi>(نطاقات محدّدة)</h3>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;@container&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;@sm:@max-lg:bg-blue-100&quot;</span>&gt;</span>Blue only in medium containers<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<h2 id="arbitrary-container-sizes-أحجام-حاويات-عشوائية"><bdi>Arbitrary Container Sizes </bdi>(أحجام حاويات عشوائية)</h2>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;@container&quot;</span>&gt;</span>
  <span class="hljs-comment">&lt;!-- Custom breakpoint --&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;@min-[400px]:flex&quot;</span>&gt;</span>Flex at 400px container width<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>

  <span class="hljs-comment">&lt;!-- Custom range --&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;@min-[300px]:@max-[500px]:bg-gray-100&quot;</span>&gt;</span>Gray between 300-500px<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<h2 id="container-types-أنواع-الحاويات"><bdi>Container Types </bdi>(أنواع الحاويات)</h2>
<p>تحكّم في البُعد الذي يُستعلم عنه:</p>
<pre><code class="language-html"><span class="hljs-comment">&lt;!-- Default: inline-size (width) --&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;@container&quot;</span>&gt;</span>...<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>

<span class="hljs-comment">&lt;!-- Query height --&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;@container/size&quot;</span>&gt;</span>...<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<h2 id="container-units-وحدات-الحاوية"><bdi>Container Units </bdi>(وحدات الحاوية)</h2>
<p>اضبط أحجام العناصر نسبةً إلى الحاوية:</p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;@container&quot;</span>&gt;</span>
  <span class="hljs-comment">&lt;!-- 50% of container width --&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;w-[50cqw]&quot;</span>&gt;</span>...<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>

  <span class="hljs-comment">&lt;!-- Font size based on container --&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">h2</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;text-[5cqw]&quot;</span>&gt;</span>Scales with container<span class="hljs-tag">&lt;/<span class="hljs-name">h2</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<p>الوحدات المتاحة:</p>
<ul>
<li><code>cqw</code> — 1% من عرض الحاوية</li>
<li><code>cqh</code> — 1% من ارتفاع الحاوية</li>
<li><code>cqi</code> — 1% من حجم الحاوية الأفقي</li>
<li><code>cqb</code> — 1% من حجم الحاوية العمودي</li>
<li><code>cqmin</code> — 1% من أصغر بُعد في الحاوية</li>
<li><code>cqmax</code> — 1% من أكبر بُعد في الحاوية</li>
</ul>
<h2 id="customizing-container-sizes-تخصيص-أحجام-الحاويات"><bdi>Customizing Container Sizes </bdi>(تخصيص أحجام الحاويات)</h2>
<pre><code class="language-css"><span class="hljs-keyword">@import</span> <span class="hljs-string">&#x27;tailwindcss&#x27;</span>;

<span class="hljs-keyword">@theme</span> {
  <span class="hljs-comment">/* Add custom sizes */</span>
  <span class="hljs-attr">--container-xs</span>: <span class="hljs-number">320px</span>;
  <span class="hljs-attr">--container-3xl</span>: <span class="hljs-number">1600px</span>;

  <span class="hljs-comment">/* Override defaults */</span>
  <span class="hljs-attr">--container-sm</span>: <span class="hljs-number">600px</span>;
}
</code></pre>
<h2 id="real-world-example-مثال-من-العالم-الحقيقي"><bdi>Real-World Example </bdi>(مثال من العالم الحقيقي)</h2>
<p>بطاقة منتج تعمل في كل مكان:</p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;@container&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;flex flex-col gap-4 p-4 @sm:flex-row&quot;</span>&gt;</span>
    <span class="hljs-comment">&lt;!-- Image --&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">img</span> <span class="hljs-attr">src</span>=<span class="hljs-string">&quot;...&quot;</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;w-full rounded @sm:w-32 @md:w-48&quot;</span> /&gt;</span>

    <span class="hljs-comment">&lt;!-- Content --&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;flex-1&quot;</span>&gt;</span>
      <span class="hljs-tag">&lt;<span class="hljs-name">h3</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;text-lg font-semibold @md:text-xl&quot;</span>&gt;</span>Product Name<span class="hljs-tag">&lt;/<span class="hljs-name">h3</span>&gt;</span>
      <span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mt-1 text-sm text-gray-600 @lg:text-base&quot;</span>&gt;</span>
        Description that adjusts to available space
      <span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
      <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mt-4 flex flex-wrap gap-2&quot;</span>&gt;</span>
        <span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;px-3 py-1 @sm:px-4 @sm:py-2&quot;</span>&gt;</span>Add to Cart<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span>
      <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
    <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
  <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<h2 id="best-practices-أفضل-الممارسات"><bdi>Best Practices </bdi>(أفضل الممارسات) <span class="content-anchor" id="best-practices"></span></h2>
<ol>
<li><strong>استخدمها للـ components</strong> — لا لـ layouts الصفحات</li>
<li><strong>سمِّ الحاويات المتداخلة</strong> — تجنّب الالتباس</li>
<li><strong>اختبر عند مقاسات مختلفة</strong> — تظهر الـ components في سياقات كثيرة</li>
<li><strong>فكّر في الأداء</strong> — كل حاوية تضيف عبئًا</li>
<li><strong>ضع بديلًا للمتصفحات القديمة</strong> — استعلامات الحاويات تحتاج متصفحات حديثة</li>
</ol>
`,e={book:s,chapter:a,chapterTitle:n,slug:t,title:l,headings:p,html:c};export{s as book,a as chapter,n as chapterTitle,e as default,p as headings,c as html,t as slug,l as title};
