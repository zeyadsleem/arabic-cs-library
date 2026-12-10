const s="kinney",a="self-testing-ai-agents",n="وكلاء ذكاء اصطناعي يختبرون أنفسهم",e="locators-and-the-accessibility-hierarchy",t="محدِّدات المواقع والتسلسل الهرمي لإمكانية الوصول",l=[{depth:2,id:"التسلسل-الهرمي",text:"التسلسل الهرمي"},{depth:2,id:"لماذا-هذا-الترتيب-وليس-ترتيبا-آخر",text:"لماذا هذا الترتيب وليس ترتيبًا آخر"},{depth:2,id:"ما-يفعله-الوكيل-افتراضيا-ولماذا-هو-خطأ",text:"ما يفعله الوكيل افتراضيًا، ولماذا هو خطأ"},{depth:2,id:"تحديد-النطاق-بمحددات-المواقع-لا-بالمحددات",text:"تحديد النطاق بمحدِّدات المواقع، لا بالمُحدِّدات"},{depth:2,id:"التركيب-يتفوق-على-nth",text:"التركيب يتفوق على nth()"},{depth:2,id:"سم-محدد-الموقع-عندما-يهم-ذلك",text:"سمِّ محدِّد الموقع عندما يهم ذلك"},{depth:2,id:"all-ليس-انتظارا",text:"all() ليس انتظارًا"},{depth:2,id:"الإطارات-المدمجة-صارمة-أيضا",text:"الإطارات المدمجة صارمة أيضًا"},{depth:2,id:"متى-يكون-data-testid-مقبولا",text:"متى يكون data-testid مقبولًا"},{depth:2,id:"قواعد-الوكيل",text:"قواعد الوكيل"},{depth:2,id:"توصيله-بالحلقة",text:"توصيله بالحلقة"},{depth:2,id:"الشيء-الوحيد-الذي-يجب-تذكره",text:"الشيء الوحيد الذي يجب تذكّره"},{depth:2,id:"قراءات-إضافية",text:"قراءات إضافية"}],p=`<p>إن كنت ستصلح شيئًا واحدًا فقط في مجموعة اختبارات Playwright قبل أن تدع وكيلًا يلمسها، فأصلح طريقة تحديدك لمواضع العناصر.</p>
<p>أقول هذا لأن محدِّد الموقع هو سطح التلامس بين اختبارك وواجهتك — وكل ما يتفرع عن ذلك (التقلب، والانتظار، وتكلفة الصيانة، وقدرة الوكيل على كتابة اختبارات جديدة دون كسر القائم منها) يعتمد على متانة ذلك السطح. محدِّد الموقع الهشّ يسمّم الحلقة بأكملها. أما محدِّد الموقع الذي يعتمد على إمكانية الوصول فيجعل بقية <a href="https://playwright.dev/">Playwright</a> تبدو سهلة تقريبًا.</p>
<h2 id="التسلسل-الهرمي">التسلسل الهرمي</h2>
<p>تأتي Playwright مع مجموعة من <a href="https://playwright.dev/docs/locators">واجهات تحديد المواقع</a>. وهي ليست متكافئة، والترتيب الذي تمدّ يدك إليها به مهم. هذا هو الترتيب الذي أريد أن يكون في ذهنك وفي قواعد الوكيل لديك بنهاية هذا الدرس:</p>
<ol>
<li><code>page.getByRole('button', { name: 'Add book' })</code>—حسب الدور الدلالي والاسم المتاح</li>
<li><code>page.getByLabel('Book title')</code>—حسب تسمية حقل النموذج</li>
<li><code>page.getByPlaceholder('Search books...')</code>—حسب نص العنصر النائب</li>
<li><code>page.getByText('Added to your shelf')</code>—حسب النص المرئي</li>
<li><code>page.getByTestId('add-book-button')</code>—حسب السمة <code>data-testid</code></li>
<li><code>page.locator('.btn-primary')</code>—CSS خام</li>
</ol>
<p>القواعد من الأولى إلى الرابعة هي ما أريد أن يمدّ الوكيل يده إليه أولًا. والقاعدة الخامسة هي مخرج الطوارئ حين لا تكون للواجهة فعلًا تسمية متاحة يمكن المطابقة عليها. أما القاعدة السادسة فهي نمط مضاد — وهي في القائمة حتى أستطيع أن أخبرك ألا تستخدمها.</p>
<h2 id="لماذا-هذا-الترتيب-وليس-ترتيبا-آخر">لماذا هذا الترتيب وليس ترتيبًا آخر</h2>
<p>لأن الترتيب محاذٍ <em>لما يراه المستخدم</em>.</p>
<p>مستخدم قارئ الشاشة الذي يتنقل في Shelf لا يرى <code>.btn-primary</code> ولا <code>.css-3f7g8h</code>. إنه يرى «Add book، زر». فإن كان اختبارك يستهدف الشيء نفسه الذي يستهدفه قارئ الشاشة، فسيحدث أمران تلقائيًا. الأول أن اختبارك يظل يعمل عبر عمليات إعادة الهيكلة، لأن الأدوار والأسماء المتاحة مستقرة على نحو لا تكون فيه أصناف CSS مستقرة. والثاني أنك تحصل على تدقيق تقريبي لإمكانية الوصول مجانًا — فإن لم تستطع العثور على العنصر بدوره، <em>فهو لا يملك دورًا</em>، وذلك خطأ حقيقي في المنتج، لا مشكلة في Playwright.</p>
<p>هذه هي أفضل حجة واحدة لضبط محدِّدات المواقع: <strong>الاختبار المحصّن ضد إعادة الهيكلة والمكوّن القابل للوصول هما المكوّن نفسه.</strong> لا يمكنك كتابة اختبار <code>getByRole</code> ضد زر غير قابل للوصول. محدِّد الموقع يجبرك على إصلاح المكوّن، والمكوّن المُصلَح يساعد مستخدمين حقيقيين. لا توجد مكاسب مجانية أكثر من هذه تقريبًا.</p>
<p>لكن لا تُفرط في قراءة ذلك الادعاء. مجموعة اختبارات <code>getByRole</code> الجيدة تمنحك ضغطًا في المنبع نحو ترميز قابل للوصول. وهي <em>لا</em> تمنحك بوابة مخصصة لإمكانية الوصول. نحن نوضّح هذا الفرق في <a href="https://stevekinney.com/courses/self-testing-ai-agents/accessibility-as-a-quality-gate">إمكانية الوصول كبوابة جودة</a>، لأن «قابل للوصول على الأرجح» ليس معيار جودة.</p>
<p>إن أردت تمارين بدلًا من النظرية، فـ Shelf يشحن ملعبًا مخصصًا في <code>src/routes/playground/+page.svelte</code>، والمختبر المرافق يطلب منك إنشاء <code>tests/playground.spec.ts</code>. شغّل التطبيق محليًا أثناء عملك، وأبقِ <code>npm run typecheck</code> و<code>npm run build</code> قريبين أيضًا. الملعب يتضمن عمدًا بعض تحذيرات إمكانية الوصول حتى ترى أين يتوقف التسلسل الهرمي لمحدِّدات المواقع عن المساعدة ولماذا يوجد قسم الاحتياط.</p>
<h2 id="ما-يفعله-الوكيل-افتراضيا-ولماذا-هو-خطأ">ما يفعله الوكيل افتراضيًا، ولماذا هو خطأ</h2>
<p>إذا تُرك الوكيل لشأنه وهو يكتب اختبار Playwright، فسيفعل هذا:</p>
<pre><code class="language-typescript"><span class="hljs-keyword">await</span> page.<span class="hljs-title function_">locator</span>(<span class="hljs-string">&#x27;.book-card button.primary&#x27;</span>).<span class="hljs-title function_">click</span>();
</code></pre>
<p>أفهم السبب. نظر الوكيل إلى DOM المرسوم، ورأى زرًا داخل بطاقة كتاب، واستخرج محدِّد CSS الذي كان موجودًا هناك. وهو صحيح تقنيًا — ينجح الاختبار في اليوم الذي كُتب فيه. ثم في الغد يعيد شخص تسمية <code>.book-card</code> إلى <code>.shelf-entry</code> لأن هذا هو اسمها الفعلي في نموذج البيانات الآن، فينفجر الاختبار، ويلوم الوكيل «مجموعة الاختبارات المتقلبة».</p>
<p>لم يكن الاختبار متقلبًا. كان محدِّد الموقع مقترنًا بتفصيل تنفيذي لا شأن له بأن يكون جزءًا من اختبار.</p>
<p>النسخة التي <em>ينبغي</em> أن يكتبها الوكيل أقرب إلى هذا:</p>
<pre><code class="language-typescript"><span class="hljs-keyword">await</span> page
  .<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;article&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-regexp">/Station Eleven/</span> })
  .<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;button&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;Rate this book&#x27;</span> })
  .<span class="hljs-title function_">click</span>();
</code></pre>
<p>أطول. أقل ذكاءً في المظهر. محصّن ضد إعادة تسمية الصنف، وإعادة كتابة ورقة الأنماط، والانتقال من CSS-in-JS إلى Tailwind. إنه يستهدف ما يراه المستخدم: كتاب باسم محدد، وزر بداخله بإجراء محدد.</p>
<h2 id="تحديد-النطاق-بمحددات-المواقع-لا-بالمحددات">تحديد النطاق بمحدِّدات المواقع، لا بالمُحدِّدات</h2>
<p>لاحظ استدعاءات <code>getByRole</code> المتسلسلة في النسخة الجيدة. هذه هي العادة الأخرى التي أريد ترسيخها: استخدم تسلسل محدِّدات المواقع لتضييق بحثك، لا دمج النصوص أو CSS المعقد.</p>
<pre><code class="language-typescript"><span class="hljs-comment">// Don&#x27;t do this</span>
<span class="hljs-keyword">await</span> page.<span class="hljs-title function_">locator</span>(<span class="hljs-string">&#x27;.shelf-entry[data-title=&quot;Station Eleven&quot;] button.rate&#x27;</span>).<span class="hljs-title function_">click</span>();

<span class="hljs-comment">// Do this</span>
<span class="hljs-keyword">const</span> book = page.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;article&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-regexp">/Station Eleven/</span> });
<span class="hljs-keyword">await</span> book.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;button&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;Rate this book&#x27;</span> }).<span class="hljs-title function_">click</span>();
</code></pre>
<p>النسخة المتسلسلة تُقرأ بالترتيب نفسه الذي يفكر به الإنسان: اعثر على الكتاب، ثم اعثر على زر التقييم داخله. و<code>book</code> هو <code>Locator</code> قابل لإعادة الاستخدام — يمكنك التأكيد عليه، والمرور فوقه بالمؤشر، وإعادة تحديد النطاق انطلاقًا منه، وتمريره إلى دالة مساعدة أخرى. أما نسخة CSS فهي نص واحد يفعل شيئًا واحدًا ثم ترميه.</p>
<h2 id="التركيب-يتفوق-على-nth">التركيب يتفوق على <code>nth()</code></h2>
<p>تمنحك <a href="https://playwright.dev/docs/api/class-locator">واجهة Locator</a> الأحدث أدوات تركيب أفضل من «حسنًا، سأستخدم <code>.nth(2)</code> على ما أظن وأتمنى ألا يعيد أحد ترتيب DOM».</p>
<p>ثلاثة منها تستحق الحفظ:</p>
<ul>
<li><strong><code>locator.and(...)</code></strong> يتقاطع بين محدِّدَي موقع. استخدمه عندما يكون للهدف هويتان ذواتا معنى وتريد كلتيهما في المحدِّد.</li>
<li><strong><code>locator.filter({ has, hasText, hasNot })</code></strong> يضيّق مجموعة حسب محتوى فرعي أو نص مرئي. هذا هو حصان العمل للبطاقات والصفوف وعناصر القوائم المتكررة.</li>
<li><strong><code>locator.or(...)</code></strong> يعبّر عن «إما هذه الواجهة أو تلك». عمليًا، أضف <code>.first()</code> عندما يكون الفرعان موجودين معًا في الوقت نفسه، لأن محدِّدات المواقع الصارمة ليست في مجال تخمين أيّهما قصدت.</li>
</ul>
<pre><code class="language-typescript"><span class="hljs-keyword">const</span> composeButton = page.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;button&#x27;</span>).<span class="hljs-title function_">and</span>(page.<span class="hljs-title function_">getByTitle</span>(<span class="hljs-string">&#x27;Compose&#x27;</span>));

<span class="hljs-keyword">const</span> securityDialog = page.<span class="hljs-title function_">getByText</span>(<span class="hljs-string">&#x27;Confirm security settings&#x27;</span>);

<span class="hljs-keyword">await</span> <span class="hljs-title function_">expect</span>(composeButton.<span class="hljs-title function_">or</span>(securityDialog).<span class="hljs-title function_">first</span>()).<span class="hljs-title function_">toBeVisible</span>();

<span class="hljs-keyword">if</span> (<span class="hljs-keyword">await</span> securityDialog.<span class="hljs-title function_">isVisible</span>()) {
  <span class="hljs-keyword">await</span> page.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;button&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;Dismiss&#x27;</span> }).<span class="hljs-title function_">click</span>();
}

<span class="hljs-keyword">await</span> composeButton.<span class="hljs-title function_">click</span>();
</code></pre>
<p>النمط نفسه ممتاز للمحتوى المتكرر:</p>
<pre><code class="language-typescript"><span class="hljs-keyword">const</span> stationEleven = page
  .<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;article&#x27;</span>)
  .<span class="hljs-title function_">filter</span>({ <span class="hljs-attr">has</span>: page.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;heading&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;Station Eleven&#x27;</span> }) })
  .<span class="hljs-title function_">describe</span>(<span class="hljs-string">&#x27;Station Eleven shelf card&#x27;</span>);

<span class="hljs-keyword">await</span> stationEleven.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;button&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;Rate this book&#x27;</span> }).<span class="hljs-title function_">click</span>();
</code></pre>
<p>هذا ما تعنيه <a href="https://playwright.dev/docs/best-practices">إرشادات أفضل الممارسات</a> في Playwright بشأن التسلسل والتصفية. استخدم المعنى الموجود أصلًا في الواجهة. توقف عن الفهرسة حسب ترتيب DOM إلا إذا لم يكن لديك حقًا أي شيء آخر.</p>
<h2 id="سم-محدد-الموقع-عندما-يهم-ذلك">سمِّ محدِّد الموقع عندما يهم ذلك</h2>
<p><a href="https://playwright.dev/docs/api/class-locator"><code>locator.describe()</code></a> هو واحد من تلك الواجهات الصغيرة التي تدفع أجرها في كل مرة تفشل فيها مجموعة الاختبارات في CI. فهو يمنح محدِّد الموقع تسمية مقروءة للبشر في التتبعات والتقارير.</p>
<p>وهذا ليس زخرفة. فإن قال تتبّعك «بانتظار <code>Station Eleven shelf card</code>» بدلًا من «بانتظار <code>getByRole('article')</code>»، فإن الوكيل يقضي وقته في تشخيص الفشل بدلًا من هندسة عكسية لسلسلة المحدِّدات التي كتبتها.</p>
<p>استخدمه مع محدِّدات المواقع التي:</p>
<ul>
<li>تظهر في تأكيدات متعددة</li>
<li>تمثل كائنًا مهمًا في الواجهة</li>
<li>كان من شأنها أن تُقرأ كسباكة مجهولة في التتبّع</li>
</ul>
<h2 id="all-ليس-انتظارا"><bdi><code>all</bdi>()</code> ليس انتظارًا</h2>
<p><code>locator.all()</code> يبدو ودودًا ويتصرف كفخ في الواجهات الديناميكية. إنه يعيد كل ما يطابق <em>الآن</em>. لا انتظار، ولا إعادة محاولة، ولا رحمة.</p>
<p>وهذا يجعله مقبولًا للمحتوى الثابت المستقر أصلًا، وخيارًا افتراضيًا سيئًا لرسم القوائم ونتائج البحث والواجهات المتأخرة. فإن كان ما تريده حقًا هو «اجمع النصوص من العناصر المطابقة بمجرد أن تصبح القائمة جاهزة»، فإن <code>expect(locator).toHaveCount(...)</code> مع <code>locator.evaluateAll(...)</code> يكون عادةً أدق:</p>
<pre><code class="language-typescript"><span class="hljs-keyword">const</span> results = page.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;listitem&#x27;</span>);

<span class="hljs-keyword">await</span> <span class="hljs-title function_">expect</span>(results).<span class="hljs-title function_">toHaveCount</span>(<span class="hljs-number">3</span>);

<span class="hljs-keyword">const</span> titles = <span class="hljs-keyword">await</span> results.<span class="hljs-title function_">evaluateAll</span>(<span class="hljs-function">(<span class="hljs-params">nodes</span>) =&gt;</span>
  nodes.<span class="hljs-title function_">map</span>(<span class="hljs-function">(<span class="hljs-params">node</span>) =&gt;</span> node.<span class="hljs-property">textContent</span>?.<span class="hljs-title function_">trim</span>() ?? <span class="hljs-string">&#x27;&#x27;</span>),
);
</code></pre>
<p>قفزة واحدة إلى سياق الصفحة أفضل من التنقل ذهابًا وإيابًا عبر البروتوكول مقابل كل صف.</p>
<h2 id="الإطارات-المدمجة-صارمة-أيضا">الإطارات المدمجة صارمة أيضًا</h2>
<p>الإطارات هي المكان الذي تنسى فيه الفرق فجأة كل قواعد محدِّدات المواقع التي كانت لديها قبل خمس دقائق. النمط الحديث لا يزال «ابدأ بمحدِّد موقع عادي، وضيّقه حتى يصبح فريدًا، ثم ادخل إلى الإطار».</p>
<pre><code class="language-typescript"><span class="hljs-keyword">const</span> analyticsFrame = page.<span class="hljs-title function_">getByTitle</span>(<span class="hljs-string">&#x27;Quarterly dashboard&#x27;</span>).<span class="hljs-title function_">contentFrame</span>();

<span class="hljs-keyword">await</span> analyticsFrame.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;button&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;Refresh&#x27;</span> }).<span class="hljs-title function_">click</span>();
</code></pre>
<p>تشير <a href="https://playwright.dev/docs/api/class-framelocator">وثائق FrameLocator</a> إلى هذه الصرامة لسبب ما: إن طابق أكثر من إطار، فإن Playwright يرمي خطأ. هذا جيد. فهو أفضل من النقر داخل أي لوحة معلومات تصادف أنها رُسمت أولًا.</p>
<h2 id="متى-يكون-data-testid-مقبولا">متى يكون <code>data-testid</code> مقبولًا</h2>
<p>لا أريد أن أخبرك أن <code>data-testid</code> خطأ دائمًا. أحيانًا يكون الإجابة الصحيحة. تحديدًا:</p>
<ul>
<li>لديك ثلاثة أزرار بالاسم المتاح نفسه بالضبط في الصفحة لأسباب منتج حقيقية.</li>
<li>أنت تستهدف عنصر تغليف ليس له دور دلالي (عنصر <code>div</code> للتخطيط يحتاج الاختبار إلى التحقق من ظهوره).</li>
<li>أنت تتحايل على مكتبة مكوّنات لا تعرض اسمًا متاحًا، والإصلاح ليس في مستودعك.</li>
</ul>
<p>في تلك الحالات، أضف <code>data-testid</code> وامضِ قدمًا. لكن القاعدة في تعليمات الوكيل لديك ينبغي أن تكون أن <code>data-testid</code> هو إجابة <em>الخيار الثالث</em>، لا الأول، وأن على الوكيل أن يكتب جملة في رسالة الإيداع تشرح لماذا لم ينجح الدور والتسمية. (تلك الجملة لا تحتاج إلى فرض آلي — إنها تحتاج إلى الوجود كحاجز يبطئ الوكيل حتى لا يمدّ يده إلى <code>data-testid</code> افتراضيًا.)</p>
<h2 id="قواعد-الوكيل">قواعد الوكيل</h2>
<p>أضف هذا إلى ملف التعليمات، أو شيئًا مثله:</p>
<pre><code class="language-markdown"><span class="hljs-section">## Playwright locators</span>

Order of preference when locating elements:

<span class="hljs-bullet">1.</span> <span class="hljs-code">\`page.getByRole(role, { name })\`</span>—try this first. Always.
<span class="hljs-bullet">2.</span> <span class="hljs-code">\`page.getByLabel(labelText)\`</span>—for form inputs with visible labels.
<span class="hljs-bullet">3.</span> <span class="hljs-code">\`page.getByPlaceholder(text)\`</span>—for inputs without labels (and fix the missing label if you can).
<span class="hljs-bullet">4.</span> <span class="hljs-code">\`page.getByText(text)\`</span>—for static visible text and confirmation messages.
<span class="hljs-bullet">5.</span> <span class="hljs-code">\`page.getByTestId(id)\`</span>—only when 1–4 genuinely do not work. If you use this, add a line to the commit message explaining why.
<span class="hljs-bullet">6.</span> <span class="hljs-code">\`page.locator(cssSelector)\`</span>—never. If you find yourself here, the component needs an accessible name.

For nested elements, scope with chained locators, <span class="hljs-code">\`filter({ has, hasText })\`</span>,
<span class="hljs-code">\`and()\`</span>, and <span class="hljs-code">\`or().first()\`</span> before reaching for <span class="hljs-code">\`nth()\`</span>.
Use <span class="hljs-code">\`locator.describe()\`</span> on important reusable locators so traces read like
English instead of plumbing.
</code></pre>
<p>هذه تسعة أسطر. وهي أثمن تسعة أسطر في ملف تعليماتك للشهر القادم. ستمنع اختبارات متقلبة أكثر من أي إعداد إعادة محاولة يمكنك كتابته.</p>
<h2 id="توصيله-بالحلقة">توصيله بالحلقة</h2>
<p>هناك قطعتان من التغذية الراجعة تتصلان مباشرة بضبط محدِّدات المواقع، وكلتاهما ستظهر مرة أخرى في وقت لاحق اليوم.</p>
<p><strong>قاعدة ESLint لـ <code>page.locator</code>.</strong> لاحقًا، في <a href="https://stevekinney.com/courses/self-testing-ai-agents/lint-and-types-as-guardrails">التحقق النصي والأنواع كحواجز</a>، سنُعدّ قاعدة ESLint تحذّر (أو تخطئ) كلما ظهر <code>page.locator</code> في ملف تحت <code>tests/</code>. يحصل الوكيل على خط متعرج أحمر في اللحظة التي يمدّ يده إلى مخرج الطوارئ، وهذه أسرع تغذية راجعة ممكنة.</p>
<p><strong>تصحيح أخطاء إمكانية الوصول المدمج في Playwright.</strong> عندما يفشل استعلام <code>getByRole</code>، تطبع رسالة خطأ Playwright شجرة إمكانية الوصول للصفحة عند نقطة الفشل. تلك الشجرة ذهب للوكيل — فهي تظهر بالضبط ما هي الأدوار والأسماء <em>المتاحة</em>، فيستطيع الوكيل تصحيح استعلامه دون تخمين. سنعتمد على هذا عندما نتحدث عن ملفات الفشل.</p>
<p>وثمة نتيجة طبيعية واحدة: المحتوى الديناميكي ليس رخصة لمدّ اليد إلى <code>page.waitForTimeout</code>. إن توسّعت لوحة، أو حُمّلت قائمة، أو انفتح مربع حوار، فانتظر الإشارة المرئية للمستخدم التي تتوقع أن تتغير، وأبقِ محدِّد الموقع مضيَّقًا على ذلك العنصر.</p>
<h2 id="الشيء-الوحيد-الذي-يجب-تذكره">الشيء الوحيد الذي يجب تذكّره</h2>
<p>حدّد المواضع بالدور والاسم المتاح أولًا. كل ما عدا ذلك مخرج طوارئ، ومخارج الطوارئ ينبغي أن تكون غير مريحة قليلًا في استخدامها. فإن كان وكيلك يمدّ يده إلى محدِّدات CSS، فملف تعليماتك لا يؤدي وظيفته بعد.</p>
<h2 id="قراءات-إضافية">قراءات إضافية</h2>
<ul>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/playwright-ui-mode">وضع واجهة Playwright</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/playwright-codegen">مولّد أكواد Playwright</a></li>
<li><a href="https://playwright.dev/docs/api/class-locator">واجهة Locator</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/lab-locator-challenges">مختبر: تحديات محدِّدات المواقع</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/accessibility-as-a-quality-gate">إمكانية الوصول كبوابة جودة</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/the-waiting-story">حكاية الانتظار</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/the-testing-pyramid-as-a-feedback-hierarchy">هرم الاختبارات كهرمية للتغذية الراجعة</a></li>
</ul>
`,c={book:s,chapter:a,chapterTitle:n,slug:e,title:t,headings:l,html:p};export{s as book,a as chapter,n as chapterTitle,c as default,l as headings,p as html,e as slug,t as title};
