const e="backend-first-principles",t="routing",c="ما التوجيه: كيف يجد الطلب طريقه",i="versioning",d="نسخ المسار والتخلّص التدريجي، والمسار الجامع",p=[{depth:2,id:"why-paths-get-copied-لماذا-تنسخ-المسارات",text:"Why paths get copied (لماذا تُنسخ المسارات)"},{depth:2,id:"the-deprecation-window-نافذة-التخلص-التدريجي",text:"The deprecation window (نافذة التخلّص التدريجي)"},{depth:2,id:"the-catch-all-path-المسار-الجامع",text:"The catch-all path (المسار الجامع)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],o=`<h2 id="why-paths-get-copied-لماذا-تنسخ-المسارات"><bdi>Why paths get copied </bdi>(لماذا تُنسخ المسارات)</h2>
<p>يعرض المؤلف طلبين متشابهين: <code>/api/v1/products</code> و<code>/api/v2/products</code>، والفرق الوحيد كلمة <code>v1</code> أو <code>v2</code>.</p>
<p>في الردّ الأول تأتي المصفوفة بكائنات فيها <code>id</code> و<code>name</code> و<code>price</code>، وفي الثاني فيها <code>id</code> و<code>title</code> و<code>price</code>. تغيّر اسم حقل واحد، وهذا تغيير كاسر لمن يعتمد على الاسم القديم.</p>
<p>والسبب الذي يذكره المؤلف عملي: كنت تخدم تطبيق ويب، ثم صار عندك تطبيق هاتف، فاحتجت أن تغيّر شكل الاستجابة. فأمامك طريقان: تغيير المسار كله إلى مسار جديد، أو إضافة نسخة.</p>
<pre><code class="language-text">GET /api/v1/products
GET /api/v2/products
</code></pre>
<p>والنسخ أفضل لأنه يعبّر عن النيّة بوضوح: هذه استجابة النسخة الأولى، وهذه استجابة النسخة الثانية، ولأنك لا تحتاج إلى تغيير المسار كله.</p>
<h2 id="the-deprecation-window-نافذة-التخلص-التدريجي"><bdi>The deprecation window </bdi>(نافذة التخلّص التدريجي)</h2>
<p>ومع النسخ يمكن أن تُخرج النسخة الأولى من الخدمة تدريجيًا: تُرسل إشعارًا إلى مهندسي الواجهة الأمامية بأن النسخة الأولى ستُهمل بعد إصدار الثانية، فيكون لهم وقت يهاجرون فيه إلى الصيغة الجديدة، ثم تُزال الأولى ويأخذ مكانها اسم النسخة الثانية.</p>
<p>فالنتيجة أن عندك طريقًا مستقرًا لإضافة بنية جديدة إلى واجهتك البرمجية، أو لإدخال تغييرات كاسرة، ومعك نافذة يهاجر فيها العملاء.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/routing--versioning--versions.jpg" alt="مقارنة استجابة النسخة الأولى بالثانية في أداة الاعتراض، وقد تغيّر اسم حقل واحد"></p>
<h2 id="the-catch-all-path-المسار-الجامع"><bdi>The catch-all path </bdi>(المسار الجامع)</h2>
<p>في نهاية الدرس يعرض المؤلف مسارًا لا يخدمه الخادم، مثل <code>/api/v3/products</code>. ماذا يفعل الخادم حين لا يجد معالجًا؟</p>
<p>بعد أن يمرّ الطلب على كل مطابقات المسارات والطرق، يبقى مسار جامع في نهايته يُسجَّل على النجمة:</p>
<pre><code class="language-text">GET /api/*  -&gt;  هذا المسار غير موجود
</code></pre>
<p>فأي طلب لم يجد معالجه يصل إلى هذا المعالج، فيردّ رسالة مفهومة للعميل بأن المسار المطلوب غير موجود، بدل أن يبقى الردّ فارغًا كما يحدث افتراضيًا بلا مسار جامع. وغرضه أن يفهم العميل ما جرى لا أن يخمّنه.</p>
<p>وبهذا يكون قد غطّى ما يلزم معرفته في التوجيه قبل الدخول في الشيفرة: معاملات المسار، ومعاملات الاستعلام، والتداخل، والنسخ، والمسار الجامع.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=SubuU1iOC2s&amp;t=1139s">الفيديو على يوتيوب</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP">معرّفات الموارد في الويب، MDN</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc3986.html">مواصفة صيغة المعرّف العام URI، RFC 3986</a></li>
</ul>
`,n={book:e,chapter:t,chapterTitle:c,slug:i,title:d,headings:p,html:o};export{e as book,t as chapter,c as chapterTitle,n as default,p as headings,o as html,i as slug,d as title};
