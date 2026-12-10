const e="go-tasker",o="part2",t="الجزء الثاني: المستودعات والخدمات والمعالجات وعقد OpenAPI",n="finalizing-create-todo",d="إتمام الإنشاء وربط المرفقات",s=[{depth:2,id:"قراءة-الصف-العائد",text:"قراءة الصفّ العائد"},{depth:2,id:"معنى-returning",text:"معنى RETURNING *"},{depth:2,id:"الأخطاء",text:"الأخطاء"},{depth:2,id:"ما-بعد-الإدراج",text:"ما بعد الإدراج"},{depth:2,id:"المراجع",text:"المراجع"}],a=`<h2 id="قراءة-الصف-العائد">قراءة الصفّ العائد</h2>
<p>بعد تنفيذ الاستعلام يبقى سؤال: كيف يتحوّل الصفّ القادم من قاعدة البيانات إلى بنية Go؟ هذا هو الجزء الأخير من دالة الإنشاء:</p>
<pre><code class="language-go">	todoItem, err := pgx.CollectOneRow(rows, pgx.RowToStructByName[todo.Todo])
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>, fmt.Errorf(<span class="hljs-string">&quot;failed to collect row from table:todos for user_id=%s title=%s: %w&quot;</span>, userID, payload.Title, err)
	}

	<span class="hljs-keyword">return</span> &amp;todoItem, <span class="hljs-literal">nil</span>
}
</code></pre>
<p><code>pgx.CollectOneRow</code> تأخذ مجموعة الصفوف وتتوقّع صفًّا واحدًا بالضبط. أما <code>pgx.RowToStructByName[todo.Todo]</code> فهي التي تربط أعمدة النتيجة بحقول البنية <strong>بالاسم</strong>: عمود <code>due_date</code> يذهب إلى حقل <code>DueDate</code>. لهذا كُتبت وسوم <code>db</code> على بنية <code>Todo</code> في الجزء الأول: بدونها لا يعرف <code>pgx</code> أين يضع كل عمود.</p>
<h2 id="معنى-returning">معنى <code>RETURNING *</code></h2>
<p>في درس الاستعلام انتهى النصّ بـ <code>RETURNING *</code>، وهذا هو ثمنه المدفوع هنا: قاعدة البيانات تعيد الصفّ كما استقرّ بعد الإدراج، بالقيم الافتراضية التي وضعها الجدول (المعرّف، وطوابع الوقت، والحقول التي لم يرسلها العميل). فيعود للمستخدم الكائن كاملًا لا مجرّد تأكيد.</p>
<h2 id="الأخطاء">الأخطاء</h2>
<p>كل خطأ هنا يُلفّ بـ <code>%w</code> ومع سياق: معرّف المستخدم والعنوان. حين يظهر هذا الخطأ في السجلّ بعد أشهر، تقرأ سطرًا واحدًا فتعرف أي مستخدم وأي طلب سقط، بدل <code>failed to insert</code>.</p>
<p>والفصل بين الخطأين مقصود: فشل تنفيذ الاستعلام (<code>Query</code>) شيء، وفشل تحويل الصفّ (<code>CollectOneRow</code>) شيء آخر، وقد يحدث الثاني وحده لو تغيّر شكل الجدول ولم تتغيّر البنية.</p>
<h2 id="ما-بعد-الإدراج">ما بعد الإدراج</h2>
<p>في مسار المرفقات لاحقًا تُستكمل المهمة: المرفقات تُرفع إلى تخزين R2 ثم تُسجَّل صفوفها في جدول المرفقات مرتبطةً بمعرّف المهمة الذي عاد للتوّ. هذا هو سبب الحاجة إلى إرجاع الكائن كاملًا: الطبقة الأعلى تحتاج المعرّف.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=KVEth4MlMLM&amp;t=966s">فيديو الفصل: إتمام الإنشاء وربط المرفقات</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/database/">توثيق Go: الوصول إلى قواعد البيانات</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Finalizing create todo» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,c={book:e,chapter:o,chapterTitle:t,slug:n,title:d,headings:s,html:a};export{e as book,o as chapter,t as chapterTitle,c as default,s as headings,a as html,n as slug,d as title};
