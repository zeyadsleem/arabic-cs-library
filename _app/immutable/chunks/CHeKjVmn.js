const e="backend-first-principles",n="routing",t="ما التوجيه: كيف يجد الطلب طريقه",d="query-and-nesting",r="معاملات الاستعلام والمسارات المتداخلة",s=[{depth:2,id:"why-we-need-query-parameters-لماذا-نحتاج-معاملات-الاستعلام",text:"Why we need query parameters (لماذا نحتاج معاملات الاستعلام)"},{depth:2,id:"paging-filtering-and-ordering-الترقيم-والتصفية-والترتيب",text:"Paging, filtering and ordering (الترقيم والتصفية والترتيب)"},{depth:2,id:"nested-paths-المسارات-المتداخلة",text:"Nested paths (المسارات المتداخلة)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],a=`<h2 id="why-we-need-query-parameters-لماذا-نحتاج-معاملات-الاستعلام"><bdi>Why we need query parameters </bdi>(لماذا نحتاج معاملات الاستعلام)</h2>
<p>في طلبات <code>POST</code> و<code>PUT</code> جسمٌ نحمله، فنرسل فيه ما نريد من القيم. أما <code>GET</code> فلا جسم له، ومع ذلك نريد أن نرسل إليه قيمة: المستخدم كتب كلمة في حقل البحث، فكيف تصل إلى الخادم؟</p>
<p>يمكن تقنيًا وضعها في المسار، فيصير <code>/api/search/some-value</code>، لكن هذا يصعّب الصيانة ويهدم غرض واجهات <code>REST</code> في التعبير الدلالي، لأن معامل المسار يحمل معنى جزءًا من المورد لا مجرّد قيمة يمرّرها العميل.</p>
<p>فجاءت معاملات الاستعلام: أزواج مفتاح وقيمة تُرسل بعد علامة الاستفهام، وتُستعمل عادةً مع <code>GET</code> لأنها الوسيلة المتاحة لإرسال معطيات عن الطلب.</p>
<pre><code class="language-text">GET /api/search?query=some+value
</code></pre>
<h2 id="paging-filtering-and-ordering-الترقيم-والتصفية-والترتيب"><bdi>Paging, filtering and ordering </bdi>(الترقيم والتصفية والترتيب)</h2>
<p>من أهم استعمالاتها الترقيم. يتلقى الخادم طلب <code>/api/books</code> فيعيد كائنًا فيه <code>data</code> وهي مصفوفة الكتب، ومعه معطيات عن الاستجابة: العدد الكلي، والصفحة الحالية، وعدد الصفحات. ثم يجزّئ الخادم البيانات ويرسل قطعة منها، ولتكن عشرين كتابًا، ويخبر العميل أن مجموع الكتب مائة وأن الصفحة الحالية الأولى وأن الصفحات خمس.</p>
<p>فيعرف العميل كيف يطلب ما بعدها:</p>
<pre><code class="language-text">GET /api/books?page=2&amp;limit=20
</code></pre>
<p>ولم يكن عليه أن يرسل شيئًا في الطلب الأول، لأن للخادم قيمًا افتراضية. وفي الطلب الثاني يقول: أريد الصفحة الثانية. وبهذه الطريقة تُرسل أيضًا معاملات التصفية بمعيارٍ يختاره المستخدم، والترتيب: تصاعديًا أم تنازليًا.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/routing--query-and-nesting--query-params.jpg" alt="طلب البحث بمعامل استعلام في أداة الاعتراض، والمسار كاملًا في أعلى الطلب"></p>
<h2 id="nested-paths-المسارات-المتداخلة"><bdi>Nested paths </bdi>(المسارات المتداخلة)</h2>
<p>التداخل ليس نوعًا من التوجيه، بل عُرف تجده في كل مكان، لأن التعبير الدلالي في واجهات <code>REST</code> يحتاج إلى تداخل الموارد.</p>
<pre><code class="language-text">GET /api/users/123/posts/456
</code></pre>
<p>هنا جزء ثابت هو <code>/api/users</code>، ثم معامل مسار للمستخدم، ثم <code>/posts</code>، ثم معامل مسار للمنشور. والمعنى: بيانات المستخدم ذي المعرّف 123، وما نريد منها: منشوراته، وليس كل منشوراته بل المنشور ذي المعرّف 456.</p>
<p>ويمكن أن نقف عند كل مستوى، ولكل مستوى معالجه الخاص:</p>
<pre><code class="language-text">GET /api/users            -&gt; كل المستخدمين
GET /api/users/123        -&gt; مستخدم واحد
GET /api/users/123/posts  -&gt; منشورات مستخدم واحد
</code></pre>
<p>فالخادم يطابق الطريقة والمسار، ويقابل كل صيغة بمعالج مختلف يعيد معنى مختلفًا. ولهذا يسمّى هذا التداخل: مستويات من المعلومات، كل مستوى يعبّر عن معنى، ويعيد استجابة مختلفة. وهو مريح ومنتشر في كل واجهة برمجية تتجاوز البساطة المتوسطة.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=SubuU1iOC2s&amp;t=553s">الفيديو على يوتيوب</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP">معرّفات الموارد في الويب، MDN</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc3986.html">مواصفة صيغة المعرّف العام URI، RFC 3986</a></li>
</ul>
`,i={book:e,chapter:n,chapterTitle:t,slug:d,title:r,headings:s,html:a};export{e as book,n as chapter,t as chapterTitle,i as default,s as headings,a as html,d as slug,r as title};
