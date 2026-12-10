const e="use-the-index-luke",n="sql-where-clause-the-equals-operator-slow-indexes-part-ii",s="الفهارس البطيئة، الجزء الثاني",a="index",o="Slow Indexes, Part II (الفهارس البطيئة، الجزء الثاني)",t=[{depth:2,id:"the-query-optimizer-محسن-الاستعلام",text:"The Query Optimizer (مُحسِّن الاستعلام)"},{depth:2,id:"example-21-execution-plan-with-revised-primary-key-index-مثال-21-خطة-تنفيذ-مع-فهرس-المفتاح-الأساسي-المنقح",text:"Example 2.1 Execution Plan with Revised Primary Key Index (مثال 2.1 خطة تنفيذ مع فهرس المفتاح الأساسي المُنقّح)"},{depth:2,id:"statistics-الإحصاءات",text:"Statistics (الإحصاءات)"},{depth:2,id:"example-22-execution-plan-with-dedicated-index-مثال-22-خطة-تنفيذ-مع-فهرس-مخصص",text:"Example 2.2 Execution Plan with Dedicated Index (مثال 2.2 خطة تنفيذ مع فهرس مخصّص)"}],d=`<p>شرح <a href="/arabic-cs-library/book/use-the-index-luke/sql-where-clause-the-equals-operator-concatenated-keys/index">القسم السابق</a> كيفية الحصول على منافع إضافية من فهرس موجود عبر تغيير ترتيب أعمدته، لكن المثال نظر في عبارتي SQL فقط. غير أن تغيير فهرس قد يؤثر في جميع الاستعلامات على الجدول المفهرس. ويشرح هذا القسم الطريقة التي تختار بها قواعد البيانات فهرساً، ويوضّح الآثار الجانبية المحتملة عند تغيير الفهارس الموجودة.</p>
<p>حسّن فهرس <code>EMPLOYEES_PK</code> المعتمد أداء جميع الاستعلامات التي تبحث بالشركة الفرعية وحدها. لكنه صالح لجميع الاستعلامات التي تبحث بـ<code>SUBSIDIARY_ID</code>—بغض النظر عن وجود أي معايير بحث إضافية. ويعني ذلك أن الفهرس يصبح صالحاً لاستعلامات كانت تستخدم فهرساً آخر مع جزء آخر من عبارة <code>where</code>. وفي هذه الحالة، إذا توفرت مسارات وصول متعددة، فمهمة المُحسِّن (optimizer) اختيار الأفضل.</p>
<h2 id="the-query-optimizer-محسن-الاستعلام"><bdi>The Query Optimizer </bdi>(مُحسِّن الاستعلام)</h2>
<p>مُحسِّن الاستعلام (query optimizer)، أو مخطِّط الاستعلام (query planner)، هو مكوّن قاعدة البيانات (database) الذي يحوّل عبارة SQL إلى خطة تنفيذ. وتسمى هذه العملية أيضاً <em>الترجمة</em> (compiling) أو <em>التحليل</em> (parsing). وهناك نوعان متميزان من المُحسِّنات.</p>
<p><em>المُحسِّنات القائمة على التكلفة</em> (cost-based optimizers — CBO) تولّد صوراً كثيرة لخطة التنفيذ وتحسب قيمة <em>تكلفة</em> (cost) لكل خطة. ويستند حساب التكلفة إلى العمليات المستخدمة وأعداد الصفوف المقدّرة. وفي النهاية تكون قيمة التكلفة هي المرجع لاختيار «أفضل» خطة تنفيذ.</p>
<p><em>المُحسِّنات القائمة على القواعد</em> (rule-based optimizers — RBO) تولّد خطة التنفيذ باستخدام مجموعة قواعد ثابتة. والمُحسِّنات القائمة على القواعد أقل مرونة ونادراً ما تُستخدم اليوم.</p>
<p>قد يكون لتغيير فهرس آثار جانبية غير سارة أيضاً. في مثالنا، أصبح تطبيق دليل الهاتف الداخلي بطيئاً جداً منذ الاندماج. وحدّد التحليل الأول الاستعلام التالي سبباً للتباطؤ:</p>
<pre><code class="language-sql"><span class="hljs-keyword">SELECT</span> first_name, last_name, subsidiary_id, phone_number
  <span class="hljs-keyword">FROM</span> employees
 <span class="hljs-keyword">WHERE</span> last_name  <span class="hljs-operator">=</span> <span class="hljs-string">&#x27;WINAND&#x27;</span>
   <span class="hljs-keyword">AND</span> subsidiary_id <span class="hljs-operator">=</span> <span class="hljs-number">30</span>
</code></pre>
<p>وخطة التنفيذ هي:</p>
<h2 id="example-21-execution-plan-with-revised-primary-key-index-مثال-21-خطة-تنفيذ-مع-فهرس-المفتاح-الأساسي-المنقح"><bdi>Example 2.1 Execution Plan with Revised Primary Key Index </bdi>(مثال 2.1 خطة تنفيذ مع فهرس المفتاح الأساسي المُنقّح)</h2>
<pre><code>---------------------------------------------------------------
|Id |Operation                   | Name         | Rows | Cost |
---------------------------------------------------------------
| 0 |SELECT STATEMENT            |              |    1 |   30 |
|*1 | TABLE ACCESS BY INDEX ROWID| EMPLOYEES    |    1 |   30 |
|*2 |  INDEX RANGE SCAN          | EMPLOYEES_PK |   40 |    2 |
---------------------------------------------------------------

Predicate Information (identified by operation id):
---------------------------------------------------
  1 - filter(&quot;LAST_NAME&quot;='WINAND')
  2 - access(&quot;SUBSIDIARY_ID&quot;=30)
</code></pre>
<p>تستخدم خطة التنفيذ فهرساً وقيمة تكلفة إجمالية مقدارها 30. حتى هنا، كل شيء جيد. غير أنه مثير للريبة أنها تستخدم الفهرس الذي غيّرناه للتو—وهذا سبب كافٍ للاشتباه بأن تغيير الفهرس هو ما سبّب مشكلة الأداء، خصوصاً مع تذكّر تعريف الفهرس القديم—فقد كان يبدأ بالعمود <code>EMPLOYEE_ID</code> وهو ليس جزءاً من عبارة <code>where</code> على الإطلاق. ولم يكن الاستعلام يستطيع استخدام ذلك الفهرس قبل ذلك.</p>
<p>ولمزيد من التحليل، سيكون من الجيد مقارنة خطة التنفيذ قبل التغيير وبعده. وللحصول على خطة التنفيذ الأصلية، يمكننا ببساطة نشر تعريف الفهرس القديم مرة أخرى، غير أن معظم قواعد البيانات تقدّم طريقة أبسط لمنع استخدام فهرس في استعلام معين. ويستخدم المثال التالي <em>تلميح مُحسِّن</em> (optimizer hint) في Oracle لهذا الغرض.</p>
<pre><code class="language-sql"><span class="hljs-keyword">SELECT</span> <span class="hljs-comment">/*+ NO_INDEX(EMPLOYEES EMPLOYEES_PK) */</span> 
       first_name, last_name, subsidiary_id, phone_number
  <span class="hljs-keyword">FROM</span> employees
 <span class="hljs-keyword">WHERE</span> last_name  <span class="hljs-operator">=</span> <span class="hljs-string">&#x27;WINAND&#x27;</span>
   <span class="hljs-keyword">AND</span> subsidiary_id <span class="hljs-operator">=</span> <span class="hljs-number">30</span>
</code></pre>
<p>خطة التنفيذ التي كانت مستخدمة على الأرجح قبل تغيير الفهرس لم تكن تستخدم فهرساً على الإطلاق:</p>
<pre><code>----------------------------------------------------
| Id | Operation         | Name      | Rows | Cost |
----------------------------------------------------
|  0 | SELECT STATEMENT  |           |    1 |  477 |
|* 1 |  TABLE ACCESS FULL| EMPLOYEES |    1 |  477 |
----------------------------------------------------

Predicate Information (identified by operation id):
---------------------------------------------------
   1 - filter(&quot;LAST_NAME&quot;='WINAND' AND &quot;SUBSIDIARY_ID&quot;=30)
</code></pre>
<p>ورغم أن <code>TABLE ACCESS FULL</code> يجب أن يقرأ الجدول كاملاً ويعالجه، فإنه يبدو أسرع من استخدام الفهرس في هذه الحالة. وهذا غير معتاد بشكل خاص لأن الاستعلام يطابق صفاً واحداً فقط. فاستخدام فهرس للعثور على صف واحد يجب أن يكون أسرع بكثير من مسح كامل للجدول، لكنه ليس كذلك هنا. ويبدو أن الفهرس بطيء.</p>
<p>في مثل هذه الحالات، من الأفضل المرور على كل خطوة من خطوات خطة التنفيذ الإشكالية. والخطوة الأولى هي <code>INDEX RANGE SCAN</code> على فهرس <code>EMPLOYEES_PK</code>. وهذا الفهرس لا يغطي العمود <code>LAST_NAME</code>—فـ<code>INDEX RANGE SCAN</code> لا يمكنه مراعاة مرشّح <code>SUBSIDIARY_ID</code> وحده؛ وتُظهر قاعدة بيانات Oracle ذلك في منطقة «معلومات المُسندات» (Predicate Information)—المدخل «2» من خطة التنفيذ. وهناك يمكنك رؤية الشروط المطبَّقة على كل عملية.</p>
<h4><bdi>Tip </bdi>(نصيحة)</h4>
<p>يشرح <a href="/arabic-cs-library/book/use-the-index-luke/sql-explain-plan/index">الملحق أ، «<em>خطط التنفيذ</em>»</a> كيفية العثور على «معلومات المُسندات» في قواعد بيانات أخرى.</p>
<p>يطبّق <code>INDEX RANGE SCAN</code> ذو معرّف العملية 2 (<a href="#ex-plan-revised-pk">المثال 2.1</a>) مرشّح <code>SUBSIDIARY_ID=30</code> فقط. ويعني ذلك أنه يجتاز شجرة الفهرس للعثور على أول مدخل للشركة الفرعية 30. ثم يتبّع سلسلة عقد الأوراق للعثور على جميع المدخلات الأخرى لتلك الشركة الفرعية. ونتيجة <code>INDEX RANGE SCAN</code> قائمة من <code>ROWID</code> تحقق شرط <code>SUBSIDIARY_ID</code>: فبحسب حجم الشركة الفرعية قد يكون عددها قليلاً أو قد يبلغ مئات كثيرة.</p>
<p>والخطوة التالية هي عملية <code>TABLE ACCESS BY INDEX ROWID</code>. وهي تستخدم <code>ROWID</code> من الخطوة السابقة لجلب الصفوف—جميع الأعمدة—من الجدول. وبمجرد توفر العمود <code>LAST_NAME</code>، يمكن لقاعدة البيانات تقييم الجزء المتبقي من عبارة <code>where</code>. ويعني ذلك أن قاعدة البيانات يجب أن تجلب جميع صفوف <code>SUBSIDIARY_ID=30</code> قبل أن تتمكن من تطبيق مرشّح <code>LAST_NAME</code>.</p>
<p>ولا يعتمد زمن استجابة العبارة على حجم مجموعة النتائج بل على عدد الموظفين في تلك الشركة الفرعية. فإذا كان للشركة الفرعية عدد قليل من الأعضاء، كان أداء <code>INDEX RANGE SCAN</code> أفضل. ومع ذلك قد يكون <code>TABLE ACCESS FULL</code> أسرع لشركة فرعية ضخمة لأنه يستطيع قراءة أجزاء كبيرة من الجدول دفعة واحدة (انظر <a href="/arabic-cs-library/book/use-the-index-luke/sql-where-clause-the-equals-operator-concatenated-keys/index">«<em>مسح كامل للجدول</em>»</a>).</p>
<h4><bdi>If you like this page, you might also like … </bdi>(إن أعجبك هذا الموضوع، قد يعجبك أيضاً…)</h4>
<p>… أن <a href="https://winand.at/lists">تشترك في <strong>القوائم البريدية</strong></a>، و<a href="https://use-the-index-luke.com/shop">تحصل على <strong>ملصقات مجانية</strong></a>، و<a href="https://sql-performance-explained.com/?utm_source=use-the-index-luke.com&amp;utm_campaign=sec-slow-index-ii&amp;utm_medium=web">تشتري <strong>كتابي</strong></a>، أو <a href="https://winand.at/sql-training/open-online-class">تنضم إلى <strong>دورة تدريبية</strong></a>.</p>
<p>الاستعلام بطيء لأن البحث بالفهرس يعيد <code>ROWID</code> كثيرة—واحداً لكل موظف من الشركة الأصلية—ويجب على قاعدة البيانات جلبها فرادى. إنها التركيبة المثالية للمكوّنين اللذين يجعلان الفهرس بطيئاً: تقرأ قاعدة البيانات نطاق فهرس واسعاً ويجب أن تجلب صفوفاً كثيرة فرادى.</p>
<p>ويعتمد اختيار أفضل خطة تنفيذ على توزيع بيانات الجدول أيضاً، لذا يستخدم المُحسِّن إحصاءات (statistics) عن محتويات قاعدة البيانات. في مثالنا، يُستخدم مدرج تكراري (histogram) يضم توزيع الموظفين على الشركات الفرعية. وهذا يتيح للمُحسِّن تقدير عدد الصفوف المعادة من البحث بالفهرس—وتُستخدم النتيجة لحساب التكلفة.</p>
<h2 id="statistics-الإحصاءات"><bdi>Statistics </bdi>(الإحصاءات)</h2>
<p>يستخدم المُحسِّن القائم على التكلفة إحصاءات عن الجداول والأعمدة والفهارس. وتُجمع معظم الإحصاءات على مستوى العمود: عدد القيم المتمايزة، وأصغر القيم وأكبرها (نطاق البيانات)، وعدد مرات ظهور <code>NULL</code>، والمدرج التكراري للعمود (توزيع البيانات). وأهم قيمة إحصائية للجدول هي حجمه (بالصفوف والكتل).</p>
<p>وأهم إحصاءات الفهرس هي عمق الشجرة، وعدد عقد الأوراق، وعدد المفاتيح المتمايزة، وعامل التجميع (clustering factor) (انظر <a href="/arabic-cs-library/book/use-the-index-luke/sql-clustering/index">الفصل 5، «<em>تجميع البيانات: القوة الثانية للفهرسة</em>»</a>).</p>
<p>ويستخدم المُحسِّن هذه القيم لتقدير انتقائية (selectivity) مُسندات عبارة <code>where</code>.</p>
<p>وإذا لم تتوفر إحصاءات—مثلاً لأنها حُذفت—استخدم المُحسِّن قيماً افتراضية. وتشير الإحصاءات الافتراضية في قاعدة بيانات Oracle إلى فهرس صغير بانتقائية متوسطة. وتؤدي إلى تقدير أن <code>INDEX RANGE SCAN</code> سيعيد 40 صفاً. وتُظهر خطة التنفيذ هذا التقدير في عمود Rows (مرة أخرى، انظر <a href="#ex-plan-revised-pk">المثال 2.1</a>). ومن الواضح أن هذا تقليل جسيم، إذ يعمل 1000 موظف في هذه الشركة الفرعية.</p>
<p>وإذا قدّمنا إحصاءات صحيحة، أدّى المُحسِّن عمله على نحو أفضل. وتُظهر خطة التنفيذ التالية التقدير الجديد: 1000 صف لـ<code>INDEX RANGE SCAN</code>. وبالتالي حسب قيمة تكلفة أعلى للوصول اللاحق إلى الجدول.</p>
<pre><code>---------------------------------------------------------------
|Id |Operation                   | Name         | Rows | Cost |
---------------------------------------------------------------
| 0 |SELECT STATEMENT            |              |    1 |  680 |
|*1 | TABLE ACCESS BY INDEX ROWID| EMPLOYEES    |    1 |  680 |
|*2 |  INDEX RANGE SCAN          | EMPLOYEES_PK | 1000 |    4 |
---------------------------------------------------------------

Predicate Information (identified by operation id):
---------------------------------------------------
  1 - filter(&quot;LAST_NAME&quot;='WINAND')
  2 - access(&quot;SUBSIDIARY_ID&quot;=30)
</code></pre>
<p>قيمة التكلفة 680 أعلى حتى من قيمة تكلفة خطة التنفيذ التي تستخدم <code>FULL TABLE SCAN</code> (477). لذا سيفضّل المُحسِّن تلقائياً <code>FULL TABLE SCAN</code>.إن أعجبك هذا الموضوع، قد يعجبك أيضاً…… أن <a href="https://winand.at/lists">تشترك في <strong>القوائم البريدية</strong></a>، و<a href="https://use-the-index-luke.com/shop">تحصل على <strong>ملصقات مجانية</strong></a>، و<a href="https://sql-performance-explained.com/?utm_source=use-the-index-luke.com&amp;utm_campaign=sec-slow-index-ii&amp;utm_medium=web">تشتري <strong>كتابي</strong></a>، أو <a href="https://winand.at/sql-training/open-online-class">تنضم إلى <strong>دورة تدريبية</strong></a>.</p>
<p>وهذا المثال لفهرس بطيء لا ينبغي أن يخفي حقيقة أن الفهرسة السليمة هي الحل الأفضل. فالبحث باسم العائلة مدعوم على أفضل وجه بفهرس على <code>LAST_NAME</code> بالطبع:</p>
<pre><code class="language-sql"><span class="hljs-keyword">CREATE</span> INDEX emp_name <span class="hljs-keyword">ON</span> employees (last_name)
</code></pre>
<p>وباستخدام الفهرس الجديد، يحسب المُحسِّن قيمة تكلفة مقدارها 3:</p>
<h2 id="example-22-execution-plan-with-dedicated-index-مثال-22-خطة-تنفيذ-مع-فهرس-مخصص"><bdi>Example 2.2 Execution Plan with Dedicated Index </bdi>(مثال 2.2 خطة تنفيذ مع فهرس مخصّص)</h2>
<pre><code>--------------------------------------------------------------
| Id | Operation                   | Name      | Rows | Cost |
--------------------------------------------------------------
|  0 | SELECT STATEMENT            |           |    1 |    3 |
|* 1 |  TABLE ACCESS BY INDEX ROWID| EMPLOYEES |    1 |    3 |
|* 2 |   INDEX RANGE SCAN          | EMP_NAME  |    1 |    1 |
--------------------------------------------------------------

Predicate Information (identified by operation id):
---------------------------------------------------
   1 - filter(&quot;SUBSIDIARY_ID&quot;=30)
   2 - access(&quot;LAST_NAME&quot;='WINAND')
</code></pre>
<p>يقدّم الوصول إلى الفهرس—بحسب تقدير المُحسِّن—صفاً واحداً فقط. لذا يجب على قاعدة البيانات جلب ذلك الصف وحده من الجدول: وهذا أسرع بالتأكيد من <code>FULL TABLE SCAN</code>. فالفهرس المعرَّف تعريفاً سليماً لا يزال أفضل من المسح الكامل الأصلي للجدول.</p>
<p>وخطتا التنفيذ في <a href="#ex-plan-revised-pk">المثال 2.1</a> و<a href="#fig-plan-dedicted-name-index">المثال 2.2</a> متطابقتان تقريباً. فقاعدة البيانات تنفّذ العمليات نفسها، وحسب المُحسِّن قيم تكلفة مشابهة، ومع ذلك أداء الخطة الثانية أفضل بكثير. وقد تتفاوت كفاءة <code>INDEX RANGE SCAN</code> على نطاق واسع—خصوصاً عندما يتبعها وصول إلى الجدول. فاستخدام فهرس لا يعني تلقائياً أن العبارة تُنفَّذ على أفضل وجه ممكن.</p>
`,i={book:e,chapter:n,chapterTitle:s,slug:a,title:o,headings:t,html:d};export{e as book,n as chapter,s as chapterTitle,i as default,t as headings,d as html,a as slug,o as title};
