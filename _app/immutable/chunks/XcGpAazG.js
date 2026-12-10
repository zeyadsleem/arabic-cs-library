const t="go-tasker",o="part2",e="الجزء الثاني: المستودعات والخدمات والمعالجات وعقد OpenAPI",n="sql-query",s="كتابة الاستعلام وإرجاع الصفّ",a=[{depth:2,id:"الاستعلام",text:"الاستعلام"},{depth:2,id:"تمرير-القيم",text:"تمرير القيم"},{depth:2,id:"المراجع",text:"المراجع"}],d=`<h2 id="الاستعلام">الاستعلام</h2>
<p>هذا هو الاستعلام الذي يُنشئ الصفّ:</p>
<pre><code class="language-go">	stmt := <span class="hljs-string">\`
		INSERT INTO
			todos (
				user_id,
				title,
				description,
				priority,
				due_date,
				parent_todo_id,
				category_id,
				metadata
			)
		VALUES
			(
				@user_id,
				@title,
				@description,
				@priority,
				@due_date,
				@parent_todo_id,
				@category_id,
				@metadata
			)
		RETURNING
		*
	\`</span>
</code></pre>
<p><code>INSERT INTO todos (...)</code> بالأعمدة الثمانية التي يقابلها الـ DTO، ثم <code>VALUES</code>، ثم <code>RETURNING *</code>.</p>
<p>انظر إلى القيم: <code>@user_id</code>، <code>@title</code>، <code>@description</code>، وهكذا. هذه معاملات مسمّاة (named parameters) يدعمها مشغّل <code>pgx</code>. البديل الذي يغري المبتدئ هو بناء الاستعلام بدمج النصوص: أن يُكتب نصّ الاستعلام وتُلحق به قيم العميل مباشرةً بين علامتي اقتباس.</p>
<p>هذا هو مدخل هجوم <strong>حقن SQL</strong>: عنوان مهمة فيه علامة اقتباس واحدة يقلب معنى الاستعلام كلّه، ويمكن أن ينتهي بحذف جدول. المعاملات المسمّاة تمنع ذلك لأنّ القيمة لا تُدمج في نصّ الاستعلام أبدًا، بل تُرسل منفصلة عنه.</p>
<p><code>pgx</code> يدعم أيضًا المعاملات الموضعية (<code>$1</code>, <code>$2</code>, …)، وهي آمنة بالقدر نفسه، لكن ترتيبها يجب أن يطابق ترتيب القيم، وخطأ واحد في الترتيب يعطي نتيجةً خاطئة بلا رسالة. الأسماء أوضح وأقلّ عرضةً للخطأ، ولهذا اختارها المؤلف.</p>
<h2 id="تمرير-القيم">تمرير القيم</h2>
<pre><code class="language-go">	rows, err := r.server.DB.Pool.Query(ctx, stmt, pgx.NamedArgs{
		<span class="hljs-string">&quot;user_id&quot;</span>:        userID,
		<span class="hljs-string">&quot;title&quot;</span>:          payload.Title,
		<span class="hljs-string">&quot;description&quot;</span>:    payload.Description,
		<span class="hljs-string">&quot;priority&quot;</span>:       priority,
		<span class="hljs-string">&quot;due_date&quot;</span>:       payload.DueDate,
		<span class="hljs-string">&quot;parent_todo_id&quot;</span>: payload.ParentTodoID,
		<span class="hljs-string">&quot;category_id&quot;</span>:    payload.CategoryID,
		<span class="hljs-string">&quot;metadata&quot;</span>:       payload.Metadata,
	})
</code></pre>
<p>لاحظ أنّ الخريطة تربط كل اسم بالحقل الذي يقابله في الحِمل، وأن <code>priority</code> هنا هو المتغيّر الذي حُسب قبل قليل، لا <code>payload.Priority</code>. والنتيجة تُجمع في صفوف (<code>rows</code>) لا في صفّ واحد، لأنّ <code>Query</code> تُعيد مجموعة نتائج، ثم يأخذ <code>pgx</code> منها صفًّا واحدًا في السطر التالي.</p>
<p>هذا الفصل بين تنفيذ الاستعلام وقراءة نتيجته هو ما يسمح بالتحقّق من الخطأ بينهما، كما سنرى في الدرس التالي.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=KVEth4MlMLM&amp;t=386s">فيديو الفصل: كتابة الاستعلام وإرجاع الصفّ</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/database/">توثيق Go: الوصول إلى قواعد البيانات</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «SQL query implementation» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,p={book:t,chapter:o,chapterTitle:e,slug:n,title:s,headings:a,html:d};export{t as book,o as chapter,e as chapterTitle,p as default,a as headings,d as html,n as slug,s as title};
