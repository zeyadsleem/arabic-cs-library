const s="patterns-dev",n="vanilla",a="أنماط JavaScript",t="module-pattern",p="نمط الوحدة (module)",l=[{depth:2,id:"الصادرات-والاستيرادات-الصيغة-الحديثة",text:"الصادرات والاستيرادات، الصيغة الحديثة"},{depth:2,id:"أدوات-التجميع-وإزالة-الشيفرة-الميتة-ومخرجات-البناء",text:"أدوات التجميع وإزالة الشيفرة الميتة ومخرجات البناء"},{depth:2,id:"hmr-استبدال-الوحدات-الساخنة",text:"HMR (استبدال الوحدات الساخنة)"}],o=`<p>الوحدة (module) ملف يملك جزءًا من السلوك، ويحدد ما ينبغي مشاركته، ويحتفظ بما عداه لنفسه. اليوم، تعني «وحدة» في JavaScript <strong>وحدات ES</strong> — مواصفة حقيقية مدمجة في اللغة، ويدعمها كل متصفح حديث (browser) وNode.js بصورة أصلية. أما الأنماط والمقايضات التي كانت تحدد أنظمة الوحدات قبل 2015، مثل الإغلاقات التي تحاكي الخصوصية ومحملات AMD وغلاف CommonJS، فبقيت فضولًا تاريخيًا في معظمها. البديل الذي حل محلها أكثر إثارة للاهتمام، وهو محور هذا المقال.</p>
<p>النموذج الذهني مختصر:</p>
<ul>
<li>الوحدة ملف، والملف نطاق الوحدة (module scope) الخاص به.</li>
<li>كل ما لا يتم تصديره عبر <code>export</code> خاص بالملف.</li>
<li>تُقوَّم الوحدة <strong>مرة واحدة</strong> لكل نطاق واقع (realm). يرى كل مستورد الارتباطات نفسها.</li>
<li>عبارات <code>import</code> (الاستيراد) ثابتة ومرفوعة؛ أما <code>import()</code> فديناميكية وتعيد وعدًا (promise).</li>
</ul>
<p>تمسك بهذه النقاط الأربع؛ فكل ما عداها مجرد تنويعات عليها.</p>
<h2 id="الصادرات-والاستيرادات-الصيغة-الحديثة">الصادرات والاستيرادات، الصيغة الحديثة</h2>
<pre><code class="language-javascript"><span class="hljs-comment">// inventory.js</span>
<span class="hljs-keyword">const</span> cache = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Map</span>();
<span class="hljs-keyword">export</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">get</span>(<span class="hljs-params">sku</span>) {
<span class="hljs-keyword">return</span> cache.<span class="hljs-title function_">get</span>(sku);
}
<span class="hljs-keyword">export</span> <span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">refresh</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">const</span> response = <span class="hljs-keyword">await</span> <span class="hljs-title function_">fetch</span>(<span class="hljs-string">&quot;/api/inventory&quot;</span>);
<span class="hljs-keyword">const</span> items = <span class="hljs-keyword">await</span> response.<span class="hljs-title function_">json</span>();
cache.<span class="hljs-title function_">clear</span>();
<span class="hljs-keyword">for</span> (<span class="hljs-keyword">const</span> item <span class="hljs-keyword">of</span> items) cache.<span class="hljs-title function_">set</span>(item.<span class="hljs-property">sku</span>, item);
}
<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> ready = <span class="hljs-title function_">refresh</span>(); <span class="hljs-comment">// top-level await also works in modules\`\`\`</span>

هناك أمران لاحظتهما. أولًا، لا يمكن بلوغ <span class="hljs-string">\`cache\`</span> من خارج هذا الملف. لا حاجة إلى <span class="hljs-string">\`Object.freeze\`</span> ولا حيلة إغلاق ولا اصطلاح تسمية؛ فاللغة تمنحك الخصوصية مجانًا. ثانيًا، <span class="hljs-string">\`ready\`</span> هي نتيجة تعبير <span class="hljs-string">\`await\`</span> على المستوى الأعلى، وهي ميزة من <span class="hljs-title class_">ES2022</span>: إذا أراد المستورد انتظار الجلب الأولي، فيمكنه تنفيذ <span class="hljs-string">\`await\`</span> على التصدير.

على جانب المستهلك:

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
// app.js
import { get, refresh, ready } from &quot;./inventory.js&quot;;
await ready;
console.log(get(&quot;ABC-123&quot;));\`</span><span class="hljs-string">\`\`</span>

تعد الصادرات المسماة الأسلوب الافتراضي منذ عام <span class="hljs-number">2024</span> فصاعدًا. ولا تزال الصادرات الافتراضية موجودة (<span class="hljs-string">\`export default Foo\`</span>) ولها مكانها، وهي أكثر نفعًا عندما يمثل الملف شيئًا واحدًا، مثل مكون <span class="hljs-title class_">React</span> أو صنف أو نقطة دخول مكتبة. أما ملفات الأدوات متعددة الدوال، فصادراتها المسماة أسهل في إعادة الهيكلة وإزالة الشيفرة الميتة (tree shaking).

## وحدات <span class="hljs-variable constant_">ESM</span> في <span class="hljs-title class_">Node</span>.<span class="hljs-property">js</span>

يقرر <span class="hljs-title class_">Node</span> ما إذا كان الملف وحدة بالنظر إلى ثلاثة أمور، بالترتيب:

- امتداد الملف. تُعد <span class="hljs-string">\`.mjs\`</span> وحدة دائمًا، بينما يُعد <span class="hljs-string">\`.cjs\`</span> بصيغة <span class="hljs-title class_">CommonJS</span> دائمًا.
- أقرب ملف <span class="hljs-string">\`package.json\`</span>. إذا كان يحتوي على <span class="hljs-string">\`&quot;type&quot;: &quot;module&quot;\`</span>، تصبح ملفات <span class="hljs-string">\`.js\`</span> وحدات. وإذا كان يحتوي على <span class="hljs-string">\`&quot;type&quot;: &quot;commonjs&quot;\`</span> أو أهمل الحقل، تصبح ملفات <span class="hljs-string">\`.js\`</span> بصيغة <span class="hljs-title class_">CommonJS</span>.
- الخيار <span class="hljs-string">\`--input-type\`</span> لـ stdin.

تبدو حزمة <span class="hljs-title class_">Node</span> حديثة هكذا:

<span class="hljs-string">\`\`</span><span class="hljs-string">\`json
{
&quot;name&quot;: &quot;@example/inventory&quot;,
&quot;version&quot;: &quot;1.0.0&quot;,
&quot;type&quot;: &quot;module&quot;,
&quot;exports&quot;: {
&quot;.&quot;: &quot;./dist/index.js&quot;,
&quot;./schema&quot;: &quot;./dist/schema.js&quot;,
&quot;./package.json&quot;: &quot;./package.json&quot;
},
&quot;imports&quot;: {
&quot;#config&quot;: &quot;./src/config.js&quot;,
&quot;#test/*&quot;: &quot;./test/helpers/*.js&quot;
}
}\`</span><span class="hljs-string">\`\`</span>

حقل <span class="hljs-string">\`exports\`</span> هو البديل الحديث للحقل <span class="hljs-string">\`main\`</span>. وهو يؤدي أمرين مهمين: يتحكم في **المسارات الفرعية التي يمكن للمستهلكين استيرادها** (كل ما لم يُدرج خاص بالحزمة)، ويمكنه تعيين المسار الفرعي نفسه إلى ملفات مختلفة حسب البيئة (<span class="hljs-string">\`import\`</span> مقابل <span class="hljs-string">\`require\`</span>، والمتصفح مقابل node، والتطوير مقابل الإنتاج).

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
&quot;exports&quot;: {
&quot;.&quot;: {
&quot;types&quot;:  &quot;./dist/index.d.ts&quot;,
&quot;browser&quot;: &quot;./dist/index.browser.js&quot;,
&quot;node&quot;:    &quot;./dist/index.node.js&quot;,
&quot;default&quot;: &quot;./dist/index.js&quot;
}
}\`</span><span class="hljs-string">\`\`</span>

هذه **صادرات مشروطة**. يختار وقت التشغيل أول شرط مطابق من الأعلى إلى الأسفل — لذا يهم الترتيب، وينبغي أن يأتي <span class="hljs-string">\`&quot;types&quot;\`</span> أولًا لأن <span class="hljs-title class_">TypeScript</span> يقرأه.

يوفّر حقل <span class="hljs-string">\`imports\`</span> ميزة **للاستيراد بمسارات فرعية داخل حزمتك**. في أي مكان داخل الحزمة، يحل <span class="hljs-string">\`import config from &quot;#config&quot;\`</span> إلى كل ما تعين إليه <span class="hljs-string">\`imports[&quot;#config&quot;]\`</span>. وهو بديل أنظف من مسارات مثل <span class="hljs-string">\`../../../../config.js\`</span>، ويمنحك مكانًا واحدًا لتبديل التنفيذ أثناء الاختبار.

## التوافق بين <span class="hljs-variable constant_">ESM</span> و<span class="hljs-variable constant_">CJS</span>، باختصار

ستصادف هذا الأمر. القواعد هي:

- **استيراد <span class="hljs-variable constant_">ESM</span> لـ <span class="hljs-attr">CJS</span>:** مسموح. يصبح <span class="hljs-string">\`module.exports\`</span> الخاص بـ <span class="hljs-variable constant_">CJS</span> هو التصدير <span class="hljs-string">\`default\`</span> في <span class="hljs-variable constant_">ESM</span>. تعمل الاستيرادات المسماة مع الصادرات المسماة التي يمكن تحليلها ثابتًا، لكن أي عنصر ديناميكي في <span class="hljs-string">\`module.exports\`</span> لا يمكن الوصول إليه إلا عبر الافتراضي.
- **<span class="hljs-variable constant_">CJS</span> الذي يتطلب <span class="hljs-attr">ESM</span>:** كان محظورًا تاريخيًا، لكن <span class="hljs-title class_">Node</span> <span class="hljs-number">22</span>+ يسمح بـ<span class="hljs-string">\`require()\`</span> لـ <span class="hljs-variable constant_">ESM</span> عندما لا تحوي الوحدة الهدف <span class="hljs-string">\`await\`</span> على المستوى الأعلى. وإلا، فاستخدم <span class="hljs-string">\`await import()\`</span> داخل دالة غير متزامنة.
- **حزم ثنائية:** انشر الصيغتين من حزمة واحدة باستخدام الصادرات المشروطة. أبقِ الحالة خارج الحزمة، وإلا فستحصل في النهاية ستحصل على نسختين منها في وقت التشغيل — وهي «خطر الحزمة الثنائية».

يبدو التصدير الثنائي العامل هكذا:

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
&quot;exports&quot;: {
&quot;.&quot;: {
&quot;import&quot;: &quot;./dist/index.mjs&quot;,
&quot;require&quot;: &quot;./dist/index.cjs&quot;
}
}\`</span><span class="hljs-string">\`\`</span>

تؤتمت أدوات البناء (tsup وunbuild وrollup) إنشاء الحزمتين تلقائيًا.

## وحدات <span class="hljs-variable constant_">ESM</span> في المتصفح

يخبر <span class="hljs-string">\`\`</span> المتصفح بأن يحلل الملف كوحدة. تُؤجل الوحدات افتراضيًا، وتُنفذ بالترتيب، وتُجلب باستخدام <span class="hljs-attr">CORS</span>:

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
&lt;script type=&quot;module&quot; src=&quot;/app.js&quot;&gt;&lt;/script&gt;
&lt;script nomodule src=&quot;/legacy-bundle.js&quot;&gt;&lt;/script&gt;\`</span><span class="hljs-string">\`\`</span>

تُعد <span class="hljs-string">\`nomodule\`</span> خطة بديلة للمتصفحات التي لا تدعم الوحدات، وهي أقل عددًا يومًا بعد يوم؛ ويمكن لمعظم المشاريع الاستغناء عن الحزمة (bundle) القديمة تمامًا.

### خرائط الاستيراد (<span class="hljs-keyword">import</span> maps)

أهم تحسين في جانب المتصفح هو **خرائط الاستيراد**. تتيح لك استخدام المواصفات المجردة (<span class="hljs-string">\`import { x } from &quot;lodash-es&quot;\`</span>) في المتصفح من دون أداة تجميع، إذ تعطي المتصفح تعيين <span class="hljs-title class_">JSON</span> من الاسم إلى عنوان <span class="hljs-variable constant_">URL</span>.

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
&lt;script type=&quot;importmap&quot;&gt;
{
&quot;imports&quot;: {
&quot;lit&quot;: &quot;https://cdn.jsdelivr.net/npm/lit@3/index.js&quot;,
&quot;@app/&quot;: &quot;/src/app/&quot;
},
&quot;scopes&quot;: {
&quot;/legacy/&quot;: { &quot;lit&quot;: &quot;https://cdn.jsdelivr.net/npm/lit@2/index.js&quot; }
}
}
&lt;/script&gt;
&lt;script type=&quot;module&quot;&gt;
import { LitElement } from &quot;lit&quot;;
import { Router } from &quot;@app/router.js&quot;;
&lt;/script&gt;\`</span><span class="hljs-string">\`\`</span>

تتيح لك <span class="hljs-string">\`scopes\`</span> تجاوز التعيينات تحت بادئات <span class="hljs-variable constant_">URL</span> محددة، وهو أمر مفيد عندما يحتاج جزء من تطبيقك إلى إصدار أقدم من تبعية. تتوفر خرائط الاستيراد في كل متصفح حديث منذ عام <span class="hljs-number">2023.</span>

### التحميل المسبق للوحدات

يوقف <span class="hljs-string">\`import\`</span> الثابت التنفيذ بينما تُجلب التبعية. وللوحدات الحرجة، تُستخدم <span class="hljs-string">\`\`</span> لتسخين ذاكرة المتصفح المؤقتة (cache) حتى يُحل الاستيراد فورًا:

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
&lt;link rel=&quot;modulepreload&quot; href=&quot;/app.js&quot;&gt;
&lt;link rel=&quot;modulepreload&quot; href=&quot;/router.js&quot;&gt;
&lt;link rel=&quot;modulepreload&quot; href=&quot;/inventory.js&quot;&gt;\`</span><span class="hljs-string">\`\`</span>

يجلب المتصفح الوحدات المدرجة ويحللها ويصرّفها بالتوازي مع بقية الصفحة. وحين تعمل <span class="hljs-string">\`app.js\`</span>، تكون تبعياتها موجودة بالفعل في الذاكرة.

## الاستيرادات الديناميكية

تعيد <span class="hljs-string">\`import()\`</span>، التي تشبه الدوال، وعدًا باسم مساحة الوحدة. وهي الأداة الأساسية لتقسيم الشيفرة (code splitting) حسب المسارات وتحميل الميزات عند الحاجة.

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
// Route-based: load the editor only when the user navigates to /edit
router.on(&quot;/edit/:id&quot;, async ({ id }) =&gt; {
const { mount } = await import(&quot;./editor.js&quot;);
mount(document.querySelector(&quot;#root&quot;), { id });
});
// Interaction-based: load a heavy library only when the user clicks
button.addEventListener(&quot;click&quot;, async () =&gt; {
const { default: confetti } = await import(&quot;canvas-confetti&quot;);
confetti();
});\`</span><span class="hljs-string">\`\`</span>

تعرف أدوات التجميع استدعاءات <span class="hljs-string">\`import()\`</span> وتقسم الهدف تلقائيًا إلى حزمة (chunk) خاصة به. فكل أداة تجميع حديثة، من <span class="hljs-title class_">Vite</span> وesbuild و<span class="hljs-title class_">Rollup</span> وwebpack و<span class="hljs-title class_">Rspack</span>، تفعل ذلك من دون إعداد.

يمكن دمج <span class="hljs-string">\`import()\`</span> مع <span class="hljs-string">\`Promise.all\`</span> للتوازي:

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
const [{ default: heavy }, { utils }] = await Promise.all([
import(&quot;./heavy.js&quot;),
import(&quot;./utils.js&quot;),
]);\`</span><span class="hljs-string">\`\`</span>

كما تقبل متغيرات، ما يتيح لك حساب المسار في وقت التشغيل:

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
const lang = navigator.language.split(&quot;-&quot;)[0];
const { messages } = await import(\`</span>./i18n/\${lang}.<span class="hljs-property">js</span><span class="hljs-string">\`);\`</span><span class="hljs-string">\`\`</span>

كن حذرًا هنا: ستضم معظم أدوات التجميع كل ملف يطابق النمط في البناء، لأنها لا تستطيع التنبؤ بالقيمة ثابتًا. قيّد النمط، مثل استخدام مجلد معروف أو امتداد ثابت، لإبقاء عدد الحزم منطقيًا.

## سمات الاستيراد

ميزة من عام <span class="hljs-number">2024</span> (في المرحلة <span class="hljs-number">3</span>، وشائعة في <span class="hljs-variable constant_">V8</span> و<span class="hljs-title class_">JavaScriptCore</span>) هي **سمات الاستيراد (<span class="hljs-keyword">import</span> attributes)**، التي تتيح لك استيراد موارد غير مكتوبة بلغة <span class="hljs-title class_">JavaScript</span> عبر تحديد نوعها:

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
import config from &quot;./config.json&quot; with { type: &quot;json&quot; };
import sheet  from &quot;./styles.css&quot;   with { type: &quot;css&quot; };\`</span><span class="hljs-string">\`\`</span>

الصيغة الديناميكية تأخذ السمات كوسيط ثانٍ:

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
const data = await import(&quot;./data.json&quot;, { with: { type: &quot;json&quot; } });
</span></code></pre>
<p>تستبدل صيغة <code>with</code> كلمة <code>assert</code> الأسبق من المقترح الأصلي. إذا كانت لديك شيفرة أقدم تستخدم <code>assert { type: &quot;json&quot; }</code>، فحدّثها؛ إذ تُزال <code>assert</code>.</p>
<p>تمثل وحدات JSON حالة الاستخدام الأبرز، لكن الصيغة نفسها تتوسع نحو CSS Module Scripts، وفي المقترحات نحو وحدات WebAssembly.</p>
<h2 id="أدوات-التجميع-وإزالة-الشيفرة-الميتة-ومخرجات-البناء">أدوات التجميع وإزالة الشيفرة الميتة ومخرجات البناء</h2>
<p>توفر ESM الأصلية تجربة تطوير رائعة لكنها تشحن ملفات صغيرة كثيرة. في الإنتاج، تدمج أدوات التجميع الوحدات وتحذف ما لا يستخدم. تتمثل خطوة التقليم — <strong>إزالة الشيفرة الميتة (tree shaking)</strong> — في بعض ثوابت مستوى الوحدة:</p>
<ul>
<li>تكون الاستيرادات والصادرات ثابتة، ما يتيح لأداة التجميع تحديد الصادرات المشار إليها ثابتًا.</li>
<li>تكون الوحدة خالية من الآثار الجانبية، أو تضع الحزمة <code>&quot;sideEffects&quot;: false</code> (أو قائمة بالملفات ذات الآثار الجانبية) في <code>package.json</code>.</li>
<li>تُتابع عمليات إعادة التصدير (<code>export { foo } from &quot;./bar.js&quot;</code>) عبر المستويات.</li>
</ul>
<p>لقد تقارب النظام البيئي:</p>
<table>
<thead>
<tr>
<th>أداة التجميع</th>
<th>المحرك</th>
<th>ملاحظات</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Vite</strong></td>
<td>Rollup للبناء + esbuild للتطوير</td>
<td>الافتراضية لتطبيقات SPA الجديدة؛ ESM أصلية في التطوير</td>
</tr>
<tr>
<td><strong>esbuild</strong></td>
<td>Go الأصلية</td>
<td>سريعة للغاية؛ تُستخدم غالبًا كمكتبة من أدوات أخرى</td>
</tr>
<tr>
<td><strong>Rollup</strong></td>
<td>JavaScript</td>
<td>مخرجات المكتبات هي مجال قوتها</td>
</tr>
<tr>
<td><strong>Rspack</strong></td>
<td>منفذ webpack إلى Rust</td>
<td>بديل مباشر لـwebpack وأسرع بكثير</td>
</tr>
<tr>
<td><strong>Turbopack</strong></td>
<td>Rust</td>
<td>أداة تجميع Next.js؛ تزايدة وذاكرة مؤقتة دائمة</td>
</tr>
<tr>
<td><strong>Parcel</strong></td>
<td>JavaScript / Rust</td>
<td>بلا إعداد</td>
</tr>
</tbody>
</table>
<p>لا يلزمك اختيار «الأسرع»؛ فاختر ما يناسب إطارك. المخرجات عبر أدوات التجميع الحديثة متشابهة بما يكفي، ما يعني أن فروق الأداء (performance) تقع غالبًا وقت البناء لا وقت التشغيل.</p>
<p>تستحق فخّ صغير معرفتُه: ملفات البرميل التي تعيد تصدير كل شيء (مثل <code>index.js</code> الذي يعيد تصدير كل ملف في مجلد) يمكنها تعطيل إزالة الشيفرة الميتة إذا كان في أي وحدة ضمن البرميل أثر جانبي. ضع علامة على الحزمة بأنها خالية من الآثار الجانبية، أو استورد مباشرة من الملف الورقي.</p>
<h2 id="hmr-استبدال-الوحدات-الساخنة"><bdi>HMR </bdi>(استبدال الوحدات الساخنة)</h2>
<p>تلائم ESM HMR بصورة تكاد تكون مثالية لأن رسم الوحدات صريح. عند تغيير ملف، يمكن لخادم التطوير استبدال تلك الوحدة من دون إعادة تحميل الصفحة، ويمكن للإطار أن يقرر كيف يعيد تشغيل أي شيفرة تعتمد عليها.</p>
<p>الراية القياسية في Vite ومعظم أدوات التجميع الأصلية في ESM هي <code>undefined</code>:</p>
<pre><code class="language-javascript"><span class="hljs-comment">// some-feature.js</span>
<span class="hljs-keyword">export</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">mount</span>(<span class="hljs-params">root</span>) { <span class="hljs-comment">/* ... */</span> }
<span class="hljs-keyword">if</span> (<span class="hljs-keyword">import</span>.<span class="hljs-property">meta</span>.<span class="hljs-property">hot</span>) {
<span class="hljs-keyword">import</span>.<span class="hljs-property">meta</span>.<span class="hljs-property">hot</span>.<span class="hljs-title function_">accept</span>(<span class="hljs-function">(<span class="hljs-params">newModule</span>) =&gt;</span> {
<span class="hljs-comment">// Re-run with the updated implementation</span>
newModule?.<span class="hljs-title function_">mount</span>(<span class="hljs-variable language_">document</span>.<span class="hljs-title function_">querySelector</span>(<span class="hljs-string">&quot;#root&quot;</span>));
});
<span class="hljs-keyword">import</span>.<span class="hljs-property">meta</span>.<span class="hljs-property">hot</span>.<span class="hljs-title function_">dispose</span>(<span class="hljs-function">() =&gt;</span> {
<span class="hljs-comment">// Tear down state before the new module takes over</span>
<span class="hljs-variable language_">document</span>.<span class="hljs-title function_">querySelector</span>(<span class="hljs-string">&quot;#root&quot;</span>).<span class="hljs-property">innerHTML</span> = <span class="hljs-string">&quot;&quot;</span>;
});
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

\`</span><span class="hljs-keyword">import</span>.<span class="hljs-property">meta</span><span class="hljs-string">\` هو كائن البيانات الوصفية لكل وحدة — وهو أيضًا المكان الذي تجد فيه \`</span><span class="hljs-keyword">import</span>.<span class="hljs-property">meta</span>.<span class="hljs-property">url</span><span class="hljs-string">\` (عنوان URL للوحدة الحالية)، وفي Node تجد \`</span><span class="hljs-keyword">import</span>.<span class="hljs-property">meta</span>.<span class="hljs-property">dirname</span><span class="hljs-string">\` / \`</span><span class="hljs-keyword">import</span>.<span class="hljs-property">meta</span>.<span class="hljs-property">filename</span><span class="hljs-string">\` (أُضيفت في Node 21+).

## المزالق الشائعة

### الارتباطات الحية تفاجئ الناس

صادرات ESM هي **ارتباطات حية (live bindings)**، لا نسخ قيم. إذا صدّرت وحدة قيمة \`</span><span class="hljs-keyword">let</span><span class="hljs-string">\`، فسيرى المستوردون القيمة الحالية، لا قيمة وقت الاستيراد. ويعمل CommonJS بصورة معاكسة:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-comment">// counter.js</span>
<span class="hljs-keyword">export</span> <span class="hljs-keyword">let</span> count = <span class="hljs-number">0</span>;
<span class="hljs-keyword">export</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">inc</span>(<span class="hljs-params"></span>) { count++; }
<span class="hljs-comment">// app.js</span>
<span class="hljs-keyword">import</span> { count, inc } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;./counter.js&quot;</span>;
<span class="hljs-title function_">inc</span>();
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(count); <span class="hljs-comment">// 1, not 0\`\`\`</span>

عادةً ما يكون هذا هو السلوك الذي تريده، لكنه قد يفاجئ القادمين من <span class="hljs-title class_">CommonJS</span>.

### الدورات الدائرية تعمل، مع تحذيرات

تستورد A الوحدة B، وتستورد B الوحدة A. تتعامل <span class="hljs-variable constant_">ESM</span> مع هذا — فكلتا الوحدتين تُقوَّمان جزئيًا قبل أن تكتمل أي منهما — لكن إذا أشرت إلى تصدير من الوحدة الشريكة **أثناء التهيئة** (لا داخل دالة)، فقد ترى <span class="hljs-string">\`undefined\`</span> لارتباطات لم تُسنَد بعد. أعد الهيكلة لتجنب الوصول عبر دورة دائرية وقت التهيئة.

### اختلاف حل المسارات عن <span class="hljs-title class_">CommonJS</span>

حل <span class="hljs-variable constant_">ESM</span> في <span class="hljs-title class_">Node</span> أكثر صرامة: الامتدادات مطلوبة (<span class="hljs-string">\`./foo.js\`</span> لا <span class="hljs-string">\`./foo\`</span>)، وفهارس المجلدات ليست ضمنية، وقواعد مواصفة الوحدة تتبع مواصفة <span class="hljs-variable constant_">WHATWG</span> <span class="hljs-variable constant_">URL</span>. يضبط خيار <span class="hljs-title class_">TypeScript</span> <span class="hljs-string">\`moduleResolution: &quot;bundler&quot;\`</span> أو <span class="hljs-string">\`&quot;node16&quot;\`</span> المُصرّف ليطابق ما سيفعله حل وقت التشغيل فعلًا.

### انتظار المستوى الأعلى يعيق المستوردين

يوقف <span class="hljs-string">\`await\`</span> في أعلى الوحدة اكتمالها، ما يعني أن كل مستورد ينتظر أيضًا. ويكون أنيقًا عند استخدامه بحكمة (تحميل الإعدادات، وكشف القدرات)، لكنه يسرّل بدء التطبيق بعناية (استدعاء شبكة في أعلى كل وحدة طرفية).

## متى تقسم إلى وحدة جديدة

الوحدة هي الوحدة المناسبة عندما تملك جزءًا من الحالة أو السلوك له واجهة برمجية نظيفة. وفيما يلي بعض القواعد العملية:

- **مفهوم واحد لكل ملف.** إذا وجدت صعوبة في تسمية الملف بأقل من أربع كلمات، فربما يحتوي مفهومين.
- **أخفِ ما لا يحتاجه المستدعون.** كلما قل عدد الصادرات المسماة، سهل استخدام الوحدة وإعادة هيكلتها.
- **لا تقسم مقدمًا.** يمكن أن تعيش ثلاث دوال مترابطة في ملف واحد. وتقسيمها يزيد المساحة من دون أن يشتري لك أي شيء.
- **قسّم عندما يكون إعادة الاستخدام واقعية**، لا نظرية. فالوحدات المبكرة مكلفة تمامًا مثل التجريد المبكر.

## المراجع

- [وحدات <span class="hljs-title class_">JavaScript</span> — <span class="hljs-variable constant_">MDN</span>](<span class="hljs-attr">https</span>:<span class="hljs-comment">//developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)</span>
- [وحدات <span class="hljs-title class_">ECMAScript</span> — <span class="hljs-title class_">Node</span>.<span class="hljs-property">js</span>](<span class="hljs-attr">https</span>:<span class="hljs-comment">//nodejs.org/api/esm.html)</span>
- [نقاط دخول الحزم — <span class="hljs-title class_">Node</span>.<span class="hljs-property">js</span>](<span class="hljs-attr">https</span>:<span class="hljs-comment">//nodejs.org/api/packages.html#package-entry-points)</span>
- [خرائط الاستيراد — <span class="hljs-variable constant_">MDN</span>](<span class="hljs-attr">https</span>:<span class="hljs-comment">//developer.mozilla.org/en-US/docs/Web/HTML/Element/script/type/importmap)</span>
- [سمات الاستيراد — <span class="hljs-title class_">TC39</span>](<span class="hljs-attr">https</span>:<span class="hljs-comment">//github.com/tc39/proposal-import-attributes)</span>
- [<span class="hljs-title class_">Vite</span> — واجهة <span class="hljs-variable constant_">HMR</span>](<span class="hljs-attr">https</span>:<span class="hljs-comment">//vitejs.dev/guide/api-hmr.html)</span>
</code></pre>
`,e={book:s,chapter:n,chapterTitle:a,slug:t,title:p,headings:l,html:o};export{s as book,n as chapter,a as chapterTitle,e as default,l as headings,o as html,t as slug,p as title};
