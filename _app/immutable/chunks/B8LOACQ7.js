const s="backend-first-principles",a="serialization",n="التسلسل وإعادة التسلسل",t="on-the-wire",p="التسلسل على الشبكة",l=[{depth:2,id:"the-request-as-it-leaves-the-browser-الطلب-كما-يخرج-من-المتصفح",text:"The request as it leaves the browser (الطلب كما يخرج من المتصفح)"},{depth:2,id:"what-sits-below-the-application-layer-is-not-your-concern-ما-تحت-طبقة-التطبيق-ليس-شأنك",text:"What sits below the application layer is not your concern (ما تحت طبقة التطبيق ليس شأنك)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],o=`<h2 id="the-request-as-it-leaves-the-browser-الطلب-كما-يخرج-من-المتصفح"><bdi>The request as it leaves the browser </bdi>(الطلب كما يخرج من المتصفح)</h2>
<p>يعود المؤلف إلى أداة الاعتراض نفسها، لكن بنظرة مختلفة هذه المرة: لا يهمّه الآن ما يفعله المسار، بل شكل البيانات المرسلة والمستقبلة. يطلق طلب إنشاء كتاب ويفتحه في سجل الحركة.</p>
<p>في الطلب: طريقة <code>POST</code> ومسار <code>/api/books</code> ورأس <code>Content-Type</code> يقول إن الجسم <code>JSON</code>، ثم جسم فيه كائن الكتاب. وفي الردّ: رمز <code>200</code> ورأس نوع المحتوى نفسه، ثم جسم فيه مصفوفة الكتب التي صارت ثلاثة.</p>
<pre><code class="language-http"><span class="hljs-keyword">POST</span> <span class="hljs-string">/api/books</span> <span class="hljs-meta">HTTP/1.1</span>
<span class="hljs-attribute">Host</span><span class="hljs-punctuation">: </span>localhost:3001
<span class="hljs-attribute">Content-Type</span><span class="hljs-punctuation">: </span>application/json

<span class="language-json"><span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;title&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Book 3&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-attr">&quot;author&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Author 3&quot;</span> <span class="hljs-punctuation">}</span>
</span></code></pre>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;data&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
    <span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;id&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">1</span><span class="hljs-punctuation">,</span> <span class="hljs-attr">&quot;title&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Book 1&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-attr">&quot;author&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Author 1&quot;</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
    <span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;id&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">2</span><span class="hljs-punctuation">,</span> <span class="hljs-attr">&quot;title&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Book 2&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-attr">&quot;author&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Author 2&quot;</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
    <span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;id&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">3</span><span class="hljs-punctuation">,</span> <span class="hljs-attr">&quot;title&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Book 3&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-attr">&quot;author&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Author 3&quot;</span> <span class="hljs-punctuation">}</span>
  <span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<p><img src="/arabic-cs-library/images/backend-first-principles/serialization--on-the-wire--json.jpg" alt="طلب إنشاء كتاب وردّه في أداة الاعتراض، والجسم في الحالتين بصيغة JSON"></p>
<h2 id="what-sits-below-the-application-layer-is-not-your-concern-ما-تحت-طبقة-التطبيق-ليس-شأنك"><bdi>What sits below the application layer is not your concern </bdi>(ما تحت طبقة التطبيق ليس شأنك)</h2>
<p>يشرح المؤلف أن البيانات بعد طبقة التطبيق تتحول إلى أطر وحزم وعنوان <code>IP</code> ثم إلى بتات وإشارات كهربائية أو ضوئية على الألياف. والنموذج الذهني الذي يكفيك كمهندس خلفية: ما تُخرجه هو <code>JSON</code> في طبقة التطبيق، وما يجري بعدها ليس مسؤوليتك.</p>
<p>فالتسلسل مفاهيم قليلة: أن تعرف أن الظاهرة موجودة، وأن <code>JSON</code> تخرج من العميل فيفهمها الخادم ويستخرج منها ما يحتاج، ويردّ بصيغة مماثلة يفهمها العميل. والغرض كله أن تكون البيانات مفهومة عبر المجالات واللغات.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=vzg90tY3uM0&amp;t=1014s">الفيديو على يوتيوب</a></li>
<li><a href="https://www.json.org/json-en.html">مقدمة إلى JSON</a></li>
<li><a href="https://protobuf.dev/">موقع protobuf الرسمي</a></li>
</ul>
`,c={book:s,chapter:a,chapterTitle:n,slug:t,title:p,headings:l,html:o};export{s as book,a as chapter,n as chapterTitle,c as default,l as headings,o as html,t as slug,p as title};
