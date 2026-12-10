const s="patterns-dev",n="vanilla",a="أنماط JavaScript",t="factory-pattern",l="نمط المصنع (factory)",p=[{depth:2,id:"دالة-مصنع-بسيطة",text:"دالة مصنع بسيطة"}],e=`<p>المصنع (factory) دالة تتمثل مهمتها في <em>إعادة كائن</em> — ربما بأشكال كائن مختلفة وفق ما تمرره — من دون أن يضطر المستدع إلى التعامل مع <code>new</code> أو تسلسلات الأصناف أو معرفة النوع الملموس الذي يستلمه.</p>
<p>في JavaScript الحديثة، لا تحتاج تقريبًا إلى صنف لفعل ذلك. تكفي دالة تلتقط بعض الإعدادات وتعيد كائنًا حرفيًا. لم تعد الأسئلة المهمة «كيف أنفذ مصنعًا»، بل «متى يتفوق المصنع على صنف، ومتى يتفوق على اتحاد مميز أو حاوية حقن تبعيات؟»</p>
<h2 id="دالة-مصنع-بسيطة">دالة مصنع بسيطة</h2>
<pre><code class="language-javascript"><span class="hljs-keyword">const</span> <span class="hljs-title function_">createLogger</span> = (<span class="hljs-params">{ level = <span class="hljs-string">&quot;info&quot;</span>, prefix = <span class="hljs-string">&quot;&quot;</span> } = {}</span>) =&gt; {
<span class="hljs-keyword">const</span> ranks = { <span class="hljs-attr">debug</span>: <span class="hljs-number">0</span>, <span class="hljs-attr">info</span>: <span class="hljs-number">1</span>, <span class="hljs-attr">warn</span>: <span class="hljs-number">2</span>, <span class="hljs-attr">error</span>: <span class="hljs-number">3</span> };
<span class="hljs-keyword">const</span> threshold = ranks[level];
<span class="hljs-keyword">const</span> <span class="hljs-title function_">log</span> = (<span class="hljs-params">lvl, msg, ...rest</span>) =&gt; {
<span class="hljs-keyword">if</span> (ranks[lvl] &lt; threshold) <span class="hljs-keyword">return</span>;
<span class="hljs-variable language_">console</span>[lvl](<span class="hljs-string">\`<span class="hljs-subst">\${prefix}</span><span class="hljs-subst">\${msg}</span>\`</span>, ...rest);
};
<span class="hljs-keyword">return</span> {
<span class="hljs-attr">debug</span>: <span class="hljs-function">(<span class="hljs-params">m, ...r</span>) =&gt;</span> <span class="hljs-title function_">log</span>(<span class="hljs-string">&quot;debug&quot;</span>, m, ...r),
<span class="hljs-attr">info</span>:  <span class="hljs-function">(<span class="hljs-params">m, ...r</span>) =&gt;</span> <span class="hljs-title function_">log</span>(<span class="hljs-string">&quot;info&quot;</span>, m, ...r),
<span class="hljs-attr">warn</span>:  <span class="hljs-function">(<span class="hljs-params">m, ...r</span>) =&gt;</span> <span class="hljs-title function_">log</span>(<span class="hljs-string">&quot;warn&quot;</span>, m, ...r),
<span class="hljs-attr">error</span>: <span class="hljs-function">(<span class="hljs-params">m, ...r</span>) =&gt;</span> <span class="hljs-title function_">log</span>(<span class="hljs-string">&quot;error&quot;</span>, m, ...r),
};
};
<span class="hljs-keyword">const</span> log = <span class="hljs-title function_">createLogger</span>({ <span class="hljs-attr">level</span>: <span class="hljs-string">&quot;warn&quot;</span>, <span class="hljs-attr">prefix</span>: <span class="hljs-string">&quot;[api] &quot;</span> });
log.<span class="hljs-title function_">info</span>(<span class="hljs-string">&quot;ignored&quot;</span>);          <span class="hljs-comment">// silenced by threshold</span>
log.<span class="hljs-title function_">warn</span>(<span class="hljs-string">&quot;rate limit hit&quot;</span>);   <span class="hljs-comment">// [api] rate limit hit\`\`\`</span>

هناك أمران يجعلان هذا يعمل بوصفه مصنعًا لا مجرد «دالة تعيد كائنًا»:

- **إنه يضم الإعداد.** تحدث خريطة <span class="hljs-string">\`ranks\`</span> والبحث عن <span class="hljs-string">\`threshold\`</span> مرة واحدة بالضبط، عند إنشاء المسجل. وكل استدعاء لـ<span class="hljs-string">\`log.warn\`</span> يعيد استخدام القيم المغلقة.
- **إنه يعيد واجهة، لا نوعًا.** يعتمد المستدعون على الشكل <span class="hljs-string">\`{ debug, info, warn, error }\`</span>. سواء أتى ذلك من صنف أو كائن حرفي أو <span class="hljs-title class_">Proxy</span>، فالأمر غير مرئي لهم — وهذا هو الفصل الذي سعى المصنع دائمًا إلى تمكينه.

## مثال أكثر فائدة: مصنع لعميل (client) <span class="hljs-variable constant_">HTTP</span>

الإعدادات التي تختلف حسب البيئة أو المستأجر أو الخدمة هي الحالة النموذجية للمصنع:

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
const createApiClient = ({ baseUrl, auth, fetch = globalThis.fetch }) =&gt; {
const headers = () =&gt; ({
&quot;Content-Type&quot;: &quot;application/json&quot;,
...(auth?.token &amp;&amp; { Authorization: \`</span><span class="hljs-title class_">Bearer</span> \${auth.<span class="hljs-property">token</span>}<span class="hljs-string">\` }),
});
const request = async (method, path, body) =&gt; {
const res = await fetch(\`</span>\${baseUrl}\${path}<span class="hljs-string">\`, {
method,
headers: headers(),
body: body &amp;&amp; JSON.stringify(body),
});
if (!res.ok) throw new Error(\`</span>\${res.<span class="hljs-property">status</span>} \${res.<span class="hljs-property">statusText</span>}<span class="hljs-string">\`);
return res.status === 204 ? null : res.json();
};
return {
get:  (p)     =&gt; request(&quot;GET&quot;, p),
post: (p, b)  =&gt; request(&quot;POST&quot;, p, b),
put:  (p, b)  =&gt; request(&quot;PUT&quot;, p, b),
del:  (p)     =&gt; request(&quot;DELETE&quot;, p),
};
};
const api = createApiClient({
baseUrl: &quot;https://api.example.com&quot;,
auth: { token: process.env.API_TOKEN },
});\`</span><span class="hljs-string">\`\`</span>

لاحظ ما *غير* موجود هنا: لا <span class="hljs-string">\`this\`</span> ولا <span class="hljs-string">\`new\`</span> ولا وراثة ولا استدعاءات <span class="hljs-string">\`bind\`</span>. والمُعامل <span class="hljs-string">\`fetch\`</span> مقصود؛ فتمريره يجعل اختبار المصنع سهلًا إلى حد بعيد عبر تمرير نسخة وهمية.

## مصانع جداول البحث: مشكلة المركبة، بالطريقة الصحيحة

إذا كانت مهمة المصنع هي «اختيار التنفيذ المناسب بناءً على وسم نصي»، فلا تستسلم لرغبة كتابة <span class="hljs-string">\`switch\`</span>. فجدول البحث أقصر وأسهل في التوسعة، وأصعب في نسيان تحديثه:

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
const fieldFactories = {
text:     (props) =&gt; ({ type: &quot;text&quot;,     ...props, validate: nonEmpty }),
email:    (props) =&gt; ({ type: &quot;email&quot;,    ...props, validate: isEmail }),
number:   (props) =&gt; ({ type: &quot;number&quot;,   ...props, validate: isFinite }),
checkbox: (props) =&gt; ({ type: &quot;checkbox&quot;, ...props, validate: () =&gt; true }),
};
const createField = ({ type, ...rest }) =&gt; {
const make = fieldFactories[type];
if (!make) throw new Error(\`</span><span class="hljs-title class_">Unknown</span> field <span class="hljs-attr">type</span>: \${type}<span class="hljs-string">\`);
return make(rest);
};\`</span><span class="hljs-string">\`\`</span>

إضافة نوع حقل جديد تعني إضافة مفتاح إلى <span class="hljs-string">\`fieldFactories\`</span> — بلا تحرير منطق التوزيع، وبلا تعارضات دمج في كتلة <span class="hljs-string">\`switch\`</span> طويلة، ويمكنك فحص السجل (<span class="hljs-string">\`Object.keys(fieldFactories)\`</span>) إذا احتجت إلى عرض واجهة «أنواع الحقول المدعومة».

الشكل نفسه — <span class="hljs-string">\`componentMap[type]\`</span> — يقود معظم عارضات النماذج الديناميكية في <span class="hljs-title class_">React</span> و<span class="hljs-title class_">Vue</span>، ومعظم أنظمة الإضافات التي تصدر في مكتبات <span class="hljs-title class_">JavaScript</span>.

## المصنع مقابل الصنف مقابل حاوية حقن التبعيات

كثيرًا ما يختلط هذه الأنماط الثلاثة. فهي تحل مشكلات متداخلة، لكن تكلفتها مختلفة:

| الأسلوب | الأفضل لـ | التكلفة |
| --- | --- | --- |
| **صنف مع <span class="hljs-string">\`new\`</span>** | كائنات طويلة العمر ذات هوية، وتعدد أشكال عبر <span class="hljs-string">\`instanceof\`</span>، وطرق في المسار الساخن تستفيد من نموذج أولي مشترك | دلالات <span class="hljs-string">\`this\`</span> وربطها، وصعوبة أكبر في التركيب والمحاكاة |
| **دالة مصنع** | التقاط الإعدادات، وتبديل البيئة، وإعادة أشكال مختلفة، وسهولة المحاكاة | إغلاق واحد لكل نسخة (الطرق لا تكون مشتركة) |
| **حاوية حقن تبعيات** (<span class="hljs-string">\`tsyringe\`</span>، <span class="hljs-string">\`InversifyJS\`</span>، مزودو <span class="hljs-title class_">NestJS</span>) | توصيل رسوم الخدمات حيث تهم الملكية ودورة الحياة | بنية المزخرفات والبيانات الوصفية، ومفاجآت وقت التشغيل، وإفراط في التعقيد خارج التطبيقات الكبيرة |

قاعدة عملية مفيدة: إذا كنت ستستدعي <span class="hljs-string">\`new SomeClass()\`</span> من أكثر من موضعين، فعادةً ما كنت تريد مصنعًا. وإذا كنت ستستدعي مصنعًا عبر حدود الوحدات مع مخاوف دورة حياة شاملة (نطاق الطلب، مفرد، عابر)، فقد تريد حاوية.

## مصانع آمنة النوع في <span class="hljs-title class_">TypeScript</span>

أكبر مكسب للمصنع في <span class="hljs-title class_">TypeScript</span> هو **الاتحاد المميز (discriminated union)** مع **أنواع إرجاع شرطية**. يحصل المستدعي على نوع دقيق وفق الوسم الذي مرره:

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
type FieldSpec =
| { type: &quot;text&quot;; placeholder?: string }
| { type: &quot;number&quot;; min?: number; max?: number }
| { type: &quot;checkbox&quot;; defaultChecked?: boolean };
type Field&lt;T extends FieldSpec[&quot;type&quot;]&gt; = Extract&lt;FieldSpec, { type: T }&gt; &amp; {
id: string;
validate(value: unknown): boolean;
};
function createField&lt;T extends FieldSpec[&quot;type&quot;]&gt;(
spec: Extract&lt;FieldSpec, { type: T }&gt;
): Field&lt;T&gt; {
// implementation
return { id: crypto.randomUUID(), validate: () =&gt; true, ...spec } as Field&lt;T&gt;;
}
const a = createField({ type: &quot;number&quot;, min: 0 }); // typed with \`</span>min<span class="hljs-string">\`/\`</span>max<span class="hljs-string">\`
const b = createField({ type: &quot;text&quot; });           // typed with \`</span>placeholder<span class="hljs-string">\`\`</span><span class="hljs-string">\`\`</span>

يضيّق المصرف شكل الإرجاع بناءً على مُميّز الإدخال. وهذا هو الجزء من النمط الذي لا تستطيع الأصناف نسخه بأمان حتى الآن من دون فوضى الأحمال الزائدة.

## التجفيف كمصنع خفيف

للكائنات ذات الدالة الواحدة، تكون الدالة المجففة *هي* المصنع:

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
const withRetries = (n) =&gt; async (fn) =&gt; {
for (let i = 0; i &lt; n; i++) {
try { return await fn(); }
catch (e) { if (i === n - 1) throw e; }
}
};
const retry3 = withRetries(3);
await retry3(() =&gt; fetch(&quot;/flaky&quot;));\`</span><span class="hljs-string">\`\`</span>

<span class="hljs-string">\`withRetries(3)\`</span> استدعاء مصنع يعيد إغلاقًا مُعلمًا بالمُعامل <span class="hljs-string">\`n\`</span>. وعندما يحتوي «الكائن» الذي ستعيده على طريقة واحدة بالضبط، فتجاوز الكائن الحرفي.

## متى لا تستخدم مصنعًا

- **لا تبنيه إلا بطريقة واحدة أبدًا.** المصنع الذي لا يمرر موقع الاستدعاء الوحيد نفسه إلا خيارات ثابتة ليس سوى دالة منشئة بخطوات إضافية. ضمّنه.
- **تحتاج إلى فحوص <span class="hljs-string">\`instanceof\`</span>.** تعيد المصانع كائنات عادية؛ فلا يوجد صنف للتحقق منه. إذا كان المستدعون يتفرعون حسب النوع باستخدام <span class="hljs-string">\`instanceof\`</span>، فأنت تريد صنفًا، أو حقل تمييز في الكائن المعاد.
- **أنت مغري بإعادة مكون <span class="hljs-title class_">React</span> أو <span class="hljs-title class_">Vue</span>.** مصانع المكونات التي تلتقط حالة وقت العرض تسوء عادةً مع الخطافات والتفاعلية. استخدم التركيب أو المكونات عالية الترتيب بدلًا من ذلك.
- **«المصنع» ليس سوى <span class="hljs-string">\`new X()\`</span> ملفوفًا.** هذا ليس تجريدًا، بل ضجيج.

## المقايضات

| الفائدة | التكلفة |
| --- | --- |
| لا <span class="hljs-string">\`new\`</span> ولا <span class="hljs-string">\`this\`</span> ولا أخطاء ربط | لا نموذج أولي مشترك — تُعاد تخصيص الطرق لكل نسخة |
| سهولة تبديل التنفيذ خلف واجهة مستقرة | لا <span class="hljs-string">\`instanceof\`</span> لفحوص النوع في وقت التشغيل |
| سهولة المحاكاة (تمرير بدائل عبر الخيارات) | توزيع جدول البحث يفقد أدوات الوصول الساكن (البحث عن جميع مراجع طريقة صنف) |
| يتركب بسلاسة مع الإغلاقات والتطبيق الجزئي | قد يخفي تعقيدًا يكون تمثيله في صنف أكثر أمانةً |

## المراجع

- [<span class="hljs-title class_">JavaScript</span> <span class="hljs-title class_">Factory</span> <span class="hljs-title class_">Functions</span> <span class="hljs-keyword">with</span> <span class="hljs-title class_">ES6</span>+](<span class="hljs-attr">https</span>:<span class="hljs-comment">//medium.com/javascript-scene/javascript-factory-functions-with-es6-4d224591a8b1) - Eric Elliott</span>
- [الاتحادات المميزة في <span class="hljs-title class_">TypeScript</span>](<span class="hljs-attr">https</span>:<span class="hljs-comment">//www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions) - دليل TypeScript</span>
- [tsyringe](<span class="hljs-attr">https</span>:<span class="hljs-comment">//github.com/microsoft/tsyringe) - حاوية خفيفة لحقن التبعيات في TypeScript</span>
</code></pre>
`,c={book:s,chapter:n,chapterTitle:a,slug:t,title:l,headings:p,html:e};export{s as book,n as chapter,a as chapterTitle,c as default,p as headings,e as html,t as slug,l as title};
