const s="backend-first-principles",n="caching",a="التخزين المؤقت: السرّ الذي يقف خلف كل شيء",e="invalidation-and-tradeoffs",t="الصلاحية والتخلّص من القديم: مقايضات الذاكرة المؤقتة",l=[{depth:2,id:"why-we-do-not-put-everything-in-memory-لماذا-لا-نضع-كل-شيء-في-الذاكرة",text:"Why we do not put everything in memory (لماذا لا نضع كل شيء في الذاكرة)"},{depth:2,id:"two-strategies-for-handling-memory-استراتيجيتان-للتعامل-مع-الذاكرة",text:"Two strategies for handling memory (استراتيجيتان للتعامل مع الذاكرة)"},{depth:2,id:"eviction-who-leaves-when-memory-fills-up-الإخلاء-من-يخرج-حين-تمتلئ-الذاكرة",text:"Eviction: who leaves when memory fills up (الإخلاء: من يخرج حين تمتلئ الذاكرة)"},{depth:2,id:"expiry-is-a-business-decision-not-only-a-technical-one-الصلاحية-قرار-تجاري-لا-تقني-فقط",text:"Expiry is a business decision, not only a technical one (الصلاحية قرار تجاري لا تقني فقط)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],i=`<h2 id="why-we-do-not-put-everything-in-memory-لماذا-لا-نضع-كل-شيء-في-الذاكرة"><bdi>Why we do not put everything in memory </bdi>(لماذا لا نضع كل شيء في الذاكرة)</h2>
<p>الذاكرة الرئيسية سريعة، لكنها محدودة السعة وتفقد محتواها عند انقطاع الطاقة. أي أننا نقايض السعة والدوام بالسرعة. ولهذا لا تحلّ محلّ القرص: فالقرص أبطأ لكنه أكبر ويحفظ البيانات.</p>
<p>ولأن الأدوات التي تحفظ في الذاكرة تفقد محتواها عند التوقّف، فهي نفسها مسؤولة عن بناء نوع من الدوام على القرص، فتحمّل ما حفظته عند الإقلاع ثم تخدم من الذاكرة. والوصول والقراءة والكتابة كلها في الذاكرة، ولهذا تكون سريعة.</p>
<h2 id="two-strategies-for-handling-memory-استراتيجيتان-للتعامل-مع-الذاكرة"><bdi>Two strategies for handling memory </bdi>(استراتيجيتان للتعامل مع الذاكرة)</h2>
<p>الأولى القراءة الكسولة: لا تُحضّر شيئًا مقدّمًا. حين يطلب عميل موردًا، يفحص الخادم ذاكرته المؤقتة، فإن وجد المورد أعاده، وإن غاب جلبه من المصدر الأصلي، ثم حفظه وأعاد الجواب. والمرة التالية تُخدَم من الذاكرة مباشرة.</p>
<pre><code class="language-js"><span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">getProduct</span>(<span class="hljs-params">id</span>) {
  <span class="hljs-keyword">const</span> key = <span class="hljs-string">\`product:<span class="hljs-subst">\${id}</span>\`</span>;
  <span class="hljs-keyword">const</span> cached = <span class="hljs-keyword">await</span> cache.<span class="hljs-title function_">get</span>(key);
  <span class="hljs-keyword">if</span> (cached) <span class="hljs-keyword">return</span> <span class="hljs-title class_">JSON</span>.<span class="hljs-title function_">parse</span>(cached);           <span class="hljs-comment">// إصابة في الذاكرة</span>
  <span class="hljs-keyword">const</span> product = <span class="hljs-keyword">await</span> db.<span class="hljs-property">products</span>.<span class="hljs-title function_">findById</span>(id);  <span class="hljs-comment">// غياب: نقرأ من المصدر</span>
  <span class="hljs-keyword">await</span> cache.<span class="hljs-title function_">set</span>(key, <span class="hljs-title class_">JSON</span>.<span class="hljs-title function_">stringify</span>(product), { <span class="hljs-attr">EX</span>: <span class="hljs-number">3600</span> });
  <span class="hljs-keyword">return</span> product;
}
</code></pre>
<p>الثانية الكتابة المتزامنة: كل تغيير يُكتب في المصدر وفي الذاكرة المؤقتة داخل الطلب نفسه. تكلفتها أن كل عملية كتابة تدفع الثمن مرتين، وميزتها أن الذاكرة لا تُخدّم بيانات قديمة أبدًا.</p>
<pre><code class="language-js"><span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">updateProduct</span>(<span class="hljs-params">id, patch</span>) {
  <span class="hljs-keyword">const</span> product = <span class="hljs-keyword">await</span> db.<span class="hljs-property">products</span>.<span class="hljs-title function_">update</span>(id, patch);
  <span class="hljs-keyword">await</span> cache.<span class="hljs-title function_">set</span>(<span class="hljs-string">\`product:<span class="hljs-subst">\${id}</span>\`</span>, <span class="hljs-title class_">JSON</span>.<span class="hljs-title function_">stringify</span>(product), { <span class="hljs-attr">EX</span>: <span class="hljs-number">3600</span> });
  <span class="hljs-keyword">return</span> product;
}
</code></pre>
<h2 id="eviction-who-leaves-when-memory-fills-up-الإخلاء-من-يخرج-حين-تمتلئ-الذاكرة"><bdi>Eviction: who leaves when memory fills up </bdi>(الإخلاء: من يخرج حين تمتلئ الذاكرة)</h2>
<p>الذاكرة المؤقتة جزء لا كل، ولها سقف. وعند بلوغ السقف لا بدّ من إخراج شيء ليدخل الجديد، وهذا قرار تختاره أنت:</p>
<ul>
<li>بلا إخلاء: لا سياسة، فيرفض المخزن الإضافة عند الامتلاء ويعيد خطأً.</li>
<li>الأقل استخدامًا حديثًا: يخرج المفتاح الأقدم في آخر وصول.</li>
<li>الأقل استخدامًا تكرارًا: يخرج المفتاح الأقل عددًا في الوصول، ولو كان قريب العهد.</li>
<li>المهلة الزمنية: يخرج المفتاح الأقرب إلى انتهاء صلاحيته.</li>
</ul>
<p><img src="/arabic-cs-library/images/backend-first-principles/caching--invalidation-and-tradeoffs--eviction.jpg" alt="رسم المؤلف على السبورة يوضح أن الإخلاء هو باب خروج البيانات القديمة عند امتلاء الذاكرة"></p>
<pre><code class="language-text">maxmemory 256mb
maxmemory-policy allkeys-lru
</code></pre>
<p>والفرق بين السياستين الوسطيين دقيق: الأولى تسأل «متى رآه أحد آخر مرة؟» والثانية تسأل «كم مرة رآه الناس؟». فمفتاح يُقرأ ألف مرة في الصباح ثم لا يُقرأ قد يخرج في الأولى ويبقى في الثانية.</p>
<h2 id="expiry-is-a-business-decision-not-only-a-technical-one-الصلاحية-قرار-تجاري-لا-تقني-فقط"><bdi>Expiry is a business decision, not only a technical one </bdi>(الصلاحية قرار تجاري لا تقني فقط)</h2>
<p>مدة الصلاحية تحدّد مقدار ما تقبل به من قِدَم البيانات. مدة قصيرة تعني بيانات أحدث وحملًا أكبر على المصدر، ومدة طويلة تعني حملًا أقل وخطر تقديم شيء تغيّر. والاختيار يعتمد على سرعة تغيّر البيانات في واقعك، لا على رقم يُنسخ من درس.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=estH64OkwxU&amp;t=2280s">الفيديو على يوتيوب</a></li>
<li><a href="https://redis.io/docs/latest/">توثيق Redis</a></li>
<li><a href="https://redis.io/docs/latest/develop/reference/eviction/">سياسات الإخلاء في Redis</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching">التخزين المؤقت في HTTP من توثيق MDN</a></li>
</ul>
`,p={book:s,chapter:n,chapterTitle:a,slug:e,title:t,headings:l,html:i};export{s as book,n as chapter,a as chapterTitle,p as default,l as headings,i as html,e as slug,t as title};
