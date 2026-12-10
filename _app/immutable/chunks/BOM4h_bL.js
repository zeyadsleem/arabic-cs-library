const s="patterns-dev",n="vanilla",a="أنماط JavaScript",t="observer-pattern",l="نمط المراقب (observer)",e=[{depth:2,id:"الشكل-الأساسي",text:"الشكل الأساسي"}],p=`<p>تخيل أنك تبني لوحة بيانات للأسعار. تصل حركة السعر عبر WebSocket، وتحتاج عدة أجزاء غير مترابطة من واجهة المستخدم إلى التفاعل: يعيد مخطط الرسم، ويومض صف في قائمة المتابعة باللون الأخضر أو الأحمر، ويُعاد حساب إجمالي المحفظة، ويسجل سجل تدقيق حركة السعر. ولا شأن لـ WebSocket بهذه المستهلكات. ما يحتاجه هو طريقة لقول «هنا حركة سعر جديدة» ثم ترك الأطراف المهتمة تقرر ما الذي يعنيه ذلك بالنسبة لها.</p>
<p>هذا هو نمط المراقب (observer). يحتفظ <strong>الموضوع (subject)</strong> بقائمة من <strong>المراقبين (observers)</strong> ويبث لهم التحديثات عند حدوث تغيير. يمكن للمراقبين الجدد الارتباط وقتما يشاؤون، ويمكن للمراقبين القائمين فك الارتباط عند انتهاء عملهم. لا يحتوي الموضوع على أي ارتباط ثابت بمستهلك بعينه.</p>
<h2 id="الشكل-الأساسي">الشكل الأساسي</h2>
<p>يحتاج الموضوع على الأقل إلى ثلاثة أمور: مكان لحفظ المراقبين، وطريقة لإضافتهم وإزالتهم، وطريقة لدفع التحديثات. إليك تطبيقًا صغيرًا يستخدم <code>Set</code> لنحصل على إزالة بتعقيد O(1) ومنع التكرار مجانًا.</p>
<pre><code class="language-javascript"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Subject</span> {
#observers = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Set</span>();
<span class="hljs-title function_">subscribe</span>(<span class="hljs-params">observer</span>) {
<span class="hljs-variable language_">this</span>.#observers.<span class="hljs-title function_">add</span>(observer);
<span class="hljs-comment">// Hand back an unsubscribe function — easier than asking</span>
<span class="hljs-comment">// the caller to hold onto the reference they passed in.</span>
<span class="hljs-keyword">return</span> <span class="hljs-function">() =&gt;</span> <span class="hljs-variable language_">this</span>.#observers.<span class="hljs-title function_">delete</span>(observer);
}
<span class="hljs-title function_">notify</span>(<span class="hljs-params">payload</span>) {
<span class="hljs-keyword">for</span> (<span class="hljs-keyword">const</span> observer <span class="hljs-keyword">of</span> <span class="hljs-variable language_">this</span>.#observers) {
<span class="hljs-title function_">observer</span>(payload);
}
}
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

القيمة التي تعيدها \`</span>subscribe<span class="hljs-string">\` تمثل مكسبًا صغيرًا في سهولة الاستخدام يغطي تكلفته أول مرة تنسى فيها ما مررته. يخزن المستدعي الدالة المعادة ويستدعيها عند انتهائه — من دون بحث أو مقارنة مساواة أو وجود دالة \`</span>unsubscribe<span class="hljs-string">\` على الموضوع أصلًا.

## مثال ملموس: مؤشر أسعار

لنوصل الموضوع بتدفق أسعار وبضعة مستهلكين يريدون معرفتها.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">const</span> ticker = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Subject</span>();
<span class="hljs-comment">// A chart that buffers ticks and redraws every animation frame.</span>
<span class="hljs-keyword">const</span> chartQueue = [];
<span class="hljs-keyword">let</span> pending = <span class="hljs-literal">false</span>;
<span class="hljs-keyword">const</span> <span class="hljs-title function_">drawChart</span> = (<span class="hljs-params">tick</span>) =&gt; {
chartQueue.<span class="hljs-title function_">push</span>(tick);
<span class="hljs-keyword">if</span> (pending) <span class="hljs-keyword">return</span>;
pending = <span class="hljs-literal">true</span>;
<span class="hljs-title function_">requestAnimationFrame</span>(<span class="hljs-function">() =&gt;</span> {
<span class="hljs-title function_">renderChart</span>(chartQueue);
chartQueue.<span class="hljs-property">length</span> = <span class="hljs-number">0</span>;
pending = <span class="hljs-literal">false</span>;
});
};
<span class="hljs-comment">// A watchlist row that flashes when its symbol updates.</span>
<span class="hljs-keyword">const</span> <span class="hljs-title function_">flashRow</span> = (<span class="hljs-params">{ symbol, price, previous }</span>) =&gt; {
<span class="hljs-keyword">if</span> (symbol !== <span class="hljs-string">&quot;AAPL&quot;</span>) <span class="hljs-keyword">return</span>;
<span class="hljs-variable language_">document</span>
.<span class="hljs-title function_">querySelector</span>(<span class="hljs-string">&#x27;[data-symbol=&quot;AAPL&quot;]&#x27;</span>)
?.<span class="hljs-property">classList</span>.<span class="hljs-title function_">toggle</span>(<span class="hljs-string">&quot;up&quot;</span>, price &gt; previous);
};
<span class="hljs-comment">// A logger that records every tick for replay.</span>
<span class="hljs-keyword">const</span> <span class="hljs-title function_">logTick</span> = (<span class="hljs-params">tick</span>) =&gt; <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">debug</span>(<span class="hljs-string">&quot;[tick]&quot;</span>, tick);
<span class="hljs-keyword">const</span> unsubChart = ticker.<span class="hljs-title function_">subscribe</span>(drawChart);
<span class="hljs-keyword">const</span> unsubRow   = ticker.<span class="hljs-title function_">subscribe</span>(flashRow);
<span class="hljs-keyword">const</span> unsubLog   = ticker.<span class="hljs-title function_">subscribe</span>(logTick);
<span class="hljs-comment">// Somewhere else, the WebSocket pushes new prices in:</span>
socket.<span class="hljs-title function_">addEventListener</span>(<span class="hljs-string">&quot;message&quot;</span>, <span class="hljs-function">(<span class="hljs-params">event</span>) =&gt;</span> {
<span class="hljs-keyword">const</span> tick = <span class="hljs-title class_">JSON</span>.<span class="hljs-title function_">parse</span>(event.<span class="hljs-property">data</span>);
ticker.<span class="hljs-title function_">notify</span>(tick);
});<span class="hljs-string">\`\`</span><span class="hljs-string">\`

كل مستهلك دالة صغيرة ومركزة. لا يعرف مؤشر الأسعار أيًا منها بالاسم. وإذا قررت لاحقًا أن صف قائمة المتابعة ينبغي أن يستخدم تأخير التجميع (debounce)، أو أن المسجل ينبغي أن يلتقط حركة واحدة من كل عشر، فستغير المستهلك — ويبقى مؤشر الأسعار دون مساس. هذا الفصل هو المكسب الكامل للنمط.

## استخدام المراقب المدمج في المتصفح (browser): \`</span><span class="hljs-title class_">EventTarget</span><span class="hljs-string">\`

لا تحتاج دائمًا إلى كتابة \`</span><span class="hljs-title class_">Subject</span><span class="hljs-string">\` خاص بك. منذ عام 2017، أتت كل المتصفحات بكائن \`</span><span class="hljs-title class_">EventTarget</span><span class="hljs-string">\` قابل للإنشاء — وهي الآلية نفسها التي يستخدمها DOM في \`</span>addEventListener<span class="hljs-string">\`، لكنها متاحة الآن للكائنات العشوائية.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">class</span> <span class="hljs-title class_">Ticker</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">EventTarget</span> {
<span class="hljs-title function_">push</span>(<span class="hljs-params">tick</span>) {
<span class="hljs-variable language_">this</span>.<span class="hljs-title function_">dispatchEvent</span>(<span class="hljs-keyword">new</span> <span class="hljs-title class_">CustomEvent</span>(<span class="hljs-string">&quot;tick&quot;</span>, { <span class="hljs-attr">detail</span>: tick }));
}
}
<span class="hljs-keyword">const</span> ticker = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Ticker</span>();
ticker.<span class="hljs-title function_">addEventListener</span>(<span class="hljs-string">&quot;tick&quot;</span>, <span class="hljs-function">(<span class="hljs-params">e</span>) =&gt;</span> <span class="hljs-title function_">drawChart</span>(e.<span class="hljs-property">detail</span>));
ticker.<span class="hljs-title function_">addEventListener</span>(<span class="hljs-string">&quot;tick&quot;</span>, <span class="hljs-function">(<span class="hljs-params">e</span>) =&gt;</span> <span class="hljs-title function_">flashRow</span>(e.<span class="hljs-property">detail</span>));<span class="hljs-string">\`\`</span><span class="hljs-string">\`

يوفر لك هذا آلية نشر/اشتراك (pub/sub) جاهزة مع ميزة مهمة: **التكامل مع \`</span><span class="hljs-title class_">AbortSignal</span><span class="hljs-string">\`**. يصبح التنظيف سطرًا واحدًا مهما كان عدد المستمعين الذين سجلتهم.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">const</span> controller = <span class="hljs-keyword">new</span> <span class="hljs-title class_">AbortController</span>();
<span class="hljs-keyword">const</span> { signal } = controller;
ticker.<span class="hljs-title function_">addEventListener</span>(<span class="hljs-string">&quot;tick&quot;</span>, drawChart, { signal });
ticker.<span class="hljs-title function_">addEventListener</span>(<span class="hljs-string">&quot;tick&quot;</span>, flashRow,  { signal });
ticker.<span class="hljs-title function_">addEventListener</span>(<span class="hljs-string">&quot;tick&quot;</span>, logTick,   { signal });
<span class="hljs-comment">// Later, when the dashboard unmounts:</span>
controller.<span class="hljs-title function_">abort</span>(); <span class="hljs-comment">// every listener attached with \`signal\` is removed\`\`\`</span>

إذا نسيت يومًا إزالة مستمع وتتبعت تسريب ذاكرة عبر لقطات الذاكرة في <span class="hljs-title class_">Chrome</span> <span class="hljs-title class_">DevTools</span>، سيبدو هذا كمعجزة صغيرة. تحوّل الإشارة عبارة «تذكر كل اشتراك كي تنظفه» إلى استدعاء <span class="hljs-string">\`abort()\`</span> واحد.

## المراقب مقابل النشر/الاشتراك

النمطان شقيقان، وكثيرًا ما يختلطان. لكن التمييز بينهما حقيقي ومفيد.

|  | المراقب | النشر/الاشتراك |
| --- | --- | --- |
| **الاقتران** | المراقب يعرف الموضوع | الناشر والمشترك يعرفان الوسيط فقط |
| **التوجيه** | موضوع واحد؛ يتلقى كل المراقبين كل إشعار | موضوع أو قناة — يشترك المشتركون في أسماء محددة |
| **التنفيذ** | دالة على الموضوع | كائن وسيط منفصل (ناقل أحداث) |
| **الاستخدام المعتاد** | كائن مجال يعلم مراقبيه | ناقل أحداث على مستوى التطبيق عبر وحدات غير مترابطة |

في مؤشر الأسعار أعلاه، يكون <span class="hljs-string">\`ticker\`</span> هو الموضوع، ويتلقى كل مشترك حركة السعر — وهذا نمط المراقب الكلاسيكي. لكن لو كان لدينا بدلًا من ذلك <span class="hljs-string">\`bus.publish(&quot;ticks/AAPL&quot;, price)\`</span> واختار المشتركون حسب الموضوع، فسيكون ذلك نشرًا/اشتراكًا.

إليك نظام نشر/اشتراك مصغرًا مبنيًا على <span class="hljs-string">\`EventTarget\`</span>:

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
class EventBus {
#target = new EventTarget();
publish(topic, data) {
this.#target.dispatchEvent(new CustomEvent(topic, { detail: data }));
}
subscribe(topic, handler, { signal } = {}) {
const listener = (e) =&gt; handler(e.detail);
this.#target.addEventListener(topic, listener, { signal });
return () =&gt; this.#target.removeEventListener(topic, listener);
}
}\`</span><span class="hljs-string">\`\`</span>

## الصيغ الحديثة التي ينبغي معرفتها

### المتكررون غير المتزامنون (<span class="hljs-keyword">async</span> iterators)

إذا كانت «أحداثك» تسلسلًا في الواقع، فإن متكررًا غير متزامن يحوّلها إلى حلقة <span class="hljs-string">\`for await...of\`</span> — شيفرة تُقرأ من الأعلى إلى الأسفل وتتوقف عند كل تكرار:

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
async function* watchTicks(socket, { signal }) {
while (!signal.aborted) {
const message = await new Promise((resolve, reject) =&gt; {
socket.addEventListener(&quot;message&quot;, resolve, { once: true, signal });
socket.addEventListener(&quot;error&quot;,   reject,  { once: true, signal });
});
yield JSON.parse(message.data);
}
}
const controller = new AbortController();
for await (const tick of watchTicks(socket, { signal: controller.signal })) {
drawChart(tick);
}\`</span><span class="hljs-string">\`\`</span>

يتألف هذا جيدًا مع <span class="hljs-string">\`AsyncIterator.prototype.map\`</span> وأمثالها — مقترحات تتقدم عبر <span class="hljs-title class_">TC39</span> وتعمل بالفعل في المحركات الحديثة عبر مكتبات مساعدة.

### الإشارات التفاعلية (reactive signals)

تتمثل صيغة مختلفة للمراقب في **الإشارة (signal)**: عنصر تفاعلي صغير يعرف الدوال التي تقرأه ويعيد تشغيلها عند تغيره. لقد تقاربت أنماط <span class="hljs-title class_">Preact</span> و<span class="hljs-title class_">Solid</span> و<span class="hljs-title class_">Angular</span> و<span class="hljs-title class_">Vue</span> جميعها على شكل مشابه، وهناك مقترح من <span class="hljs-title class_">TC39</span> يستكشف صيغة معيارية.

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
import { signal, computed, effect } from &quot;@preact/signals-core&quot;;
const price    = signal(100);
const quantity = signal(2);
const total    = computed(() =&gt; price.value * quantity.value);
effect(() =&gt; console.log(\`</span><span class="hljs-title class_">Total</span>: $\${total.<span class="hljs-property">value</span>}<span class="hljs-string">\`));
price.value = 110;   // logs &quot;Total: $220&quot;
quantity.value = 3;  // logs &quot;Total: $330&quot;\`</span><span class="hljs-string">\`\`</span>

الاشتراك غير مرئي — فـ<span class="hljs-string">\`effect\`</span> يعيد التشغيل ببساطة عند تغير أي إشارة قرأها. وتحت السطح، لا يزال هذا مراقبًا: الإشارة هي الموضوع، والتأثير هو المراقب.

### <span class="hljs-title class_">RxJS</span> لتركيب التدفقات

عندما تهم العلاقة بين الأحداث — مثل تأخير تجميع مربع بحث، أو دمج تدفقين، أو إعادة المحاولة عند الفشل — تبرر <span class="hljs-title class_">RxJS</span> تكلفتها. إليك بحثًا فوريًا ينتظر المستخدم حتى يتوقف عن الكتابة، ويتجاهل عمليات البحث المكررة، ويلغي الطلبات القديمة:

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
import { fromEvent, switchMap, debounceTime, distinctUntilChanged, map } from &quot;rxjs&quot;;
const input = document.querySelector(&quot;#search&quot;);
fromEvent(input, &quot;input&quot;).pipe(
map((e) =&gt; e.target.value.trim()),
debounceTime(250),
distinctUntilChanged(),
switchMap((q) =&gt;
q ? fetch(\`</span>/api/search?q=\${<span class="hljs-built_in">encodeURIComponent</span>(q)}<span class="hljs-string">\`).then((r) =&gt; r.json()) : []
)
).subscribe(renderResults);\`</span><span class="hljs-string">\`\`</span>

يلغي <span class="hljs-string">\`switchMap\`</span> تلقائيًا الجلب السابق عند وصول استعلام جديد — وهو السلوك المطلوب تمامًا في البحث الفوري. ويمكن تنفيذ ذلك يدويًا فوق مراقب عادي، لكنه مرهق؛ تجعل <span class="hljs-title class_">RxJS</span> الأمر تصريحيًا.

## المزالق الشائعة

### تسريبات الذاكرة بسبب الاشتراكات المنسية

هذا هو نمط الفشل الخاص بالنمط. كل اشتراك مرجع من الموضوع إلى المراقب؛ وإلى أن تلغي الاشتراك، لا يمكن جمع المراقب (ولا أي شيء يغلقه) في الذاكرة. وهناك ثلاثة طرق للتخفيف:

- **استخدم <span class="hljs-string">\`AbortSignal\`</span>** مع <span class="hljs-string">\`EventTarget\`</span> ليكون التنظيف باستدعاء <span class="hljs-string">\`abort()\`</span> واحد.
- **أعد دالة إلغاء اشتراك من <span class="hljs-string">\`subscribe\`</span>** كي لا يحتاج المستدعون إلى البحث عن معالجهم من جديد.
- **اربط الاشتراكات بدورات حياة المكونات** في أطر العمل — تنظيف <span class="hljs-string">\`useEffect\`</span> في <span class="hljs-title class_">React</span>، و<span class="hljs-string">\`onScopeDispose\`</span> في <span class="hljs-title class_">Vue</span>، و<span class="hljs-string">\`onDestroy\`</span> في <span class="hljs-title class_">Svelte</span>.

### افتراضات ترتيب الإشعارات

يتلقى المراقبون الإشعارات بترتيب الاشتراك في معظم التطبيقات، لكن لا ينبغي الاعتماد على ذلك في صحة البرنامج. إذا كان المراقب B يحتاج فعلًا إلى التنفيذ بعد المراقب A، فهذه تبعية لا يستطيع النمط التعبير عنها؛ صُرّح بها بدلًا من ذلك.

### عواصف الإشعارات المتزامنة

ينفذ <span class="hljs-string">\`notify\`</span> كل مراقب بصورة متزامنة. إذا استغرق مراقب <span class="hljs-number">200</span> مللي ثانية، فسينتظر كل المراقبين الذين يأتون بعده. وإذا وصلت حركة كل <span class="hljs-number">16</span> مللي ثانية واستغرق مراقبوك وقتًا أطول من ذلك، فأنت على وشك فقدان إطارات العرض أو انفجار الطابور. فكّر في المعالجة على دفعات (كما في المثال السابق للمخطط) أو نقل الأعمال الثقيلة إلى <span class="hljs-string">\`queueMicrotask\`</span> / <span class="hljs-string">\`setTimeout\`</span>.

### إشعارات إعادة الدخول

إذا كان معالج المراقب يطلق إشعار <span class="hljs-string">\`notify\`</span> جديدًا على الموضوع نفسه، فقد تنتهي إلى تكرار غير متوقع. إذا كان هذا خطرًا حقيقيًا في مجالك، فاضبط الإشعارات في طابور بدلًا من إرسالها مباشرة.

## متى لا تستخدم المراقب

- **عندما يكفي تدفق بيانات لمرة واحدة.** <span class="hljs-string">\`Promise\`</span> هو الشكل المناسب لعبارة «أخبرني عندما ينتهي هذا، مرة واحدة». المراقب للأحداث المتكررة.
- **عندما يبقى الموضوع والمراقب معًا دائمًا.** إذا لم يراقب الموضوع سوى شيء واحد دائمًا وأنشئا معًا في المكان نفسه، فاستدعاء دالة مباشرة أبسط وأسهل في الفهم.
- **عندما تحتاج إلى ذهاب وإياب بين الطلب (request) والاستجابة (response).** المراقب إرسال بلا انتظار. إذا كان المستدعون يتوقعون إجابة، فاستخدم استدعاء دالة أو وعدًا أو ناقل أوامر.

## المراجع

- [<span class="hljs-title class_">EventTarget</span> — <span class="hljs-variable constant_">MDN</span>](<span class="hljs-attr">https</span>:<span class="hljs-comment">//developer.mozilla.org/en-US/docs/Web/API/EventTarget)</span>
- [<span class="hljs-title class_">AbortController</span> — <span class="hljs-variable constant_">MDN</span>](<span class="hljs-attr">https</span>:<span class="hljs-comment">//developer.mozilla.org/en-US/docs/Web/API/AbortController)</span>
- [<span class="hljs-title class_">RxJS</span>](<span class="hljs-attr">https</span>:<span class="hljs-comment">//rxjs.dev)</span>
- [مقترح <span class="hljs-title class_">Signals</span> — <span class="hljs-title class_">TC39</span>](<span class="hljs-attr">https</span>:<span class="hljs-comment">//github.com/tc39/proposal-signals)</span>
- [المتكررون غير المتزامنون — <span class="hljs-variable constant_">MDN</span>](<span class="hljs-attr">https</span>:<span class="hljs-comment">//developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for-await...of)</span>
</code></pre>
`,c={book:s,chapter:n,chapterTitle:a,slug:t,title:l,headings:e,html:p};export{s as book,n as chapter,a as chapterTitle,c as default,e as headings,p as html,t as slug,l as title};
