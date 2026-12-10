const e="backend-first-principles",t="validation",a="التحقق من البيانات وتحويلها",n="transformation",i="التحويل: من نصّ الطلب إلى نوع العمل",r=[{depth:2,id:"query-parameters-are-always-text-معاملات-الاستعلام-نصوص-دائما",text:"Query parameters are always text (معاملات الاستعلام نصوص دائمًا)"},{depth:2,id:"meaningful-bounds-حدود-ذات-معنى",text:"Meaningful bounds (حدود ذات معنى)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],s=`<h2 id="query-parameters-are-always-text-معاملات-الاستعلام-نصوص-دائما"><bdi>Query parameters are always text </bdi>(معاملات الاستعلام نصوص دائمًا)</h2>
<p>يعرض المؤلف واجهة لجلب العلامات المرجعية مع ترقيم صفحات:</p>
<pre><code class="language-http">GET /bookmarks?page=2&amp;limit=20
</code></pre>
<p>وهنا مفارقة: نريد <code>page</code> و<code>limit</code> عددين، لكن كل ما يصل في معاملات الاستعلام نصوص، لأن البروتوكول لا ينقل أنواعًا، بل نصوصًا في مسار الطلب.</p>
<p>فإن تحققنا قبل التحويل، رفضنا كل طلب: النص ليس عددًا. ولهذا يأتي التحويل قبل التحقق، أو معه: نحوّل النص إلى عدد، ثم نفحص الناتج.</p>
<pre><code class="language-text">page  = toInt(query.page)   // &quot;2&quot;  -&gt; 2
limit = toInt(query.limit)  // &quot;20&quot; -&gt; 20

valid: page  &gt;= 1 &amp;&amp; page  &lt;= 500
valid: limit &gt;= 1 &amp;&amp; limit &lt;= 10000
</code></pre>
<p><img src="/arabic-cs-library/images/backend-first-principles/validation--transformation--query.jpg" alt="رسم المؤلف: دائرة التحقق بجانب المتحكم، وطلب العلامات المرجعية بمعاملَي الصفحة والحد"></p>
<h2 id="meaningful-bounds-حدود-ذات-معنى"><bdi>Meaningful bounds </bdi>(حدود ذات معنى)</h2>
<p>الحدود ليست زخرفًا. أن تسمح بحدّ أعلى للصفحة يمنع طلبًا يجرّ الجدول كله، وأن تسمح بحدّ أعلى للحد يمنع إغراق الخادم بكمية لا يقدر عليها. وهي أرقام تُختار من قدرة النظام، لا من فراغ.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=qedj_JjjL-U&amp;t=1309s">الفيديو على يوتيوب</a></li>
<li><a href="https://json-schema.org/">موقع JSON Schema الرسمي</a></li>
</ul>
`,p={book:e,chapter:t,chapterTitle:a,slug:n,title:i,headings:r,html:s};export{e as book,t as chapter,a as chapterTitle,p as default,r as headings,s as html,n as slug,i as title};
