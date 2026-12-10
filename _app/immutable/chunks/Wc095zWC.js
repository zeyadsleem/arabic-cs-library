const s="kinney",a="tailwind",n="Tailwind CSS",l="grid-multi-column-layouts-columns-utility",t="التخطيطات متعددة الأعمدة",p=[{depth:2,id:"defining-multi-column-layouts-تعريف-التخطيطات-متعددة-الأعمدة",text:"Defining Multi-column Layouts (تعريف التخطيطات متعددة الأعمدة)"},{depth:3,id:"setting-the-number-of-columns-ضبط-عدد-الأعمدة",text:"Setting the Number of Columns (ضبط عدد الأعمدة)"},{depth:3,id:"setting-the-width-of-columns-ضبط-عرض-الأعمدة",text:"Setting the Width of Columns (ضبط عرض الأعمدة)"},{depth:3,id:"controlling-the-gap-between-columns-التحكم-في-الـ-gap-بين-الـ-columns",text:"Controlling the Gap Between Columns (التحكم في الـ gap بين الـ columns)"},{depth:2,id:"flexibility-with-arbitrary-values-المرونة-مع-القيم-العشوائية",text:"Flexibility with Arbitrary Values (المرونة مع القيم العشوائية)"},{depth:3,id:"arbitrary-column-count-عدد-columns-عشوائي",text:"Arbitrary Column Count (عدد columns عشوائي)"},{depth:3,id:"arbitrary-column-width-عرض-column-عشوائي",text:"Arbitrary Column Width (عرض column عشوائي)"},{depth:3,id:"using-css-variables-with-arbitrary-values-استخدام-متغيرات-css-مع-القيم-العشوائية",text:"Using CSS Variables with Arbitrary Values (استخدام متغيّرات CSS مع القيم العشوائية)"},{depth:2,id:"responsive-multi-column-layouts-تخطيطات-متعددة-الأعمدة-مستجيبة",text:"Responsive Multi-column Layouts (تخطيطات متعددة الأعمدة مستجيبة)"},{depth:2,id:"customizing-multi-column-settings-تخصيص-إعدادات-الـ-multi-column",text:"Customizing Multi-column Settings (تخصيص إعدادات الـ multi-column)"},{depth:2,id:"tailwind-4-enhancements-تحسينات-tailwind-4",text:"Tailwind 4 Enhancements (تحسينات Tailwind 4)"},{depth:2,id:"conclusion-الخاتمة",text:"Conclusion (الخاتمة)"}],e=`<p>تُعدّ <strong>multi-column layouts (التخطيطات متعددة الأعمدة)</strong> في CSS مفيدة للمحتوى الغنيّ بالنص مثل المقالات. وتوزّع خاصية <code>columns</code> في CSS المحتوى على عدد محدّد من الـ <strong>columns (الأعمدة)</strong> أو على columns بعرض أدنى. ويقدّم Tailwind CSS <strong>utilities (أدوات)</strong> تُطابِق هذه الخاصية.</p>
<h2 id="defining-multi-column-layouts-تعريف-التخطيطات-متعددة-الأعمدة"><bdi>Defining Multi-column Layouts </bdi>(تعريف التخطيطات متعددة الأعمدة)</h2>
<p>utilities الـ Tailwind الخاصة بخاصية <code>columns</code> في CSS تنشئ حاويات متعددة الـ columns. ويمكنك تحديد عدد الـ columns أو عرض الـ column المثالي.</p>
<h3 id="setting-the-number-of-columns-ضبط-عدد-الأعمدة"><bdi>Setting the Number of Columns </bdi>(ضبط عدد الأعمدة)</h3>
<p>استخدم utilities الـ <code>columns-&lt;number&gt;</code> لعدد ثابت من الـ columns. فمثلًا، يقسم <code>columns-3</code> المحتوى إلى ثلاثة columns. ويحسب المتصفح عرض الـ column ليملأ الحاوية.</p>
<p><em>ضبط عدد الأعمدة — المثال 1 — <a href="https://stevekinney.com/generated/playgrounds/7038114c98a3d142f3c399bdb81e94ecdfd0d5af8942f35d53498b00645e7e28.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;columns-3 gap-4 rounded-lg bg-gray-100 p-4&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mb-4 rounded bg-blue-200 p-3&quot;</span>&gt;</span>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut
    labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
    laboris nisi ut aliquip ex ea commodo consequat.
  <span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mb-4 rounded bg-red-200 p-3&quot;</span>&gt;</span>
    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
    pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt
    mollit anim id est laborum.
  <span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mb-4 rounded bg-green-200 p-3&quot;</span>&gt;</span>
    Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque
    laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto
    beatae vitae dicta sunt explicabo.
  <span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mb-4 rounded bg-yellow-200 p-3&quot;</span>&gt;</span>
    Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia
    consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.
  <span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<p>وهذا مفيد لتصميم متّسق عبر أحجام الشاشات.</p>
<h3 id="setting-the-width-of-columns-ضبط-عرض-الأعمدة"><bdi>Setting the Width of Columns </bdi>(ضبط عرض الأعمدة)</h3>
<p>على العكس من ذلك، حدّد عرض الـ column المثالي، فينشئ المتصفح بقدر ما يتّسع من columns بهذا العرض التقريبي. وتقدّم Tailwind utilities مثل <code>columns-xs</code> إلى <code>columns-7xl</code> تقابل عروضًا مُعرَّفة مسبقًا (فمثلًا <code>columns-sm</code> هو <code>24rem</code>).</p>
<p><em>ضبط عرض الأعمدة — المثال 2 — <a href="https://stevekinney.com/generated/playgrounds/1b73d273441fda95204dfc46596b07d03f05d6b74e394b9aa68b779b4d50394f.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;columns-sm gap-4 rounded-lg bg-gray-100 p-4&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mb-4 rounded bg-blue-200 p-3&quot;</span>&gt;</span>
    This content flows into columns roughly 24rem wide. The number of columns adjusts based on
    container width.
  <span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mb-4 rounded bg-red-200 p-3&quot;</span>&gt;</span>
    Wider containers get more columns. Narrower containers may reduce column count to maintain
    minimum width.
  <span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mb-4 rounded bg-green-200 p-3&quot;</span>&gt;</span>
    Each paragraph represents content that will flow naturally across the available columns,
    creating a balanced layout.
  <span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<p>الـ columns القائمة على العرض مناسبة للتصاميم المستجيبة التي يحدّد فيها المحتوى عدد الـ columns.</p>
<h3 id="controlling-the-gap-between-columns-التحكم-في-الـ-gap-بين-الـ-columns"><bdi>Controlling the Gap Between Columns </bdi>(التحكم في الـ gap بين الـ columns)</h3>
<p>تضيف المتصفحات <strong>gap (فاصلًا)</strong> افتراضيًا صغيرًا بين الـ columns. وتحكّم في ذلك بـ utilities <code>gap-*</code> إلى جانب <code>columns-*</code>.</p>
<p><em>التحكم في الفاصل بين الأعمدة — المثال 3 — <a href="https://stevekinney.com/generated/playgrounds/2577a180fb3061d3df5775cfc199d941880430fc393b13774548f315baeff600.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;columns-2 gap-8 rounded-lg bg-gray-100 p-4&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mb-4 rounded bg-blue-200 p-3&quot;</span>&gt;</span>Content for the first column with a larger gap.<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mb-4 rounded bg-red-200 p-3&quot;</span>&gt;</span>Content for the second column.<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mb-4 rounded bg-green-200 p-3&quot;</span>&gt;</span>
    Additional content that will flow across columns naturally.
  <span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<p>تطبّق utilities الـ <code>gap-*</code> خاصية <code>column-gap</code>. وفي multi-column layouts، تتحكّم utilities <code>gap</code> أو <code>gap-x</code> في <code>column-gap</code>.</p>
<h2 id="flexibility-with-arbitrary-values-المرونة-مع-القيم-العشوائية"><bdi>Flexibility with Arbitrary Values </bdi>(المرونة مع القيم العشوائية)</h2>
<p>تتيح صيغة <strong>arbitrary values (القيم العشوائية)</strong> في Tailwind أي قيمة CSS في أصناف الـ utilities. وهذا مفيد إذا لم تناسب قيم <code>columns</code> المُعرَّفة مسبقًا، أو مع قيم ديناميكية مثل CSS <strong>variables (متغيّرات)</strong>.</p>
<h3 id="arbitrary-column-count-عدد-columns-عشوائي"><bdi>Arbitrary Column Count </bdi>(عدد columns عشوائي)</h3>
<p>حدّد عدد columns مخصّصًا عبر <code>columns-[&lt;number&gt;]</code>.</p>
<p><em>عدد أعمدة عشوائي — المثال 4 — <a href="https://stevekinney.com/generated/playgrounds/c3bb218fdcffcbecb5c35666913cb50e84a32988c8b0f0dff28b6f027c2d809f.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;columns-[5] gap-4 rounded-lg bg-gray-100 p-4&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mb-4 rounded bg-blue-200 p-3&quot;</span>&gt;</span>Column content 1<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mb-4 rounded bg-red-200 p-3&quot;</span>&gt;</span>Column content 2<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mb-4 rounded bg-green-200 p-3&quot;</span>&gt;</span>Column content 3<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mb-4 rounded bg-yellow-200 p-3&quot;</span>&gt;</span>Column content 4<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mb-4 rounded bg-purple-200 p-3&quot;</span>&gt;</span>Column content 5<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<h3 id="arbitrary-column-width-عرض-column-عشوائي"><bdi>Arbitrary Column Width </bdi>(عرض column عشوائي)</h3>
<p>حدّد عرض column مخصّصًا عبر <code>columns-[&lt;value&gt;]</code>، حيث <code>&lt;value&gt;</code> أي طول في CSS.</p>
<p><em>عرض عمود عشوائي — المثال 5 — <a href="https://stevekinney.com/generated/playgrounds/45508072518e388dfd318ced9b1b4efa06d484568fd5c83b98e594547a78217d.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;columns-[300px] gap-4 rounded-lg bg-gray-100 p-4&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mb-4 rounded bg-blue-200 p-3&quot;</span>&gt;</span>Content flows into columns ~300px wide<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mb-4 rounded bg-red-200 p-3&quot;</span>&gt;</span>Each column will be approximately 300 pixels wide<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mb-4 rounded bg-green-200 p-3&quot;</span>&gt;</span>
    The number of columns adjusts based on container width
  <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<h3 id="using-css-variables-with-arbitrary-values-استخدام-متغيرات-css-مع-القيم-العشوائية"><bdi>Using CSS Variables with Arbitrary Values </bdi>(استخدام متغيّرات CSS مع القيم العشوائية)</h3>
<pre><code class="language-css"><span class="hljs-selector-pseudo">:root</span> {
  <span class="hljs-attr">--article-column-width</span>: <span class="hljs-number">20rem</span>;
  <span class="hljs-attr">--another-width-var</span>: <span class="hljs-number">18rem</span>;
}
</code></pre>
<p>أشِر إلى CSS variables عبر <code>columns-[var(--my-column-width)]</code> أو عبر اختصار <strong>custom property (خاصية مخصّصة)</strong> <code>columns-(&lt;custom-property&gt;)</code>.</p>
<p><em>استخدام متغيّرات CSS مع القيم العشوائية — المثال 6 — <a href="https://stevekinney.com/generated/playgrounds/c6fb806f8a87d101a1e34c44939a3c054b05c0112682b204ba77302fd9a0fa69.html">افتح المثال</a><a href="#playground-css-column-vars">CSS</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mb-4 columns-[var(--article-column-width)] gap-4 rounded-lg bg-gray-100 p-4&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mb-4 rounded bg-blue-200 p-3&quot;</span>&gt;</span>Column width controlled by a CSS variable<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mb-4 rounded bg-red-200 p-3&quot;</span>&gt;</span>
    Dynamic column sizing based on CSS custom properties
  <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>

<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;columns-(--another-width-var) gap-4 rounded-lg bg-gray-100 p-4&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mb-4 rounded bg-green-200 p-3&quot;</span>&gt;</span>Another way to use a CSS variable<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mb-4 rounded bg-yellow-200 p-3&quot;</span>&gt;</span>Shorthand syntax for custom properties<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<p>يتيح ذلك تحكمًا متقدّمًا، مثل ضبط عروض الـ columns بناءً على قيم السمة.</p>
<h2 id="responsive-multi-column-layouts-تخطيطات-متعددة-الأعمدة-مستجيبة"><bdi>Responsive Multi-column Layouts </bdi>(تخطيطات متعددة الأعمدة مستجيبة)</h2>
<p>تعمل قدرات التصميم المستجيب في Tailwind مع utilities الـ multi-column عبر الصيغ الخاصة بـ <strong>breakpoints (نقاط التوقف)</strong> المحدّدة.</p>
<p>طبّق utilities <code>columns-*</code> مختلفة عند الـ breakpoints المختلفة.</p>
<p><em>التخطيطات متعددة الأعمدة المستجيبة — المثال 7 — <a href="https://stevekinney.com/generated/playgrounds/21eebe3e49cc7ed1708fefbd8e44fd90b8513a50d042c9610274c53a5bdb5d8e.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;columns-1 gap-4 rounded-lg bg-gray-100 p-4 sm:columns-2 md:columns-3 lg:columns-4&quot;</span>&gt;</span>
  <span class="hljs-comment">&lt;!-- 1 column on small, 2 on medium, 3 on large, 4 on extra large screens --&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mb-4 rounded bg-blue-200 p-3&quot;</span>&gt;</span>This article layout adjusts columns by screen size.<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mb-4 rounded bg-red-200 p-3&quot;</span>&gt;</span>Single column on small mobile devices for readability.<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mb-4 rounded bg-green-200 p-3&quot;</span>&gt;</span>Transitions to multiple columns as screen widens.<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mb-4 rounded bg-yellow-200 p-3&quot;</span>&gt;</span>Ensures optimal reading experience across devices.<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mb-4 rounded bg-purple-200 p-3&quot;</span>&gt;</span>Content flows naturally across available columns.<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<p>يبيّن هذا المثال عمودًا واحدًا يبدأ بالجوال أولًا، ويُستبدل عند الـ breakpoints <code>sm</code> و<code>md</code> و<code>lg</code>.</p>
<h2 id="customizing-multi-column-settings-تخصيص-إعدادات-الـ-multi-column"><bdi>Customizing Multi-column Settings </bdi>(تخصيص إعدادات الـ multi-column)</h2>
<p>تستخدم Tailwind تهيئة قائمة على CSS أولًا عبر التوجيه <code>@theme</code>. خصّص عروض الـ columns المُعرَّفة مسبقًا (<code>columns-xs</code> إلى <code>columns-7xl</code>) أو أضف عروضًا جديدة بتعريف CSS variables داخل <code>@theme</code>. وهذه تُطابِق نطاق <code>--container-*</code>.</p>
<pre><code class="language-css"><span class="hljs-comment">/* In your main CSS file */</span>
<span class="hljs-keyword">@import</span> <span class="hljs-string">&#x27;tailwindcss&#x27;</span>;

<span class="hljs-keyword">@theme</span> {
  <span class="hljs-comment">/* Extend default container widths */</span>
  <span class="hljs-attr">--container-8xl</span>: <span class="hljs-number">90rem</span>; <span class="hljs-comment">/* New larger width */</span>

  <span class="hljs-comment">/* Override default container widths */</span>
  <span class="hljs-attr">--container-sm</span>: <span class="hljs-number">20rem</span>; <span class="hljs-comment">/* Make &#x27;sm&#x27; columns narrower */</span>

  <span class="hljs-comment">/* Define a custom column width */</span>
  <span class="hljs-attr">--article-column-width</span>: <span class="hljs-number">350px</span>;
}
</code></pre>
<p>ستصبح utility الـ <code>columns-8xl</code> الجديدة متاحة، وسيستخدم <code>columns-sm</code> القيمة المحدّثة. واستخدم <code>--article-column-width</code> مع <code>columns-[var(--article-column-width)]</code>.</p>
<p>استبدل القيم الافتراضية أو عطّلها بضبطها على <code>initial</code> داخل <code>@theme</code>.</p>
<h2 id="tailwind-4-enhancements-تحسينات-tailwind-4"><bdi>Tailwind 4 Enhancements </bdi>(تحسينات Tailwind 4)</h2>
<p>تستفيد utilities الـ multi-column من تحسينات Tailwind 4:</p>
<ul>
<li>
<p>يقدّم محرّك Oxide المبنيّ على Rust عمليات بناء أسرع.</p>
</li>
<li>
<p>يجعل اكتشاف المحتوى بلا إعداد العملية أكثر بساطة.</p>
</li>
<li>
<p>التهيئة القائمة على CSS أولًا عبر <code>@theme</code> أكثر أصالة.</p>
</li>
<li>
<p>arbitrary values لـ CSS variables تستخدم أحيانًا صيغة <code>-(...)</code>، مع بقاء <code>[&lt;value&gt;]</code> هي الأساسية.</p>
</li>
</ul>
<h2 id="conclusion-الخاتمة"><bdi>Conclusion </bdi>(الخاتمة) <span class="content-anchor" id="conclusion"></span></h2>
<p>يبسّط Tailwind CSS multi-column layouts المستجيبة عبر utilities <code>columns</code> و<code>gap</code>. وهو يدعم الـ columns الثابتة أو القائمة على العرض والتعديلات المستجيبة. وتوفّر arbitrary values والتهيئة القائمة على CSS أولًا في Tailwind 4 مرونة إضافية.</p>
`,c={book:s,chapter:a,chapterTitle:n,slug:l,title:t,headings:p,html:e};export{s as book,a as chapter,n as chapterTitle,c as default,p as headings,e as html,l as slug,t as title};
