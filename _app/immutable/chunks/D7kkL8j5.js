const i="kinney",e="tailwind",t="Tailwind CSS",n="at-property",s="قاعدة @property",o=[{depth:2,id:"what-is-property-ما-هي-property",text:"What is @property? (ما هي @property؟)"},{depth:2,id:"how-tailwind-uses-it-كيف-يستخدمها-tailwind",text:"How Tailwind Uses It (كيف يستخدمها Tailwind)"},{depth:2,id:"browser-requirements-متطلبات-المتصفح",text:"Browser Requirements (متطلبات المتصفح)"},{depth:2,id:"key-distinctions-فروق-جوهرية",text:"Key Distinctions (فروق جوهرية)"},{depth:3,id:"theme-you-use-this-أنت-تستخدم-هذا",text:"@theme (You use this) (أنت تستخدم هذا)"},{depth:3,id:"property-tailwind-uses-this-tailwind-يستخدم-هذا",text:"@property (Tailwind uses this) (Tailwind يستخدم هذا)"},{depth:3,id:"root-variables-متغيرات-root",text:":root variables (متغيّرات :root)"},{depth:2,id:"impact-on-your-code-الأثر-على-شيفرتك",text:"Impact on Your Code (الأثر على شيفرتك)"}],r=`<p>يستخدم Tailwind 4 قاعدة CSS <code>@property</code> داخليًا لتفعيل الميزات الحديثة وتحسينات الأداء.</p>
<h2 id="what-is-property-ما-هي-property"><bdi>What is <code>@property</code>? </bdi>(ما هي <code>@property</code>؟)</h2>
<p>تسجّل قاعدة <code>@property</code> <strong>custom properties (خصائص CSS المخصّصة)</strong> مع:</p>
<ul>
<li><strong>type definition (تعريف النوع)</strong> (طول، لون، رقم، إلخ)</li>
<li><strong>initial value (القيمة الأولية)</strong></li>
<li><strong>inheritance behavior (سلوك التوريث)</strong></li>
</ul>
<pre><code class="language-scss"><span class="hljs-keyword">@property</span> --my-color {
  syntax: <span class="hljs-string">&#x27;&lt;color&gt;&#x27;</span>;
  initial-value: black;
  inherits: false;
}
</code></pre>
<h2 id="how-tailwind-uses-it-كيف-يستخدمها-tailwind"><bdi>How Tailwind Uses It </bdi>(كيف يستخدمها Tailwind)</h2>
<p>يستفيد Tailwind من <code>@property</code> داخليًا من أجل:</p>
<ol>
<li><strong>gradient animations (حركات التدرّجات اللونية)</strong> - انتقالات سلسة بين نقاط التدرّج</li>
<li><strong>performance optimization (تحسين الأداء)</strong> - خاصةً في الصفحات الكبيرة</li>
<li><strong>type-safe custom properties (خصائص مخصّصة آمنة النوع)</strong> - تحسينات أفضل في المتصفح</li>
</ol>
<p>أنت لا تكتب قواعد <code>@property</code> مباشرة - يتولّى Tailwind ذلك في الكواليس.</p>
<h2 id="browser-requirements-متطلبات-المتصفح"><bdi>Browser Requirements </bdi>(متطلبات المتصفح)</h2>
<p>تعني هذه التبعية أن Tailwind 4 يتطلّب:</p>
<ul>
<li>Safari 16.4+</li>
<li>Chrome 111+</li>
<li>Firefox 128+</li>
</ul>
<p><strong>لا دعم للمتصفحات الأقدم.</strong></p>
<h2 id="key-distinctions-فروق-جوهرية"><bdi>Key Distinctions </bdi>(فروق جوهرية)</h2>
<h3 id="theme-you-use-this-أنت-تستخدم-هذا"><code>@theme</code> (You use this) (أنت تستخدم هذا)</h3>
<p>عرّف <strong>design tokens (رموز التصميم)</strong> التي تولّد utilities:</p>
<pre><code class="language-scss"><span class="hljs-keyword">@theme</span> {
  <span class="hljs-attr">--color-primary</span>: <span class="hljs-number">#3b82f6</span>;
  <span class="hljs-attr">--spacing-lg</span>: <span class="hljs-number">2rem</span>;
}
</code></pre>
<h3 id="property-tailwind-uses-this-tailwind-يستخدم-هذا"><code>@property</code> (Tailwind uses this) (Tailwind يستخدم هذا)</h3>
<p>تنفيذ داخلي للإطار يتيح ميزات CSS الحديثة.</p>
<h3 id="root-variables-متغيرات-root"><code>:root</code> variables (متغيّرات <code>:root</code>)</h3>
<p>لا تزال مفيدة لمتغيّرات CSS غير المرتبطة بالـ utilities:</p>
<pre><code class="language-css"><span class="hljs-selector-pseudo">:root</span> {
  <span class="hljs-attr">--header-height</span>: <span class="hljs-number">64px</span>; <span class="hljs-comment">/* Won&#x27;t generate utilities */</span>
}
</code></pre>
<h2 id="impact-on-your-code-الأثر-على-شيفرتك"><bdi>Impact on Your Code </bdi>(الأثر على شيفرتك)</h2>
<p>بينما تعمل <code>@property</code> في الكواليس، فإنك تستفيد من:</p>
<ul>
<li>حركات أكثر سلاسة</li>
<li>أداء أفضل</li>
<li>الوصول إلى قيم السمة كمتغيّرات CSS</li>
<li>ميزات CSS الحديثة التي لم تكن ممكنة من قبل</li>
</ul>
<p>المقايضة: اشتراط متصفحات حديثة، دون دعم لـ IE11 أو المتصفحات القديمة.</p>
`,p={book:i,chapter:e,chapterTitle:t,slug:n,title:s,headings:o,html:r};export{i as book,e as chapter,t as chapterTitle,p as default,o as headings,r as html,n as slug,s as title};
