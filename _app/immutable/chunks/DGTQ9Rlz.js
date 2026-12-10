const s="use-the-index-luke",n="sql-example-schema-db2-performance-testing-scalability",a="Db2 (LUW) سكربتات المثال لـ «الأداء وقابلية التوسّع»",l="index",p="Db2 (LUW) Example Scripts for “Testing and Scalability” (سكربتات أمثلة Db2 (LUW) لـ«الاختبار وقابلية التوسع»)",e=[],c=`<p>يحتوي هذا القسم على شيفرة <code>create</code> و<code>insert</code> وPL/SQL لتشغيل اختبار قابلية التوسع من <a href="/arabic-cs-library/book/use-the-index-luke/sql-testing-scalability/index">الفصل 3<em>الأداء وقابلية التوسع</em></a> في قاعدة بيانات Db2 (LUW).</p>
<h4><bdi>Warning </bdi>(تحذير)</h4>
<p>ستنشئ هذه السكربتات كائنات كبيرة في قاعدة البيانات وتنتج كمية هائلة من سجلات الإعادة (redo logs).</p>
<pre><code class="language-sql"><span class="hljs-comment">--#SET TERMINATOR ;</span>

<span class="hljs-comment">-- Disable autocommit</span>
<span class="hljs-keyword">UPDATE</span> COMMAND OPTIONS <span class="hljs-keyword">USING</span> C OFF;

<span class="hljs-keyword">CREATE TABLE</span> scale_data (
   section <span class="hljs-type">NUMERIC</span>(<span class="hljs-number">10</span>,<span class="hljs-number">0</span>) <span class="hljs-keyword">NOT NULL</span>,
   id1     <span class="hljs-type">NUMERIC</span>(<span class="hljs-number">10</span>,<span class="hljs-number">0</span>) <span class="hljs-keyword">NOT NULL</span>,
   id2     <span class="hljs-type">NUMERIC</span>(<span class="hljs-number">10</span>,<span class="hljs-number">0</span>) <span class="hljs-keyword">NOT NULL</span>
) <span class="hljs-keyword">NOT</span> LOGGED INITIALLY;
</code></pre>
<p>ملاحظة:</p>
<ul>
<li>الإيداع التلقائي معطَّل لتعطيل التسجيل لهذا الجدول. ويُنفَّذ الإيداع في الخطوة التالية.</li>
<li>لا يوجد مفتاح أساسي (لإبقاء توليد البيانات بسيطاً)</li>
<li>لا يوجد فهرس (بعد). ويُنشأ ذلك بعد ملء الجدول</li>
<li>لا يوجد عمود «نفايات» (junk) لأن الجدول لا يُوصَل إليه فعلاً أثناء الاختبار</li>
</ul>
<pre><code class="language-sql"><span class="hljs-comment">--#SET TERMINATOR ;</span>

<span class="hljs-keyword">INSERT INTO</span> scale_data (section, id1, id2)
<span class="hljs-keyword">WITH</span> sections (n) <span class="hljs-keyword">AS</span>
( <span class="hljs-keyword">SELECT</span> <span class="hljs-number">1</span> n   <span class="hljs-keyword">FROM</span> sysibm.sysdummy1
   <span class="hljs-keyword">UNION</span> <span class="hljs-keyword">ALL</span>
  <span class="hljs-keyword">SELECT</span> n <span class="hljs-operator">+</span> <span class="hljs-number">1</span> <span class="hljs-keyword">FROM</span> sections
   <span class="hljs-keyword">WHERE</span> n <span class="hljs-operator">&lt;</span> <span class="hljs-number">300</span>
)
, gen (n) <span class="hljs-keyword">AS</span>
( <span class="hljs-keyword">SELECT</span> <span class="hljs-number">1</span> n   <span class="hljs-keyword">FROM</span> sysibm.sysdummy1
   <span class="hljs-keyword">UNION</span> <span class="hljs-keyword">ALL</span>
  <span class="hljs-keyword">SELECT</span> n <span class="hljs-operator">+</span> <span class="hljs-number">1</span> <span class="hljs-keyword">FROM</span> gen
   <span class="hljs-keyword">WHERE</span> n <span class="hljs-operator">&lt;</span> <span class="hljs-number">900000</span>
)
<span class="hljs-keyword">SELECT</span> sections.n, gen.n, <span class="hljs-built_in">FLOOR</span>(rand() <span class="hljs-operator">*</span> <span class="hljs-number">100</span>) 
  <span class="hljs-keyword">FROM</span> sections
     , gen
 <span class="hljs-keyword">WHERE</span> gen.n <span class="hljs-operator">&lt;</span> sections.n <span class="hljs-operator">*</span> <span class="hljs-number">3000</span>;

<span class="hljs-keyword">COMMIT</span>;
</code></pre>
<p>ملاحظة:</p>
<ul>
<li>تولّد هذه الشيفرة 300 قسم، وقد تحتاج إلى تعديل العدد ليناسب بيئتك. وإذا زدت عدد الأقسام، فيجب أن تزيد المولّد الثاني أيضاً؛ إذ يجب أن يولّد <code>3000 x </code> سجل على الأقل.</li>
<li>سيحتاج الجدول إلى بضعة غيغابايتات</li>
</ul>
<pre><code class="language-sql"><span class="hljs-comment">--#SET TERMINATOR ;</span>

<span class="hljs-comment">-- Disable autocommit</span>
<span class="hljs-keyword">UPDATE</span> COMMAND OPTIONS <span class="hljs-keyword">USING</span> C OFF;

<span class="hljs-keyword">ALTER TABLE</span> scale_data ACTIVATE <span class="hljs-keyword">NOT</span> LOGGED INITIALLY;

<span class="hljs-keyword">CREATE</span> INDEX scale_slow <span class="hljs-keyword">ON</span> scale_data (section, id1, id2);

<span class="hljs-keyword">COMMIT</span>;

RUNSTATS <span class="hljs-keyword">ON</span> <span class="hljs-keyword">TABLE</span> scale_data;
</code></pre>
<p>ملاحظة:</p>
<p>سيحتاج الفهرس أيضاً إلى بضعة غيغابايتات</p>
<p><a href="https://www.ibm.com/docs/en/db2/11.5.x?topic=commands-runstats">قبل الإصدار 10</a> تحتاج Db2 إلى اسم جدول مؤهَّل بالكامل (بما في ذلك المخطط) من أجل <code>RUNSTATS</code>. وإذا ظهرت لك رسالة خطأ، فجرّب إضافة اسم المخطط. ويمكنك الاستعلام عن CURRENT_SCHEMA هكذا:</p>
<pre><code class="language-sql"><span class="hljs-keyword">SELECT</span> <span class="hljs-built_in">current_schema</span> <span class="hljs-keyword">FROM</span> sysibm.sysdummy1;
</code></pre>
`,o={book:s,chapter:n,chapterTitle:a,slug:l,title:p,headings:e,html:c};export{s as book,n as chapter,a as chapterTitle,o as default,e as headings,c as html,l as slug,p as title};
