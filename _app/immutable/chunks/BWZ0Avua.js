const t="go-tasker",s="part4",n="الجزء الرابع: الاختبارات التكاملية والنشر والمراقبة",e="remaining-repository-tests",o="اختبار بقية دوال المستودع",a=[{depth:2,id:"التعديل",text:"التعديل"},{depth:2,id:"بقية-الدوال",text:"بقية الدوال"},{depth:2,id:"ما-تتركه-للمتعلم",text:"ما تتركه للمتعلّم"},{depth:2,id:"المراجع",text:"المراجع"}],l=`<h2 id="التعديل">التعديل</h2>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">TestTodoRepository_UpdateTodo</span><span class="hljs-params">(t *testing.T)</span></span> {
	_, testServer, cleanup := testing_pkg.SetupTest(t)
	<span class="hljs-keyword">defer</span> cleanup()

	ctx := context.Background()
	todoRepo := repository.NewTodoRepository(testServer)

	<span class="hljs-comment">// Create test todo</span>
	userID := uuid.New().String()
	testTodo := createTestTodo(t, ctx, todoRepo, userID)

	t.Run(<span class="hljs-string">&quot;update todo title successfully&quot;</span>, <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(t *testing.T)</span></span> {
		newTitle := <span class="hljs-string">&quot;Updated Todo Title&quot;</span>
		payload := &amp;todo.UpdateTodoPayload{
			ID:    testTodo.ID,
			Title: &amp;newTitle,
		}

		result, err := todoRepo.UpdateTodo(ctx, userID, payload)
		require.NoError(t, err)
		require.NotNil(t, result)

		assert.Equal(t, testTodo.ID, result.ID)
		assert.Equal(t, newTitle, result.Title)
		assert.True(t, result.UpdatedAt.After(testTodo.UpdatedAt))
	})

	t.Run(<span class="hljs-string">&quot;update todo status to completed&quot;</span>, <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(t *testing.T)</span></span> {
		status := todo.StatusCompleted
		payload := &amp;todo.UpdateTodoPayload{
			ID:     testTodo.ID,
			Status: &amp;status,
		}

		result, err := todoRepo.UpdateTodo(ctx, userID, payload)
		require.NoError(t, err)
		require.NotNil(t, result)

		assert.Equal(t, todo.StatusCompleted, result.Status)
		assert.NotNil(t, result.CompletedAt)
	})

	t.Run(<span class="hljs-string">&quot;update multiple fields successfully&quot;</span>, <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(t *testing.T)</span></span> {
		newTitle := <span class="hljs-string">&quot;Multi Update Todo&quot;</span>
		newPriority := todo.PriorityLow
		payload := &amp;todo.UpdateTodoPayload{
			ID:       testTodo.ID,
			Title:    &amp;newTitle,
			Priority: &amp;newPriority,
		}

		result, err := todoRepo.UpdateTodo(ctx, userID, payload)
		require.NoError(t, err)
		require.NotNil(t, result)

		assert.Equal(t, newTitle, result.Title)
		assert.Equal(t, newPriority, result.Priority)
	})

	t.Run(<span class="hljs-string">&quot;update with no fields should fail&quot;</span>, <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(t *testing.T)</span></span> {
		payload := &amp;todo.UpdateTodoPayload{
			ID: testTodo.ID,
		}

		result, err := todoRepo.UpdateTodo(ctx, userID, payload)
		assert.Error(t, err)
		assert.Nil(t, result)
		assert.Contains(t, err.Error(), <span class="hljs-string">&quot;no fields to update&quot;</span>)
	})

	t.Run(<span class="hljs-string">&quot;update non-existent todo&quot;</span>, <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(t *testing.T)</span></span> {
		nonExistentID := uuid.New()
		newTitle := <span class="hljs-string">&quot;Non Existent Todo&quot;</span>
		payload := &amp;todo.UpdateTodoPayload{
			ID:    nonExistentID,
			Title: &amp;newTitle,
		}

		result, err := todoRepo.UpdateTodo(ctx, userID, payload)
		assert.Error(t, err)
		assert.Nil(t, result)
	})

	t.Run(<span class="hljs-string">&quot;with canceled context&quot;</span>, <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(t *testing.T)</span></span> {
		canceledCtx, cancel := context.WithCancel(ctx)
		cancel()

		newTitle := <span class="hljs-string">&quot;Canceled Update&quot;</span>
		payload := &amp;todo.UpdateTodoPayload{
			ID:    testTodo.ID,
			Title: &amp;newTitle,
		}

		result, err := todoRepo.UpdateTodo(canceledCtx, userID, payload)
		assert.Error(t, err)
		assert.Nil(t, result)
	})
}
</code></pre>
<p>اختبار التعديل أصعب من اختبار الإنشاء، لأنّ الـ DTO كله مؤشّرات: يجب أن تختبر «أُرسل الحقل» و«لم يُرسل» و«أُرسل فارغًا». ولهذا تُكتب له حالات متعدّدة داخل الدالة نفسها: تعديل حقل واحد، وتعديل عدّة حقول، وتعديل بحِمل فارغ.</p>
<h2 id="بقية-الدوال">بقية الدوال</h2>
<p>على النمط نفسه تُختبر <code>GetTodoByID</code> و<code>GetTodos</code> و<code>DeleteTodo</code> و<code>GetTodoStats</code>. ولكل منها ما يستحقّ حالةً خاصة:</p>
<ul>
<li><strong><code>GetTodos</code></strong>: ترشيح بالحالة والأولوية، وترتيب، وصفحة ثانية، وحالة لا نتائج فيها (قائمة فارغة لا خطأ).</li>
<li><strong><code>DeleteTodo</code></strong>: حذف موجود يعيد <code>nil</code>، وحذف غير موجود يعيد خطأ «غير موجود»، وحذف مهمة مستخدم آخر لا يمسّها.</li>
<li><strong><code>GetTodoStats</code></strong>: مستخدم بلا مهام يعطي أصفارًا لا خطأ.</li>
<li><strong><code>GetTodoByID</code></strong>: مهمة بلا تصنيف ولا تعليقات تعود بمصفوفات فارغة، لا <code>null</code>.</li>
</ul>
<p>هذه الحالات هي ما يفصل اختبارًا يمرّ عن اختبار يحمي. الحالة السعيدة الواحدة تمرّ دائمًا؛ التي تكشف الخطأ هي حالة الحدّ.</p>
<h2 id="ما-تتركه-للمتعلم">ما تتركه للمتعلّم</h2>
<p>المؤلف يكتب اختبارات مستودع المهام ويترك التعليقات والتصنيفات للمشاهد. القصد ليس الإهمال بل التمرين: النمط واحد، وتكراره مرّةً بيدك هو ما يثبّته.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=wdoIff5GjFc&amp;t=1085s">فيديو الفصل: اختبار بقية دوال المستودع</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/tutorial/database-access">توثيق Go: الوصول إلى قواعد البيانات</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Testing remaining repository methods» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,r={book:t,chapter:s,chapterTitle:n,slug:e,title:o,headings:a,html:l};export{t as book,s as chapter,n as chapterTitle,r as default,a as headings,l as html,e as slug,o as title};
