const s="kinney",a="tailwind",n="Tailwind CSS",l="flexbox-direction-and-wrapping",t="الاتجاه والالتفاف",p=[{depth:2,id:"direction-utilities-أدوات-الاتجاه",text:"Direction utilities (أدوات الاتجاه)"},{depth:2,id:"wrapping-utilities-أدوات-الالتفاف",text:"Wrapping utilities (أدوات الالتفاف)"},{depth:2,id:"responsive-patterns-أنماط-متجاوبة",text:"Responsive patterns (أنماط متجاوبة)"},{depth:2,id:"container-queries-استعلامات-الحاوية",text:"Container queries (استعلامات الحاوية)"}],e=`<p>استخدم <code>flex</code> لإنشاء حاوية flex. تحكّم في اتجاه التخطيط والالتفاف بأدوات Flexbox في Tailwind.</p>
<h2 id="direction-utilities-أدوات-الاتجاه"><bdi>Direction utilities </bdi>(أدوات الاتجاه)</h2>
<ul>
<li><code>flex-row</code> - تتدفق العناصر أفقيًا (افتراضي)</li>
<li><code>flex-row-reverse</code> - تتدفق العناصر أفقيًا معكوسة</li>
<li><code>flex-col</code> - تتكدّس العناصر رأسيًا</li>
<li><code>flex-col-reverse</code> - تتكدّس العناصر رأسيًا معكوسة</li>
</ul>
<h2 id="wrapping-utilities-أدوات-الالتفاف"><bdi>Wrapping utilities </bdi>(أدوات الالتفاف)</h2>
<ul>
<li><code>flex-nowrap</code> - تبقى العناصر في سطر واحد (افتراضي)</li>
<li><code>flex-wrap</code> - تلتف العناصر إلى أسطر جديدة</li>
<li><code>flex-wrap-reverse</code> - تلتف العناصر إلى الأعلى</li>
</ul>
<h2 id="responsive-patterns-أنماط-متجاوبة"><bdi>Responsive patterns </bdi>(أنماط متجاوبة)</h2>
<p><em>أنماط متجاوبة — المثال 1 — <a href="https://stevekinney.com/generated/playgrounds/38b709bef3c27ca384427466e88189f27c194d8afa4c3ff1f689d3c460937c7b.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-comment">&lt;!-- Mobile column, desktop row --&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;flex flex-col gap-4 md:flex-row&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;min-h-[100px] rounded-lg bg-blue-500 p-4 text-white&quot;</span>&gt;</span>Item 1<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;min-h-[100px] rounded-lg bg-green-500 p-4 text-white&quot;</span>&gt;</span>Item 2<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;min-h-[100px] rounded-lg bg-purple-500 p-4 text-white&quot;</span>&gt;</span>Item 3<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<p><em>أنماط متجاوبة — المثال 2 — <a href="https://stevekinney.com/generated/playgrounds/c2bcd3669cc4ec77ed747650704efcda4050eba98e9c88b672f4321a42ce264d.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-comment">&lt;!-- Wrap on mobile, no wrap on desktop --&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;flex flex-wrap gap-4 lg:flex-nowrap&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;min-h-[100px] min-w-[200px] rounded-lg bg-red-500 p-4 text-white&quot;</span>&gt;</span>Item 1<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;min-h-[100px] min-w-[200px] rounded-lg bg-orange-500 p-4 text-white&quot;</span>&gt;</span>Item 2<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;min-h-[100px] min-w-[200px] rounded-lg bg-yellow-500 p-4 text-white&quot;</span>&gt;</span>Item 3<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<h2 id="container-queries-استعلامات-الحاوية"><bdi>Container queries </bdi>(استعلامات الحاوية)</h2>
<p>نسّق بناءً على حجم الحاوية الأب بدلًا من نافذة العرض:</p>
<p><em><strong>container queries (استعلامات الحاوية)</strong> — المثال 3 — <a href="https://stevekinney.com/generated/playgrounds/2d6f7a9f17c988034bbe4aa3cf165f2c36bb81dc4e5f853a5e59158b82fd3670.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;@container&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;flex flex-col gap-4 @md:flex-row&quot;</span>&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;min-h-[100px] rounded-lg bg-indigo-500 p-4 text-white&quot;</span>&gt;</span>Responsive Item 1<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;min-h-[100px] rounded-lg bg-pink-500 p-4 text-white&quot;</span>&gt;</span>Responsive Item 2<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;min-h-[100px] rounded-lg bg-teal-500 p-4 text-white&quot;</span>&gt;</span>Responsive Item 3<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
  <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<p>استخدم <code>@min-[400px]:</code> لنقاط توقف حاوية مخصصة أو <code>@container/{name}</code> لحاويات مسمّاة.</p>
`,i={book:s,chapter:a,chapterTitle:n,slug:l,title:t,headings:p,html:e};export{s as book,a as chapter,n as chapterTitle,i as default,p as headings,e as html,l as slug,t as title};
