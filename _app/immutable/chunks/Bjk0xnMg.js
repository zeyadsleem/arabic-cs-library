const s="backend-first-principles",e="databases",n="إتقان قواعد البيانات مع Postgres",t="relations-and-integrity",a="العلاقات وسلامة المراجع",p=[{depth:2,id:"علاقة-واحد-بواحد",text:"علاقة واحد بواحد"},{depth:2,id:"القيم-المحدودة-والمراجع",text:"القيم المحدودة والمراجع"},{depth:2,id:"لماذا-في-القاعدة-لا-في-الشيفرة",text:"لماذا في القاعدة لا في الشيفرة"},{depth:2,id:"المراجع",text:"المراجع"}],r=`<h2 id="علاقة-واحد-بواحد">علاقة واحد بواحد</h2>
<p>لماذا يوضع ملف المستخدم في جدول آخر؟ لأن بيانات الملف الشخصي كثيرة، وتتغيّر كثيرًا، فتضخّم جدول المستخدمين وتجعل كل ترحيل عليه ثقيلًا. فيُفصل الجدول، ويُربط بعلاقة واحد بواحد: صفٌّ واحد هنا يقابله صفٌّ واحد هناك.</p>
<p>وفي هذا الجدول لا نكرّر المعرّف، بل نستعمل معرّف المستخدم مفتاحًا. ولهذا تظهر أعمدة قابلة للفراغ: لا كل مستخدم يريد أن يكتب نبذة عن نفسه.</p>
<pre><code class="language-sql"><span class="hljs-keyword">CREATE TABLE</span> user_profiles (
  user_id <span class="hljs-type">BIGINT</span> <span class="hljs-keyword">PRIMARY KEY</span> <span class="hljs-keyword">REFERENCES</span> users(id) <span class="hljs-keyword">ON</span> <span class="hljs-keyword">DELETE</span> CASCADE,
  bio     TEXT,
  phone   TEXT
);
</code></pre>
<h2 id="القيم-المحدودة-والمراجع">القيم المحدودة والمراجع</h2>
<p>وللحقول ذات القيم المعروفة نوع خاص: تعداد. وتُعطى قيمة افتراضية حتى لا تحتاج أن ترسلها في كل إدخال.</p>
<p>ثم يأتي أهم ما في الجدول: المفتاح الأجنبي. حقل <code>owner_id</code> في جدول المشاريع يشير إلى <code>users(id)</code>، فلا يوجد مشروع بلا مالك موجود. ويحدّد المؤلف سلوك الحذف: أن يُمنع الحذف إن كانت هناك صفوف تعتمد على الصف، أو أن تُحذف معه.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/databases--relations-and-integrity--relations.jpg" alt="رسم المؤلف لجداول المستخدم والملف الشخصي والمشروع وصلاتها"></p>
<h2 id="لماذا-في-القاعدة-لا-في-الشيفرة">لماذا في القاعدة لا في الشيفرة</h2>
<p>لأن الشيفرة يمكن أن تُتجاوز: سكربت، أو أداة، أو إصلاح طارئ. أما القيد في القاعدة فيسري على كل من يكتب، أيًّا كانت الطريقة.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=F7Vwp2Xo5Do&amp;t=4620s">الفيديو على يوتيوب</a></li>
<li><a href="https://www.postgresql.org/docs/current/ddl-constraints.html">القيود في PostgreSQL</a></li>
<li><a href="https://www.postgresql.org/docs/current/">توثيق PostgreSQL الرسمي</a></li>
</ul>
`,i={book:s,chapter:e,chapterTitle:n,slug:t,title:a,headings:p,html:r};export{s as book,e as chapter,n as chapterTitle,i as default,p as headings,r as html,t as slug,a as title};
