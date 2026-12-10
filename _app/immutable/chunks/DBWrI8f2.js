const s="backend-first-principles",t="databases",a="إتقان قواعد البيانات مع Postgres",e="postgres-and-types",n="الجداول والأنواع: اختيار الحقل الصحيح",p=[{depth:2,id:"الجدول-أولا",text:"الجدول أولًا"},{depth:2,id:"الأنواع-ليست-تفصيلا",text:"الأنواع ليست تفصيلًا"},{depth:2,id:"النص-أيضا-له-أنواع",text:"النصّ أيضًا له أنواع"},{depth:2,id:"المراجع",text:"المراجع"}],r=`<h2 id="الجدول-أولا">الجدول أولًا</h2>
<p>كل قاعدة علائقية تبدأ من الجدول: أعمدة لكل منها نوع، وصفوف تُدخل فيها القيم. ويشرح المؤلف عمود المعرّف الذي يتولّد تلقائيًا، فتصير كل قيمة فيه أكبر من سابقتها بلا تدخّل منك.</p>
<pre><code class="language-sql"><span class="hljs-keyword">CREATE TABLE</span> users (
  id         BIGSERIAL <span class="hljs-keyword">PRIMARY KEY</span>,
  email      TEXT <span class="hljs-keyword">NOT NULL</span> <span class="hljs-keyword">UNIQUE</span>,
  full_name  TEXT <span class="hljs-keyword">NOT NULL</span>,
  created_at TIMESTAMPTZ <span class="hljs-keyword">NOT NULL</span> <span class="hljs-keyword">DEFAULT</span> now()
);
</code></pre>
<h2 id="الأنواع-ليست-تفصيلا">الأنواع ليست تفصيلًا</h2>
<p>ثم يمرّ على الأنواع الرقمية: أنواع الأعداد الصحيحة تتفاوت في سعة التخزين لا في السلوك، فتختارها بحسب ما تتوقع أن يصل إليه العدد. أما الأعداد العشرية فللعملات حكاية أخرى.</p>
<p>والقاعدة التي يعرضها: حين تكون الدقة مهمة، كسعر أو مبلغ مالي، فاستعمل النوع العشري المضبوط، لا النوع العائم. لأن العائم يمثّل الكسور تقريبًا، والتقريب لا يصلح لحساب المال.</p>
<h2 id="النص-أيضا-له-أنواع">النصّ أيضًا له أنواع</h2>
<p>وللنصوص أنواع: نصّ محدود الطول، ونصّ غير محدود، ونصّ بلا حدّ أعلى. والاختيار بينها قرار تصميم لا ذوق، لأن كل نوع يحمل معه ما يقبله وما يرفضه.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/databases--postgres-and-types--types.jpg" alt="عرض المؤلف في محرّر الاستعلامات لجدول تجريبي يجمع أنواع Postgres: أعداد صحيحة وعشرية ونصوص وتواريخ ومعرّفات وصيغ JSON ومصفوفات"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=F7Vwp2Xo5Do&amp;t=1990s">الفيديو على يوتيوب</a></li>
<li><a href="https://www.postgresql.org/docs/current/">توثيق PostgreSQL الرسمي</a></li>
<li><a href="https://www.postgresql.org/docs/current/datatype.html">أنواع البيانات في PostgreSQL</a></li>
</ul>
`,l={book:s,chapter:t,chapterTitle:a,slug:e,title:n,headings:p,html:r};export{s as book,t as chapter,a as chapterTitle,l as default,p as headings,r as html,e as slug,n as title};
