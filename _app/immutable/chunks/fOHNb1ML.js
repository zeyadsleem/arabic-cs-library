const s="kinney",a="self-testing-ai-agents",n="وكلاء ذكاء اصطناعي يختبرون أنفسهم",e="build-a-failure-dossier-for-shelf-solution",t="الحل",l=[{depth:2,id:"what-you-add-ما-الذي-تضيفه",text:"What you add (ما الذي تضيفه)"},{depth:3,id:"playwrightconfigts-retention-settings-إعدادات-الاحتفاظ-بالمخرجات",text:"playwright.config.ts — retention settings (إعدادات الاحتفاظ بالمخرجات)"},{depth:3,id:"testsfixturests-passing-through-controller-output-تمرير-مخرجات-وحدة-التحكم",text:"tests/fixtures.ts — passing through controller output (تمرير مخرجات وحدة التحكّم)"},{depth:3,id:"scriptssummarize-failure-dossierts-the-dossier-script-سكربت-ملف-الإخفاق",text:"scripts/summarize-failure-dossier.ts — the dossier script (سكربت ملف الإخفاق)"},{depth:2,id:"what-you-still-need-to-run-ما-يبقى-عليك-تشغيله",text:"What you still need to run (ما يبقى عليك تشغيله)"},{depth:3,id:"generate-a-green-dossier-first-ولد-ملف-إخفاق-أخضر-أولا",text:"Generate a green dossier first (ولّد ملف إخفاق أخضر أولًا)"},{depth:3,id:"the-deliberate-break-experiment-تجربة-الكسر-المتعمد",text:"The deliberate break experiment (تجربة الكسر المتعمّد)"},{depth:3,id:"revert-and-confirm-it-goes-green-تراجع-وتأكد-من-الاخضرار",text:"Revert and confirm it goes green (تراجع وتأكّد من الاخضرار)"},{depth:3,id:"the-agent-loop-حلقة-الوكيل",text:"The agent loop (حلقة الوكيل)"},{depth:2,id:"patterns-to-take-with-you-أنماط-تأخذها-معك",text:"Patterns to take with you (أنماط تأخذها معك)"},{depth:2,id:"additional-reading-قراءات-إضافية",text:"Additional reading (قراءات إضافية)"}],p=`<p><strong>failure dossier (ملف الإخفاق)</strong> (failure dossier) هو الفرق بين وكيل يقول «فشلت الاختبارات» ووكيل يقول «فشل اختبار نافذة تسجيل التقييم في السطر 47 لأن زر الحفظ لم يكن مرئيًا خلال 5 ثوانٍ — ها هي لقطة الشاشة، وها هو التتبّع، وها هو الأمر الدقيق لإعادة إنتاجه». فالاستجابة الأولى تبدأ محادثة، والثانية تبدأ إصلاحًا.</p>
<p>لا يوفّر مشروع Shelf الابتدائي هذه البنية التحتية. وهذا التمرين يعيد وصلها: إعداد Playwright يحتفظ بالمخرجات الصحيحة، وبديل (fixture) يمرّر ضجيج وحدة تحكّم المتصفح، وسكربت يقرأ تقرير JSON ويعرض ملف إخفاق منظّمًا بصيغة markdown.</p>
<h2 id="what-you-add-ما-الذي-تضيفه"><bdi>What you add </bdi>(ما الذي تضيفه)</h2>
<h3 id="playwrightconfigts-retention-settings-إعدادات-الاحتفاظ-بالمخرجات"><bdi><code>playwright.config.ts</code> — retention settings </bdi>(إعدادات الاحتفاظ بالمخرجات)</h3>
<p>ثلاثة إعدادات في كتلة <code>use</code> تتحكّم في ما يحفظه Playwright عند فشل اختبار:</p>
<pre><code class="language-typescript"><span class="hljs-attr">use</span>: {
  <span class="hljs-attr">baseURL</span>: <span class="hljs-string">&#x27;http://127.0.0.1:4173&#x27;</span>,
  <span class="hljs-attr">trace</span>: <span class="hljs-string">&#x27;retain-on-failure&#x27;</span>,
  <span class="hljs-attr">screenshot</span>: <span class="hljs-string">&#x27;only-on-failure&#x27;</span>,
  <span class="hljs-attr">video</span>: <span class="hljs-string">&#x27;retain-on-failure&#x27;</span>,
},
</code></pre>
<ul>
<li>يسجّل <strong><code>trace: 'retain-on-failure'</code></strong> تتبّعًا كاملًا لكل اختبار لكنه لا <em>يحتفظ</em> به إلا عندما يفشل الاختبار. تشمل التتبّعات لقطات DOM عند كل إجراء، وطلبات الشبكة، وسجلات وحدة التحكّم. وهي أكثر مخرجات التنقيح فائدةً من بين كل ما ينتجه Playwright.</li>
<li>تلتقط <strong><code>screenshot: 'only-on-failure'</code></strong> لقطة شاشة في لحظة الفشل. وهذا هو الدليل على «كيف كانت الصفحة تبدو فعلًا؟».</li>
<li>يسجّل <strong><code>video: 'retain-on-failure'</code></strong> فيديو، لكنه لا يحتفظ به إلا عند الفشل، مثل التتبّعات. والفيديو أثقل من التتبّعات، لكنه يُظهر أحيانًا مشكلات مرتبطة بالتوقيت تفوتها اللقطة.</li>
</ul>
<p>إعداد المُبلِّغ (reporter) لا يقل أهمية:</p>
<pre><code class="language-typescript"><span class="hljs-attr">reporter</span>: [
  [<span class="hljs-string">&#x27;html&#x27;</span>, { <span class="hljs-attr">open</span>: <span class="hljs-string">&#x27;never&#x27;</span>, <span class="hljs-attr">outputFolder</span>: <span class="hljs-string">&#x27;playwright-report/html&#x27;</span> }],
  [<span class="hljs-string">&#x27;json&#x27;</span>, { <span class="hljs-attr">outputFile</span>: <span class="hljs-string">&#x27;playwright-report/report.json&#x27;</span> }],
  [<span class="hljs-string">&#x27;list&#x27;</span>],
],
</code></pre>
<p>مُبلِّغ <code>json</code> هو ما يقرأه سكربت failure dossier. وبدونه لا يوجد تقرير قابل للقراءة آليًا لتلخيصه. أما مُبلِّغ <code>html</code> فللبشر الذين يريدون تصفّح الإخفاقات تفاعليًا. ومُبلِّغ <code>list</code> يطبع النتائج في الطرفية أثناء التشغيل.</p>
<h3 id="testsfixturests-passing-through-controller-output-تمرير-مخرجات-وحدة-التحكم"><bdi><code>tests/fixtures.ts</code> — passing through controller output </bdi>(تمرير مخرجات وحدة التحكّم)</h3>
<pre><code class="language-typescript"><span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> test = base.<span class="hljs-title function_">extend</span>({
  <span class="hljs-attr">page</span>: <span class="hljs-title function_">async</span> ({ page }, use) =&gt; {
    page.<span class="hljs-title function_">on</span>(<span class="hljs-string">&#x27;console&#x27;</span>, <span class="hljs-function">(<span class="hljs-params">message</span>) =&gt;</span> {
      <span class="hljs-keyword">const</span> messageType = message.<span class="hljs-title function_">type</span>();
      <span class="hljs-keyword">if</span> (messageType === <span class="hljs-string">&#x27;error&#x27;</span> || messageType === <span class="hljs-string">&#x27;warning&#x27;</span>) {
        <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">error</span>(<span class="hljs-string">\`[browser <span class="hljs-subst">\${messageType}</span>] <span class="hljs-subst">\${message.text()}</span>\`</span>);
      }
    });

    page.<span class="hljs-title function_">on</span>(<span class="hljs-string">&#x27;pageerror&#x27;</span>, <span class="hljs-function">(<span class="hljs-params">error</span>) =&gt;</span> {
      <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">error</span>(<span class="hljs-string">\`[browser pageerror] <span class="hljs-subst">\${error.message}</span>\`</span>);
    });

    page.<span class="hljs-title function_">on</span>(<span class="hljs-string">&#x27;requestfailed&#x27;</span>, <span class="hljs-function">(<span class="hljs-params">request</span>) =&gt;</span> {
      <span class="hljs-keyword">const</span> failureText = request.<span class="hljs-title function_">failure</span>()?.<span class="hljs-property">errorText</span> ?? <span class="hljs-string">&#x27;unknown error&#x27;</span>;
      <span class="hljs-keyword">if</span> (failureText.<span class="hljs-title function_">includes</span>(<span class="hljs-string">&#x27;ERR_ABORTED&#x27;</span>) || failureText.<span class="hljs-title function_">includes</span>(<span class="hljs-string">&#x27;NS_BINDING_ABORTED&#x27;</span>)) {
        <span class="hljs-keyword">return</span>;
      }
      <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">error</span>(<span class="hljs-string">\`[network failed] <span class="hljs-subst">\${request.method()}</span> <span class="hljs-subst">\${request.url()}</span> - <span class="hljs-subst">\${failureText}</span>\`</span>);
    });

    page.<span class="hljs-title function_">on</span>(<span class="hljs-string">&#x27;response&#x27;</span>, <span class="hljs-function">(<span class="hljs-params">response</span>) =&gt;</span> {
      <span class="hljs-keyword">if</span> (response.<span class="hljs-title function_">status</span>() &gt;= <span class="hljs-number">400</span>) {
        <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">error</span>(
          <span class="hljs-string">\`[network <span class="hljs-subst">\${response.status()}</span>] <span class="hljs-subst">\${response.request().method()}</span> <span class="hljs-subst">\${response.url()}</span>\`</span>,
        );
      }
    });

    <span class="hljs-keyword">await</span> <span class="hljs-title function_">use</span>(page);
  },
});
</code></pre>
<p>هذا البديل يلفّ <code>page</code> في كل اختبار ليمرّر ضجيج جانب المتصفح إلى stderr في Node. ولماذا يهمّ هذا في failure dossier؟ لأن الأسطر الممرَّرة تظهر في مخرجات مُبلِّغ Playwright، وفي تقرير HTML، وفي تقرير JSON. وبدون ذلك، فإن <code>console.error('Cannot read properties of undefined')</code> الذي يحدث في المتصفح سيبقى غير مرئي في failure dossier — سينتهي الاختبار بمهلة فقط، ولن تكون لديك أي فكرة عن السبب.</p>
<p>مرشّح <code>ERR_ABORTED</code> / <code>NS_BINDING_ABORTED</code> موجود لأن هذه إلغاءات تنقّل طبيعية. وتمريرها سيخلق ضجيجًا يحجب الإخفاقات الحقيقية.</p>
<h3 id="scriptssummarize-failure-dossierts-the-dossier-script-سكربت-ملف-الإخفاق"><bdi><code>scripts/summarize-failure-dossier.ts</code> — the dossier script </bdi>(سكربت ملف الإخفاق)</h3>
<p>هذا هو جوهر التمرين. يقرأ <code>playwright-report/report.json</code>، ويمشي في شجرة مجموعات الاختبارات، ويجمع الإخفاقات، ويعرض ملف markdown.</p>
<p>تعريفات الأنواع تعكس بنية تقرير JSON في Playwright:</p>
<pre><code class="language-typescript"><span class="hljs-keyword">type</span> <span class="hljs-title class_">FailureSummary</span> = {
  <span class="hljs-attr">title</span>: <span class="hljs-built_in">string</span>;
  <span class="hljs-attr">file</span>: <span class="hljs-built_in">string</span>;
  <span class="hljs-attr">line</span>: <span class="hljs-built_in">number</span> | <span class="hljs-literal">null</span>;
  <span class="hljs-attr">projectName</span>: <span class="hljs-built_in">string</span>;
  <span class="hljs-attr">errorMessage</span>: <span class="hljs-built_in">string</span>;
  <span class="hljs-attr">screenshotPath</span>: <span class="hljs-built_in">string</span> | <span class="hljs-literal">null</span>;
  <span class="hljs-attr">tracePath</span>: <span class="hljs-built_in">string</span> | <span class="hljs-literal">null</span>;
  <span class="hljs-attr">videoPath</span>: <span class="hljs-built_in">string</span> | <span class="hljs-literal">null</span>;
};
</code></pre>
<p>هذا هو المخطّط لكل مُدخل إخفاق. وكل ما يحتاجه الوكيل ليفهم الإخفاق ويعيد إنتاجه ويصلحه مُلتقَط هنا.</p>
<p>منطق المشي في المجموعات عودي لأن Playwright يُدخل المجموعات بعمق غير محدود (ملف ← describe ← describe ← اختبار):</p>
<pre><code class="language-typescript"><span class="hljs-keyword">const</span> collectSpecs = (<span class="hljs-attr">suites</span>: <span class="hljs-title class_">PlaywrightSuite</span>[]): <span class="hljs-title class_">PlaywrightSpec</span>[] =&gt; {
  <span class="hljs-keyword">return</span> suites.<span class="hljs-title function_">flatMap</span>(<span class="hljs-function">(<span class="hljs-params">suite</span>) =&gt;</span> [...(suite.<span class="hljs-property">specs</span> ?? []), ...<span class="hljs-title function_">collectSpecs</span>(suite.<span class="hljs-property">suites</span> ?? [])]);
};
</code></pre>
<p>اختيار لقطة الشاشة له رأي في أي صورة هي الأنفع:</p>
<pre><code class="language-typescript"><span class="hljs-keyword">const</span> pickFailureScreenshot = (<span class="hljs-attr">attachments</span>: <span class="hljs-title class_">PlaywrightAttachment</span>[] | <span class="hljs-literal">undefined</span>): <span class="hljs-built_in">string</span> | <span class="hljs-function"><span class="hljs-params">null</span> =&gt;</span> {
  <span class="hljs-keyword">const</span> isImage = (<span class="hljs-attr">attachment</span>: <span class="hljs-title class_">PlaywrightAttachment</span>): <span class="hljs-function"><span class="hljs-params">boolean</span> =&gt;</span>
    attachment.<span class="hljs-property">contentType</span>?.<span class="hljs-title function_">startsWith</span>(<span class="hljs-string">&#x27;image/&#x27;</span>) === <span class="hljs-literal">true</span>;
  <span class="hljs-keyword">const</span> <span class="hljs-title function_">byNamePreference</span> = (<span class="hljs-params"><span class="hljs-attr">name</span>: <span class="hljs-built_in">string</span></span>) =&gt;
    (attachments ?? []).<span class="hljs-title function_">find</span>(
      <span class="hljs-function">(<span class="hljs-params">attachment</span>) =&gt;</span> <span class="hljs-title function_">isImage</span>(attachment) &amp;&amp; attachment.<span class="hljs-property">name</span>?.<span class="hljs-title function_">includes</span>(name) === <span class="hljs-literal">true</span>,
    );
  <span class="hljs-keyword">return</span> (
    <span class="hljs-title function_">byNamePreference</span>(<span class="hljs-string">&#x27;diff&#x27;</span>)?.<span class="hljs-property">path</span> ??
    <span class="hljs-title function_">byNamePreference</span>(<span class="hljs-string">&#x27;actual&#x27;</span>)?.<span class="hljs-property">path</span> ??
    <span class="hljs-title function_">pickAttachment</span>(attachments, isImage) ??
    <span class="hljs-literal">null</span>
  );
};
</code></pre>
<p>عندما يجري Playwright اختبار مقارنة بصرية، يولّد ثلاث صور: <code>expected</code> و<code>actual</code> و<code>diff</code>. وصورة <code>diff</code> تُبرز بالضبط ما تغيّر، لذا هي الأكثر قابلية للتنفيذ. وصورة <code>actual</code> تُظهر كيف كانت الصفحة تبدو. أما خط الأساس <code>expected</code> فهو الأقل فائدةً في تنقيح إخفاق. وتجرّب الدالة هذه الصور بهذا الترتيب، ثم ترجع إلى أي مرفق صورة في الإخفاقات غير البصرية التي تملك لقطة شاشة عامة فقط.</p>
<p>failure dossier المعروض لكل إخفاق يتضمّن أمر إعادة إنتاج:</p>
<pre><code class="language-typescript"><span class="hljs-keyword">const</span> projectFlag = failure.<span class="hljs-property">projectName</span> ? <span class="hljs-string">\`--project=<span class="hljs-subst">\${failure.projectName}</span> \`</span> : <span class="hljs-string">&#x27;&#x27;</span>;
<span class="hljs-keyword">const</span> reproduceCommand = <span class="hljs-string">\`npx playwright test <span class="hljs-subst">\${projectFlag}</span><span class="hljs-subst">\${failure.file}</span> -g <span class="hljs-subst">\${<span class="hljs-built_in">JSON</span>.stringify(failure.title)}</span>\`</span>;
</code></pre>
<p>هذا هو السطر الذي يمكن للوكيل (أو لك) نسخه ولصقه لإعادة تشغيل الاختبار الفاشل وحده. فعلم <code>--project</code> يستهدف إعداد المتصفح الصحيح <em>عندما يعرّف المستودع مشروعات مسمّاة</em> (المشروع الابتدائي الأدنى لا يفعل ذلك بعد، لذا يُبقي الحارس هذا العلم خارج الأمر حتى تضيفها)، ومسار الملف يضيّق النطاق إلى المواصفة الصحيحة، و<code>-g</code> يرشّح الاختبار المحدّد بالعنوان. لا تخمين، ولا قراءة ملفات الاختبار لمعرفة أي اختبار فشل.</p>
<p>وعندما لا توجد إخفاقات، يقول failure dossier ذلك بصراحة:</p>
<pre><code class="language-typescript"><span class="hljs-keyword">if</span> (failures.<span class="hljs-property">length</span> === <span class="hljs-number">0</span>) {
  <span class="hljs-keyword">return</span> <span class="hljs-string">&#x27;# Playwright failure dossier\\n\\nNo failing tests.\\n&#x27;</span>;
}
</code></pre>
<h2 id="what-you-still-need-to-run-ما-يبقى-عليك-تشغيله"><bdi>What you still need to run </bdi>(ما يبقى عليك تشغيله)</h2>
<h3 id="generate-a-green-dossier-first-ولد-ملف-إخفاق-أخضر-أولا"><bdi>Generate a green dossier first </bdi>(ولّد ملف إخفاق أخضر أولًا)</h3>
<p>شغّل مجموعة الاختبارات الكاملة ثم ولّد failure dossier:</p>
<pre><code class="language-bash">npx playwright <span class="hljs-built_in">test</span>
npm run dossier
</code></pre>
<p>افتح <code>playwright-report/dossier.md</code>. ينبغي أن يعرض العبارة <code>No failing tests.</code> وهذا هو خط أساسك — دليل على أن السكربت يعمل وينتج مخرجات حتى عندما ينجح كل شيء.</p>
<h3 id="the-deliberate-break-experiment-تجربة-الكسر-المتعمد"><bdi>The deliberate break experiment </bdi>(تجربة الكسر المتعمّد)</h3>
<p>اكسر شيئًا الآن بشكل متعمّد. وثمّة طريقة موثوقة: افتح <code>src/routes/+page.svelte</code> (الصفحة الرئيسية العامة التي يتحقّق منها <code>tests/smoke.spec.ts</code>) وغيّر نص عنوان <code>PageHeader</code> — مثلًا استبدل <code>Build a shelf that remembers what you actually read</code> بأي شيء آخر. حينها سيفشل التحقّق <code>getByRole('heading', { name: /Build a shelf that remembers what you actually read/i })</code> في مواصفة التدقيق. (تجنّب تحرير <code>/shelf</code> نفسها — فهي محجوبة خلف المصادقة وتعيد توجيه الطلبات غير الموثّقة إلى <code>/login</code>، لذا لا تتحقّق مواصفة التدقيق في المشروع الابتدائي إلا من إعادة التوجيه، لا من عنوان الصفحة.)</p>
<p>شغّل المجموعة مرة أخرى:</p>
<pre><code class="language-bash">npx playwright <span class="hljs-built_in">test</span>
</code></pre>
<p>ينبغي أن ترى إخفاقًا واحدًا على الأقل. ولّد failure dossier الآن:</p>
<pre><code class="language-bash">npm run dossier
</code></pre>
<p>افتح <code>playwright-report/dossier.md</code>. ولكل إخفاق، ينبغي أن ترى:</p>
<ul>
<li><strong>عنوان الاختبار وموضع الملف</strong> — أي اختبار انكسر وأين يوجد.</li>
<li><strong>رسالة الخطأ</strong> — ما أبلغ به Playwright فعليًا.</li>
<li><strong>مسار لقطة شاشة</strong> — كيف كانت الصفحة تبدو في لحظة الفشل.</li>
<li><strong>مسار تتبّع</strong> — مع الأمر اللازم لفتحه (<code>npx playwright show-trace &lt;path&gt;</code>).</li>
<li><strong>أمر إعادة إنتاج</strong> — استدعاء <code>npx playwright test</code> الدقيق لإعادة تشغيل ذلك الاختبار وحده.</li>
</ul>
<p>افتح التتبّع لتتأكّد أنه حقيقي:</p>
<pre><code class="language-bash">npx playwright show-trace playwright-report/test-results/&lt;the-trace-file&gt;.zip
</code></pre>
<p>يُظهر العارض الخط الزمني الكامل للإجراءات، ولقطات DOM عند كل خطوة، والنقطة الدقيقة التي فشل عندها التحقّق.</p>
<h3 id="revert-and-confirm-it-goes-green-تراجع-وتأكد-من-الاخضرار"><bdi>Revert and confirm it goes green </bdi>(تراجع وتأكّد من الاخضرار)</h3>
<p>ألغِ كسرك المتعمّد، وشغّل المجموعة مرة أخرى، وأعد توليد failure dossier، وتأكّد من عودته إلى <code>No failing tests.</code></p>
<h3 id="the-agent-loop-حلقة-الوكيل"><bdi>The agent loop </bdi>(حلقة الوكيل)</h3>
<p>هذه هي المكافأة. وبعد أن تصبح بنية failure dossier في مكانها، يصبح سير العمل:</p>
<ol>
<li>تفشل الاختبارات (في CI أو محليًا).</li>
<li>شغّل <code>npm run dossier</code>.</li>
<li>سلّم failure dossier إلى الوكيل (أو دعه يقرأه مباشرةً — فقسم «عندما يفشل اختبار» في <code>CLAUDE.md</code> يطلب منه ذلك بالفعل).</li>
<li>يقرأ الوكيل الخطأ، ويفتح التتبّع، ويحدّد العلّة، ويصلحها، ويعيد تشغيل الاختبار المحدّد.</li>
</ol>
<p>يستبدل failure dossier عبارة «مرحبًا، الاختبارات حمراء، هل يمكنك النظر؟» بموجز منظّم يمنح الوكيل كل ما يحتاجه ليبدأ العمل فورًا.</p>
<h2 id="patterns-to-take-with-you-أنماط-تأخذها-معك"><bdi>Patterns to take with you </bdi>(أنماط تأخذها معك)</h2>
<ul>
<li><strong>المخرجات لا تُفيد إلا إذا احتُفظ بها.</strong> <code>trace: 'retain-on-failure'</code> و<code>screenshot: 'only-on-failure'</code> هما الإعدادان اللذان يجعلان التنقيح ممكنًا. وبدونهما، لا يكون الإخفاق سوى رسالة خطأ بلا سياق.</li>
<li><strong>مُبلِّغات JSON للآلات، ومُبلِّغات HTML للبشر.</strong> يقرأ سكربت failure dossier تقرير JSON. وأنت تتصفّح تقرير HTML. وكلاهما يُولَّد من التشغيل نفسه. صِل الاثنين.</li>
<li><strong>تمرير مخرجات وحدة التحكّم يسدّ فجوة الرؤية.</strong> أخطاء جانب المتصفح غير مرئية لمشغّل الاختبارات ما لم تمرّرها صراحةً. والبديل يجسر تلك الفجوة، فتظهر المخرجات الممرَّرة داخل failure dossier.</li>
<li><strong>تفضيل لقطة الشاشة مهم.</strong> عندما تولّد الانحدارات البصرية صورًا متعددة، تكون صورة الفرق هي الأنفع. ويُضمّن سكربت failure dossier هذا التفضيل كي يرى الوكيل الصورة الأكثر قابلية للتنفيذ أولًا.</li>
<li><strong>أوامر إعادة الإنتاج واجهة برمجية.</strong> يستطيع الإنسان نسخ الأمر ولصقه. ويستطيع الوكيل تنفيذه مباشرةً. وفي الحالتين، الطريق من «تحديد الإخفاق» إلى «إعادة إنتاج الإخفاق» أمر واحد، لا مشروع بحث.</li>
</ul>
<h2 id="additional-reading-قراءات-إضافية"><bdi>Additional reading </bdi>(قراءات إضافية)</h2>
<ul>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/lab-build-a-failure-dossier-for-shelf">تمرين: بناء ملف إخفاق من أجل Shelf</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/failure-dossiers-what-agents-actually-need-from-a-red-build">ملفات الإخفاق: ما يحتاجه الوكلاء فعلًا من بناء أحمر</a></li>
</ul>
`,r={book:s,chapter:a,chapterTitle:n,slug:e,title:t,headings:l,html:p};export{s as book,a as chapter,n as chapterTitle,r as default,l as headings,p as html,e as slug,t as title};
