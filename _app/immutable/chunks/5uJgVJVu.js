const s="go-tasker",t="part2",n="الجزء الثاني: المستودعات والخدمات والمعالجات وعقد OpenAPI",o="index",e="نظرة عامة على الجزء الثاني",r=[{depth:2,id:"من-أين-نبدأ",text:"من أين نبدأ؟"},{depth:2,id:"لماذا-هذا-الترتيب",text:"لماذا هذا الترتيب؟"},{depth:2,id:"المراجع",text:"المراجع"}],a=`<h2 id="من-أين-نبدأ">من أين نبدأ؟</h2>
<p>انتهى الجزء الأول عند الترحيلات (migrations) والنماذج: جداول قاعدة البيانات، وبنى Go التي تقابلها، وكائنات النقل (DTOs) التي تصف ما يدخل من العميل وما يخرج إليه. صار لدينا شكل البيانات، وبقيت الطريق التي تسلكها هذه البيانات داخل الخادم.</p>
<p>هذا الجزء يبني تلك الطريق طبقةً فوق طبقة:</p>
<ol>
<li><strong>المستودعات (Repositories):</strong> كل استعلام SQL يُكتب هنا، ولا شيء غيره. لا منطق عمل ولا تفاصيل HTTP.</li>
<li><strong>الخدمات (Services):</strong> تجمع عدّة عمليات مستودع لتنفيذ قاعدة عمل واحدة، وتقرّر متى تُنشأ المهمة ومتى تُرفض.</li>
<li><strong>المعالجات (Handlers):</strong> تتعامل مع دلالات HTTP: الرمز، والجسم، والأخطاء.</li>
<li><strong>المسارات (Routes):</strong> تربط المسار بالمعالج.</li>
<li><strong>عقد OpenAPI ومخطّطات zod:</strong> لتصبح الواجهة قابلة للاختبار في منصّة تفاعلية مثل Scalar.</li>
</ol>
<h2 id="لماذا-هذا-الترتيب">لماذا هذا الترتيب؟</h2>
<p>لأنّ كل طبقة تُختبر وتُقرأ وحدها. حين يقع خطأ في استعلام، تعرف أن مكانه المستودع؛ وحين يقع خطأ في قرار عمل، تعرف أنه الخدمة. ولو كُتب كل شيء في المعالج لاختلط الاثنان، وصار تصحيح أي خطأ بحثًا في دالة واحدة طويلة.</p>
<p>الطبقة الأولى التي نفتحها هي مجلّد <code>repository</code>، وفيه نضيف ملف المستودع الأوّل. وهذا المجلّد نفسه سيتكرّر بنفس الشكل مع كل مستودع جديد نضيفه لاحقًا، فما نتعلّمه هنا هو قالبٌ لا حالةٌ واحدة.</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> repository

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;github.com/sriniously/tasker/internal/server&quot;</span>

<span class="hljs-keyword">type</span> Repositories <span class="hljs-keyword">struct</span> {
	Todo     *TodoRepository
	Comment  *CommentRepository
	Category *CategoryRepository
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">NewRepositories</span><span class="hljs-params">(s *server.Server)</span></span> *Repositories {
	<span class="hljs-keyword">return</span> &amp;Repositories{
		Todo:     NewTodoRepository(s),
		Comment:  NewCommentRepository(s),
		Category: NewCategoryRepository(s),
	}
}
</code></pre>
<p>هذا الملف هو سجلّ المستودعات: بنية واحدة تحملها كلّها، ودالة إنشاء واحدة تُهيّئها. أي وحدة تحتاج مستودعًا تأخذ هذا السجلّ بدلًا من أن تستورد كل مستودع على حدة.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=KVEth4MlMLM&amp;t=0s">فيديو الفصل: نظرة عامة على الجزء الثاني</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/">توثيق Go الرسمي</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Project overview» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,p={book:s,chapter:t,chapterTitle:n,slug:o,title:e,headings:r,html:a};export{s as book,t as chapter,n as chapterTitle,p as default,r as headings,a as html,o as slug,e as title};
