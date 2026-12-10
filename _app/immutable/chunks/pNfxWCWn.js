const e="go-tasker",s="part2",o="الجزء الثاني: المستودعات والخدمات والمعالجات وعقد OpenAPI",r="repository-pattern",t="نمط المستودع: الطبقات والمسؤوليات",n=[{depth:2,id:"شكل-كل-مستودع-جديد",text:"شكل كل مستودع جديد"},{depth:2,id:"من-يملك-هذا-المستودع",text:"من يملك هذا المستودع؟"},{depth:2,id:"القاعدة-التي-يحفظها-هذا-النمط",text:"القاعدة التي يحفظها هذا النمط"},{depth:2,id:"المراجع",text:"المراجع"}],p=`<h2 id="شكل-كل-مستودع-جديد">شكل كل مستودع جديد</h2>
<p>لكل مستودع في هذا المشروع الشكل نفسه: بنية تحمل مؤشّرًا إلى الخادم، ودالة إنشاء تستقبل الخادم وتعيد البنية مهيّأة. هذه البنية هي مستودع المهام:</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> TodoRepository <span class="hljs-keyword">struct</span> {
	server *server.Server
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">NewTodoRepository</span><span class="hljs-params">(server *server.Server)</span></span> *TodoRepository {
	<span class="hljs-keyword">return</span> &amp;TodoRepository{server: server}
}
</code></pre>
<p>الخادم (<code>server.Server</code>) هو حامل كل ما تحتاجه أي طبقة: اتصال قاعدة البيانات، والسجلّ (logger)، وخدمة المهام المؤجّلة، والإعدادات. بتضمينه داخل المستودع نحصل على كل ذلك دون استيراد عامّ (global) واحد، ودون متغيّرات مشتركة بين الملفات.</p>
<p><img src="/arabic-cs-library/images/go-tasker/part2--repository-pattern--repository-folder.webp" alt="مجلّد المستودع في محرّر الشيفرة، وفيه ملف todo.go مفتوحًا على تعريف حزمة repository، وبقية مجلّدات المشروع إلى جانبه"></p>
<p>ودالة الإنشاء تأخذ الخادم صراحةً وتعيد المستودع:</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">NewTodoRepository</span><span class="hljs-params">(server *server.Server)</span></span> *TodoRepository {
	<span class="hljs-keyword">return</span> &amp;TodoRepository{server: server}
}
</code></pre>
<p>هذا هو <strong>حقن التبعية (dependency injection)</strong> بأبسط صورة: المستودع لا يبني تبعياته بنفسه، بل تُعطى له عند الإنشاء. الفائدة العملية أن الاختبار يستطيع أن يمرّر خادمًا مهيّأً لقاعدة اختبار، دون تعديل سطر في المستودع.</p>
<h2 id="من-يملك-هذا-المستودع">من يملك هذا المستودع؟</h2>
<p>بنية <code>Repositories</code> في <code>repositories.go</code> تجمع كل المستودعات في مكان واحد، ودالة <code>NewRepositories</code> تُنشئها كلّها دفعةً واحدة. الخدمات لا تستورد <code>TodoRepository</code> مباشرة، بل تأخذ <code>Repositories</code> فتحصل على ما تحتاجه من منفذ واحد. أضف مستودعًا جديدًا فتصير إضافته سطرًا واحدًا في هذه البنية وسطرًا في دالة الإنشاء، ولا يتغيّر شيء في بقية المشروع.</p>
<h2 id="القاعدة-التي-يحفظها-هذا-النمط">القاعدة التي يحفظها هذا النمط</h2>
<p>المستودع مسؤول عن شيء واحد: تحويل نداء Go إلى استعلام SQL وإرجاع نتيجة مكتوبة الأنواع. لا يعرف من الطالب، ولا أي رمز HTTP يُعاد عند الفشل، ولا هل العملية مسموحة. هذه الأسئلة تخصّ الطبقات الأعلى، ووضعها هنا يجعل إعادة استخدام الاستعلام مستحيلة في سياق آخر.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=KVEth4MlMLM&amp;t=71s">فيديو الفصل: نمط المستودع: الطبقات والمسؤوليات</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/effective_go">توثيق Go: Effective Go</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Repository pattern setup» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,a={book:e,chapter:s,chapterTitle:o,slug:r,title:t,headings:n,html:p};export{e as book,s as chapter,o as chapterTitle,a as default,n as headings,p as html,r as slug,t as title};
