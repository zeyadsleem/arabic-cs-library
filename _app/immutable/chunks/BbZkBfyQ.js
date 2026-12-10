const s="kinney",a="tailwind",e="Tailwind CSS",t="caret-and-accent-color",n="لون المؤشّر ولون التمييز",c=[{depth:2,id:"caret-color-لون-المؤشر",text:"Caret Color (لون المؤشّر)"},{depth:3,id:"setting-caret-color-with-utilities-ضبط-لون-المؤشر-بالأصناف-المساعدة",text:"Setting Caret Color with Utilities (ضبط لون المؤشّر بالأصناف المساعِدة)"},{depth:3,id:"using-custom-values-استخدام-القيم-المخصصة",text:"Using Custom Values (استخدام القيم المخصّصة)"},{depth:3,id:"responsive-caret-color-لون-مؤشر-استجابة",text:"Responsive Caret Color (لون مؤشّر استجابة)"},{depth:3,id:"customizing-the-caret-color-scale-تخصيص-مقياس-لون-المؤشر",text:"Customizing the Caret Color Scale (تخصيص مقياس لون المؤشّر)"},{depth:2,id:"accent-color-لون-التمييز",text:"Accent Color (لون التمييز)"},{depth:3,id:"setting-accent-color-with-utilities-ضبط-لون-التمييز-بالأصناف-المساعدة",text:"Setting Accent Color with Utilities (ضبط لون التمييز بالأصناف المساعِدة)"},{depth:3,id:"changing-opacity-تغيير-العتامة",text:"Changing Opacity (تغيير العتامة)"},{depth:3,id:"using-custom-values-استخدام-القيم-المخصصة-1",text:"Using Custom Values (استخدام القيم المخصّصة)"},{depth:3,id:"responsive-accent-color-لون-تمييز-استجابة",text:"Responsive Accent Color (لون تمييز استجابة)"},{depth:3,id:"customizing-the-accent-color-scale-تخصيص-مقياس-لون-التمييز",text:"Customizing the Accent Color Scale (تخصيص مقياس لون التمييز)"}],o=`<p>يوفّر Tailwind 4.0 <strong>utilities (أصنافًا مساعدة)</strong> للتحكّم في <strong>caret color (لون المؤشّر)</strong> و<strong>accent color (لون التمييز)</strong> مباشرةً داخل HTML لديك.</p>
<h2 id="caret-color-لون-المؤشر"><bdi>Caret Color </bdi>(لون المؤشّر)</h2>
<p>تنسّق <code>caret-color</code> المؤشّر الوامض في حقول الإدخال ومناطق النص. وتقابل utilities الـ Tailwind هذه الخاصية في CSS، مستخدمةً ألوان سمةتك أو قيمًا مخصّصة.</p>
<h3 id="setting-caret-color-with-utilities-ضبط-لون-المؤشر-بالأصناف-المساعدة"><bdi>Setting Caret Color with Utilities </bdi>(ضبط لون المؤشّر بالأصناف المساعِدة)</h3>
<p>استخدم utilities الـ <code>caret-*</code> (مثل <code>caret-blue-600</code>، <code>caret-sky-400</code>) لضبط لون المؤشّر.</p>
<p>مثال:</p>
<p><em>ضبط لون المؤشّر بالأصناف المساعِدة — المثال 1 — <a href="https://stevekinney.com/generated/playgrounds/ff00a2cc124d342cb26afc3391c6e27d4810a0cccf07baffe9f7e738185be8ac.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">type</span>=<span class="hljs-string">&quot;text&quot;</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;border caret-rose-500&quot;</span> /&gt;</span>
</code></pre>
<p>يولّد هذا CSS على نحو <code>caret-color: var(--color-rose-500);</code>. كما أنّ أصنافًا مثل <code>caret-inherit</code> و<code>caret-current</code> و<code>caret-transparent</code> متاحة أيضًا.</p>
<h3 id="using-custom-values-استخدام-القيم-المخصصة"><bdi>Using Custom Values </bdi>(استخدام القيم المخصّصة)</h3>
<p>للألوان المحدّدة غير الموجودة في سمتك، استخدم صيغة <strong>arbitrary value (القيمة التعسّفية)</strong>: <code>caret-[&lt;value&gt;]</code>.</p>
<pre><code class="language-css"><span class="hljs-selector-pseudo">:root</span> {
  <span class="hljs-attr">--custom-cursor-color</span>: <span class="hljs-number">#db2777</span>;
  <span class="hljs-attr">--brand-color</span>: <span class="hljs-number">#2563eb</span>;
}
</code></pre>
<p>مثال:</p>
<p><em>استخدام القيم المخصّصة — المثال 2 — <a href="https://stevekinney.com/generated/playgrounds/2b8a51608e058a33fc019f2c9bcfa7432d9a7462bef80c3f84cc9d164b612194.html">افتح المثال</a><a href="#playground-css-caret-vars">CSS</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">type</span>=<span class="hljs-string">&quot;text&quot;</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;border caret-[#123456]&quot;</span> /&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">type</span>=<span class="hljs-string">&quot;text&quot;</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;border caret-[var(--custom-cursor-color)]&quot;</span> /&gt;</span>
</code></pre>
<h3 id="responsive-caret-color-لون-مؤشر-استجابة"><bdi>Responsive Caret Color </bdi>(لون مؤشّر استجابة)</h3>
<p>طَبِّق utilities الـ <code>caret-*</code> بشكل شرطي عند نقاط توقّف مختلفة باستخدام <strong>responsive variants (بادئات الاستجابة)</strong> (مثل <code>md:caret-lime-600</code>).</p>
<p>مثال:</p>
<p><em>لون مؤشّر استجابة — المثال 3 — <a href="https://stevekinney.com/generated/playgrounds/d6665cfeaf8e0f4bdb3bcc0a702cd56b0fc84a419e2cb5a4324b7e20753693be.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">type</span>=<span class="hljs-string">&quot;text&quot;</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;border caret-rose-500 md:caret-lime-600&quot;</span> /&gt;</span>
</code></pre>
<h3 id="customizing-the-caret-color-scale-تخصيص-مقياس-لون-المؤشر"><bdi>Customizing the Caret Color Scale </bdi>(تخصيص مقياس لون المؤشّر)</h3>
<p>وسّع مقياس الألوان الافتراضي أو تجاوزه في ملف CSS الرئيسي باستخدام التوجيه <code>@theme</code> وفضاء الاسم <code>--color-*</code>.</p>
<pre><code class="language-css"><span class="hljs-keyword">@import</span> <span class="hljs-string">&#x27;tailwindcss&#x27;</span>;

<span class="hljs-keyword">@theme</span> {
  <span class="hljs-attr">--color-midnight</span>: <span class="hljs-number">#1a1a2e</span>;
  <span class="hljs-attr">--color-tahiti</span>: <span class="hljs-number">#3b82f6</span>; <span class="hljs-comment">/* Overrides blue-500 */</span>
}
</code></pre>
<p>يجعل هذا <code>caret-midnight</code> و<code>caret-tahiti</code> متاحين. وهذان يصبحان متغيّرات CSS (مثل <code>--color-midnight: #1a1a2e;</code>).
ولاستبدال المقياس الافتراضي، استخدم <code>--color-*: initial;</code> قبل تعريف القيم المخصّصة.</p>
<h2 id="accent-color-لون-التمييز"><bdi>Accent Color </bdi>(لون التمييز)</h2>
<p>يخصّص <code>accent-color</code> لون عناصر التحكم في النماذج التي يولّدها المتصفّح.</p>
<h3 id="setting-accent-color-with-utilities-ضبط-لون-التمييز-بالأصناف-المساعدة"><bdi>Setting Accent Color with Utilities </bdi>(ضبط لون التمييز بالأصناف المساعِدة)</h3>
<p>استخدم utilities الـ <code>accent-*</code> (مثل <code>accent-indigo-500</code>) المشتقّة من لوحة ألوان سمةتك.</p>
<p>مثال:</p>
<p><em>ضبط لون التمييز بالأصناف المساعِدة — المثال 4 — <a href="https://stevekinney.com/generated/playgrounds/0c931f71bfdfc4ba1ae08b7f4f8877f1a9054da952c791e651bbe3bd52f30348.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">type</span>=<span class="hljs-string">&quot;checkbox&quot;</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;accent-rose-500&quot;</span> /&gt;</span>
</code></pre>
<p>يولّد هذا <code>accent-color: var(--color-rose-500);</code>. كما أنّ <code>accent-inherit</code> و<code>accent-current</code> و<code>accent-transparent</code> متاحة أيضًا.</p>
<h3 id="changing-opacity-تغيير-العتامة"><bdi>Changing Opacity </bdi>(تغيير العتامة)</h3>
<p>اضبط عتامة لون التمييز بـ<code>/&lt;number&gt;</code> (مثل <code>accent-blue-500/50</code>). ودعم المتصفحات لعتامة لون التمييز محدود (في Firefox بشكل أساسي).</p>
<p><em>تغيير العتامة — المثال 5 — <a href="https://stevekinney.com/generated/playgrounds/2aa6856ca6e056663346258a8d5887b8beccdb9125b9e1eeff0f3cf42b63af8d.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">type</span>=<span class="hljs-string">&quot;checkbox&quot;</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;accent-blue-500/50&quot;</span> /&gt;</span>
</code></pre>
<h3 id="using-custom-values-استخدام-القيم-المخصصة-1"><bdi>Using Custom Values </bdi>(استخدام القيم المخصّصة)</h3>
<p>استخدم صيغة arbitrary value <code>accent-[&lt;value&gt;]</code> لألوان تمييز مخصّصة.</p>
<p><em>استخدام القيم المخصّصة — المثال 6 — <a href="https://stevekinney.com/generated/playgrounds/a4bc8565d8676d670451894942469eb4e43316835a145efb71abb15d05507d84.html">افتح المثال</a><a href="#playground-css-caret-vars">CSS</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">type</span>=<span class="hljs-string">&quot;checkbox&quot;</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;accent-[#abcdef]&quot;</span> /&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">type</span>=<span class="hljs-string">&quot;checkbox&quot;</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;accent-[var(--brand-color)]&quot;</span> /&gt;</span>
</code></pre>
<h3 id="responsive-accent-color-لون-تمييز-استجابة"><bdi>Responsive Accent Color </bdi>(لون تمييز استجابة)</h3>
<p>طَبِّق utilities الـ <code>accent-*</code> بشكل شرطي عند نقاط توقّف مختلفة (مثل <code>lg:accent-pink-500</code>).</p>
<p><em>لون تمييز استجابة — المثال 7 — <a href="https://stevekinney.com/generated/playgrounds/f73f6a474403f6c58cc3c307aab422716ef44c7d4a125c8b712c99896875752c.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">type</span>=<span class="hljs-string">&quot;checkbox&quot;</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;accent-blue-500 lg:accent-pink-500&quot;</span> /&gt;</span>
</code></pre>
<h3 id="customizing-the-accent-color-scale-تخصيص-مقياس-لون-التمييز"><bdi>Customizing the Accent Color Scale </bdi>(تخصيص مقياس لون التمييز)</h3>
<p>خصّص مقياس ألوانك لألوان التمييز باستخدام <code>@theme</code> وفضاء الاسم <code>--color-*</code> في CSS لديك.</p>
<pre><code class="language-css"><span class="hljs-keyword">@import</span> <span class="hljs-string">&#x27;tailwindcss&#x27;</span>;

<span class="hljs-keyword">@theme</span> {
  <span class="hljs-attr">--color-primary-brand</span>: <span class="hljs-built_in">oklch</span>(<span class="hljs-number">70%</span> <span class="hljs-number">0.15</span> <span class="hljs-number">150</span>);
}
</code></pre>
<p>تعريف <code>--color-primary-brand</code> يجعل <code>accent-primary-brand</code> متاحًا. ويُولَّد متغيّر CSS <code>--color-primary-brand: oklch(70% 0.15 150);</code>.
وتجاوز القيم الافتراضية أو امسح فضاء الاسم (<code>--color-*: initial;</code>) حسب الحاجة.</p>
`,l={book:s,chapter:a,chapterTitle:e,slug:t,title:n,headings:c,html:o};export{s as book,a as chapter,e as chapterTitle,l as default,c as headings,o as html,t as slug,n as title};
