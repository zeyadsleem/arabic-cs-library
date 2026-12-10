const t="go-tasker",o="part2",n="الجزء الثاني: المستودعات والخدمات والمعالجات وعقد OpenAPI",e="complex-query-logic",d="استعلام مركّب للمهمة المكتملة",c=[{depth:2,id:"الاستعلام-كاملا",text:"الاستعلام كاملًا"},{depth:2,id:"كيف-يقرأ",text:"كيف يُقرأ"},{depth:2,id:"التجميع",text:"التجميع"},{depth:2,id:"الثمن",text:"الثمن"},{depth:2,id:"المراجع",text:"المراجع"}],i=`<h2 id="الاستعلام-كاملا">الاستعلام كاملًا</h2>
<p>هذا هو الاستعلام الذي يجمع كل ما تحتاجه صفحة المهمة في طلب واحد:</p>
<pre><code class="language-go">	stmt := <span class="hljs-string">\`
	SELECT
		t.*,
		CASE
			WHEN c.id IS NOT NULL THEN to_jsonb(camel (c))
			ELSE NULL
		END AS category,
		COALESCE(
			jsonb_agg(
				to_jsonb(camel (child))
				ORDER BY
					child.sort_order ASC,
					child.created_at ASC
			) FILTER (
				WHERE
					child.id IS NOT NULL
			),
			&#x27;[]&#x27;::JSONB
		) AS children,
		COALESCE(
			jsonb_agg(
				to_jsonb(camel (com))
				ORDER BY
					com.created_at ASC
			) FILTER (
				WHERE
					com.id IS NOT NULL
			),
			&#x27;[]&#x27;::JSONB
		) AS comments,
		 COALESCE(
				jsonb_agg(
					to_jsonb(camel (att))
					ORDER BY
						att.created_at DESC
				) FILTER (
					WHERE
						att.id IS NOT NULL
				),
				&#x27;[]&#x27;::JSONB
			) AS attachments
	FROM
		todos t
		LEFT JOIN todo_categories c ON c.id=t.category_id
		AND c.user_id=@user_id
		LEFT JOIN todos child ON child.parent_todo_id=t.id
		AND child.user_id=@user_id
		LEFT JOIN todo_comments com ON com.todo_id=t.id
		AND com.user_id=@user_id
		LEFT JOIN todo_attachments att ON att.todo_id=t.id
	WHERE
		t.id=@id
		AND t.user_id=@user_id
	GROUP BY
		t.id,
		c.id
\`</span>
</code></pre>
<h2 id="كيف-يقرأ">كيف يُقرأ</h2>
<p>ابدأ من <code>FROM</code> لا من <code>SELECT</code>، فمنها يظهر المنطق. الجدول الأساسي <code>todos t</code>، وعليه أربع وصلات يسرى:</p>
<ul>
<li><code>LEFT JOIN todo_categories c</code> لجلب التصنيف.</li>
<li><code>LEFT JOIN todos child</code> <strong>ذاتية</strong>: الجدول يُوصل بنفسه، لأنّ المهمة الأب تحمل أبناءها في الجدول نفسه عبر <code>parent_todo_id</code>.</li>
<li><code>LEFT JOIN todo_comments com</code> للتعليقات.</li>
<li><code>LEFT JOIN todo_attachments att</code> للمرفقات.</li>
</ul>
<p>كل وصلة تحمل شرط <code>user_id</code> معها. هذا ليس تزيّدًا: بدونه يستطيع مستخدم أن يقرأ تعليقات غيره إذا وصل إلى معرّف مهمّة، لأنّ شرط <code>t.user_id</code> في <code>WHERE</code> يحمي صفّ المهمة فقط لا الجداول المنضمّة.</p>
<p><code>LEFT</code> لا <code>INNER</code> مقصودة: مهمة بلا تصنيف أو بلا تعليقات يجب أن تُعاد لا أن تختفي.</p>
<h2 id="التجميع">التجميع</h2>
<p>الوصلات تُنتج صفوفًا مكرّرة: مهمة واحدة بعدد تعليقاتها. <code>jsonb_agg</code> تجمعها في مصفوفة JSON واحدة لكل مهمة، و<code>FILTER (WHERE ...)</code> تتجاهل الصفوف الفارغة الناتجة عن الوصلة اليسرى، و<code>COALESCE(..., '[]'::JSONB)</code> تضمن مصفوفةً فارغة لا <code>NULL</code>.</p>
<p>دالة <code>camel(...)</code> تحوّل أسماء الأعمدة إلى صيغة JSON المتوقّعة في العميل، و<code>to_jsonb</code> تحوّل الصفّ كلّه إلى كائن.</p>
<p>وأخيرًا <code>GROUP BY t.id, c.id</code>: كل عمود غير مجمَّع يجب أن يظهر هنا، ولهذا يظهر معرّف التصنيف أيضًا.</p>
<h2 id="الثمن">الثمن</h2>
<p>استعلام واحد معقّد مقابل خمسة طلبات صغيرة. الثمن أنه أصعب في القراءة، والبديل الذي يبدأ به كثيرون (جلب المهمة ثم التصنيف ثم التعليقات) يعني خمس رحلات إلى قاعدة البيانات لكل فتح صفحة.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=KVEth4MlMLM&amp;t=1202s">فيديو الفصل: استعلام مركّب للمهمة المكتملة</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/database/">توثيق Go: الوصول إلى قواعد البيانات</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Complex query logic» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,s={book:t,chapter:o,chapterTitle:n,slug:e,title:d,headings:c,html:i};export{t as book,o as chapter,n as chapterTitle,s as default,c as headings,i as html,e as slug,d as title};
