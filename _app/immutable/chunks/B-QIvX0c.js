const e="go-tasker",s="part2",a="الجزء الثاني: المستودعات والخدمات والمعالجات وعقد OpenAPI",n="handlers-and-routes",t="المعالجات (Handlers)",o=[{depth:2,id:"بنية-المعالج",text:"بنية المعالج"},{depth:2,id:"معالج-واحد-كمثال",text:"معالج واحد كمثال"},{depth:2,id:"القاعدة-التي-تحكم-هذه-الطبقة",text:"القاعدة التي تحكم هذه الطبقة"},{depth:2,id:"المراجع",text:"المراجع"}],d=`<h2 id="بنية-المعالج">بنية المعالج</h2>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">NewTodoHandler</span><span class="hljs-params">(s *server.Server, todoService *service.TodoService)</span></span> *TodoHandler {
	<span class="hljs-keyword">return</span> &amp;TodoHandler{
		Handler:     NewHandler(s),
		todoService: todoService,
	}
}
</code></pre>
<p>هنا نجد التضمين مرة أخرى: <code>*Handler</code> هي بنية أساسية في <code>handler/base.go</code> تحمل الدوال المساعدة المشتركة، و<code>*service.TodoService</code> هو العمل نفسه. المعالج يجمع بينهما ولا يحمل منطقًا خاصًّا به.</p>
<h2 id="معالج-واحد-كمثال">معالج واحد كمثال</h2>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(h *TodoHandler)</span></span> CreateTodo(c echo.Context) <span class="hljs-type">error</span> {
	<span class="hljs-keyword">return</span> Handle(
		h.Handler,
		<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(c echo.Context, payload *todo.CreateTodoPayload)</span></span> (*todo.Todo, <span class="hljs-type">error</span>) {
			userID := middleware.GetUserID(c)
			<span class="hljs-keyword">return</span> h.todoService.CreateTodo(c, userID, payload)
		},
		http.StatusCreated,
		&amp;todo.CreateTodoPayload{},
	)(c)
}
</code></pre>
<p>الدالة قصيرة إلى حدّ يُريب: أين التحقّق من الحِمل؟ وأين كتابة الاستجابة؟ وأين رمز الحالة؟</p>
<p>الجواب في <code>Handle</code>، وهي تأخذ أربعة أشياء: البنية الأساسية، ودالةً تنفّذ العمل، ورمز الحالة عند النجاح (<code>http.StatusCreated</code>)، ونموذجًا فارغًا للحِمل. هذا النموذج هو ما يُقرأ إليه جسم الطلب ويُتحقَّق منه قبل نداء الخدمة، ثم تُعاد دالة جاهزة لتوقيع Echo.</p>
<p>الفائدة أن كل معالجات المشروع تُقرأ بالشكل نفسه: <code>Handle</code> ثم دالة صغيرة ثم رمز الحالة. لا يختلف اثنان في مكان قراءة الجسم أو كتابة الخطأ.</p>
<h2 id="القاعدة-التي-تحكم-هذه-الطبقة">القاعدة التي تحكم هذه الطبقة</h2>
<p>المعالج يعرف HTTP: الرمز، والجسم، والمسار. ولا يعرف قاعدة البيانات ولا قواعد العمل. ولهذا يبدو نحيفًا: النحافة هنا علامة صحّة لا نقص.</p>
<p>ولاحظ <code>middleware.GetUserID(c)</code>: المعالج لا يقرأ الرمز ولا يتحقّق منه، بل يأخذ النتيجة الجاهزة من الوسيط. المصادقة تحدث مرة واحدة في مكان واحد.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=KVEth4MlMLM&amp;t=4094s">فيديو الفصل: المعالجات والمسارات</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/">توثيق Go الرسمي</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Handlers and routes» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,r={book:e,chapter:s,chapterTitle:a,slug:n,title:t,headings:o,html:d};export{e as book,s as chapter,a as chapterTitle,r as default,o as headings,d as html,n as slug,t as title};
