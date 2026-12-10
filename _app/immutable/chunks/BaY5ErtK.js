const s="kinney",a="tailwind",n="Tailwind CSS",t="user-preference-variants",e="صيغ تفضيلات المستخدم",l=[{depth:2,id:"dark-mode-الوضع-الداكن",text:"Dark mode (الوضع الداكن)"},{depth:2,id:"motion-preferences-تفضيلات-الحركة",text:"Motion preferences (تفضيلات الحركة)"},{depth:2,id:"contrast-and-color-التباين-والألوان",text:"Contrast and color (التباين والألوان)"},{depth:2,id:"input-methods-طرق-الإدخال",text:"Input methods (طرق الإدخال)"},{depth:2,id:"other-preferences-تفضيلات-أخرى",text:"Other preferences (تفضيلات أخرى)"},{depth:2,id:"feature-detection-كشف-الميزات",text:"Feature detection (كشف الميزات)"},{depth:2,id:"starting-styles-in-v4-أنماط-البداية-في-v4",text:"Starting styles in v4 (أنماط البداية في v4)"},{depth:2,id:"best-practices-أفضل-الممارسات",text:"Best practices (أفضل الممارسات)"}],p=`<p>يوفّر Tailwind صيغًا للاستجابة إلى تفضيلات المستخدم وإعدادات النظام، لتبقى الأنماط التكيفية داخل HTML.</p>
<h2 id="dark-mode-الوضع-الداكن"><bdi>Dark mode </bdi>(الوضع الداكن)</h2>
<p><strong>الاستخدام الأساسي:</strong></p>
<p><em>الوضع الداكن — المثال 1 — <a href="https://stevekinney.com/generated/playgrounds/26ada99ff29a65a07ae4ad3cedb0b0d9fa092182397149d9dcbaa0ebe29b1768.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;bg-white text-gray-900 dark:bg-gray-800 dark:text-white&quot;</span>&gt;</span>Adapts to dark mode<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<pre><code class="language-css"><span class="hljs-keyword">@custom-variant</span> dark (&amp;:where([data-theme=<span class="hljs-string">&#x27;dark&#x27;</span>], [data-theme=<span class="hljs-string">&#x27;dark&#x27;</span>] *));
</code></pre>
<p><strong>تبديل السمة يدويًا:</strong> اضبط الوضع الداكن ليستخدم محدِّدًا بدلًا من تفضيل النظام:</p>
<p><em>الوضع الداكن — المثال 2 — <a href="https://stevekinney.com/generated/playgrounds/b9a2067bac77deaa8a280078ac50f67272408214c2c40f8cbd213b47f7d00377.html">افتح المثال</a><a href="#playground-css-manual-dark">CSS</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">data-theme</span>=<span class="hljs-string">&quot;dark&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;dark:bg-gray-800 dark:text-white&quot;</span>&gt;</span>Controlled by data-theme<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<h2 id="motion-preferences-تفضيلات-الحركة"><bdi>Motion preferences </bdi>(تفضيلات الحركة)</h2>
<p><strong>قلّل الحركات من أجل إمكانية الوصول:</strong></p>
<p><em>تفضيلات الحركة — المثال 3 — <a href="https://stevekinney.com/generated/playgrounds/b68a1cdbf73d8993b904c614e81a8203ca7507ea9234f8dc59ad01e7b355cea6.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-comment">&lt;!-- Disable animation when reduced motion preferred --&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;inline-block animate-spin motion-reduce:animate-none&quot;</span>&gt;</span>Loading...<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>

<span class="hljs-comment">&lt;!-- Only animate when motion is safe --&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;motion-safe:transition motion-safe:hover:scale-105&quot;</span>&gt;</span>Hover me<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span>
</code></pre>
<h2 id="contrast-and-color-التباين-والألوان"><bdi>Contrast and color </bdi>(التباين والألوان)</h2>
<p><strong>أوضاع التباين العالي:</strong></p>
<p><em>التباين والألوان — المثال 4 — <a href="https://stevekinney.com/generated/playgrounds/f4da54758b7f164ec12dea78aa0a521532e59d63feb3ac352296f5be27b5e2ee.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;border-gray-300 contrast-more:border-black contrast-less:border-gray-200&quot;</span>&gt;</span>
  Adapts to contrast preference
<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span>
</code></pre>
<p><strong>الألوان المفروضة (التباين العالي في Windows):</strong></p>
<p><em>التباين والألوان — المثال 5 — <a href="https://stevekinney.com/generated/playgrounds/d0f4097ca47f6bc7b9af83f5cabdbeffcddc253d0f83d76fdd1dcff1d46a4cd9.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;bg-blue-500 forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]&quot;</span>&gt;</span>
  Uses system colors in forced-colors mode
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<h2 id="input-methods-طرق-الإدخال"><bdi>Input methods </bdi>(طرق الإدخال)</h2>
<p><strong>تكيّف مع أجهزة التأشير:</strong></p>
<p><em>طرق الإدخال — المثال 6 — <a href="https://stevekinney.com/generated/playgrounds/c80c50563aa0110addc39e7c898d636aecda4d8ce88b4670497b9d9164f27eb4.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-comment">&lt;!-- Larger targets for touch --&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;p-2 pointer-coarse:p-4&quot;</span>&gt;</span>Touch-friendly button<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span>

<span class="hljs-comment">&lt;!-- Fine interactions for mouse users --&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;pointer-fine:hover:underline&quot;</span>&gt;</span>Hover only with mouse<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<p><strong>ملاحظة:</strong> في Tailwind 4، لا يُطبَّق <code>hover:</code> إلا عندما يدعم الجهاز الأساسي التمرير.</p>
<h2 id="other-preferences-تفضيلات-أخرى"><bdi>Other preferences </bdi>(تفضيلات أخرى)</h2>
<p><strong>الاتجاه:</strong></p>
<p><em>تفضيلات أخرى — المثال 7 — <a href="https://stevekinney.com/generated/playgrounds/012d1ac76a8ff4f3eb074564972622353661a24e8d1ecef26e58cac33c4b8a81.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;grid grid-cols-1 gap-2 landscape:grid-cols-2&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;rounded bg-blue-100 p-2&quot;</span>&gt;</span>First column<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;rounded bg-blue-100 p-2&quot;</span>&gt;</span>Second column<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<p><strong>تنسيق الطباعة:</strong></p>
<p><em>تفضيلات أخرى — المثال 8 — <a href="https://stevekinney.com/generated/playgrounds/4ea314c616087d52037d946859f2277abdeaeb069953682eb34f9080818637cd.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">nav</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;print:hidden&quot;</span>&gt;</span>Navigation<span class="hljs-tag">&lt;/<span class="hljs-name">nav</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">article</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;print:bg-white print:text-black&quot;</span>&gt;</span>Print-friendly content<span class="hljs-tag">&lt;/<span class="hljs-name">article</span>&gt;</span>
</code></pre>
<p><strong>كشف JavaScript:</strong></p>
<p><em>تفضيلات أخرى — المثال 9 — <a href="https://stevekinney.com/generated/playgrounds/da330565bff89e1fcb5c79b8cfe1678e8de9e2781e583dd87c5bac6818169b61.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">noscript</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;hidden noscript:block&quot;</span>&gt;</span> Please enable JavaScript <span class="hljs-tag">&lt;/<span class="hljs-name">noscript</span>&gt;</span>
</code></pre>
<h2 id="feature-detection-كشف-الميزات"><bdi>Feature detection </bdi>(كشف الميزات)</h2>
<p><strong>دعم ميزات CSS:</strong></p>
<p><em>كشف الميزات — المثال 10 — <a href="https://stevekinney.com/generated/playgrounds/bf1b0bd98313856d2f5c2da5b512f0a3415c8cec11a686a0ef35262b4e30038e.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-comment">&lt;!-- Basic support check --&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;supports-[display:grid]:grid&quot;</span>&gt;</span>Uses grid if supported<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>

<span class="hljs-comment">&lt;!-- Complex queries --&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;supports-[(display:grid)_and_(gap:1rem)]:grid-flow-col&quot;</span>&gt;</span>Advanced grid features<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<p><strong>اختصارات ميزات مخصصة:</strong></p>
<pre><code class="language-css"><span class="hljs-keyword">@theme</span> {
  <span class="hljs-attr">--supports-container-queries</span>: [(container-type: inline-size)];
}
</code></pre>
<h2 id="starting-styles-in-v4-أنماط-البداية-في-v4"><bdi>Starting styles in v4 </bdi>(أنماط البداية في v4)</h2>
<p>حرّك العناصر عند ظهورها أول مرة:</p>
<p><em>أنماط البداية (v4) — المثال 11 — <a href="https://stevekinney.com/generated/playgrounds/6ee258362bffa57e4a2e8b2704a2295807fbc3fe6193b2fd4ab841ba65558bf6.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;transition-opacity duration-300 starting:opacity-0&quot;</span>&gt;</span>Fades in on appearance<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<h2 id="best-practices-أفضل-الممارسات"><bdi>Best practices </bdi>(أفضل الممارسات) <span class="content-anchor" id="best-practices"></span></h2>
<ol>
<li><strong>وفّر دائمًا بدائل احتياطية</strong> - لا تعتمد على صيغ التفضيلات وحدها</li>
<li><strong>اختبر كل الأوضاع</strong> - تحقّق من الوضع الداكن وتقليل الحركة وما شابه</li>
<li><strong>استخدم ألوان النظام الدلالية</strong> لوضع الألوان المفروضة</li>
<li><strong>تذكّر كشف الأصناف</strong> - يجب أن توجد أسماء الأصناف الكاملة في المصدر</li>
</ol>
`,c={book:s,chapter:a,chapterTitle:n,slug:t,title:e,headings:l,html:p};export{s as book,a as chapter,n as chapterTitle,c as default,l as headings,p as html,t as slug,e as title};
