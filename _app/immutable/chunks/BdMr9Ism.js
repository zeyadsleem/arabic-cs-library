const s="go-tasker",a="part1",n="الجزء الأول: قاعدة البيانات والنماذج وكائنات النقل",p="database-schema-design",l="تصميم مخطط قاعدة البيانات",o=[{depth:2,id:"من-قائمة-الميزات-إلى-الجداول",text:"من قائمة الميزات إلى الجداول"},{depth:2,id:"الترحيل-الأول-دالتان-تكتبان-مرة",text:"الترحيل الأول: دالتان تُكتبان مرّة"},{depth:2,id:"الجدول-الأول-التصنيفات",text:"الجدول الأول: التصنيفات"},{depth:2,id:"الجدول-الثاني-المهام",text:"الجدول الثاني: المهام"},{depth:2,id:"تطبيق-الترحيلات",text:"تطبيق الترحيلات"},{depth:2,id:"المراجع",text:"المراجع"}],e=`<h2 id="من-قائمة-الميزات-إلى-الجداول">من قائمة الميزات إلى الجداول</h2>
<p>قبل كتابة أي شيفرة Go نكتب المخطّط. الترتيب هنا مقصود: المخطّط يحدّد ما يمكن أن تفعله الشيفرة، وإصلاح المخطّط بعد بناء الطبقات يعني إعادة كتابة استعلامات كاملة. الفصل كلّه في ملفَّي ترحيل: الأول يهيّئ دالتين مساعدتين، والثاني ينشئ الجداول والفهارس والمُشغِّلات.</p>
<h2 id="الترحيل-الأول-دالتان-تكتبان-مرة">الترحيل الأول: دالتان تُكتبان مرّة</h2>
<p>المشروع لا يكتب ترحيلات نزول، بل ترحيلات صعود فقط. والملف الأول لا ينشئ جدولًا، بل دالتين تُستخدمان لاحقًا في كل جدول:</p>
<ul>
<li><strong>دالة تحويل الأسماء إلى حالة الجمل</strong>: قاعدة البيانات تخزّن الأسماء بحروف صغيرة وفاصل سفلي، بينما الواجهة البرمجية ترسلها بحالة الجمل. الدالة تحوّل صفًّا كاملًا عند القراءة، فلا تتكرّر التحويلات في الشيفرة.</li>
<li><strong>دالة تُحدِّث وقت التعديل تلقائيًّا</strong>: كل جدول فيه حقل لوقت آخر تعديل، والمُشغِّل يضبطه عند كل تحديث. الفائدة أنّ نسيان تحديثه في الشيفرة لم يعد ممكنًا.</li>
</ul>
<h2 id="الجدول-الأول-التصنيفات">الجدول الأول: التصنيفات</h2>
<p>نبدأ بالتصنيفات لأنّ المهام ستشير إليها، فلا يمكن إنشاء جدول يشير إلى جدول غير موجود:</p>
<pre><code class="language-sql"><span class="hljs-keyword">CREATE TABLE</span> todo_categories (
    id UUID <span class="hljs-keyword">PRIMARY KEY</span> <span class="hljs-keyword">DEFAULT</span> gen_random_uuid(),
    created_at TIMESTAMPTZ <span class="hljs-keyword">NOT NULL</span> <span class="hljs-keyword">DEFAULT</span> <span class="hljs-built_in">CURRENT_TIMESTAMP</span>,
    updated_at TIMESTAMPTZ <span class="hljs-keyword">NOT NULL</span> <span class="hljs-keyword">DEFAULT</span> <span class="hljs-built_in">CURRENT_TIMESTAMP</span>,
    
    user_id TEXT <span class="hljs-keyword">NOT NULL</span>,
    name TEXT <span class="hljs-keyword">NOT NULL</span>,
    color TEXT <span class="hljs-keyword">DEFAULT</span> <span class="hljs-string">&#x27;#6b7280&#x27;</span>,
    description TEXT
);

<span class="hljs-keyword">CREATE</span> INDEX idx_todo_categories_user_id <span class="hljs-keyword">ON</span> todo_categories(user_id);
<span class="hljs-keyword">CREATE</span> <span class="hljs-keyword">UNIQUE</span> INDEX todo_categories_unique_name <span class="hljs-keyword">ON</span> todo_categories(user_id, name);

<span class="hljs-keyword">CREATE</span> <span class="hljs-keyword">TRIGGER</span> set_updated_at_todo_categories
    BEFORE <span class="hljs-keyword">UPDATE</span> <span class="hljs-keyword">ON</span> todo_categories
    <span class="hljs-keyword">FOR</span> <span class="hljs-keyword">EACH</span> <span class="hljs-type">ROW</span>
    <span class="hljs-keyword">EXECUTE</span> <span class="hljs-keyword">FUNCTION</span> trigger_set_updated_at();

<span class="hljs-keyword">CREATE TABLE</span> todos (
    id UUID <span class="hljs-keyword">PRIMARY KEY</span> <span class="hljs-keyword">DEFAULT</span> gen_random_uuid(),
    created_at TIMESTAMPTZ <span class="hljs-keyword">NOT NULL</span> <span class="hljs-keyword">DEFAULT</span> <span class="hljs-built_in">CURRENT_TIMESTAMP</span>,
    updated_at TIMESTAMPTZ <span class="hljs-keyword">NOT NULL</span> <span class="hljs-keyword">DEFAULT</span> <span class="hljs-built_in">CURRENT_TIMESTAMP</span>,
    
    user_id TEXT <span class="hljs-keyword">NOT NULL</span>,
    title TEXT <span class="hljs-keyword">NOT NULL</span>,
    description TEXT,
    status TEXT <span class="hljs-keyword">NOT NULL</span> <span class="hljs-keyword">DEFAULT</span> <span class="hljs-string">&#x27;draft&#x27;</span>,
    priority TEXT <span class="hljs-keyword">NOT NULL</span> <span class="hljs-keyword">DEFAULT</span> <span class="hljs-string">&#x27;medium&#x27;</span>,
    due_date TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    parent_todo_id UUID <span class="hljs-keyword">REFERENCES</span> todos,
    category_id UUID <span class="hljs-keyword">REFERENCES</span> todo_categories <span class="hljs-keyword">ON</span> <span class="hljs-keyword">DELETE</span> <span class="hljs-keyword">SET</span> <span class="hljs-keyword">NULL</span>,
    metadata JSONB,
    sort_order SERIAL
);

<span class="hljs-keyword">CREATE</span> INDEX idx_todos_user_id <span class="hljs-keyword">ON</span> todos(user_id);
<span class="hljs-keyword">CREATE</span> INDEX idx_todos_category_id <span class="hljs-keyword">ON</span> todos(category_id);
<span class="hljs-keyword">CREATE</span> INDEX idx_todos_parent_todo_id <span class="hljs-keyword">ON</span> todos(parent_todo_id);
<span class="hljs-keyword">CREATE</span> INDEX idx_todos_status <span class="hljs-keyword">ON</span> todos(status);
<span class="hljs-keyword">CREATE</span> INDEX idx_todos_priority <span class="hljs-keyword">ON</span> todos(priority);
<span class="hljs-keyword">CREATE</span> INDEX idx_todos_due_date <span class="hljs-keyword">ON</span> todos(due_date);

<span class="hljs-keyword">CREATE</span> <span class="hljs-keyword">TRIGGER</span> set_updated_at_todos
    BEFORE <span class="hljs-keyword">UPDATE</span> <span class="hljs-keyword">ON</span> todos
    <span class="hljs-keyword">FOR</span> <span class="hljs-keyword">EACH</span> <span class="hljs-type">ROW</span>
    <span class="hljs-keyword">EXECUTE</span> <span class="hljs-keyword">FUNCTION</span> trigger_set_updated_at();

<span class="hljs-keyword">CREATE TABLE</span> todo_comments (
    id UUID <span class="hljs-keyword">PRIMARY KEY</span> <span class="hljs-keyword">DEFAULT</span> gen_random_uuid(),
    created_at <span class="hljs-type">TIMESTAMP</span>(<span class="hljs-number">3</span>) <span class="hljs-keyword">WITH</span> <span class="hljs-type">TIME</span> ZONE <span class="hljs-keyword">NOT NULL</span> <span class="hljs-keyword">DEFAULT</span> <span class="hljs-built_in">CURRENT_TIMESTAMP</span>,
    updated_at <span class="hljs-type">TIMESTAMP</span>(<span class="hljs-number">3</span>) <span class="hljs-keyword">WITH</span> <span class="hljs-type">TIME</span> ZONE <span class="hljs-keyword">NOT NULL</span> <span class="hljs-keyword">DEFAULT</span> <span class="hljs-built_in">CURRENT_TIMESTAMP</span>,
    
    todo_id UUID <span class="hljs-keyword">NOT NULL</span> <span class="hljs-keyword">REFERENCES</span> todos <span class="hljs-keyword">ON</span> <span class="hljs-keyword">DELETE</span> CASCADE,
    user_id TEXT <span class="hljs-keyword">NOT NULL</span>,
    content TEXT <span class="hljs-keyword">NOT NULL</span>
);

<span class="hljs-keyword">CREATE</span> INDEX idx_todo_comments_todo_id <span class="hljs-keyword">ON</span> todo_comments(todo_id);
<span class="hljs-keyword">CREATE</span> INDEX idx_todo_comments_user_id <span class="hljs-keyword">ON</span> todo_comments(user_id);

<span class="hljs-keyword">CREATE</span> <span class="hljs-keyword">TRIGGER</span> set_updated_at_todo_comments
    BEFORE <span class="hljs-keyword">UPDATE</span> <span class="hljs-keyword">ON</span> todo_comments
    <span class="hljs-keyword">FOR</span> <span class="hljs-keyword">EACH</span> <span class="hljs-type">ROW</span>
    <span class="hljs-keyword">EXECUTE</span> <span class="hljs-keyword">FUNCTION</span> trigger_set_updated_at();

<span class="hljs-comment">-- Constraints</span>
<span class="hljs-keyword">ALTER TABLE</span> todos 
<span class="hljs-keyword">ADD CONSTRAINT</span> no_self_parent 
<span class="hljs-keyword">CHECK</span> (id <span class="hljs-operator">!=</span> parent_todo_id);

<span class="hljs-comment">-- Index for hierarchical queries</span>
<span class="hljs-keyword">CREATE</span> INDEX idx_todos_hierarchy <span class="hljs-keyword">ON</span> todos(parent_todo_id, sort_order);

<span class="hljs-comment">-- Composite index for user todos with status and priority</span>
<span class="hljs-keyword">CREATE</span> INDEX idx_todos_user_status_priority <span class="hljs-keyword">ON</span> todos(user_id, status, priority);
</code></pre>
<p>لاحظ ثلاثة قرارات في هذا الجدول. الأول أنّ لكل مستخدم تصنيفاته الخاصة، ولهذا الفهرس الفريد على الاثنين معًا: اسم التصنيف فريد داخل حساب صاحبه لا في النظام كلّه. والثاني أنّ اللون له قيمة افتراضية، فلا يُشترط إرساله. والثالث أنّ المُشغِّل مربوط بالجدول، فمن الآن كل تعديل يحدّث وقت التعديل تلقائيًّا.</p>
<h2 id="الجدول-الثاني-المهام">الجدول الثاني: المهام</h2>
<pre><code class="language-sql"><span class="hljs-keyword">CREATE TABLE</span> todos (
    id UUID <span class="hljs-keyword">PRIMARY KEY</span> <span class="hljs-keyword">DEFAULT</span> gen_random_uuid(),
    created_at TIMESTAMPTZ <span class="hljs-keyword">NOT NULL</span> <span class="hljs-keyword">DEFAULT</span> <span class="hljs-built_in">CURRENT_TIMESTAMP</span>,
    updated_at TIMESTAMPTZ <span class="hljs-keyword">NOT NULL</span> <span class="hljs-keyword">DEFAULT</span> <span class="hljs-built_in">CURRENT_TIMESTAMP</span>,
    
    user_id TEXT <span class="hljs-keyword">NOT NULL</span>,
    title TEXT <span class="hljs-keyword">NOT NULL</span>,
    description TEXT,
    status TEXT <span class="hljs-keyword">NOT NULL</span> <span class="hljs-keyword">DEFAULT</span> <span class="hljs-string">&#x27;draft&#x27;</span>,
    priority TEXT <span class="hljs-keyword">NOT NULL</span> <span class="hljs-keyword">DEFAULT</span> <span class="hljs-string">&#x27;medium&#x27;</span>,
    due_date TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    parent_todo_id UUID <span class="hljs-keyword">REFERENCES</span> todos,
    category_id UUID <span class="hljs-keyword">REFERENCES</span> todo_categories <span class="hljs-keyword">ON</span> <span class="hljs-keyword">DELETE</span> <span class="hljs-keyword">SET</span> <span class="hljs-keyword">NULL</span>,
    metadata JSONB,
    sort_order SERIAL
);
</code></pre>
<p>هنا تظهر القرارات التي ستحكم كل الشيفرة بعده: المهمة قد تكون تابعة لمهمة أخرى (حقل الأب يشير إلى الجدول نفسه)، وقد تكون بلا تصنيف (المرجع يُفرَّغ عند حذف التصنيف بدل أن تُحذف المهمة)، والحالة والأولوية نصّان بقيمة افتراضية، ووقت الإنجاز منفصل عن وقت الاستحقاق. والفهارس موضوعة على الأعمدة التي ستُستعلم فعلًا: المستخدم، والتصنيف، والأب، والحالة، والأولوية، وتاريخ الاستحقاق.</p>
<p><img src="/arabic-cs-library/images/go-tasker/part1--database-schema-design--migration-sql.webp" alt="محرّر الشيفرة وفيه ملف الترحيل الثاني: أوّل جدول في الملف هو جدول التصنيفات، وفيه المعرّف ووقت الإنشاء ووقت التعديل ومعرّف المستخدم والاسم واللون والوصف"></p>
<h2 id="تطبيق-الترحيلات">تطبيق الترحيلات</h2>
<p>تُطبَّق الترحيلات بأداة سطر أوامر تُدار من الملف نفسه، وتحتاج سلسلة اتصال بقاعدة البيانات في متغيّر بيئة. وبعد التطبيق يظهر في قاعدة البيانات جدول يعرف رقم الترحيل الحالي، وبه تعرف الأداة ما يجب أن تطبّقه في المرة القادمة. وهذه هي الفكرة كلّها: الحالة محفوظة في قاعدة البيانات، لا في ذاكرة أحد.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=dfcyJQEckYU&amp;t=1546s">فيديو الفصل: تصميم مخطط قاعدة البيانات</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/database/">توثيق Go: الوصول إلى قواعد البيانات</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Database schema design» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,d={book:s,chapter:a,chapterTitle:n,slug:p,title:l,headings:o,html:e};export{s as book,a as chapter,n as chapterTitle,d as default,o as headings,e as html,p as slug,l as title};
