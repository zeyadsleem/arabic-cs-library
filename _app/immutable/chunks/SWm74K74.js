const t="go-tasker",s="part3",n="الجزء الثالث: المرفقات وقوالب البريد والطابور والمهام المجدولة",a="attachment-repository",o="مستودع المرفقات وخدمتها",e=[{depth:2,id:"رفع-مرفق",text:"رفع مرفق"},{depth:2,id:"قراءة-مرفق-واحد",text:"قراءة مرفق واحد"},{depth:2,id:"قراءة-مرفقات-مهمة",text:"قراءة مرفقات مهمة"},{depth:2,id:"حذف-مرفق",text:"حذف مرفق"},{depth:2,id:"المراجع",text:"المراجع"}],l=`<h2 id="رفع-مرفق">رفع مرفق</h2>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(r *TodoRepository)</span></span> UploadTodoAttachment(
	ctx context.Context,
	todoID uuid.UUID,
	userID <span class="hljs-type">string</span>,
	s3Key <span class="hljs-type">string</span>,
	fileName <span class="hljs-type">string</span>,
	fileSize <span class="hljs-type">int64</span>,
	mimeType <span class="hljs-type">string</span>,
) (*todo.TodoAttachment, <span class="hljs-type">error</span>) {
	stmt := <span class="hljs-string">\`
		INSERT INTO
			todo_attachments (
				todo_id,
				name,
				uploaded_by,
				download_key,
				file_size,
				mime_type
			)
		VALUES
			(
				@todo_id,
				@name,
				@uploaded_by,
				@download_key,
				@file_size,
				@mime_type
			)
		RETURNING
			*
	\`</span>

	rows, err := r.server.DB.Pool.Query(ctx, stmt, pgx.NamedArgs{
		<span class="hljs-string">&quot;todo_id&quot;</span>:      todoID,
		<span class="hljs-string">&quot;name&quot;</span>:         fileName,
		<span class="hljs-string">&quot;uploaded_by&quot;</span>:  userID,
		<span class="hljs-string">&quot;download_key&quot;</span>: s3Key,
		<span class="hljs-string">&quot;file_size&quot;</span>:    fileSize,
		<span class="hljs-string">&quot;mime_type&quot;</span>:    mimeType,
	})
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>, fmt.Errorf(<span class="hljs-string">&quot;failed to create todo attachment for todo_id=%s: %w&quot;</span>, todoID.String(), err)
	}

	attachment, err := pgx.CollectOneRow(rows, pgx.RowToStructByName[todo.TodoAttachment])
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>, fmt.Errorf(<span class="hljs-string">&quot;failed to collect row from table:todo_attachments: %w&quot;</span>, err)
	}

	<span class="hljs-keyword">return</span> &amp;attachment, <span class="hljs-literal">nil</span>
}

<span class="hljs-comment">// CRON REQUIREMENTS</span>
</code></pre>
<p>هذه الدالة لا ترفع شيئًا إلى التخزين: مفتاح الكائن (<code>s3Key</code>) يصل إليها جاهزًا بعد أن رفعه عميل S3. فصلٌ مقصود بين مسؤوليتين: المستودع يسجّل ما حدث، وعميل التخزين ينفّذه. ولهذا تستطيع أن تختبر المستودع بلا تخزين، وأن تختبر التخزين بلا قاعدة بيانات.</p>
<p><code>RETURNING *</code> هنا أيضًا، فيعود المرفق بمعرّفه وطوابع وقته كما استقرّا في الجدول.</p>
<h2 id="قراءة-مرفق-واحد">قراءة مرفق واحد</h2>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(r *TodoRepository)</span></span> GetTodoAttachment(
	ctx context.Context,
	todoID uuid.UUID,
	attachmentID uuid.UUID,
) (*todo.TodoAttachment, <span class="hljs-type">error</span>) {
	stmt := <span class="hljs-string">\`
		SELECT
			*
		FROM
			todo_attachments
		WHERE
			todo_id = @todo_id
			AND id = @attachment_id
	\`</span>

	rows, err := r.server.DB.Pool.Query(ctx, stmt, pgx.NamedArgs{
		<span class="hljs-string">&quot;todo_id&quot;</span>:       todoID,
		<span class="hljs-string">&quot;attachment_id&quot;</span>: attachmentID,
	})
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>, fmt.Errorf(<span class="hljs-string">&quot;failed to get todo attachment: %w&quot;</span>, err)
	}

	attachment, err := pgx.CollectOneRow(rows, pgx.RowToStructByName[todo.TodoAttachment])
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">if</span> errors.Is(err, pgx.ErrNoRows) {
			code := <span class="hljs-string">&quot;ATTACHMENT_NOT_FOUND&quot;</span>
			<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>, errs.NewNotFoundError(<span class="hljs-string">&quot;attachment not found&quot;</span>, <span class="hljs-literal">false</span>, &amp;code)
		}
		<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>, fmt.Errorf(<span class="hljs-string">&quot;failed to collect row from table:todo_attachments: %w&quot;</span>, err)
	}

	<span class="hljs-keyword">return</span> &amp;attachment, <span class="hljs-literal">nil</span>
}
</code></pre>
<h2 id="قراءة-مرفقات-مهمة">قراءة مرفقات مهمة</h2>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(r *TodoRepository)</span></span> GetTodoAttachments(
	ctx context.Context,
	todoID uuid.UUID,
) ([]todo.TodoAttachment, <span class="hljs-type">error</span>) {
	stmt := <span class="hljs-string">\`
		SELECT
			*
		FROM
			todo_attachments
		WHERE
			todo_id = @todo_id
		ORDER BY
			created_at DESC
	\`</span>

	rows, err := r.server.DB.Pool.Query(ctx, stmt, pgx.NamedArgs{
		<span class="hljs-string">&quot;todo_id&quot;</span>: todoID,
	})
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>, fmt.Errorf(<span class="hljs-string">&quot;failed to get todo attachments: %w&quot;</span>, err)
	}

	attachments, err := pgx.CollectRows(rows, pgx.RowToStructByName[todo.TodoAttachment])
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">if</span> errors.Is(err, pgx.ErrNoRows) {
			<span class="hljs-keyword">return</span> []todo.TodoAttachment{}, <span class="hljs-literal">nil</span>
		}
		<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>, fmt.Errorf(<span class="hljs-string">&quot;failed to collect rows from table:todo_attachments: %w&quot;</span>, err)
	}

	<span class="hljs-keyword">return</span> attachments, <span class="hljs-literal">nil</span>
}
</code></pre>
<p>الترتيب <code>created_at DESC</code> لأنّ آخر ما رُفع هو ما يهمّ المستخدم أولًا.</p>
<h2 id="حذف-مرفق">حذف مرفق</h2>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(r *TodoRepository)</span></span> DeleteTodoAttachment(
	ctx context.Context,
	todoID uuid.UUID,
	attachmentID uuid.UUID,
) <span class="hljs-type">error</span> {
	stmt := <span class="hljs-string">\`
		DELETE FROM todo_attachments
		WHERE
			todo_id = @todo_id
			AND id = @attachment_id
	\`</span>

	result, err := r.server.DB.Pool.Exec(ctx, stmt, pgx.NamedArgs{
		<span class="hljs-string">&quot;todo_id&quot;</span>:       todoID,
		<span class="hljs-string">&quot;attachment_id&quot;</span>: attachmentID,
	})
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">return</span> fmt.Errorf(<span class="hljs-string">&quot;failed to delete todo attachment: %w&quot;</span>, err)
	}

	<span class="hljs-keyword">if</span> result.RowsAffected() == <span class="hljs-number">0</span> {
		code := <span class="hljs-string">&quot;ATTACHMENT_NOT_FOUND&quot;</span>
		<span class="hljs-keyword">return</span> errs.NewNotFoundError(<span class="hljs-string">&quot;attachment not found&quot;</span>, <span class="hljs-literal">false</span>, &amp;code)
	}

	<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>
}
</code></pre>
<p>لاحظ الفرق عن <code>DeleteTodo</code>: هنا صفر صفوف متأثّرة يعني <code>attachment not found</code> كخطأ تطبيقي بالرمز نفسه الذي استُخدم في المهام. وهنا يظهر سبب إضافة <code>DeleteObject</code> في عميل S3: حذف الصفّ من قاعدة البيانات لا يحرّر بايتًا واحدًا في التخزين. الخدمة تنادي الاثنين: تُفرّغ التخزين ثم تحذف الصفّ، حتى لا يبقى ملف يتيم يدفع صاحبه ثمن تخزينه.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=ANSO2Y9szJI&amp;t=885s">فيديو الفصل: مستودع المرفقات وخدمتها</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/database/">توثيق Go: الوصول إلى قواعد البيانات</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Attachment repository and service» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,r={book:t,chapter:s,chapterTitle:n,slug:a,title:o,headings:e,html:l};export{t as book,s as chapter,n as chapterTitle,r as default,e as headings,l as html,a as slug,o as title};
