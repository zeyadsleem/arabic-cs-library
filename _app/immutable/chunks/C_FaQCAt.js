const s="use-the-index-luke",n="sql-partial-results-window-functions",a="استخدام دوال النافذة لترقيم فعّال",e="index",o="Using Window Functions for Efficient Pagination (استخدام دوال النوافذ لترقيم فعّال)",l=[],p=`<p>تقدّم دوال النوافذ طريقة أخرى لتنفيذ الترقيم (pagination) في SQL، وهي طريقة مرنة ومتوافقة مع المعيار قبل كل شيء. غير أن SQL Server وقاعدة بيانات Oracle وPostgreSQL 15+ فقط تستطيع استخدامها في استعلام Top-N متدفق، بينما لا توقف MySQL وMariaDB<sup class="footnote-ref"><a href="#fn1" id="fnref1">[1]</a></sup> وDb2 (LUW) مسح الفهرس بعد جلب صفوف كافية، ومن ثمّ تنفّذ هذه الاستعلامات بكفاءة شديدة الانخفاض.</p>
<p>يستخدم المثال التالي دالة النافذة <code>ROW_NUMBER</code> في استعلام ترقيم:</p>
<pre><code class="language-sql"><span class="hljs-keyword">SELECT</span> <span class="hljs-operator">*</span>
  <span class="hljs-keyword">FROM</span> ( <span class="hljs-keyword">SELECT</span> sales.<span class="hljs-operator">*</span>
              , <span class="hljs-built_in">ROW_NUMBER</span>() <span class="hljs-keyword">OVER</span> (<span class="hljs-keyword">ORDER</span> <span class="hljs-keyword">BY</span> sale_date <span class="hljs-keyword">DESC</span>
                                          , sale_id   <span class="hljs-keyword">DESC</span>) rn
           <span class="hljs-keyword">FROM</span> sales
       ) tmp
 <span class="hljs-keyword">WHERE</span> rn <span class="hljs-keyword">between</span> <span class="hljs-number">11</span> <span class="hljs-keyword">and</span> <span class="hljs-number">20</span>
 <span class="hljs-keyword">ORDER</span> <span class="hljs-keyword">BY</span> sale_date <span class="hljs-keyword">DESC</span>, sale_id <span class="hljs-keyword">DESC</span>
</code></pre>
<p>تعدّد دالة <code>ROW_NUMBER</code> الصفوف وفق ترتيب الفرز المحدد في جملة <code>over</code>. وتستخدم جملة <code>where</code> الخارجية هذا الترقيم لقصر النتيجة على الصفحة الثانية (الصفوف 11 إلى 20).</p>
<h4><bdi>If you like this page, you might also like … </bdi>(إن أعجبك هذا الموضوع، قد يعجبك أيضاً…)</h4>
<p>… أن <a href="https://winand.at/lists">تشترك في <strong>القوائم البريدية</strong></a>، و<a href="https://use-the-index-luke.com/shop">تحصل على <strong>ملصقات مجانية</strong></a>، و<a href="https://sql-performance-explained.com/?utm_source=use-the-index-luke.com&amp;utm_campaign=sec-window-functions&amp;utm_medium=web">تشتري <strong>كتابي</strong></a>، أو <a href="https://winand.at/sql-training/open-online-class">تنضم إلى <strong>دورة تدريبية</strong></a>.</p>
<p>تتعرف قاعدة بيانات Oracle على شرط الإيقاف وتستخدم الفهرس على <code>SALE_DATE</code> و<code>SALE_ID</code> لإنتاج سلوك Top-N متدفق:</p>
<p>Db2 (LUW)</p>
<pre><code>Explain Plan
-------------------------------------------------------------
ID | Operation                   |               Rows |  Cost
 1 | RETURN                      |                    | 65658
 2 |  FILTER                     |  100933 of 1009326 | 65658
 3 |   FETCH SALES               | 1009326 of 1009326 | 65295
 4 |    IXSCAN (REVERSE) SL_DTID | 1009326 of 1009326 |  5679

Predicate Information
 2 - RESID (11 &lt;= Q3.$C8)
     RESID (Q3.$C8 &lt;= 20)
</code></pre>
<p>لاحظ أن Db2 (LUW) 10.5 لا تنفّذ هذا الاستعلام كاستعلام top-n؛ فهي وإن كانت تمنع عملية الفرز، فإنها ما زالت تقرأ الفهرس بأكمله — إذ لا توقف التنفيذ بعد جلب 20 صفاً.</p>
<p>للحصول على إيقاف top-n سليم بعد قراءة 20 صفاً، يجب تغليف الاستعلام مرتين: تطبيق شرط الإيقاف top-n أولاً ثم ترشيح أول 10 صفوف:</p>
<pre><code class="language-sql"><span class="hljs-keyword">SELECT</span> <span class="hljs-operator">*</span>
  <span class="hljs-keyword">FROM</span> (<span class="hljs-keyword">SELECT</span> <span class="hljs-operator">*</span>
          <span class="hljs-keyword">FROM</span> (<span class="hljs-keyword">SELECT</span> sales.<span class="hljs-operator">*</span>
                     , <span class="hljs-built_in">ROW_NUMBER</span>() <span class="hljs-keyword">OVER</span> (<span class="hljs-keyword">ORDER</span> <span class="hljs-keyword">BY</span> sale_date <span class="hljs-keyword">DESC</span>
                                                 , sale_id   <span class="hljs-keyword">DESC</span>) rn
                 <span class="hljs-keyword">FROM</span> sales
               ) tmp
         <span class="hljs-keyword">WHERE</span> rn <span class="hljs-operator">&lt;=</span> <span class="hljs-number">20</span>
       ) tmp2
 <span class="hljs-keyword">WHERE</span> rn <span class="hljs-operator">&gt;</span> <span class="hljs-number">10</span>
 <span class="hljs-keyword">ORDER</span> <span class="hljs-keyword">BY</span> sale_date <span class="hljs-keyword">DESC</span>, sale_id <span class="hljs-keyword">DESC</span>;
</code></pre>
<pre><code>Explain Plan
-----------------------------------------------------------------
ID | Operation                       |               Rows |  Cost
 1 | RETURN                          |                    |    21
 2 |  FILTER                         |            7 of 20 |    21
 3 |   FETCH SALES                   |      20 of 1009326 | 65352
 4 |    IXSCAN (REVERSE) SALES_DT_ID | 1009326 of 1009326 |  5736

Predicate Information
 2 - RESID (10 &lt; Q3.$C8)
</code></pre>
<p>لاحظ أن المرشّح <code>rn &lt;= 20</code> لا يظهر في قسم Predicate Information، لكن تقدير عدد الصفوف يعكسه.</p>
<p>Oracle</p>
<pre><code>---------------------------------------------------------------
|Id | Operation                      | Name    | Rows |  Cost |
---------------------------------------------------------------
| 0 | SELECT STATEMENT               |         | 1004K| 36877 |
|*1 |  VIEW                          |         | 1004K| 36877 |
|*2 |   WINDOW NOSORT STOPKEY        |         | 1004K| 36877 |
| 3 |    TABLE ACCESS BY INDEX ROWID | SALES   | 1004K| 36877 |
| 4 |     INDEX FULL SCAN DESCENDING | SL_DTID | 1004K|  2955 |
---------------------------------------------------------------

Predicate Information (identified by operation id):
---------------------------------------------------
1 - filter(&quot;RN&quot;&gt;=11 AND &quot;RN&quot;&lt;=20)
2 - filter(ROW_NUMBER() OVER (
           ORDER BY &quot;SALE_DATE&quot; DESC, &quot;SALE_ID&quot; DESC )&lt;=20)
</code></pre>
<p>PostgreSQL</p>
<p>منذ الإصدار 15، تعرض خطة التنفيذ «Run Condition» التي قد توقف التنفيذ اللاحق.</p>
<pre><code>                     QUERY PLAN
-------------------------------------------------------
 Subquery Scan on tmp
    (cost=0.42..141724.98 rows=334751 width=249)
    (actual time=0.040..0.052 rows=10 loops=1)
 Filter: (tmp.rn &gt;= 11)
 Rows Removed by Filter: 10
 Buffers: shared hit=5
 -&gt; WindowAgg
       (cost=0.42..129171.80 rows=1004254 width=249)
       (actual time=0.028..0.049 rows=20 loops=1)
    Run Condition: (row_number() OVER (?) &lt;= 20)
    Buffers: shared hit=5
    -&gt; Index Scan Backward using sl_dtid on sales
           (cost=0.42..111597.36 rows=1004254 width=241)
           (actual time=0.018..0.025 rows=22 loops=1)
       Buffers: shared hit=5
</code></pre>
<p>تشير عملية <code>WINDOW NOSORT STOPKEY</code> إلى عدم وجود عملية فرز (<code>NOSORT</code>)، وإلى أن قاعدة البيانات توقف التنفيذ عند بلوغ الحد الأعلى (<code>STOPKEY</code>). وبالنظر إلى أن العمليات الموقوفة تُنفَّذ على نحو متدفق، فهذا يعني أن هذا الاستعلام بالقدر نفسه من الكفاءة الذي تتمتع به طريقة الإزاحة المشروحة في <a href="/arabic-cs-library/book/use-the-index-luke/sql-partial-results-fetch-next-page/index">القسم السابق</a>.</p>
<p>دعم هذا التحسين ليس شائعاً بأي حال بين منتجات SQL.</p>
<ol>
<li>aفقط مع <code>row_number()</code></li>
<li>bليس مع جملة <code>partition by</code> (انظر <a href="#partition-by">أدناه</a>)</li>
</ol>
<p>ومع أن هذا التحسين قد يعمل نظرياً مع أي دالة رتيبة، فهناك تركيز واضح على دالة <code>ROW_NUMBER</code> بين التطبيقات التي حللناها.</p>
<ol>
<li>aفقط مع جملة <code>where</code>: <code>OVER(ORDER BY…)</code> + <code>WHERE x=?</code></li>
</ol>
<p>يجب توخي الحذر عند استخدام <code>partition by</code>: فحتى لو قصرت جملة <code>where</code> الصفوف على قسم واحد، فإن مجرد وجود <code>partition by</code> يعطّل هذا التحسين في بعض المنتجات. وقد يحدث ذلك إذا كانت دالة النافذة المقسمة جزءاً من عرض (view) بينما تقصر الاستعلامات الخارجية العرض على قسم واحد.</p>
<ol>
<li>aليست جميع الدوال التي تعمل في وجود جملة <code>where</code></li>
</ol>
<p>غير أن قوة دوال النوافذ ليست في الترقيم، بل في الحسابات التحليلية. وإذا لم تكن قد استخدمت دوال النوافذ من قبل، فأنت بحاجة بالتأكيد إلى قضاء بضع ساعات في دراسة الوثائق المعنية.</p>
<h4><bdi>Links </bdi>(روابط)</h4>
<p>Oracle: <a href="https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Analytic-Functions.html">الدوال التحليلية في الإصدار 19</a></p>
<p>PostgreSQL: <a href="https://www.postgresql.org/docs/current/tutorial-window.html">دوال النوافذ</a></p>
<p>SQL Server: <a href="https://learn.microsoft.com/en-us/sql/t-sql/queries/select-over-clause-transact-sql?view=sql-server-ver16">جملة OVER في SQL Server</a></p>
<hr class="footnotes-sep">
<section class="footnotes">
<ol class="footnotes-list">
<li id="fn1" class="footnote-item"><p>تدعم MySQL دوال النوافذ منذ الإصدار 8.0، وتدعمها MariaDB منذ 10.2. <a href="#fnref1" class="footnote-backref">↩︎</a></p>
</li>
</ol>
</section>
`,t={book:s,chapter:n,chapterTitle:a,slug:e,title:o,headings:l,html:p};export{s as book,n as chapter,a as chapterTitle,t as default,l as headings,p as html,e as slug,o as title};
