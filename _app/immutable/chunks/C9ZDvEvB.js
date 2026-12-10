const s="go-tasker",a="part3",t="الجزء الثالث: المرفقات وقوالب البريد والطابور والمهام المجدولة",n="attachment-endpoints",l="نقاط الرفع والتنزيل والحذف",e=[{depth:2,id:"الرفع",text:"الرفع"},{depth:2,id:"التنزيل",text:"التنزيل"},{depth:2,id:"الحذف",text:"الحذف"},{depth:2,id:"ما-يجعل-هذا-المعالج-مختلفا",text:"ما يجعل هذا المعالج مختلفًا"},{depth:2,id:"المراجع",text:"المراجع"}],o=`<p><img src="/arabic-cs-library/images/go-tasker/part3--attachment-endpoints--scalar-upload.webp" alt="منصّة Scalar وفيها نقطة رفع مرفق إلى مهمة، مع حقل الملف المختار في جسم الطلب متعدّد الأجزاء"></p>
<h2 id="الرفع">الرفع</h2>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(h *TodoHandler)</span></span> UploadTodoAttachment(c echo.Context) <span class="hljs-type">error</span> {
	<span class="hljs-keyword">return</span> Handle(
		h.Handler,
		<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(c echo.Context, payload *todo.UploadTodoAttachmentPayload)</span></span> (*todo.TodoAttachment, <span class="hljs-type">error</span>) {
			userID := middleware.GetUserID(c)

			form, err := c.MultipartForm()
			<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
				<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>, errs.NewBadRequestError(<span class="hljs-string">&quot;multipart form not found&quot;</span>, <span class="hljs-literal">false</span>, <span class="hljs-literal">nil</span>, <span class="hljs-literal">nil</span>, <span class="hljs-literal">nil</span>)
			}

			files := form.File[<span class="hljs-string">&quot;file&quot;</span>]
			<span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(files) == <span class="hljs-number">0</span> {
				<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>, errs.NewBadRequestError(<span class="hljs-string">&quot;no file found&quot;</span>, <span class="hljs-literal">false</span>, <span class="hljs-literal">nil</span>, <span class="hljs-literal">nil</span>, <span class="hljs-literal">nil</span>)
			}

			<span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(files) &gt; <span class="hljs-number">1</span> {
				<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>, errs.NewBadRequestError(<span class="hljs-string">&quot;only one file allowed per upload&quot;</span>, <span class="hljs-literal">false</span>, <span class="hljs-literal">nil</span>, <span class="hljs-literal">nil</span>, <span class="hljs-literal">nil</span>)
			}

			<span class="hljs-keyword">return</span> h.todoService.UploadTodoAttachment(c, userID, payload.TodoID, files[<span class="hljs-number">0</span>])
		},
		http.StatusCreated,
		&amp;todo.UploadTodoAttachmentPayload{},
	)(c)
}
</code></pre>
<p>ثلاثة تحقّقات تسبق أي عمل، وكلّها أخطاء <code>400</code> لا <code>500</code>: النموذج ليس <code>multipart</code>، أو لا ملف فيه، أو أكثر من ملف واحد. هذا التفريق مهم: <code>400</code> تعني أنّ الطلب نفسه خاطئ، و<code>500</code> تعني أنّ الخلل عندنا.</p>
<p>ولاحظ <code>form.File[&quot;file&quot;]</code>: الاسم <code>file</code> هو المفتاح الذي يجب أن يستخدمه العميل في النموذج. ولاحظ أيضًا أنّ الحِمل الموصوف لا يحمل الملف نفسه بل معرّف المهمة فقط؛ الملف يمرّ من <code>c.MultipartForm()</code> إلى الخدمة مباشرةً، لأنّ قراءته في بنية JSON مستحيلة.</p>
<h2 id="التنزيل">التنزيل</h2>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(h *TodoHandler)</span></span> GetAttachmentPresignedURL(c echo.Context) <span class="hljs-type">error</span> {
	<span class="hljs-keyword">return</span> Handle(
		h.Handler,
		<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(c echo.Context, payload *todo.GetAttachmentPresignedURLPayload)</span></span> (*<span class="hljs-keyword">struct</span> {
			URL <span class="hljs-type">string</span> <span class="hljs-string">\`json:&quot;url&quot;\`</span>
		}, <span class="hljs-type">error</span>,
		) {
			userID := middleware.GetUserID(c)
			url, err := h.todoService.GetAttachmentPresignedURL(c, userID, payload.TodoID, payload.AttachmentID)
			<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
				<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>, err
			}
			<span class="hljs-keyword">return</span> &amp;<span class="hljs-keyword">struct</span> {
				URL <span class="hljs-type">string</span> <span class="hljs-string">\`json:&quot;url&quot;\`</span>
			}{URL: url}, <span class="hljs-literal">nil</span>
		},
		http.StatusOK,
		&amp;todo.GetAttachmentPresignedURLPayload{},
	)(c)
}
</code></pre>
<p>المخرج بنية مجهولة (anonymous struct) بحقل واحد <code>URL</code> موسوم <code>json:&quot;url&quot;</code>. لا حاجة إلى نوع مسمّى لاستجابة من حقل واحد، ولا معنى لتسريب تفاصيل التوقيع إلى العميل.</p>
<h2 id="الحذف">الحذف</h2>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(h *TodoHandler)</span></span> DeleteTodoAttachment(c echo.Context) <span class="hljs-type">error</span> {
	<span class="hljs-keyword">return</span> HandleNoContent(
		h.Handler,
		<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(c echo.Context, payload *todo.DeleteTodoAttachmentPayload)</span></span> <span class="hljs-type">error</span> {
			userID := middleware.GetUserID(c)
			<span class="hljs-keyword">return</span> h.todoService.DeleteTodoAttachment(c, userID, payload.TodoID, payload.AttachmentID)
		},
		http.StatusNoContent,
		&amp;todo.DeleteTodoAttachmentPayload{},
	)(c)
}
</code></pre>
<p>هنا <code>HandleNoContent</code> لا <code>Handle</code>: الحذف الناجح لا يعيد جسمًا، ورمزه <code>204</code>. إعادة جسم فارغ مع <code>200</code> تجعل العميل يتساءل هل عاد شيء أم لا.</p>
<h2 id="ما-يجعل-هذا-المعالج-مختلفا">ما يجعل هذا المعالج مختلفًا</h2>
<p>بقية معالجات المهام لا تلمس الملفات. هنا يظهر الفرق بين ما يُقرأ من JSON وما يُقرأ من نموذج متعدّد الأجزاء، وما يُعاد كـ JSON وما يُعاد كعنوان، وما يُعاد بجسم وما يُعاد بلا جسم. الطبقات تحته لم تتغيّر.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=ANSO2Y9szJI&amp;t=1140s">فيديو الفصل: نقاط الرفع والتنزيل والحذف</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/">توثيق Go الرسمي</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Upload, download and delete endpoints» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,p={book:s,chapter:a,chapterTitle:t,slug:n,title:l,headings:e,html:o};export{s as book,a as chapter,t as chapterTitle,p as default,e as headings,o as html,n as slug,l as title};
