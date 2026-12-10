const s="kinney",a="tailwind",n="Tailwind CSS",t="starting-style",l="بداية الأنماط (@starting-style)",e=[{depth:2,id:"the-problem-المشكلة",text:"The Problem (المشكلة)"},{depth:2,id:"the-solution-الحل",text:"The Solution (الحل)"},{depth:2,id:"using-the-starting-variant-استخدام-مبدل-starting",text:"Using the starting Variant (استخدام مُبدّل starting)"},{depth:2,id:"common-patterns-الأنماط-الشائعة",text:"Common Patterns (الأنماط الشائعة)"},{depth:2,id:"with-display-transitions-مع-انتقالات-العرض",text:"With Display Transitions (مع انتقالات العرض)"},{depth:2,id:"browser-support-دعم-المتصفحات",text:"Browser Support (دعم المتصفحات)"},{depth:2,id:"best-practices-أفضل-الممارسات",text:"Best Practices (أفضل الممارسات)"}],p=`<p>يتيح <strong>variant (مُبدّل)</strong> الـ <code>starting</code> (جديد في Tailwind 4) حركات سلسة عندما تظهر العناصر أول مرة أو تنتقل من <code>display: none</code>.</p>
<h2 id="the-problem-المشكلة"><bdi>The Problem </bdi>(المشكلة)</h2>
<p>لا تعمل انتقالات CSS عند التصيير الأول أو عند التبديل من <code>display: none</code>، لأن المتصفح يحتاج حالتين ينتقل بينهما.</p>
<pre><code class="language-css"><span class="hljs-comment">/* Won&#x27;t animate on first appearance */</span>
<span class="hljs-selector-class">.modal</span> {
  <span class="hljs-attribute">opacity</span>: <span class="hljs-number">1</span>;
  <span class="hljs-attribute">transition</span>: opacity <span class="hljs-number">0.3s</span>;
}
</code></pre>
<h2 id="the-solution-الحل"><bdi>The Solution </bdi>(الحل)</h2>
<p>تُعرّف قاعدة CSS <code>@starting-style</code> الأنماط الأولية للتصيير الأول:</p>
<pre><code class="language-css"><span class="hljs-selector-class">.modal</span> {
  <span class="hljs-attribute">opacity</span>: <span class="hljs-number">1</span>;
  <span class="hljs-attribute">transition</span>: opacity <span class="hljs-number">0.3s</span>;
}

<span class="hljs-keyword">@starting-style</span> {
  <span class="hljs-selector-class">.modal</span> {
    <span class="hljs-attribute">opacity</span>: <span class="hljs-number">0</span>; <span class="hljs-comment">/* Starting state */</span>
  }
}
</code></pre>
<h2 id="using-the-starting-variant-استخدام-مبدل-starting"><bdi>Using the <code>starting</code> Variant </bdi>(استخدام مُبدّل <code>starting</code>)</h2>
<p>يلفّ Tailwind utilities التنسيق داخل <code>@starting-style</code> تلقائيًا:</p>
<p><em>استخدام مُبدّل starting — المثال 1 — <a href="https://stevekinney.com/generated/playgrounds/7a732a7546ca055b25a4cb861ddfa5fd502e6e531421a38cfc4407658980a7fc.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-comment">&lt;!-- Fade in on appearance --&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;opacity-100 transition-opacity duration-300 starting:opacity-0&quot;</span>&gt;</span>Fades in smoothly<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>

<span class="hljs-comment">&lt;!-- Slide and fade --&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">div</span>
  <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;translate-y-0 opacity-100 transition-all duration-300 starting:translate-y-4 starting:opacity-0&quot;</span>
&gt;</span>
  Slides up while fading in
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<h2 id="common-patterns-الأنماط-الشائعة"><bdi>Common Patterns </bdi>(الأنماط الشائعة)</h2>
<p><strong>modals (مربّعات الحوار):</strong></p>
<p><em>الأنماط الشائعة — المثال 2 — <a href="https://stevekinney.com/generated/playgrounds/7fea11cce421fae0fd797cad5d7d3966ded8b14bc99203bb7df9296f06c5daa4.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">dialog</span>
  <span class="hljs-attr">open</span>
  <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;scale-100 opacity-100 transition-all duration-200 starting:scale-95 starting:opacity-0&quot;</span>
&gt;</span>
  Modal content (open so the starting state can be inspected)
<span class="hljs-tag">&lt;/<span class="hljs-name">dialog</span>&gt;</span>
</code></pre>
<p><strong>toasts (إشعارات التنبيه):</strong></p>
<p><em>الأنماط الشائعة — المثال 3 — <a href="https://stevekinney.com/generated/playgrounds/4420e2fff3d8f073d49279500119a9d65db1f9cb88ad70c4194c604d62432100.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;translate-x-0 transition-transform duration-300 starting:translate-x-full&quot;</span>&gt;</span>
  Slides in from right
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<p><strong>dropdowns (القوائم المنسدلة):</strong></p>
<p><em>الأنماط الشائعة — المثال 4 — <a href="https://stevekinney.com/generated/playgrounds/463f1809ec9bf780467b2e33c395fda67e1940f90c38f0634a1818324eba1d18.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">ul</span>
  <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;translate-y-0 opacity-100 transition-all duration-150 starting:-translate-y-2 starting:opacity-0&quot;</span>
&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">li</span>&gt;</span>Menu item<span class="hljs-tag">&lt;/<span class="hljs-name">li</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">ul</span>&gt;</span>
</code></pre>
<h2 id="with-display-transitions-مع-انتقالات-العرض"><bdi>With Display Transitions </bdi>(مع انتقالات العرض)</h2>
<p>فعّل الانتقالات عند تغيّرات الخاصية <code>display</code>:</p>
<p><em>مع انتقالات العرض — المثال 5 — <a href="https://stevekinney.com/generated/playgrounds/c045102f9c6b8f87860169d9b79b5927b94617b92ceb5f29dec7f1c335da1f3b.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">details</span> <span class="hljs-attr">open</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;transition-[display,opacity] duration-300 starting:opacity-0&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">summary</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;cursor-pointer font-medium&quot;</span>&gt;</span>Toggle the displayed content<span class="hljs-tag">&lt;/<span class="hljs-name">summary</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mt-2&quot;</span>&gt;</span>Native details provides the visible and hidden states.<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">details</span>&gt;</span>
</code></pre>
<p><strong>ملاحظة:</strong> يتطلّب <code>transition-behavior: allow-discrete</code> (وهو مُضمَّن عندما تستخدم <code>transition-[display]</code>).</p>
<h2 id="browser-support-دعم-المتصفحات"><bdi>Browser Support </bdi>(دعم المتصفحات)</h2>
<ul>
<li>Chrome/Edge 117+</li>
<li>Firefox 129+</li>
<li>Safari 17.5+</li>
</ul>
<p>دائمًا قدّم بدائل احتياطية غير متحرّكة للمتصفحات غير المدعومة.</p>
<h2 id="best-practices-أفضل-الممارسات"><bdi>Best Practices </bdi>(أفضل الممارسات) <span class="content-anchor" id="best-practices"></span></h2>
<ol>
<li>اجعل الحركات خفيفة وسريعة (150-300ms)</li>
<li>استخدمه مع مُبدّلات <code>motion-reduce:</code> لإتاحة الوصول</li>
<li>اختبره في المتصفحات غير المدعومة</li>
<li>اجمعه مع JavaScript للحصول على حركات الخروج (غير مدعومة في CSS حتى الآن)</li>
</ol>
`,i={book:s,chapter:a,chapterTitle:n,slug:t,title:l,headings:e,html:p};export{s as book,a as chapter,n as chapterTitle,i as default,e as headings,p as html,t as slug,l as title};
