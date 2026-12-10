const s="go-tasker",t="part2",a="الجزء الثاني: المستودعات والخدمات والمعالجات وعقد OpenAPI",n="update-and-delete",e="التعديل والحذف",o=[{depth:2,id:"التعديل-الجزئي",text:"التعديل الجزئي"},{depth:2,id:"كل-حقل-يضاف-إن-وجد",text:"كل حقل يُضاف إن وُجد"},{depth:2,id:"الحذف",text:"الحذف"},{depth:2,id:"المراجع",text:"المراجع"}],l=`<h2 id="التعديل-الجزئي">التعديل الجزئي</h2>
<p>هذه النقطة <code>PATCH</code> لا <code>PUT</code>: لا يُستبدل المورد كلّه، بل تُحدَّث الحقول التي أرسلها العميل وحدها. والحِمل هنا <code>UpdateTodoPayload</code> بكل حقوله مؤشّرات (<code>*string</code>, <code>*int</code>) حتى يُفرَّق بين «لم يُرسل» و«أُرسل فارغًا».</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(r *TodoRepository)</span></span> UpdateTodo(ctx context.Context, userID <span class="hljs-type">string</span>, payload *todo.UpdateTodoPayload) (*todo.Todo, <span class="hljs-type">error</span>) {
	stmt := <span class="hljs-string">&quot;UPDATE todos SET &quot;</span>
	args := pgx.NamedArgs{
		<span class="hljs-string">&quot;todo_id&quot;</span>: payload.ID,
		<span class="hljs-string">&quot;user_id&quot;</span>: userID,
	}
	setClauses := []<span class="hljs-type">string</span>{}

	<span class="hljs-keyword">if</span> payload.Title != <span class="hljs-literal">nil</span> {
		setClauses = <span class="hljs-built_in">append</span>(setClauses, <span class="hljs-string">&quot;title = @title&quot;</span>)
		args[<span class="hljs-string">&quot;title&quot;</span>] = *payload.Title
	}
</code></pre>
<p><code>stmt</code> نصّ ابتدائي، و<code>args</code> يحمل ما نعرفه سلفًا، و<code>setClauses</code> تُجمع فيها جمل <code>SET</code>. النتيجة تُبنى في النهاية لا في البداية.</p>
<h2 id="كل-حقل-يضاف-إن-وجد">كل حقل يُضاف إن وُجد</h2>
<pre><code class="language-go">	<span class="hljs-keyword">if</span> payload.Title != <span class="hljs-literal">nil</span> {
		setClauses = <span class="hljs-built_in">append</span>(setClauses, <span class="hljs-string">&quot;title = @title&quot;</span>)
		args[<span class="hljs-string">&quot;title&quot;</span>] = *payload.Title
	}

	<span class="hljs-keyword">if</span> payload.Description != <span class="hljs-literal">nil</span> {
		setClauses = <span class="hljs-built_in">append</span>(setClauses, <span class="hljs-string">&quot;description = @description&quot;</span>)
		args[<span class="hljs-string">&quot;description&quot;</span>] = *payload.Description
	}

	<span class="hljs-keyword">if</span> payload.Status != <span class="hljs-literal">nil</span> {
		setClauses = <span class="hljs-built_in">append</span>(setClauses, <span class="hljs-string">&quot;status = @status&quot;</span>)
		args[<span class="hljs-string">&quot;status&quot;</span>] = *payload.Status

		<span class="hljs-comment">// Auto-set completed_at when status changes to completed</span>
		<span class="hljs-keyword">if</span> *payload.Status == todo.StatusCompleted {
			setClauses = <span class="hljs-built_in">append</span>(setClauses, <span class="hljs-string">&quot;completed_at = @completed_at&quot;</span>)
			args[<span class="hljs-string">&quot;completed_at&quot;</span>] = time.Now()
		} <span class="hljs-keyword">else</span> <span class="hljs-keyword">if</span> *payload.Status != todo.StatusCompleted {
			setClauses = <span class="hljs-built_in">append</span>(setClauses, <span class="hljs-string">&quot;completed_at = NULL&quot;</span>)
		}
	}
</code></pre>
<p>النمط واحد لكل حقل: إن كان المؤشّر غير <code>nil</code> تُضاف جملة <code>SET</code> وتُضاف قيمتها. وواحد منها يستحق التوقّف: <code>status</code>. حين تصير الحالة <code>completed</code> يُضاف <code>completed_at</code> بالوقت الحالي، وحين تخرج منها يُعاد <code>NULL</code>. بهذا لا يعتمد العميل على نفسه في إرسال الطابع الزمني، ويبقى الحقل صادقًا دائمًا.</p>
<p>وبعد جمع الجمل، إن كانت فارغة تُعاد رسالة خطأ: نداء <code>PATCH</code> بلا حقول خطأ في الطلب نفسه، والصمت هنا يعني استجابة نجاح كاذبة.</p>
<h2 id="الحذف">الحذف</h2>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(r *TodoRepository)</span></span> DeleteTodo(ctx context.Context, userID <span class="hljs-type">string</span>, todoID uuid.UUID) <span class="hljs-type">error</span> {
	stmt := <span class="hljs-string">\`
		DELETE FROM todos
		WHERE
			id=@todo_id
			AND user_id=@user_id
	\`</span>

	result, err := r.server.DB.Pool.Exec(ctx, stmt, pgx.NamedArgs{
		<span class="hljs-string">&quot;todo_id&quot;</span>: todoID,
		<span class="hljs-string">&quot;user_id&quot;</span>: userID,
	})
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">return</span> fmt.Errorf(<span class="hljs-string">&quot;failed to execute query: %w&quot;</span>, err)
	}

	<span class="hljs-keyword">if</span> result.RowsAffected() == <span class="hljs-number">0</span> {
		code := <span class="hljs-string">&quot;TODO_NOT_FOUND&quot;</span>
		<span class="hljs-keyword">return</span> errs.NewNotFoundError(<span class="hljs-string">&quot;todo not found&quot;</span>, <span class="hljs-literal">false</span>, &amp;code)
	}

	<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>
}
</code></pre>
<p>الحذف لا يعيد صفًّا، فيُستخدم <code>Exec</code> لا <code>Query</code>، والنتيجة <code>result.RowsAffected()</code>.</p>
<p>وهنا قرار مهم: صفر صفوف متأثّرة يعني «لا مهمة بهذا المعرّف لهذا المستخدم»، وهذا <strong>ليس نجاحًا</strong> في نظر هذه الدالة. لذلك تُعاد <code>errs.NewNotFoundError</code> مع رمز <code>TODO_NOT_FOUND</code>. لاحظ أنّ الخطأ من نوع تطبيقي لا من <code>pgx</code>: المستودع هنا يعرف معنى «غير موجود» لأنّ قاعدة البيانات لا تستطيع أن تخبره بأكثر من صفر.</p>
<p>ولاحظ شرط <code>user_id</code> في <code>WHERE</code>. بدونه يستطيع أي مستخدم حذف مهمة غيره إن عرف المعرّف.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=KVEth4MlMLM&amp;t=2390s">فيديو الفصل: التعديل والحذف</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/database/">توثيق Go: الوصول إلى قواعد البيانات</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Update and delete» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,p={book:s,chapter:t,chapterTitle:a,slug:n,title:e,headings:o,html:l};export{s as book,t as chapter,a as chapterTitle,p as default,o as headings,l as html,n as slug,e as title};
