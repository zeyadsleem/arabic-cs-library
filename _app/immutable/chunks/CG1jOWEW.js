const e="kinney",t="self-testing-ai-agents",s="وكلاء ذكاء اصطناعي يختبرون أنفسهم",a="lab-triage-three-traces",n="مختبر",i=[{depth:2,id:"setup-الإعداد",text:"Setup (الإعداد)"},{depth:2,id:"your-task-مهمتك",text:"Your task (مهمتك)"},{depth:2,id:"acceptance-criteria-معايير-القبول",text:"Acceptance criteria (معايير القبول)"},{depth:2,id:"suggested-attack-order-ترتيب-الهجوم-المقترح",text:"Suggested attack order (ترتيب الهجوم المقترح)"},{depth:2,id:"bonus-write-the-fix-إضافة-اكتب-الإصلاح",text:"Bonus: write the fix (إضافة: اكتب الإصلاح)"},{depth:2,id:"what-not-to-do-ما-لا-تفعله",text:"What not to do (ما لا تفعله)"},{depth:2,id:"what-success-looks-like-كيف-يبدو-النجاح",text:"What success looks like (كيف يبدو النجاح)"},{depth:2,id:"additional-reading-قراءات-إضافية",text:"Additional reading (قراءات إضافية)"}],o=`<p>حان وقت تحصيل ما ادّخرته من الدرسين الأخيرين. <a href="https://stevekinney.com/courses/self-testing-ai-agents/reading-a-trace">قراءة تتبّع</a> علّمك الألواح الأربعة. و<a href="https://stevekinney.com/courses/self-testing-ai-agents/flaky-test-triage">فرز الاختبارات المتذبذبة</a> أعطاك التصنيف في أربع سلال. وهذا المختبر يطلب منك أن تطبّق الاثنين معًا، في الوقت نفسه، على ثلاثة تتبّعات حقيقية مولّدة من ثلاث مواصفات معطوبة عمدًا في بادئ Shelf.</p>
<p>المواصفات المعطوبة الثلاث تقيم في <code>tests/labs/broken-traces/</code>. وبادئ Shelf لا يتضمّن دالة المساعدة المولّدة للتتبّعات، وملف <code>playwright.config.ts</code> الجذري يتجاهل <code>tests/labs/**</code> افتراضيًا لتبقى حلقة البادئ الخضراء خضراء. وتبدأ كل مواصفة من هذه أيضًا بـ<code>test.skip()</code> كبوابة أمان — فعلى دالة المساعدة المولّدة أن تحذف ذلك الاستدعاء أو تلتفّ حوله قبل أن تشغّلها Playwright فعلًا وتُنتج تتبّعات فاشلة. وإضافةً إلى ذلك، فإن مشروع <code>labs-broken-traces</code> المستقبلي المشار إليه في تعليقات المواصفة غير معرَّف في <code>playwright.config.ts</code> الخاص بالبادئ بعد؛ وتضيفه في هذا المختبر إلى جانب دالة المساعدة المولّدة. هذا المختبر هو حيث تضيف <code>scripts/generate-lab-traces.mjs</code> (أو دالة مساعدة مكافئة) إضافةً إلى أي تجاوز تهيئة مؤقت تحتاجه لجعل تلك المواصفات قابلة للاكتشاف. ثم تولّد التتبّعات، وتفتحها في العارض، وتكتب تشخيصًا بأربعة حقول لكل تتبّع. والهدف ذاكرة عضلية: صنّف واستشهد، صنّف واستشهد، صنّف واستشهد، حتى يكفّ قراءة التتبّع عن أن يكون هندسة عكسية ويبدأ في أن يكون قراءة.</p>
<h2 id="setup-الإعداد"><bdi>Setup </bdi>(الإعداد)</h2>
<p>أولًا، أضف دالة المساعدة المولّدة باسم <code>scripts/generate-lab-traces.mjs</code> (أو ما يكافئها)، ثم وصّل لها سكربتًا في الحزمة:</p>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;scripts&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;traces:generate&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;node scripts/generate-lab-traces.mjs&quot;</span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<p>ثم من جذر مستودع Shelf:</p>
<pre><code class="language-bash">npm run traces:generate
</code></pre>
<p>تشغّل تلك الدالة المساعدة المواصفات المعطوبة عمدًا، وتتحمّل الخروج غير الصفري المتوقّع (فالمواصفات حمراء بالتصميم)، وتنسخ ملفات zip الثلاثة للتتبّعات إلى <code>playwright-report/lab-traces/</code>:</p>
<pre><code>playwright-report/lab-traces/
├── trace-a-config.zip
├── trace-b-race.zip
└── trace-c-stale-locator.zip
</code></pre>
<p>وإن كان أي من الملفات الثلاثة مفقودًا، فسيفشل السكربت بصوت عالٍ. وهذا يعني أن سقالة المختبر لم تعد متزامنة مع شيء ما — فقد أُصلحت المواصفة بالمصادفة، أو أُعيد تسمية المشروع، أو انحرف <code>outputDir</code>. افتح التتبّعات التي لديك وأبلغ عن خلل.</p>
<blockquote>
<p><strong>إعادة تشغيل المختبر</strong></p>
<p>إن أضفت دالة مساعدة <code>traces:clean</code>، فاجعلها تحذف <code>playwright-report/lab-traces/</code> لتستطيع التوليد من صفحة بيضاء. وهذا مفيد إن أردت توليد تتبّعات جديدة بعد تعديل المواصفات المعطوبة.</p>
</blockquote>
<h2 id="your-task-مهمتك"><bdi>Your task </bdi>(مهمتك)</h2>
<p>أنشئ ملفًا بجوار التتبّعات — مثل <code>playwright-report/lab-traces/triage.md</code> — وفيه تشخيص بأربعة حقول لكل واحد من التتبّعات الثلاثة. والحقول الأربعة:</p>
<ol>
<li><strong>اسم الخطوة الفاشلة</strong>. إن لم تستخدم المواصفة <code>test.step</code>، فاستخدم عنوان الاختبار مع رقم السطر. وإن استخدمت الخطوات، فاستخدم تسمية الخطوة.</li>
<li><strong>لوح الدليل الدامغ</strong>. واحد من: الخط الزمني، لقطة DOM، الشبكة، الطرفية. وهذا هو اللوح الذي يقيم فيه الدليل <em>المحدّد</em> الذي يفسّر الفشل. وعادةً توجد إجابة صحيحة واحدة بالضبط لكل تتبّع.</li>
<li><strong>أي من الأسباب الأربعة في <a href="https://stevekinney.com/courses/self-testing-ai-agents/flaky-test-triage">فرز الاختبارات المتذبذبة</a> ينطبق</strong>. واحد من: سباق التوقيت، تسريب الحالة المشتركة، تصيير معتمد على الترتيب / غموض المحدِّد، عدم تطابق التهيئة / المصادقة.</li>
<li><strong>الإصلاح المقترح</strong>. أقلّ تغيير في الشيفرة يحوّل هذا التتبّع الأحمر إلى أخضر — محدِّد بعينه، أو <code>waitForResponse</code> بعينه، أو تعديل بعينه في توصيل المشروع. لا «أصلح الاختبار». بل تغيير ملموس.</li>
</ol>
<p>وكل تشخيص عليه أن يستشهد <em>بدليل محدّد</em> من التتبّع: عنوان طلب شبكة، أو طابع زمني للقطة DOM، أو نص خطأ في الطرفية. فـ«يبدو أن الاختبار يفشل بسبب التوقيت» ليس تشخيصًا. أما «يعرض لوح الشبكة <code>PATCH /api/shelf/abc123</code> ما زال معلّقًا عند 1.21ث بينما عمل التحقّق عند 1.20ث» فهو تشخيص.</p>
<h2 id="acceptance-criteria-معايير-القبول"><bdi>Acceptance criteria </bdi>(معايير القبول)</h2>
<ul>
<li>يوجد <code>playwright-report/lab-traces/triage.md</code> وفيه تشخيص بأربعة حقول لكل واحد من التتبّعات الثلاثة.</li>
<li>يستشهد كل تشخيص بقطعة دليل محدّدة واحدة على الأقل (عنوان URL، أو طابع زمني، أو مقتطف DOM، أو نص من الطرفية) من اللوح ذي الصلة.</li>
<li>حقل <em>السبب</em> في كل تشخيص واحد من التسميات الأربعة من درس فرز الاختبارات المتذبذبة. لا «غير واضح» ولا «مختلط».</li>
<li>الإصلاح المقترح لكل تتبّع تغيير ملموس في الشيفرة، لا نيّة غامضة.</li>
</ul>
<h2 id="suggested-attack-order-ترتيب-الهجوم-المقترح"><bdi>Suggested attack order </bdi>(ترتيب الهجوم المقترح)</h2>
<p>افتح التتبّع A أولًا:</p>
<pre><code class="language-bash">npx playwright show-trace playwright-report/lab-traces/trace-a-config.zip
</code></pre>
<p>تَنقَّل في الألواح الأربعة بالترتيب. الخط الزمني، ثم لقطة DOM، ثم الشبكة، ثم الطرفية. أين الفعل الطويل بشكل غير متناسب؟ وكيف يبدو DOM عند الفشل؟ وما في لوح الشبكة؟ وما في الطرفية؟ سيشير الدليل إلى سلة. اكتب التشخيص.</p>
<p>ثم التتبّع B. النمط مشابه، لكن الإشارة تقيم في لوح مختلف. اتبع المسح الرباعي نفسه، ولاحظ كيف تكون إجابتك <em>الثانية</em> في مكان مختلف عن الأولى. فهذه هي المهارة التي يدرّبها هذا المختبر — أن تكفّ عن النظر إلى اللوح نفسه أولًا كل مرة.</p>
<p>ثم التتبّع C. وهذا مختلف مرة أخرى. ويجب أن ينتهي تشخيصك إلى الاستشهاد بشيء من لوح الأخطاء أو الطرفية، أو من لقطة DOM، لا من الخط الزمني.</p>
<h2 id="bonus-write-the-fix-إضافة-اكتب-الإصلاح"><bdi>Bonus: write the fix </bdi>(إضافة: اكتب الإصلاح)</h2>
<p>من أجل واحد من التتبّعات الثلاثة على الأقل، تجاوز التشخيص وأصلح المواصفة فعلًا. فالمواصفات المعطوبة تقيم في <code>tests/labs/broken-traces/</code>. عدّل الملف، وشغّل <code>npm run traces:generate</code> مرة أخرى، وتأكّد من أن المولّد يشكو من أن تتبّع مواصفتك «المصلَحة» مفقود — لأن المواصفة نجحت، فلم تكتب Playwright ملف <code>trace.zip</code> لتشغيل فاشل.</p>
<p>وتلك هي الإشارة: حين يختفي التتبّع، يكون الاختبار أخضر. فالمولّد يخبرك أن الإصلاح نجح.</p>
<p>وأعد الإصلاح قبل الإيداع. فالمواصفات المعطوبة تجهيزات للمختبر؛ ومن المفترض أن تبقى معطوبة.</p>
<h2 id="what-not-to-do-ما-لا-تفعله"><bdi>What not to do </bdi>(ما لا تفعله)</h2>
<ul>
<li>لا تستشهد بـ«بدا الأمر كحالة تسابق» دون حقيقة من لوح الشبكة تسنده.</li>
<li>لا تصنّف في سلتين. فلكل تتبّع سبب أولي واحد. اختر واحدًا.</li>
<li>لا تتجاوز لوح الطرفية في تتبّع لمجرد أن الاختبار لا يستخدم <code>console.log</code>. فأخطاء المتصفّح تحطّ هناك أيضًا.</li>
<li>لا تقترح <code>retries: 3</code> كإصلاح. فأنت للتوّ أنفقت الدرس السابق كله في تعلّم لماذا ذلك مسكّن للألم.</li>
</ul>
<h2 id="what-success-looks-like-كيف-يبدو-النجاح"><bdi>What success looks like </bdi>(كيف يبدو النجاح)</h2>
<p>بعد التتبّع الأول، تكون تعمل في الألواح بمنهجية وتكتب تشخيصًا حقيقيًا. وبعد الثاني، تكون قد لاحظت أن الدليل الدامغ يقيم في ألواح مختلفة لأخطاء مختلفة. وبعد الثالث، تستطيع تصنيف فشل في أقل من دقيقة دون التمرير هنا وهناك بلا هدف.</p>
<p>وحين تعود إلى هذا المختبر بعد أسبوع وتعيد توليد التتبّعات، تستطيع أن تمشي الثلاثة في عشر دقائق. تلك هي الذاكرة العضلية. وذلك هو الهدف.</p>
<h2 id="additional-reading-قراءات-إضافية"><bdi>Additional reading </bdi>(قراءات إضافية)</h2>
<ul>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/reading-a-trace">قراءة تتبّع</a> — الدرس الذي يشرح معنى كل لوح.</li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/flaky-test-triage">فرز الاختبارات المتذبذبة: حين تخدعك إعادة المحاولات</a> — تصنيف السلال الأربع الذي تصنّف فيه.</li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/failure-dossiers-what-agents-actually-need-from-a-red-build">ملفّات الفشل: ما يحتاجه الوكلاء فعلًا من بناء أحمر</a> — حيث يصبح التشخيص الرباعي الذي تكتبه هو الأثر المنظّم الذي يستخدمه الوكيل فعلًا.</li>
</ul>
`,c={book:e,chapter:t,chapterTitle:s,slug:a,title:n,headings:i,html:o};export{e as book,t as chapter,s as chapterTitle,c as default,i as headings,o as html,a as slug,n as title};
