const s="go-tasker",t="part2",a="الجزء الثاني: المستودعات والخدمات والمعالجات وعقد OpenAPI",e="service-layer",n="طبقة الخدمة ومنطق العمل",l=[{depth:2,id:"ما-تضيفه-الخدمة",text:"ما تضيفه الخدمة؟"},{depth:2,id:"المعرف-من-الرمز",text:"المعرّف من الرمز"},{depth:2,id:"السجل",text:"السجلّ"},{depth:2,id:"ما-تعيده-الخدمة",text:"ما تُعيده الخدمة"},{depth:2,id:"المراجع",text:"المراجع"}],o=`<h2 id="ما-تضيفه-الخدمة">ما تضيفه الخدمة؟</h2>
<p>المستودع ينفّذ، والخدمة تقرّر. هذا هو <code>CreateTodo</code> في الخدمة:</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(s *TodoService)</span></span> CreateTodo(ctx echo.Context, userID <span class="hljs-type">string</span>, payload *todo.CreateTodoPayload) (*todo.Todo, <span class="hljs-type">error</span>) {
	logger := middleware.GetLogger(ctx)

	<span class="hljs-comment">// Validate parent todo exists and belongs to user (if provided)</span>
	<span class="hljs-keyword">if</span> payload.ParentTodoID != <span class="hljs-literal">nil</span> {
		parentTodo, err := s.todoRepo.CheckTodoExists(ctx.Request().Context(), userID, *payload.ParentTodoID)
		<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
			logger.Error().Err(err).Msg(<span class="hljs-string">&quot;parent todo validation failed&quot;</span>)
			<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>, err
		}

		<span class="hljs-keyword">if</span> !parentTodo.CanHaveChildren() {
			err := errs.NewBadRequestError(<span class="hljs-string">&quot;Parent todo cannot have children (subtasks can&#x27;t have subtasks)&quot;</span>, <span class="hljs-literal">false</span>, <span class="hljs-literal">nil</span>, <span class="hljs-literal">nil</span>, <span class="hljs-literal">nil</span>)
			logger.Warn().Msg(<span class="hljs-string">&quot;parent todo cannot have children&quot;</span>)
			<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>, err
		}
	}

	<span class="hljs-comment">// Validate category exists and belongs to user (if provided)</span>
	<span class="hljs-keyword">if</span> payload.CategoryID != <span class="hljs-literal">nil</span> {
		_, err := s.categoryRepo.GetCategoryByID(ctx.Request().Context(), userID, *payload.CategoryID)
		<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
			logger.Error().Err(err).Msg(<span class="hljs-string">&quot;category validation failed&quot;</span>)
			<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>, err
		}
	}

	todoItem, err := s.todoRepo.CreateTodo(ctx.Request().Context(), userID, payload)
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		logger.Error().Err(err).Msg(<span class="hljs-string">&quot;failed to create todo&quot;</span>)
		<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>, err
	}
</code></pre>
<p>لاحظ ما لا يوجد هنا: لا سطر SQL واحد. ولاحظ ما يوجد: التحقّقات. قبل أن تُنشأ المهمة يجب أن يتأكّد الخادم من أمرين لا يعرفهما المستودع:</p>
<ol>
<li><strong>المهمة الأب</strong>، إن أُرسلت، موجودة وتخصّ هذا المستخدم، وأنّها تقبل أبناءً. الدالة <code>CanHaveChildren()</code> على النموذج تحمل القاعدة: مهمة فرعية لا تصبح أبًا، فلا تتحوّل المهام إلى شجرة بلا نهاية.</li>
<li><strong>التصنيف</strong>، إن أُرسل، موجود ويخصّ هذا المستخدم. <code>GetCategoryByID</code> تحمل شرط <code>user_id</code>، فتصنيف مستخدم آخر لا يُقبل.</li>
</ol>
<p>الفرق بين التحقّقين والإنشاء هو الفرق بين طبقتين: «هل هذا مسموح؟» سؤال عمل، و«كيف يُكتب الصفّ؟» سؤال تخزين.</p>
<h2 id="المعرف-من-الرمز">المعرّف من الرمز</h2>
<p><code>userID</code> يصل إلى الخدمة من المعالج، والمعالج يأخذه من السياق الذي بناه وسيط المصادقة. لا يمرّ عبر جسم الطلب في أي لحظة. هذا هو القرار الذي شرحناه في المستودع، وهنا تراه مطبَّقًا في الطريق كاملًا: من الرمز إلى الصفّ دون أن يلمس العميل المعرّف.</p>
<h2 id="السجل">السجلّ</h2>
<p><code>middleware.GetLogger(ctx)</code> يعيد سجلّ New Relic الذي وضعه وسيط السياق. كل فشل يُسجَّل قبل أن يُعاد، وكل نجاح يُسجَّل كحدث عمل: <code>event=todo_created</code> مع المعرّف والعنوان. سجلّ الأخطاء يقول ماذا كسر، وسجلّ الأحداث يقول ماذا حدث؛ الاثنان معًا يجعلان سؤال «ماذا فعل هذا المستخدم؟» قابلًا للإجابة بلا تخمين.</p>
<h2 id="ما-تعيده-الخدمة">ما تُعيده الخدمة</h2>
<p>الخطأ كما هو، دون تحويل إلى رمز HTTP. الخدمة لا تعرف HTTP، ولهذا يمكن نداؤها من معالج أو من مهمة مجدولة أو من اختبار بالشكل نفسه.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=KVEth4MlMLM&amp;t=3274s">فيديو الفصل: طبقة الخدمة ومنطق العمل</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/effective_go">توثيق Go: Effective Go</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Service layer» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,r={book:s,chapter:t,chapterTitle:a,slug:e,title:n,headings:l,html:o};export{s as book,t as chapter,a as chapterTitle,r as default,l as headings,o as html,e as slug,n as title};
