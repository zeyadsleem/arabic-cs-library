const t="go-tasker",s="part1",a="الجزء الأول: قاعدة البيانات والنماذج وكائنات النقل",o="dto-and-validation",n="كائنات النقل والتحقّق (DTOs)",e=[{depth:2,id:"لماذا-نبدأ-بالعقد-قبل-المنطق",text:"لماذا نبدأ بالعقد قبل المنطق؟"},{depth:2,id:"عقد-الإنشاء",text:"عقد الإنشاء"},{depth:2,id:"عقد-التعديل",text:"عقد التعديل"},{depth:2,id:"التحقق-عند-حدود-التطبيق",text:"التحقّق عند حدود التطبيق"},{depth:2,id:"ما-ينتج-عن-هذا-الفصل",text:"ما ينتج عن هذا الفصل"},{depth:2,id:"المراجع",text:"المراجع"}],i=`<h2 id="لماذا-نبدأ-بالعقد-قبل-المنطق">لماذا نبدأ بالعقد قبل المنطق؟</h2>
<p>كائن النقل هو كل ما يدخل التطبيق أو يخرج منه: جسم الطلب، ومعاملات المسار، ومعاملات الاستعلام، وجسم الردّ. والسبب في تعريفه قبل كتابة المستودع والخدمة بسيط: عندما تعرف شكل البيانات الداخلة والخارجة بدقّة، تُصمَّم الطبقات تحته لا فوقه، فتقلّ إعادة الكتابة.</p>
<h2 id="عقد-الإنشاء">عقد الإنشاء</h2>
<pre><code class="language-go"><span class="hljs-keyword">type</span> CreateTodoPayload <span class="hljs-keyword">struct</span> {
	Title        <span class="hljs-type">string</span>     <span class="hljs-string">\`json:&quot;title&quot; validate:&quot;required,min=1,max=255&quot;\`</span>
	Description  *<span class="hljs-type">string</span>    <span class="hljs-string">\`json:&quot;description&quot; validate:&quot;omitempty,max=1000&quot;\`</span>
	Priority     *Priority  <span class="hljs-string">\`json:&quot;priority&quot; validate:&quot;omitempty,oneof=low medium high&quot;\`</span>
	DueDate      *time.Time <span class="hljs-string">\`json:&quot;dueDate&quot;\`</span>
	ParentTodoID *uuid.UUID <span class="hljs-string">\`json:&quot;parentTodoId&quot; validate:&quot;omitempty,uuid&quot;\`</span>
	CategoryID   *uuid.UUID <span class="hljs-string">\`json:&quot;categoryId&quot; validate:&quot;omitempty,uuid&quot;\`</span>
	Metadata     *Metadata  <span class="hljs-string">\`json:&quot;metadata&quot;\`</span>
}
</code></pre>
<p>ثلاثة أشياء تستحقّ الوقوف هنا. الأول أنّ التوسيمات تحمل اسم الحقل في JSON كما يرسله العميل، وكثيرًا ما تختلف عن اسم الحقل في Go. والثاني أنّ الحقول الاختيارية مؤشّرات، لنفس سبب النموذج: التمييز بين الغياب والقيمة الفارغة. والثالث أنّ قواعد التحقّق مكتوبة بجانب الحقل نفسه: العنوان مطلوب وطوله محدود، والأولوية يجب أن تكون واحدة من ثلاث قيم، والمعرّفات يجب أن تكون صحيحة الشكل.</p>
<h2 id="عقد-التعديل">عقد التعديل</h2>
<pre><code class="language-go"><span class="hljs-keyword">type</span> UpdateTodoPayload <span class="hljs-keyword">struct</span> {
	ID           uuid.UUID  <span class="hljs-string">\`param:&quot;id&quot; validate:&quot;required,uuid&quot;\`</span>
	Title        *<span class="hljs-type">string</span>    <span class="hljs-string">\`json:&quot;title&quot; validate:&quot;omitempty,min=1,max=255&quot;\`</span>
	Description  *<span class="hljs-type">string</span>    <span class="hljs-string">\`json:&quot;description&quot; validate:&quot;omitempty,max=1000&quot;\`</span>
	Status       *Status    <span class="hljs-string">\`json:&quot;status&quot; validate:&quot;omitempty,oneof=draft active completed archived&quot;\`</span>
	Priority     *Priority  <span class="hljs-string">\`json:&quot;priority&quot; validate:&quot;omitempty,oneof=low medium high&quot;\`</span>
	DueDate      *time.Time <span class="hljs-string">\`json:&quot;dueDate&quot;\`</span>
	ParentTodoID *uuid.UUID <span class="hljs-string">\`json:&quot;parentTodoId&quot; validate:&quot;omitempty,uuid&quot;\`</span>
	CategoryID   *uuid.UUID <span class="hljs-string">\`json:&quot;categoryId&quot; validate:&quot;omitempty,uuid&quot;\`</span>
	Metadata     *Metadata  <span class="hljs-string">\`json:&quot;metadata&quot;\`</span>
}
</code></pre>
<p>هنا يظهر الفرق الجوهري بين الإنشاء والتعديل: كل حقل تقريبًا مؤشّر. سبب ذلك أنّ التعديل الجزئي يجب أن يفرّق بين «لم يُرسل هذا الحقل فاتركه كما هو» و«أُرسل فارغًا فامسح قيمته». لو كانت الحقول أنواع قيمة لما أمكن التفريق بين الحالتين، ولتحوّل كل تعديل جزئي إلى استبدال كامل.</p>
<p>والمعرّف هنا يأتي من المسار لا من الجسم، ولهذا توسيمه مختلف: <code>param</code> بدل <code>json</code>. هذه التفاصيل الصغيرة هي ما يجعل المعالج يستخرج المعرّف من مكانه الصحيح دون شيفرة إضافية.</p>
<h2 id="التحقق-عند-حدود-التطبيق">التحقّق عند حدود التطبيق</h2>
<p>دالة التحقّق تُستدعى على الكائن قبل أن يصل إلى الخدمة، فترفض الطلب قبل أن يلمس قاعدة البيانات. ووضع التحقّق هنا لا في المستودع يعني أنّ كل مسار يستفيد منه تلقائيًّا، وأنّ رسالة الخطأ تصل إلى العميل قبل أي عمل جانبي.</p>
<h2 id="ما-ينتج-عن-هذا-الفصل">ما ينتج عن هذا الفصل</h2>
<p>بعد إتمام العقود تصبح طبقة المستودع واضحة المطلوب: استعلامات تُرجع نماذج، وطبقة الخدمة تُركّب منطق العمل، والمعالجات تترجم بين العقود والنماذج. هذا هو الترتيب الذي يتبعه الجزء الثاني بأكمله.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=dfcyJQEckYU&amp;t=3230s">فيديو الفصل: كائنات النقل والتحقّق</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/ref/spec">توثيق Go: التوسيمات</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «DTO and validation» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,p={book:t,chapter:s,chapterTitle:a,slug:o,title:n,headings:e,html:i};export{t as book,s as chapter,a as chapterTitle,p as default,e as headings,i as html,o as slug,n as title};
