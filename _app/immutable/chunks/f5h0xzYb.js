const s="backend-first-principles",a="databases",n="إتقان قواعد البيانات مع Postgres",e="transactions-and-queries",p="بيانات تجريبية واستعلامات تُكتب ببارامترات",l=[{depth:2,id:"املأ-القاعدة-قبل-أن-تبني-عليها",text:"املأ القاعدة قبل أن تبني عليها"},{depth:2,id:"البارامترات-لا-النصوص",text:"البارامترات لا النصوص"},{depth:2,id:"القائمة-كما-ستستعمل",text:"القائمة كما ستُستعمل"},{depth:2,id:"المراجع",text:"المراجع"}],t=`<h2 id="املأ-القاعدة-قبل-أن-تبني-عليها">املأ القاعدة قبل أن تبني عليها</h2>
<p>قبل أن تكتب واجهة، تحتاج بيانات تُجرّب عليها. والطريقة التي يعرضها: ترحيل خاص بالبيانات التجريبية، لا إدخال يدوي في أداة رسومية.</p>
<pre><code class="language-sql"><span class="hljs-keyword">INSERT INTO</span> users (email, full_name)
<span class="hljs-keyword">VALUES</span> (<span class="hljs-string">&#x27;jane@example.com&#x27;</span>, <span class="hljs-string">&#x27;Jane&#x27;</span>),
       (<span class="hljs-string">&#x27;john@example.com&#x27;</span>, <span class="hljs-string">&#x27;John&#x27;</span>)
RETURNING id, email;
</code></pre>
<p>ولاحظ الإرجاع: الاستعلام يعيد المعرّفات والبريد، فتستطيع أن تبني بها صفوفًا في جدول آخر في الخطوة التالية، بدلًا من البحث عنها مرة أخرى.</p>
<h2 id="البارامترات-لا-النصوص">البارامترات لا النصوص</h2>
<p>وفي بناء الاستعلامات، القاعدة التي تحمي من الحقن: لا تُلصق قيمة العميل في نصّ الاستعلام. مرّرها بارامتر، ودع المكتبة تتولى التهريب.</p>
<pre><code class="language-sql"><span class="hljs-keyword">SELECT</span> id, email <span class="hljs-keyword">FROM</span> users
<span class="hljs-keyword">WHERE</span> full_name ILIKE $<span class="hljs-number">1</span> <span class="hljs-operator">||</span> <span class="hljs-string">&#x27;%&#x27;</span>
<span class="hljs-keyword">ORDER</span> <span class="hljs-keyword">BY</span> created_at <span class="hljs-keyword">DESC</span>
LIMIT $<span class="hljs-number">2</span> <span class="hljs-keyword">OFFSET</span> $<span class="hljs-number">3</span>;
</code></pre>
<h2 id="القائمة-كما-ستستعمل">القائمة كما ستُستعمل</h2>
<p>الاستعلام أعلاه ليس مثالًا مجرّدًا: فيه تصفية بحرف البداية، وترتيب، وتقطيع إلى صفحات. وهي الأشياء الثلاثة نفسها التي تحتاجها كل واجهة قائمة، ولهذا يبنيها المؤلف هنا على بيانات حقيقية ثم يربطها بالواجهة.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/databases--transactions-and-queries--params.jpg" alt="عرض المؤلف لجدول المستخدمين بعد تعبئته ببيانات تجريبية، وفوقه معاملات الاستعلام: الصفحة والحد وحرف البداية والترتيب"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=F7Vwp2Xo5Do&amp;t=6000s">الفيديو على يوتيوب</a></li>
<li><a href="https://www.postgresql.org/docs/current/">توثيق PostgreSQL الرسمي</a></li>
<li><a href="https://www.postgresql.org/docs/current/queries.html">الاستعلامات في PostgreSQL</a></li>
</ul>
`,r={book:s,chapter:a,chapterTitle:n,slug:e,title:p,headings:l,html:t};export{s as book,a as chapter,n as chapterTitle,r as default,l as headings,t as html,e as slug,p as title};
