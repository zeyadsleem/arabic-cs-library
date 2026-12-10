const e="kinney",t="self-testing-ai-agents",n="وكلاء ذكاء اصطناعي يختبرون أنفسهم",o="generate-and-heal-with-playwright-agents-solution",s="الحل",d=[{depth:2,id:"what-init-agents-produces-ما-ينتجه-init-agents",text:"What init-agents produces (ما ينتجه init-agents)"},{depth:2,id:"the-seed-test-اختبار-الزرع",text:"The seed test (اختبار الزرع)"},{depth:2,id:"expected-planner-output-المخرجات-المتوقعة-من-المخطط",text:"Expected planner output (المخرجات المتوقعة من المخطِّط)"},{depth:2,id:"expected-generator-output-المخرجات-المتوقعة-من-المولد",text:"Expected generator output (المخرجات المتوقعة من المولِّد)"},{depth:2,id:"expected-healer-behaviour-السلوك-المتوقع-من-المعالج",text:"Expected healer behaviour (السلوك المتوقع من المعالِج)"},{depth:2,id:"the-break-and-heal-loop-حلقة-الكسر-والإصلاح",text:"The break-and-heal loop (حلقة الكسر والإصلاح)"},{depth:2,id:"grading-criteria-معايير-الحكم",text:"Grading criteria (معايير الحكم)"},{depth:2,id:"the-higher-lesson-الدرس-الأعلى",text:"The higher lesson (الدرس الأعلى)"},{depth:2,id:"additional-reading-قراءات-إضافية",text:"Additional reading (قراءات إضافية)"}],a=`<p>هذا المختبر لا ينتج ملفًا واحدًا يُشحن. إنه ينتج <em>تجربة</em>—تشغيل ثلاثة وكلاء على تطبيق حقيقي، وقراءة مخرجاتهم، وتقرير ما إذا كانت تستحق الثقة. «الحل» هنا ليس شيفرة تنسخها. إنه سرد لما كان ينبغي أن تراه، وما تحتويه المخرجات القوية، وأين يحتاج الوكلاء إلى حكمك.</p>
<p>ستختلف نتائجك عن نتائجي في التفاصيل. فالوكلاء يستكشفون التطبيق حيًّا، وتخطيط Shelf ونصوصه وبنيته المكوّناتية كلها تؤثر في ما يلاحظه المخطِّط وما يكتبه المولِّد. وهذا لا بأس به. المهم هو ما إذا كانت مخرجاتك تلبي معيار الجودة الموصوف أدناه—لا ما إذا كانت تطابق مخرجاتي كلمة بكلمة.</p>
<h2 id="what-init-agents-produces-ما-ينتجه-init-agents"><bdi>What <code>init-agents</code> produces </bdi>(ما ينتجه <code>init-agents</code>)</h2>
<p>بعد تشغيل <code>npx playwright init-agents --loop=claude</code>، ينبغي أن يكون لديك:</p>
<ul>
<li><code>.claude/agents/</code> يحتوي ثلاثة ملفات: واحد للمخطِّط، وواحد للمولِّد، وواحد للمعالِج. كل منها ملف Markdown فيه تعليمات الوكيل وتعريفات الأدوات.</li>
<li><code>.mcp.json</code> في جذر المشروع، يشير إلى خادم Playwright MCP كي يستطيع الوكلاء تشغيل المتصفحات وأخذ لقطات الشاشة والتفاعل مع الصفحات.</li>
</ul>
<p>إن لم ترَ هذين الاثنين، فلم يكتمل الأمر. تحقّق من أنك على Playwright 1.56 أو أحدث (<code>npx playwright --version</code>) وأنك شغّلت الأمر من جذر المشروع.</p>
<p>لا تحتاج إلى تحرير هذه الملفات. إنها سقالات مولّدة. والعمل المثير يبدأ حين تستخدمها.</p>
<h2 id="the-seed-test-اختبار-الزرع"><bdi>The seed test </bdi>(اختبار الزرع)</h2>
<p>ينبغي أن يكون اختبار الزرع لديك أدنى ما يمكن:</p>
<pre><code class="language-typescript"><span class="hljs-keyword">import</span> { test, expect } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@playwright/test&#x27;</span>;
<span class="hljs-keyword">import</span> { resetShelfContent } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;./helpers/seed&#x27;</span>;

<span class="hljs-title function_">test</span>(<span class="hljs-string">&#x27;seed&#x27;</span>, <span class="hljs-title function_">async</span> ({ page }) =&gt; {
  <span class="hljs-keyword">await</span> <span class="hljs-title function_">resetShelfContent</span>();
  <span class="hljs-keyword">await</span> page.<span class="hljs-title function_">goto</span>(<span class="hljs-string">&#x27;/shelf&#x27;</span>);
  <span class="hljs-keyword">await</span> <span class="hljs-title function_">expect</span>(page.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;heading&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-regexp">/shelf/i</span> })).<span class="hljs-title function_">toBeVisible</span>();
});
</code></pre>
<blockquote>
<p><strong>دوال مساعدة شرطية مسبقًا</strong></p>
<p><code>resetShelfContent</code> هي دالة الزرع المساعدة التي ينتجها <a href="https://stevekinney.com/courses/self-testing-ai-agents/lab-refactor-shelf-fixtures">مختبر إعادة هيكلة تجهيزات Shelf</a>؛ وهي في نسخة البداية بديل يرمي خطأً. إن لم تكن قد أكملت ذلك المختبر بعد، فاحذف سطر <code>await resetShelfContent()</code> ودع اختبار الزرع يكتفي بالتنقّل—وستعيد ربط الدالة المساعدة حين يكتمل المختبر السابق.</p>
</blockquote>
<p>شيئان يجب ملاحظتهما. أولًا: في هذه المرحلة من الدورة يمكنه الاستيراد مباشرة من <code>@playwright/test</code>. فرَبْط مشروع المصادقة مُنشأ في مختبر حالة التخزين السابق ويعيش في <code>playwright.config.ts</code>، لا في ملف غلاف مخصص. لاحقًا، بعد إكمال مختبر ملفات تعريف الأعطال، يصبح الاستيراد من <code>./fixtures</code> متابعة معقولة لأن ذلك الملف يغلّف <code>page</code> بتمرير وحدة التحكم والشبكة (وذلك المختبر هو ما يكتب <code>tests/fixtures.ts</code> في جذر المشروع).</p>
<p>ثانيًا: اختبار الزرع ممل عمدًا. إنه يعيد ضبط محتوى الرف، وينتقل إلى صفحة واحدة، ويؤكد وجود عنوان. ووظيفته ليست اختبار أي شيء—بل إقلاع التطبيق إلى حالة مسجّل فيها الدخول ومزروعة، كي يكون لدى المخطِّط ما يستكشفه. فكّر فيه كموقع البداية للمخطِّط على رقعة الشطرنج.</p>
<h2 id="expected-planner-output-المخرجات-المتوقعة-من-المخطط"><bdi>Expected planner output </bdi>(المخرجات المتوقعة من المخطِّط)</h2>
<p>حين توجّه المخطِّط إلى سير تقييم الكتب على الرف، فإنه يشغّل متصفحًا، وينتقل إلى <code>/shelf</code>، ويبدأ الاستكشاف. وما ينتجه هو ملف Markdown في <code>specs/</code> يُقرأ كخطة اختبار.</p>
<p>مخرجات جيدة من المخطِّط لسير التقييم ينبغي أن تتضمن:</p>
<ul>
<li><strong>حالة البداية</strong>: المستخدم مسجّل الدخول، والرف فيه كتب (ويحصل على هذا من اختبار الزرع).</li>
<li><strong>تسلسل التفاعل</strong>: إيجاد كتاب، والنقر على زر التقييم، واختيار تقييم بالنجوم في النافذة، والإرسال.</li>
<li><strong>النتائج المتوقعة</strong>: ظهور إشعار نجاح، وظهور التقييم على البطاقة، وإغلاق النافذة.</li>
<li><strong>الحالات الحدية التي لاحظها</strong>: ماذا يحدث إن ألغيت النافذة، وماذا يحدث إن أرسلت دون اختيار تقييم.</li>
</ul>
<p>أشياء يجب مراقبتها:</p>
<ul>
<li><strong>مسارات خاطئة.</strong> المخطِّط يستكشف حيًّا، لكنه قد يصف <code>/books</code> بينما يستخدم Shelf المسار <code>/shelf</code>. تحقّق من عناوين URL في الخطة مقابل التطبيق الفعلي.</li>
<li><strong>نصوص واجهة مختلقة.</strong> المخطِّط يقرأ الصفحة، لكنه يعيد الصياغة أحيانًا. فإن قال «Rating saved successfully» بينما يقول التطبيق «Thanks for rating!»، فسيكتب المولِّد تأكيدًا يفشل. صحّح النص في الخطة قبل التوليد.</li>
<li><strong>تفويت تفاعل النافذة.</strong> سير التقييم يتضمن نافذة فيها أزرار اختيار. فإن وصفه المخطِّط بأنه «انقر النجمة الرابعة» بدلًا من «اختر زر الاختيار المسمّى ‘4 stars’»، فسينتج المولِّد محددًا هشًا. حرّر الخطة لتكون محددة بشأن نمط التفاعل.</li>
</ul>
<p>حرّر الخطة. إنها ملف Markdown. أنت المراجع، والمخطِّط هو المؤلف. عاملها تمامًا كمواصفة في طلب سحب.</p>
<h2 id="expected-generator-output-المخرجات-المتوقعة-من-المولد"><bdi>Expected generator output </bdi>(المخرجات المتوقعة من المولِّد)</h2>
<p>يقرأ المولِّد الخطة وينتج ملفات اختبار. ولسير التقييم، ينبغي أن تحصل على شيء مثل:</p>
<ul>
<li>اختبار ينتقل إلى <code>/shelf</code>، ويجد كتابًا بعينه، ويفتح نافذة التقييم، ويختار تقييمًا بالنجوم، ويرسل، ويؤكد إشعار النجاح.</li>
<li>تعليقات في الاختبار تشير إلى ملف المواصفة («من المواصفة: rate-book-workflow.md، السيناريو 1»).</li>
<li>محددات تستخدم <code>getByRole</code> أو <code>getByLabel</code> أو <code>getByText</code>—لا محددات CSS.</li>
</ul>
<p>وإليك ما يجب فحصه في الاختبارات المولّدة:</p>
<p><strong>جودة المحددات.</strong> ينبغي أن ينتج المولِّد محددات <code>getByRole</code>. فإن رأيت <code>page.locator('.book-card')</code> أو <code>page.locator('#rating-modal')</code>، فهذا فشل. فالوكيل يملك وصولًا إلى DOM الحي وينبغي أن يستخرج الأسماء المتاحة للوصول، لا أن يكشط أسماء الفئات.</p>
<p><strong>استراتيجية الانتظار.</strong> ينبغي أن يكون عدد نداءات <code>waitForTimeout</code> صفرًا. فعلى المولِّد أن يستخدم تأكيدات تعيد المحاولة تلقائيًا (<code>toBeVisible</code>، <code>toHaveText</code>) لحالة الواجهة، و<code>waitForResponse</code> لرحلات الشبكة ذهابًا وإيابًا. فإن رأيت <code>await page.waitForTimeout(1000)</code> في أي مكان، فأشِر إليه.</p>
<p><strong>قوة التأكيد.</strong> راقب التأكيدات الضعيفة جدًا. فـ<code>toBeVisible()</code> على الإشعار أضعف من <code>toHaveText(/Thanks/)</code> على الإشعار. الأول ينجح حتى لو قال الإشعار «Error: something went wrong.» والثاني يلتقط ذلك. فضّل التأكيدات المحددة.</p>
<p><strong>قابلية التتبع.</strong> ينبغي أن يكون لكل اختبار تعليق أو وصف يربطه بالخطة. وهذا مهم حين يفشل اختبار بعد ستة أشهر ويحتاج أحد إلى فهم <em>سبب</em> وجود الاختبار، لا <em>ما</em> يفحصه فقط.</p>
<p>إن فشلت الاختبارات المولّدة حين تشغّلها، فهذا طبيعي. فالمولِّد يتحقق من المحددات حيًّا لكنه لا يصيب التأكيدات دائمًا من المحاولة الأولى. لا تصلحها يدويًا بعد—فتلك وظيفة المعالِج.</p>
<h2 id="expected-healer-behaviour-السلوك-المتوقع-من-المعالج"><bdi>Expected healer behaviour </bdi>(السلوك المتوقع من المعالِج)</h2>
<p>يأخذ المعالِج اختبارًا فاشلًا، ويعيد تشغيله في متصفح، ويفحص DOM عند نقطة الفشل، ويرقع الاختبار. وما يفعله يقع في فئات قليلة.</p>
<p><strong>إصلاحات جيدة</strong> (ينبغي أن تراها):</p>
<ul>
<li>تحديث محدد لأن الاسم المتاح للوصول في التطبيق لا يطابق ما كتبه المولِّد. مثال: كتب المولِّد <code>getByRole('button', { name: 'Submit' })</code> بينما يقول الزر «Save rating.»</li>
<li>إضافة <code>waitForResponse</code> حيث نقر الاختبار على زر وأكّد النتيجة فورًا دون انتظار رحلة الشبكة.</li>
<li>تعديل نص التأكيد ليطابق نص الواجهة الفعلي. قالت الخطة «Rating saved»، ويقول التطبيق «Thanks for rating!»، فيحدّث المعالِج التأكيد.</li>
</ul>
<p><strong>إصلاحات مريبة</strong> (تحقّق منها إن رأيتها):</p>
<ul>
<li>إضافة <code>waitForTimeout</code>. هذا لا ينبغي أن يحدث أبدًا مع وكلاء Playwright الحاليين. فإن حدث، فالمعالِج يعوّض عن مشكلة توقيت لا يفهمها. أصلحها يدويًا بنمط الانتظار الصحيح.</li>
<li>إضعاف تأكيد. إن غيّر المعالِج <code>toHaveText('Thanks for rating!')</code> إلى <code>toBeVisible()</code>، فهو يخفي مشكلة. فإما أن نص الإشعار تغيّر (افحص التطبيق) أو أن المعالِج استسلم لمطابقة النص (أصلحها يدويًا).</li>
<li>وسم اختبار بـ<code>test.fixme()</code>. هذا يعني أن المعالِج لم يستطع إيجاد الإصلاح. تحقّق. هل الميزة معطلة؟ هل المحدد خاطئ جذريًا؟ المعالِج يخبرك أنه يحتاج إلى حكم بشري—فامنحه إياه.</li>
</ul>
<h2 id="the-break-and-heal-loop-حلقة-الكسر-والإصلاح"><bdi>The break-and-heal loop </bdi>(حلقة الكسر والإصلاح)</h2>
<p>حين تجري تغييرًا متعمدًا في الواجهة—إعادة تسمية زر، أو تغيير نص إشعار، أو تبديل مستوى عنوان—وتشغّل الاختبارات، ينبغي أن تفشل. وينبغي أن تكون الإخفاقات واضحة: محدد لا يجد عنصرًا لأن الاسم تغيّر، أو تأكيد لا يطابق لأن النص تغيّر.</p>
<p>ينبغي أن تكون رقعة المعالِج أدنى ما يمكن. فإن أعدت تسمية «Add to shelf» إلى «Save to library»، فعلى المعالِج أن يغيّر سلسلة واحدة بالضبط في المحدد. وإن غيّرت العنوان من <code>h1</code> إلى <code>h2</code>، فعليه أن يغيّر خيار <code>level</code> في <code>getByRole('heading', { level: 1 })</code> إلى <code>level: 2</code>.</p>
<p>إن أعاد المعالِج كتابة الاختبار كاملًا، أو أضاف منطق حلول ملتوية، أو أدخل دوال مساعدة جديدة—فتلك إشارة إلى أن الاختبار الأصلي كان مرتبطًا بإفراط بتفاصيل التنفيذ. فالاختبار المكتوب جيدًا يسهل علاجه لأن التغييرات جراحية. والاختبار المكتوب سيئًا يصعب علاجه لأن كل شيء متشابك.</p>
<p>بعد الإصلاح، أرجع تغيير الواجهة وشغّل الاختبارات مرة أخرى. ستفشل مجددًا (فهي تطابق الواجهة <em>المتغيرة</em> الآن). أصلح مرة أخرى. وينبغي أن تنتهي حيث بدأت. هذه الرحلة ذهابًا وإيابًا هي الدليل على أن المعالِج يحدّث المحددات والتأكيدات، لا يعيد كتابة المنطق.</p>
<h2 id="grading-criteria-معايير-الحكم"><bdi>Grading criteria </bdi>(معايير الحكم)</h2>
<p>هذا هو سلّم التقييم الذي أستخدمه عند تقييم اختبارات مولّدة بالوكيل:</p>
<table>
<thead>
<tr>
<th>المعيار</th>
<th>النجاح</th>
<th>الفشل</th>
</tr>
</thead>
<tbody>
<tr>
<td>المحددات</td>
<td>كلها <code>getByRole</code>/<code>getByLabel</code>/<code>getByText</code>، و<code>getByTestId</code> فقط للعناصر التي يتعذر تسميتها فعلًا</td>
<td>أي <code>page.locator()</code> بـCSS أو XPath</td>
</tr>
<tr>
<td>الانتظارات</td>
<td>صفر <code>waitForTimeout</code>، ويستخدم <code>toBeVisible</code>/<code>toHaveText</code>/<code>waitForResponse</code></td>
<td>أي مهلة سحرية</td>
</tr>
<tr>
<td>التأكيدات</td>
<td>محددة (<code>toHaveText</code>، <code>toHaveAttribute</code>) أفضل من العامة (<code>toBeVisible</code>)</td>
<td>تأكيدات أُضعفت كي تنجح</td>
</tr>
<tr>
<td>قابلية التتبع</td>
<td>تعليقات تشير إلى ملف المواصفة والسيناريو</td>
<td>لا صلة بالخطة</td>
</tr>
<tr>
<td>الزرع</td>
<td>يستخدم <code>resetShelfContent</code> أو ما يعادلها</td>
<td>يعتمد على حالة قاعدة البيانات المحيطة</td>
</tr>
<tr>
<td>المصادقة</td>
<td>يستخدم حالة التخزين عبر إعداد المشروع</td>
<td>يسجّل الدخول داخل الاختبار</td>
</tr>
</tbody>
</table>
<p>إن فشل اختبار مولّد في ثلاثة من هذه أو أكثر، فالخطة تحتاج إلى تحرير، لا الاختبار. عُد إلى المواصفة، واجعلها أكثر تحديدًا بشأن نمط التفاعل والنتائج المتوقعة، ثم أعد التوليد.</p>
<h2 id="the-higher-lesson-الدرس-الأعلى"><bdi>The higher lesson </bdi>(الدرس الأعلى)</h2>
<p>يتولى الوكلاء العمل الميكانيكي: استكشاف التطبيق، وتوليد المحددات، وترقيع المحددات المنزاحة. إنهم سريعون في الأجزاء المملة للبشر، وموثوقون في الأجزاء المتكررة.</p>
<p>لكنهم لا يعرفون <em>ماذا</em> يختبرون. لا يعرفون ما إذا كان تأكيد مُضعَّف مقبولًا أم خطيرًا. لا يعرفون ما إذا كانت <code>test.fixme()</code> تعني «الميزة معطلة» أو «لقد استسلمت». ذلك الحكم يبقى معك.</p>
<p>استخدم الوكلاء لتسرع. واستخدم عينيك لتصيب. والجمع بينهما أفضل من أي منهما وحده.</p>
<h2 id="additional-reading-قراءات-إضافية"><bdi>Additional reading </bdi>(قراءات إضافية)</h2>
<ul>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/lab-generate-and-heal-with-playwright-agents">مختبر: التوليد والإصلاح مع وكلاء Playwright</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/playwright-test-agents">وكلاء اختبار Playwright</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/locators-and-the-accessibility-hierarchy">المحددات وتسلسل الوصول</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/the-waiting-story">حكاية الانتظار</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/deterministic-state-and-test-isolation">الحالة الحتمية وعزل الاختبار</a></li>
</ul>
`,i={book:e,chapter:t,chapterTitle:n,slug:o,title:s,headings:d,html:a};export{e as book,t as chapter,n as chapterTitle,i as default,d as headings,a as html,o as slug,s as title};
