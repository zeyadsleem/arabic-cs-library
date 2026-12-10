const s="kinney",t="full-stack-typescript",n="TypeScript للويب الكامل",p="type-stripping",e="نزع الأنواع",a=[{depth:2,id:"how-it-works-كيف-يعمل",text:"How it works (كيف يعمل)"},{depth:2,id:"configuring-typescript-for-type-stripping-in-node-تهيئة-typescript-لنزع-الأنواع-في-node",text:"Configuring TypeScript for type stripping in Node (تهيئة TypeScript لنزع الأنواع في Node)"},{depth:2,id:"set-up-tsconfigjson-جهز-tsconfigjson",text:"Set up tsconfig.json (جهّز tsconfig.json)"},{depth:2,id:"use-type-only-imports-استخدم-الاستيرادات-الخاصة-بالأنواع-فقط",text:"Use type-only imports (استخدم الاستيرادات الخاصة بالأنواع فقط)"},{depth:2,id:"stick-to-supported-syntax-التزم-بالصياغة-المدعومة",text:"Stick to supported syntax (التزم بالصياغة المدعومة)"},{depth:2,id:"run-static-type-checking-separately-شغل-فحص-الأنواع-الساكن-منفصلا",text:"Run static type checking separately (شغّل فحص الأنواع الساكن منفصلًا)"},{depth:2,id:"best-practices-and-key-takeaways-أفضل-الممارسات-والاستنتاجات-الأساسية",text:"Best practices and key takeaways (أفضل الممارسات والاستنتاجات الأساسية)"},{depth:3,id:"fast-modeling-النمذجة-السريعة",text:"Fast modeling (النمذجة السريعة)"},{depth:3,id:"debugging-التصحيح",text:"Debugging (التصحيح)"},{depth:3,id:"stay-within-the-boundaries-ابق-داخل-الحدود",text:"Stay within the boundaries (ابقَ داخل الحدود)"},{depth:3,id:"experimental-status-الحالة-التجريبية",text:"Experimental status (الحالة التجريبية)"}],i=`<p><strong>type stripping (نزع الأنواع)</strong> (type stripping) هو طريقة Node.js لتشغيل ملفات TypeScript «بشكل سحري» بلا خطوة بناء منفصلة — إذ يمحو فعليًا كل صياغة <strong>types (الأنواع)</strong> من شيفرتك المصدرية في وقت التشغيل. بعبارة أخرى، يأخذ Node ملف <code>.ts</code> لديك، ويحذف منه أشياء مثل تعليقات types والواجهات والاستيرادات المخصّصة للأنواع فقط (باستبدالها بمسافات بيضاء كي تبقى أرقام الأسطر كما هي)، ثم ينفّذ شيفرة JavaScript المتبقية كما لو كنت قد كتبتها بيدك. إنه مثل وجود زر «نفّذها مباشرةً» لـ TypeScript — لكن لا تنسَ أنه لا يفحص أنواعك في وقت التشغيل!</p>
<h2 id="how-it-works-كيف-يعمل"><bdi>How it works </bdi>(كيف يعمل)</h2>
<ul>
<li><strong>لا فحص أنواع في وقت التشغيل:</strong> يكتفي Node بنزع تعليقات types (باستخدام تحويل بالغ الصغر عبر نسخة مخصّصة من swc) دون إجراء أي فحوص أنواع. لذا إن مرّرت رقمًا بالخطأ حيث يُتوقع نص، سيشغّل Node شيفرتك بسرور، وغالبًا ما ستنفجر لاحقًا.</li>
<li><strong>الحفاظ على خريطة المصدر:</strong> باستبدال شيفرة types بمسافات بيضاء بدل حذفها كليًا، يحافظ Node على أرقام أسطر شيفرتك الأصلية. وهذا يعني أن تتبّعات المكدّس لا تزال تشير إلى الموقع الصحيح في مصدرك — رغم اختفاء أنواعك.</li>
<li><strong>ميزة تجريبية:</strong> كانت تُعلَن في البداية بتحذيرات (يمكنك تعطيلها باستخدام <code>--disable-warning=ExperimentalWarning</code> أو عبر <code>NODE_OPTIONS</code>)، وـ type stripping ميزة تجريبية قد تتطوّر بمرور الوقت.</li>
</ul>
<h2 id="configuring-typescript-for-type-stripping-in-node-تهيئة-typescript-لنزع-الأنواع-في-node"><bdi>Configuring TypeScript for type stripping in Node </bdi>(تهيئة TypeScript لنزع الأنواع في Node)</h2>
<p>للجمع بين أفضل ما في العالمين — تنفيذ سريع بـ type stripping المدمج في Node وفحص أنواع ساكن متين أثناء التطوير — إليك ما ينبغي أن تفعله:</p>
<h2 id="set-up-tsconfigjson-جهز-tsconfigjson"><bdi>Set up <code>tsconfig.json</code> </bdi>(جهّز <code>tsconfig.json</code>)</h2>
<p>استخدم تكوينًا بالغ الصغر مُفصّلًا لـ type stripping في Node. على سبيل المثال:</p>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;compilerOptions&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;target&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;esnext&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;module&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;nodenext&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;allowImportingTsExtensions&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span><span class="hljs-punctuation">,</span> <span class="hljs-comment">// Import .ts files directly</span>
    <span class="hljs-attr">&quot;rewriteRelativeImportExtensions&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span><span class="hljs-punctuation">,</span> <span class="hljs-comment">// Convert .ts imports to .js in output</span>
    <span class="hljs-attr">&quot;verbatimModuleSyntax&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span><span class="hljs-punctuation">,</span> <span class="hljs-comment">// Enforce use of &#x27;import type&#x27; for type-only imports</span>
    <span class="hljs-attr">&quot;erasableSyntaxOnly&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span> <span class="hljs-comment">// Warns on unsupported TS features (like enums, namespaces, etc.)</span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<p>يخبر هذا الإعداد TypeScript أن يُعلم Node.js أي الأجزاء آمنة لنزعها.</p>
<h2 id="use-type-only-imports-استخدم-الاستيرادات-الخاصة-بالأنواع-فقط"><bdi>Use type-only imports </bdi>(استخدم الاستيرادات الخاصة بالأنواع فقط)</h2>
<p>استورد types دائمًا بصياغة <code>import type { … }</code>. فإذا استوردت types كقيم وقت تشغيل (بإغفال <code>type</code>)، فلن يزيلها type stripping في Node، وقد يؤدي ذلك إلى أخطاء وقت التشغيل.</p>
<h2 id="stick-to-supported-syntax-التزم-بالصياغة-المدعومة"><bdi>Stick to supported syntax </bdi>(التزم بالصياغة المدعومة)</h2>
<p>type stripping الحالي في Node يدعم مجموعة فرعية من TypeScript فقط:</p>
<ul>
<li>لا تعدادات (enums)، ولا خصائص وسائط، ولا نطاقات أسماء (namespaces).</li>
<li>JSX غير مدعوم.</li>
<li>استخدم ملفات <code>.ts</code> عادية (أو <code>.mts</code>/<code>.cts</code> لسلوك خاص بالوحدات).</li>
</ul>
<p>باختصار، اكتب شيفرة TS بعقلية أن Node «ينظّف» أنواعك فحسب، ولا يحوّل شيفرتك تحويلًا عميقًا.</p>
<h2 id="run-static-type-checking-separately-شغل-فحص-الأنواع-الساكن-منفصلا"><bdi>Run static type checking separately </bdi>(شغّل فحص الأنواع الساكن منفصلًا)</h2>
<p>بما أن Node لن يفحص أنواعك في وقت التشغيل، فتأكّد من تشغيل <code>tsc --noEmit</code> (أو استخدام خادم اللغة في محرّرك) أثناء التطوير لالتقاط أخطاء types قبل وصولك إلى وقت التشغيل.</p>
<h2 id="best-practices-and-key-takeaways-أفضل-الممارسات-والاستنتاجات-الأساسية"><bdi>Best practices and key takeaways </bdi>(أفضل الممارسات والاستنتاجات الأساسية)</h2>
<h3 id="fast-modeling-النمذجة-السريعة"><bdi>Fast modeling </bdi>(النمذجة السريعة)</h3>
<p>type stripping رائع للتحرير السريع بلا خطوة بناء. لكن لا ترتخِ كثيرًا — اعتمد على فاحص types لالتقاط الأخطاء.</p>
<h3 id="debugging-التصحيح"><bdi>Debugging </bdi>(التصحيح)</h3>
<p>بفضل استبدال المسافات البيضاء، يبقى التصحيح دقيقًا. فتتبّعات المكدّس تشير إلى حيث تتوقّع تمامًا.</p>
<h3 id="stay-within-the-boundaries-ابق-داخل-الحدود"><bdi>Stay within the boundaries </bdi>(ابقَ داخل الحدود)</h3>
<p>بما أن ميزات TypeScript كلها غير مدعومة، فتجنّب صياغة TS «الغرابة» التي تتطلب ترجمة كاملة (مثل التعدادات أو بعض types العامة المتقدمة).</p>
<h3 id="experimental-status-الحالة-التجريبية"><bdi>Experimental status </bdi>(الحالة التجريبية)</h3>
<p>تذكّر أن هذه الميزة تجريبية. استخدمها في التطوير للنمذجة، لكن في شيفرة الإنتاج قد تفضّل خطوة بناء كاملة حتى تنضج الميزة.</p>
<p>باختصار، type stripping في Node.js ميزة أنيقة تتيح لك تشغيل ملفات TypeScript كما لو كانت JavaScript — بـ type stripping على الطائر. فقط تذكّر أن هذا حلّ وقت تشغيل «بلا فحص أنواع»، لذا يجب تشغيل شبكة أمانك (مصرّف TypeScript) منفصلًا أثناء التطوير.</p>
<p>برمجة سعيدة — ولتُلتقط أخطاء أنواعك قبل وقت التشغيل (أو على الأقل قبل أن يلاحظها مستخدموك)!</p>
`,o={book:s,chapter:t,chapterTitle:n,slug:p,title:e,headings:a,html:i};export{s as book,t as chapter,n as chapterTitle,o as default,a as headings,i as html,p as slug,e as title};
