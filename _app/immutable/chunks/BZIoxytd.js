const s="kinney",a="enterprise-ui",n="واجهات المؤسسات",e="architectural-linting-exercise",t="تمرين 6: التدقيق المعماري (Architectural Linting)",p=[{depth:2,id:"what-youre-doing-ما-الذي-تقوم-به",text:"What you're doing (ما الذي تقوم به)"},{depth:2,id:"why-it-matters-لماذا-يهم-هذا",text:"Why it matters (لماذا يهمّ هذا)"},{depth:2,id:"prerequisites-المتطلبات-المسبقة",text:"Prerequisites (المتطلبات المسبقة)"},{depth:2,id:"setup-التهيئة",text:"Setup (التهيئة)"},{depth:2,id:"demonstrate-the-problem-أظهر-المشكلة",text:"Demonstrate the problem (أظهر المشكلة)"},{depth:3,id:"checkpoint-نقطة-تحقق",text:"Checkpoint (نقطة تحقق)"},{depth:2,id:"the-allowed-dependency-graph-مخطط-الاعتماديات-المسموح",text:"The allowed dependency graph (مخطط الاعتماديات المسموح)"},{depth:2,id:"configure-element-types-تهيئة-أنواع-العناصر",text:"Configure element types (تهيئة أنواع العناصر)"},{depth:2,id:"define-allowed-dependencies-حدد-الاعتماديات-المسموحة",text:"Define allowed dependencies (حدّد الاعتماديات المسموحة)"},{depth:3,id:"what-each-rule-means-ماذا-تعني-كل-قاعدة",text:"What each rule means (ماذا تعني كل قاعدة)"},{depth:2,id:"test-the-element-type-rules-اختبر-قواعد-أنواع-العناصر",text:"Test the element type rules (اختبر قواعد أنواع العناصر)"},{depth:3,id:"checkpoint-نقطة-تحقق-1",text:"Checkpoint (نقطة تحقق)"},{depth:2,id:"add-the-no-private-rule-أضف-قاعدة-no-private",text:"Add the no-private rule (أضف قاعدة no-private)"},{depth:3,id:"checkpoint-نقطة-تحقق-2",text:"Checkpoint (نقطة تحقق)"},{depth:2,id:"verify-the-complete-configuration-تحقق-من-التهيئة-الكاملة",text:"Verify the complete configuration (تحقّق من التهيئة الكاملة)"},{depth:3,id:"checkpoint-نقطة-تحقق-3",text:"Checkpoint (نقطة تحقق)"},{depth:2,id:"solution-الحل",text:"Solution (الحل)"},{depth:2,id:"stretch-goals-أهداف-إضافية",text:"Stretch goals (أهداف إضافية)"},{depth:2,id:"whats-next-ما-التالي",text:"What's next (ما التالي)"}],o=`<h2 id="what-youre-doing-ما-الذي-تقوم-به"><bdi>What you're doing </bdi>(ما الذي تقوم به)</h2>
<p>لا شيء يمنع حاليًا <code>packages/analytics</code> من استيراد مكوّن <code>UserList</code> الداخلي مباشرةً من <code>@pulse/users/src/user-list</code>، متجاوزًا الواجهة البرمجية العامة للحزمة. ولا شيء يمنع حزمة <code>@pulse/ui</code> من استيراد شيفرة على مستوى التطبيق من <code>apps/dashboard</code>. هذه الانتهاكات تُصرَّف بلا مشاكل وتجتاز كل الفحوص الموجودة. ستقوم بتهيئة <code>eslint-plugin-boundaries</code> لتُرمّز مخطط <strong>dependencies (الاعتماديات)</strong> المقصود في صورة قواعد تدقيق (lint) حتى تُلتقط هذه الانتهاكات تلقائيًا.</p>
<h2 id="why-it-matters-لماذا-يهم-هذا"><bdi>Why it matters </bdi>(لماذا يهمّ هذا)</h2>
<p>في المستودع الأحادي (monorepo)، مخطط اعتماديات <strong>packages (الحزم)</strong> هو معمارك. ينبغي ألا تستورد packages في القاع (مثل <code>@pulse/shared</code>) أبدًا من حزم أعلى منها (مثل <code>apps/dashboard</code>). وينبغي ألا تمتد حزم الميزات إلى داخليات بعضها البعض. لكن بلا فرض، يسلك المطوّرون طرقًا مختصرة — استيراد داخلي سريع هنا، واعتمادية دائرية هناك — فيتآكل المعمار. يحوّل <code>eslint-plugin-boundaries</code> القصد المعماري إلى فحوص آلية تعمل عند كل حفظ، وكل إيداع، وكل تشغيل لخط CI.</p>
<h2 id="prerequisites-المتطلبات-المسبقة"><bdi>Prerequisites </bdi>(المتطلبات المسبقة) <span class="content-anchor" id="prerequisites"></span></h2>
<ul>
<li>Node.js 20+</li>
<li>pnpm 9+</li>
</ul>
<h2 id="setup-التهيئة"><bdi>Setup </bdi>(التهيئة)</h2>
<p>يُفترض أنك تُكمل من حيث انتهى التمرين 5. إن احتجت إلى اللحاق بالركب:</p>
<pre><code class="language-bash">git checkout 06-linting-start
pnpm install
</code></pre>
<h2 id="demonstrate-the-problem-أظهر-المشكلة"><bdi>Demonstrate the problem </bdi>(أظهر المشكلة)</h2>
<p>قبل إضافة أي قواعد، أثبت أن المعمار قابل للانتهاك دون أي عاقبة.</p>
<p>افتح <code>packages/analytics/src/analytics-dashboard.tsx</code> وأضف هذا الاستيراد في الأعلى:</p>
<p><em>packages/analytics/src/analytics-dashboard.tsx</em></p>
<pre><code class="language-typescript"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">UserList</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@pulse/users/src/user-list&#x27;</span>;
</code></pre>
<p>احفظ الملف. قد يشتكي TypeScript أو قد لا يشتكي، حسب ما إذا كنت قد أكملت التمرين 5 (مراجع TypeScript). إن كنت قد أضفت مراجع المشروع، سيرفض TypeScript هذا الاستيراد لأن <code>@pulse/users</code> ليس ضمن مراجع <code>@pulse/analytics</code>. وإن لم تفعل، فسيُحلّ الاستيراد عبر <strong>workspace (مساحة العمل)</strong>. في الحالتين، تابع — فالنقطة هي أن <em>المدقّق</em> لا رأي له في هذا الاستيراد.</p>
<p>شغّل المدقّق:</p>
<pre><code class="language-bash">pnpm turbo lint
</code></pre>
<blockquote>
<p><strong>ملاحظة</strong></p>
<p>سترى خطأ <code>@typescript-eslint/no-unused-vars</code> لأن الرمز المستورد لا يُستخدم أبدًا — وهذا يأتي من <strong>rules (القواعد)</strong> الموصى بها في TypeScript ESLint، لا من <code>eslint-plugin-boundaries</code>. لا توجد <strong>أخطاء حدود (boundaries)</strong>. وهذه هي النقطة: لا رأي لـ ESLint حاليًا في الانتهاكات المعمارية عابرة packages. تجاهل خطأ المتغيّرات غير المستخدمة في الوقت الحالي؛ وستزيل الاستيراد بعد قليل.</p>
</blockquote>
<p>الآن جرّب انتهاكًا أسوأ. افتح <code>packages/shared/src/api-client.ts</code> وأضف:</p>
<p><em>packages/shared/src/api-client.ts</em></p>
<pre><code class="language-typescript"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">AnalyticsDashboard</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@pulse/analytics&#x27;</span>;
</code></pre>
<p>يخلق هذا اعتمادية دائرية — فـ <code>@pulse/shared</code> يستورد من <code>@pulse/analytics</code>، وهي نفسها تعتمد على <code>@pulse/shared</code>. لا يلتقط TypeScript هذا لأن حلّ workspace يتولّاه. وقد ينجح البناء حتى، حسب ترتيب التقييم. لكنه خطأ معماريًا.</p>
<blockquote>
<p><strong>dependencies الدائرية</strong></p>
<p>أولًا، يصبح ترتيب التهيئة غير قابل للتنبؤ: فحين تستورد الوحدة A الوحدة B وتستورد الوحدة B الوحدة A، سيرى أحدهما نسخة غير مكتملة (مُهيّأة جزئيًا) من الآخر عند الاستيراد، ما يؤدي إلى أخطاء <code>undefined</code> خفيّة لا تظهر إلا وقت التشغيل وتتوقف على أي وحدة يصادف أن يُقيّمها المُجمِّع (bundler) أولًا. ثانيًا، تجد المُجمِّعات صعوبة في تهذيب شجرة (tree-shake) مخططات dependencies الدائرية لأنها لا تستطيع تحديد أي الصادرات غير مستخدمة فعلًا — فإن كانت A تشير إلى B وB تشير إلى A، فقد يكسر حذف أيّ منهما الآخر، فيحتفظ المُجمِّع بكل شيء على سبيل الاحتياط، فتتضخّم حزمة البناء. ثالثًا، تجعل dependencies الدائرية النظام أصعب في الاستيعاب: لا يمكنك فهم الوحدة A دون فهم الوحدة B والعكس، ما يعني أن كل تغيير في أي منهما يتطلب التفكير في كليهما. وفي المستودع الأحادي، تكون dependency الدائرية بين packages خطيرة بشكل خاص لأنها تُبطل الغرض من وجود حزم منفصلة أصلًا — فهي لم تعد مفهومة أو قابلة للنشر باستقلال.</p>
</blockquote>
<p>أزل كلا الاستيرادين. أنت على وشك جعل المدقّق يلتقطهما.</p>
<blockquote>
<p><strong>لماذا لا يلتقط TypeScript الانتهاكات المعمارية</strong></p>
<p>مهمة TypeScript صحة الأنواع، لا الصحة المعمارية. فإن وُجد ملف وصدّر قيمة متوافقة من ناحية النوع، اعتبر TypeScript الاستيراد صالحًا. وهو لا يعرف ولا يهمّه أن <code>@pulse/shared</code> ينبغي ألا يستورد من <code>@pulse/analytics</code> — فتلك قيد معماري، لا قيد نوعي. ولهذا تحتاج أداة منفصلة (ESLint مع boundaries) لفرض مخطط dependencies.</p>
</blockquote>
<h3 id="checkpoint-نقطة-تحقق"><bdi>Checkpoint </bdi>(نقطة تحقق)</h3>
<p>لقد تأكدت من أن الاستيرادات الداخلية عابرة packages وـ dependencies الدائرية تُصرَّف وتجتاز التدقيق دون أخطاء. المعمار غير مفروض.</p>
<h2 id="the-allowed-dependency-graph-مخطط-الاعتماديات-المسموح"><bdi>The allowed dependency graph </bdi>(مخطط الاعتماديات المسموح)</h2>
<p>تُرمّز قواعد الحدود مخططًا موجّهًا للاستيرادات المسموحة. تحدد أنواع العناصر أصناف الشيفرة، وتحدد rules أي الأنواع يمكنها الاستيراد من أي. تمثّل الأسهم اتجاهات الاستيراد المسموحة — وكل ما لم يُعرض مرفوض افتراضيًا.</p>
<pre><code>graph TD
    Test[&quot;test&quot;]
    App[&quot;app&quot;]
    Mock[&quot;mock&quot;]
    Package[&quot;package&quot;]

    Test --&gt;|&quot;allowed&quot;| App
    Test --&gt;|&quot;allowed&quot;| Package
    Test --&gt;|&quot;allowed&quot;| Mock
    App --&gt;|&quot;allowed&quot;| Package
    App --&gt;|&quot;allowed&quot;| Mock
    Mock --&gt;|&quot;allowed&quot;| Package
    Package --&gt;|&quot;allowed&quot;| Package

    App x-.-x|&quot;denied&quot;| App
    Package x-.-x|&quot;denied&quot;| App
    Package x-.-x|&quot;denied&quot;| Mock
</code></pre>
<h2 id="configure-element-types-تهيئة-أنواع-العناصر"><bdi>Configure element types </bdi>(تهيئة أنواع العناصر)</h2>
<p>افتح <code>eslint.config.js</code> في الجذر. ينبغي أن يحتوي على تهيئة ESLint أساسية لكن دون قواعد حدود. ستضيف إضافة (plugin) الحدود وتحدّد أنواع العناصر التي يتكوّن منها معمارك.</p>
<p>استورد إضافة الحدود في أعلى <code>eslint.config.js</code>:</p>
<p><em>eslint.config.js</em></p>
<pre><code class="language-javascript"><span class="hljs-keyword">import</span> boundaries <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;eslint-plugin-boundaries&#x27;</span>;
</code></pre>
<p>أضف كائن تهيئة إلى <code>eslint.config.js</code> يتضمّن الإضافة وإعدادات أنواع العناصر:</p>
<p><em>eslint.config.js</em></p>
<pre><code class="language-javascript"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> [
  <span class="hljs-comment">// ... existing config entries (keep these in place)</span>
  {
    <span class="hljs-attr">plugins</span>: {
      boundaries,
    },
    <span class="hljs-attr">settings</span>: {
      <span class="hljs-string">&#x27;boundaries/elements&#x27;</span>: [
        { <span class="hljs-attr">type</span>: <span class="hljs-string">&#x27;app&#x27;</span>, <span class="hljs-attr">pattern</span>: <span class="hljs-string">&#x27;apps/*&#x27;</span> },
        { <span class="hljs-attr">type</span>: <span class="hljs-string">&#x27;package&#x27;</span>, <span class="hljs-attr">pattern</span>: <span class="hljs-string">&#x27;packages/*&#x27;</span> },
        { <span class="hljs-attr">type</span>: <span class="hljs-string">&#x27;mock&#x27;</span>, <span class="hljs-attr">pattern</span>: <span class="hljs-string">&#x27;mocks&#x27;</span> },
        { <span class="hljs-attr">type</span>: <span class="hljs-string">&#x27;test&#x27;</span>, <span class="hljs-attr">pattern</span>: <span class="hljs-string">&#x27;tests/*&#x27;</span> },
      ],
      <span class="hljs-string">&#x27;boundaries/ignore&#x27;</span>: [<span class="hljs-string">&#x27;**/*.test.*&#x27;</span>, <span class="hljs-string">&#x27;**/*.spec.*&#x27;</span>],
    },
  },
];
</code></pre>
<p><em>ملاحظة:</em> تحدّد أنواع العناصر المفردات المعمارية لقواعد الحدود لديك.</p>
<p>ثم أضف تهيئة محلّل الاستيراد (import resolver) إلى الكائن نفسه في <code>eslint.config.js</code> حتى تتمكن إضافة الحدود من ربط <code>@pulse/analytics</code> بـ <code>packages/analytics</code>. بدون هذا، لا تستطيع الإضافة تحديد نوع العنصر الذي ينتمي إليه الاستيراد فتتخطّى الفرض بصمت:</p>
<p><em>eslint.config.js</em></p>
<pre><code class="language-javascript">{
  <span class="hljs-attr">plugins</span>: {
    boundaries,
  },
  <span class="hljs-attr">settings</span>: {
    <span class="hljs-string">&quot;import/resolver&quot;</span>: {
      <span class="hljs-attr">typescript</span>: {
        <span class="hljs-attr">project</span>: <span class="hljs-string">&quot;./tsconfig.base.json&quot;</span>,
      },
    },
    <span class="hljs-string">&quot;boundaries/elements&quot;</span>: [
      { <span class="hljs-attr">type</span>: <span class="hljs-string">&quot;app&quot;</span>, <span class="hljs-attr">pattern</span>: <span class="hljs-string">&quot;apps/*&quot;</span> },
      { <span class="hljs-attr">type</span>: <span class="hljs-string">&quot;package&quot;</span>, <span class="hljs-attr">pattern</span>: <span class="hljs-string">&quot;packages/*&quot;</span> },
      { <span class="hljs-attr">type</span>: <span class="hljs-string">&quot;mock&quot;</span>, <span class="hljs-attr">pattern</span>: <span class="hljs-string">&quot;mocks&quot;</span> },
      { <span class="hljs-attr">type</span>: <span class="hljs-string">&quot;test&quot;</span>, <span class="hljs-attr">pattern</span>: <span class="hljs-string">&quot;tests/*&quot;</span> },
    ],
    <span class="hljs-string">&quot;boundaries/ignore&quot;</span>: [<span class="hljs-string">&quot;**/*.test.*&quot;</span>, <span class="hljs-string">&quot;**/*.spec.*&quot;</span>],
  },
}
</code></pre>
<p><em>ملاحظة:</em> يربط المحلّل <code>@pulse/analytics</code> بـ <code>packages/analytics</code> حتى تستطيع الحدود تصنيف الاستيرادات.</p>
<blockquote>
<p><strong>محلّل الاستيراد مطلوب</strong></p>
<p>تحلّ حزمة <code>eslint-import-resolver-typescript</code> معرّفات حزم workspace مثل <code>@pulse/analytics</code> إلى مسارات ملفاتها الفعلية (مثل <code>packages/analytics/src/index.ts</code>). بدونها، ترى إضافة الحدود استيرادًا من <code>@pulse/analytics</code> لكنها لا تستطيع ربطه بنوع العنصر <code>packages/*</code>، فتتخطّى الفحص كليًا. وهذا فشل صامت — ستظن أن الحدود مفروضة وهي ليست كذلك.</p>
</blockquote>
<blockquote>
<p><strong>ما الذي تمثّله أنواع العناصر</strong></p>
<p>يعرّف كل مدخل في <code>boundaries/elements</code> صنفًا من الشيفرة في مستودعك. الـ <code>pattern</code> نمط عام (glob) يطابق مسارات المجلدات — فـ <code>apps/*</code> يطابق <code>apps/dashboard</code> و<code>apps/legacy</code> ويصنّفهما من النوع <code>&quot;app&quot;</code>. ونمط <code>packages/*</code> يطابق <code>packages/analytics</code> و<code>packages/ui</code> وما إلى ذلك، ويصنّفها من النوع <code>&quot;package&quot;</code>. هذه الأنواع هي المفردات التي تستخدمها في قواعد الحدود: «يمكن للتطبيق أن يستورد من حزمة» أو «لا يمكن لحزمة أن تستورد من تطبيق».</p>
</blockquote>
<blockquote>
<p><strong>لماذا نتجاهل ملفات الاختبار</strong></p>
<p>يستثني إعداد <code>boundaries/ignore</code> ملفات الاختبار من فرض الحدود. غالبًا ما تحتاج الاختبارات إلى الاستيراد من طبقات متعددة — فقد يستورد اختبار <code>@pulse/analytics</code> معالِجات MSW من <code>mocks/</code> وبيانات تجريبية من <code>tests/</code>. وفرض حدود زمن الإنتاج على شيفرة الاختبار سيخلق احتكاكًا دون فائدة معمارية ذات معنى.</p>
</blockquote>
<h2 id="define-allowed-dependencies-حدد-الاعتماديات-المسموحة"><bdi>Define allowed dependencies </bdi>(حدّد الاعتماديات المسموحة)</h2>
<p>أضف قاعدة <code>boundaries/element-types</code> إلى كائن التهيئة نفسه في <code>eslint.config.js</code> لتحدّد أنواع العناصر المسموح لها بالاستيراد من أي أنواع:</p>
<p><em>eslint.config.js</em></p>
<pre><code class="language-javascript">{
  <span class="hljs-attr">plugins</span>: {
    boundaries,
  },
  <span class="hljs-attr">settings</span>: {
    <span class="hljs-string">&quot;import/resolver&quot;</span>: {
      <span class="hljs-attr">typescript</span>: {
        <span class="hljs-attr">project</span>: <span class="hljs-string">&quot;./tsconfig.base.json&quot;</span>,
      },
    },
    <span class="hljs-string">&quot;boundaries/elements&quot;</span>: [
      { <span class="hljs-attr">type</span>: <span class="hljs-string">&quot;app&quot;</span>, <span class="hljs-attr">pattern</span>: <span class="hljs-string">&quot;apps/*&quot;</span> },
      { <span class="hljs-attr">type</span>: <span class="hljs-string">&quot;package&quot;</span>, <span class="hljs-attr">pattern</span>: <span class="hljs-string">&quot;packages/*&quot;</span> },
      { <span class="hljs-attr">type</span>: <span class="hljs-string">&quot;mock&quot;</span>, <span class="hljs-attr">pattern</span>: <span class="hljs-string">&quot;mocks&quot;</span> },
      { <span class="hljs-attr">type</span>: <span class="hljs-string">&quot;test&quot;</span>, <span class="hljs-attr">pattern</span>: <span class="hljs-string">&quot;tests/*&quot;</span> },
    ],
    <span class="hljs-string">&quot;boundaries/ignore&quot;</span>: [<span class="hljs-string">&quot;**/*.test.*&quot;</span>, <span class="hljs-string">&quot;**/*.spec.*&quot;</span>],
  },
  <span class="hljs-attr">rules</span>: {
    <span class="hljs-string">&quot;boundaries/element-types&quot;</span>: [
      <span class="hljs-string">&quot;error&quot;</span>,
      {
        <span class="hljs-attr">default</span>: <span class="hljs-string">&quot;disallow&quot;</span>,
        <span class="hljs-attr">rules</span>: [
          { <span class="hljs-attr">from</span>: <span class="hljs-string">&quot;app&quot;</span>, <span class="hljs-attr">allow</span>: [<span class="hljs-string">&quot;package&quot;</span>, <span class="hljs-string">&quot;mock&quot;</span>] },
          { <span class="hljs-attr">from</span>: <span class="hljs-string">&quot;package&quot;</span>, <span class="hljs-attr">allow</span>: [<span class="hljs-string">&quot;package&quot;</span>] },
          { <span class="hljs-attr">from</span>: <span class="hljs-string">&quot;test&quot;</span>, <span class="hljs-attr">allow</span>: [<span class="hljs-string">&quot;app&quot;</span>, <span class="hljs-string">&quot;package&quot;</span>, <span class="hljs-string">&quot;mock&quot;</span>] },
          { <span class="hljs-attr">from</span>: <span class="hljs-string">&quot;mock&quot;</span>, <span class="hljs-attr">allow</span>: [<span class="hljs-string">&quot;package&quot;</span>] },
        ],
      },
    ],
  },
}
</code></pre>
<h3 id="what-each-rule-means-ماذا-تعني-كل-قاعدة"><bdi>What each rule means </bdi>(ماذا تعني كل قاعدة)</h3>
<ul>
<li><strong><code>default: &quot;disallow&quot;</code></strong>: إن لم تسمح قاعدة صراحةً باستيراد ما، فهو خطأ. هذا هو الرفض الافتراضي (deny-by-default)، وهو الافتراض الآمن للفرض المعماري.</li>
<li><strong><code>from: &quot;app&quot;, allow: [&quot;package&quot;, &quot;mock&quot;]</code></strong>: يمكن للتطبيقات أن تستورد من packages والبدائل المُحاكاة (mocks). ولا يمكنها الاستيراد من تطبيقات أخرى (ما يمنع الارتباط بين <code>apps/dashboard</code> و<code>apps/legacy</code>).</li>
<li><strong><code>from: &quot;package&quot;, allow: [&quot;package&quot;]</code></strong>: يمكن للحزم أن تستورد من حزم أخرى. ولا يمكنها الاستيراد من التطبيقات أو البدائل المُحاكاة. هذا يمنع <code>@pulse/ui</code> من الاعتماد على <code>apps/dashboard</code>، وهو ما كان سيخلق اعتمادية صاعدة.</li>
<li><strong><code>from: &quot;test&quot;, allow: [&quot;app&quot;, &quot;package&quot;, &quot;mock&quot;]</code></strong>: يمكن للاختبارات أن تستورد من أي شيء. فهي تحتاج الوصول إلى التطبيقات (لاختبارها)، وـ packages (لاستخدامها)، والبدائل المُحاكاة (لبيانات الاختبار).</li>
<li><strong><code>from: &quot;mock&quot;, allow: [&quot;package&quot;]</code></strong>: يمكن للبدائل المُحاكاة أن تستورد من packages (لاستخدام أنواعها) لكن لا من التطبيقات.</li>
</ul>
<blockquote>
<p><strong>إعداد <code>default: &quot;disallow&quot;</code> حرج</strong></p>
<p>بدونه، سيمرّ أي استيراد لا تغطّيه قاعدة بصمت. ومعه، تحصل على سلوك الفشل المُغلَق (fail-closed): فإن أضاف أحدهم نوع عنصر جديدًا (لنقل مجلد <code>scripts/</code>) دون تحديث قواعد الحدود، فسيُعلَّم أي استيراد من ذلك النوع أو إليه. وهذا يجبرك على أن تقرّر صراحةً ما يُسمح للنوع الجديد بالوصول إليه.</p>
</blockquote>
<h2 id="test-the-element-type-rules-اختبر-قواعد-أنواع-العناصر"><bdi>Test the element type rules </bdi>(اختبر قواعد أنواع العناصر)</h2>
<blockquote>
<p><strong>حلّ الاستيراد مهم</strong></p>
<p>تعتمد إضافة الحدود على <code>eslint-import-resolver-typescript</code> لربط معرّفات packages (مثل <code>@pulse/analytics</code>) بمسارات الملفات. وفي مساحات عمل pnpm ذات الحلّ الصارم، لا يستطيع المحلّل حلّ إلا packages المُعلَنة كاعتماديات. يعني هذا أنه إن لم يُدرِج <code>@pulse/shared</code> package <code>@pulse/analytics</code> في <code>package.json</code> الخاص به، فلن يستطيع المحلّل ربط ذلك الاستيراد — وستتخطّى إضافة الحدود الفحص بصمت. تصف الخطوات أدناه السلوك <em>المقصود</em>. وقد لا ترى أخطاء التدقيق المتوقعة حسب تهيئة المحلّل لديك. وحتى حين لا تظهر الأخطاء في حالات الاختبار الاصطناعية هذه، فما زالت rules تقدّم قيمة بالتقاطها الانتهاكات حيث يستطيع محلّل الاستيراد حلّ المسار.</p>
</blockquote>
<p>جرّب إضافة انتهاك معماري. افتح <code>packages/shared/src/api-client.ts</code> وأضف:</p>
<p><em>packages/shared/src/api-client.ts</em></p>
<pre><code class="language-typescript"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">AnalyticsDashboard</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@pulse/analytics&#x27;</span>;
</code></pre>
<p>شغّل المدقّق:</p>
<pre><code class="language-bash">pnpm turbo lint
</code></pre>
<p>مع حلّ استيراد سليم، كان هذا سيُنتج خطأ حول dependencies الدائرية — فـ <code>@pulse/shared</code> يستورد من <code>@pulse/analytics</code> بينما <code>@pulse/analytics</code> تعتمد على <code>@pulse/shared</code>. تلتقط قاعدة <code>boundaries/element-types</code> هذا لأن <code>default: &quot;disallow&quot;</code> يحجب أي استيراد يستطيع المحلّل تصنيفه ولم يُسمح به صراحةً.</p>
<p>أزل ذلك الانتهاك، ثم جرّب انتهاكًا آخر. افتح <code>packages/ui/src/button.tsx</code> وأضف:</p>
<p><em>packages/ui/src/button.tsx</em></p>
<pre><code class="language-typescript"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">App</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@pulse/dashboard/src/app&#x27;</span>;
</code></pre>
<p>شغّل التدقيق مرة أخرى. استيراد حزمة من تطبيق كان سيؤدي إلى:</p>
<pre><code>error  Importing elements of type &quot;app&quot; is not allowed
       from elements of type &quot;package&quot;
       boundaries/element-types
</code></pre>
<p>أزل الانتهاك.</p>
<h3 id="checkpoint-نقطة-تحقق-1"><bdi>Checkpoint </bdi>(نقطة تحقق)</h3>
<p>قواعد أنواع العناصر مُهيّأة. شغّل <code>pnpm turbo lint</code> وتأكد من نجاح كل packages دون انتهاكات (بعد إزالة استيرادات الاختبار).</p>
<p><img src="/arabic-cs-library/images/kinney/f3a1010f7567b214.webp" alt="مخرَج التدقيق يبيّن خطأ انتهاك حدود"></p>
<h2 id="add-the-no-private-rule-أضف-قاعدة-no-private"><bdi>Add the <code>no-private</code> rule </bdi>(أضف قاعدة <code>no-private</code>)</h2>
<p>تفرض قواعد أنواع العناصر مخطط dependencies بين packages. لكنها لا تمنع الامتداد إلى داخليات package. ما زال بإمكانك أن تفعل:</p>
<pre><code class="language-typescript"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">StatsBar</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@pulse/analytics/src/stats-bar&#x27;</span>;
</code></pre>
<p>يمرّ هذا من الواجهة البرمجية العامة المعرّفة في <code>@pulse/analytics/src/index.ts</code>. أضف قاعدة لمنعه.</p>
<p>أضف <code>boundaries/no-private</code> إلى كائن rules في <code>eslint.config.js</code>:</p>
<p><em>eslint.config.js</em></p>
<pre><code class="language-javascript"><span class="hljs-attr">rules</span>: {
  <span class="hljs-string">&quot;boundaries/element-types&quot;</span>: [
    <span class="hljs-string">&quot;error&quot;</span>,
    {
      <span class="hljs-attr">default</span>: <span class="hljs-string">&quot;disallow&quot;</span>,
      <span class="hljs-attr">rules</span>: [
        { <span class="hljs-attr">from</span>: <span class="hljs-string">&quot;app&quot;</span>, <span class="hljs-attr">allow</span>: [<span class="hljs-string">&quot;package&quot;</span>, <span class="hljs-string">&quot;mock&quot;</span>] },
        { <span class="hljs-attr">from</span>: <span class="hljs-string">&quot;package&quot;</span>, <span class="hljs-attr">allow</span>: [<span class="hljs-string">&quot;package&quot;</span>] },
        { <span class="hljs-attr">from</span>: <span class="hljs-string">&quot;test&quot;</span>, <span class="hljs-attr">allow</span>: [<span class="hljs-string">&quot;app&quot;</span>, <span class="hljs-string">&quot;package&quot;</span>, <span class="hljs-string">&quot;mock&quot;</span>] },
        { <span class="hljs-attr">from</span>: <span class="hljs-string">&quot;mock&quot;</span>, <span class="hljs-attr">allow</span>: [<span class="hljs-string">&quot;package&quot;</span>] },
      ],
    },
  ],
  <span class="hljs-string">&quot;boundaries/no-private&quot;</span>: [<span class="hljs-string">&quot;error&quot;</span>],
},
</code></pre>
<p><em>ملاحظة:</em> يمنع الاستيرادات العميقة التي تتجاوز الواجهة البرمجية العامة للحزمة.</p>
<p>اختبرها بفتح <code>apps/dashboard/src/routes/analytics.tsx</code> وإضافة:</p>
<p><em>apps/dashboard/src/routes/analytics.tsx</em></p>
<pre><code class="language-typescript"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">StatsBar</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@pulse/analytics/src/stats-bar&#x27;</span>;
</code></pre>
<p>شغّل التدقيق:</p>
<pre><code class="language-bash">pnpm turbo lint
</code></pre>
<p>مع حلّ سليم، كان هذا سيُنتج:</p>
<pre><code>error  Importing private elements of &quot;@pulse/analytics&quot; is not allowed.
       Only public entry points can be imported.
       boundaries/no-private
</code></pre>
<p>الاستيراد من <code>@pulse/analytics</code> (باستخدام الواجهة البرمجية العامة) يعمل بلا مشكلة. والاستيراد من <code>@pulse/analytics/src/stats-bar</code> (بتجاوز الواجهة العامة) يُعدّ خاصًا لأنه لا يطابق نقطة الدخول المُعلَنة للحزمة.</p>
<blockquote>
<p><strong>قاعدة <code>no-private</code> تعتمد على تهيئة نمط العناصر</strong></p>
<p>إن لم تستطع إضافة الحدود إقامة علاقة أب-ابن بين <code>@pulse/analytics</code> والمسار الفرعي <code>@pulse/analytics/src/stats-bar</code>، فقد لا تُفعَّل rule. وتوفّر قاعدة <code>boundaries/entry-point</code> (المذكورة في الأهداف الإضافية) بديلًا أكثر متانة لفرض حدود الواجهة البرمجية العامة.</p>
</blockquote>
<p>أزل الانتهاك.</p>
<blockquote>
<p><strong>كيف تحدّد <code>no-private</code> ما هو خاص</strong></p>
<p>تنظر rule إلى نقطة دخول package — حقل <code>main</code> أو <code>exports</code> في <code>package.json</code>. فإن لم يطابق مسار الاستيراد نقطة دخول مُعلَنة، عُدّ خاصًا. وبما أن <code>@pulse/analytics</code> لا تملك سوى <code>&quot;main&quot;: &quot;./src/index.ts&quot;</code>، فالاستيراد الصالح الوحيد هو <code>import { ... } from &quot;@pulse/analytics&quot;</code>. وأي مسار أعمق مثل <code>@pulse/analytics/src/stats-bar</code> خاص. وهذا هو الحدّ نفسه الذي عرّفته معماريًا حين اخترت تصدير <code>AnalyticsDashboard</code> فقط من <code>index.ts</code> — والآن يفرضه المدقّق.</p>
</blockquote>
<h3 id="checkpoint-نقطة-تحقق-2"><bdi>Checkpoint </bdi>(نقطة تحقق)</h3>
<p>ينجح <code>pnpm turbo lint</code> دون انتهاكات. الاستيراد من <code>@pulse/analytics</code> يعمل، لكن الاستيراد من <code>@pulse/analytics/src/stats-bar</code> يُفعّل خطأ تدقيق. حدّ الواجهة البرمجية العامة مفروض.</p>
<h2 id="verify-the-complete-configuration-تحقق-من-التهيئة-الكاملة"><bdi>Verify the complete configuration </bdi>(تحقّق من التهيئة الكاملة)</h2>
<p>شغّل تمريرة التدقيق الكاملة للتأكد من أن كل شيء نظيف:</p>
<pre><code class="language-bash">pnpm turbo lint
</code></pre>
<p>ينبغي أن تنجح كل packages. وينبغي أن يتضمّن ملف <code>eslint.config.js</code> النهائي ما يلي:</p>
<p><em>eslint.config.js</em></p>
<pre><code class="language-javascript"><span class="hljs-keyword">import</span> boundaries <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;eslint-plugin-boundaries&#x27;</span>;

<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> [
  <span class="hljs-comment">// ... existing config entries</span>
  {
    <span class="hljs-attr">plugins</span>: {
      boundaries,
    },
    <span class="hljs-attr">settings</span>: {
      <span class="hljs-string">&#x27;import/resolver&#x27;</span>: {
        <span class="hljs-attr">typescript</span>: {
          <span class="hljs-attr">project</span>: <span class="hljs-string">&#x27;./tsconfig.base.json&#x27;</span>,
        },
      },
      <span class="hljs-string">&#x27;boundaries/elements&#x27;</span>: [
        { <span class="hljs-attr">type</span>: <span class="hljs-string">&#x27;app&#x27;</span>, <span class="hljs-attr">pattern</span>: <span class="hljs-string">&#x27;apps/*&#x27;</span> },
        { <span class="hljs-attr">type</span>: <span class="hljs-string">&#x27;package&#x27;</span>, <span class="hljs-attr">pattern</span>: <span class="hljs-string">&#x27;packages/*&#x27;</span> },
        { <span class="hljs-attr">type</span>: <span class="hljs-string">&#x27;mock&#x27;</span>, <span class="hljs-attr">pattern</span>: <span class="hljs-string">&#x27;mocks&#x27;</span> },
        { <span class="hljs-attr">type</span>: <span class="hljs-string">&#x27;test&#x27;</span>, <span class="hljs-attr">pattern</span>: <span class="hljs-string">&#x27;tests/*&#x27;</span> },
      ],
      <span class="hljs-string">&#x27;boundaries/ignore&#x27;</span>: [<span class="hljs-string">&#x27;**/*.test.*&#x27;</span>, <span class="hljs-string">&#x27;**/*.spec.*&#x27;</span>],
    },
    <span class="hljs-attr">rules</span>: {
      <span class="hljs-string">&#x27;boundaries/element-types&#x27;</span>: [
        <span class="hljs-string">&#x27;error&#x27;</span>,
        {
          <span class="hljs-attr">default</span>: <span class="hljs-string">&#x27;disallow&#x27;</span>,
          <span class="hljs-attr">rules</span>: [
            { <span class="hljs-attr">from</span>: <span class="hljs-string">&#x27;app&#x27;</span>, <span class="hljs-attr">allow</span>: [<span class="hljs-string">&#x27;package&#x27;</span>, <span class="hljs-string">&#x27;mock&#x27;</span>] },
            { <span class="hljs-attr">from</span>: <span class="hljs-string">&#x27;package&#x27;</span>, <span class="hljs-attr">allow</span>: [<span class="hljs-string">&#x27;package&#x27;</span>] },
            { <span class="hljs-attr">from</span>: <span class="hljs-string">&#x27;test&#x27;</span>, <span class="hljs-attr">allow</span>: [<span class="hljs-string">&#x27;app&#x27;</span>, <span class="hljs-string">&#x27;package&#x27;</span>, <span class="hljs-string">&#x27;mock&#x27;</span>] },
            { <span class="hljs-attr">from</span>: <span class="hljs-string">&#x27;mock&#x27;</span>, <span class="hljs-attr">allow</span>: [<span class="hljs-string">&#x27;package&#x27;</span>] },
          ],
        },
      ],
      <span class="hljs-string">&#x27;boundaries/no-private&#x27;</span>: [<span class="hljs-string">&#x27;error&#x27;</span>],
    },
  },
];
</code></pre>
<h3 id="checkpoint-نقطة-تحقق-3"><bdi>Checkpoint </bdi>(نقطة تحقق)</h3>
<p>تهيئة الحدود الكاملة في مكانها. يمكن للتطبيقات أن تستورد من packages. ويمكن للحزم أن تستورد من حزم أخرى. ولا يستطيع أحد استيراد الداخليات الخاصة. المعمار مُرمَّز في الأدوات.</p>
<p><img src="/arabic-cs-library/images/kinney/9d8939a6a97a079d.webp" alt="مخرَج تدقيق نظيف دون انتهاكات حدود"></p>
<h2 id="solution-الحل"><bdi>Solution </bdi>(الحل)</h2>
<p>إن احتجت إلى اللحاق بالركب، تتوفّر الحالة المكتملة لهذا التمرين على فرع <code>06-design-system-start</code>:</p>
<pre><code class="language-bash">git checkout 06-design-system-start
pnpm install
</code></pre>
<h2 id="stretch-goals-أهداف-إضافية"><bdi>Stretch goals </bdi>(أهداف إضافية)</h2>
<ul>
<li><strong>الاستيرادات الخارجية الممنوعة:</strong> أضف قاعدة ESLint تمنع أي حزمة عدا <code>@pulse/shared</code> من استيراد <code>lodash</code> مباشرةً. يجب أن تمرّ كل استخدامات الأدوات المساعدة عبر أغلفة مشتركة. هكذا تمنع وجود 12 نسخة من lodash في مستودعك الأحادي.</li>
<li><strong>قاعدة <code>boundaries/entry-point</code>:</strong> هيّئ قيود نقاط الدخول بحيث لا يمكن استيراد <code>@pulse/analytics</code> إلا عبر اسم حزمتها الأعلى، لا عبر مسارات فرعية مثل <code>@pulse/analytics/src/index</code>.</li>
<li><strong>قاعدة مخصّصة لـ <code>displayName</code>:</strong> اكتب قاعدة ESLint بسيطة تفرض أن تملك كل مكوّنات React المُصدَّرة خاصية <code>displayName</code>. يساعد هذا في التنقيح في React DevTools وحدود الأخطاء.</li>
</ul>
<h2 id="whats-next-ما-التالي"><bdi>What's next </bdi>(ما التالي)</h2>
<p>لديك الآن فحص الأنواع، والتخزين المؤقت للبناء، والتدقيق المعماري، وكلها تعمل محليًا. لكن لا شيء من هذا يعمل تلقائيًا على طلبات السحب (pull requests). في التمرين التالي، ستبني خط أنابيب CI بـ GitHub Actions يستخدم Turborepo للتخزين المؤقت ويشغّل فحص الأنواع والتدقيق والاختبار والبناء عند كل دفع.</p>
`,c={book:s,chapter:a,chapterTitle:n,slug:e,title:t,headings:p,html:o};export{s as book,a as chapter,n as chapterTitle,c as default,p as headings,o as html,e as slug,t as title};
