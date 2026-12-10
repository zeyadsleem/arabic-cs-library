const s="kinney",n="self-testing-ai-agents",t="وكلاء ذكاء اصطناعي يختبرون أنفسهم",a="test-step-tags-annotations",e="test.step والوسوم والتعليقات التوضيحية",l=[{depth:2,id:"teststep-is-documentation-your-tools-read-صيغة-توثيق-تقرأها-أدواتك",text:"test.step is documentation your tools read (صيغة توثيق تقرأها أدواتك)"},{depth:2,id:"tags-are-how-you-cut-a-suite-by-intent-الوسوم-هي-كيف-تقطع-مجموعة-اختبارات-حسب-القصد",text:"Tags are how you cut a suite by intent (الوسوم هي كيف تقطع مجموعة اختبارات حسب القصد)"},{depth:2,id:"annotations-link-tests-to-issues-not-to-comments-inside-the-test-التعليقات-التوضيحية-لربط-الاختبارات-بالمشكلات-لا-للتعليقات-داخل-الاختبار",text:"Annotations link tests to issues, not to comments inside the test (التعليقات التوضيحية لربط الاختبارات بالمشكلات، لا للتعليقات داخل الاختبار)"},{depth:2,id:"skipping-a-step-is-not-skipping-a-test-تخطي-خطوة-ليس-مثل-تخطي-اختبار",text:"Skipping a step is not skipping a test (تخطّي خطوة ليس مثل تخطّي اختبار)"},{depth:2,id:"expectsoft-is-the-companion-of-teststep-رفيق-teststep",text:"expect.soft is the companion of test.step (رفيق test.step)"},{depth:2,id:"how-the-agent-uses-this-كيف-يستخدم-الوكيل-هذا",text:"How the agent uses this (كيف يستخدم الوكيل هذا)"},{depth:2,id:"the-agent-rules-قواعد-الوكيل",text:"The agent rules (قواعد الوكيل)"},{depth:2,id:"the-thing-to-remember-الشيء-الذي-يجب-تذكره",text:"The thing to remember (الشيء الذي يجب تذكّره)"},{depth:2,id:"additional-reading-قراءات-إضافية",text:"Additional reading (قراءات إضافية)"}],p=`<p>الاختبار الفاشل الذي يقول <code>Error: expected 5, got 0</code> هو تقرير خطأ كتبه شخص لا يريد أن يكون مفيدًا. يخبرك بما حدث من خطأ، ولا يخبرك بشيء عن أين حدث، ولا لماذا، ولا في أي ظروف. كان الاختبار الفاشل <em>هناك تمامًا</em>، يشاهد كل شيء يحدث، وكل ما استطاع أن يقوله هو «expected 5, got 0».</p>
<p><code>test.step</code> هو الطريقة التي تكتب بها اختبارات فاشلة تُقرأ كتقارير حوادث. والـ tags هي الطريقة التي تقطع بها مجموعة اختبارات حسب <em>القصد</em> بدلًا من الملف. أما <strong>annotations (التعليقات التوضيحية)</strong> فهي الطريقة التي تربط بها اختبارًا بالمشكلة التي جعلته يوجد. لا شيء من هذه الأشياء يغيّر سلوك الاختبار — إنها تغيّر ما يقوله الاختبار عندما يفشل، وفي عالم يقرأ فيه وكيل ملفّ الفشل ليقرر ما يجب إصلاحه، فإن ذلك الفارق هو كل شيء.</p>
<h2 id="teststep-is-documentation-your-tools-read-صيغة-توثيق-تقرأها-أدواتك"><bdi><code>test.step</code> is documentation your tools read </bdi>(صيغة توثيق تقرأها أدواتك)</h2>
<p>لفّ مجموعة من الإجراءات داخل <code>test.step(label, fn)</code>، فتصبح تلك المجموعة قسمًا قابلًا للطي في عارض التتبع، وسطرًا في مُخبر <code>list</code>، وحقلًا في تقرير HTML. وتصبح أيضًا جزءًا من رسالة الخطأ عندما يفشل الاختبار. التسمية التي تكتبها هي التسمية التي يقرأها الوكيل.</p>
<p>إليك اختبار تقييم الكتاب مع الخطوات وبدونها، لترى كيف يبدو الفشل.</p>
<p>بدون خطوات:</p>
<pre><code class="language-typescript"><span class="hljs-title function_">test</span>(<span class="hljs-string">&#x27;user can rate Station Eleven&#x27;</span>, <span class="hljs-title function_">async</span> ({ page, request }) =&gt; {
  <span class="hljs-keyword">await</span> page.<span class="hljs-title function_">goto</span>(<span class="hljs-string">&#x27;/shelf&#x27;</span>);
  <span class="hljs-keyword">const</span> stationEleven = page.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;article&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-regexp">/Station Eleven/</span> });
  <span class="hljs-keyword">await</span> stationEleven.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;button&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;Rate this book&#x27;</span> }).<span class="hljs-title function_">click</span>();
  <span class="hljs-keyword">const</span> dialog = page.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;dialog&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-regexp">/Rate Station Eleven/</span> });
  <span class="hljs-keyword">await</span> dialog.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;radio&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;4 stars&#x27;</span> }).<span class="hljs-title function_">check</span>();
  <span class="hljs-keyword">await</span> dialog.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;button&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;Save rating&#x27;</span> }).<span class="hljs-title function_">click</span>();
  <span class="hljs-keyword">await</span> <span class="hljs-title function_">expect</span>(stationEleven.<span class="hljs-title function_">getByText</span>(<span class="hljs-string">&#x27;Rated: 4/5&#x27;</span>)).<span class="hljs-title function_">toBeVisible</span>();
});
</code></pre>
<p>عندما يفشل ذلك، تكون رسالة الخطأ تتبّعًا مكدّسًا يشير إلى السطر الذي انفجر فيه <code>expect</code>. وعلى الوكيل الذي يقرأ ملفّ الفشل أن يعمل بالعكس: الاختبار اسمه «user can rate Station Eleven»، والتأكيد الفاشل على <code>Rated: 4/5</code>، إذن <em>شيء ما</em> في السلسلة من الانتقال إلى النقر إلى الإرسال إلى الحفظ قد انكسر. حظًا سعيدًا.</p>
<p>مع الخطوات:</p>
<pre><code class="language-typescript"><span class="hljs-title function_">test</span>(<span class="hljs-string">&#x27;user can rate Station Eleven&#x27;</span>, <span class="hljs-title function_">async</span> ({ page, request }) =&gt; {
  <span class="hljs-keyword">await</span> test.<span class="hljs-title function_">step</span>(<span class="hljs-string">&#x27;open the shelf&#x27;</span>, <span class="hljs-title function_">async</span> () =&gt; {
    <span class="hljs-keyword">await</span> page.<span class="hljs-title function_">goto</span>(<span class="hljs-string">&#x27;/shelf&#x27;</span>);
  });

  <span class="hljs-keyword">await</span> test.<span class="hljs-title function_">step</span>(<span class="hljs-string">&#x27;open the rate-book dialog for Station Eleven&#x27;</span>, <span class="hljs-title function_">async</span> () =&gt; {
    <span class="hljs-keyword">const</span> stationEleven = page.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;article&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-regexp">/Station Eleven/</span> });
    <span class="hljs-keyword">await</span> stationEleven.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;button&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;Rate this book&#x27;</span> }).<span class="hljs-title function_">click</span>();
  });

  <span class="hljs-keyword">await</span> test.<span class="hljs-title function_">step</span>(<span class="hljs-string">&#x27;submit 4 stars&#x27;</span>, <span class="hljs-title function_">async</span> () =&gt; {
    <span class="hljs-keyword">const</span> dialog = page.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;dialog&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-regexp">/Rate Station Eleven/</span> });
    <span class="hljs-keyword">await</span> dialog.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;radio&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;4 stars&#x27;</span> }).<span class="hljs-title function_">check</span>();
    <span class="hljs-keyword">await</span> dialog.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;button&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;Save rating&#x27;</span> }).<span class="hljs-title function_">click</span>();
  });

  <span class="hljs-keyword">await</span> test.<span class="hljs-title function_">step</span>(<span class="hljs-string">&#x27;verify the rating persists on the shelf&#x27;</span>, <span class="hljs-title function_">async</span> () =&gt; {
    <span class="hljs-keyword">const</span> stationEleven = page.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;article&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-regexp">/Station Eleven/</span> });
    <span class="hljs-keyword">await</span> <span class="hljs-title function_">expect</span>(stationEleven.<span class="hljs-title function_">getByText</span>(<span class="hljs-string">&#x27;Rated: 4/5&#x27;</span>)).<span class="hljs-title function_">toBeVisible</span>();
  });
});
</code></pre>
<p>الآن يقول الفشل <code>Error in step: verify the rating persists on the shelf — expected &quot;Rated: 4/5&quot; to be visible</code>. والوكيل الذي يقرأ ملفّ الفشل يعرف بالضبط أي مرحلة فشلت. ويعرض عارض التتبع الخطوات كأقسام قابلة للطي. ويسرد تقرير HTML هذه الخطوات كأقسام فرعية تحت الاختبار. ويُصدر مُخبر JSON هذه الخطوات كبيانات مُهيكلة يستطيع مُلخِّص ملفّ الفشل تحليلها.</p>
<blockquote>
<p><strong>الخطوات تتداخل</strong></p>
<p>يمكنك استدعاء <code>test.step</code> داخل <code>test.step</code> آخر، ويظهر التداخل في جميع التقارير. استخدم ذلك باعتدال — مستويان من العمق هما السقف المناسب عادةً. إن احتجت ثلاثة مستويات، فالاختبار على الأرجح يفعل أكثر مما ينبغي.</p>
</blockquote>
<p>القاعدة الإرشادية التي أستخدمها: كل إجراء مستخدم على المستوى الأعلى يحصل على <strong>step (الخطوة)</strong>. الانتقال، والنقر خلال تدفّق، وتأكيد النتيجة. أربع خطوات لاختبار من أربعة فصول. لا step لكل سطر.</p>
<p>هناك بعض خيارات الـ step الأقل شهرة المتاحة من <a href="https://playwright.dev/docs/api/class-test">واجهة Test API</a> والتي تستحق الاستخدام بمجرد أن تصبح مجموعة الاختبارات جدية:</p>
<ul>
<li><code>box: true</code> يجعل الإخفاقات تشير إلى موضع استدعاء الـ step بدلًا من سطر أعمق داخل الدالة المُرجعة</li>
<li><code>timeout</code> يُطبَّق على تلك الـ step فقط</li>
<li><code>location</code> يتيح لك التحكم في كيفية ظهور الـ step في التقارير</li>
<li><code>test.step(...)</code> يعيد قيمة الدالة المُرجعة، فيمكن للدوال المساعدة استخدامه كحد تجريد حقيقي</li>
</ul>
<pre><code class="language-typescript"><span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">login</span>(<span class="hljs-params"><span class="hljs-attr">page</span>: <span class="hljs-title class_">Page</span></span>) {
  <span class="hljs-keyword">return</span> test.<span class="hljs-title function_">step</span>(
    <span class="hljs-string">&#x27;login&#x27;</span>,
    <span class="hljs-title function_">async</span> () =&gt; {
      <span class="hljs-keyword">await</span> page.<span class="hljs-title function_">getByLabel</span>(<span class="hljs-string">&#x27;Email&#x27;</span>).<span class="hljs-title function_">fill</span>(<span class="hljs-string">&#x27;steve@example.com&#x27;</span>);
      <span class="hljs-keyword">await</span> page.<span class="hljs-title function_">getByLabel</span>(<span class="hljs-string">&#x27;Password&#x27;</span>).<span class="hljs-title function_">fill</span>(process.<span class="hljs-property">env</span>.<span class="hljs-property">PW_PASSWORD</span>!);
      <span class="hljs-keyword">await</span> page.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;button&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;Sign in&#x27;</span> }).<span class="hljs-title function_">click</span>();
    },
    { <span class="hljs-attr">box</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">timeout</span>: <span class="hljs-number">15_000</span> },
  );
}
</code></pre>
<p>هذا ليس «تجميعًا جميلًا للتقارير». هذه بنية اختبار ذات بيئة فشل أفضل.</p>
<h2 id="tags-are-how-you-cut-a-suite-by-intent-الوسوم-هي-كيف-تقطع-مجموعة-اختبارات-حسب-القصد"><bdi>Tags are how you cut a suite by intent </bdi>(الوسوم هي كيف تقطع مجموعة اختبارات حسب القصد)</h2>
<p>كل استدعاء <code>test()</code> يمكن أن يأخذ خيار <code>tag</code>:</p>
<pre><code class="language-typescript"><span class="hljs-title function_">test</span>(<span class="hljs-string">&#x27;user can rate Station Eleven&#x27;</span>, { <span class="hljs-attr">tag</span>: [<span class="hljs-string">&#x27;@critical&#x27;</span>, <span class="hljs-string">&#x27;@authenticated&#x27;</span>] }, <span class="hljs-title function_">async</span> ({ page }) =&gt; {
  <span class="hljs-comment">// ...</span>
});
</code></pre>
<p>اجمعه مع <code>--grep @critical</code> لتشغيل المجموعة الموسومة وحدها:</p>
<pre><code class="language-bash">npx playwright <span class="hljs-built_in">test</span> --grep @critical
</code></pre>
<p>هكذا توزّع مجموعة الاختبارات حسب <em>الغرض</em> بدلًا من الملف. <code>@critical</code> هي الحفنة القليلة من الاختبارات التي ستشغّلها على كل طلب سحب؛ و<code>@slow</code> هي الاختبارات المكلفة التي تؤجلها إلى التشغيل الليلي؛ و<code>@flaky-quarantine</code> هي التي لست مستعدًا لحذفها لكنها لا ينبغي أن تعطّل خط الأنابيب. لا شيء من ذلك يتوافق بنظافة مع حدود الملفات، لأن تعريف «حرج» يتغيّر بتغيّر المنتج.</p>
<blockquote>
<p><strong>لا تستخدم <code>@smoke</code> في Shelf</strong></p>
<p>احتفظ بـ <code>@smoke</code> لمجموعات الاختبار السريعة على مستوى الملف أو المشروع إن أضفتها لاحقًا في الدورة. وإن بدأت أيضًا بوسم الاختبارات العادية بـ <code>@smoke</code>، فستنتهي بتعريفين متنافسين للكلمة نفسها. مفردات الـ tags المعتمدة في هذه الدورة هي <code>@critical</code> و<code>@slow</code> و<code>@flaky-quarantine</code>. أما <code>@smoke</code> فيبقى خارج نظام الـ tags.</p>
</blockquote>
<p>الـ tags بيانات وصفية تكميلية، وليست مصدر الحقيقة. بنية الملفات والمشاريع هي المكان الذي تقرر فيه <em>أي</em> الاختبارات تعمل؛ أما الـ tags فهي كيفية تقرير أي مجموعة فرعية من <em>تلك</em> الاختبارات تشغّلها الآن.</p>
<h2 id="annotations-link-tests-to-issues-not-to-comments-inside-the-test-التعليقات-التوضيحية-لربط-الاختبارات-بالمشكلات-لا-للتعليقات-داخل-الاختبار"><bdi>Annotations link tests to issues, not to comments inside the test </bdi>(التعليقات التوضيحية لربط الاختبارات بالمشكلات، لا للتعليقات داخل الاختبار)</h2>
<pre><code class="language-typescript"><span class="hljs-title function_">test</span>(<span class="hljs-string">&#x27;search handles the empty-results case&#x27;</span>, <span class="hljs-title function_">async</span> ({ page }) =&gt; {
  test.<span class="hljs-title function_">info</span>().<span class="hljs-property">annotations</span>.<span class="hljs-title function_">push</span>({
    <span class="hljs-attr">type</span>: <span class="hljs-string">&#x27;issue&#x27;</span>,
    <span class="hljs-attr">description</span>: <span class="hljs-string">&#x27;https://github.com/stevekinney/shelf-life/issues/TBD&#x27;</span>,
  });
  <span class="hljs-comment">// ...</span>
});
</code></pre>
<p>تظهر الـ annotations في تقرير HTML وفي مخرجات مُخبر JSON. استخدمها من أجل:</p>
<ul>
<li>ربط اختبار بالمشكلة التي كُتب من أجلها.</li>
<li>ربط اختبار بالحادثة التي ارتدّ بسببها.</li>
<li>وسم اختبار بأنه متقلب معروف مع إشارة إلى نقاش الحجر الصحي.</li>
<li>تسجيل افتراضات البيئة (<code>{ type: 'requires', description: 'DATABASE_URL points at a disposable test database' }</code>).</li>
</ul>
<p>لا تستخدم الـ annotations بديلًا عن التعليقات النصية. فهي بيانات مُهيكلة موجهة للأدوات، لا نثرًا موجهًا للقارئ التالي. التعليق فوق الاختبار أوضح من تعليق توضيحي يقول «هذا يختبر حالة النتائج الفارغة».</p>
<h2 id="skipping-a-step-is-not-skipping-a-test-تخطي-خطوة-ليس-مثل-تخطي-اختبار"><bdi>Skipping a step is not skipping a test </bdi>(تخطّي خطوة ليس مثل تخطّي اختبار)</h2>
<p>هناك دالة مساعدة <code>test.step.skip()</code>، لكن الوثائق تدفعك نحو <code>testStepInfo.skip()</code> حين تكون بالفعل داخل step وتحتاج إلى الانسحاب من <em>تلك</em> الوحدة من العمل. والفرق مهم لأن «تخطّي الاختبار بأكمله» و«تخطّي هذه الـ step لأن البيئة لا تدعمها» ليسا القصة نفسها في التقرير.</p>
<h2 id="expectsoft-is-the-companion-of-teststep-رفيق-teststep"><bdi><code>expect.soft</code> is the companion of <code>test.step</code> </bdi>(رفيق <code>test.step</code>)</h2>
<p>أداة أخرى، وهي التي تقترن بالخطوات لتحويل اختبار فاشل إلى تقرير فشل مفيد. <code>expect.soft(value).toBe(...)</code> يفعل كل ما يفعله <code>expect</code> <em>عدا</em> التوقف عند أول إخفاق. يظل الاختبار فاشلًا في النهاية، لكن يُبلَّغ عن كل تأكيد ناعم لم ينجح، لا عن الأول وحده.</p>
<pre><code class="language-typescript"><span class="hljs-keyword">await</span> test.<span class="hljs-title function_">step</span>(<span class="hljs-string">&#x27;verify all four result fields render&#x27;</span>, <span class="hljs-title function_">async</span> () =&gt; {
  <span class="hljs-keyword">const</span> result = page.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;article&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-regexp">/Piranesi/</span> });
  <span class="hljs-keyword">await</span> expect.<span class="hljs-title function_">soft</span>(result.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;heading&#x27;</span>)).<span class="hljs-title function_">toHaveText</span>(<span class="hljs-string">&#x27;Piranesi&#x27;</span>);
  <span class="hljs-keyword">await</span> expect.<span class="hljs-title function_">soft</span>(result.<span class="hljs-title function_">getByText</span>(<span class="hljs-string">&#x27;Susanna Clarke&#x27;</span>)).<span class="hljs-title function_">toBeVisible</span>();
  <span class="hljs-keyword">await</span> expect.<span class="hljs-title function_">soft</span>(result.<span class="hljs-title function_">getByText</span>(<span class="hljs-regexp">/house of infinite halls/</span>)).<span class="hljs-title function_">toBeVisible</span>();
  <span class="hljs-keyword">await</span> expect.<span class="hljs-title function_">soft</span>(result.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;button&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;Add to shelf&#x27;</span> })).<span class="hljs-title function_">toBeVisible</span>();
});
</code></pre>
<p>إن كان العنوان خاطئًا، والمؤلف مفقودًا، والزر بلا تسمية، فستظهر <em>الإخفاقات الثلاثة</em> كلها في التقرير. أما <code>expect</code> العادي فسيتوقف عند العنوان، ولن تعرف بالاثنين الآخرين حتى التشغيل التالي.</p>
<p>استخدم التأكيدات الناعمة عندما تتحقق الـ step من قائمة أشياء <em>ينبغي أن تكون كلها</em> صحيحة بعد إجراء. ولا تستخدمها للشروط المسبقة — فأنت تريد أن تفشل تلك بسرعة.</p>
<h2 id="how-the-agent-uses-this-كيف-يستخدم-الوكيل-هذا"><bdi>How the agent uses this </bdi>(كيف يستخدم الوكيل هذا)</h2>
<p>الوكيل الذي يقرأ <a href="https://stevekinney.com/courses/self-testing-ai-agents/failure-dossiers-what-agents-actually-need-from-a-red-build">ملفّ الفشل</a> يحصل على <code>Step: verify the rating persists on the shelf — expected &quot;Rated: 4/5&quot; to be visible</code> بدلًا من تتبّع مكدّس في اختبار بلا اسم. ذلك السطر هو الفرق بين أن يقضي الوكيل أول تسعين ثانية له في <em>معرفة ما كان الاختبار يحاول فعله</em> وأن يقضيها في <em>معرفة سبب فشل الاختبار</em>. <code>test.step</code> يقع في المنبع من كل ملفّ فشل يُقرأ بوضوح.</p>
<p>بمجرد أن تضيف مُلخِّص ملفّ الفشل، فإنه يقرأ الخطوات من مخرجات مُخبر JSON في Playwright. لا شيء آخر يحتاج إلى تغيير — بمجرد أن يحتوي ملف الاختبار على خطوات، يصبح ملفّ الفشل يحتوي عليها أيضًا.</p>
<p>في مسار الدورة الحالي، التمارين العملية الملموسة هي <code>tests/rate-book.spec.ts</code> (أنشأها سابقًا <a href="https://stevekinney.com/courses/self-testing-ai-agents/lab-harden-the-flaky-rate-book-test">مختبر تحصين اختبار تقييم الكتاب المتقلب</a>، ولم تُشحن في المشروع الأولي) و<code>tests/smoke.spec.ts</code>. وكيفما تعزل شريحة التمرين للمختبر، فبمجرد أن تصبح تسميات الخطوات والـ tags مستقرة فإنها تنتمي إلى حلقة <code>npm run test</code> العادية مع بقية مجموعة الاختبارات.</p>
<h2 id="the-agent-rules-قواعد-الوكيل"><bdi>The agent rules </bdi>(قواعد الوكيل)</h2>
<pre><code class="language-markdown"><span class="hljs-section">## test.step, tags, annotations</span>

<span class="hljs-bullet">-</span> Every top-level user action in a test gets a <span class="hljs-code">\`test.step(&#x27;...&#x27;, async () =&gt; { ... })\`</span> wrapper with a human-readable label.
<span class="hljs-bullet">-</span> Tag every test with at least one of <span class="hljs-code">\`@critical\`</span> / <span class="hljs-code">\`@slow\`</span> / <span class="hljs-code">\`@flaky-quarantine\`</span>. Never tag a test <span class="hljs-code">\`@smoke\`</span> in Shelf — reserve that term for any future smoke-only file or project split.
<span class="hljs-bullet">-</span> Use <span class="hljs-code">\`test.info().annotations.push(...)\`</span> to link a test to its issue, incident, or known-flake record. Do not use annotations as a substitute for comments.
<span class="hljs-bullet">-</span> Use <span class="hljs-code">\`expect.soft\`</span> when a single step is verifying a list of things that should all be true. Use plain <span class="hljs-code">\`expect\`</span> for preconditions.
<span class="hljs-bullet">-</span> Use step options on purpose: <span class="hljs-code">\`box: true\`</span> when the step call site is the
  useful failure location, and per-step <span class="hljs-code">\`timeout\`</span> when one phase is slower
  than the rest of the test.
<span class="hljs-bullet">-</span> Use <span class="hljs-code">\`testStepInfo.skip()\`</span> when the decision is &quot;skip this step,&quot; not
  &quot;skip the whole test.&quot;
<span class="hljs-bullet">-</span> Keep <span class="hljs-code">\`test.step\`</span> nesting to two levels deep at most. If you need three, the test is doing too much.
</code></pre>
<h2 id="the-thing-to-remember-الشيء-الذي-يجب-تذكره"><bdi>The thing to remember </bdi>(الشيء الذي يجب تذكّره)</h2>
<p>الاختبار الذي يفشل بـ <code>expected 5, got 0</code> هو اختبار لا يريد مساعدتك. كل شيء في هذا الدرس يدور حول كتابة اختبارات <em>تريد</em> مساعدتك — والأهم من ذلك، اختبارات تريد مساعدة الوكيل الذي يقرأ ملفّ الفشل. الخطوات تسمّي المراحل. والـ tags تقطع مجموعة الاختبارات. والـ annotations تربط بالسياق الخارجي. والتأكيدات الناعمة تجمع كل الإخفاقات بدلًا من التوقف عند الأول. أربع أدوات، كلها إضافية، ولا شيء منها يغيّر ما <em>يفعله</em> اختبارك. إنها تغيّر ما <em>يقوله</em> اختبارك عندما يفشل، وهذه هي اللعبة بأكملها.</p>
<h2 id="additional-reading-قراءات-إضافية"><bdi>Additional reading </bdi>(قراءات إضافية)</h2>
<ul>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/failure-dossiers-what-agents-actually-need-from-a-red-build">ملفات الفشل: ما يحتاجه الوكلاء فعلًا من بناء أحمر</a> — الدرس الذي يسلّم هذا الدرس إليه. بمجرد أن تصبح لاختباراتك خطوات، يقرأ ملفّ الفشل تلك الخطوات تلقائيًا.</li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/reading-a-trace">قراءة تتبّع</a> — يعرض عارض التتبع كتل <code>test.step</code> كأقسام قابلة للطي، وهو أسرع طريقة لتحديد موضع فشل في تدفّق طويل.</li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/playwright-projects">مشاريع Playwright</a> — الدرس الخاص بالتنظيم على مستوى الملف والمشروع، وهو الطبقة التي تقع تحت الـ tags. الـ tags تكمّل المشاريع؛ ولا تحلّ محلها.</li>
</ul>
`,i={book:s,chapter:n,chapterTitle:t,slug:a,title:e,headings:l,html:p};export{s as book,n as chapter,t as chapterTitle,i as default,l as headings,p as html,a as slug,e as title};
