const t="go-tasker",s="part4",e="الجزء الرابع: الاختبارات التكاملية والنشر والمراقبة",n="overview-and-testing-setup",o="الاختبارات التكاملية: الإعداد",a=[{depth:2,id:"ما-نختبره-ولماذا",text:"ما نختبره ولماذا"},{depth:2,id:"أول-اختبار",text:"أول اختبار"},{depth:2,id:"الحالة-الأولى",text:"الحالة الأولى"},{depth:2,id:"المراجع",text:"المراجع"}],r=`<h2 id="ما-نختبره-ولماذا">ما نختبره ولماذا</h2>
<p>الاختبارات هنا ليست للخدمة ولا للمعالجات، بل <strong>للمستودع</strong>: الطبقة التي تكتب SQL. وهي الطبقة التي لا يكشفها اختبار وهمي، لأنّ الخطأ فيها ليس في Go بل في الاستعلام نفسه: <code>WHERE</code> ناقص، أو <code>JOIN</code> يضاعف الصفوف، أو <code>NULL</code> لم يُتوقَّع.</p>
<h2 id="أول-اختبار">أول اختبار</h2>
<pre><code class="language-go"><span class="hljs-keyword">package</span> repository_test

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;context&quot;</span>
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;testing&quot;</span>
	<span class="hljs-string">&quot;time&quot;</span>

	<span class="hljs-string">&quot;github.com/google/uuid&quot;</span>
	<span class="hljs-string">&quot;github.com/sriniously/tasker/internal/model/todo&quot;</span>
	<span class="hljs-string">&quot;github.com/sriniously/tasker/internal/repository&quot;</span>
	testing_pkg <span class="hljs-string">&quot;github.com/sriniously/tasker/internal/testing&quot;</span>
	<span class="hljs-string">&quot;github.com/stretchr/testify/assert&quot;</span>
	<span class="hljs-string">&quot;github.com/stretchr/testify/require&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">TestTodoRepository_CreateTodo</span><span class="hljs-params">(t *testing.T)</span></span> {
	_, testServer, cleanup := testing_pkg.SetupTest(t)
	<span class="hljs-keyword">defer</span> cleanup()

	ctx := context.Background()
</code></pre>
<p>ثلاثة أشياء في هذه الأسطر:</p>
<p><strong>الحزمة <code>repository_test</code> لا <code>repository</code>.</strong> الاختبار من الخارج يرى ما يراه المستخدم من الحزمة، فلا يصل إلى دوال داخلية ولا يعتمد على تفاصيل تنفيذ.</p>
<p><strong><code>testing_pkg.SetupTest(t)</code></strong> تعيد خادمًا مهيّأً متّصلًا بقاعدة بيانات حاوية، و<code>cleanup</code> يُنظّف بعده. كل اختبار يبدأ من حالة معروفة، فلا يتأثّر اختبار بما تركه سابقه.</p>
<p><strong><code>require</code> و<code>assert</code></strong> مختلفتان في السلوك: <code>require.NoError</code> تُوقف الاختبار فورًا عند الفشل (لا معنى لمتابعة بقية التحقّقات بعد فشل الإنشاء)، و<code>assert.Equal</code> تسجّل الفشل وتكمل. الخلط بينهما يعطي تقارير مضلّلة.</p>
<h2 id="الحالة-الأولى">الحالة الأولى</h2>
<pre><code class="language-go">	_, testServer, cleanup := testing_pkg.SetupTest(t)
	<span class="hljs-keyword">defer</span> cleanup()

	ctx := context.Background()
	todoRepo := repository.NewTodoRepository(testServer)
</code></pre>
<p>هذه الأسطر الأربعة تفتح كل اختبار في الملف: خادم اختبار، وتنظيف مؤجّل، وسياق، ومستودع مبنيّ على ذلك الخادم. و<code>defer cleanup()</code> لا يُستدعى يدويًا في نهاية الدالة: لو فشل الاختبار في المنتصف أو توقّف بـ <code>require</code>، فإنّ <code>defer</code> يضمن التنظيف على كل مسار.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=wdoIff5GjFc&amp;t=16s">فيديو الفصل: الاختبارات التكاملية: الإعداد</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/tutorial/add-a-test">توثيق Go: إضافة اختبار</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Overview and testing setup» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,p={book:t,chapter:s,chapterTitle:e,slug:n,title:o,headings:a,html:r};export{t as book,s as chapter,e as chapterTitle,p as default,a as headings,r as html,n as slug,o as title};
