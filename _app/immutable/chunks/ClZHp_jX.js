const s="backend-first-principles",n="openapi",t="عقد يفتح للجميع: توصيف الواجهة بين العملاء والخوادم",a="code-first-vs-design-first",e="code-first أم design-first: أيّهما يسبق الآخر",p=[{depth:2,id:"السؤال-الذي-يبدأ-به-كل-فريق",text:"السؤال الذي يبدأ به كل فريق"},{depth:2,id:"code-first-في-الممارسة",text:"code-first في الممارسة"},{depth:2,id:"design-first-في-الممارسة",text:"design-first في الممارسة"},{depth:2,id:"الحكم-العملي",text:"الحكم العملي"},{depth:2,id:"المراجع",text:"المراجع"}],i=`<h2 id="السؤال-الذي-يبدأ-به-كل-فريق">السؤال الذي يبدأ به كل فريق</h2>
<p>إن كان الملف عقدًا بين الشيفرة والعميل، فأيّهما يكتب أولًا؟ جوابان، وكلاهما مستعمل في الصناعة.</p>
<p>الـ code-first أن تكتب handlers وخدماتك كاملة، ثم يُشتقّ الملف من شيفرتك: إما من تعليقات فوق الـ handler، أو من الأنواع نفسها. والملف هنا ناتج ثانوي عن الشيفرة، لا العكس. والـ design-first، أو contract-first، أن تكتب الملف قبل التنفيذ، ثم يتبع الخادم والعميل والاختبارات ما في الملف.</p>
<h2 id="code-first-في-الممارسة">code-first في الممارسة</h2>
<p>صورتان للطريقة نفسها. الأولى تعليقات توضع فوق الـ handler ثم يقرأها parser فيولّد الملف. والثانية — وهي الأنظف في رأي صاحب الفيديو — أن تكتب الـ schemas في الشيفرة نفسها بكائنات، ثم تربطها بالمسارات والـ methods، ثم يولّد مولدٌ الملف من ذلك.</p>
<pre><code class="language-ts"><span class="hljs-keyword">const</span> contract = {
  <span class="hljs-attr">getTask</span>: {
    <span class="hljs-attr">method</span>: <span class="hljs-string">&#x27;GET&#x27;</span>,
    <span class="hljs-attr">path</span>: <span class="hljs-string">&#x27;/api/tasks/:id&#x27;</span>,
    <span class="hljs-attr">responses</span>: { <span class="hljs-number">200</span>: <span class="hljs-title class_">TaskSchema</span>, <span class="hljs-number">404</span>: <span class="hljs-title class_">ErrorSchema</span> },
  },
} <span class="hljs-keyword">as</span> <span class="hljs-keyword">const</span>;
<span class="hljs-comment">// openapi.json is generated from this object, never hand-written</span>
</code></pre>
<p>والفكرة أن تعتمد على الشيفرة لا على التعليقات، لأن الشيفرة أصعب في الانحراف: من يغيّر التعليق لا يخالف شيئًا، ومن يغيّر الكائن يخالف شيئًا يُرى. وفي بايثون يفعل إطار FastAPI الشيء نفسه: يقرأ الـ handler ويولّد الملف ويخدمه.</p>
<h2 id="design-first-في-الممارسة">design-first في الممارسة</h2>
<p>هنا الملف أولًا، ثم تتفرّع عنه أشياء كثيرة: نسخة وهمية يبني عليها فريق الواجهة قبل أن يوجد التنفيذ، وأنواع للعميل، وواجهات للخادم، ووثيقة تفاعلية، واختبار عقد. ولهذا يقول صاحب الفيديو إنه بدأ بالـ code-first لأنه كان يضع الملف فوق شيفرة قائمة، ثم صار يبدأ كل مشروع جديد بالـ contract-first.</p>
<p>والسبب العملي: العقد يحرّر الفريقين من الانتظار. تتفقان على العقد، ثم يعمل الخادم والعميل بالتوازي، ولا يحتاج أحدهما أن ينتظر الآخر.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/openapi--code-first-vs-design-first--generator.jpg" alt="لقطة من الفيديو تظهر مقارنة بين مسارين لتوليد الملف: تعليقات فوق handler تُقرأ بـ parser، وكائنات في الشيفرة تُقرأ بـ generator، وتحتهما ملاحظة أن الشيفرة أفضل من التعليقات وأسهل صيانة"></p>
<h2 id="الحكم-العملي">الحكم العملي</h2>
<p>الطريقتان تصلان إلى الملف نفسه. والفرق في أيّهما يملك الحقيقة: في الـ code-first الحقيقة في الشيفرة والملف يتبعها، وفي الـ design-first الحقيقة في الملف والشيفرة تتبعه. والأهم في الحالتين أن يكون هناك مصدر واحد، لا ثلاثة كما بدأنا الفصل.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=CwKsU84jIWs&amp;t=1250s">الفيديو على يوتيوب</a></li>
<li><a href="https://spec.openapis.org/oas/latest.html">مواصفة OpenAPI</a></li>
</ul>
`,r={book:s,chapter:n,chapterTitle:t,slug:a,title:e,headings:p,html:i};export{s as book,n as chapter,t as chapterTitle,r as default,p as headings,i as html,a as slug,e as title};
