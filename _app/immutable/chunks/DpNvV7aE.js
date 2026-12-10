const s="backend-first-principles",n="rest-design",a="تصميم واجهة REST كاملة",t="building-endpoints",p="بناء المسارات وشكل الاستجابة",i=[{depth:2,id:"احصر-الأفعال-أولا",text:"احصر الأفعال أولًا"},{depth:2,id:"نفس-المسار-أفعال-مختلفة",text:"نفس المسار، أفعال مختلفة"},{depth:2,id:"شكل-الاستجابة",text:"شكل الاستجابة"},{depth:2,id:"المراجع",text:"المراجع"}],c=`<h2 id="احصر-الأفعال-أولا">احصر الأفعال أولًا</h2>
<p>قبل أن تكتب مسارًا، اسرد الأفعال التي يحتاجها الناس على المورد: إنشاء، وجلب الكل، وجلب واحد، وتعديل، وحذف. ثم اكتب لكل فعل مساره. وليكن واضحًا أنك تصمّم الواجهة، أي العقد الذي سيتعامل به غيرك، لا طريقة تنفيذك الداخلية.</p>
<h2 id="نفس-المسار-أفعال-مختلفة">نفس المسار، أفعال مختلفة</h2>
<p>لاحظ أن مسار المجموعة نفسه يحمل فعلين: <code>GET</code> عليه يعيد القائمة، و<code>POST</code> عليه ينشئ موردًا. والفرق في الفعل، لا في المسار. ومسارات المورد الواحد تأخذ معرّفه في آخرها.</p>
<pre><code class="language-http">GET    /organizations
POST   /organizations
GET    /organizations/:id
PATCH  /organizations/:id
DELETE /organizations/:id
</code></pre>
<h2 id="شكل-الاستجابة">شكل الاستجابة</h2>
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
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=RG6q57DwV8Y&amp;t=3420s">الفيديو على يوتيوب</a></li>
<li><a href="https://restfulapi.net/resource-naming/">قواعد تسمية الموارد في REST</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9110.html">مواصفة HTTP الدلالية، RFC 9110</a></li>
</ul>
`,l={book:s,chapter:n,chapterTitle:a,slug:t,title:p,headings:i,html:c};export{s as book,n as chapter,a as chapterTitle,l as default,i as headings,c as html,t as slug,p as title};
