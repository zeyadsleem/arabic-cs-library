const t="go-tasker",s="part2",e="الجزء الثاني: المستودعات والخدمات والمعالجات وعقد OpenAPI",n="stats-and-category-repository",o="الإحصاءات ومستودع التصنيفات",a=[{depth:2,id:"بنية-الإحصاءات",text:"بنية الإحصاءات"},{depth:2,id:"استعلام-واحد-لستة-أرقام",text:"استعلام واحد لستة أرقام"},{depth:2,id:"التصنيفات",text:"التصنيفات"},{depth:2,id:"المراجع",text:"المراجع"}],d=`<h2 id="بنية-الإحصاءات">بنية الإحصاءات</h2>
<p>لوحة المهام في العميل تحتاج أرقامًا، لا صفوفًا. فتُعرَّف بنية صغيرة تحملها:</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> TodoStats <span class="hljs-keyword">struct</span> {
	Total     <span class="hljs-type">int</span> <span class="hljs-string">\`json:&quot;total&quot;\`</span>
	Draft     <span class="hljs-type">int</span> <span class="hljs-string">\`json:&quot;draft&quot;\`</span>
	Active    <span class="hljs-type">int</span> <span class="hljs-string">\`json:&quot;active&quot;\`</span>
	Completed <span class="hljs-type">int</span> <span class="hljs-string">\`json:&quot;completed&quot;\`</span>
	Archived  <span class="hljs-type">int</span> <span class="hljs-string">\`json:&quot;archived&quot;\`</span>
	Overdue   <span class="hljs-type">int</span> <span class="hljs-string">\`json:&quot;overdue&quot;\`</span>
}
</code></pre>
<p>ستة حقول صحيحة، ولكل منها وسم JSON. لا معرّفات ولا طوابع وقت: هذه استجابة حسابية لا كائن مخزَّن، ولهذا لا تحتاج وسوم <code>db</code>.</p>
<h2 id="استعلام-واحد-لستة-أرقام">استعلام واحد لستة أرقام</h2>
<pre><code class="language-go">	stmt := <span class="hljs-string">\`
		SELECT
			COUNT(*) AS total,
			COUNT(
				CASE
					WHEN status=&#x27;draft&#x27; THEN 1
				END
			) AS draft,
			COUNT(
				CASE
					WHEN status=&#x27;active&#x27; THEN 1
				END
			) AS active,
			COUNT(
				CASE
					WHEN status=&#x27;completed&#x27; THEN 1
				END
			) AS completed,
			COUNT(
				CASE
					WHEN status=&#x27;archived&#x27; THEN 1
				END
			) AS archived,
			COUNT(
				CASE
					WHEN due_date&lt;NOW()
					AND status!=&#x27;completed&#x27; THEN 1
				END
			) AS overdue
		FROM
			todos
		WHERE
			user_id=@user_id
	\`</span>
</code></pre>
<p>الشرط الأساسي <code>WHERE user_id=@user_id</code> كما في كل دالة. والمختار هو <code>COUNT</code> متكرّر، لا ستة استعلامات.</p>
<p>انظر إلى <code>COUNT(CASE WHEN status='draft' THEN 1 END)</code>. هذه طريقة العدّ الشرطي: كل صفّ يعطي <code>1</code> إن تحقّق الشرط و<code>NULL</code> إن لم يتحقّق، و<code>COUNT</code> لا تحسب <code>NULL</code>. والنتيجة عدد الحالات المطابقة.</p>
<p>وحالة <code>overdue</code> وحدها بشرطين: تاريخ استحقاق مضى <strong>و</strong>الحالة ليست <code>completed</code>. مهمة مكتملة تأخّرت أمس ليست متأخّرة اليوم؛ هي منتهية. هذا نوع القرارات التي ينبغي أن تُكتب في SQL صريحةً، لا أن يتركها الخادم للعميل ليحسبها بنفسه في كل مكان.</p>
<h2 id="التصنيفات">التصنيفات</h2>
<p>مستودع التصنيفات يتبع النمط نفسه الذي بنيناه: بنية تحمل الخادم، ودالة إنشاء، ودوال <code>CreateCategory</code> و<code>GetCategoryByID</code> و<code>GetCategories</code> و<code>UpdateCategory</code> و<code>DeleteCategory</code>.</p>
<p>استعلام الإنشاء يعيد الصفّ بـ <code>RETURNING *</code> كما في المهام، وكل شرط يحمل <code>user_id</code> معه. لا شيء جديد في الشكل، وهذا هو المقصود: بعد أن يُفهم النمط مرةً، تصير كل وحدة جديدة قراءةً سريعة لا تصميمًا من جديد.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=KVEth4MlMLM&amp;t=2622s">فيديو الفصل: الإحصاءات ومستودع التصنيفات</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/database/">توثيق Go: الوصول إلى قواعد البيانات</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Stats and category repository» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,c={book:t,chapter:s,chapterTitle:e,slug:n,title:o,headings:a,html:d};export{t as book,s as chapter,e as chapterTitle,c as default,a as headings,d as html,n as slug,o as title};
