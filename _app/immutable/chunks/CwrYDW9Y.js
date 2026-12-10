const s="postgres-internals",a="pgsql10",n="النسخ الاحتياطي الأساسي والاستعادة الزمنية",t="index",p="النسخ الاحتياطي الأساسي والاستعادة الزمنية",l=[{depth:2,id:"1011-الأمر-pgbackupstart",text:"10.1.1. الأمر pg_backup_start"},{depth:3,id:"10111-ملف-backuplabel",text:"10.1.1.1. ملف backup_label"},{depth:2,id:"1012-الأمر-pgbackupstop",text:"10.1.2. الأمر pg_backup_stop"},{depth:2,id:"1013-الأداة-pgbasebackup",text:"10.1.3. الأداة pg_basebackup"},{depth:3,id:"10131-ملفات-بيان-النسخ-الاحتياطي",text:"10.1.3.1. ملفات بيان النسخ الاحتياطي"},{depth:2,id:"1031-معرف-الخط-الزمني",text:"10.3.1. معرّف الخط الزمني"},{depth:2,id:"1032-ملف-تاريخ-الخط-الزمني",text:"10.3.2. ملف تاريخ الخط الزمني"},{depth:2,id:"1051-نظرة-عامة-على-النسخ-الاحتياطي-التزايدي",text:"10.5.1. نظرة عامة على النسخ الاحتياطي التزايدي"},{depth:3,id:"10511-أخذ-نسخة-احتياطية-تزايدية",text:"10.5.1.1. أخذ نسخة احتياطية تزايدية"},{depth:3,id:"10512-إعادة-بناء-النسخة-الاحتياطية",text:"10.5.1.2. إعادة بناء النسخة الاحتياطية"},{depth:2,id:"1052-كيفية-أخذ-نسخ-احتياطية-تزايدية",text:"10.5.2. كيفية أخذ نسخ احتياطية تزايدية"},{depth:2,id:"1053-تنسيق-ملف-incremental",text:"10.5.3. تنسيق ملف INCREMENTAL"}],o=`<h1>10.1. النسخة الاحتياطية الأساسية</h1>
<p>قبل إدخال أداة <a href="http://www.postgresql.org/docs/current/static/app-pgbasebackup.html">pg_basebackup</a> في الإصدار 9.1 (2011)، كانت النسخ الاحتياطية المتصلة (الكاملة) تعتمد على الأمرين <a href="http://www.postgresql.org/docs/current/static/functions-admin.html#FUNCTIONS-ADMIN-BACKUP">pg_backup_start</a> و<a href="http://www.postgresql.org/docs/current/static/functions-admin.html#FUNCTIONS-ADMIN-BACKUP">pg_backup_stop</a>.</p>
<p>ومع أن هذين الأمرين أصبحا الآن أقل شيوعًا، فإنهما يبقيان ضروريين لفهم آليات النسخ الاحتياطي و<strong>الاستعادة الزمنية (PITR)</strong> في PostgreSQL. وتستكشف الأقسام الفرعية التالية هذين الأمرين قبل مناقشة عمل pg_basebackup.</p>
<p>يوضّح الشكل 10.1 الإجراء القياسي لأخذ نسخة احتياطية أساسية:</p>
<ul>
<li>(1) إصدار الأمر pg_backup_start (في الإصدار 14 أو أقدم، pg_start_backup).</li>
<li>(2) أخذ لقطة من تجمّع قاعدة البيانات باستخدام أمر أرشفة مفضّل.</li>
<li>(3) إصدار الأمر pg_backup_stop (في الإصدار 14 أو أقدم، pg_stop_backup).</li>
</ul>
<p><img src="/arabic-cs-library/images/postgres-internals/pgsql10-fig-10-01.webp" alt=""></p>
<h4>الشكل 10.1. أخذ نسخة احتياطية أساسية.</h4>
<p>لا يتطلب هذا الإجراء أي أقفال على الجداول، لذا يواصل المستخدمون إصدار الاستعلامات دون انقطاع. ويوفّر ذلك ميزة كبيرة مقارنة بأنظمة إدارة قواعد البيانات المفتوحة المصدر الرئيسية الأخرى.</p>
<p>تستدعي أداة pg_basebackup هذين الأمرين داخليًا وترث ميزاتهما.</p>
<p>** معلومات</p>
<p>الأمران pg_backup_start وpg_backup_stop معرّفان في <a href="https://github.com/postgres/postgres/blob/master/src/backend/access/transam/xlogfuncs.c">xlogfuncs.c</a>.</p>
<p>** معلومات تاريخية</p>
<p>حتى الإصدار 14، كان الأمر pg_backup_start والأمر pg_backup_stop يُسمّيان pg_start_backup وpg_stop_backup على الترتيب.</p>
<p>محتويات القسم</p>
<ul>
<li>10.1.1. الأمر pg_backup_start</li>
<li>10.1.2. الأمر pg_backup_stop</li>
<li>10.1.3. الأداة pg_basebackup</li>
</ul>
<h2 id="1011-الأمر-pgbackupstart">10.1.1. الأمر pg_backup_start</h2>
<p>يهيّئ الأمر pg_backup_start لنسخة احتياطية أساسية باستدعاء الدالة <a href="https://github.com/postgres/postgres/blob/d32d1463995c036853eeb9ec99cc367ffc7794ae/src/backend/access/transam/xlog.c#L8791">do_pg_backup_start()</a> داخليًا.</p>
<p>كما نوقش في القسم 9.8، تبدأ الاستعادة من نقطة إعادة التنفيذ. لذلك ينفّذ pg_backup_start نقطة تفتيش لإنشاء نقطة إعادة تنفيذ صراحةً في بداية النسخ الاحتياطي. وبما أن نقاط التفتيش العادية قد تحدث عدة مرات أثناء النسخ الاحتياطي، يجب أن يحفظ النظام موضع نقطة التفتيش هذه تحديدًا في ملف غير pg_control.</p>
<p>وتحديدًا، ينفّذ pg_backup_start أربع عمليات:</p>
<ol>
<li>إجبار قاعدة البيانات على وضع كتابة الصفحة الكاملة.</li>
<li>التبديل إلى ملف قطعة WAL جديد (في الإصدار 8.4 أو أحدث).</li>
<li>تنفيذ نقطة تفتيش.</li>
<li>إنشاء <strong>ملف backup_label</strong> — يحتوي هذا الملف، الموجود في المستوى الأعلى من الدليل الأساسي، على معلومات أساسية عن النسخة الاحتياطية، بما فيها موضع نقطة التفتيش.</li>
</ol>
<p>وتمثّل العمليتان الثالثة والرابعة جوهر هذا الأمر. وتضمن العمليتان الأولى والثانية استعادة أكثر موثوقية لتجمّع قاعدة البيانات.</p>
<h3 id="10111-ملف-backuplabel">10.1.1.1. ملف backup_label</h3>
<p>يحتوي ملف backup_label على العناصر التالية (سبعة عناصر في الإصدار 11 أو أحدث):</p>
<ul>
<li><strong>CHECKPOINT LOCATION:</strong> موضع LSN لسجل نقطة التفتيش الذي أنشأه هذا الأمر.</li>
<li><strong>START WAL LOCATION:</strong> يُستخدم أساسًا للنسخ المتماثل المتدفّق (<a href="/arabic-cs-library/book/postgres-internals/pgsql11/index">الفصل 11</a>). ويقرأ الخادم الاحتياطي هذه القيمة مرة واحدة فقط عند بدء التشغيل الأولي.</li>
<li><strong>BACKUP METHOD:</strong> الطريقة المستخدمة لإنشاء النسخة الاحتياطية.</li>
<li><strong>BACKUP FROM:</strong> يشير إلى ما إذا كانت النسخة الاحتياطية قد أُخذت من خادم أساسي أو احتياطي.</li>
<li><strong>START TIME:</strong> الطابع الزمني لتنفيذ pg_backup_start.</li>
<li><strong>LABEL:</strong> التسمية المحددة في الأمر pg_backup_start.</li>
<li><strong>START TIMELINE:</strong> الخط الزمني عند بداية النسخة الاحتياطية (أُدخل في الإصدار 11 لإجراء فحوص السلامة).</li>
</ul>
<p>مثال على ملف backup_label أنشأته pg_basebackup:</p>
<pre><code class="language-bash">$ <span class="hljs-built_in">cat</span> <span class="hljs-variable">$PGDATA</span>/backup_label
START WAL LOCATION: 0/1B000028 (file 00000001000000000000001B)
CHECKPOINT LOCATION: 0/1B000060
BACKUP METHOD: streamed
BACKUP FROM: primary
START TIME: 2024-1-1 11:45:19 GMT
LABEL: pg_basebackup base backup
START TIMELINE: 1
</code></pre>
<p>أثناء الاستعادة، يسترجع PostgreSQL القيمة <em>CHECKPOINT LOCATION</em> من ملف backup_label ليقرأ سجل نقطة التفتيش من سجل الأرشيف المناسب. ثم يحدّد نقطة إعادة التنفيذ ويبدأ عملية الاستعادة.</p>
<p>** لماذا يمكن إنشاء نسخة احتياطية أساسية باستخدام أدوات أرشفة عامة مثل cp أو scp؟</p>
<p>الجواب يكمن في عملية الاستعادة. فهي تستعيد تجمّع قاعدة البيانات إلى حالة متسقة حتى إذا كانت الملفات غير متسقة فيزيائيًا.</p>
<p>قد تنسخ الأدوات القياسية الملفات في أوقات مختلفة، ما يؤدي إلى عدم اتساق داخلي. ومع ذلك، يمكن لتجمّع قاعدة البيانات أن يبلغ حالة متسقة بإعادة تنفيذ ملفات WAL المؤرشفة.</p>
<p>لذلك، لا تُعدّ اللقطات على مستوى نظام الملفات أو أدوات النسخ الاحتياطي المتخصصة ضرورة حتمية.</p>
<h2 id="1012-الأمر-pgbackupstop">10.1.2. الأمر pg_backup_stop</h2>
<p>يكمل الأمر pg_backup_stop النسخة الاحتياطية باستدعاء الدالة <a href="https://github.com/postgres/postgres/blob/d32d1463995c036853eeb9ec99cc367ffc7794ae/src/backend/access/transam/xlog.c#L9119">do_pg_backup_stop()</a> داخليًا.</p>
<p>وينفّذ خمس عمليات:</p>
<ol>
<li>إعادة قاعدة البيانات إلى وضع <em>عدم كتابة الصفحة الكاملة</em> إذا كان pg_backup_start قد غيّره.</li>
<li>كتابة سجل WAL يشير إلى نهاية النسخة الاحتياطية.</li>
<li>تبديل ملف قطعة WAL.</li>
<li>إنشاء <strong>ملف تاريخ النسخ الاحتياطي</strong> — يتضمّن هذا الملف محتويات ملف backup_label والطابع الزمني للإكمال.</li>
<li>حذف ملف backup_label — هذا الملف ضروري للاستعادة من النسخة الاحتياطية، لكنه لم يعد مطلوبًا في تجمّع قاعدة البيانات الأصلي بعد النسخ.</li>
</ol>
<p>يتبع ملف تاريخ النسخ الاحتياطي نمط التسمية التالي:</p>
<ul>
<li><strong>نمط ملف تاريخ النسخ الاحتياطي:</strong>: <code>{WAL_segment}.{offset}.backup</code> حيث offset: قيمة LSN الابتدائية للنسخة الاحتياطية الأساسية.</li>
</ul>
<h2 id="1013-الأداة-pgbasebackup">10.1.3. الأداة pg_basebackup</h2>
<p><a href="https://www.postgresql.org/docs/current/app-pgbasebackup.html">pg_basebackup</a> أداة لأخذ نسخ احتياطية متصلة.</p>
<p>حتى الإصدار 16، كانت تدعم النسخ الاحتياطية الكاملة لتجمّع قاعدة البيانات بأكمله. وأضاف الإصدار 17 النسخ الاحتياطية التزايدية، وهي موضوع القسم 10.5.</p>
<p>لتنفيذ نسخ احتياطية عن بعد، تستخدم pg_basebackup عملية <strong>walsender</strong>، وهي مكوّن من مكوّنات النسخ المتماثل المتدفّق الموضحة في <a href="/arabic-cs-library/book/postgres-internals/pgsql11/index">الفصل 11</a>.</p>
<p>فمثلًا، لأخذ نسخة احتياطية كاملة من المضيف 192.168.1.10 إلى الدليل المحلي <code>/usr/local/pgsql/backup/full</code>:</p>
<pre><code class="language-bash">$ pg_basebackup -h 192.168.1.10 -p 5432 -D /usr/local/pgsql/backup/full -X stream -P -v
</code></pre>
<p>يوضّح الشكل 10.2 تسلسل عمل pg_basebackup:</p>
<p><img src="/arabic-cs-library/images/postgres-internals/pgsql10-fig-10-02.webp" alt=""></p>
<h4>الشكل 10.2. تسلسل أخذ pg_basebackup لنسخة احتياطية كاملة.</h4>
<ul>
<li>(1) <strong>طلب اتصال</strong>: تطلب pg_basebackup اتصال walsender من خادم PostgreSQL.</li>
<li>(2) <strong>إنشاء عملية walsender</strong>: ينشئ الخادم عملية walsender ويقيم الاتصال.</li>
<li>(3) <strong>طلب نسخة احتياطية أساسية</strong>: تطلب pg_basebackup النسخة الاحتياطية.</li>
<li>(4) <strong>تنفيذ do_pg_backup_start()</strong>: تشغّل عملية walsender هذه الدالة.</li>
<li>(5) <strong>إرسال جميع الملفات</strong>: ترسل عملية walsender جميع ملفات تجمّع قاعدة البيانات، باستثناء ملفات WAL في pg_wal.</li>
<li>(6) <strong>تنفيذ do_pg_backup_stop()</strong>: تشغّل عملية walsender هذه الدالة.</li>
<li>(7) <strong>إرسال ملفات WAL</strong>: ترسل عملية walsender ملفات WAL في pg_wal إذا لم يكن الخيار ‘–wal-method’ مساويًا ’none’.</li>
<li>(8) <strong>إرسال ملف backup_manifest</strong>: تنشئ عملية walsender ملف البيان وترسله.</li>
</ul>
<p>تُستثنى ملفات WAL في الخطوة 5 لضمان أن pg_basebackup تلتقط القطع الأخيرة.</p>
<p>وفي الخطوة 6، تبدّل do_pg_backup_stop() قطعة WAL الحالية، ما يضمن دفع جميع الملفات المتولّدة أثناء النسخ الاحتياطي إلى دليل pg_wal.</p>
<pre><code class="language-bash">$ <span class="hljs-built_in">ls</span> /usr/local/pgsql/backup/full
PG_VERSION        global        pg_ident.conf  pg_serial     pg_tblspc             postgresql.conf
backup_label      <span class="hljs-built_in">log</span>           pg_logical     pg_snapshots  pg_twophase
backup_manifest   pg_commit_ts  pg_multixact   pg_stat       pg_wal
base              pg_dynshmem   pg_notify      pg_stat_tmp   pg_xact
current_logfiles  pg_hba.conf   pg_replslot    pg_subtrans   postgresql.auto.conf
</code></pre>
<p>** لماذا تستخدم pg_basebackup عملية walsender؟</p>
<p>تتولّى عملية walsender النسخ المتماثل، كما هو موضّح في <a href="/arabic-cs-library/book/postgres-internals/pgsql11/index">الفصل 11</a>.</p>
<p>ومع أن pg_basebackup ليست نسخًا متماثلًا مباشرةً، فإن <strong>postgres</strong> و<strong>walsender</strong> كانتا العمليتين الوحيدتين المتاحتين لاتصالات البرامج الخارجية أثناء تطويرها. ونتيجة لذلك، وُسِّع بروتوكول walsender ليدعم pg_basebackup.</p>
<h3 id="10131-ملفات-بيان-النسخ-الاحتياطي">10.1.3.1. ملفات بيان النسخ الاحتياطي</h3>
<p>ملف بيان النسخ الاحتياطي ملف JSON يحتوي على بيانات وصفية ومعلومات تحقق.</p>
<p>يسرد الجدول 10.1 المكوّنات الرئيسية.</p>
<table>
<thead>
<tr>
<th>المفتاح</th>
<th>القيم</th>
</tr>
</thead>
<tbody>
<tr>
<td>PostgreSQL-Backup-Manifest-Version</td>
<td>رقم إصدار بيان النسخ الاحتياطي.</td>
</tr>
<tr>
<td>Files</td>
<td>قائمة كائنات تحتوي على مسار كل ملف وحجمه وبصمته وغير ذلك.</td>
</tr>
<tr>
<td>WAL-Ranges</td>
<td>الخط الزمني ونطاق LSN أثناء إجراء النسخ الاحتياطي: <strong>Start-LSN</strong>: LSN الخاص بنقطة إعادة التنفيذ الناتجة عن CHECKPOINT عند استدعاء الدالة do_pg_backup_start(). ** End-LSN**: LSN الخاص بسجل WAL الذي أنشأته الدالة do_pg_backup_stop().</td>
</tr>
<tr>
<td>Manifest-Checksum</td>
<td>قيمة البصمة لملف البيان هذا.</td>
</tr>
</tbody>
</table>
<p>وفيما يلي مثال منقول لملف بيان النسخ الاحتياطي:</p>
<pre><code class="language-bash">$ <span class="hljs-built_in">cat</span> /usr/local/pgsql/backup/full/backup_manifest
{ <span class="hljs-string">&quot;PostgreSQL-Backup-Manifest-Version&quot;</span>: 2,
<span class="hljs-string">&quot;System-Identifier&quot;</span>: 7426689740139212305,
<span class="hljs-string">&quot;Files&quot;</span>: [
{ <span class="hljs-string">&quot;Path&quot;</span>: <span class="hljs-string">&quot;backup_label&quot;</span>, <span class="hljs-string">&quot;Size&quot;</span>: 225, <span class="hljs-string">&quot;Last-Modified&quot;</span>: <span class="hljs-string">&quot;2024-10-17 10:41:48 GMT&quot;</span>, <span class="hljs-string">&quot;Checksum-Algorithm&quot;</span>: <span class="hljs-string">&quot;CRC32C&quot;</span>, <span class="hljs-string">&quot;Checksum&quot;</span>: <span class="hljs-string">&quot;1950abcb&quot;</span> },
{ <span class="hljs-string">&quot;Path&quot;</span>: <span class="hljs-string">&quot;postgresql.conf&quot;</span>, <span class="hljs-string">&quot;Size&quot;</span>: 30771, <span class="hljs-string">&quot;Last-Modified&quot;</span>: <span class="hljs-string">&quot;2024-10-17 10:29:00 GMT&quot;</span>, <span class="hljs-string">&quot;Checksum-Algorithm&quot;</span>: <span class="hljs-string">&quot;CRC32C&quot;</span>, <span class="hljs-string">&quot;Checksum&quot;</span>: <span class="hljs-string">&quot;a9c769e0&quot;</span> },
{ <span class="hljs-string">&quot;Path&quot;</span>: <span class="hljs-string">&quot;postgresql.auto.conf&quot;</span>, <span class="hljs-string">&quot;Size&quot;</span>: 88, <span class="hljs-string">&quot;Last-Modified&quot;</span>: <span class="hljs-string">&quot;2024-10-17 10:29:12 GMT&quot;</span>, <span class="hljs-string">&quot;Checksum-Algorithm&quot;</span>: <span class="hljs-string">&quot;CRC32C&quot;</span>, <span class="hljs-string">&quot;Checksum&quot;</span>: <span class="hljs-string">&quot;536f950b&quot;</span> },
{ <span class="hljs-string">&quot;Path&quot;</span>: <span class="hljs-string">&quot;pg_ident.conf&quot;</span>, <span class="hljs-string">&quot;Size&quot;</span>: 2640, <span class="hljs-string">&quot;Last-Modified&quot;</span>: <span class="hljs-string">&quot;2024-10-17 10:29:12 GMT&quot;</span>, <span class="hljs-string">&quot;Checksum-Algorithm&quot;</span>: <span class="hljs-string">&quot;CRC32C&quot;</span>, <span class="hljs-string">&quot;Checksum&quot;</span>: <span class="hljs-string">&quot;0ce04d87&quot;</span> },
{ <span class="hljs-string">&quot;Path&quot;</span>: <span class="hljs-string">&quot;pg_xact/0000&quot;</span>, <span class="hljs-string">&quot;Size&quot;</span>: 8192, <span class="hljs-string">&quot;Last-Modified&quot;</span>: <span class="hljs-string">&quot;2024-10-17 10:41:48 GMT&quot;</span>, <span class="hljs-string">&quot;Checksum-Algorithm&quot;</span>: <span class="hljs-string">&quot;CRC32C&quot;</span>, <span class="hljs-string">&quot;Checksum&quot;</span>: <span class="hljs-string">&quot;4c2ce5fc&quot;</span> },
{ <span class="hljs-string">&quot;Path&quot;</span>: <span class="hljs-string">&quot;pg_hba.conf&quot;</span>, <span class="hljs-string">&quot;Size&quot;</span>: 5711, <span class="hljs-string">&quot;Last-Modified&quot;</span>: <span class="hljs-string">&quot;2024-10-17 10:29:12 GMT&quot;</span>, <span class="hljs-string">&quot;Checksum-Algorithm&quot;</span>: <span class="hljs-string">&quot;CRC32C&quot;</span>, <span class="hljs-string">&quot;Checksum&quot;</span>: <span class="hljs-string">&quot;d62da38c&quot;</span> },
{ <span class="hljs-string">&quot;Path&quot;</span>: <span class="hljs-string">&quot;PG_VERSION&quot;</span>, <span class="hljs-string">&quot;Size&quot;</span>: 3, <span class="hljs-string">&quot;Last-Modified&quot;</span>: <span class="hljs-string">&quot;2024-10-17 10:29:12 GMT&quot;</span>, <span class="hljs-string">&quot;Checksum-Algorithm&quot;</span>: <span class="hljs-string">&quot;CRC32C&quot;</span>, <span class="hljs-string">&quot;Checksum&quot;</span>: <span class="hljs-string">&quot;64440205&quot;</span> },
{ <span class="hljs-string">&quot;Path&quot;</span>: <span class="hljs-string">&quot;base/4/113&quot;</span>, <span class="hljs-string">&quot;Size&quot;</span>: 8192, <span class="hljs-string">&quot;Last-Modified&quot;</span>: <span class="hljs-string">&quot;2024-10-17 10:29:12 GMT&quot;</span>, <span class="hljs-string">&quot;Checksum-Algorithm&quot;</span>: <span class="hljs-string">&quot;CRC32C&quot;</span>, <span class="hljs-string">&quot;Checksum&quot;</span>: <span class="hljs-string">&quot;d1bc40bb&quot;</span> },
{ <span class="hljs-string">&quot;Path&quot;</span>: <span class="hljs-string">&quot;base/4/1417&quot;</span>, <span class="hljs-string">&quot;Size&quot;</span>: 0, <span class="hljs-string">&quot;Last-Modified&quot;</span>: <span class="hljs-string">&quot;2024-10-17 10:29:12 GMT&quot;</span>, <span class="hljs-string">&quot;Checksum-Algorithm&quot;</span>: <span class="hljs-string">&quot;CRC32C&quot;</span>, <span class="hljs-string">&quot;Checksum&quot;</span>: <span class="hljs-string">&quot;00000000&quot;</span> },
{ <span class="hljs-string">&quot;Path&quot;</span>: <span class="hljs-string">&quot;base/4/2610_fsm&quot;</span>, <span class="hljs-string">&quot;Size&quot;</span>: 24576, <span class="hljs-string">&quot;Last-Modified&quot;</span>: <span class="hljs-string">&quot;2024-10-17 10:29:12 GMT&quot;</span>, <span class="hljs-string">&quot;Checksum-Algorithm&quot;</span>: <span class="hljs-string">&quot;CRC32C&quot;</span>, <span class="hljs-string">&quot;Checksum&quot;</span>: <span class="hljs-string">&quot;b9b5f34f&quot;</span> },
{ <span class="hljs-string">&quot;Path&quot;</span>: <span class="hljs-string">&quot;base/4/3542&quot;</span>, <span class="hljs-string">&quot;Size&quot;</span>: 16384, <span class="hljs-string">&quot;Last-Modified&quot;</span>: <span class="hljs-string">&quot;2024-10-17 10:29:12 GMT&quot;</span>, <span class="hljs-string">&quot;Checksum-Algorithm&quot;</span>: <span class="hljs-string">&quot;CRC32C&quot;</span>, <span class="hljs-string">&quot;Checksum&quot;</span>: <span class="hljs-string">&quot;e7f849bf&quot;</span> },

... snip ...

{ <span class="hljs-string">&quot;Path&quot;</span>: <span class="hljs-string">&quot;global/pg_control&quot;</span>, <span class="hljs-string">&quot;Size&quot;</span>: 8192, <span class="hljs-string">&quot;Last-Modified&quot;</span>: <span class="hljs-string">&quot;2024-10-17 10:41:48 GMT&quot;</span>, <span class="hljs-string">&quot;Checksum-Algorithm&quot;</span>: <span class="hljs-string">&quot;CRC32C&quot;</span>, <span class="hljs-string">&quot;Checksum&quot;</span>: <span class="hljs-string">&quot;43872087&quot;</span> }
],
<span class="hljs-string">&quot;WAL-Ranges&quot;</span>: [
{ <span class="hljs-string">&quot;Timeline&quot;</span>: 1, <span class="hljs-string">&quot;Start-LSN&quot;</span>: <span class="hljs-string">&quot;0/4000028&quot;</span>, <span class="hljs-string">&quot;End-LSN&quot;</span>: <span class="hljs-string">&quot;0/4000120&quot;</span> }
],
<span class="hljs-string">&quot;Manifest-Checksum&quot;</span>: <span class="hljs-string">&quot;4c6d8a85379990904f6986f5bfd98db9f4640cfc96f440f8674abe6251cfffb8&quot;</span>}
</code></pre>
<h1>10.2. كيفية عمل الاستعادة الزمنية</h1>
<p>يوضّح الشكل 10.3 المفهوم الأساسي للاستعادة الزمنية (PITR).</p>
<p>في وضع PITR، يعيد PostgreSQL تنفيذ بيانات WAL من سجلات الأرشيف فوق النسخة الاحتياطية الأساسية. وتبدأ هذه العملية من نقطة إعادة التنفيذ التي أنشأها pg_backup_start وتستمر حتى نقطة استعادة محددة. ويُشار إلى هذه النقطة بـ<strong>هدف الاستعادة</strong> (recovery target).</p>
<p><img src="/arabic-cs-library/images/postgres-internals/pgsql10-fig-10-03.webp" alt=""></p>
<h4>الشكل 10.3. المفهوم الأساسي للاستعادة الزمنية.</h4>
<p>تعمل عملية PITR كما يلي:</p>
<p>لنفترض حدوث خطأ في الساعة 12:05 بتوقيت غرينتش في 1 يناير 2024. ينبغي إزالة تجمّع قاعدة البيانات واستعادة تجمّع جديد باستخدام نسخة احتياطية أساسية أُخذت قبل ذلك الوقت.</p>
<p>للبدء، اضبط المعلمة <a href="https://www.postgresql.org/docs/current/runtime-config-wal.html#GUC-RESTORE-COMMAND">restore_command</a> وعيّن المعلمة <a href="https://www.postgresql.org/docs/current/runtime-config-wal.html#GUC-RECOVERY-TARGET-TIME">recovery_target_time</a> على لحظة الخطأ (12:05 بتوقيت غرينتش) في ملف postgresql.conf (أو recovery.conf في الإصدار 11 أو أقدم).</p>
<pre><code># Place archive logs under /mnt/server/archivedir directory.
restore_command = 'cp /mnt/server/archivedir/%f %p'
recovery_target_time = &quot;2024-1-1 12:05 GMT&quot;
</code></pre>
<p>عند تشغيل PostgreSQL، يدخل وضع PITR إذا كان تجمّع قاعدة البيانات يحتوي على ملف <strong>backup_label</strong> وملف <strong>recovery.signal</strong> (أو recovery.conf في الإصدار 11 أو أقدم).</p>
<p>** recovery.conf / recovery.signal</p>
<p>أزال الإصدار 12 (2019) ملف recovery.conf؛ وأصبحت جميع معلمات الاستعادة تُكتب الآن في postgresql.conf.</p>
<p>لمعلومات مفصّلة، راجع <a href="https://www.postgresql.org/docs/current/runtime-config-wal.html#RUNTIME-CONFIG-WAL-ARCHIVE-RECOVERY">التوثيق الرسمي</a>.</p>
<p>في الإصدار 12 وما بعده، تتطلب استعادة خادم من نسخة احتياطية أساسية وجود ملف فارغ باسم <strong>recovery.signal</strong> في دليل تجمّع قاعدة البيانات.</p>
<pre><code class="language-bash">$ <span class="hljs-built_in">touch</span> /usr/local/pgsql/data/recovery.signal
</code></pre>
<p>تكاد عملية الاستعادة الزمنية (PITR) تكون مماثلة لعملية الاستعادة العادية الموصوفة في القسم 9.8. ولا يوجد سوى فرقين:</p>
<ul>
<li><strong>مصدر قطع WAL/سجلات الأرشيف:</strong> في وضع الاستعادة العادية: تُقرأ قطع WAL من الدليل الفرعي pg_wal (أو pg_xlog في الإصدار 9.6 أو أقدم).</li>
<li>في وضع PITR: تُقرأ قطع WAL من دليل الأرشيف المحدد في المعلمة <a href="https://www.postgresql.org/docs/current/runtime-config-wal.html#GUC-RESTORE-COMMAND">restore_command</a>.</li>
</ul>
<p><strong>مصدر موضع نقطة التفتيش:</strong></p>
<ul>
<li>في وضع الاستعادة العادية: يُقرأ الموضع من ملف pg_control.</li>
<li>في وضع PITR: يُقرأ الموضع من ملف backup_label.</li>
</ul>
<p>ويكون مخطط عملية PITR كما يلي:</p>
<ol>
<li>يقرأ PostgreSQL القيمة ‘CHECKPOINT LOCATION’ من ملف backup_label باستخدام الدالة الداخلية read_backup_label() للعثور على نقطة إعادة التنفيذ.</li>
<li>يقرأ PostgreSQL قيم المعلمات من postgresql.conf (أو recovery.conf)، مثل <a href="https://www.postgresql.org/docs/current/runtime-config-wal.html#GUC-RESTORE-COMMAND">restore_command</a> و<a href="https://www.postgresql.org/docs/current/runtime-config-wal.html#GUC-RECOVERY-TARGET-TIME">recovery_target_time</a>.</li>
<li>يبدأ PostgreSQL إعادة تنفيذ بيانات WAL من نقطة إعادة التنفيذ المستخرجة من ‘CHECKPOINT LOCATION’. ويقرأ النظام بيانات WAL من سجلات الأرشيف بتنفيذ <a href="https://www.postgresql.org/docs/current/runtime-config-wal.html#GUC-RESTORE-COMMAND">restore_command</a>. وينسخ هذا الأمر السجلات من منطقة الأرشيف إلى منطقة مؤقتة. ويحذف PostgreSQL ملفات السجل المنسوخة بعد استخدامها. وفي هذا المثال، يعيد PostgreSQL تنفيذ بيانات WAL من نقطة إعادة التنفيذ حتى اللحظة السابقة مباشرةً لـ‘2024-1-1 12:05:00’. وإذا لم يُضبط هدف استعادة في postgresql.conf، يعيد PostgreSQL التنفيذ حتى نهاية سجلات الأرشيف.</li>
<li>عند اكتمال عملية الاستعادة، يُنشأ <strong>ملف تاريخ الخط الزمني</strong> (مثل 00000002.history) في الدليل الفرعي pg_wal. وإذا كانت ميزة الأرشفة مفعّلة، تُنشأ نسخة أيضًا في دليل الأرشيف. راجع القسم 10.3.2 للتفاصيل.</li>
</ol>
<p>تحتوي سجلات عمليتي الالتزام والإلغاء على طابع زمني يشير إلى وقت حدوث كل عملية (معرّف في <code>xl_xact_commit</code> و<code>xl_xact_abort</code>).</p>
<p>** ** xl_xact_commit</p>
<pre><code>/* Version 9.5 or later */
typedef struct xl_xact_commit
{
	TimestampTz xact_time;		/* time of commit */

	/* xl_xact_xinfo follows if XLOG_XACT_HAS_INFO */
	/* xl_xact_dbinfo follows if XINFO_HAS_DBINFO */
	/* xl_xact_subxacts follows if XINFO_HAS_SUBXACT */
	/* xl_xact_relfilelocators follows if XINFO_HAS_RELFILELOCATORS */
	/* xl_xact_stats_items follows if XINFO_HAS_DROPPED_STATS */
	/* xl_xact_invals follows if XINFO_HAS_INVALS */
	/* xl_xact_twophase follows if XINFO_HAS_TWOPHASE */
	/* twophase_gid follows if XINFO_HAS_GID. As a null-terminated string. */
	/* xl_xact_origin follows if XINFO_HAS_ORIGIN, stored unaligned! */
} xl_xact_commit;

/* Version 9.4 or earlier */
typedef struct xl_xact_commit
{
        TimestampTz	xact_time;          /* time of commit */
        uint32          xinfo;              /* info flags */
        int            	nrels;              /* number of RelFileNodes */
        int            	nsubxacts;          /* number of subtransaction XIDs */
        int            	nmsgs;              /* number of shared inval msgs */
        Oid            	dbId;               /* MyDatabaseId */
        Oid            	tsId;               /* MyDatabaseTableSpace */
        /* Array of RelFileNode(s) to drop at commit */
        RelFileNode     xnodes[1];          /* VARIABLE LENGTH ARRAY */
        /* ARRAY OF COMMITTED SUBTRANSACTION XIDs FOLLOWS */
        /* ARRAY OF SHARED INVALIDATION MESSAGES FOLLOWS */
} xl_xact_commit;
</code></pre>
<p>** ** xl_xact_abort</p>
<pre><code>/* Version 9.5 or later */
typedef struct xl_xact_abort
{
	TimestampTz xact_time;		/* time of abort */

	/* xl_xact_xinfo follows if XLOG_XACT_HAS_INFO */
	/* xl_xact_dbinfo follows if XINFO_HAS_DBINFO */
	/* xl_xact_subxacts follows if XINFO_HAS_SUBXACT */
	/* xl_xact_relfilelocators follows if XINFO_HAS_RELFILELOCATORS */
	/* xl_xact_stats_items follows if XINFO_HAS_DROPPED_STATS */
	/* No invalidation messages needed. */
	/* xl_xact_twophase follows if XINFO_HAS_TWOPHASE */
	/* twophase_gid follows if XINFO_HAS_GID. As a null-terminated string. */
	/* xl_xact_origin follows if XINFO_HAS_ORIGIN, stored unaligned! */
} xl_xact_abort;

/* Version 9.4 or earlier */
typedef struct xl_xact_abort
{
        TimestampTz     xact_time;          /* time of abort */
        int            	nrels;              /* number of RelFileNodes */
        int             nsubxacts;          /* number of subtransaction XIDs */
        /* Array of RelFileNode(s) to drop at abort */
        RelFileNode     xnodes[1];          /* VARIABLE LENGTH ARRAY */
        /* ARRAY OF ABORTED SUBTRANSACTION XIDs FOLLOWS */
} xl_xact_abort;
</code></pre>
<p>لذلك، إذا ضُبط <a href="https://www.postgresql.org/docs/current/runtime-config-wal.html#GUC-RECOVERY-TARGET-TIME">recovery_target_time</a>، يقرّر PostgreSQL ما إذا كان سيواصل الاستعادة كلما أعاد تنفيذ سجل التزام أو إلغاء. ويقارن PostgreSQL وقت الهدف بالطابع الزمني في السجل؛ فإذا تجاوز الطابع الزمني وقت الهدف، تنتهي عملية PITR.</p>
<p>** معلومات</p>
<p>الدالة read_backup_label() معرّفة في <a href="https://github.com/postgres/postgres/blob/master/src/backend/access/transam/xlog.c">xlog.c</a>. والبنيتان xl_xact_commit وxl_xact_abort معرّفتان في <a href="https://github.com/postgres/postgres/blob/master/src/include/access/xact.h">xact.h</a>.</p>
<h1>10.3. معرّف الخط الزمني وملف تاريخ الخط الزمني</h1>
<p>يستخدم PostgreSQL <strong>الخط الزمني</strong> (timeline) للتمييز بين تجمّع قاعدة البيانات الأصلي والتجمّعات المستعادة. وهو مفهوم محوري في PITR. ويصف هذا القسم عنصرين مرتبطين بالخط الزمني: معرّف الخط الزمني (timelineId) وملفات تاريخ الخط الزمني.</p>
<p>محتويات القسم</p>
<ul>
<li>10.3.1. معرّف الخط الزمني</li>
<li>10.3.2. ملف تاريخ الخط الزمني</li>
</ul>
<h2 id="1031-معرف-الخط-الزمني">10.3.1. معرّف الخط الزمني</h2>
<p>يُسنَد إلى كل خط زمني <strong>معرّف الخط الزمني</strong> (timelineId)، وهو عدد صحيح غير مُوقَّع من 4 بايتات يبدأ من 1.</p>
<p>ويخصّ كل خط زمني معرّفًا فريدًا لتجمّع قاعدة بيانات واحد. وتنشئ أداة initdb تجمّع قاعدة البيانات الأصلي بمعرّف خط زمني 1.</p>
<p>وكلما استُعيد تجمّع قاعدة بيانات، يزداد معرّف الخط الزمني بمقدار 1. فمثلًا، في القسم السابق، يكون معرّف الخط الزمني للتجمّع المستعاد من التجمّع الأصلي هو 2.</p>
<p>يوضّح الشكل 10.4 عملية PITR من منظور معرّف الخط الزمني.</p>
<p><img src="/arabic-cs-library/images/postgres-internals/pgsql10-fig-10-04.webp" alt=""></p>
<h4>الشكل 10.4. علاقة معرّف الخط الزمني بين تجمّع قاعدة بيانات أصلي وتجمّع مستعاد.</h4>
<ol>
<li>للعودة إلى نقطة بداية الاستعادة، يُزال تجمّع قاعدة البيانات الحالي وتُستعاد نسخة احتياطية أساسية أُخذت في الماضي. ويمثّل المنحنى الأحمر في الشكل هذه الحالة.</li>
<li>بعد ذلك، يبدأ خادم PostgreSQL ويعيد تنفيذ بيانات WAL في سجلات الأرشيف. وتبدأ هذه العملية من نقطة إعادة التنفيذ التي أنشأها pg_backup_start وتستمر حتى هدف الاستعادة بتتبّع الخط الزمني الأولي (معرّف الخط الزمني 1). ويمثّل الخط الأزرق في الشكل هذه الحالة.</li>
<li>ثم يُسنَد معرّف خط زمني جديد 2 إلى تجمّع قاعدة البيانات المستعاد، ويعمل PostgreSQL على الخط الزمني الجديد.</li>
</ol>
<p>وكما ذُكر في القسم 9.2، تساوي الخانات الثماني الأولى من اسم ملف قطعة WAL معرّف الخط الزمني لتجمّع قاعدة البيانات الذي أنشأ القطعة. وعندما يتغيّر معرّف الخط الزمني، يتغيّر اسم ملف قطعة WAL أيضًا.</p>
<p>ويمكن وصف عملية الاستعادة مرة أخرى بالتركيز على ملفات قطع WAL. لنفترض أن تجمّع قاعدة بيانات يُستعاد باستخدام سجلَي أرشيف ‘000000010000000000000009’ و‘00000001000000000000000A’. فيُسنَد إلى تجمّع قاعدة البيانات المستعاد حديثًا معرّف الخط الزمني 2، وينشئ PostgreSQL قطعة WAL بدءًا من ‘00000002000000000000000A’.</p>
<p>يوضّح الشكل 10.5 هذه الحالة.</p>
<p><img src="/arabic-cs-library/images/postgres-internals/pgsql10-fig-10-05.webp" alt=""></p>
<h4>الشكل 10.5. علاقة ملفات قطع WAL بين تجمّع قاعدة بيانات أصلي وتجمّع مستعاد.</h4>
<h2 id="1032-ملف-تاريخ-الخط-الزمني">10.3.2. ملف تاريخ الخط الزمني</h2>
<p>عند اكتمال عملية PITR، يُنشأ ملف تاريخ الخط الزمني (مثل ‘00000002.history’) في دليل الأرشيف والدليل الفرعي pg_wal (أو pg_xlog في الإصدار 9.6 أو أقدم). ويسجّل هذا الملف الخط الزمني الذي تفرّع منه ومتى.</p>
<p>وقاعدة تسمية هذا الملف معروضة أدناه:</p>
<ul>
<li><strong>نمط ملف تاريخ الخط الزمني:</strong> <code>[TimelineId].history</code></li>
</ul>
<p>يحتوي ملف تاريخ الخط الزمني على سطر واحد على الأقل، ويتكوّن كل سطر من العناصر الثلاثة التالية:</p>
<ul>
<li><strong>timelineId:</strong> معرّف الخط الزمني لسجلات الأرشيف المستخدمة في الاستعادة.</li>
<li><strong>LSN:</strong> موضع LSN الذي حدث فيه تبديل الخط الزمني.</li>
<li><strong>reason:</strong> شرح مقروء للبشر لسبب تغيّر الخط الزمني.</li>
</ul>
<p>وفيما يلي مثال محدد:</p>
<pre><code class="language-bash">$ <span class="hljs-built_in">cat</span> /home/postgres/archivelogs/00000002.<span class="hljs-built_in">history</span>
1	  0/A000198	before 2024-1-1 12:05:00.861324+00
</code></pre>
<p>والمعنى كما يلي:</p>
<blockquote>
<p>يستند تجمّع قاعدة البيانات (معرّف الخط الزمني 2) إلى النسخة الاحتياطية الأساسية من معرّف الخط الزمني 1. وقد استُعيد إلى ما قبل ‘2024-1-1 12:05:00.861324+00’ بإعادة تنفيذ سجلات الأرشيف حتى LSN ‘0/A000198’.</p>
</blockquote>
<p>وبهذه الطريقة، يوفّر كل ملف تاريخ خط زمني سجلًا كاملًا لتجمّع قاعدة بيانات مستعاد بعينه. علاوة على ذلك، تستخدم عملية PITR نفسها هذا الملف. ويشرح القسم التالي التفاصيل.</p>
<p>** معلومات</p>
<p>تغيّر تنسيق ملف تاريخ الخط الزمني في الإصدار 9.3 (2013).</p>
<p>والتنسيقان معروضان أدناه:</p>
<p>في الإصدار 9.3 وما بعده:</p>
<pre><code>timelineId	LSN	&quot;reason&quot;
</code></pre>
<p>حتى الإصدار 9.2:</p>
<pre><code>timelineId	WAL_segment	&quot;reason&quot;
</code></pre>
<h1>10.4. الاستعادة الزمنية باستخدام ملف تاريخ الخط الزمني</h1>
<p>ملف تاريخ الخط الزمني ضروري لتنفيذ عملية الاستعادة الزمنية (PITR) الثانية وما بعدها. ويوضّح المثال التالي فائدته خلال محاولة استعادة ثانية.</p>
<p>تأمّل سيناريو يحدث فيه خطأ عند ‘12:15:00’ في تجمّع قاعدة بيانات مستعاد بمعرّف خط زمني 2. لاستعادة قاعدة البيانات إلى هذه النقطة، ينبغي إعداد ملف postgresql.conf (أو recovery.conf في الإصدار 11 أو أقدم) كما يلي:</p>
<pre><code>restore_command = 'cp /mnt/server/archivedir/%f %p'
recovery_target_time = &quot;2024-1-1 12:15:00 GMT&quot;
recovery_target_timeline = 2
</code></pre>
<p>تحدّد المعلمة <a href="https://www.postgresql.org/docs/current/runtime-config-wal.html#GUC-RECOVERY-TARGET-TIME">recovery_target_time</a> وقت الاستعادة المطلوب. وتُضبط المعلمة <a href="https://www.postgresql.org/docs/current/runtime-config-wal.html#GUC-RECOVERY-TARGET-TIMELINE">recovery_target_timeline</a> على 2 للاستعادة على طول ذلك الخط الزمني تحديدًا.</p>
<p>تؤدي إعادة تشغيل خادم PostgreSQL إلى الدخول في وضع PITR واستعادة قاعدة البيانات إلى الوقت الهدف على طول معرّف الخط الزمني 2 (انظر الشكل 10.6).</p>
<p><img src="/arabic-cs-library/images/postgres-internals/pgsql10-fig-10-06.webp" alt=""></p>
<h4>الشكل 10.6. استعادة قاعدة البيانات عند 12:15:00 على طول معرّف الخط الزمني 2.</h4>
<p>أثناء الاستعادة، ينفّذ PostgreSQL الخطوات التالية:</p>
<ol>
<li>يقرأ PostgreSQL قيمة ‘CHECKPOINT LOCATION’ من ملف backup_label.</li>
<li>يقرأ PostgreSQL قيم المعلمات من postgresql.conf (أو recovery.conf في الإصدار 11 أو أقدم)؛ وفي هذا المثال، <a href="https://www.postgresql.org/docs/current/runtime-config-wal.html#GUC-RESTORE-COMMAND">restore_command</a> و<a href="https://www.postgresql.org/docs/current/runtime-config-wal.html#GUC-RECOVERY-TARGET-TIME">recovery_target_time</a> و<a href="https://www.postgresql.org/docs/current/runtime-config-wal.html#GUC-RECOVERY-TARGET-TIMELINE">recovery_target_timeline</a>.</li>
<li>يقرأ PostgreSQL ملف تاريخ الخط الزمني “00000002.history” المقابل لقيمة <a href="https://www.postgresql.org/docs/current/runtime-config-wal.html#GUC-RECOVERY-TARGET-TIMELINE">recovery_target_timeline</a>.</li>
<li>يعيد PostgreSQL تنفيذ بيانات WAL باستخدام هذه الخطوات: من نقطة إعادة التنفيذ حتى LSN ‘0/A000198’ (المحدد في ملف 00000002.history)، يقرأ PostgreSQL بيانات WAL من سجلات الأرشيف ذات معرّف الخط الزمني 1 ويعيد تنفيذها.</li>
<li>من النقطة بعد LSN ‘0/A000198’ إلى النقطة قبل الطابع الزمني ‘2024-1-1 12:15:00’، يقرأ PostgreSQL بيانات WAL من سجلات الأرشيف ذات معرّف الخط الزمني 2 ويعيد تنفيذها.</li>
</ol>
<p>عند اكتمال عملية الاستعادة، يتقدّم معرّف الخط الزمني الحالي إلى 3. وينشئ PostgreSQL ملف تاريخ خط زمني جديدًا “00000003.history” في الدليل الفرعي pg_wal (أو pg_xlog في الإصدار 9.6 أو أقدم) وفي دليل الأرشيف.</p>
<pre><code class="language-bash">$ <span class="hljs-built_in">cat</span> /home/postgres/archivelogs/00000003.<span class="hljs-built_in">history</span>
1         0/A000198     before 2024-1-1 12:05:00.861324+00

2         0/B000078     before 2024-1-1 12:15:00.927133+00
</code></pre>
<p>ولعمليات PITR المتعددة، يجب ضبط معرّف الخط الزمني المناسب صراحةً لضمان استخدام ملف تاريخ الخط الزمني الصحيح.</p>
<p>وتعمل ملفات تاريخ الخط الزمني لا كسجلات لتاريخ تجمّع قاعدة البيانات فحسب، بل أيضًا كتعليمات استعادة لعملية PITR.</p>
<h1>10.5. النسخ الاحتياطي التزايدي</h1>
<p>النسخ الاحتياطية المنتظمة ضرورية للتشغيل الطبيعي. ومع ذلك، يستهلك الاحتفاظ بعدة نسخ احتياطية كاملة مساحة تخزين كبيرة.</p>
<p>ولمعالجة هذه المشكلة، قدّم PostgreSQL النسخ الاحتياطية التزايدية في الإصدار 17 (2024). ويحفظ النسخ الاحتياطي التزايدي الأجزاء المتغيّرة فقط من الملفات المعدَّلة منذ النسخة الاحتياطية السابقة.</p>
<p>تصف الأقسام الفرعية التالية نظرة عامة على النسخ الاحتياطية التزايدية، وعملية إنشائها باستخدام pg_basebackup، وتنسيق البيانات الداخلي.</p>
<p>محتويات القسم</p>
<ul>
<li>10.5.1. نظرة عامة على النسخ الاحتياطي التزايدي</li>
<li>10.5.2. كيفية أخذ نسخ احتياطية تزايدية</li>
<li>10.5.3. تنسيق ملف INCREMENTAL</li>
</ul>
<h2 id="1051-نظرة-عامة-على-النسخ-الاحتياطي-التزايدي">10.5.1. نظرة عامة على النسخ الاحتياطي التزايدي</h2>
<h3 id="10511-أخذ-نسخة-احتياطية-تزايدية">10.5.1.1. أخذ نسخة احتياطية تزايدية</h3>
<p>يعتمد النسخ الاحتياطي التزايدي على نسخة احتياطية كاملة وملفات ملخّص WAL. وتجمع هذه الملفات عملية مُلخِّص WAL، الموصوفة في القسم 9.6.2. ويبدأ هذا القسم بشرح النسخة الاحتياطية الكاملة الأولية.</p>
<ol>
<li><strong>أخذ النسخة الاحتياطية الكاملة:</strong> بعد إصدار do_pg_backup_start()، تُؤخذ نسخة احتياطية كاملة. وتحتوي هذه النسخة على جميع ملفات العلاقات. ويفترض هذا الشرح أن نقطة إعادة التنفيذ للنسخة الاحتياطية الكاملة هي <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>R</mi><mi>E</mi><mi>D</mi><msub><mi>O</mi><mrow><mi>f</mi><mi>u</mi><mi>l</mi><mi>l</mi></mrow></msub></mrow><annotation encoding="application/x-tex">REDO_{full}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.9694em;vertical-align:-0.2861em;"></span><span class="mord mathnormal" style="margin-right:0.0077em;">R</span><span class="mord mathnormal" style="margin-right:0.0576em;">E</span><span class="mord mathnormal" style="margin-right:0.0278em;">D</span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">O</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3361em;"><span style="top:-2.55em;margin-left:-0.0278em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight" style="margin-right:0.1076em;">f</span><span class="mord mathnormal mtight">u</span><span class="mord mathnormal mtight" style="margin-right:0.0197em;">l</span><span class="mord mathnormal mtight" style="margin-right:0.0197em;">l</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.2861em;"><span></span></span></span></span></span></span></span></span></span>.</li>
<li><strong>تتبّع التغييرات:</strong> تتتبّع عملية مُلخِّص WAL التغييرات في جميع كتل قاعدة البيانات وتكتب هذه التعديلات في ملفات ملخّص WAL.</li>
<li><strong>أخذ النسخة الاحتياطية التزايدية:</strong> لنفترض أن نقطة إعادة التنفيذ لهذه النسخة التزايدية هي <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>R</mi><mi>E</mi><mi>D</mi><msub><mi>O</mi><mrow><mi>i</mi><mi>n</mi><mi>c</mi><mn>01</mn></mrow></msub></mrow><annotation encoding="application/x-tex">REDO_{inc01}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8333em;vertical-align:-0.15em;"></span><span class="mord mathnormal" style="margin-right:0.0077em;">R</span><span class="mord mathnormal" style="margin-right:0.0576em;">E</span><span class="mord mathnormal" style="margin-right:0.0278em;">D</span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">O</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3117em;"><span style="top:-2.55em;margin-left:-0.0278em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">in</span><span class="mord mathnormal mtight">c</span><span class="mord mtight">01</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span>. وباستخدام ملفات الملخّص المتولّدة بين <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>R</mi><mi>E</mi><mi>D</mi><msub><mi>O</mi><mrow><mi>f</mi><mi>u</mi><mi>l</mi><mi>l</mi></mrow></msub></mrow><annotation encoding="application/x-tex">REDO_{full}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.9694em;vertical-align:-0.2861em;"></span><span class="mord mathnormal" style="margin-right:0.0077em;">R</span><span class="mord mathnormal" style="margin-right:0.0576em;">E</span><span class="mord mathnormal" style="margin-right:0.0278em;">D</span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">O</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3361em;"><span style="top:-2.55em;margin-left:-0.0278em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight" style="margin-right:0.1076em;">f</span><span class="mord mathnormal mtight">u</span><span class="mord mathnormal mtight" style="margin-right:0.0197em;">l</span><span class="mord mathnormal mtight" style="margin-right:0.0197em;">l</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.2861em;"><span></span></span></span></span></span></span></span></span></span> و<span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>R</mi><mi>E</mi><mi>D</mi><msub><mi>O</mi><mrow><mi>i</mi><mi>n</mi><mi>c</mi><mn>01</mn></mrow></msub></mrow><annotation encoding="application/x-tex">REDO_{inc01}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8333em;vertical-align:-0.15em;"></span><span class="mord mathnormal" style="margin-right:0.0077em;">R</span><span class="mord mathnormal" style="margin-right:0.0576em;">E</span><span class="mord mathnormal" style="margin-right:0.0278em;">D</span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">O</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3117em;"><span style="top:-2.55em;margin-left:-0.0278em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">in</span><span class="mord mathnormal mtight">c</span><span class="mord mtight">01</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span>، يحفظ النسخ الاحتياطي التزايدي الكتل المتغيّرة فقط بدلًا من ملفات العلاقات كاملة.</li>
</ol>
<p><img src="/arabic-cs-library/images/postgres-internals/pgsql10-fig-10-07.webp" alt=""></p>
<h4>الشكل 10.7. مفهوم أخذ نسخة احتياطية تزايدية.</h4>
<p>وهناك نقطتان مهمتان بشأن هذه العملية:</p>
<ul>
<li>تُخزَّن ملفات العلاقات وخرائط الظهور كملفات نسخ احتياطي تزايدية، بينما <strong>تُنسخ ملفات خريطة المساحة الحرة (FSM) كاملة دائمًا</strong>. وذلك لأن تفريعات FSM لا يتتبّعها مُلخِّص WAL، كما ذُكر في القسم 9.6.2.</li>
<li>إذا أُنشئت علاقة بعد النسخة الاحتياطية السابقة، ينسخ النظام ملف العلاقة كاملًا.</li>
</ul>
<p>وتتبع ملفات النسخ الاحتياطي التزايدي اصطلاحات التسمية التالية:</p>
<ul>
<li><strong>العلاقة:</strong> <code>INCREMENTAL.{oid}</code></li>
<li><strong>خريطة الظهور:</strong> <code>INCREMENTAL.{oid}_vm</code></li>
</ul>
<p>فمثلًا، يُسمى ملف النسخ الاحتياطي التزايدي للجدول t1 (OID = 16551) ‘INCREMENTAL.16551’.</p>
<p>ويوضّح المثال التالي ملفي النسخة الكاملة والتزايدية للجدول t1:</p>
<pre><code class="language-bash">$ <span class="hljs-built_in">ls</span> -la -h backup/full/base/16425/ | grep <span class="hljs-string">&quot;16551$&quot;</span>
-rw------- 1 postgres postgres 32K Oct 17 11:11 16551
16551
$ <span class="hljs-built_in">ls</span> -la -h backup/inc01/base/16425/ | grep <span class="hljs-string">&quot;16551$&quot;</span>
-rw------- 1 postgres postgres 24K Oct 17 11:20 INCREMENTAL.16551
INCREMENTAL.16551
</code></pre>
<h3 id="10512-إعادة-بناء-النسخة-الاحتياطية">10.5.1.2. إعادة بناء النسخة الاحتياطية</h3>
<p>يوفّر PostgreSQL أداة <a href="https://www.postgresql.org/docs/current/app-pgcombinebackup.html">pg_combinebackup</a> لإعادة بناء نسخة احتياطية أساسية من النسخ الاحتياطية التزايدية.</p>
<p>إذا كانت نسخة احتياطية كاملة موجودة في ‘/usr/local/pgsql/backup/full’ ونسخة تزايدية في ‘/usr/local/pgsql/backup/inc01’، فإن الأمر التالي يعيد بناء النسخة الاحتياطية الأساسية تحت ‘/usr/local/pgsql/reconstructed’:</p>
<pre><code class="language-bash">$ pg_combinebackup -d -n -o /usr/local/pgsql/reconstructed  \\
&gt;    /usr/local/pgsql/backup/full/  \\
&gt;    /usr/local/pgsql/backup/inc01/
</code></pre>
<p>يوضّح الشكل 10.8 كيفية إعادة بناء pg_combinebackup لنسخة احتياطية أساسية. وجوهر الأمر أن pg_combinebackup تطبّق تغييرات الكتل المخزّنة في ملف النسخ الاحتياطي التزايدي على ملف العلاقة الأصلي.</p>
<p>فمثلًا، إذا كان الجدول t1 (OID=16551) موجودًا في النسخة الاحتياطية الكاملة وكانت نسخة تزايدية تحتوي على INCREMENTAL.16551، تكتب pg_combinebackup فوق الكتل المتغيّرة (مثل الكتلتين 0 و3) من الملف التزايدي في الملف الأصلي ‘16551’.</p>
<p><img src="/arabic-cs-library/images/postgres-internals/pgsql10-fig-10-08.webp" alt=""></p>
<h4>الشكل 10.8. مفهوم إعادة بناء نسخة احتياطية أساسية.</h4>
<h2 id="1052-كيفية-أخذ-نسخ-احتياطية-تزايدية">10.5.2. كيفية أخذ نسخ احتياطية تزايدية</h2>
<p>لأخذ نسخة احتياطية تزايدية، استخدم الخيار ‘–incremental’ متبوعًا بمسار ملف بيان النسخة الاحتياطية السابقة.</p>
<p>فمثلًا، لأخذ نسخة احتياطية تزايدية من المضيف 192.168.1.10 إلى الدليل المحلي ‘/usr/local/pgsql/backup/inc01’ استنادًا إلى النسخة الاحتياطية الكاملة في ‘/usr/local/pgsql/backup/full’، نفّذ الأمر التالي:</p>
<pre><code class="language-bash">$ pg_basebackup -h 192.168.1.10 -p 5432 \\
&gt;   --incremental /usr/local/pgsql/backup/full/backup_manifest \\
&gt;   -D /usr/local/pgsql/backup/inc01 -X stream -P -v
</code></pre>
<p>يوضّح الشكل 10.9 تسلسل أخذ pg_basebackup لنسخة احتياطية تزايدية:</p>
<p><img src="/arabic-cs-library/images/postgres-internals/pgsql10-fig-10-09.webp" alt=""></p>
<h4>الشكل 10.9. تسلسل عمل pg_basebackup في وضع النسخ الاحتياطي التزايدي.</h4>
<ul>
<li>(1) طلب اتصال</li>
<li>(2) إنشاء عملية walsender</li>
<li>(3) إرسال ملف بيان النسخة الاحتياطية: ترسل pg_basebackup ملف backup_manifest الخاص بالنسخة السابقة.</li>
<li>(4) تهيئة معلمات النسخ الاحتياطي التزايدي: تستدعي عملية walsender الدالة FinalizeIncrementalManifest() لاسترجاع الخط الزمني وStart-LSN من ملف بيان النسخة السابقة.</li>
<li>(5) طلب نسخة احتياطية أساسية</li>
<li>(6) تنفيذ do_pg_backup_start()</li>
<li>(7) تحديد الكتل المعدَّلة: تستدعي عملية walsender الدالة PrepareForIncrementalbackup() لإنشاء قائمة بجميع كتل العلاقات المعدَّلة. وتحدّد هذه التغييرات بتحليل ملفات الملخّص من Start-LSN (المسترجع في الخطوة 4) إلى أحدث نقطة إعادة تنفيذ (المتولّدة في الخطوة 6).</li>
<li>(8) إرسال ملفات INCREMENTAL: ترسل عملية walsender ملفات نسخ احتياطي تزايدية بدلًا من ملفات العلاقات وخرائط الظهور كاملة. وتتكوّن هذه الملفات من كتلة ترويسة وكتل متغيّرة، وفقًا للقائمة المنشأة في الخطوة 7.</li>
<li>(9) تنفيذ do_pg_backup_stop()</li>
<li>(10) إرسال ملفات WAL</li>
<li>(11) إرسال ملف backup_manifest</li>
</ul>
<p>وفي الخطوة 8، ترسل عملية walsender ملف العلاقة كاملًا إذا كانت العلاقة قد أُنشئت بعد النسخة الاحتياطية السابقة.</p>
<p>لأخذ النسخة الاحتياطية التزايدية التالية، نفّذ الأمر التالي مع توجيه الخيار ‘–incremental’ إلى ملف بيان النسخة الاحتياطية التزايدية السابقة:</p>
<pre><code class="language-bash">$ pg_basebackup -h 192.168.1.10 -p 5432 \\
&gt;   --incremental /usr/local/pgsql/backup/inc01/backup_manifest \\
&gt;   -D /usr/local/pgsql/backup/inc02 -X stream -P -v
</code></pre>
<h2 id="1053-تنسيق-ملف-incremental">10.5.3. تنسيق ملف INCREMENTAL</h2>
<p>يتكوّن ملف INCREMENTAL عادةً من كتلة ترويسة وكتل معدَّلة، حجم كل منها 8 كيلوبايت.</p>
<p><img src="/arabic-cs-library/images/postgres-internals/pgsql10-fig-10-10.webp" alt=""></p>
<h4>الشكل 10.10. تنسيق ملف INCREMENTAL.</h4>
<p>وتحتوي كتلة الترويسة على أربعة أنواع من المعلومات:</p>
<ul>
<li><strong>رقم سحري (Magic Number)</strong>: تبدأ الترويسة بـ‘0xd3ae1f0d’ لتحديدها كملف نسخ احتياطي تزايدي.</li>
<li><strong>num_incremental_block</strong>: عدد الكتل المعدَّلة.</li>
<li><strong>truncation_block_length</strong>: تمثّل هذه القيمة عادةً العدد الكلي للكتل في الجدول وخريطة الظهور المقابلين لهذا الملف. ووفقًا للمعالجة الداخلية، قد تتجاوز هذه القيمة. انظر <a href="https://github.com/postgres/postgres/blob/7f3b41ce48a58f090da94dbcc737483c217ce9c3/src/backend/backup/basebackup_incremental.c#L845">الشيفرة المصدرية</a> للتفاصيل.</li>
<li><strong>قائمة أرقام الكتل المعدَّلة</strong>: تخزّن أرقام الكتل المعدَّلة. فمثلًا، إذا عُدِّلت الكتلتان 0 و3، تخزّن “0” و“3”.</li>
</ul>
<p>تكون كتلة الترويسة عادةً 8 كيلوبايت، أو مضاعفًا لـ8 كيلوبايت. وتُحشى الكتلة بالأصفار للحفاظ على محاذاة 8 كيلوبايت بعد قائمة أرقام الكتل. وإذا تجاوزت القائمة 8 كيلوبايت، يضيف PostgreSQL كتل ترويسة إضافية.</p>
<p>وإذا اقتُطع جدول أو أُسقط أو <strong>بقي دون تغيير</strong>، تصبح كتلة ترويسة 12 بايتًا تحتوي على ثلاثة حقول: رقم سحري، وnum_incremental_block مضبوط على 0، وtruncation_block_length يساوي 1. ويصبح ملف INCREMENTAL نفسه أيضًا ملفًا بحجم 12 بايت يحتوي على هذه الترويسة فقط.</p>
<p>يوضّح الشكل 10.11 أربعة أمثلة على ملفات INCREMENTAL، كما هو مشروح في القسم 9.6.2.2:</p>
<p><img src="/arabic-cs-library/images/postgres-internals/pgsql10-fig-10-11.webp" alt=""></p>
<h4>الشكل 10.11. أربعة أمثلة على ملفات INCREMENTAL</h4>
`,e={book:s,chapter:a,chapterTitle:n,slug:t,title:p,headings:l,html:o};export{s as book,a as chapter,n as chapterTitle,e as default,l as headings,o as html,t as slug,p as title};
