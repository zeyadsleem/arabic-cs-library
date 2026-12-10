const s="patterns-dev",a="vanilla",n="أنماط JavaScript",l="flyweight-pattern",p="نمط الوزن الخفيف (flyweight)",t=[{depth:2,id:"الحالة-الداخلية-مقابل-الحالة-الخارجية",text:"الحالة الداخلية مقابل الحالة الخارجية"},{depth:2,id:"عارض-لرسائل-المحادثة",text:"عارض لرسائل المحادثة"}],e=`<p>الوزن الخفيف (flyweight) نمط هيكلي للمواقف التي يحتاج فيها تطبيق إلى <strong>العرض (rendering)</strong> أو تتبّع <em>عدد هائل</em> من الكائنات التي تبدو متشابهة في الغالبية العظمى. وبدلًا من أن يملك كل كائن مجموعة البيانات الكاملة التي يحتاجها للعرض، تستخرج الأجزاء التي لا تتغير أبدًا وتخزنها مرة واحدة، متتركة بين جميع المستهلكين.</p>
<p>لم يصبح النمط «نمط تصميم» (design pattern) إلا لأنه له شكل يمكن التعرف عليه: مجموعة صغيرة وثابتة من الكائنات المشتركة (<strong>الأوزان الخفيفة</strong>) إضافة إلى سياق لكل نسخة (<strong>الحالة الخارجية</strong>) يُقدم عند الاستدعاء. يظهر هذا الشكل اليوم بأسماء كثيرة — العرض بنسخ مثلثة، وAtomic CSS، ومجمعات الكائنات، والأصناف المخفية، وذاكرة مؤقتة للقواعد — ولا يظل ذا معنى في عام 2025، لكن نادرًا ما يكون للسبب الذي روّج له GoF أصلًا.</p>
<h2 id="الحالة-الداخلية-مقابل-الحالة-الخارجية">الحالة الداخلية مقابل الحالة الخارجية</h2>
<p>تتمثل حيلة التعرف على الوزن الخفيف في تقسيم الكائن إلى مجموعتين:</p>
<ul>
<li><strong>الداخلية</strong> — قيم تكون نفسها لكل مستهلك. آمنة للمشاركة.</li>
<li><strong>الخارجية</strong> — قيم تختلف حسب المستهلك. تُقدم من الخارج في كل عملية.</li>
</ul>
<p>إذا استطعت إجراء هذا التقسيم بوضوح، فيمكن عادةً تقليص المجموعة الداخلية من «آلاف الكائنات» إلى «حفنة»، وهذا هو جوهر الفكرة.</p>
<h2 id="عارض-لرسائل-المحادثة">عارض لرسائل المحادثة</h2>
<p>تخيل واجهة محادثة تعرض 50,000 رسالة بينما يتصفح المستخدم السجل. لكل رسالة مؤلف وصورة رمزية ولون دور واسم عرض — إضافة إلى جسم ووقت ختم وموضع على الشاشة.</p>
<p>يخزن التطبيق الساذج كل ذلك في كل رسالة:</p>
<pre><code class="language-javascript"><span class="hljs-comment">// Naive: each message owns a full copy of the author info</span>
<span class="hljs-keyword">const</span> messages = history.<span class="hljs-title function_">map</span>(<span class="hljs-function">(<span class="hljs-params">m</span>) =&gt;</span> ({
<span class="hljs-attr">body</span>: m.<span class="hljs-property">body</span>,
<span class="hljs-attr">timestamp</span>: m.<span class="hljs-property">timestamp</span>,
<span class="hljs-attr">authorName</span>: m.<span class="hljs-property">user</span>.<span class="hljs-property">name</span>,
<span class="hljs-attr">authorAvatar</span>: m.<span class="hljs-property">user</span>.<span class="hljs-property">avatarUrl</span>,
<span class="hljs-attr">authorColor</span>: m.<span class="hljs-property">user</span>.<span class="hljs-property">color</span>,
<span class="hljs-attr">authorRole</span>: m.<span class="hljs-property">user</span>.<span class="hljs-property">role</span>,
}));<span class="hljs-string">\`\`</span><span class="hljs-string">\`

إذا كتب 30 مستخدمًا تلك الرسائل الخمسين ألفًا، تتكرر سلاسل الاسم/الصورة الرمزية/اللون نفسها عشرات الآلاف من المرات. ويضطر جامع القمامة إلى المرور على كل ذلك. كما يجب أن يقارنه التحليل في قائمة افتراضية.

تقسيم الوزن الخفيف: **الملف التعريفي للمؤلف** حالة داخلية (فهو نفسه لكل رسالة أرسلها ذلك المستخدم)، بينما **الجسم ووقت الختم والموضع** حالة خارجية.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-comment">// A WeakMap-backed pool keyed by user id.</span>
<span class="hljs-comment">// We use a plain Map here because user ids are primitives.</span>
<span class="hljs-keyword">const</span> authorPool = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Map</span>();
<span class="hljs-keyword">function</span> <span class="hljs-title function_">getAuthor</span>(<span class="hljs-params">user</span>) {
<span class="hljs-keyword">let</span> flyweight = authorPool.<span class="hljs-title function_">get</span>(user.<span class="hljs-property">id</span>);
<span class="hljs-keyword">if</span> (flyweight) <span class="hljs-keyword">return</span> flyweight;
flyweight = <span class="hljs-title class_">Object</span>.<span class="hljs-title function_">freeze</span>({
<span class="hljs-attr">id</span>: user.<span class="hljs-property">id</span>,
<span class="hljs-attr">name</span>: user.<span class="hljs-property">name</span>,
<span class="hljs-attr">avatarUrl</span>: user.<span class="hljs-property">avatarUrl</span>,
<span class="hljs-attr">color</span>: user.<span class="hljs-property">color</span>,
<span class="hljs-attr">role</span>: user.<span class="hljs-property">role</span>,
});
authorPool.<span class="hljs-title function_">set</span>(user.<span class="hljs-property">id</span>, flyweight);
<span class="hljs-keyword">return</span> flyweight;
}
<span class="hljs-comment">// Each message is now mostly extrinsic state plus a pointer to a shared author.</span>
<span class="hljs-keyword">function</span> <span class="hljs-title function_">makeMessage</span>(<span class="hljs-params">raw</span>) {
<span class="hljs-keyword">return</span> {
<span class="hljs-attr">author</span>: <span class="hljs-title function_">getAuthor</span>(raw.<span class="hljs-property">user</span>),
<span class="hljs-attr">body</span>: raw.<span class="hljs-property">body</span>,
<span class="hljs-attr">timestamp</span>: raw.<span class="hljs-property">timestamp</span>,
};
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

الاستخدام التفصيلي لـ \`</span><span class="hljs-title class_">Object</span>.<span class="hljs-property">freeze</span><span class="hljs-string">\` مهم؛ فهو يوضح النية بأن لا يعدّل شيء وزنًا خفيفًا مشتركًا، وستتخطى معظم المحركات بعض الفحوص للكائنات المجمدة.

تشارك الآن 50,000 رسالة نحو 30 كائنًا للمؤلف. تقرأ كل عملية عرض \`</span>message.<span class="hljs-property">author</span>.<span class="hljs-property">color</span><span class="hljs-string">\` بدلًا من البحث عن سلسلة جديدة. يقصر ذلك المسار الساخن ويهدئ الكومة.

## لماذا المصنع (factory)؟

الجزء الخاص بـ«المصنع» في الوزن الخفيف يؤدي مهمة واحدة: فرض الثابت *مفتاح داخلي واحد → كائن واحد*. إذا بنى موقعا استدعاء كائنَي مؤلف خاصين بهما للمستخدم نفسه، فسيكون لديك وزنان خفيفان، وتكون ذاكرة مؤقتة خاطئة، وستفشل مقارنات الهوية (\`</span>a.<span class="hljs-property">author</span> === b.<span class="hljs-property">author</span><span class="hljs-string">\`) بصمت.

تعمل \`</span><span class="hljs-title class_">Map</span><span class="hljs-string">\` عندما تكون المفاتيح قيمًا أولية مستقرة، مثل معرّفات المستخدمين والرموز الدولية ونقاط ترميز المحارف. وتعمل \`</span><span class="hljs-title class_">WeakMap</span><span class="hljs-string">\` عندما يكون المفتاح *هو* الكائن الذي تجري إزالة تكراره، وتريد أن تختفي قيم المجمع عند جمع المفتاح. ويعمل سجل مفاتيحه بـ \`</span><span class="hljs-title class_">Symbol</span><span class="hljs-string">\` عندما تريد مقبضًا خاصًا لا يحتمل تصادمًا للوزن الخفيف من مواضع أخرى في قاعدة الشيفرة.

## أماكن أهمية الوزن الخفيف اليوم

في الأجهزة الحديثة، نادرًا ما تكون وفرات الذاكرة التي شدد عليها GoF هي القدر المهيمن. ولا يزال النمط يستحق الاستخدام في الحالات التالية:

- **حلقة عرض محكمة** تخصّص ذاكرة في كل إطار (canvas، WebGL، محركات الألعاب).
- **قائمة أو شبكة افتراضية** تعرض عشرات الآلاف من الخلايا.
- **تكلفة إنشاء** للكائن المشترك لا تريد دفعها مرارًا (ترجمة التعبيرات النمطية، ومنسقات \`</span><span class="hljs-title class_">Intl</span><span class="hljs-string">\`، والمخططات المحللة).

في الحالات الثلاث، التكلفة التي جرى توزيعها هي *الإنشاء وضغط جمع القمامة*، لا عدد البايتات الخام.

## الصيغ الحديثة التي استخدمتها على الأرجح

### التخزين المؤقت لـ\`</span><span class="hljs-title class_">Intl</span>.<span class="hljs-property">NumberFormat</span><span class="hljs-string">\` و\`</span><span class="hljs-title class_">Intl</span>.<span class="hljs-property">Collator</span><span class="hljs-string">\`

إنشاء \`</span><span class="hljs-keyword">new</span> <span class="hljs-title class_">Intl</span>.<span class="hljs-title class_">NumberFormat</span>(<span class="hljs-string">&quot;en-US&quot;</span>, { <span class="hljs-attr">style</span>: <span class="hljs-string">&quot;currency&quot;</span>, <span class="hljs-attr">currency</span>: <span class="hljs-string">&quot;USD&quot;</span> })<span class="hljs-string">\` مكلف؛ فهو يحمّل بيانات اللغة المحلية من ICU. وتنفيذه داخل عملية عرض أو دالة مقارنة ترتيب يدمّر الأداء (performance). الحل النموذجي هو مجمع وزن خفيف صغير مفتاحه الخيارات:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">const</span> formatterPool = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Map</span>();
<span class="hljs-keyword">function</span> <span class="hljs-title function_">currency</span>(<span class="hljs-params">locale, currency</span>) {
<span class="hljs-keyword">const</span> key = <span class="hljs-string">\`<span class="hljs-subst">\${locale}</span>:<span class="hljs-subst">\${currency}</span>\`</span>;
<span class="hljs-keyword">let</span> f = formatterPool.<span class="hljs-title function_">get</span>(key);
<span class="hljs-keyword">if</span> (!f) {
f = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Intl</span>.<span class="hljs-title class_">NumberFormat</span>(locale, { <span class="hljs-attr">style</span>: <span class="hljs-string">&quot;currency&quot;</span>, currency });
formatterPool.<span class="hljs-title function_">set</span>(key, f);
}
<span class="hljs-keyword">return</span> f;
}
<span class="hljs-title function_">currency</span>(<span class="hljs-string">&quot;en-US&quot;</span>, <span class="hljs-string">&quot;USD&quot;</span>).<span class="hljs-title function_">format</span>(<span class="hljs-number">42</span>); <span class="hljs-comment">// &quot;$42.00&quot;\`\`\`</span>

ينبغي لأي عرض قائمة منسق أرقام أن يفعل شيئًا مثل هذا. معظمها لا يفعل، ويمثل ذلك سبب بطئها.

### مجمعات الكائنات في <span class="hljs-title class_">WebGL</span> ومحرّكات الألعاب

كل من <span class="hljs-string">\`InstancedMesh\`</span> في <span class="hljs-title class_">Three</span>.<span class="hljs-property">js</span>، و<span class="hljs-string">\`ParticleContainer\`</span> في <span class="hljs-title class_">PixiJS</span>، والنسخ الخفيفة في <span class="hljs-title class_">Babylon</span>.<span class="hljs-property">js</span> هو في الواقع وزن خفيف متنكر: جزء واحد من الهندسة ومادة واحدة، يُرسمان N مرة مع N من مصفوفات التحويل المختلفة. الهندسة حالة داخلية، والتحويل حالة خارجية، وتقوم وحدة معالجة الرسوميات بالضرب. ويكون تخصيص <span class="hljs-string">\`Mesh\`</span> جديد لكل جسيم مدمرة؛ أما العرض بنسخ مثلثة فيتيح لمكالمة رسم واحدة معالجة آلاف العناصر.

تأخذ أنظمة الجسيمات الفكرة نفسها أبعد من ذلك باستخدام مجمعات كائنات صريحة — فعند موت الجسيمات تعود إلى قائمة حرة بدلًا من جمعها في القمامة، يتيح للإطار التالي إعادة استخدام الكائن نفسه بدلًا من طلب كائن جديد من الموزع.

### <span class="hljs-title class_">Atomic</span> <span class="hljs-variable constant_">CSS</span> كوزن خفيف للتنسيق

<span class="hljs-title class_">Tailwind</span> و<span class="hljs-title class_">UnoCSS</span> و<span class="hljs-title class_">Atomizer</span> هي في الجوهر مجمع وزن خفيف لقواعد <span class="hljs-variable constant_">CSS</span>. توجد <span class="hljs-string">\`p-4\`</span> في ورقة الأنماط مرة واحدة بالضبط؛ وتحمل العناصر التي تستخدمها الملايين اسم الصنف فقط، لا إعلان <span class="hljs-string">\`padding: 1rem;\`</span> مكررًا. الداخلي = القاعدة، والخارجي = العنصر الذي تنطبق عليه.

### المشاركة البنيوية في <span class="hljs-title class_">Immer</span> و<span class="hljs-title class_">Immutable</span>.<span class="hljs-property">js</span>

عند تحديث عقدة واحدة عميقة في شجرة غير قابلة للتغيير، لا تستنسخ الشجرة كلها؛ بل تستنسخ المسار إلى تلك العقدة وتشارك كل فرع آخر مع الإصدار السابق. هذه المشاركة هي الوزن الخفيف مطبقًا على أشجار الحالة: الأشجار الفرعية غير المتغيرة أوزان خفيفة داخلية تشير إليها إصدارات متعددة من الجذر.

### الأصناف المخفية داخل <span class="hljs-variable constant_">V8</span>

هذه تفصيل تتعلق بوقت التشغيل لا بشيء تكتبه، لكن من المفيد معرفتها. يرفق محرك <span class="hljs-title function_">V8</span> ( والمحركات الحديثة الأخرى) *شكلًا* لكل كائن — مجموعة الخصائص وإزاحاتها. تشارك الكائنات ذات الأشكال المتطابقة الصنف المخفي نفسه، ما يجعل الوصول إلى الخصائص سريعًا. وحين تنشئ كائنات بالحقول نفسها بالترتيب نفسه، فأنت فعليًا تطلب المحرك استخدام شكل بوصفه وزنًا خفيفًا. وأنشئها بترتيبات مختلفة فتجزّئ الأشكال، وتؤدي إلى إلغاء تحسين ذاكرات التخزين المؤقت السطرية، وتخسر الأداء لأسباب لا تشبه إطلاقًا خطأ في الذاكرة.

النصيحة العملية: في الدوال المنشئة الساخنة، هيّئ الخصائص بترتيب ثابت، وتجنب إضافة خصائص جديدة لاحقًا. هذا انضباط الوزن الخفيف الذي يفرضه المحرك.

## عرض المحارف: المثال الكلاسيكي في علوم الحاسوب

السبب الوحيد الذي جعل الوزن الخفيف يدخل كتاب «الجماعة الأربعة» هو نظام <span class="hljs-title class_">TeX</span> الخاص بـ <span class="hljs-title class_">Knuth</span>، حيث يُعرض كل محرف في الصفحة من أطلس محارف مشترك. قد يحتوي كتاب على مليون <span class="hljs-string">\`e\`</span>، لكن يوجد كائن محرف واحد بالضبط يصف كيفية رسم <span class="hljs-string">\`e\`</span> بخط <span class="hljs-title class_">Computer</span> <span class="hljs-title class_">Modern</span> بحجم <span class="hljs-number">12</span> نقطة — ومليون موضع <span class="hljs-string">\`(x, y)\`</span> تخبر العارض أين يضعه. ولا يزال العرض النصي الحديث، بما فيه عرض خطوط canvas وتشكيل الخطوط عبر <span class="hljs-title class_">HarfBuzz</span>، مبنيًا على هذا التقسيم نفسه.

## محاذير

- **لا تجمع في المجمع أشياء تتغير.** الكائن المشترك القابل للتغيير خطأ في انتظار الإبلاغ. جمّد الوزن الخفيف، أو لا تجمع إلا قيمًا غير قابلة للتغيير بعمق.
- **لا تجمع في المجمع أشياء رخيصة.** عادة ما يكلف مجمع <span class="hljs-string">\`{ x, y }\`</span> أكثر مما يوفره التخصيص المباشر؛ فبحث <span class="hljs-string">\`Map\`</span> أغلى من التخصيص الذي يوفره.
- **راقب التسريبات.** <span class="hljs-string">\`Map\`</span> طويلة العمر تحمل مرجعًا قويًا طويل العمر. إذا أمكن جمع مفاتيح المجمع، ففضّل الإخراج عبر <span class="hljs-string">\`WeakMap\`</span> أو <span class="hljs-string">\`WeakRef\`</span>.

## المقايضات

| الفائدة | التكلفة |
| --- | --- |
| تخصيصات أقل وضغط أقل على جمع القمامة في المسارات الساخنة | توجيه إضافي عبر مصنع |
| يسهل التفكير في الهوية (<span class="hljs-string">\`===\`</span> تعمل على الكائنات المشتركة) | يجب التمييز بعناية بين الحالة الداخلية والخارجية |
| تلائم القوائم والشبكات الافتراضية والعرض بنسخ مثلثة | يحتاج المجمع نفسه إلى استراتيجية إخراج إذا كانت المفاتيح غير محدودة |
| توافق طبيعي مع تحسينات المحرك (الأصناف المخفية) | تعديل وزن خفيف يكسر جميع المستهلكين في الوقت نفسه |

## المراجع

- [الوزن الخفيف](<span class="hljs-attr">https</span>:<span class="hljs-comment">//refactoring.guru/design-patterns/flyweight) - Refactoring Guru</span>
- [<span class="hljs-title class_">Three</span>.<span class="hljs-property">js</span> <span class="hljs-title class_">InstancedMesh</span>](<span class="hljs-attr">https</span>:<span class="hljs-comment">//threejs.org/docs/#api/en/objects/InstancedMesh) - وثائق three.js</span>
- [<span class="hljs-title class_">Intl</span>.<span class="hljs-property">NumberFormat</span>](<span class="hljs-attr">https</span>:<span class="hljs-comment">//developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat) - MDN</span>
- [الأصناف المخفية وذاكرات التخزين المؤقت السطرية في <span class="hljs-variable constant_">V8</span>](<span class="hljs-attr">https</span>:<span class="hljs-comment">//v8.dev/blog/fast-properties) - مدونة V8</span>
</code></pre>
`,c={book:s,chapter:a,chapterTitle:n,slug:l,title:p,headings:t,html:e};export{s as book,a as chapter,n as chapterTitle,c as default,t as headings,e as html,l as slug,p as title};
