const s="kinney",e="self-testing-ai-agents",n="وكلاء ذكاء اصطناعي يختبرون أنفسهم",t="lint-and-types-as-guardrails",a="Lint والأنواع كقضبان حماية",o=[{depth:2,id:"the-custom-rule-mindset-عقلية-القاعدة-المخصصة",text:"The custom-rule mindset (عقلية القاعدة المخصصة)"},{depth:2,id:"eslint-rules-worth-turning-on-by-default-قواعد-eslint-التي-تستحق-التفعيل-افتراضيا",text:"ESLint rules worth turning on by default (قواعد ESLint التي تستحق التفعيل افتراضيًا)"},{depth:2,id:"writing-a-no-restricted-syntax-rule-كتابة-قاعدة-no-restricted-syntax",text:"Writing a no-restricted-syntax rule (كتابة قاعدة no-restricted-syntax)"},{depth:2,id:"the-hard-rule-banning-any-gradually-القاعدة-الصعبة-حظر-any-تدريجيا",text:"The hard rule: banning any gradually (القاعدة الصعبة: حظر any تدريجيًا)"},{depth:2,id:"typescript-strict-mode-with-the-evidence-الوضع-الصارم-مع-الأدلة",text:"TypeScript: strict mode, with the evidence (الوضع الصارم، مع الأدلّة)"},{depth:2,id:"the-agent-rules-قواعد-الوكيل",text:"The agent rules (قواعد الوكيل)"},{depth:2,id:"what-belongs-beside-lint-and-types-ما-ينتمي-بجانب-lint-والأنواع-في-الطبقة-الثابتة",text:"What belongs beside lint and types (ما ينتمي بجانب lint والأنواع في الطبقة الثابتة)"},{depth:2,id:"the-one-thing-to-remember-الشيء-الوحيد-الذي-يجب-تذكره",text:"The one thing to remember (الشيء الوحيد الذي يجب تذكّره)"},{depth:2,id:"additional-reading-قراءات-إضافية",text:"Additional reading (قراءات إضافية)"}],l=`<p>إعداد <a href="https://eslint.org/">ESLint</a> الموصى به جيد. و<a href="https://www.typescriptlang.org/tsconfig/#strict">الوضع الصارم</a> في <a href="https://www.typescriptlang.org/">TypeScript</a> جيد. إن لم تفعل شيئًا آخر، فشغّل كليهما وستكون قد أغلقت الباب أمام فئات كاملة من أخطاء الوكيل. لن أضيع وقتًا في تبرير أي منهما — إن كنت هنا فأنت تؤمن بهما أصلًا.</p>
<p>ما أريد الحديث عنه هو القواعد <em>التي تتجاوز</em> الافتراضات: تلك التي تكتبها لأن لقاعدة شيفرتك أنماط فشل خاصة بها، ولأن الوكيل يظل يرتكب الخطأ نفسه حتى تصرخ فيه قاعدة lint.</p>
<h2 id="the-custom-rule-mindset-عقلية-القاعدة-المخصصة"><bdi>The custom-rule mindset </bdi>(عقلية القاعدة المخصصة)</h2>
<p>كل قاعدة من صباح اليوم مرشحة لأن تكون قاعدة lint. هذا هو الإطار.</p>
<ul>
<li>الانتظار: <code>page.waitForTimeout</code> محظور. افحصه بـlint.</li>
<li>المحددات: <code>page.locator</code> بمحدد CSS غير مستحسن. افحصه بـlint.</li>
<li>المصادقة: <code>page.goto('/login')</code> في ملف اختبار غير إعدادي محظور. افحصه بـlint.</li>
<li>لقطات الشاشة: إضافة أساس لقطة جديد دون رسالة التزام تذكره أمر مريب. افحصه بـlint.</li>
<li>معالجات API: قراءة <code>userId</code> من جسم الطلب محظورة. افحصها بـlint.</li>
<li>معالجات المسارات: <code>catch</code> الذي يعيد 200 محظور. افحصه بـlint.</li>
</ul>
<p>ليست كل واحدة من تلك قاعدة lint اليوم. بعضها كذلك. وبعضها يحتاج قاعدة مخصصة. وبعضها يحتاج أداة مختلفة. لكن العقلية هي: <em>أي شيء أظل أجده في مراجعة الـPR وأستطيع وصفه ميكانيكيًا هو شيء أستطيع فحصه بـlint، وينبغي أن أفعل.</em></p>
<p>هذا الطرف الرخيص من حلقة التصحيح الذاتي. كل قاعدة تضيفها خطأ مستقبلي يلتقطه الوكيل ويصلحه دونك.</p>
<h2 id="eslint-rules-worth-turning-on-by-default-قواعد-eslint-التي-تستحق-التفعيل-افتراضيا"><bdi>ESLint rules worth turning on by default </bdi>(قواعد ESLint التي تستحق التفعيل افتراضيًا)</h2>
<p>قائمة قصيرة بقواعد <a href="https://eslint.org/">ESLint</a> التي تدفع ثمنها في قاعدة شيفرة يقودها وكيل، فيما يتجاوز ما يغطيه <code>@eslint/js/recommended</code> أصلًا:</p>
<ul>
<li><a href="https://eslint.org/docs/latest/rules/no-restricted-syntax"><code>no-restricted-syntax</code></a>—سكين الجيش السويسري للقواعد المخصصة. استخدمها لحظر <code>waitForTimeout</code>، و<code>networkidle</code>، و<code>goto('/login')</code> في الاختبارات، وأي شيء آخر تستطيع وصفه بمحدد AST.</li>
<li><code>@typescript-eslint/no-floating-promises</code>—كل وعد غير مُنتظَر في شيفرة وكيل هو حالة تسابق تنتظر الحدوث. خطأ صارم.</li>
<li><code>@typescript-eslint/no-misused-promises</code>—استخدام <code>await</code> في سياق منطقي، أو تمرير دالة غير متزامنة إلى دالة رد نداء تتوقّع مزامنة، إلخ. خطأ صارم.</li>
<li><code>@typescript-eslint/strict-boolean-expressions</code>—تفرض فحوص null صريحة بدلًا من <code>if (user)</code>، فتلقط فئة من أخطاء «السلسلة الفارغة كاذبة». تستحق.</li>
<li><code>no-console</code> مع قائمة سماح لـ<code>error</code> و<code>warn</code>—يمنع بعثرة <code>console.log</code> التي حذّرت منها في <a href="https://stevekinney.com/courses/self-testing-ai-agents/failure-dossiers-what-agents-actually-need-from-a-red-build">ملفات تشخيص الفشل</a>.</li>
<li>لدى <a href="https://github.com/sindresorhus/eslint-plugin-unicorn"><code>eslint-plugin-unicorn</code></a> مجموعة قواعد ذات رأي تلتقط أخطاء JavaScript الحديثة الدقيقة. لا أفعّل كلها، لكن <code>prefer-node-protocol</code> و<code>no-null</code> و<code>error-message</code> كلها تلتقط أشياء.</li>
</ul>
<p>قد يختلف نصيبك من الأخيرة حسب ذوق الفريق. الأربع الأولى غير قابلة للتفاوض عندي.</p>
<h2 id="writing-a-no-restricted-syntax-rule-كتابة-قاعدة-no-restricted-syntax"><bdi>Writing a <code>no-restricted-syntax</code> rule </bdi>(كتابة قاعدة <code>no-restricted-syntax</code>)</h2>
<p>هذه هي القاعدة التي تستحق بقاءها. تأخذ <code>no-restricted-syntax</code> محدد ESLint (لغة استعلام AST صغيرة) وتبلّغ عن أي عقدة تطابقه. تستطيع حظر نداءات دوال محددة، وأنماط محددة، واستخدامات API محددة، دون كتابة إضافة كاملة.</p>
<p>احظر <code>page.waitForTimeout</code>:</p>
<pre><code class="language-javascript"><span class="hljs-comment">// eslint.config.js</span>
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> [
  {
    <span class="hljs-attr">files</span>: [<span class="hljs-string">&#x27;tests/end-to-end/**/*.ts&#x27;</span>],
    <span class="hljs-attr">rules</span>: {
      <span class="hljs-string">&#x27;no-restricted-syntax&#x27;</span>: [
        <span class="hljs-string">&#x27;error&#x27;</span>,
        {
          <span class="hljs-attr">selector</span>: <span class="hljs-string">&quot;CallExpression[callee.property.name=&#x27;waitForTimeout&#x27;]&quot;</span>,
          <span class="hljs-attr">message</span>:
            <span class="hljs-string">&#x27;page.waitForTimeout is banned. Use expect(locator).toBeVisible() or page.waitForResponse instead. See agent rules → Playwright waiting.&#x27;</span>,
        },
      ],
    },
  },
];
</code></pre>
<p>لاحظ رسالة الخطأ. فهي تسمّي المخالفة، وتعرض البدائل، وتشير إلى قواعد الوكيل. وحين يتعثّر الوكيل بهذه القاعدة، تكون رسالة الخطأ مطالبة إصلاح قائمة بذاتها — تخبر الوكيل بما يفعله تاليًا. اكتب رسائل lint كأنها مطالبات لأنها <em>مطالبات</em>.</p>
<p>الآن مدّ القاعدة نفسها لتحظر بقية أنماط Playwright المضادة التي اصطدمنا بها في <a href="https://stevekinney.com/courses/self-testing-ai-agents/locators-and-the-accessibility-hierarchy">دروس Playwright</a>، زائد خطأ خادم متكرر — المعالجات التي تسحب <code>userId</code> من جسم الطلب بدلًا من الجلسة المُوثَّقة. كل محدد استعلام AST صغير؛ اقرأ تفسيرها تحت كتلة الشيفرة لتبني النموذج الذهني.</p>
<pre><code class="language-javascript">{
  <span class="hljs-attr">files</span>: [<span class="hljs-string">&#x27;tests/end-to-end/**/*.ts&#x27;</span>],
  <span class="hljs-attr">rules</span>: {
    <span class="hljs-string">&#x27;no-restricted-syntax&#x27;</span>: [
      <span class="hljs-string">&#x27;error&#x27;</span>,
      {
        <span class="hljs-attr">selector</span>: <span class="hljs-string">&quot;CallExpression[callee.property.name=&#x27;waitForTimeout&#x27;]&quot;</span>,
        <span class="hljs-attr">message</span>: <span class="hljs-string">&#x27;page.waitForTimeout is banned. Use expect(locator).toBeVisible() or page.waitForResponse instead. See agent rules → Playwright waiting.&#x27;</span>,
      },
      {
        <span class="hljs-attr">selector</span>: <span class="hljs-string">&quot;CallExpression[callee.property.name=&#x27;locator&#x27;][arguments.0.type=&#x27;Literal&#x27;]&quot;</span>,
        <span class="hljs-attr">message</span>: <span class="hljs-string">&#x27;page.locator with a string selector is discouraged. Use page.getByRole, getByLabel, getByText, or getByTestId. See agent rules → Playwright locators.&#x27;</span>,
      },
      {
        <span class="hljs-attr">selector</span>: <span class="hljs-string">&quot;CallExpression[callee.property.name=&#x27;waitForLoadState&#x27;] Literal[value=&#x27;networkidle&#x27;]&quot;</span>,
        <span class="hljs-attr">message</span>: <span class="hljs-string">&#x27;page.waitForLoadState(&quot;networkidle&quot;) is unreliable. Wait on a specific DOM signal or network response instead.&#x27;</span>,
      },
    ],
  },
},
{
  <span class="hljs-attr">files</span>: [<span class="hljs-string">&#x27;src/routes/api/**/*.ts&#x27;</span>],
  <span class="hljs-attr">rules</span>: {
    <span class="hljs-string">&#x27;no-restricted-syntax&#x27;</span>: [
      <span class="hljs-string">&#x27;error&#x27;</span>,
      {
        <span class="hljs-attr">selector</span>: <span class="hljs-string">&quot;MemberExpression[object.type=&#x27;MemberExpression&#x27;][object.property.name=&#x27;body&#x27;][property.name=&#x27;userId&#x27;]&quot;</span>,
        <span class="hljs-attr">message</span>: <span class="hljs-string">&#x27;Read userId from locals.user, not the request body. Trusting the client on identity is a permission bug.&#x27;</span>,
      },
    ],
  },
},
</code></pre>
<p>أربع قواعد، وملف إعداد واحد. وإليك ترجمة كل محدد إلى لغة بشرية مفهومة:</p>
<ul>
<li><strong><code>CallExpression[callee.property.name='waitForTimeout']</code></strong> يطابق <em>أي</em> نداء يكون فيه المُنادي <code>&lt;something&gt;.waitForTimeout(...)</code>. جزء <code>CallExpression</code> يستهدف نداء دالة. ومرشّح السمة <code>[callee.property.name='waitForTimeout']</code> يقول «يجب أن يكون المُنادي تعبير عضو اسم خاصيته <code>waitForTimeout</code>». فتحصل على <code>page.waitForTimeout(100)</code> وأيضًا <code>otherPage.waitForTimeout(100)</code>، وهذا جيد — فكلاهما ينبغي إعادة كتابته بالطريقة نفسها.</li>
<li><strong><code>CallExpression[callee.property.name='locator'][arguments.0.type='Literal']</code></strong> الشكل نفسه، زائد قيد أن الوسيط الأول (<code>arguments.0</code>) حرفي نص أو رقم أو regex. وهذا هو شكل «CSS الخام»؛ أما <code>page.locator(heading)</code> حيث <code>heading</code> متغيّر فيمرّ لأن الوسيط الأول <code>Identifier</code> لا <code>Literal</code>.</li>
<li><strong><code>CallExpression[callee.property.name='waitForLoadState'] Literal[value='networkidle']</code></strong> يستخدم عامل التركيب <em>التابع</em> (المسافة): «اعثر على أي <code>Literal</code> قيمته بالضبط السلسلة <code>networkidle</code>، في أي مكان داخل نداء <code>waitForLoadState</code>». وهكذا تطابق سلسلة <em>الوسيط</em> لا اسم الدالة.</li>
<li><strong><code>MemberExpression[object.type='MemberExpression'][object.property.name='body'][property.name='userId']</code></strong> يطابق تعبير عضو متداخلًا من الشكل <code>&lt;something&gt;.body.userId</code>. المطابقة الخارجية تستهدف الوصول إلى <code>.userId</code>، وقيد <code>object</code> يقول إن الشيء الذي يُوصَل إليه يجب أن يكون هو نفسه وصولًا إلى <code>&lt;x&gt;.body</code>. فينطلق على <code>request.body.userId</code> و<code>body.userId</code> وأي شيء آخر بهذا الشكل، بينما يترك <code>locals.user.id</code> وحده. والقاعدة تعيش تحت <code>src/routes/api/**/*.ts</code> لأن هناك يهمّ الخطأ.</li>
</ul>
<p>أربع قواعد، وملف إعداد واحد، وكلها تنطلق عند كل حفظ. وفي المرة التالية التي يمدّ فيها الوكيل يده إلى نمط محظور، يضع المحرّر تحته خطًا أحمر ويكون الإصلاح على بعد خطوة.</p>
<blockquote>
<p><strong>اكتب رسائل قواعد ESLint كأنها مطالبات إصلاح</strong></p>
<p>كل رسالة خطأ أعلاه تسمّي المخالفة، وتشير إلى البديل، وتذكر قواعد الوكيل. وحين يتعثّر الوكيل بالقاعدة، تكون الرسالة <em>هي</em> التعليم التالي في سياقه. تعامل مع هذه الرسائل كما تتعامل مع <a href="https://stevekinney.com/courses/self-testing-ai-agents/failure-dossiers-what-agents-actually-need-from-a-red-build">ملف تشخيص فشل الاختبار</a>: كلما كانت الرسالة أغنى، قلّ العمل الذي على الوكيل فعله للتعافي.</p>
</blockquote>
<h2 id="the-hard-rule-banning-any-gradually-القاعدة-الصعبة-حظر-any-تدريجيا"><bdi>The hard rule: banning <code>any</code> gradually </bdi>(القاعدة الصعبة: حظر <code>any</code> تدريجيًا)</h2>
<p><code>@typescript-eslint/no-explicit-any</code> قاعدة أريدها مفعّلة، لكن قلبها إلى <code>error</code> في قاعدة شيفرة قائمة انتحار — كل <code>any</code> في كل مكان ينفجر دفعة واحدة ويكرهني الفريق. والحل هو التشديد التدريجي.</p>
<ul>
<li>ابدأ بـ<code>@typescript-eslint/no-explicit-any</code>: <code>warn</code>. يرى الوكيل التحذيرات لكنه لا يُحظر.</li>
<li>اقترنها بـ<code>@typescript-eslint/no-unsafe-assignment</code>، و<code>no-unsafe-member-access</code>، و<code>no-unsafe-call</code> كـ<code>warn</code>. فهي تلتقط الآثار <em>اللاحقة</em> لـ<code>any</code> — حيث يتسرّب <code>any</code> إلى شيفرة أخرى.</li>
<li>ضع قاعدة «الملفات الجديدة» عبر <a href="https://github.com/javierbrea/eslint-plugin-boundaries">eslint-plugin-boundaries</a> أو تجاوز بسيط <code>files: ['src/new-module/**']</code> يقلب القواعد إلى <code>error</code> في الشيفرة الجديدة.</li>
<li>تتبّع عدد التحذيرات في CI وارفض دمج طلبات الـPR التي تزيده. أستخدم سكربت <code>bun run lint --max-warnings=&lt;current-count&gt;</code> يثبّت العدد.</li>
</ul>
<p>الأثر: الشيفرة الجديدة مكتوبة بأنواع صارمة، والشيفرة القديمة تُنظّف انتهازيًا، والوكيل — الذي يكتب شيفرة جديدة في الغالب — يرى أخطاء صارمة في عمله لكنه لا يغرق في تحذيرات موجودة سلفًا. هذا هو النمط الذي يتيح تفعيل قواعد صارمة على قاعدة شيفرة من 10,000 ملف دون إحراقها.</p>
<h2 id="typescript-strict-mode-with-the-evidence-الوضع-الصارم-مع-الأدلة"><bdi>TypeScript: strict mode, with the evidence </bdi>(الوضع الصارم، مع الأدلّة)</h2>
<p><code>tsconfig.json</code>:</p>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;compilerOptions&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;strict&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;noImplicitAny&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;strictNullChecks&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;strictFunctionTypes&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;strictBindCallApply&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;strictPropertyInitialization&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;noImplicitThis&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;alwaysStrict&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;noUncheckedIndexedAccess&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;noFallthroughCasesInSwitch&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;noImplicitReturns&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;noUnusedLocals&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;noUnusedParameters&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;exactOptionalPropertyTypes&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<p><code>strict: true</code> يمنحك معظم هذه تلقائيًا. والتي تستحق التسمية صراحة لأنها معطّلة افتراضيًا حتى تحت strict:</p>
<ul>
<li><strong><a href="https://www.typescriptlang.org/tsconfig/#noUncheckedIndexedAccess"><code>noUncheckedIndexedAccess</code></a></strong>—هذه هي التي تحوّل <code>array[0]</code> إلى <code>T | undefined</code>. إنها مزعجة. وهي أيضًا القاعدة التي تلتقط «افترض الوكيل أن للمصفوفة عنصرًا عند الفهرس 0 ولم يكن كذلك». أبقِها مفعّلة. وابتلع الإزعاج.</li>
<li><strong><code>exactOptionalPropertyTypes</code></strong>—تميّز بين <code>{ x?: number }</code> و<code>{ x: number | undefined }</code>، وهو فرق دقيق لكنه يهمّ عقود API.</li>
<li><strong><code>noUnusedLocals</code> / <code>noUnusedParameters</code></strong>—تلتقط الاستيرادات الميتة والوسائط المنسية. ومكافأة إضافية: كثيرًا ما تلتقط عمليات إعادة هيكلة نصف مكتوبة حيث أعاد الوكيل تسمية شيء وترك المرجع القديم خلفه.</li>
</ul>
<p>كل هذه رخيصة التفعيل على قاعدة شيفرة جديدة ومكلفة على قاعدة قديمة. إن كان Shelf جديدًا، ففعّل كل شيء. وإن كان مشروعك الحقيقي أقدم، فاستخدم نمط التشديد التدريجي من قسم <code>any</code> أعلاه.</p>
<h2 id="the-agent-rules-قواعد-الوكيل"><bdi>The agent rules </bdi>(قواعد الوكيل)</h2>
<p>قواعد lint لا تساوي شيئًا إن لم يشغّلها الوكيل. حدّث ملف التعليمات:</p>
<pre><code class="language-markdown"><span class="hljs-section">## Static checks</span>

Run these before declaring a task done. They must exit zero:

<span class="hljs-bullet">-</span> <span class="hljs-code">\`npm run lint\`</span>—ESLint with strict custom rules
<span class="hljs-bullet">-</span> <span class="hljs-code">\`npm run typecheck\`</span>—TypeScript strict mode

If lint fails, read the error message. It names the violation, the
file, and the fix. Do not add <span class="hljs-code">\`eslint-disable\`</span> comments to bypass. Do
not change a rule from <span class="hljs-code">\`error\`</span> to <span class="hljs-code">\`warn\`</span>. Fix the code.

If typecheck fails, fix the types. Do not use <span class="hljs-code">\`any\`</span>. Do not use
<span class="hljs-code">\`@ts-expect-error\`</span>. If you truly cannot type something (rare), ask
before silencing.
</code></pre>
<p>قاعدة «لا تستخدم <code>@ts-expect-error</code>» موجودة تحديدًا لمنع مخرج الهروب المفضل لدى الوكيل. حين لا يستطيع وكيل إرضاء TypeScript، سيلجأ افتراضيًا إلى <code>@ts-expect-error</code> مع تعليق غامض ويمضي. وذلك انحدار صامت في سلامة أنواعك. احظره على مستوى القواعد.</p>
<h2 id="what-belongs-beside-lint-and-types-ما-ينتمي-بجانب-lint-والأنواع-في-الطبقة-الثابتة"><bdi>What belongs beside lint and types </bdi>(ما ينتمي بجانب lint والأنواع في الطبقة الثابتة)</h2>
<p>Lint والأنواع هما الجزء الخاص بـ<em>شكل الشيفرة</em> في الطبقة الثابتة. وهناك فحصان آخران ينتميان إلى المرتبة نفسها رغم أنهما ليسا قواعد ESLint. أذكرهما هنا لتعرف أين يقعان؛ ولكل منهما درسه.</p>
<ul>
<li><strong>كشف الشيفرة الميتة</strong> بـ<code>knip</code>. فالملفات اليتيمة التي لم يعد أحد يستوردها نوع محدد من نتائج lint. ويغطي <a href="https://stevekinney.com/courses/self-testing-ai-agents/dead-code-detection">كشف الشيفرة الميتة</a> إعداد <code>knip.json</code>.</li>
<li><strong>فحص الأسرار</strong> بـ<code>gitleaks</code>. هذه تستحق التنبيه لأن مختبر الطبقة الثابتة يتوقع منك ربطها في <code>lefthook.yml</code> كأمر <code>secrets</code> بجانب أمري ESLint وPrettier، كي يشغّل pre-commit lint والتنسيق وفحص الأسرار بالتوازي. راجع <a href="https://stevekinney.com/courses/self-testing-ai-agents/secret-scanning-with-gitleaks">فحص الأسرار مع Gitleaks</a> للأمر <code>secrets</code> الكامل والسكربت المساعد الذي يفحص اللقطة <em>المرحّلة</em> لا شجرة العمل.</li>
</ul>
<p>لا تحتاج إلى ربطهما بعد — فذلك المختبر. لكن ينبغي أن يكون كلاهما في ذهنك كـ«يعيش بجانب ESLint في حلقة pre-commit» بحلول انتهائك من هذا الدرس.</p>
<h2 id="the-one-thing-to-remember-الشيء-الوحيد-الذي-يجب-تذكره"><bdi>The one thing to remember </bdi>(الشيء الوحيد الذي يجب تذكّره)</h2>
<p>افتراضات ESLint أرضية، لا هدف. وكل خطأ وكيل متكرر مرشح لقاعدة مخصصة، و<code>no-restricted-syntax</code> معبّرة بما يكفي لتشفير معظمها. اكتب رسائل الخطأ كأنها مطالبات، لأنها أول ما يقرأه الوكيل حين يتعثّر بالقاعدة. والفحوص الثابتة المحكمة تعيد ثمنها فورًا تقريبًا — فهي أرخص وأسرع حلقة تغذية راجعة في المكدّس كله.</p>
<h2 id="additional-reading-قراءات-إضافية"><bdi>Additional reading </bdi>(قراءات إضافية)</h2>
<ul>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/the-static-layer-as-underlayment">الطبقة الثابتة كبطانة أساس</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/dead-code-detection">كشف الشيفرة الميتة</a></li>
</ul>
`,c={book:s,chapter:e,chapterTitle:n,slug:t,title:a,headings:o,html:l};export{s as book,e as chapter,n as chapterTitle,c as default,o as headings,l as html,t as slug,a as title};
