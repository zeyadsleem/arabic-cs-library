const t="go-tasker",n="part2",o="الجزء الثاني: المستودعات والخدمات والمعالجات وعقد OpenAPI",s="comment-and-category-logic",e="التعليقات ومنطق التصنيفات",a=[{depth:2,id:"التعليقات",text:"التعليقات"},{depth:2,id:"لماذا-التعليقات-في-مستودع-منفصل",text:"لماذا التعليقات في مستودع منفصل؟"},{depth:2,id:"التصنيفات",text:"التصنيفات"},{depth:2,id:"المراجع",text:"المراجع"}],c=`<h2 id="التعليقات">التعليقات</h2>
<p>التعليق في هذا المشروع كائن تابع لمهمة: لا وجود له بدونها، وكل استعلام فيه يحمل <code>todo_id</code> و<code>user_id</code> معًا. وهذا توقيع الإضافة:</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(r *CommentRepository)</span></span> AddComment(ctx context.Context, userID <span class="hljs-type">string</span>, todoID uuid.UUID,
	payload *comment.AddCommentPayload,
) (*comment.Comment, <span class="hljs-type">error</span>) {
</code></pre>
<p>ومعرّف المهمة جزء من التوقيع لا من الحِمل: التعليق يُضاف <strong>إلى</strong> مهمة، والمسار هو الذي يحدّد أي مهمة (<code>/todos/:id/comments</code>)، فلا يُترك للعميل أن يذكرها في الجسم أيضًا. ذكرها في مكانين يعني احتمال تناقضهما.</p>
<p>ولقراءة التعليقات:</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(r *CommentRepository)</span></span> GetCommentsByTodoID(ctx context.Context, userID <span class="hljs-type">string</span>, todoID uuid.UUID) ([]comment.Comment, <span class="hljs-type">error</span>) {
</code></pre>
<p><code>[]comment.Comment</code> لا مؤشّرًا واحدًا: النتيجة قائمة قد تكون فارغة. والقائمة الفارغة ليست خطأً؛ المهمة التي لا تعليقات لها حالة طبيعية، وإرجاع خطأ «غير موجود» هنا يجعل كل صفحة مهمة جديدة تبدو معطوبة.</p>
<h2 id="لماذا-التعليقات-في-مستودع-منفصل">لماذا التعليقات في مستودع منفصل؟</h2>
<p>لأنّها جدول آخر ونمط وصول آخر. لو حُشيت في مستودع المهام لصار ملف واحد يعرف جدولين وثلاث عشرة دالة. الفصل هنا رأسي (جدول لكل مستودع) لا أفقي (دالة لكل ملف)، وهو ما يجعل كل ملف مفهومًا كاملًا وحده.</p>
<h2 id="التصنيفات">التصنيفات</h2>
<p>مستودع التصنيفات يضيف فوق ذلك قرارًا لا يظهر في SQL: التصنيف الذي يُحذف لا تُحذف مهامه، بل تفقد تصنيفها ويبقى <code>category_id</code> فارغًا. هذا القرار يُتّخذ في الخدمة لأنه قرار عمل: «ماذا يعني حذف تصنيف؟» سؤال يخصّ المستخدم لا قاعدة البيانات.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=KVEth4MlMLM&amp;t=2728s">فيديو الفصل: التعليقات ومنطق التصنيفات</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/">توثيق Go الرسمي</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Comment and category logic» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,p={book:t,chapter:n,chapterTitle:o,slug:s,title:e,headings:a,html:c};export{t as book,n as chapter,o as chapterTitle,p as default,a as headings,c as html,s as slug,e as title};
