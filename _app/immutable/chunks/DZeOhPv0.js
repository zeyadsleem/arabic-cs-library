const e="backend-first-principles",t="databases",a="إتقان قواعد البيانات مع Postgres",s="schema-and-constraints",n="الترحيلات والقيود والمشغّلات",i=[{depth:2,id:"do-not-change-the-table-by-hand-لا-تعدل-الجدول-بيدك",text:"Do not change the table by hand (لا تعدّل الجدول بيدك)"},{depth:2,id:"what-the-database-carries-for-you-ما-تحمله-القاعدة-عنك",text:"What the database carries for you (ما تحمله القاعدة عنك)"},{depth:2,id:"migrations-live-with-the-code-الترحيلات-مع-الشيفرة",text:"Migrations live with the code (الترحيلات مع الشيفرة)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],o=`<h2 id="do-not-change-the-table-by-hand-لا-تعدل-الجدول-بيدك"><bdi>Do not change the table by hand </bdi>(لا تعدّل الجدول بيدك)</h2>
<p>الخطأ الشائع: أن تفتح أداة رسومية وتنفّذ <code>ALTER TABLE</code> مباشرة، فلا يبقى أثر لما فعلت، ولا يعرف زميلك لماذا تغيّر الجدول. والعلاج هو الترحيل: ملفات <code>SQL</code> مرقّمة تُطبَّق بالترتيب.</p>
<pre><code class="language-text">db/migrations/
  001_create_users.sql
  002_create_projects.sql
  003_add_projects_status.sql
</code></pre>
<p>ولكل ملف قسمان: صاعد يطبّق التغيير، وهابط يرجعه. فإذا احتجت أن تعود خطوة إلى الوراء، عادت القاعدة معك.</p>
<h2 id="what-the-database-carries-for-you-ما-تحمله-القاعدة-عنك"><bdi>What the database carries for you </bdi>(ما تحمله القاعدة عنك)</h2>
<p>ثم يعرض ما يمكن أن تحمله القاعدة بدلًا من شيفرتك: القيود التي تمنع القيم الفارغة أو المكرّرة، والفهارس التي تسرّع القراءة، والمشغّلات التي تنفّذ عملًا تلقائيًا عند الإدخال أو التعديل، كتحديث حقل «آخر تعديل».</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/databases--schema-and-constraints--migrations.jpg" alt="عرض المؤلف لملفات الترحيل وللجدول الذي يتابع أرقام النسخ المطبّقة"></p>
<h2 id="migrations-live-with-the-code-الترحيلات-مع-الشيفرة"><bdi>Migrations live with the code </bdi>(الترحيلات مع الشيفرة)</h2>
<p>والقاعدة الأخيرة: أن تُحفظ الترحيلات في المستودع نفسه مع الشيفرة، فتصير تاريخًا للقاعدة يمكن قراءته ومراجعته، لا خطوات متفرّقة في ذاكرة أحدهم.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=F7Vwp2Xo5Do&amp;t=3330s">الفيديو على يوتيوب</a></li>
<li><a href="https://www.postgresql.org/docs/current/ddl-constraints.html">القيود في PostgreSQL</a></li>
<li><a href="https://www.postgresql.org/docs/current/">توثيق PostgreSQL الرسمي</a></li>
</ul>
`,r={book:e,chapter:t,chapterTitle:a,slug:s,title:n,headings:i,html:o};export{e as book,t as chapter,a as chapterTitle,r as default,i as headings,o as html,s as slug,n as title};
