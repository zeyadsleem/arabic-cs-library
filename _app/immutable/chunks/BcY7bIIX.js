const t="go-tasker",e="part4",s="الجزء الرابع: الاختبارات التكاملية والنشر والمراقبة",o="repository-integration-tests",r="اختبار إنشاء المهمة",a=[{depth:2,id:"حالة-كاملة-داخل-الاختبار",text:"حالة كاملة داخل الاختبار"},{depth:2,id:"لماذا-trun",text:"لماذا t.Run؟"},{depth:2,id:"المراجع",text:"المراجع"}],n=`<p><img src="/arabic-cs-library/images/go-tasker/part4--repository-integration-tests--test-setup.webp" alt="محرّر الشيفرة وفيه ملف اختبار المستودع، ودالة SetupTest التي تهيّئ خادم اختبار وترجع دالة تنظيف"></p>
<h2 id="حالة-كاملة-داخل-الاختبار">حالة كاملة داخل الاختبار</h2>
<pre><code class="language-go">	t.Run(<span class="hljs-string">&quot;create todo successfully&quot;</span>, <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(t *testing.T)</span></span> {
		userID := uuid.New().String()
		dueDate := time.Now().Add(<span class="hljs-number">24</span> * time.Hour)
		payload := &amp;todo.CreateTodoPayload{
			Title:       <span class="hljs-string">&quot;Test Todo&quot;</span>,
			Description: testing_pkg.Ptr(<span class="hljs-string">&quot;Test todo description&quot;</span>),
			Priority:    testing_pkg.Ptr(todo.PriorityHigh),
			DueDate:     &amp;dueDate,
		}

		result, err := todoRepo.CreateTodo(ctx, userID, payload)
		require.NoError(t, err)
		require.NotNil(t, result)

		assert.NotEqual(t, uuid.Nil, result.ID)
		assert.Equal(t, userID, result.UserID)
		assert.Equal(t, payload.Title, result.Title)
		assert.Equal(t, payload.Description, result.Description)
		assert.Equal(t, *payload.Priority, result.Priority)
		assert.Equal(t, payload.DueDate.Unix(), result.DueDate.Unix())
		assert.Equal(t, todo.StatusDraft, result.Status)
		assert.Nil(t, result.CompletedAt)
		testing_pkg.AssertTimestampsValid(t, result)
	})
</code></pre>
<p>هذه أول حالة في الملف، وهي أفضل مثال على شكل الاختبار الجيد:</p>
<p><strong>الترتيب</strong> <code>Arrange, Act, Assert</code>: معرّف مستخدم، وحِمل كامل، ثم نداء واحد، ثم تحقّقات.</p>
<p><strong><code>require.NoError</code> أولًا</strong>، لأنّ الاستمرار بعد فشل الإنشاء يعني التحقّق من <code>nil</code>، وهو فشل ثانٍ يُخفي الأول.</p>
<p><strong>التحقّقات تفصيلية</strong>: المعرّف ليس صفرًا، والمستخدم هو المستخدم، والعنوان كما أُرسل، والحالة الافتراضية <code>draft</code>، و<code>CompletedAt</code> فارغ. ولو كتبت <code>assert.NotNil(t, result)</code> فقط، لمرّ الاختبار على صفّ ناقص النصف.</p>
<p><strong><code>testing_pkg.AssertTimestampsValid</code></strong> دالة مساعدة تتحقّق من أنّ <code>created_at</code> و<code>updated_at</code> مضبوطان. هذا النوع من التحقّق يُنسى عادةً، ووجود دالة واحدة له يعني أن يُطبّق في كل اختبار بنفس المعيار.</p>
<h2 id="لماذا-trun">لماذا <code>t.Run</code>؟</h2>
<p>كل حالة داخل <code>t.Run</code> تظهر باسمها في التقرير. حين يفشل اختبار واحد من عشرة، يخبرك الاسم أيّها بلا عدّ أسطر. وهذا ما يجعل مجموعة اختبارات كبيرة قابلة للقراءة.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=wdoIff5GjFc&amp;t=626s">فيديو الفصل: اختبار إنشاء المهمة</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/tutorial/database-access">توثيق Go: الوصول إلى قواعد البيانات</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Todo repository integration tests» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,i={book:t,chapter:e,chapterTitle:s,slug:o,title:r,headings:a,html:n};export{t as book,e as chapter,s as chapterTitle,i as default,a as headings,n as html,o as slug,r as title};
