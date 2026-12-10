const e="use-the-index-luke",t="sql-explain-plan-postgres-concrete-planning",n="التخطيط الملموس",o="index",p="Concrete Planning (التخطيط الملموس)",r=[],s=`<p>ليس لـPostgreSQL ذاكرة مؤقتة مشتركة لخطط الاستعلام، لكنه يملك ذاكرة مؤقتة <em>اختيارية</em> لخطط الاستعلام الخاصة بالعبارات المحضَّرة. ويعني ذلك أن المطوّر يملك الخيار بين استخدام عبارة محضَّرة مع ذاكرة مؤقتة لخطة الاستعلام أو بدونها. لكن لاحظ أن الذاكرة المؤقتة تُسقط عند إغلاق العبارة المحضَّرة.</p>
<p>تعرض الأمثلة التالية كيفية استخدام هذه الوظيفة في لغات مختلفة.</p>
<p>Cتوفّر واجهة C الأصلية الدالة <a href="https://www.postgresql.org/docs/current/libpq-exec.html#LIBPQ-PQEXECPARAMS"><code>PQexecParams</code></a>، التي تتيح استخدام وسائط الربط أثناء التحضير (خلافاً لـ<code>PQprepare</code>).</p>
<p>Java</p>
<p>يتحكم مشغّل PostgreSQL JDBC في <a href="https://jdbc.postgresql.org/documentation/server-prepare/">التحضير من جهة الخادم</a> عبر الطريقة غير القياسية <code>setPrepareThreshold</code> على <a href="https://jdbc.postgresql.org/documentation/publicapi/org/postgresql/PGStatement.html#setPrepareThreshold%28int%29">PGStatement</a> و<a href="https://jdbc.postgresql.org/documentation/publicapi/org/postgresql/PGConnection.html#setPrepareThreshold%28int%29">PGConnection</a>.</p>
<p>لاحظ أن الإعداد الافتراضي هو خمسة، ما يعني أن عمليات التنفيذ الأربع الأولى ستستخدم وسائط الربط فعلاً أثناء التحضير، وما بعدها لن يفعل. ويبدأ هذا العدّاد من جديد لكل نسخة <code>PreparedStatement</code>.</p>
<h4><bdi>Warning </bdi>(تحذير)</h4>
<p>هناك أطر كثيرة تستخدم ذاكرة مؤقتة لـ<code>PreparedStatement</code> — تُضبط عبر <code>prepared-statement-cache-size</code> في إعداد مصدر البيانات. ويعني ذلك أنك قد تصل إلى الحد في أي وقت.</p>
<p>Ruby</p>
<p>تقبل دالة Ruby ‏<a href="https://deveiate.org/code/pg/PGconn.html#method-i-exec">PGconn.exec</a> وسائط الربط كوسيط اختياري، وتُستخدم القيم أثناء التخطيط إن قُدِّمت. ولدى Jeff Davis <a href="http://thoughts.davisjeff.com/2011/07/09/building-sql-strings-dynamically-in-2011/">مثال</a>.</p>
`,a={book:e,chapter:t,chapterTitle:n,slug:o,title:p,headings:r,html:s};export{e as book,t as chapter,n as chapterTitle,a as default,r as headings,s as html,o as slug,p as title};
