const e="kinney",s="self-testing-ai-agents",t="وكلاء ذكاء اصطناعي يختبرون أنفسهم",n="fixtures-worker-scoped-test-scoped",a="التجهيزات: على مستوى العامل، وعلى مستوى الاختبار، والفخّ بينهما",o=[{depth:2,id:"what-a-fixture-actually-is-ما-هي-التجهيزة-فعلا",text:"What a fixture actually is (ما هي التجهيزة فعلًا)"},{depth:2,id:"teardown-is-the-whole-point-التفكيك-هو-كل-الفكرة",text:"Teardown is the whole point (التفكيك هو كل الفكرة)"},{depth:2,id:"fixture-composition-is-where-it-clicks-تركيب-التجهيزات-هو-حيث-يترسخ-النموذج-الذهني",text:"Fixture composition is where it clicks (تركيب التجهيزات هو حيث يترسّخ النموذج الذهني)"},{depth:2,id:"overriding-built-in-fixtures-تجاوز-التجهيزات-المدمجة",text:"Overriding built-in fixtures (تجاوز التجهيزات المدمجة)"},{depth:2,id:"report-ergonomics-are-part-of-the-design-هندسة-التقارير-جزء-من-تصميم-التجهيزة",text:"Report ergonomics are part of the design (هندسة التقارير جزء من تصميم التجهيزة)"},{depth:2,id:"test-scoped-versus-worker-scoped-محدودة-بالاختبار-مقابل-محدودة-بالعامل",text:"Test-scoped versus worker-scoped (محدودة بالاختبار مقابل محدودة بالعامل)"},{depth:2,id:"when-not-to-fixturize-متى-لا-تجعل-الشيء-تجهيزة",text:"When NOT to fixturize (متى لا تجعل الشيء تجهيزة)"},{depth:2,id:"the-agent-rules-قواعد-الوكيل",text:"The agent rules (قواعد الوكيل)"},{depth:2,id:"the-thing-to-remember-الشيء-الذي-يجب-تذكره",text:"The thing to remember (الشيء الذي يجب تذكّره)"},{depth:2,id:"additional-reading-قراءات-إضافية",text:"Additional reading (قراءات إضافية)"}],i=`<p>أول <code>test.extend</code> تكتبه يبدو كالسحر. خمسة اختبارات تنطوي في توقيع واحد نظيف بلا <code>beforeEach</code>، ويقصر <strong>spec file (ملف المواصفات)</strong>، وتشعر أنك ساحر. والخامس يبدو كقفص. الوكلاء يعشقون <strong>fixtures (التجهيزات)</strong> لأنها تطوي الإعداد، <em>ويعشقونها</em> أيضًا لأن <strong>fixture (التجهيزة)</strong> مكان رائع لإخفاء الحالة. والـ hidden state هي كيف تصبح مجموعات الاختبار بطيئة ومتذبذبة ويستحيل التفكير فيها.</p>
<p>فلنتحدّث إذن عمّا هي الـ fixtures فعلًا، ومتى تلجأ إليها، والخطأين المحددين الذين سيرتكبهما الوكلاء إن لم تضع قضبانًا حول هذا.</p>
<p>مختبر Shelf لهذا الدرس ملموس عن قصد: نقطة البداية في <code>tests/labs/fixtures/fixtures.ts</code>، والمجلد المرجعي <code>tests/labs/fixtures/</code>، وspec file الممارس هو <code>fixtures-lab.spec.ts</code>. ولا تشحن نسخة Shelf الانطلاقية إعدادًا أو سكربتًا مخصصًا للمختبر في هذه الشريحة، لذا يطلب منك المختبر عزله بنفسك بإعداد مؤقت أو أمر ضيق مكافئ. وعمليًا يعني ذلك عادةً نسخ <code>playwright.config.ts</code> الجذري إلى <code>playwright.lab.local.config.ts</code> مؤقت وحذف تجاهل <code>tests/labs/fixtures/**</code> وحده. أبقِ أسماء الملفات هذه في ذهنك وأنت تقرأ بقية الدرس، لأن المختبر يطلب منك إعادة هيكلة الشيء الحقيقي لا اختراع مثال لعبة.</p>
<h2 id="what-a-fixture-actually-is-ما-هي-التجهيزة-فعلا"><bdi>What a fixture actually is </bdi>(ما هي التجهيزة فعلًا)</h2>
<p>كل اختبار Playwright كتبته يومًا يستخدم fixtures أصلًا. <code>page</code> و<code>context</code> و<code>browser</code> و<code>request</code> — ليست متغيرات عامة يمنحك إياها الإطار. إنها <em>fixtures</em>. تفحص Playwright الوسائط التي تفكّكها دالة اختبارك، وتبحث عن تعريفات الـ fixtures المطابقة، وتشغّلها (بترتيب التبعيات، مع <strong>teardown (التفكيك)</strong>)، وتسلّم النتائج لاختبارك. و<code>test.extend</code> هي طريقتك لإضافة تجهيزاتك إلى ذلك النظام.</p>
<pre><code class="language-typescript"><span class="hljs-keyword">import</span> { test <span class="hljs-keyword">as</span> base } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@playwright/test&#x27;</span>;

<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> test = base.<span class="hljs-property">extend</span>&lt;{ <span class="hljs-attr">seededReader</span>: { <span class="hljs-attr">email</span>: <span class="hljs-built_in">string</span> } }&gt;({
  <span class="hljs-attr">seededReader</span>: <span class="hljs-title function_">async</span> ({}, use) =&gt; {
    <span class="hljs-keyword">await</span> <span class="hljs-title function_">use</span>({ <span class="hljs-attr">email</span>: <span class="hljs-string">&#x27;alice@example.com&#x27;</span> });
  },
});
</code></pre>
<p>هذا هو الشكل. تتلقى دالة الـ fixture <em>الـ fixtures الأخرى</em> التي تعتمد عليها (وهذه لا تعتمد على شيء، ومن هنا الـ teardown الفارغ) ونداء <code>use</code>. وأي شيء تمرّره إلى <code>use</code> هو ما يحصل عليه اختبارك حين يطلب <code>seededReader</code>. وكل ما بعد <code>await use(...)</code> هو teardown.</p>
<blockquote>
<p><strong>الـ teardown الفارغ</strong></p>
<p>ستصرخ قاعدة <code>no-empty-pattern</code> في ESLint بشأن <code>async ({}, use) =&gt;</code>. إما أن تعطّلها سطريًا أو تبني الـ fixture لتعتمد على <code>request</code> أو <code>browser</code> على الأقل. فشكل الكائن الفارغ هو صيغة Playwright الاصطلاحية — لا تخترع حلًا بديلًا يخفي حقيقة أنها fixture.</p>
</blockquote>
<h2 id="teardown-is-the-whole-point-التفكيك-هو-كل-الفكرة"><bdi>Teardown is the whole point </bdi>(التفكيك هو كل الفكرة)</h2>
<p>هنا أرى الوكلاء يخطئون في هذا بانتظام. يرون إعداد الـ fixture، ويتركون تفكيكها، فينتهون بحالة تتسرّب إلى الاختبار التالي. فنداء <code>use</code> <em>هو</em> الفاصل بين الإعداد والـ teardown. وكل ما قبل <code>use</code> يعمل قبل الاختبار. وكل ما بعده يعمل بعده.</p>
<pre><code class="language-typescript"><span class="hljs-attr">seededShelf</span>: <span class="hljs-title function_">async</span> ({ request }, use) =&gt; {
  <span class="hljs-keyword">await</span> <span class="hljs-title function_">resetShelfContent</span>();
  <span class="hljs-keyword">await</span> <span class="hljs-title function_">use</span>(request);
  <span class="hljs-keyword">await</span> <span class="hljs-title function_">resetShelfContent</span>(); <span class="hljs-comment">// teardown: leaves the server clean</span>
};
</code></pre>
<p><code>resetShelfContent</code> الثاني هو ما سينساه الوكيل. وهذه هي طريقة الفشل التي تكلفك يومًا: الاختبار التالي يرث أي حالة تركها هذا الاختبار. فيبدو العرَض كتذبذب. والسبب نصف teardown ناقص. والإصلاح أربعة أحرف: كلمة <code>await</code> في سطر لم يكن موجودًا.</p>
<p>ونسخة «الـ await المفقود» أسوأ. فإذا كان الـ teardown موجودًا لكنه غير مُنتظَر، حسبت Playwright أن الـ fixture انتهت ومضت. فيتسابق الـ teardown مع إعداد الاختبار التالي، فتحصل على فساد حالة لا يظهر إلا تحت الحمل. انتظر تفكيكك بـ <code>await</code> دائمًا. دائمًا.</p>
<h2 id="fixture-composition-is-where-it-clicks-تركيب-التجهيزات-هو-حيث-يترسخ-النموذج-الذهني"><bdi>Fixture composition is where it clicks </bdi>(تركيب التجهيزات هو حيث يترسّخ النموذج الذهني)</h2>
<p>تستطيع fixture أن تعتمد على fixture أخرى. هذا كل شيء. هذه هي الميزة. يبدو صغيرًا، وهو أنفع شيء واحد في المنظومة كلها:</p>
<pre><code class="language-typescript"><span class="hljs-attr">authenticatedRequest</span>: <span class="hljs-title function_">async</span> ({ playwright }, use) =&gt; {
  <span class="hljs-keyword">const</span> context = <span class="hljs-keyword">await</span> playwright.<span class="hljs-property">request</span>.<span class="hljs-title function_">newContext</span>({
    <span class="hljs-attr">storageState</span>: <span class="hljs-string">&#x27;playwright/.authentication/user.json&#x27;</span>,
  });
  <span class="hljs-keyword">await</span> <span class="hljs-title function_">use</span>(context);
  <span class="hljs-keyword">await</span> context.<span class="hljs-title function_">dispose</span>();
};
</code></pre>
<p>الآن أي اختبار يطلب <code>authenticatedRequest</code> يحصل على <code>APIRequestContext</code> يحمل أصلًا <strong>session cookie (كوكي جلسة)</strong> القارئ. لم تكن مضطرًا لتسجيل الدخول من جديد. ولم تكن مضطرًا لقراءة ملف <strong>storage state (حالة التخزين)</strong> بنفسك. ركّبت fixture على أخرى، فحصل المستدعي على شيء أعلى مستوى مما تمنحه Playwright جاهزًا.</p>
<p>هذه هي اللحظة التي يترسّخ فيها النموذج الذهني: تجهيزاتك وfixtures Playwright المدمجة لها الشكل نفسه. تستطيع البناء فوقها، و — كما يوضّح القسم التالي — تستطيع حتى استبدالها.</p>
<h2 id="overriding-built-in-fixtures-تجاوز-التجهيزات-المدمجة"><bdi>Overriding built-in fixtures </bdi>(تجاوز التجهيزات المدمجة)</h2>
<p><code>page</code> و<code>context</code> و<code>browser</code> في Playwright هي نفسها fixtures معرّفة في <code>test</code> الأساسي. تستطيع تجاوزها بـ <code>test.extend</code>، فيصبح فجأة كل ما كان صحيحًا في تجهيزاتك المخصصة صحيحًا في fixtures الإطار.</p>
<p>نسخة Shelf المكتملة بملفات تشخيص الفشل تفعل هذا بالضبط. فبعد مختبر ملفات التشخيص، سيتجاوز <code>tests/fixtures.ts</code> لديك <code>page</code> ليمرّر أخطاء وحدة تحكّم المتصفح وطلبات الشبكة الفاشلة إلى stderr، فتظهر في مبلّغ <code>list</code>، وتقرير HTML، وملف تشخيص JSON:</p>
<pre><code class="language-typescript"><span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> test = base.<span class="hljs-title function_">extend</span>({
  <span class="hljs-attr">page</span>: <span class="hljs-title function_">async</span> ({ page }, use) =&gt; {
    page.<span class="hljs-title function_">on</span>(<span class="hljs-string">&#x27;console&#x27;</span>, <span class="hljs-function">(<span class="hljs-params">message</span>) =&gt;</span> {
      <span class="hljs-keyword">if</span> (message.<span class="hljs-title function_">type</span>() === <span class="hljs-string">&#x27;error&#x27;</span>) {
        <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">error</span>(<span class="hljs-string">\`[browser error] <span class="hljs-subst">\${message.text()}</span>\`</span>);
      }
    });
    <span class="hljs-keyword">await</span> <span class="hljs-title function_">use</span>(page);
  },
});
</code></pre>
<p>لاحظ الشكل. <code>page: async ({ page }, use)</code> — الـ fixture <em>مسماة</em> <code>page</code> و<em>تعتمد على</em> <code>page</code>. ذلك الـ <code>page</code> الثاني هو المدمج. فالـ fixture تغلّف المدمج وتسلّم نسخة مزخرفة للاختبار. وكل مواصفة تستورد <code>test</code> من هذا الملف تحصل على تمرير أخطاء وحدة التحكّم مجانًا. لا دالة غلاف. لا <code>beforeEach</code>. لا شرح في وصف الـ PR.</p>
<p>وإعادة التأطير التي أريدك أن تستوعبها: حين تجد نفسك تكتب دالة مساعدة تغلّف <code>page</code>، توقف. لا تحتاج إلى غلاف. تحتاج إلى تجاوز.</p>
<h2 id="report-ergonomics-are-part-of-the-design-هندسة-التقارير-جزء-من-تصميم-التجهيزة"><bdi>Report ergonomics are part of the design </bdi>(هندسة التقارير جزء من تصميم التجهيزة)</h2>
<p>لا تشكّل الـ fixtures بيئة الاختبار وحدها. بل تشكّل أيضًا التقرير الذي يقرأه الوكيل لاحقًا.</p>
<p>تمنحك <a href="https://playwright.dev/docs/test-fixtures">وثائق الـ fixtures</a> بضع أدوات تحكّم أنفع مما تبدو:</p>
<ul>
<li><code>box: true</code> يخفي fixtures المساعدة المزعجة من التقرير</li>
<li><code>box: 'self'</code> يخفي fixture الغلاف مع إبقاء خطواتها الداخلية ظاهرة</li>
<li><code>title</code> يمنح الـ fixture اسمًا بشريًا مفيدًا في الأخطاء والتقارير</li>
</ul>
<p>وهذا يعني أن fixture بنية تحتية قليلة الإشارة يمكن أن تبقى بعيدًا عن الطريق، بينما fixture عالية الإشارة تعرّف نفسها بوضوح بدلًا من الظهور كعصيدة إعداد مجهولة.</p>
<h2 id="test-scoped-versus-worker-scoped-محدودة-بالاختبار-مقابل-محدودة-بالعامل"><bdi>Test-scoped versus worker-scoped </bdi>(محدودة بالاختبار مقابل محدودة بالعامل)</h2>
<blockquote>
<p><strong>قاعدة من سطر واحد</strong></p>
<p>اجعل الـ fixture <strong>worker-scoped (محدودة بالعامل)</strong> فقط حين تكون البيانات <em>للقراءة فقط</em> و<em>مكلفة</em> معًا. وإلا فtest-scoped.</p>
</blockquote>
<p>الـ fixtures test-scoped افتراضيًا: تعمل جديدة لكل اختبار وتتفكك بعده. وتتيح لك Playwright أيضًا تحديد نطاق الـ fixture بالعامل، أي أنها تعمل مرة واحدة لكل عامل وتُشارك بين كل اختبار ينفّذه ذلك العامل. والصيغة هي مجموعة:</p>
<pre><code class="language-typescript"><span class="hljs-attr">constantsFromEnv</span>: [
  <span class="hljs-title function_">async</span> ({}, use) =&gt; {
    <span class="hljs-keyword">const</span> data = <span class="hljs-keyword">await</span> <span class="hljs-title function_">loadExpensiveReadOnlyThing</span>();
    <span class="hljs-keyword">await</span> <span class="hljs-title function_">use</span>(data);
  },
  { <span class="hljs-attr">scope</span>: <span class="hljs-string">&#x27;worker&#x27;</span> },
];
</code></pre>
<p>الفخّ: أي شيء قابل للتغيير يصبح تسرّب حالة حين ترفعه إلى <strong>worker scope (نطاق العامل)</strong>. فfixture «الرف المزروع» التي تعدّل قاعدة البيانات أسوأ مرشح ممكن، لأن كل اختبار في ذلك العامل يرى الحالة المعدّلة نفسها. فينجح الاختبار الأول، ويفشل الثاني لأن الأول أضاف كتابًا، وتقضي ساعة تحاول معرفة لماذا لا يصلح <code>test.describe.configure({ mode: 'serial' })</code> لذلك. (لن يصلح. فنطاق الـ fixture هو المشكلة.)</p>
<p>سيمدّ الوكلاء أيديهم إلى worker scope لجعل المجموعة أسرع. لا تدعهم يفعلون ذلك دون تبرير من سطر واحد: هل البيانات للقراءة فقط، وهل هي مكلفة بما يكفي لتستحق النطاق المشترك؟ إذا كان أي الجوابين لا، فهي test-scoped.</p>
<h2 id="when-not-to-fixturize-متى-لا-تجعل-الشيء-تجهيزة"><bdi>When NOT to fixturize </bdi>(متى <em>لا</em> تجعل الشيء تجهيزة)</h2>
<p>إذا كانت مساعدة تُستخدم في اختبار واحد، فهي دالة مساعدة، لا fixture. فالـ fixtures تستحق تعقيدها بأنها تُشارك بين الاختبارات وبأنها تملك الـ teardown. والسطر الواحد الذي ينشئ ثابتًا ليس fixture. والدالة التي تستوردها في مواصفة واحدة ليست fixture. فاحتفال <code>test.extend</code> موجود للحالات التي يكون فيها <em>ذلك</em> الاحتفال أرخص من البديل.</p>
<p>والنمط المضاد المحدد الذي أراه أكثر من غيره: يكتب وكيل «fixture» لا تفعل شيئًا سوى نداء <code>page.goto('/shelf')</code> وتأكيد عنوان. تلك ليست fixture. ذلك سطر شيفرة. احذفه، وضع الملاحة مباشرة في الاختبار، فيتقلّص ملف تجهيزاتك بالثلث.</p>
<h2 id="the-agent-rules-قواعد-الوكيل"><bdi>The agent rules </bdi>(قواعد الوكيل)</h2>
<pre><code class="language-markdown"><span class="hljs-section">## Playwright fixtures</span>

<span class="hljs-bullet">-</span> Name fixtures after what they <span class="hljs-emphasis">_provide_</span>, not what they <span class="hljs-emphasis">_do_</span> (<span class="hljs-code">\`seededReader\`</span>, not <span class="hljs-code">\`setupUser\`</span>).
<span class="hljs-bullet">-</span> Every fixture that mutates state has a teardown half after <span class="hljs-code">\`await use(...)\`</span>, and the teardown is awaited.
<span class="hljs-bullet">-</span> Worker-scope a fixture only when the data is read-only AND expensive enough to justify sharing it. Add a one-line comment justifying the choice.
<span class="hljs-bullet">-</span> If a &quot;fixture&quot; is used in exactly one test, it&#x27;s a helper function. Move it out of the fixtures file.
<span class="hljs-bullet">-</span> Override Playwright&#x27;s built-in <span class="hljs-code">\`page\`</span>/<span class="hljs-code">\`context\`</span>/<span class="hljs-code">\`browser\`</span> with <span class="hljs-code">\`test.extend\`</span> when the wrapper would otherwise be a helper. Don&#x27;t reinvent a wrapper when an override already exists.
<span class="hljs-bullet">-</span> Use fixture report ergonomics on purpose: hide noisy fixtures with
  <span class="hljs-code">\`box\`</span>, use <span class="hljs-code">\`box: &#x27;self&#x27;\`</span> when only the wrapper is noise, and give
  important fixtures a human <span class="hljs-code">\`title\`</span>.
</code></pre>
<h2 id="the-thing-to-remember-الشيء-الذي-يجب-تذكره"><bdi>The thing to remember </bdi>(الشيء الذي يجب تذكّره)</h2>
<p>الـ fixture كائن مع teardown. الشكل سهل؛ والانضباط صعب. فإذا كتبت fixture واحدة نسيت نصفها الثاني، فالثمن اختبار متذبذب بعد ست ساعات. وإذا كتبت fixture واحدة وتركتها worker-scoped على حالة قابلة للتغيير، فالثمن ظهيرة اليوم التالي بأكملها. والقضبان أعلاه موجودة لأنني دفعت الفاتورتين.</p>
<h2 id="additional-reading-قراءات-إضافية"><bdi>Additional reading </bdi>(قراءات إضافية)</h2>
<ul>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/the-waiting-story">حكاية الانتظار</a> — حيث يُثمر انضباط الـ teardown في هذا الدرس، لأن fixture «ازرع ثم أعد الضبط» هي النسخة <em>الصحيحة</em> من «انتظر حتى يصبح التطبيق جاهزًا».</li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/deterministic-state-and-test-isolation">الحالة الحتمية وعزل الاختبار</a> — الدرس الذي قدّم <code>resetShelfContent</code> و<code>seedFreshDatabase</code>، وهما المساعدتان التي تركّب عليهما معظم هذه الـ fixtures.</li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/api-and-ui-hybrid-tests">اختبارات API وUI الهجينة</a> — الدرس الذي تظهر فيه fixture <code>request</code> أول مرة كـ«شيء تستطيع نداءه في اختبار»، قبل أن يطلب منك هذا الدرس تركيبها.</li>
</ul>
`,r={book:e,chapter:s,chapterTitle:t,slug:n,title:a,headings:o,html:i};export{e as book,s as chapter,t as chapterTitle,r as default,o as headings,i as html,n as slug,a as title};
