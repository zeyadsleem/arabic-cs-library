const t="backend-first-principles",s="databases",e="إتقان قواعد البيانات مع Postgres",n="schema-and-constraints",a="الترحيلات والقيود والمشغّلات",c=[{depth:2,id:"لا-تعدل-الجدول-بيدك",text:"لا تعدّل الجدول بيدك"},{depth:2,id:"ما-تحمله-القاعدة-عنك",text:"ما تحمله القاعدة عنك"},{depth:2,id:"الترحيلات-مع-الشيفرة",text:"الترحيلات مع الشيفرة"},{depth:2,id:"المراجع",text:"المراجع"}],r=`<h2 id="لا-تعدل-الجدول-بيدك">لا تعدّل الجدول بيدك</h2>
<p>الخطأ الشائع: أن تفتح أداة رسومية وتنفّذ <code>ALTER TABLE</code> مباشرة، فلا يبقى أثر لما فعلت، ولا يعرف زميلك لماذا تغيّر الجدول. والعلاج هو الترحيل: ملفات <code>SQL</code> مرقّمة تُطبَّق بالترتيب.</p>
<pre><code class="language-text">db/migrations/
  001_create_users.sql
  002_create_projects.sql
  003_add_projects_status.sql
</code></pre>
<p>ولكل ملف قسمان: صاعد يطبّق التغيير، وهابط يرجعه. فإذا احتجت أن تعود خطوة إلى الوراء، عادت القاعدة معك.</p>
<h2 id="ما-تحمله-القاعدة-عنك">ما تحمله القاعدة عنك</h2>
<p>ثم يعرض ما يمكن أن تحمله القاعدة بدلًا من شيفرتك: القيود التي تمنع القيم الفارغة أو المكرّرة، والفهارس التي تسرّع القراءة، والمشغّلات التي تنفّذ عملًا تلقائيًا عند الإدخال أو التعديل، كتحديث حقل «آخر تعديل».</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/databases--schema-and-constraints--migrations.jpg" alt="عرض المؤلف لملفات الترحيل وللجدول الذي يتابع أرقام النسخ المطبّقة"></p>
<h2 id="الترحيلات-مع-الشيفرة">الترحيلات مع الشيفرة</h2>
<p>والقاعدة الأخيرة: أن تُحفظ الترحيلات في المستودع نفسه مع الشيفرة، فتصير تاريخًا للقاعدة يمكن قراءته ومراجعته، لا خطوات متفرّقة في ذاكرة أحدهم.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=F7Vwp2Xo5Do&amp;t=3330s">الفيديو على يوتيوب</a></li>
<li><a href="https://www.postgresql.org/docs/current/ddl-constraints.html">القيود في PostgreSQL</a></li>
<li><a href="https://www.postgresql.org/docs/current/">توثيق PostgreSQL الرسمي</a></li>
</ul>
`,i={book:t,chapter:s,chapterTitle:e,slug:n,title:a,headings:c,html:r};export{t as book,s as chapter,e as chapterTitle,i as default,c as headings,r as html,n as slug,a as title};
