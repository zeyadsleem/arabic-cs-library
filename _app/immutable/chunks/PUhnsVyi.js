const t="backend-first-principles",a="validation",e="التحقق من البيانات وتحويلها",i="transformation",n="التحويل: من نصّ الطلب إلى نوع العمل",p=[{depth:2,id:"معاملات-الاستعلام-نصوص-دائما",text:"معاملات الاستعلام نصوص دائمًا"},{depth:2,id:"حدود-ذات-معنى",text:"حدود ذات معنى"},{depth:2,id:"المراجع",text:"المراجع"}],o=`<h2 id="معاملات-الاستعلام-نصوص-دائما">معاملات الاستعلام نصوص دائمًا</h2>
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
<h2 id="حدود-ذات-معنى">حدود ذات معنى</h2>
<p>الحدود ليست زخرفًا. أن تسمح بحدّ أعلى للصفحة يمنع طلبًا يجرّ الجدول كله، وأن تسمح بحدّ أعلى للحد يمنع إغراق الخادم بكمية لا يقدر عليها. وهي أرقام تُختار من قدرة النظام، لا من فراغ.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=qedj_JjjL-U&amp;t=1309s">الفيديو على يوتيوب</a></li>
<li><a href="https://json-schema.org/">موقع JSON Schema الرسمي</a></li>
</ul>
`,c={book:t,chapter:a,chapterTitle:e,slug:i,title:n,headings:p,html:o};export{t as book,a as chapter,e as chapterTitle,c as default,p as headings,o as html,i as slug,n as title};
