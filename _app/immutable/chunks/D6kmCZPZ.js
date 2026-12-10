const o="go-tasker",t="part2",e="الجزء الثاني: المستودعات والخدمات والمعالجات وعقد OpenAPI",s="get-todo-by-id",d="جلب مهمة واحدة بمعرّفها",n=[{depth:2,id:"لماذا-بنية-جديدة",text:"لماذا بنية جديدة؟"},{depth:2,id:"التوقيع",text:"التوقيع"},{depth:2,id:"الفرق-بين-هذه-الدالة-وchecktodoexists",text:"الفرق بين هذه الدالة وCheckTodoExists"},{depth:2,id:"المراجع",text:"المراجع"}],c=`<h2 id="لماذا-بنية-جديدة">لماذا بنية جديدة؟</h2>
<p>بنية <code>Todo</code> تحمل <code>category_id</code>، وهو رقم لا يفيد العميل وحده: لا يعرف منه اسم التصنيف ولا لونه. وعندما يفتح المستخدم مهمة يريد أن يراها كاملةً: تصنيفها، وأبناؤها، وتعليقاتها، ومرفقاتها. لذا تُعرَّف بنية تُضمّن <code>Todo</code> وتضيف فوقها:</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> PopulatedTodo <span class="hljs-keyword">struct</span> {
	Todo
	Category    *category.Category <span class="hljs-string">\`json:&quot;category&quot; db:&quot;category&quot;\`</span>
	Children    []Todo             <span class="hljs-string">\`json:&quot;children&quot; db:&quot;children&quot;\`</span>
	Comments    []comment.Comment  <span class="hljs-string">\`json:&quot;comments&quot; db:&quot;comments&quot;\`</span>
	Attachments []TodoAttachment   <span class="hljs-string">\`json:&quot;attachments&quot; db:&quot;attachments&quot;\`</span>
}
</code></pre>
<p><code>PopulatedTodo</code> هي <code>Todo</code> زائد ما يجعلها مفهومةً للمستخدم. ولأنّ <code>Todo</code> مُضمَّنة (embedded) لا مكرّرة، تبقى كل حقولها متاحةً مباشرة، ولا يُعاد تعريف شيء.</p>
<h2 id="التوقيع">التوقيع</h2>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(r *TodoRepository)</span></span> GetTodoByID(ctx context.Context, userID <span class="hljs-type">string</span>, todoID uuid.UUID) (*todo.PopulatedTodo, <span class="hljs-type">error</span>) {
</code></pre>
<p>ثلاثة مدخلات كالمعتاد، والمخرج مؤشّر إلى <code>PopulatedTodo</code>. و<code>todoID</code> من نوع <code>uuid.UUID</code> لا نصًّا: التحويل يحدث عند حدّ الخدمة، فيصل إلى المستودع مضمون الشكل، ولا يصل إلى قاعدة البيانات نصّ لا معنى له.</p>
<h2 id="الفرق-بين-هذه-الدالة-وchecktodoexists">الفرق بين هذه الدالة و<code>CheckTodoExists</code></h2>
<p>المستودع فيه أيضًا دالة <code>CheckTodoExists</code> تعيد <code>*todo.Todo</code> فقط. الفصل مقصود: التحقّق من وجود مهمة قبل تعديلها أو حذفها لا يحتاج تصنيفًا ولا تعليقات، فلو استُخدمت <code>GetTodoByID</code> لكل تحقّق لدفعنا ثمن أربعة وصلات JOIN في كل مرة بلا حاجة. الاستعلام يُختار بحسب ما سيُفعل بالنتيجة.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=KVEth4MlMLM&amp;t=1007s">فيديو الفصل: جلب مهمة واحدة بمعرّفها</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/database/">توثيق Go: الوصول إلى قواعد البيانات</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Get todo by id» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,a={book:o,chapter:t,chapterTitle:e,slug:s,title:d,headings:n,html:c};export{o as book,t as chapter,e as chapterTitle,a as default,n as headings,c as html,s as slug,d as title};
