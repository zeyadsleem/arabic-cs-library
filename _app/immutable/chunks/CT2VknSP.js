const s="kinney",n="self-testing-ai-agents",a="وكلاء ذكاء اصطناعي يختبرون أنفسهم",e="lab-wrap-a-custom-verification-mcp",t="مختبر",o=[{depth:2,id:"1-registration-التسجيل-mcpjson",text:"1. Registration (التسجيل) — .mcp.json"},{depth:2,id:"2-the-server-file-ملف-الخادم-toolsshelf-verification-serverserverts",text:"2. The server file (ملف الخادم) — tools/shelf-verification-server/server.ts"},{depth:3,id:"imports-constants-and-the-server-version-الاستيرادات-والثوابت-ونسخة-الخادم",text:"Imports, constants, and the server version (الاستيرادات والثوابت ونسخة الخادم)"},{depth:3,id:"the-tool-contract-عقد-الأداة",text:"The tool contract (عقد الأداة)"},{depth:3,id:"the-handler-المعالج",text:"The handler (المعالج)"},{depth:3,id:"the-transport-النقل",text:"The transport (النقل)"},{depth:2,id:"3-using-it-3-استخدامه",text:"3. Using it (3. استخدامه)"},{depth:2,id:"acceptance-criteria-معايير-القبول",text:"Acceptance criteria (معايير القبول)"},{depth:2,id:"extra-goals-أهداف-إضافية",text:"Extra goals (أهداف إضافية)"},{depth:2,id:"what-should-be-left-in-your-hands-ما-ينبغي-أن-يتبقى-بيدك",text:"What should be left in your hands (ما ينبغي أن يتبقّى بيدك)"},{depth:2,id:"additional-reading-قراءات-إضافية",text:"Additional reading (قراءات إضافية)"}],l=`<p>النسخة الابتدائية من Shelf لا تأتي بأداة <code>verify_shelf_page</code>. وبنهاية هذا الشرح التفصيلي تكون قد بنيتها بنفسك، وتكون قادرًا على بناء أداة مكافئة لهدف تحقّق مختلف في مشروعك.</p>
<blockquote>
<p><strong>المتطلّبات المسبقة</strong></p>
<p>أكمل <a href="https://stevekinney.com/courses/self-testing-ai-agents/writing-a-custom-mcp-wrapper">كتابة غلاف MCP مخصّص</a> أولًا. يفترض هذا المختبر أنك رأيت شكل خادم MCP وتعرف ما الغرض من <code>McpServer</code> و<code>registerTool</code> و<code>StdioServerTransport</code>.</p>
</blockquote>
<blockquote>
<p><strong>في النسخة الابتدائية الحالية</strong></p>
<p>ملف <code>.mcp.json</code> في الجذر لا يشحن افتراضيًا إلا مُدخل MCP الخاص بـ<code>svelte</code>. وإذا كنت قد أكملت مختبر وكلاء Playwright بالفعل، فقد يكون لديك الآن مُدخل <code>playwright-test</code> أيضًا. وعلى أي حال، فهذا المختبر هو المكان الذي تضيف فيه <code>@modelcontextprotocol/sdk</code> و<code>zod</code> وملف <code>tools/shelf-verification-server/server.ts</code> وتسجيله المطابق في <code>.mcp.json</code> دون أن تدهس المُدخلات الموجودة لديك.</p>
</blockquote>
<p>قبل أن تبدأ، ثبّت اعتماديات الخادم:</p>
<pre><code class="language-bash">npm install -D @modelcontextprotocol/sdk zod
</code></pre>
<h2 id="1-registration-التسجيل-mcpjson"><bdi>1. Registration </bdi>(التسجيل) — <code>.mcp.json</code></h2>
<p>افتح <code>.mcp.json</code> في جذر المستودع وأضف مُدخل <code>shelf-verification</code>:</p>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;mcpServers&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;shelf-verification&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
      <span class="hljs-attr">&quot;type&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;stdio&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;command&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;npx&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;args&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;tsx&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-string">&quot;./tools/shelf-verification-server/server.ts&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;env&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;SHELF_BASE_URL&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;http://127.0.0.1:4173&quot;</span> <span class="hljs-punctuation">}</span>
    <span class="hljs-punctuation">}</span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<p>لاحظ أنه يعمل تحت <code>tsx</code> (TypeScript مباشرةً، بلا خطوة بناء) ويمرّر عنوان URL الأساسي عبر البيئة، لا كوسيط في سطر الأوامر. وهذا مهم لأن ملف الخادم نفسه يستطيع أن يشير إلى معاينة محلية أو عنوان URL لبيئة اختبار أو خادم تطوير حيّ، دون تغيير في الشيفرة.</p>
<p><strong>سؤال:</strong> لماذا <code>stdio</code> بدلًا من HTTP؟ (الجواب: نقل stdio في MCP يُبقي الخادم محصورًا في عميل واحد ومحادثة واحدة. فلا إدارة منافذ، ولا مصادقة، ولا سطح شبكة مكشوف. ومضيف MCP يُفرّخ الخادم كعملية فرعية ويتحدّث معه عبر أنابيب — وهو مثالي لأدوات محلية في المستودع مثل هذه.)</p>
<h2 id="2-the-server-file-ملف-الخادم-toolsshelf-verification-serverserverts"><bdi>2. The server file </bdi>(ملف الخادم) — <code>tools/shelf-verification-server/server.ts</code></h2>
<p>أنشئ <code>tools/shelf-verification-server/server.ts</code>. إنه ملف قصير — امشِ على أقسامه الأربعة:</p>
<h3 id="imports-constants-and-the-server-version-الاستيرادات-والثوابت-ونسخة-الخادم"><bdi>Imports, constants, and the server version </bdi>(الاستيرادات والثوابت ونسخة الخادم)</h3>
<pre><code class="language-typescript"><span class="hljs-keyword">import</span> fs <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;node:fs&#x27;</span>;
<span class="hljs-keyword">import</span> path <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;node:path&#x27;</span>;
<span class="hljs-keyword">import</span> { <span class="hljs-title class_">McpServer</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@modelcontextprotocol/sdk/server/mcp.js&#x27;</span>;
<span class="hljs-keyword">import</span> { <span class="hljs-title class_">StdioServerTransport</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@modelcontextprotocol/sdk/server/stdio.js&#x27;</span>;
<span class="hljs-keyword">import</span> { chromium } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;playwright&#x27;</span>;
<span class="hljs-keyword">import</span> { z } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;zod&#x27;</span>;

<span class="hljs-keyword">const</span> <span class="hljs-variable constant_">STORAGE_STATE_PATH</span> = path.<span class="hljs-title function_">resolve</span>(<span class="hljs-string">&#x27;playwright/.authentication/user.json&#x27;</span>);
<span class="hljs-keyword">const</span> baseUrl = process.<span class="hljs-property">env</span>.<span class="hljs-property">SHELF_BASE_URL</span> ?? <span class="hljs-string">&#x27;http://127.0.0.1:4173&#x27;</span>;

<span class="hljs-keyword">const</span> server = <span class="hljs-keyword">new</span> <span class="hljs-title class_">McpServer</span>({ <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;shelf-verification&#x27;</span>, <span class="hljs-attr">version</span>: <span class="hljs-string">&#x27;0.1.0&#x27;</span> });
</code></pre>
<p>ثمّة أمران يجدر ملاحظتهما. أولهما أن <code>STORAGE_STATE_PATH</code> يشير إلى الملف نفسه الذي تكتبه تهيئة حالة التخزين في Playwright — فتتشارك أداة MCP جلسة متصفح مُوثّقة مع بقية مجموعة الاختبارات. وثانيهما أن اسم الخادم (<code>shelf-verification</code>) يطابق مفتاح <code>.mcp.json</code>. وهذا ليس مفروضًا من الـSDK، لكن إبقاءهما متطابقين هو الفرق بين مُنقّح أخطاء مقروء ومُنقّح يستعصي على الفهم.</p>
<h3 id="the-tool-contract-عقد-الأداة"><bdi>The tool contract </bdi>(عقد الأداة)</h3>
<pre><code class="language-typescript">server.<span class="hljs-title function_">registerTool</span>(
  <span class="hljs-string">&#x27;verify_shelf_page&#x27;</span>,
  {
    <span class="hljs-attr">description</span>:
      <span class="hljs-string">&#x27;Open the Shelf app and verify the public /shelf/[username] route renders correctly. ...&#x27;</span>,
    <span class="hljs-attr">inputSchema</span>: {
      <span class="hljs-attr">username</span>: z.<span class="hljs-title function_">string</span>().<span class="hljs-title function_">min</span>(<span class="hljs-number">1</span>).<span class="hljs-title function_">describe</span>(<span class="hljs-string">&#x27;The reader handle, e.g. &quot;alice&quot; for alice@example.com&#x27;</span>),
    },
    <span class="hljs-attr">outputSchema</span>: {
      <span class="hljs-attr">ok</span>: z.<span class="hljs-title function_">boolean</span>(),
      <span class="hljs-attr">bookCount</span>: z.<span class="hljs-title function_">number</span>().<span class="hljs-title function_">int</span>().<span class="hljs-title function_">nonnegative</span>(),
      <span class="hljs-attr">consoleErrors</span>: z.<span class="hljs-title function_">array</span>(z.<span class="hljs-title function_">string</span>()),
      <span class="hljs-attr">url</span>: z.<span class="hljs-title function_">string</span>(),
    },
  } <span class="hljs-comment">/* handler below */</span>,
);
</code></pre>
<p>هذا هو العقد كله: مُدخل واحد (<code>username</code>)، وأربعة مُخرجات (<code>ok</code>، و<code>bookCount</code>، و<code>consoleErrors</code>، و<code>url</code>). ودالة <code>.describe()</code> على المُدخل حاملة للحِمل — فالوكيل يقرأها ويستخدمها ليقرّر ما يمرّره. فبلا الوصف، قد يخمّن النموذج أن <code>username</code> تعني عنوان البريد الكامل، فتفشل الأداة في العثور على القارئ.</p>
<p><strong>سؤال:</strong> لماذا تُعيد <code>url</code> ضمن المُخرجات مع أن الوكيل يعرف نظريًا عنوان URL الذي سأل عنه؟ (الجواب: الوكيل لا يعرف إلا <code>username</code> التي مرّرها. والخادم هو من يبني عنوان URL الحقيقي — عنوان URL الأساسي زائد المسار زائد الترميز. ووضع <code>url</code> في المُخرجات المُهيكلة يعني أن الوكيل يستطيع أن يقتبس عنوان URL الدقيق في ملخّصه إلى المستخدم، وهو أنفع بكثير من «استدعيت verify_shelf_page بالاسم alice.»)</p>
<h3 id="the-handler-المعالج"><bdi>The handler </bdi>(المعالج)</h3>
<pre><code class="language-typescript"><span class="hljs-title function_">async</span> ({ username }) =&gt; {
  <span class="hljs-keyword">const</span> targetUrl = <span class="hljs-string">\`<span class="hljs-subst">\${baseUrl}</span>/shelf/<span class="hljs-subst">\${<span class="hljs-built_in">encodeURIComponent</span>(username)}</span>\`</span>;
  <span class="hljs-keyword">const</span> browser = <span class="hljs-keyword">await</span> chromium.<span class="hljs-title function_">launch</span>();
  <span class="hljs-keyword">try</span> {
    <span class="hljs-comment">// Reuse the authenticated storage state when it exists — even though</span>
    <span class="hljs-comment">// the /shelf/[username] page is public, the Playwright session stays</span>
    <span class="hljs-comment">// consistent with the rest of the workshop tooling.</span>
    <span class="hljs-keyword">const</span> contextOptions = fs.<span class="hljs-title function_">existsSync</span>(<span class="hljs-variable constant_">STORAGE_STATE_PATH</span>)
      ? { <span class="hljs-attr">storageState</span>: <span class="hljs-variable constant_">STORAGE_STATE_PATH</span> }
      : {};
    <span class="hljs-keyword">const</span> context = <span class="hljs-keyword">await</span> browser.<span class="hljs-title function_">newContext</span>(contextOptions);
    <span class="hljs-keyword">const</span> page = <span class="hljs-keyword">await</span> context.<span class="hljs-title function_">newPage</span>();

    <span class="hljs-keyword">const</span> <span class="hljs-attr">consoleErrors</span>: <span class="hljs-built_in">string</span>[] = [];
    page.<span class="hljs-title function_">on</span>(<span class="hljs-string">&#x27;console&#x27;</span>, <span class="hljs-function">(<span class="hljs-params">message</span>) =&gt;</span> {
      <span class="hljs-keyword">if</span> (message.<span class="hljs-title function_">type</span>() === <span class="hljs-string">&#x27;error&#x27;</span>) consoleErrors.<span class="hljs-title function_">push</span>(message.<span class="hljs-title function_">text</span>());
    });

    <span class="hljs-keyword">await</span> page.<span class="hljs-title function_">goto</span>(targetUrl);
    <span class="hljs-keyword">await</span> page.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;heading&#x27;</span>, { <span class="hljs-attr">level</span>: <span class="hljs-number">1</span> }).<span class="hljs-title function_">waitFor</span>();

    <span class="hljs-keyword">const</span> bookCount = <span class="hljs-keyword">await</span> page.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;article&#x27;</span>).<span class="hljs-title function_">count</span>();
    <span class="hljs-keyword">const</span> result = {
      <span class="hljs-attr">ok</span>: consoleErrors.<span class="hljs-property">length</span> === <span class="hljs-number">0</span> &amp;&amp; bookCount &gt;= <span class="hljs-number">0</span>,
      bookCount,
      consoleErrors,
      <span class="hljs-attr">url</span>: targetUrl,
    };

    <span class="hljs-keyword">return</span> {
      <span class="hljs-attr">content</span>: [{ <span class="hljs-attr">type</span>: <span class="hljs-string">&#x27;text&#x27;</span>, <span class="hljs-attr">text</span>: <span class="hljs-title class_">JSON</span>.<span class="hljs-title function_">stringify</span>(result, <span class="hljs-literal">null</span>, <span class="hljs-number">2</span>) }],
      <span class="hljs-attr">structuredContent</span>: result,
    };
  } <span class="hljs-keyword">finally</span> {
    <span class="hljs-keyword">await</span> browser.<span class="hljs-title function_">close</span>();
  }
};
</code></pre>
<p>كتلة <code>finally</code> هي أهم سطر في الملف. فبلاها، أي طرح أعلى منها — مهلة تنقّل، أو خطأ شبكة، أو محدّد معطوب — يُسرّب عملية Chromium. فيبقى الخادم حيًّا، ويظلّ الوكيل يستدعي الأداة، وكل استدعاء فاشل يلتهم 200 ميغابايت أخرى من الذاكرة العشوائية. و<code>finally</code> ليست اختيارية.</p>
<p>ومُسند <code>ok</code> فضفاض عن قصد (<code>bookCount &gt;= 0</code>) لأن المسار العام <code>/shelf/[username]</code> صفحة حقيقية حتى لرفّ فارغ — فـ«لا كتب بعد» تصيير صحيح. وإن كان نطاق مسألتك يقول غير ذلك، فشدّده إلى <code>bookCount &gt; 0</code>.</p>
<p>وشكل الإرجاع يستخدم كليهما: <code>content</code> (لمضيفي MCP الذين يقرأون قناة النص) و<code>structuredContent</code> (للمضيفين الذين يحترمون مخطّط المُخرجات المُهيكلة). والإرجاع لكليهما يعني أن الأداة تعمل مع أي من النوعين دون تفرّع.</p>
<h3 id="the-transport-النقل"><bdi>The transport </bdi>(النقل)</h3>
<pre><code class="language-typescript"><span class="hljs-keyword">const</span> transport = <span class="hljs-keyword">new</span> <span class="hljs-title class_">StdioServerTransport</span>();
<span class="hljs-keyword">await</span> server.<span class="hljs-title function_">connect</span>(transport);
</code></pre>
<p>وصل الخادم بـstdio. و<code>server.connect()</code> هو الاستدعاء الذي يبدأ الاستماع لرسائل JSON-RPC على المدخل القياسي للعملية والردّ على المخرج القياسي. ولا شيء آخر.</p>
<p><strong>سؤال:</strong> لماذا لا يُغلَّف هذا بـ<code>try/catch</code> أو معالج إيقاف؟ (الجواب: عندما يقتل مضيف MCP العملية الفرعية، يُغلق المدخل القياسي فينسلّ النقل من تلقاء نفسه بنظافة. وإضافة معالج <code>SIGTERM</code> لـ«الإغلاق بلطف» من نوع الشيفرة الدفاعية التي تبدو مسؤولة لكنها تُسرّب التعقيد. وإن ماتت العملية الفرعية موتًا صعبًا، يُفرّخ المضيف واحدة جديدة.)</p>
<h2 id="3-using-it-3-استخدامه"><bdi>3. Using it </bdi>(3. استخدامه)</h2>
<p>اطلب من الوكيل أن يتحقّق من رفّ alice. مثال على الطلب:</p>
<blockquote>
<p>شغّل <code>verify_shelf_page</code> بالاسم «alice» وأبلغني بالنتيجة. وإن كانت <code>ok</code> خاطئة، فشخّص السبب.</p>
</blockquote>
<p>يستدعي الوكيل الأداة، فيحصل على المُخرجات المُهيكلة، ويتصرّف بناءً عليها.</p>
<p><img src="/arabic-cs-library/images/kinney/2dd3ff9d7f78d14b.webp" alt="مسار الرفّ العام الذي يستهدفه "></p>
<p>المسار العام للرفّ الذي تستهدفه <code>verify_shelf_page</code></p>
<h2 id="acceptance-criteria-معايير-القبول"><bdi>Acceptance criteria </bdi>(معايير القبول)</h2>
<p>لا يمكنك أن تشقّ طريقك في هذا بالنسخ واللصق — فالشيفرة موجودة سلفًا. تكون قد انتهيت حين تستطيع الإجابة عن كل سؤال من هذه دون أن تنظر:</p>
<ul>
<li>لماذا يستخدم <code>.mcp.json</code> نقل <code>stdio</code> بدلًا من HTTP؟</li>
<li>لماذا يشير <code>STORAGE_STATE_PATH</code> إلى الملف نفسه الذي تستخدمه Playwright؟</li>
<li>لماذا تكون <code>describe()</code> على مُدخل <code>username</code> حاملة للحِمل؟</li>
<li>لماذا تتضمّن المُخرجات <code>url</code> مع أن الوكيل مرّر الاسم بالفعل؟</li>
<li>ماذا يحدث إن أزلت كتلة <code>finally</code> وطرح <code>page.goto</code> استثناءً؟</li>
<li>لماذا مُسند <code>ok</code> هو <code>bookCount &gt;= 0</code> بدلًا من <code>bookCount &gt; 0</code>؟</li>
<li>لماذا يتضمّن شكل الإرجاع كليهما: <code>content</code> و<code>structuredContent</code>؟</li>
<li>لماذا لا يوجد معالج إيقاف صريح على النقل؟</li>
</ul>
<p>وفحص آلي واحد إضافةً إلى ذلك:</p>
<ul>
<li>أعد تشغيل مضيف MCP لديك. اطلب من الوكيل تشغيل <code>verify_shelf_page</code> بالاسم <code>alice</code>. ينبغي أن تتضمّن النتيجة <code>ok: true</code>، و<code>bookCount</code> غير سالب، ومصفوفة <code>consoleErrors</code> فارغة، و<code>url</code> المبنيّ. أضف الآن <code>console.error('oops')</code> إلى <code>src/routes/shelf/[username]/+page.svelte</code>، وأعد تشغيل الأداة، وتأكّد أن <code>ok</code> تنقلب إلى <code>false</code> وأن <code>consoleErrors</code> تحتوي نصّك.</li>
</ul>
<h2 id="extra-goals-أهداف-إضافية"><bdi>Extra goals </bdi>(أهداف إضافية)</h2>
<ul>
<li>أضف أداة ثانية، <code>check_accessibility</code>، تشغّل <a href="https://github.com/dequelabs/axe-core">axe-core</a> على عنوان URL وتُعيد الانتهاكات بصيغة JSON مُهيكلة. حزمة <a href="https://github.com/abhinaba-ghosh/axe-playwright">axe-playwright-npm</a> تجعل هذا تنفيذًا من نحو 15 سطرًا.</li>
<li>أضف أداة ثالثة، <code>database_snapshot</code>، تستدعي واجهة Shelf البرمجية لتقرأ الحالة الراهنة لقاعدة بيانات الاختبار (الكتب، والأرفف، والمستخدمون) وتُعيدها بصيغة JSON. وهذا نافع لي«ينظر» الوكيل إلى الحالة دون قراءة SQL خام.</li>
<li>اجعل خادمك يسجّل كل استدعاءات الأدوات في ملف عند <code>./mcp-log.txt</code> حتى تستطيع متابعة نهاية السجل بينما يعمل الوكيل. وسجّل إلى stderr، لا إلى stdout (فـstdout هي قناة بروتوكول MCP).</li>
<li>اختبر خادمك منفردًا بـ<a href="https://github.com/modelcontextprotocol/inspector">MCP Inspector</a> قبل توصيله بالوكيل.</li>
</ul>
<h2 id="what-should-be-left-in-your-hands-ما-ينبغي-أن-يتبقى-بيدك"><bdi>What should be left in your hands </bdi>(ما ينبغي أن يتبقّى بيدك)</h2>
<p>MCP مخصّص عامل، مسجّل مع Claude Code، يستطيع الوكيل استدعاءه للتحقّق من صفحة Shelf الرئيسية. وقاعدة في <code>CLAUDE.md</code> تطلب من الوكيل تفضيله. وانخفاض صغير لكنه قابل للقياس في حاجة الوكيل إلى تركيب أوليّات Playwright من الصفر.</p>
<p>هذه هي أحكم حلقة تحقّق سنبنيها اليوم. يُجري الوكيل تعديلًا، ويستدعي <code>verify_shelf_page</code>، ويقرأ النتيجة، ويكرّر. لا إنسان في الحلقة، ولا أوامر صدفة، ولا تخمين. وهذا هو الرهان كله وقد صار واقعًا.</p>
<h2 id="additional-reading-قراءات-إضافية"><bdi>Additional reading </bdi>(قراءات إضافية)</h2>
<ul>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/wrap-a-custom-verification-mcp-solution">الحلّ</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/writing-a-custom-mcp-wrapper">كتابة غلاف MCP مخصّص</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/failure-dossiers-what-agents-actually-need-from-a-red-build">ملفّات الفشل: ما يحتاجه الوكلاء فعلًا من بناء أحمر</a></li>
</ul>
`,c={book:s,chapter:n,chapterTitle:a,slug:e,title:t,headings:o,html:l};export{s as book,n as chapter,a as chapterTitle,c as default,o as headings,l as html,e as slug,t as title};
