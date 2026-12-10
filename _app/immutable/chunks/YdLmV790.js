const e="use-the-index-luke",n="sql-clustering-index-organized-clustered-index",s="المنظّمة بفهرسة والفهارس المُجمَّعة",o="index",a="Index-Organized Tables and Clustered Indexes (الجداول المنظَّمة بالفهرس والفهارس العنقودية)",d=[{depth:2,id:"why-secondary-indexes-have-no-rowid-لماذا-لا-تحتوي-الفهارس-الثانوية-على-rowid",text:"Why Secondary Indexes have no ROWID (لماذا لا تحتوي الفهارس الثانوية على ROWID)"}],p=`<p>ينفّذ <a href="/arabic-cs-library/book/use-the-index-luke/sql-clustering-index-only-scan-covering-index/index">مسح الفهرس فقط</a> عبارة SQL باستخدام البيانات المكرّرة المخزّنة في الفهرس فقط. ولا حاجة إلى البيانات الأصلية في <a href="/arabic-cs-library/book/use-the-index-luke/sql-glossary-heap-table/index">جدول الكومة</a>. وإذا أخذنا هذا المفهوم إلى المستوى التالي ووضعنا جميع الأعمدة في الفهرس، فقد تتساءل عن سبب حاجتنا إلى جدول الكومة أصلاً.</p>
<p>بل إن بعض قواعد البيانات تستطيع فعلاً استخدام فهرس مخزناً رئيسياً للجدول. وتسمّي قاعدة بيانات Oracle هذا المفهوم <em>الجداول المنظَّمة بالفهرس</em> (index-organized tables — IOT)، بينما تستخدم قواعد بيانات أخرى مصطلح <em>الفهرس العنقودي</em> (clustered index). وفي هذا القسم نستخدم المصطلحين بحسب الحاجة، إما للتأكيد على خصائص الجدول وإما على خصائص الفهرس.</p>
<p>فالجدول المنظَّم بالفهرس إذن فهرس شجرة B بلا جدول كومة. وينتج عن ذلك فائدتان: (1) توفير المساحة اللازمة لبنية الكومة؛ (2) أن كل وصول إلى فهرس عنقودي يصبح تلقائياً مسحاً للفهرس فقط. والفائدتان تبدوان واعدتين، لكنهما بالكاد قابلة للتحقيق عملياً.</p>
<h4><bdi>If you like this page, you might also like … </bdi>(إن أعجبك هذا الموضوع، قد يعجبك أيضاً…)</h4>
<p>… أن <a href="https://winand.at/lists">تشترك في <strong>القوائم البريدية</strong></a>، و<a href="https://use-the-index-luke.com/shop">تحصل على <strong>ملصقات مجانية</strong></a>، و<a href="https://sql-performance-explained.com/?utm_source=use-the-index-luke.com&amp;utm_campaign=sec-index-organized-table&amp;utm_medium=web">تشتري <strong>كتابي</strong></a>، أو <a href="https://winand.at/sql-training/open-online-class">تنضم إلى <strong>دورة تدريبية</strong></a>.</p>
<p>وتظهر عيوب الجدول المنظَّم بالفهرس عند إنشاء فهرس آخر على الجدول نفسه. فقياساً على الفهرس العادي، يشير ما يسمى <em>الفهرس الثانوي</em> (secondary index) إلى بيانات الجدول الأصلية — المخزّنة في الفهرس العنقودي. وهناك لا تُخزَّن البيانات تخزيناً ثابتاً كما في جدول الكومة، بل يمكن أن تنتقل في أي وقت للحفاظ على ترتيب الفهرس. ولذلك لا يمكن تخزين الموقع الفيزيائي للصفوف في الجدول المنظَّم بالفهرس داخل الفهرس الثانوي، ويجب على قاعدة البيانات استخدام مفتاح منطقي بدلاً منه.</p>
<p>تعرض الأشكال التالية بحثاً في الفهرس للعثور على جميع المبيعات في 23 مايو 2012. وللمقارنة، سننظر أولاً إلى <a href="#fig-heap-index">الشكل 5.2</a> الذي يوضح العملية عند استخدام جدول كومة. ويتضمن التنفيذ خطوتين: (1) <code>INDEX RANGE SCAN</code>، (2) <code>TABLE ACCESS BY INDEX ROWID</code>.</p>
<p>الشكل 5.2 الوصول عبر الفهرس إلى جدول كومة</p>
<p>ومع أن الوصول إلى الجدول قد يصبح عنق زجاجة، فهو يبقى محدوداً بعملية قراءة واحدة لكل صف لأن الفهرس يحتوي <code>ROWID</code> كمؤشر مباشر إلى صف الجدول؛ فتستطيع قاعدة البيانات تحميل الصف من جدول الكومة فوراً لأن الفهرس يملك موضعه الدقيق. لكن الصورة تتغير عند استخدام فهرس ثانوي على جدول منظَّم بالفهرس؛ إذ لا يخزّن الفهرس الثانوي مؤشراً فيزيائياً (<code>ROWID</code>) بل قيم مفاتيح الفهرس العنقودي فقط — أي ما يسمى <em>مفتاح العنقدة</em> (clustering key)، وهو غالباً المفتاح الأساسي للجدول المنظَّم بالفهرس.</p>
<h2 id="why-secondary-indexes-have-no-rowid-لماذا-لا-تحتوي-الفهارس-الثانوية-على-rowid"><bdi>Why Secondary Indexes have no <code>ROWID</code> </bdi>(لماذا لا تحتوي الفهارس الثانوية على <code>ROWID</code>)</h2>
<p>سيكون من المرغوب فيه أن يملك الفهرس الثانوي أيضاً مؤشراً مباشراً إلى صف الجدول. لكن ذلك ممكن فقط إذا بقي صف الجدول في مواضع تخزين ثابتة، وهو للأسف غير ممكن إذا كان الصف جزءاً من بنية فهرس تُحافظ على ترتيبها؛ فالحفاظ على ترتيب الفهرس يتطلب نقل الصفوف أحياناً. وينطبق ذلك أيضاً على العمليات التي لا تؤثر في الصف نفسه؛ فقد تشقّ عبارة <code>insert</code> مثلاً عقدة ورقية للحصول على مساحة للمدخل الجديد، ويعني ذلك نقل بعض المدخلات إلى كتلة بيانات جديدة في مكان مختلف.</p>
<p>أما جدول الكومة فلا يحافظ على الصفوف بأي ترتيب؛ إذ تحفظ قاعدة البيانات المدخلات الجديدة حيث تجد مساحة كافية. وما إن تُكتب البيانات حتى لا تنتقل في جداول الكومة.</p>
<p>والوصول إلى فهرس ثانوي لا يعيد <code>ROWID</code> بل مفتاحاً منطقياً للبحث في الفهرس العنقودي. غير أن وصولاً واحداً لا يكفي للبحث في الفهرس العنقودي — فهو يتطلب اجتياز الشجرة كاملاً. ويعني ذلك أن الوصول إلى جدول عبر فهرس ثانوي يبحث في فهرسين: الفهرس الثانوي مرة واحدة (<code>INDEX RANGE SCAN</code>)، ثم الفهرس العنقودي <em>مقابل كل صف</em> يُعثر عليه في الفهرس الثانوي (<code>INDEX UNIQUE SCAN</code>).</p>
<p>الشكل 5.3 فهرس ثانوي على جدول منظَّم بالفهرس</p>
<p>يوضح <a href="#fig-secondary-index">الشكل 5.3</a> بوضوح أن شجرة B للفهرس العنقودي تقف بين الفهرس الثانوي وبيانات الجدول.</p>
<p>والوصول إلى جدول منظَّم بالفهرس عبر فهرس ثانوي غير فعّال أبداً، ويمكن منعه بالطريقة نفسها التي يُمنع بها الوصول إلى جدول الكومة: باستخدام <a href="/arabic-cs-library/book/use-the-index-luke/sql-clustering-index-only-scan-covering-index/index">مسح الفهرس فقط</a> — ويوصف في هذه الحالة بأنه «مسح الفهرس الثانوي فقط». بل إن المكسب الأدائي لمسح الفهرس فقط أكبر؛ لأنه لا يمنع وصولاً واحداً فحسب، بل يمنع عملية <code>INDEX UNIQUE SCAN</code> كاملة.</p>
<h4><bdi>Important </bdi>(مهم)</h4>
<p>الوصول إلى جدول منظَّم بالفهرس عبر فهرس ثانوي غير فعّال أبداً.</p>
<p>وبهذا المثال نرى أيضاً أن قواعد البيانات تستغل كل التكرارات المتاحة لها. وتذكّر أن الفهرس الثانوي يخزّن مفتاح العنقدة في كل مدخل من مدخلاته؛ ومن ثمّ يمكننا الاستعلام عن مفتاح العنقدة من فهرس ثانوي دون الوصول إلى الجدول المنظَّم بالفهرس:</p>
<pre><code class="language-sql"><span class="hljs-keyword">SELECT</span> sale_id
  <span class="hljs-keyword">FROM</span> sales_iot
 <span class="hljs-keyword">WHERE</span> sale_date <span class="hljs-operator">=</span> ?
</code></pre>
<pre><code>-------------------------------------------------
| Id | Operation        | Name           | Cost |
-------------------------------------------------
|  0 | SELECT STATEMENT |                |    4 |
|* 1 |  INDEX RANGE SCAN| SALES_IOT_DATE |    4 |
-------------------------------------------------

Predicate Information (identified by operation id):
---------------------------------------------------
   1 - access(&quot;SALE_DATE&quot;=:DT)
</code></pre>
<p>الجدول <code>SALES_IOT</code> جدول منظَّم بالفهرس يستخدم <code>SALE_ID</code> مفتاحاً للعنقدة. ومع أن الفهرس <code>SALE_IOT_DATE</code> على العمود <code>SALE_DATE</code> وحده، فإنه يحتفظ بنسخة من مفتاح العنقدة <code>SALE_ID</code> فيستطيع تلبية الاستعلام باستخدام الفهرس الثانوي وحده.</p>
<p>وعند اختيار أعمدة أخرى، يجب على قاعدة البيانات تنفيذ <code>INDEX UNIQUE SCAN</code> على الفهرس العنقودي مقابل كل صف:</p>
<pre><code class="language-sql"><span class="hljs-keyword">SELECT</span> eur_value
  <span class="hljs-keyword">FROM</span> sales_iot
 <span class="hljs-keyword">WHERE</span> sale_date <span class="hljs-operator">=</span> ?
</code></pre>
<pre><code>---------------------------------------------------
| Id  | Operation         | Name           | Cost |
---------------------------------------------------
|   0 | SELECT STATEMENT  |                |   13 |
|*  1 |  INDEX UNIQUE SCAN| SALES_IOT_PK   |   13 |
|*  2 |   INDEX RANGE SCAN| SALES_IOT_DATE |    4 |
---------------------------------------------------

Predicate Information (identified by operation id):
---------------------------------------------------
   1 - access(&quot;SALE_DATE&quot;=:DT)
   2 - access(&quot;SALE_DATE&quot;=:DT)
</code></pre>
<p>والجداول المنظَّمة بالفهرس والفهارس العنقودية، في نهاية المطاف، ليست بالنفع الذي تبدو عليه للوهلة الأولى؛ فتحسينات الأداء على الفهرس العنقودي تُفقد بسهولة عند استخدام فهرس ثانوي. ومفتاح العنقدة أطول عادةً من <code>ROWID</code>، فتكون الفهارس الثانوية أكبر مما لو كانت على جدول كومة، ما يلغي غالباً التوفير الناتج عن حذف جدول الكومة. وتكاد قوة الجداول المنظَّمة بالفهرس والفهارس العنقودية تقتصر على الجداول التي لا تحتاج إلى فهرس ثانٍ؛ أما جداول الكومة فتتميز بتوفير نسخة رئيسية ثابتة يسهل الإشارة إليها.</p>
<h4><bdi>Important </bdi>(مهم)</h4>
<p>الجداول التي لها فهرس واحد فقط أفضل تنفيذ لها هو الفهارس العنقودية أو الجداول المنظَّمة بالفهرس.</p>
<p>أما الجداول التي لها فهارس أكثر فقد تستفيد غالباً من جداول الكومة؛ إذ يمكنك مع ذلك استخدام مسح الفهرس فقط لتجنّب الوصول إلى الجدول، فيمنحك ذلك أداء <code>select</code> لفهرس عنقودي دون إبطاء الفهارس الأخرى.</p>
<p>ودعم قواعد البيانات للجداول المنظَّمة بالفهرس والفهارس العنقودية غير متسق أبداً. وتشرح النظرة العامة التالية أهم الخصائص.</p>
<p>Db2 (LUW) ليس في Db2 جداول منظَّمة بالفهرس، لكنه يستخدم مصطلح «الفهرس العنقودي» لميزة مختلفة؛ فهو يستخدم جدول كومة، لكنه يحاول <code>insert</code> الصفوف الجديدة في الكتلة نفسها التي توجد فيها صفوف مجاورة في الفهرس.</p>
<p>MySQL</p>
<p>يستخدم محرّك MyISAM جداول الكومة فقط، بينما يستخدم محرّك InnoDB الفهارس العنقودية دائماً. ويعني ذلك أنه ليس لديك خيار مباشر.</p>
<p>Oracle</p>
<p>تستخدم قاعدة بيانات Oracle جداول الكومة افتراضياً. ويمكن إنشاء جداول منظَّمة بالفهرس باستخدام جملة <code>ORGANIZATION INDEX</code>:</p>
<pre><code class="language-sql"><span class="hljs-keyword">CREATE TABLE</span> (
   id    NUMBER <span class="hljs-keyword">NOT NULL</span> <span class="hljs-keyword">PRIMARY KEY</span>,
   [...]
) ORGANIZATION INDEX
</code></pre>
<p>وتستخدم قاعدة بيانات Oracle المفتاح الأساسي دائماً مفتاحاً للعنقدة.</p>
<p>PostgreSQL</p>
<p>يستخدم PostgreSQL جداول الكومة فقط.</p>
<p>غير أنه يمكنك استخدام <a href="https://www.postgresql.org/docs/current/sql-cluster.html">جملة <code>CLUSTER</code> لمواءمة محتويات جدول الكومة مع فهرس</a>.</p>
<p>SQL Server</p>
<p>تستخدم SQL Server افتراضياً فهارس عنقودية (جداول منظَّمة بالفهرس) مستخدمةً المفتاح الأساسي مفتاحاً للعنقدة. ومع ذلك يمكنك استخدام أعمدة اعتباطية لمفتاح العنقدة — <a href="https://learn.microsoft.com/en-us/previous-versions/sql/sql-server-2008-r2/ms177484(v=sql.105)">حتى أعمدة غير فريدة</a>.</p>
<p>ولإنشاء جدول كومة يجب استخدام جملة <code>NONCLUSTERED</code> في تعريف المفتاح الأساسي:</p>
<pre><code class="language-sql"><span class="hljs-keyword">CREATE TABLE</span> (
   id    NUMBER <span class="hljs-keyword">NOT NULL</span>,
   [...]
   <span class="hljs-keyword">CONSTRAINT</span> pk <span class="hljs-keyword">PRIMARY KEY</span> NONCLUSTERED (id)
)
</code></pre>
<p>ويؤدي إسقاط فهرس عنقودي إلى تحويل الجدول إلى جدول كومة.</p>
<p>وغالباً ما يسبّب السلوك الافتراضي في SQL Server مشكلات أداء عند استخدام فهارس ثانوية.</p>
`,c={book:e,chapter:n,chapterTitle:s,slug:o,title:a,headings:d,html:p};export{e as book,n as chapter,s as chapterTitle,c as default,d as headings,p as html,o as slug,a as title};
