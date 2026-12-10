const s="go-tasker",n="part4",t="الجزء الرابع: الاختبارات التكاملية والنشر والمراقبة",a="frontend-api-contract-benefits",e="عقد الواجهة كما يراه العميل",o=[{depth:2,id:"عميل-مبني-على-العقد",text:"عميل مبنيّ على العقد"},{depth:2,id:"ما-يعنيه-هذا-عمليا",text:"ما يعنيه هذا عمليًا"},{depth:2,id:"المراجع",text:"المراجع"}],p=`<h2 id="عميل-مبني-على-العقد">عميل مبنيّ على العقد</h2>
<pre><code class="language-ts"><span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="hljs-title function_">useApiClient</span> = (<span class="hljs-params">{ isBlob = <span class="hljs-literal">false</span> }: { isBlob?: <span class="hljs-built_in">boolean</span> } = {}</span>) =&gt; {
  <span class="hljs-keyword">const</span> { getToken } = <span class="hljs-title function_">useAuth</span>();

  <span class="hljs-keyword">return</span> <span class="hljs-title function_">initClient</span>(apiContract, {
    <span class="hljs-attr">baseUrl</span>: <span class="hljs-string">&quot;&quot;</span>,
    <span class="hljs-attr">baseHeaders</span>: {
      <span class="hljs-string">&quot;Content-Type&quot;</span>: <span class="hljs-string">&quot;application/json&quot;</span>,
    },
    <span class="hljs-attr">api</span>: <span class="hljs-title function_">async</span> ({ path, method, headers, body }) =&gt; {
      <span class="hljs-keyword">const</span> token = <span class="hljs-keyword">await</span> <span class="hljs-title function_">getToken</span>();
</code></pre>
<p>هذا هو قلب الفكرة. <code>initClient(apiContract, ...)</code> تُنشئ عميلًا كاملًا من العقد نفسه: كل مسار في العقد يصير دالة في العميل، بأنواع مدخلاته ومخرجاته.</p>
<p>ثلاثة أجزاء في الإعداد:</p>
<p><strong><code>baseUrl</code></strong> فارغ، لأنّ كل مسار في العقد يحمل عنوانه. لو تغيّر العنوان، تغيّر في مكان واحد: العقد.</p>
<p><strong><code>baseHeaders</code></strong> تعيّن <code>application/json</code> افتراضيًا، لأنّ معظم بيانات هذه الواجهة JSON. والاستثناء واضح في العميل: <code>isBlob</code> للتنزيل.</p>
<p><strong><code>api</code></strong> هي الدالة التي تنفّذ الطلب فعلًا. وهنا يظهر الرمز: <code>const token = await getToken()</code> من Clerk قبل كل طلب، ثم <code>Authorization: Bearer</code>. لا يكتب أي مكوّن في الواجهة كود مصادقة، ولا يعرف أحد من أين يأتي الرمز.</p>
<h2 id="ما-يعنيه-هذا-عمليا">ما يعنيه هذا عمليًا</h2>
<p>لو تغيّر حقل في <code>CreateTodoPayload</code> في العقد، فالواجهة الأمامية لا تُبنى. هذا هو الفرق بين عقد يُكتب في وثيقة وعقد يُنفَّذ في المُصرِّف: الأول يُنسى، والثاني يمنع البناء.</p>
<p>وهذا سبب وجود العقد في حزمة مستقلة داخل المستودع (<code>packages/openapi</code>) بدلًا من تعريفه في الخلفية وحدها: كل من الخلفية والواجهة يستورد نفس الملف.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=wdoIff5GjFc&amp;t=286s">فيديو الفصل: عقد الواجهة كما يراه العميل</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/">توثيق Go الرسمي</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Frontend API contract benefits» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,c={book:s,chapter:n,chapterTitle:t,slug:a,title:e,headings:o,html:p};export{s as book,n as chapter,t as chapterTitle,c as default,o as headings,p as html,a as slug,e as title};
