const e="kinney",o="self-testing-ai-agents",t="وكلاء ذكاء اصطناعي يختبرون أنفسهم",n="playwright-codegen",s="مولّد الشيفرة في Playwright (Codegen)",i=[{depth:2,id:"launching-codegen-تشغيل-مولد-الشيفرة",text:"Launching codegen (تشغيل مولّد الشيفرة)"},{depth:2,id:"the-recording-workflow-سير-عمل-التسجيل",text:"The recording workflow (سير عمل التسجيل)"},{depth:2,id:"what-codegen-gets-right-ما-يصيبه-مولد-الشيفرة-صوابا",text:"What codegen gets right (ما يصيبه مولّد الشيفرة صوابًا)"},{depth:2,id:"what-codegen-gets-wrong-ما-يخطئ-فيه-مولد-الشيفرة",text:"What codegen gets wrong (ما يخطئ فيه مولّد الشيفرة)"},{depth:2,id:"the-recommended-workflow-سير-العمل-الموصى-به",text:"The recommended workflow (سير العمل الموصى به)"},{depth:2,id:"repair-locators-before-they-fossilize-أصلح-المحددات-قبل-أن-تتحجر",text:"Repair locators before they fossilize (أصلح المحدّدات قبل أن تتحجّر)"},{depth:2,id:"generating-locators-without-recording-توليد-المحددات-دون-تسجيل",text:"Generating locators without recording (توليد المحدّدات دون تسجيل)"},{depth:2,id:"authenticated-flows-التدفقات-الموثقة",text:"Authenticated flows (التدفقات الموثَّقة)"},{depth:2,id:"emulation-المحاكاة",text:"Emulation (المحاكاة)"},{depth:2,id:"codegen-vs-writing-from-scratch-متى-تستخدم-مولد-الشيفرة-ومتى-تكتب-من-الصفر",text:"Codegen vs writing from scratch (متى تستخدم مولّد الشيفرة ومتى تكتب من الصفر)"},{depth:2,id:"remember-this-الشيء-الوحيد-الذي-يجب-تذكره",text:"Remember this (الشيء الوحيد الذي يجب تذكّره)"},{depth:2,id:"additional-reading-قراءات-إضافية",text:"Additional reading (قراءات إضافية)"}],a=`<p>أحيانًا تكون أسرع طريقة لكتابة اختبار هي أن <em>تفعل الشيء</em> فقط وتدع الأدوات تراقب. فـ<a href="https://playwright.dev/docs/codegen-intro">codegen</a> في Playwright يسجّل نقراتك وضغطات مفاتيحك ويحوّلها إلى شيفرة اختبار. وهو ليس سحرًا — فالمخرجات تحتاج إلى تحرير — لكنه نقطة بداية مشروعة، وهو في التطبيقات غير المألوفة غالبًا أسرع من قراءة DOM يدويًا.</p>
<p><img src="/arabic-cs-library/images/kinney/fd7f8a7197ab5156.webp" alt="codegen في Playwright"></p>
<h2 id="launching-codegen-تشغيل-مولد-الشيفرة"><bdi>Launching codegen </bdi>(تشغيل مولّد الشيفرة)</h2>
<pre><code class="language-bash">npx playwright codegen http://localhost:5173
</code></pre>
<p>تُفتح نافذتان: متصفح تتفاعل معه، وPlaywright Inspector يعرض الشيفرة المولَّدة في الوقت الحقيقي. ومعامل URL اختياري — يمكنك تركه والانتقال بعد التشغيل. لكن إن كنت تعرف وجهتك بالفعل، فمرّره ووفّر على نفسك الكتابة.</p>
<h2 id="the-recording-workflow-سير-عمل-التسجيل"><bdi>The recording workflow </bdi>(سير عمل التسجيل)</h2>
<p>انقر هنا وهناك. اكتب في حقول الإدخال. انتقل بين الصفحات. كل إجراء تتخذه يظهر سطرًا من شيفرة الاختبار في نافذة <strong>Inspector (المفتّش)</strong>.</p>
<p>وفي شريط الأدوات ثلاثة أزرار تحقّق تستحق أن تعرفها: <strong>assert visibility</strong>، و<strong>assert text</strong>، و<strong>assert value</strong>. انقر أحدها، ثم انقر عنصرًا في المتصفح، فيضيف codegen تحقّقًا إلى الشيفرة المولَّدة. وهذا هو الجزء الذي يفوته معظم الناس في تشغيلهم الأول — يسجّلون مجموعة نقرات ثم يتساءلون لماذا لا <em>يفحص</em> الاختبار المولَّد أي شيء. لا يفحص شيئًا لأنك لم تطلب منه ذلك.</p>
<h2 id="what-codegen-gets-right-ما-يصيبه-مولد-الشيفرة-صوابا"><bdi>What codegen gets right </bdi>(ما يصيبه مولّد الشيفرة صوابًا)</h2>
<p>يفترض codegen الـ locators القائمة على الدور افتراضيًا. وهو يتبع التدرّج نفسه الذي غطّيناه في درس الـ locators: الدور أولًا، ثم النص، ثم <strong>test id (معرّف الاختبار)</strong>. وإن طابق عدة عناصر، فإنه يصقل <strong>locator (المحدّد)</strong> ليعرّف الهدف تعريفًا فريدًا — بإضافة مرشّح <code>{ name: '...' }</code> أو بتضييق النطاق إلى أب.</p>
<p>هذا في الحقيقة أفضل مما يكتبه معظم الناس يدويًا في محاولتهم الأولى. فقد رأيت كثيرًا من الاختبارات المكتوبة يدويًا تبدأ بـ<code>page.locator('.btn-primary')</code> لأن أحدهم فحص DOM وأخذ الصنف. codegen لا يفعل ذلك. بل يعطيك <code>page.getByRole('button', { name: 'Submit' })</code>، وهو الخيار الصحيح.</p>
<h2 id="what-codegen-gets-wrong-ما-يخطئ-فيه-مولد-الشيفرة"><bdi>What codegen gets wrong </bdi>(ما يخطئ فيه مولّد الشيفرة)</h2>
<p>القائمة متوقَّعة:</p>
<ul>
<li><strong>locators مفرطة في التحديد</strong> حين تكفي أبسط منها. فإن كان زر واحد فقط في الصفحة يقول «Submit»، فلا تحتاج إلى تضييق إضافي قد يضيفه codegen.</li>
<li><strong>سلاسل <code>nth()</code> الهشّة.</strong> حين يحمل DOM بنى متكررة، يلجأ codegen أحيانًا إلى <code>.nth(2)</code> بدلًا من إيجاد فارق ذي معنى. وذلك ينكسر لحظة أن يعيد أحدهم ترتيب قائمة.</li>
<li><strong>تحقّقات ناقصة.</strong> يسجّل codegen الإجراءات لكنه لا يعرف ما <em>تتحقق منه</em>. وما لم تنقر أزرار التحقّق صراحةً، تحصل على اختبار ينتقل وينقر ويكتب — لكنه لا يفحص أي نتيجة أبدًا.</li>
<li><strong>بلا بنية <strong>page object (كائن صفحة)</strong>.</strong> لا أدوات مساعدة قابلة لإعادة الاستخدام. ولا ثوابت مستخرجة. فالشيفرة المولَّدة نصّ حرفي لجلسةك، لا اختبار قابل للصيانة.</li>
</ul>
<p>لا شيء من هذا مفاجئ. فالمسجّل لا يستطيع التقاط إلا <em>ما حدث</em>، لا <em>ما كان مهمًا</em>. وهذا التمييز من عملك أنت.</p>
<h2 id="the-recommended-workflow-سير-العمل-الموصى-به"><bdi>The recommended workflow </bdi>(سير العمل الموصى به)</h2>
<p>ولّد الهيكل العظمي بـcodegen. انسخه إلى ملف اختبار حقيقي. ثم حرّره: بسّط الـ locators التي هي أكثر تحديدًا مما تحتاج، وأضف تحقّقات ذات معنى للسلوك الذي يهمّك فعلًا، واستخرج الأنماط المتكررة إلى أدوات مساعدة، وسمِّ الاختبار باسم يفهمه إنسان بعد ستة أشهر.</p>
<p>codegen هو المسودة الأولى، لا المسودة النهائية. فعامله على هذا الأساس.</p>
<h2 id="repair-locators-before-they-fossilize-أصلح-المحددات-قبل-أن-تتحجر"><bdi>Repair locators before they fossilize </bdi>(أصلح المحدّدات قبل أن تتحجّر)</h2>
<p>هذا هو الجزء الذي يتخطاه الناس. يولّدون اختبارًا، فينجح مرة، ثم تُودَع الشيفرة المولَّدة كما سُجّلت تمامًا. مبروك، لقد رقّيت للتو مسودة أولى إلى عبء صيانة.</p>
<p>ولـ<a href="https://playwright.dev/docs/api/class-locator">واجهة الـ locator (Locator API)</a> حركة تنظيف لطيفة لهذا: <code>locator.normalize()</code> (تتطلب Playwright 1.59+). وجّهها إلى locator مولَّد من المسجّل أو locator قديم، سيحاول Playwright إعادة كتابته باتجاه الاستراتيجيات نفسها الموجّهة إلى المستخدم التي كان ينبغي أن تمدّ يدك إليها من البداية.</p>
<pre><code class="language-typescript"><span class="hljs-keyword">const</span> repaired = page
  .<span class="hljs-title function_">locator</span>(<span class="hljs-string">&#x27;main .toolbar &gt; button:nth-child(2)&#x27;</span>)
  .<span class="hljs-title function_">normalize</span>()
  .<span class="hljs-title function_">describe</span>(<span class="hljs-string">&#x27;compose button&#x27;</span>);

<span class="hljs-keyword">await</span> <span class="hljs-title function_">expect</span>(repaired).<span class="hljs-title function_">toBeVisible</span>();
<span class="hljs-keyword">await</span> repaired.<span class="hljs-title function_">click</span>();
</code></pre>
<blockquote>
<p><strong><code>.describe()</code> لا ترفق إلا تسمية مقروءة للبشر تُستخدم في عارض التتبّع والتقارير. وهي لا تغيّر منطق المطابقة — فالـ locator يُحلّ بالطريقة نفسها معها أو بدونها.</strong></p>
</blockquote>
<p>هذا ليس رخصة لإبقاء الـ locators السيئة إلى الأبد. إنها أداة إصلاح locators. وسير العمل الذي أريده هو:</p>
<ol>
<li>ولّد الـ locator الخام أو انسخه.</li>
<li>طبّع عليه بـ<code>normalize</code>.</li>
<li>اقرأ النتيجة.</li>
<li>إن كانت النتيجة ما زالت قبيحة، فأعد كتابتها يدويًا بـ<code>getByRole</code> أو <code>filter</code> أو <code>and</code> أو <code>or</code>.</li>
</ol>
<p>codegen سريع. والتنظيفات هي حيث يصبح الاختبار دائمًا.</p>
<h2 id="generating-locators-without-recording-توليد-المحددات-دون-تسجيل"><bdi>Generating locators without recording </bdi>(توليد المحدّدات دون تسجيل)</h2>
<p>اضغط زر «Record» في Inspector لإيقاف التسجيل. يظهر زر «Pick Locator». الآن يمكنك تمرير المؤشر على العناصر والنقر عليها لتوليد locators دون توليد شيفرة اختبار كاملة — وهذا مفيد حين يكون ملف اختبار مفتوحًا عندك بالفعل وتحتاج فقط إلى الـ locator الصحيح لعنصر واحد.</p>
<p>هذا هو تدفّق اختيار الـ locator نفسه الذي تحصل عليه في وضع واجهة المستخدم، لكنه متاح هنا في سياق codegen.</p>
<h2 id="authenticated-flows-التدفقات-الموثقة"><bdi>Authenticated flows </bdi>(التدفقات الموثَّقة)</h2>
<p>إن كان تطبيقك يتطلب تسجيل الدخول، فلن تريد تسجيل تسلسل الدخول في كل اختبار. ولدى codegen علم تخزين لهذا:</p>
<pre><code class="language-bash">npx playwright codegen --save-storage=auth.json http://localhost:5173
</code></pre>
<p>سجّل الدخول أثناء جلسة التسجيل، ثم أغلق المتصفح. يحفظ codegen cookies و<code>localStorage</code> في <code>auth.json</code>. وفي المرة التالية:</p>
<pre><code class="language-bash">npx playwright codegen --load-storage=auth.json http://localhost:5173
</code></pre>
<p>يبدأ المتصفح بحالة جلستك المحفوظة، فتستطيع التسجيل على التطبيق الموثَّق دون تسجيل الدخول مرة أخرى.</p>
<blockquote>
<p><strong><code>auth.json</code> يحتوي بيانات اعتماد حقيقية</strong></p>
<p>cookies، والرموز، وأي شيء يخزّنه تطبيقك — كله في ذلك الملف. أضفه إلى <code>.gitignore</code> فورًا. لا تُودِعه. ولا تشاركه. وهذا ليس قلقًا افتراضيًا.</p>
</blockquote>
<h2 id="emulation-المحاكاة"><bdi>Emulation </bdi>(المحاكاة)</h2>
<p>يستطيع codegen التسجيل على <strong>emulated devices (أجهزة المحاكاة)</strong>:</p>
<pre><code class="language-bash">npx playwright codegen --device=<span class="hljs-string">&quot;iPhone 13&quot;</span> http://localhost:5173
</code></pre>
<p>ويمكنك أيضًا ضبط <strong>viewport (منفذ العرض)</strong> ونظام الألوان كلًّا على حدة:</p>
<pre><code class="language-bash">npx playwright codegen --viewport-size=<span class="hljs-string">&quot;800,600&quot;</span> --color-scheme=dark http://localhost:5173
</code></pre>
<p>هذا مفيد لتوليد اختبارات خاصة بالجوال أو للتحقق من السلوك المتجاوب دون إخراج هاتف حقيقي. والشيفرة المولَّدة تتضمن الـ locators نفسها بصرف النظر عن الجهاز — الذي يتغيّر هو سياق viewport الذي تجري فيه إجراءاتك.</p>
<h2 id="codegen-vs-writing-from-scratch-متى-تستخدم-مولد-الشيفرة-ومتى-تكتب-من-الصفر"><bdi>Codegen vs writing from scratch </bdi>(متى تستخدم مولّد الشيفرة ومتى تكتب من الصفر)</h2>
<p>يتألّق codegen حين تكون جديدًا على تطبيق وتحتاج إلى استكشاف بنية DOM. فأنت لا تعرف أي أدوار موجودة، وأي تسميات مرتبطة بأي شيء، وكيف تنتقل الصفحة بين الحالات. وتسجيل تدفّق وقراءة الـ locators المولَّدة يعلّمك سطح إمكانية الوصول في التطبيق أسرع من قراءة المصدر.</p>
<p>اكتب من الصفر حين تعرف الأنماط وتريد شيفرة اختبار نظيفة كاشفة للقصد. وبعد أسابيع قليلة على مشروع، ستمدّ يدك إلى codegen أقل وأقل — لا لأنه كفّ عن النفع، بل لأنك استوعبت الـ locators والأنماط التي كان سيريها لك.</p>
<h2 id="remember-this-الشيء-الوحيد-الذي-يجب-تذكره"><bdi>Remember this </bdi>(الشيء الوحيد الذي يجب تذكّره)</h2>
<p>codegen أداة سقالات، لا أداة كتابة اختبارات. يعطيك المادة الخام. أما التحقّقات والبنية والقصد — فذلك ما زال عملك.</p>
<h2 id="additional-reading-قراءات-إضافية"><bdi>Additional reading </bdi>(قراءات إضافية)</h2>
<ul>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/playwright-ui-mode">وضع واجهة المستخدم في Playwright</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/locators-and-the-accessibility-hierarchy"><strong>locators (المحدِّدات)</strong> وتدرّج إمكانية الوصول</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/configuring-playwright">تهيئة Playwright</a></li>
</ul>
`,r={book:e,chapter:o,chapterTitle:t,slug:n,title:s,headings:i,html:a};export{e as book,o as chapter,t as chapterTitle,r as default,i as headings,a as html,n as slug,s as title};
