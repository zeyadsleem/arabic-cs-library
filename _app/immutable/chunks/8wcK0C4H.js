const s="kinney",e="self-testing-ai-agents",t="وكلاء ذكاء اصطناعي يختبرون أنفسهم",a="lab-tag-and-step-annotate-the-shelf-suite",n="مختبر",p=[{depth:2,id:"the-starting-point-نقطة-البداية",text:"The starting point (نقطة البداية)"},{depth:2,id:"your-task-مهمتك",text:"Your task (مهمتك)"},{depth:2,id:"acceptance-criteria-معايير-القبول",text:"Acceptance criteria (معايير القبول)"},{depth:2,id:"suggested-attack-order-ترتيب-الهجوم-المقترح",text:"Suggested attack order (ترتيب الهجوم المقترح)"},{depth:2,id:"extra-goals-أهداف-إضافية",text:"Extra goals (أهداف إضافية)"},{depth:2,id:"what-success-looks-like-كيف-يبدو-النجاح",text:"What success looks like (كيف يبدو النجاح)"},{depth:2,id:"additional-reading-قراءات-إضافية",text:"Additional reading (قراءات إضافية)"}],c=`<p>مواصفتان من مواصفات Shelf — <code>tests/smoke.spec.ts</code> في البادئ و<code>tests/rate-book.spec.ts</code> الذي بنيته في المختبر السابق — تعملان على ما يرام. تنجحان كل مرة، وتصلان إلى نقاط النهاية الصحيحة، وتتحقّقان من النتائج الصحيحة. لكنهما أيضًا تفشلان كأنهما تعاقبانك حين تفشلان. لا خطوات، ولا وسوم، ولا تعليقات توضيحية، ولا شيء يساعد مُلخِّص ملفّ الفشل على تحويل بناء أحمر إلى شيء يستطيع الوكيل إصلاحه.</p>
<blockquote>
<p><strong>المتطلب السابق: مختبر تحصين اختبار تقييم الكتاب المتذبذب</strong></p>
<p>ملف <code>tests/rate-book.spec.ts</code> ينتجه <a href="https://stevekinney.com/courses/self-testing-ai-agents/lab-harden-the-flaky-rate-book-test">مختبر تحصين اختبار تقييم الكتاب المتذبذب</a>، لا بادئ Shelf. شغّل هذا المختبر بعد إتمام مختبر تحصين اختبار تقييم الكتاب المتذبذب؛ وإلا فاحصر العمل في <code>tests/smoke.spec.ts</code> وحده، وعُد إلى قطع تقييم الكتاب حين يوجد ذلك الملف.</p>
</blockquote>
<p>ومهمتك في هذا المختبر أن تزوّد المواصفتين بـ<code>test.step</code> بأثر رجعي، وتوسمهما وسمًا صحيحًا، وتضيف تعليقًا توضيحيًا واحدًا على الأقل، وتُدخل تحقّقًا واحدًا بـ<code>expect.soft</code> حيث يفيد فعلًا. ثم أثبت النتيجة بتشغيل <code>--grep @critical</code> ومشاهدة المجموعة الفرعية التي تتوقّع ظهورها.</p>
<h2 id="the-starting-point-نقطة-البداية"><bdi>The starting point </bdi>(نقطة البداية)</h2>
<p>افتح <code>tests/smoke.spec.ts</code> و(على افتراض أنك أكملت مختبر تحصين تقييم الكتاب) <code>tests/rate-book.spec.ts</code>. الملفان ينجحان اليوم. ولا واحد منهما فيه أي من الأشياء الأربعة التي غطّاها الدرس.</p>
<p>وتحديدًا:</p>
<ul>
<li>لا أغلفة <code>test.step</code> في أي مكان. فكل اختبار تسلسل مسطّح من <code>page.goto</code> وسلاسل محدِّدات وتحقّقات.</li>
<li>لا <code>tag</code> على أي توقيع اختبار.</li>
<li>لا استدعاءات <code>test.info().annotations.push(...)</code>.</li>
<li>لا <code>expect.soft</code> — فكل تحقّق يتوقّف عند أول فشل.</li>
</ul>
<p>عُدّ ما هو ناقص. أنا أعدّ أربعة أشياء لكل اختبار. ومهمتك أن تعيدها.</p>
<blockquote>
<p><strong>غير مُدمِّر</strong></p>
<p>أنت تعدّل مواصفات الإنتاج هذه المرة. شغّل <code>npm run test</code> كاملًا بعد كل جولة لتتأكّد من أن المجموعة ما زالت خضراء. وفكرة هذا المختبر كلها أن تستقرّ في <code>main</code> دون كسر شيء.</p>
</blockquote>
<h2 id="your-task-مهمتك"><bdi>Your task </bdi>(مهمتك)</h2>
<ol>
<li>غلّف كل فعل مستخدم في المستوى الأعلى في كل اختبار بـ<code>test.step('...', async () =&gt; { ... })</code>. ويجب أن تكون التسمية مقروءة كسطر في سجل CI — «افتح الرفّ»، «أرسل 4 نجوم»، «تحقّق من بقاء التقييم عبر API»، لا «الخطوة 1» ولا «افعل الشيء».</li>
<li>وسّم كل اختبار بواحد على الأقل من <code>@critical</code> أو <code>@slow</code> أو <code>@flaky-quarantine</code>. واختبار تقييم الكتاب (من مختبر تحصين تقييم الكتاب السابق) هو <code>@critical</code>. ويجب أن يكون واحد من اختبارات الدخان <code>@critical</code> أيضًا. ودافع عن الباقي.</li>
<li>أضف تعليقًا توضيحيًا إلى اختبار تقييم الكتاب يربط إلى عنوان URL مزيّف لمشكلة GitHub خاصة بالتذبذب التاريخي لذلك الاختبار. واستخدم <code>type: 'issue'</code>.</li>
<li>اعثر على موضع واحد يكون فيه التحقّق يفحص <em>قائمة أشياء يجب أن تكون كلها صحيحة</em> بعد فعل، وأعد كتابة ذلك الجزء ليستخدم <code>expect.soft</code>. وتحقيقات روابط التنقّل في اختبار الدخان هي المرشّح الطبيعي.</li>
<li>شغّل <code>npx playwright test --grep @critical</code> وتأكّد من أن المجموعة الفرعية الحرجة وحدها تعمل. ثم شغّل <code>npm run test</code> كاملًا وتأكّد من أن المجموعة ما زالت خضراء.</li>
</ol>
<h2 id="acceptance-criteria-معايير-القبول"><bdi>Acceptance criteria </bdi>(معايير القبول)</h2>
<p>من جذر مستودع Shelf:</p>
<pre><code class="language-bash">npm run <span class="hljs-built_in">test</span>
</code></pre>
<p>يجب أن ينجح كما كان. فأنت لا تغيّر السلوك، بل تغيّر <em>الحكاية</em> التي يرويها كل اختبار.</p>
<pre><code class="language-bash">npx playwright <span class="hljs-built_in">test</span> --grep @critical
</code></pre>
<p>يجب أن يشغّل مجموعة فرعية صارمة من الاختبارات (اختبار تقييم الكتاب على الأقل، وأي اختبارات دخان وسمتها حرجة). ولا يجب أن يكون في مصفوفة وسوم أي اختبار مُستبعَد من المجموعة <code>@critical</code>.</p>
<pre><code class="language-bash">rg <span class="hljs-string">&quot;test\\.step\\(&quot;</span> tests/smoke.spec.ts tests/rate-book.spec.ts
</code></pre>
<p>يجب أن يعيد نتيجتين على الأقل لكل اختبار. (إن لم تكن قد أنزلت مختبر تحصين تقييم الكتاب بعد، فاحصر هذه الفحوص في <code>tests/smoke.spec.ts</code> وحده — فملف <code>tests/rate-book.spec.ts</code> ينتجه ذلك المختبر السابق.)</p>
<pre><code class="language-bash">rg <span class="hljs-string">&quot;annotations\\.push&quot;</span> tests/rate-book.spec.ts
</code></pre>
<p>يجب أن يعيد نتيجة واحدة على الأقل. (ومرة أخرى، هذا يفترض وجود <code>tests/rate-book.spec.ts</code> من مختبر تحصين تقييم الكتاب السابق.)</p>
<pre><code class="language-bash">rg <span class="hljs-string">&quot;expect\\.soft&quot;</span> tests/smoke.spec.ts
</code></pre>
<p>يجب أن يعيد نتيجة واحدة على الأقل.</p>
<h2 id="suggested-attack-order-ترتيب-الهجوم-المقترح"><bdi>Suggested attack order </bdi>(ترتيب الهجوم المقترح)</h2>
<p>ابدأ باختبار تقييم الكتاب لأنه أبسط. اختبار واحد، وتدفّق واحد، وأربع خطوات طبيعية: افتح الرفّ، وافتح نافذة تقييم الكتاب، وأرسل التقييم، وتحقّق من بقاء التقييم. غلّف كل واحدة بـ<code>test.step</code>، وشغّل المجموعة، وأودِع.</p>
<p>ثم وسّمه <code>@critical</code>. هذا سطر واحد على توقيع الاختبار. شغّل <code>--grep @critical</code> وتأكّد من ظهوره. أودِع.</p>
<p>انتقل إلى مواصفة الدخان. وسّم اختبار دخان الصفحة الرئيسية <code>@critical</code> — فهو الوجه العام للبادئ. ووسّم اختبار دخان إعادة التوجيه من المسار المحمي <code>@critical</code> أيضًا، إلّا إن استطعت أن تدافع عن كونه <code>@slow</code> لسبب ما. أضف الخطوات. وكتلة «تحقّق من التنقّل العام» في الاختبار الأول حدّ طبيعي للخطوة لأن لها نية واضحة.</p>
<p>والآن التعليق التوضيحي. ضعه على اختبار تقييم الكتاب وأضف:</p>
<pre><code class="language-typescript">test.<span class="hljs-title function_">info</span>().<span class="hljs-property">annotations</span>.<span class="hljs-title function_">push</span>({
  <span class="hljs-attr">type</span>: <span class="hljs-string">&#x27;issue&#x27;</span>,
  <span class="hljs-attr">description</span>: <span class="hljs-string">&#x27;https://github.com/stevekinney/shelf-life/issues/TBD&#x27;</span>,
});
</code></pre>
<p>يمكن أن يكون العنوان مزيّفًا. أما الشكل فيجب أن يكون حقيقيًا.</p>
<p>وأخيرًا التحقّق اللين. فاختبار دخان الصفحة الرئيسية يفحص بالفعل عدة روابط تنقّل على التوالي. أعد كتابة تلك الكتلة بـ<code>expect.soft</code> ليُبلِّغ الفشل عن كل رابط غير مطابق بدلًا من التوقّف عند الأول. شغّل المجموعة. أودِع.</p>
<h2 id="extra-goals-أهداف-إضافية"><bdi>Extra goals </bdi>(أهداف إضافية)</h2>
<p>اكتب مقتطف مُبلِّغ مخصّصًا صغيرًا يطبع أسماء <code>test.step</code> للاختبارات الفاشلة وحدها، صالحًا للصق في ملفّ الفشل. إنه نحو 30 سطرًا من TypeScript:</p>
<pre><code class="language-typescript"><span class="hljs-comment">// tests/reporters/step-reporter.ts</span>
<span class="hljs-keyword">import</span> <span class="hljs-keyword">type</span> { <span class="hljs-title class_">Reporter</span>, <span class="hljs-title class_">TestCase</span>, <span class="hljs-title class_">TestResult</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@playwright/test/reporter&#x27;</span>;

<span class="hljs-keyword">class</span> <span class="hljs-title class_">StepReporter</span> <span class="hljs-keyword">implements</span> <span class="hljs-title class_">Reporter</span> {
  <span class="hljs-title function_">onTestEnd</span>(<span class="hljs-params"><span class="hljs-attr">test</span>: <span class="hljs-title class_">TestCase</span>, <span class="hljs-attr">result</span>: <span class="hljs-title class_">TestResult</span></span>) {
    <span class="hljs-keyword">if</span> (result.<span class="hljs-property">status</span> !== <span class="hljs-string">&#x27;failed&#x27;</span>) <span class="hljs-keyword">return</span>;
    process.<span class="hljs-property">stderr</span>.<span class="hljs-title function_">write</span>(<span class="hljs-string">\`\\n[<span class="hljs-subst">\${test.title}</span>]\\n\`</span>);
    <span class="hljs-keyword">for</span> (<span class="hljs-keyword">const</span> step <span class="hljs-keyword">of</span> result.<span class="hljs-property">steps</span>) {
      process.<span class="hljs-property">stderr</span>.<span class="hljs-title function_">write</span>(<span class="hljs-string">\`  - <span class="hljs-subst">\${step.title}</span> (<span class="hljs-subst">\${step.duration}</span>ms)\\n\`</span>);
    }
  }
}

<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-title class_">StepReporter</span>;
</code></pre>
<p>وصّله بتهيئة Playwright مؤقتة خاصة بالمختبر، أو أضفه إلى التهيئة الرئيسية أثناء تجربتك، وشغّل شريحة المختبر لتراه في العمل.</p>
<h2 id="what-success-looks-like-كيف-يبدو-النجاح"><bdi>What success looks like </bdi>(كيف يبدو النجاح)</h2>
<p>تشغّل اختبار تقييم الكتاب، وتكسر تحقّقًا واحدًا عمدًا (غيّر <code>4</code> إلى <code>5</code> في خطوة التقييم)، فتقول رسالة الفشل الآن أي خطوة انفجرت، وأي وسيط لم يطابق، و— عبر التعليق التوضيحي — بأي مشكلة تُربط الحادثة. ويلتقط مُلخِّص ملفّ الفشل ذلك كله مجانًا. بلا توصيلات إضافية.</p>
<p>ثم تُصلح الاختبار، وتشغّل المجموعة كاملة، وتودِع.</p>
<h2 id="additional-reading-قراءات-إضافية"><bdi>Additional reading </bdi>(قراءات إضافية)</h2>
<ul>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/test-step-tags-annotations">test.step والوسوم والتعليقات التوضيحية</a> — الدرس الذي يطبّقه هذا المختبر.</li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/failure-dossiers-what-agents-actually-need-from-a-red-build">ملفّات الفشل: ما يحتاجه الوكلاء فعلًا من بناء أحمر</a> — حيث تُلتقط مخرجات <code>test.step</code> لملفّ الفشل.</li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/reading-a-trace">قراءة تتبّع</a> — يعرض عارض التتبّع كتل <code>test.step</code> أقسامًا قابلة للطيّ، وهي أسرع طريقة لرؤية شكل الاختبار المؤهَّل من الداخل الآن.</li>
</ul>
`,o={book:s,chapter:e,chapterTitle:t,slug:a,title:n,headings:p,html:c};export{s as book,e as chapter,t as chapterTitle,o as default,p as headings,c as html,a as slug,n as title};
