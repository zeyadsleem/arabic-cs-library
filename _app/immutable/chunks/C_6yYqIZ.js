const o="go-tasker",t="part2",e="الجزء الثاني: المستودعات والخدمات والمعالجات وعقد OpenAPI",n="create-todo",s="إنشاء مهمة: من الخدمة إلى الاستعلام",a=[{depth:2,id:"توقيع-الدالة",text:"توقيع الدالة"},{depth:2,id:"القيمة-الافتراضية-للأولوية",text:"القيمة الافتراضية للأولوية"},{depth:2,id:"المراجع",text:"المراجع"}],p=`<h2 id="توقيع-الدالة">توقيع الدالة</h2>
<p>أوّل عملية في المستودع تقابل أوّل نقطة في الـ DTO: <code>CreateTodoPayload</code>، وهو ما يرسله العميل لإنشاء مهمة. وهذه دالة الاستقبال كما كُتبت:</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(r *TodoRepository)</span></span> CreateTodo(ctx context.Context, userID <span class="hljs-type">string</span>, payload *todo.CreateTodoPayload) (*todo.Todo, <span class="hljs-type">error</span>) {
</code></pre>
<p>ثلاثة مدخلات ومخرجان، ولكل واحد سبب:</p>
<p><strong>السياق (<code>ctx</code>).</strong> إطار Echo يعطي سياقًا جديدًا مع كل طلب. نمرّره من المعالج إلى الخدمة إلى المستودع إلى الاستعلام نفسه، حتى إذا ألغى العميل الطلب في منتصفه يُلغى استعلام قاعدة البيانات معه، ولا نُهدر حسابًا على نتيجة لن تُقرأ.</p>
<p><strong>معرّف المستخدم (<code>userID</code>).</strong> وهذا لا يأتي من جسم الطلب. المصادقة هنا عبر Clerk، ووسيط المصادقة يقرأ الرمز (token)، يتحقّق منه، ثم يضع معرّف المستخدم ودوره وصلاحياته داخل السياق. الخدمة تستخرجه من السياق وتمرّره إلى هنا.</p>
<p>لماذا؟ لأنّ الاعتماد على العميل في إرسال معرّف المستخدم ثغرة مباشرة: أي أحد يستطيع أن يرسل معرّف غيره، فتُنسب المهمة إلى شخص آخر. المعرّف الموقّع في الرمز لا يُزوَّر.</p>
<p><strong>الحِمل (<code>payload</code>).</strong> نسخة الـ DTO: العنوان والوصف والأولوية وتاريخ الاستحقاق والمهمة الأب والتصنيف والبيانات الوصفية.</p>
<p>والمخرجان: مؤشّر إلى المهمة المنشأة، وخطأ اختياري. عند الفشل نُعيد <code>nil</code> والخطأ، وعند النجاح نُعيد المهمة و<code>nil</code>.</p>
<h2 id="القيمة-الافتراضية-للأولوية">القيمة الافتراضية للأولوية</h2>
<p>الأولوية في الـ DTO حقل اختياري، فإذا لم يرسلها العميل نضع لها قيمةً افتراضية بدل أن تصل <code>NULL</code> إلى العمود:</p>
<pre><code class="language-go">	priority := todo.PriorityMedium
	<span class="hljs-keyword">if</span> payload.Priority != <span class="hljs-literal">nil</span> {
		priority = *payload.Priority
	}
</code></pre>
<p>كان يمكن وضع الافتراضي في تعريف الـ DTO، لكن وضعه هنا يجعل قاعدة البيانات محميّة أيًّا كان مصدر النداء: مستودعٌ واحد يقرّر أن «بلا أولوية» تعني «متوسطة»، ولا يُكرَّر هذا القرار في كل مكان.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=KVEth4MlMLM&amp;t=213s">فيديو الفصل: إنشاء مهمة: من الخدمة إلى الاستعلام</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/blog/context">توثيق Go: حزمة context</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Create todo method» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,r={book:o,chapter:t,chapterTitle:e,slug:n,title:s,headings:a,html:p};export{o as book,t as chapter,e as chapterTitle,r as default,a as headings,p as html,n as slug,s as title};
