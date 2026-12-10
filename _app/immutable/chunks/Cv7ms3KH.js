const s="patterns-dev",n="vanilla",a="أنماط JavaScript",l="singleton-pattern",t="نمط المفرد (singleton)",p=[{depth:2,id:"خط-أساس-نمط-المفرد-القائم-على-الأصناف",text:"خط أساس: نمط المفرد القائم على الأصناف"}],e=`<p>نمط المفرد (singleton) هو كائن موجود مرة واحدة فقط طوال عمر التطبيق. يحصل كل مستدعٍ عليه على النسخة نفسها — الحالة نفسها، والطرق نفسها، والهوية نفسها. يظهر هذا النمط متى كان هناك مورد مشترك فعلًا: مجموعة اتصالات بقاعدة بيانات، أو عميل أعلام ميزات يستعلم عن خدمة بعيدة، أو WebSocket يوزع الرسائل الواردة على مشتركين كثيرين، أو عميل تحليلات يجمع الأحداث قبل إرسالها.</p>
<p>في كل هذه الحالات، لا تريد وجود نسختين من الشيء نفسه. مجموعتا اتصالات تضاعفان عدد الاتصالات. أما عميلان للتحليلات فسيتنافسان عند الإرسال. إن نمط المفرد هو الإجابة التقليدية على: «تأكد من وجود نسخة واحدة، مهما تعددت الأماكن التي تطلبها».</p>
<p>مع ذلك، قبل استخدام النمط، من المفيد طرح سؤال سيعود إليه المقال: <strong>هل تحتاج فعلًا إلى نمط مفرد، أم تحتاج فقط إلى قيمة تعيش في نطاق الوحدة (module scope)؟</strong> في JavaScript الحديثة يُخلط غالبًا بين الأمرين، والخيار الثاني هو الأفضل في الغالبية العظمى من الحالات.</p>
<h2 id="خط-أساس-نمط-المفرد-القائم-على-الأصناف">خط أساس: نمط المفرد القائم على الأصناف</h2>
<p>إليك تنفيذًا كلاسيكية حُدِّثت باستخدام حقول الأصناف الخاصة وواصف ثابت. سنستخدم عميل أعلام ميزات كمثال متواصل — وهي خدمة تحمّل قيم الأعلام مرة واحدة وتقدمها إلى بقية التطبيق.</p>
<pre><code class="language-javascript"><span class="hljs-keyword">class</span> <span class="hljs-title class_">FeatureFlags</span> {
<span class="hljs-comment">// Private static slot for the one instance</span>
<span class="hljs-keyword">static</span> #instance = <span class="hljs-literal">null</span>;
<span class="hljs-comment">// Private state — invisible outside the class</span>
#flags = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Map</span>();
#loaded = <span class="hljs-literal">false</span>;
<span class="hljs-title function_">constructor</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">if</span> (<span class="hljs-title class_">FeatureFlags</span>.#instance) {
<span class="hljs-keyword">return</span> <span class="hljs-title class_">FeatureFlags</span>.#instance;
}
<span class="hljs-title class_">FeatureFlags</span>.#instance = <span class="hljs-variable language_">this</span>;
}
<span class="hljs-keyword">static</span> <span class="hljs-title function_">getInstance</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">return</span> (<span class="hljs-title class_">FeatureFlags</span>.#instance ??= <span class="hljs-keyword">new</span> <span class="hljs-title class_">FeatureFlags</span>());
}
<span class="hljs-keyword">async</span> <span class="hljs-title function_">load</span>(<span class="hljs-params">url</span>) {
<span class="hljs-keyword">if</span> (<span class="hljs-variable language_">this</span>.#loaded) <span class="hljs-keyword">return</span>;
<span class="hljs-keyword">const</span> res = <span class="hljs-keyword">await</span> <span class="hljs-title function_">fetch</span>(url);
<span class="hljs-keyword">const</span> data = <span class="hljs-keyword">await</span> res.<span class="hljs-title function_">json</span>();
<span class="hljs-keyword">for</span> (<span class="hljs-keyword">const</span> [key, value] <span class="hljs-keyword">of</span> <span class="hljs-title class_">Object</span>.<span class="hljs-title function_">entries</span>(data)) {
<span class="hljs-variable language_">this</span>.#flags.<span class="hljs-title function_">set</span>(key, value);
}
<span class="hljs-variable language_">this</span>.#loaded = <span class="hljs-literal">true</span>;
}
<span class="hljs-title function_">isEnabled</span>(<span class="hljs-params">name</span>) {
<span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>.#flags.<span class="hljs-title function_">get</span>(name) === <span class="hljs-literal">true</span>;
}
}
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-title class_">FeatureFlags</span>;<span class="hljs-string">\`\`</span><span class="hljs-string">\`

هناك أمران يستحقان الانتباه. يستخدم الحقل \`</span>#instance<span class="hljs-string">\` حقلًا ساكنًا خاصًا وفق ES2022، ولذلك لا يمكن لأي شيفرة خارجية استبداله. كما يبقي الإسناد المنطقي \`</span>??=<span class="hljs-string">\` (ES2021) فرع التهيئة الكسولة في سطر واحد واضح — أما \`</span><span class="hljs-title function_">getInstance</span>()<span class="hljs-string">\` فيعيد النسخة الموجودة أو ينشئها.

لا ينشئ أي مستدعٍ هذه النسخة مباشرة:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> <span class="hljs-title class_">FeatureFlags</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;./feature-flags.js&quot;</span>;
<span class="hljs-keyword">const</span> flags = <span class="hljs-title class_">FeatureFlags</span>.<span class="hljs-title function_">getInstance</span>();
<span class="hljs-keyword">await</span> flags.<span class="hljs-title function_">load</span>(<span class="hljs-string">&quot;/config/flags.json&quot;</span>);
<span class="hljs-keyword">if</span> (flags.<span class="hljs-title function_">isEnabled</span>(<span class="hljs-string">&quot;new-checkout&quot;</span>)) {
<span class="hljs-comment">// render the new flow</span>
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

إذا استدعى مستدعٍ عنيد \`</span><span class="hljs-keyword">new</span> <span class="hljs-title class_">FeatureFlags</span>()<span class="hljs-string">\` مرتين، فإن الدالة المنشئة تختصر المسار وتعيد النسخة الموجودة — مع الحفاظ على هويتها وفق \`</span>===<span class="hljs-string">\`. هذا الضمان هو جوهر النمط كله.

## البديل الحديث: الحالة في نطاق الوحدة

إليك عميل أعلام الميزات نفسه مكتوبًا دون أي من آليات نمط المفرد.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-comment">// feature-flags.js</span>
<span class="hljs-keyword">const</span> flags = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Map</span>();
<span class="hljs-keyword">let</span> loaded = <span class="hljs-literal">false</span>;
<span class="hljs-keyword">export</span> <span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">load</span>(<span class="hljs-params">url</span>) {
<span class="hljs-keyword">if</span> (loaded) <span class="hljs-keyword">return</span>;
<span class="hljs-keyword">const</span> res = <span class="hljs-keyword">await</span> <span class="hljs-title function_">fetch</span>(url);
<span class="hljs-keyword">const</span> data = <span class="hljs-keyword">await</span> res.<span class="hljs-title function_">json</span>();
<span class="hljs-keyword">for</span> (<span class="hljs-keyword">const</span> [key, value] <span class="hljs-keyword">of</span> <span class="hljs-title class_">Object</span>.<span class="hljs-title function_">entries</span>(data)) {
flags.<span class="hljs-title function_">set</span>(key, value);
}
loaded = <span class="hljs-literal">true</span>;
}
<span class="hljs-keyword">export</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">isEnabled</span>(<span class="hljs-params">name</span>) {
<span class="hljs-keyword">return</span> flags.<span class="hljs-title function_">get</span>(name) === <span class="hljs-literal">true</span>;
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

تضمن مواصفة ESM تقييم الوحدة **مرة واحدة بالضبط** لكل نطاق واقع (realm). وكل ما يُعلن في المستوى الأعلى هو، بحكم التعريف، نسخة مفردة — تعيش المتغيرات طوال عمر سجل الوحدة، ويرى كل \`</span><span class="hljs-keyword">import</span><span class="hljs-string">\` من هذا الملف خريطة \`</span>flags<span class="hljs-string">\` نفسها. لا توجد دالة منشئة ينبغي الدفاع عنها، ولا \`</span>getInstance<span class="hljs-string">\` ينبغي تذكره، ولا خطر من استدعاء \`</span><span class="hljs-keyword">new</span><span class="hljs-string">\` عن طريق الخطأ.

في معظم مشكلات «أحتاج إلى واحد من هذه» داخل قاعدة شيفرة حديثة، تكون هذه هي الإجابة الصحيحة. يستحق النمط القائم على الأصناف التبرير عندما تحتاج حقًا إلى التغليف (الحقول الخاصة، والوراثة، وتعدد الأشكال)، أو عندما يلزم إنشاء النسخة كسولًا بإعدادات لا تتوفر وقت الاستيراد (import).

## متى لا تستخدم نمط المفرد

استخدم شيئًا آخر إذا صادفت أيًا من الحالات التالية:

- **تحتاج إلى حالة لكل طلب (request) أو لكل مستخدم.** النمط المفرد صالح على مستوى العملية كلها. في سياق العرض من الخادم (SSR) أو بلا خادم (serverless)، ستتسرب هذه الحالة عبر الطلبات — وهو مصدر كلاسيكي لأخطاء «لماذا يرى المستخدم A بيانات المستخدم B؟».
- **تحتاج إلى تبديل التنفيذ في الاختبارات.** يجعل ترميز \`</span><span class="hljs-title class_">MyService</span>.<span class="hljs-title function_">getInstance</span>()<span class="hljs-string">\` بعمق في شيفرتك استبدال النسخة مستحيلًا دون استخدام monkey-patching. احقن التبعية بدلًا من ذلك (المزيد عن ذلك أدناه).
- **ضمان «نسخة واحدة» مفروض بالاتفاق، لا بالضرورة.** إذا لم يحدث أي خلل عند وجود نسختين، فلد لديك كائن عادي، لا نمط مفرد.
- **أنت مغري باستخدامه كحاوية لكل حالات التطبيق.** هذه حزمة عالمية قابلة للتغيير بخطوات إضافية. استخدم حاوية حالة حقيقية.

## بدائل تستحق المعرفة

### حاويات حقن التبعيات (dependency injection)

تتيح مكتبات مثل [InversifyJS](https://inversify.io/) و[tsyringe](https://github.com/microsoft/tsyringe) تسجيل خدمة مرة واحدة وحلها في أي مكان، لكن الربط يُضبط في مكان واحد — عادةً عند جذر تركيب التطبيق (composition root).

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> { container, singleton, inject } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;tsyringe&quot;</span>;
@<span class="hljs-title function_">singleton</span>()
<span class="hljs-keyword">class</span> <span class="hljs-title class_">AnalyticsClient</span> {
<span class="hljs-title function_">track</span>(<span class="hljs-params">event: string, props: Record&lt;string, unknown&gt;</span>) { <span class="hljs-comment">/* ... */</span> }
}
<span class="hljs-keyword">class</span> <span class="hljs-title class_">CheckoutService</span> {
<span class="hljs-title function_">constructor</span>(<span class="hljs-params">@inject(AnalyticsClient) private analytics: AnalyticsClient</span>) {}
<span class="hljs-title function_">complete</span>(<span class="hljs-params">orderId: string</span>) {
<span class="hljs-variable language_">this</span>.<span class="hljs-property">analytics</span>.<span class="hljs-title function_">track</span>(<span class="hljs-string">&quot;order_completed&quot;</span>, { orderId });
}
}
<span class="hljs-keyword">const</span> checkout = container.<span class="hljs-title function_">resolve</span>(<span class="hljs-title class_">CheckoutService</span>);<span class="hljs-string">\`\`</span><span class="hljs-string">\`

توفر حاوية حقن التبعيات ضمان «نسخة واحدة في كل مكان» نفسه، لكنها تتيح للاختبارات تسجيل ربط وهمي قبل الحل. هذا التغيير الواحد يتيح اختبارات وحدات معزولة بطريقة لا يستطيع نمط مفرد مصنوع يدويًا تحقيقها.

### سياق React لنطاق شجرة المكونات

في React، تعني «العالمية» عادةً «متاح لكل مكون في هذه الشجرة». يتيح لك كل من \`</span>createContext<span class="hljs-string">\` والمزود (Provider) تحديد ذلك، مع ميزة إضافية هي أن النطاق هو الشجرة الفرعية؛ يمكنك تركيب قيمة مختلفة في اختبار أو قصة Storybook دون المساس بشيفرة الإنتاج.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">const</span> <span class="hljs-title class_">FeatureFlagsContext</span> = <span class="hljs-title function_">createContext</span>(<span class="hljs-literal">null</span>);
<span class="hljs-keyword">export</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">FeatureFlagsProvider</span>(<span class="hljs-params">{ client, children }</span>) {
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">FeatureFlagsContext.Provider</span> <span class="hljs-attr">value</span>=<span class="hljs-string">{client}</span>&gt;</span>
{children}
<span class="hljs-tag">&lt;/<span class="hljs-name">FeatureFlagsContext.Provider</span>&gt;</span></span>
);
}
<span class="hljs-keyword">export</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">useFeatureFlag</span>(<span class="hljs-params">name</span>) {
<span class="hljs-keyword">const</span> client = <span class="hljs-title function_">useContext</span>(<span class="hljs-title class_">FeatureFlagsContext</span>);
<span class="hljs-keyword">return</span> client.<span class="hljs-title function_">isEnabled</span>(name);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

### المخازن الخفيفة: Zustand وJotai وValtio

للحالة على مستوى التطبيق مع الاشتراكات، حلّت المخازن الحديثة إلى حد كبير محل الأنماط المفردة العشوائية. فمخزن Zustand، على سبيل المثال، دالة — لا صنف — تعيد خطّافًا مرتبطًا بحالة واحدة:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> { create } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;zustand&quot;</span>;
<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> useSession = <span class="hljs-title function_">create</span>(<span class="hljs-function">(<span class="hljs-params">set</span>) =&gt;</span> ({
<span class="hljs-attr">user</span>: <span class="hljs-literal">null</span>,
<span class="hljs-attr">login</span>: <span class="hljs-function">(<span class="hljs-params">user</span>) =&gt;</span> <span class="hljs-title function_">set</span>({ user }),
<span class="hljs-attr">logout</span>: <span class="hljs-function">() =&gt;</span> <span class="hljs-title function_">set</span>({ <span class="hljs-attr">user</span>: <span class="hljs-literal">null</span> }),
}));<span class="hljs-string">\`\`</span><span class="hljs-string">\`

يستطيع أي مكون قراءة الجلسة أو تحديثها من دون مزود أو استدعاء \`</span>getInstance<span class="hljs-string">\`، كما يمكن محاكاة المخزن بسهولة في الاختبارات.

## المزايا والتكاليف

### الاختبارات هي الجزء الصعب

يحتفظ النمط المفرد بالحالة عبر الاختبارات بحكم تعريفه. إذا غيّر الاختبار A علمًا وقرأه الاختبار B، فقد ربطت اختباراتك معًا من خلال حالة عالمية خفية — ونمط الفشل هنا هو تذبذب يعتمد على ترتيب التنفيذ ويصعب تشخيصه بشدة. تشمل التخفيفات ما يلي:

- وفر دالة \`</span><span class="hljs-title function_">reset</span>()<span class="hljs-string">\` وابداها في \`</span>beforeEach<span class="hljs-string">\`.
- احقن النسخة المفردة عبر وسيط في الدالة المنشئة أو مصنع، كي تتمكن الاختبارات من تمرير نسخة جديدة.
- استخدم إعادة تعيين الوحدات في Vitest أو Jest (\`</span>vi.<span class="hljs-title function_">resetModules</span>()<span class="hljs-string">\` / \`</span>jest.<span class="hljs-title function_">resetModules</span>()<span class="hljs-string">\`) — لكن انتبه إلى أنها تعمل بسلاسة مع الحالة الموجودة في نطاق الوحدة، لا مع الأصناف التي تحتفظ بمرجع ساكن خاص بها.

### الاقتران المخفي

الدالة التي تستدعي \`</span><span class="hljs-title class_">Logger</span>.<span class="hljs-title function_">getInstance</span>()<span class="hljs-string">\` في أعماق جسمها تملك تبعية لا تظهر في توقيعها. وبعد شهرين، عندما يحاول أحدهم استخدام الدالة في سياق مختلف، يكتشف الاقتران بالطريقة الصعبة. الأفضل تمرير التبعية صراحةً:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-comment">// Hidden dependency</span>
<span class="hljs-keyword">function</span> <span class="hljs-title function_">processOrder</span>(<span class="hljs-params">order</span>) {
<span class="hljs-title class_">Logger</span>.<span class="hljs-title function_">getInstance</span>().<span class="hljs-title function_">info</span>(<span class="hljs-string">&quot;processing&quot;</span>, order.<span class="hljs-property">id</span>);
}
<span class="hljs-comment">// Explicit — the contract is in the signature</span>
<span class="hljs-keyword">function</span> <span class="hljs-title function_">processOrder</span>(<span class="hljs-params">order, logger</span>) {
logger.<span class="hljs-title function_">info</span>(<span class="hljs-string">&quot;processing&quot;</span>, order.<span class="hljs-property">id</span>);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

### تسرّب الحالة على الخادم

في عملية Node طويلة العمر تخدم طلبات كثيرة، تتشارك ذاكرة مؤقتة أو عداد على مستوى الوحدة عبر الطلبات. هذا مقبول للأدوات عديمة الحالة مثل مسجل مضبوط، لكنه كارثي لأي شيء ينبغي أن يكون خاصًا بكل طلب. توثق أطر مثل Next.js صراحةً أي الأنماط المفردة آمنة عبر الطلبات وأيها يحتاج إلى نطاق عبر \`</span><span class="hljs-title class_">AsyncLocalStorage</span><span class="hljs-string">\` أو ذاكرة React المؤقتة الخاصة بكل طلب.

### الوراثة والتهيئة الكسولة

تجعل تطبيقات النمط المفرد الكلاسيكي الوراثة محرجة — إذ يعيد الصنف الأب نسخته المخزنة بدلًا من إنشاء الصنف الفرعي. إذا كنت تحتاج حقًا إلى مصنع متعدد الأشكال («أعطني تنفيذ العميل المناسب»)، فذلك نمط مصنع (factory)، لا نمط مفرد.

## النمط المفرد مقابل الحالة في نطاق الوحدة مقابل الحالة العالمية

|  | صنف المفرد | الحالة في نطاق الوحدة | متغير عالمي |
| --- | --- | --- | --- |
| **نسخة واحدة لكل نطاق واقع** | نعم (مفروض) | نعم (ضمان ESM) | نعم |
| **التغليف** | قوي (حقول خاصة) | قوي (نطاق الوحدة) | لا شيء |
| **التهيئة الكسولة** | نعم | نعم (\`</span><span class="hljs-keyword">await</span><span class="hljs-string">\` على المستوى الأعلى) | لا |
| **قابل للاكتشاف في الاستيرادات** | نعم | نعم | لا (يُتاح عبر \`</span><span class="hljs-variable language_">window</span><span class="hljs-string">\` / \`</span>globalThis<span class="hljs-string">\`) |
| **قابل للاختبار بمعزل** | صعب | متوسط (إعادة تعيين الوحدة) | صعب |
| **الوراثة / تعدد الأشكال** | نعم | لا | لا |

الخلاصة: إذا كنت لا تحتاج ميزات الصنف، فالوحدة هي الإجابة الأبسط. وإذا كنت تحتاج إليها، فابنِ النمط المفرد على \`</span>#instance<span class="hljs-string">\` وواصف ثابت — واحقنه عبر جذر تركيب التطبيق كي تتمكن الاختبارات من استبداله.

## المراجع

- [وحدات JavaScript — MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)
- [ميزات الأصناف الخاصة — MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_properties)
- [tsyringe — Microsoft](https://github.com/microsoft/tsyringe)
- [Zustand](https://github.com/pmndrs/zustand)
- [نمط المفرد — Refactoring Guru](https://refactoring.guru/design-patterns/singleton)
</span></code></pre>
`,c={book:s,chapter:n,chapterTitle:a,slug:l,title:t,headings:p,html:e};export{s as book,n as chapter,a as chapterTitle,c as default,p as headings,e as html,l as slug,t as title};
