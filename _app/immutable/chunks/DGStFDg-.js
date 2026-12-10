const s="backend-first-principles",n="rest-design",a="تصميم واجهة REST كاملة",t="building-endpoints",e="بناء المسارات وشكل الاستجابة",p=[{depth:2,id:"bound-the-actions-first-احصر-الأفعال-أولا",text:"Bound the actions first (احصر الأفعال أولًا)"},{depth:2,id:"the-same-path-different-actions-نفس-المسار-أفعال-مختلفة",text:"The same path, different actions (نفس المسار، أفعال مختلفة)"},{depth:2,id:"the-shape-of-the-response-شكل-الاستجابة",text:"The shape of the response (شكل الاستجابة)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],i=`<h2 id="bound-the-actions-first-احصر-الأفعال-أولا"><bdi>Bound the actions first </bdi>(احصر الأفعال أولًا)</h2>
<p>قبل أن تكتب مسارًا، اسرد الأفعال التي يحتاجها الناس على المورد: إنشاء، وجلب الكل، وجلب واحد، وتعديل، وحذف. ثم اكتب لكل فعل مساره. وليكن واضحًا أنك تصمّم الواجهة، أي العقد الذي سيتعامل به غيرك، لا طريقة تنفيذك الداخلية.</p>
<h2 id="the-same-path-different-actions-نفس-المسار-أفعال-مختلفة"><bdi>The same path, different actions </bdi>(نفس المسار، أفعال مختلفة)</h2>
<p>لاحظ أن مسار المجموعة نفسه يحمل فعلين: <code>GET</code> عليه يعيد القائمة، و<code>POST</code> عليه ينشئ موردًا. والفرق في الفعل، لا في المسار. ومسارات المورد الواحد تأخذ معرّفه في آخرها.</p>
<pre><code class="language-http">GET    /organizations
POST   /organizations
GET    /organizations/:id
PATCH  /organizations/:id
DELETE /organizations/:id
</code></pre>
<h2 id="the-shape-of-the-response-شكل-الاستجابة"><bdi>The shape of the response </bdi>(شكل الاستجابة)</h2>
<p>الإنشاء الناجح يعيد <code>201</code>، ومعها المورد كما صار في القاعدة، بمعرّفه وتاريخ إنشائه. والقائمة لا تعيد مصفوفة عارية، بل غلافًا فيه البيانات وعددها الكلي والصفحة وعدد الصفحات.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/rest-design--building-endpoints--create.jpg" alt="عرض المؤلف لطلب إنشاء منظمة في أداة استدعاء الواجهة، والاستجابة تحمل رمز 201 والمورد الجديد"></p>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;data&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;total&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">0</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;page&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">1</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;totalPages&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">0</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<p>وهذا الغلاف ليس تزيّنًا: العميل يحتاج أن يعرف كم بقي، وأي صفحة يقرأ الآن، قبل أن يرسم شاشة الترقيم.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=RG6q57DwV8Y&amp;t=3420s">الفيديو على يوتيوب</a></li>
<li><a href="https://restfulapi.net/resource-naming/">قواعد تسمية الموارد في REST</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9110.html">مواصفة HTTP الدلالية، RFC 9110</a></li>
</ul>
`,o={book:s,chapter:n,chapterTitle:a,slug:t,title:e,headings:p,html:i};export{s as book,n as chapter,a as chapterTitle,o as default,p as headings,i as html,t as slug,e as title};
