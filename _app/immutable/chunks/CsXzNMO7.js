const s="go-tasker",t="part2",n="الجزء الثاني: المستودعات والخدمات والمعالجات وعقد OpenAPI",o="paginated-list",a="قائمة مُصفَّحة بالصفحات",e=[{depth:2,id:"التوقيع",text:"التوقيع"},{depth:2,id:"بناء-الشروط-ديناميكيا",text:"بناء الشروط ديناميكيًا"},{depth:2,id:"العد-قبل-الصفحة",text:"العدّ قبل الصفحة"},{depth:2,id:"الترتيب-والحد",text:"الترتيب والحدّ"},{depth:2,id:"المراجع",text:"المراجع"}],p=`<h2 id="التوقيع">التوقيع</h2>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(r *TodoRepository)</span></span> GetTodos(ctx context.Context, userID <span class="hljs-type">string</span>, query *todo.GetTodosQuery) (*model.PaginatedResponse[todo.PopulatedTodo], <span class="hljs-type">error</span>) {
</code></pre>
<p>المدخل الثالث هنا ليس حِملًا واحدًا بل <code>GetTodosQuery</code>: كل مرشّحات الصفحة في كائن واحد، وهذا ما يجعله مناسبًا لمعاملات الاستعلام (query parameters).</p>
<p>المخرج نوع عام: <code>model.PaginatedResponse[todo.PopulatedTodo]</code>. أي بنية استجابة تحمل أربعة أرقام يعرفها العميل: <code>page</code> و<code>limit</code> و<code>total</code> و<code>total_pages</code>، مع البيانات نفسها. النوع العام يعني أن الصفحات في بقية الوحدات (التعليقات، التصنيفات) تستخدم البنية نفسها بلا تكرار.</p>
<h2 id="بناء-الشروط-ديناميكيا">بناء الشروط ديناميكيًا</h2>
<p>الاستعلام الأساسي هو نفسه استعلام الدرس السابق. الجديد هو جزء <code>WHERE</code>، وهو يُبنى بحسب ما وصل:</p>
<pre><code class="language-go">	args := pgx.NamedArgs{
		<span class="hljs-string">&quot;user_id&quot;</span>: userID,
	}
	conditions := []<span class="hljs-type">string</span>{<span class="hljs-string">&quot;t.user_id = @user_id&quot;</span>}

	<span class="hljs-keyword">if</span> query.Status != <span class="hljs-literal">nil</span> {
		conditions = <span class="hljs-built_in">append</span>(conditions, <span class="hljs-string">&quot;t.status = @status&quot;</span>)
		args[<span class="hljs-string">&quot;status&quot;</span>] = *query.Status
	}

	<span class="hljs-keyword">if</span> query.Priority != <span class="hljs-literal">nil</span> {
		conditions = <span class="hljs-built_in">append</span>(conditions, <span class="hljs-string">&quot;t.priority = @priority&quot;</span>)
		args[<span class="hljs-string">&quot;priority&quot;</span>] = *query.Priority
	}

	<span class="hljs-keyword">if</span> query.CategoryID != <span class="hljs-literal">nil</span> {
		conditions = <span class="hljs-built_in">append</span>(conditions, <span class="hljs-string">&quot;t.category_id = @category_id&quot;</span>)
		args[<span class="hljs-string">&quot;category_id&quot;</span>] = *query.CategoryID
	}

	<span class="hljs-keyword">if</span> query.ParentTodoID != <span class="hljs-literal">nil</span> {
		conditions = <span class="hljs-built_in">append</span>(conditions, <span class="hljs-string">&quot;t.parent_todo_id = @parent_todo_id&quot;</span>)
		args[<span class="hljs-string">&quot;parent_todo_id&quot;</span>] = *query.ParentTodoID
	} <span class="hljs-keyword">else</span> {
		<span class="hljs-comment">// By default, only show root todos (no parent)</span>
		conditions = <span class="hljs-built_in">append</span>(conditions, <span class="hljs-string">&quot;t.parent_todo_id IS NULL&quot;</span>)
	}
</code></pre>
<p>ثلاثة أشياء تجري هنا:</p>
<ol>
<li><strong>الشروط تُجمع في شريحة نصوص</strong>، وكل شرط يُضاف فقط إذا أرسل العميل قيمته. لا شيء يُدمج قبل ذلك.</li>
<li><strong>القيم تُجمع في <code>pgx.NamedArgs</code> بالاسم نفسه</strong>، فالشرط <code>t.status = @status</code> معه مفتاح <code>status</code> في الخريطة. لا ترتيب يجب حفظه، ولا تسلسل قيم يمكن أن يختلّ.</li>
<li><strong>الافتراضي قرار عمل</strong>: إن لم يُرسل <code>parent_todo_id</code> تُعرض المهام الجذرية وحدها (<code>t.parent_todo_id IS NULL</code>). صفحة القائمة تعرض المشروع كلّه لا كل مهمة فرعية منفصلة.</li>
</ol>
<h2 id="العد-قبل-الصفحة">العدّ قبل الصفحة</h2>
<p>يُبنى استعلام عدّ من الشروط نفسها: <code>SELECT COUNT(*) FROM todos t</code> مع نفس <code>WHERE</code>. ولا يُعاد استخدام استعلام البيانات لأنّ <code>GROUP BY</code> و<code>LIMIT</code> يفسدان العدّ.</p>
<p>لاحظ أنّ نفس خريطة المعاملات تُمرَّر إلى العدّ، ومعها مفاتيح لا يستخدمها (<code>limit</code>، <code>offset</code> لم تُضف بعد). هذا آمن في <code>pgx</code> مع المعاملات المسمّاة: ما لا يظهر في النصّ لا يُرسل.</p>
<h2 id="الترتيب-والحد">الترتيب والحدّ</h2>
<pre><code class="language-go">	<span class="hljs-keyword">if</span> query.Sort != <span class="hljs-literal">nil</span> {
		stmt += <span class="hljs-string">&quot; ORDER BY t.&quot;</span> + *query.Sort
		<span class="hljs-keyword">if</span> query.Order != <span class="hljs-literal">nil</span> &amp;&amp; *query.Order == <span class="hljs-string">&quot;desc&quot;</span> {
			stmt += <span class="hljs-string">&quot; DESC&quot;</span>
		} <span class="hljs-keyword">else</span> {
			stmt += <span class="hljs-string">&quot; ASC&quot;</span>
		}
	} <span class="hljs-keyword">else</span> {
		stmt += <span class="hljs-string">&quot; ORDER BY t.created_at DESC&quot;</span>
	}

	stmt += <span class="hljs-string">&quot; LIMIT @limit OFFSET @offset&quot;</span>
	args[<span class="hljs-string">&quot;limit&quot;</span>] = *query.Limit
	args[<span class="hljs-string">&quot;offset&quot;</span>] = (*query.Page - <span class="hljs-number">1</span>) * (*query.Limit)
</code></pre>
<p><code>ORDER BY</code> يُبنى من <code>query.Sort</code> وهو نصّ يأتي من العميل، وهذه نقطة يجب الوقوف عندها: تمرير نصّ العميل إلى SQL خطر. هنا القيمة تُلحق بعد <code>t.</code> كما هي، والحماية الحقيقية أنّ الخدمة تتحقّق من قيمة الترتيب قبل أن تصل (الجزء الثالث يعرض ذلك عبر مخطّطات zod). الاتجاه محدود بـ <code>DESC</code> أو <code>ASC</code> فقط، وهذان نصّان ثابتان لا مدخلان.</p>
<p>ثم <code>LIMIT @limit OFFSET @offset</code>، و<code>offset = (page - 1) * limit</code>. ولهذا يحتاج العميل <code>total_pages</code>: يعرف من <code>total</code> و<code>limit</code> كم صفحة تبقّى.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=KVEth4MlMLM&amp;t=1786s">فيديو الفصل: قائمة مُصفَّحة بالصفحات</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/database/">توثيق Go: الوصول إلى قواعد البيانات</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Paginated list» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,l={book:s,chapter:t,chapterTitle:n,slug:o,title:a,headings:e,html:p};export{s as book,t as chapter,n as chapterTitle,l as default,e as headings,p as html,o as slug,a as title};
