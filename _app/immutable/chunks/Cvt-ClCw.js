const t="go-tasker",s="part2",o="الجزء الثاني: المستودعات والخدمات والمعالجات وعقد OpenAPI",n="schema-and-api-testing",a="المسارات، عقد OpenAPI واختبار الواجهة",e=[{depth:2,id:"لماذا-v1",text:"لماذا /v1؟"},{depth:2,id:"تسجيل-المسارات",text:"تسجيل المسارات"},{depth:2,id:"العقد-والاختبار",text:"العقد والاختبار"},{depth:2,id:"المراجع",text:"المراجع"}],d=`<h2 id="لماذا-v1">لماذا <code>/v1</code>؟</h2>
<p>قبل كتابة أي مسار يُوضع المجلّد <code>router/v1</code>. الإصدار في المسار ليس زينة: هو ما يسمح بإصدار ثانٍ لاحقًا يغيّر الشكل دون كسر عملاء لا يزالون على الأول. بلا إصدار، كل تغيير في الاستجابة تغيير كاسر.</p>
<h2 id="تسجيل-المسارات">تسجيل المسارات</h2>
<pre><code class="language-go"><span class="hljs-keyword">package</span> v1

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;github.com/labstack/echo/v4&quot;</span>
	<span class="hljs-string">&quot;github.com/sriniously/tasker/internal/handler&quot;</span>
	<span class="hljs-string">&quot;github.com/sriniously/tasker/internal/middleware&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">registerTodoRoutes</span><span class="hljs-params">(r *echo.Group, h *handler.TodoHandler, ch *handler.CommentHandler, auth *middleware.AuthMiddleware)</span></span> {
	<span class="hljs-comment">// Todo operations</span>
	todos := r.Group(<span class="hljs-string">&quot;/todos&quot;</span>)
	todos.Use(auth.RequireAuth)

	<span class="hljs-comment">// Collection operations</span>
	todos.POST(<span class="hljs-string">&quot;&quot;</span>, h.CreateTodo)
	todos.GET(<span class="hljs-string">&quot;&quot;</span>, h.GetTodos)
	todos.GET(<span class="hljs-string">&quot;/stats&quot;</span>, h.GetTodoStats)

	<span class="hljs-comment">// Individual todo operations</span>
	dynamicTodo := todos.Group(<span class="hljs-string">&quot;/:id&quot;</span>)
	dynamicTodo.GET(<span class="hljs-string">&quot;&quot;</span>, h.GetTodoByID)
	dynamicTodo.PATCH(<span class="hljs-string">&quot;&quot;</span>, h.UpdateTodo)
	dynamicTodo.DELETE(<span class="hljs-string">&quot;&quot;</span>, h.DeleteTodo)

	<span class="hljs-comment">// Todo comments</span>
	todoComments := dynamicTodo.Group(<span class="hljs-string">&quot;/comments&quot;</span>)
	todoComments.POST(<span class="hljs-string">&quot;&quot;</span>, ch.AddComment)
	todoComments.GET(<span class="hljs-string">&quot;&quot;</span>, ch.GetCommentsByTodoID)

	<span class="hljs-comment">// Todo attachments</span>
	todoAttachments := dynamicTodo.Group(<span class="hljs-string">&quot;/attachments&quot;</span>)
	todoAttachments.POST(<span class="hljs-string">&quot;&quot;</span>, h.UploadTodoAttachment)
	todoAttachments.DELETE(<span class="hljs-string">&quot;/:attachmentId&quot;</span>, h.DeleteTodoAttachment)
	todoAttachments.GET(<span class="hljs-string">&quot;/:attachmentId/download&quot;</span>, h.GetAttachmentPresignedURL)
}
</code></pre>
<p>هذا هو الملف الذي يحوّل المعالجات إلى واجهة برمجية. ثلاث ملاحظات عليه:</p>
<p><strong>المجموعة تحمل البادئة.</strong> <code>r.Group(&quot;/todos&quot;)</code> تعني أن كل ما بعدها يبدأ بـ <code>/todos</code> دون تكرار النصّ في كل سطر. والمجموعة الفرعية <code>dynamicTodo</code> تحمل <code>/:id</code>، فتصير المسارات <code>/todos/:id/comments</code> و<code>/todos/:id/attachments/:attachmentId/download</code>.</p>
<p><strong>المصادقة على المجموعة لا على كل مسار.</strong> <code>todos.Use(auth.RequireAuth)</code> تعني أن كل نقطة تحتها محميّة، بما فيها النقاط التي ستُضاف بعد سنة. العكس، أي إضافة الوسيط مسارًا مسارًا، يجعل نسيان سطر واحد ثغرةً صامتة.</p>
<p><strong>الأفعال HTTP بأسمائها.</strong> <code>POST</code> للإنشاء، و<code>GET</code> للقراءة، و<code>PATCH</code> للتعديل الجزئي، و<code>DELETE</code> للحذف. والمسار <code>/todos/stats</code> مُسجَّل قبل <code>/:id</code> لأنّ Echo يطابق بالترتيب: لو جاء بعده لاعتُبر <code>stats</code> معرّفًا.</p>
<p><img src="/arabic-cs-library/images/go-tasker/part2--schema-and-api-testing--router-registration.webp" alt="ملف router.go في محرّر الشيفرة عند دالة NewRouter، وفيها تسجيل الوسائط العامة ثم مجموعة المسارات /api/v1"></p>
<h2 id="العقد-والاختبار">العقد والاختبار</h2>
<p>بعد المسارات يُكتب عقد OpenAPI، وتُكتب مخطّطات zod التي تتحقّق من الشكل نفسه. ثم تُفتح المنصّة التفاعلية Scalar: كل نقطة تظهر بجسمها ومخطّطها، فتُجرَّب بالنداء مباشرةً بدل كتابة <code>curl</code> وتخمين سبب الرفض.</p>
<p>هذا الترتيب مقصود: العقد لا يُكتب أولًا ثم يُطابَق الكود، بل يُشتقّ مما بُني فعلًا، ولهذا يبقى صادقًا.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=KVEth4MlMLM&amp;t=4421s">فيديو الفصل: عقد OpenAPI واختبار الواجهة</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/">توثيق Go الرسمي</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Schema and API testing» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,c={book:t,chapter:s,chapterTitle:o,slug:n,title:a,headings:e,html:d};export{t as book,s as chapter,o as chapterTitle,c as default,e as headings,d as html,n as slug,a as title};
