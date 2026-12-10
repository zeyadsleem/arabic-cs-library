const s="patterns-dev",n="vanilla",a="أنماط JavaScript",t="mixin-pattern",l="نمط المزيج (mixin)",p=[{depth:2,id:"مثال-عملي-تتبع-التغييرات",text:"مثال عملي: تتبّع التغييرات"}],e=`<p><strong>المزيج (mixin)</strong> حزمة من السلوك قابلة لإعادة الاستخدام يمكن دمجها في صنف أو كائن ليكتسب قدرات من دون أن يكون جزءًا من سلسلة وراثة. تسمح JavaScript بوراثة صنف واحد فقط، لذلك تسد المزيجات هذه الفجوة: تتيح لك مشاركة مسؤوليات مستقلة — مثل التسجيل وتتبع الاتساخ والتحليل التسلسلي وإدارة الأحداث — عبر أصناف لا تشترك في شيء آخر.</p>
<p>لا يزال النمط ظاهرًا في قواعد الشيفرة الحديثة، من «أصناف المزيج» في TypeScript إلى <code>mixins</code> في Vue 2 و<code>Object.extend</code> في Backbone وحتى تفاصيل المتصفح مثل <code>WindowOrWorkerGlobalScope</code>، لكنه نادرًا ما يكون الخيار الأول في عام 2024. فالتركيب والخطافات ووحدات الأدوات الصغيرة تغطي معظم ما صُممت المزيجات لحلها، عادةً مع مفاجآت أقل.</p>
<h2 id="مثال-عملي-تتبع-التغييرات">مثال عملي: تتبّع التغييرات</h2>
<p>لنفترض لدينا صنف <code>Document</code> لتطبيق ملاحظات. نريد معرفة ما إذا كان المستند يحتوي على تعديلات غير محفوظة، ومتى آخر تعديل، ونريد «إعادة تعيين» حالة التغيير بعد الحفظ. يمكننا كتابة ذلك مباشرة على الصنف، لكن السلوك نفسه مفيد في <code>Note</code> و<code>Folder</code> و<code>Tag</code> وكل ما يستطيع المستخدم تحريره. وهذا يجعله مرشحًا مثاليًا لمزيج.</p>
<pre><code class="language-javascript"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Document</span> {
<span class="hljs-title function_">constructor</span>(<span class="hljs-params">title, body</span>) {
<span class="hljs-variable language_">this</span>.<span class="hljs-property">title</span> = title;
<span class="hljs-variable language_">this</span>.<span class="hljs-property">body</span> = body;
}
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

نبدأ بكائن سمة عادي يلتقط سلوك تتبّع التغييرات:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">const</span> dirtyTrackable = {
<span class="hljs-title function_">markDirty</span>(<span class="hljs-params"></span>) {
<span class="hljs-variable language_">this</span>.<span class="hljs-property">_dirty</span> = <span class="hljs-literal">true</span>;
<span class="hljs-variable language_">this</span>.<span class="hljs-property">_lastModified</span> = <span class="hljs-title class_">Date</span>.<span class="hljs-title function_">now</span>();
},
<span class="hljs-title function_">markClean</span>(<span class="hljs-params"></span>) {
<span class="hljs-variable language_">this</span>.<span class="hljs-property">_dirty</span> = <span class="hljs-literal">false</span>;
},
<span class="hljs-title function_">isDirty</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">return</span> <span class="hljs-title class_">Boolean</span>(<span class="hljs-variable language_">this</span>.<span class="hljs-property">_dirty</span>);
},
<span class="hljs-title function_">lastModified</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>.<span class="hljs-property">_lastModified</span> ?? <span class="hljs-literal">null</span>;
},
};<span class="hljs-string">\`\`</span><span class="hljs-string">\`

لطبيقه، نثبت السمة على النموذج الأولي باستخدام \`</span><span class="hljs-title class_">Object</span>.<span class="hljs-property">assign</span><span class="hljs-string">\`. تحصل الآن كل نسخة من \`</span><span class="hljs-title class_">Document</span><span class="hljs-string">\` وكل صنف فرعي على الطرق الأربعة مجانًا:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">class</span> <span class="hljs-title class_">Document</span> {
<span class="hljs-title function_">constructor</span>(<span class="hljs-params">title, body</span>) {
<span class="hljs-variable language_">this</span>.<span class="hljs-property">title</span> = title;
<span class="hljs-variable language_">this</span>.<span class="hljs-property">body</span> = body;
}
}
<span class="hljs-title class_">Object</span>.<span class="hljs-title function_">assign</span>(<span class="hljs-title class_">Document</span>.<span class="hljs-property"><span class="hljs-keyword">prototype</span></span>, dirtyTrackable);
<span class="hljs-keyword">const</span> draft = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Document</span>(<span class="hljs-string">&quot;Patterns&quot;</span>, <span class="hljs-string">&quot;Mixins, composition, hooks...&quot;</span>);
draft.<span class="hljs-title function_">markDirty</span>();
draft.<span class="hljs-title function_">isDirty</span>(); <span class="hljs-comment">// true</span>
draft.<span class="hljs-title function_">markClean</span>();
draft.<span class="hljs-title function_">isDirty</span>(); <span class="hljs-comment">// false\`\`\`</span>

هذه أبسط صيغة للنمط: كائن سمة مع استدعاء <span class="hljs-string">\`Object.assign\`</span>. تصلح للاستخدام المنفرد، لكنها تعاني مشكلتين معروفتين. أولًا، تحجب الطرق الجديدة بهدوء أي شيء بالاسم نفسه على النموذج الأولي. ثانيًا، لا يوجد أي سجل على <span class="hljs-string">\`Document\`</span> يثبت تطبيق السمة، فيضطر القرّاء إلى البحث عنها.

## تركيب عدة سمات باستخدام مساعدة

عمليًا، تريد عادةً تطبيق عدة سمات بترتيب معلوم، مع وجود عنصر صريح في موقع الاستدعاء. تقوم مساعدة صغيرة اسمها <span class="hljs-string">\`applyTraits\`</span> بالأمرين:

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
function applyTraits(target, ...traits) {
for (const trait of traits) {
for (const key of Reflect.ownKeys(trait)) {
if (key === &quot;constructor&quot;) continue;
if (Object.prototype.hasOwnProperty.call(target.prototype, key)) {
throw new Error(\`</span><span class="hljs-title class_">Trait</span> conflict on <span class="hljs-string">&quot;\${String(key)}&quot;</span><span class="hljs-string">\`);
}
Object.defineProperty(
target.prototype,
key,
Object.getOwnPropertyDescriptor(trait, key)
);
}
}
return target;
}\`</span><span class="hljs-string">\`\`</span>

يمكننا الآن تراكم عدة سمات على صنف والحصول على خطأ صريح إذا تعارض اثنتان منها بدلًا من أن تفوز إحداهما بصمت:

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
const serializable = {
toJSON() {
return { title: this.title, body: this.body };
},
};
const eventEmitting = {
on(event, handler) {
(this._handlers ??= new Map()).set(event, handler);
},
emit(event, payload) {
this._handlers?.get(event)?.(payload);
},
};
applyTraits(Document, dirtyTrackable, serializable, eventEmitting);\`</span><span class="hljs-string">\`\`</span>

## مزيجات مصنع (factory) الأصناف الفرعية

يغطي كائن السمة معظم الحالات، لكنه لا يستطيع توسيع السلوك؛ إذ لا يمكن للسمة استدعاء إصدار <span class="hljs-string">\`super\`</span> من دالة، لعدم وجود صنف أب تشير إليه. وتصحح صيغة مصنع الصنف الفرعي ذلك. يصبح المزيج دالة تأخذ صنفًا أبًا وتعيد صنفًا فرعيًا جديدًا:

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
const Timestamped = (Base) =&gt;
class extends Base {
constructor(...args) {
super(...args);
this.createdAt = new Date();
}
touch() {
this.updatedAt = new Date();
}
};
const Versioned = (Base) =&gt;
class extends Base {
constructor(...args) {
super(...args);
this.version = 1;
}
bump() {
this.version += 1;
}
};
class Note {}
class TrackedNote extends Versioned(Timestamped(Note)) {}
const n = new TrackedNote();
n.touch();
n.bump();\`</span><span class="hljs-string">\`\`</span>

هذه الصيغة أكثر تفصيلًا، لكنها تتركب بصورة طبيعية مع <span class="hljs-string">\`extends\`</span>، وتتوافق مع أنواع أصناف المزيج في <span class="hljs-title class_">TypeScript</span>، وتتيح لكل طبقة استدعاء <span class="hljs-string">\`super\`</span>. تستخدم معظم قواعد شيفرة <span class="hljs-title class_">TypeScript</span> التي تحتاج إلى مزيجات هذه الصيغة.

## المزيجات في المتصفح (browser)

لا حاجة إلى اختلاق أمثلة للمزيجات؛ فمنصة الويب مليئة بها. يسحب كائن <span class="hljs-string">\`Window\`</span> طرقًا من [<span class="hljs-string">\`WindowOrWorkerGlobalScope\`</span>](<span class="hljs-attr">https</span>:<span class="hljs-comment">//developer.mozilla.org/en-US/docs/Web/API/WindowOrWorkerGlobalScope) (ومنه تأتي \`setTimeout\` و\`fetch\` و\`queueMicrotask\` و\`isSecureContext\`) ومن [\`WindowEventHandlers\`](https://developer.mozilla.org/en-US/docs/Web/API/WindowEventHandlers) (خصائص شبيهة بـ\`onbeforeunload\`). وتُعرَّف هذه في المواصفة كواجهات مزيج؛ لا يمكنك إنشاء نسخ منها بصورة مستقلة، وإنما ترى أعضائها فقط على المضيفات مثل \`Window\` أو \`WorkerGlobalScope\`.</span>

## المزيجات مقابل التركيب مقابل الخطافات

اختُرعت المزيجات قبل أن تتوفر بدائل مريحة في <span class="hljs-title class_">JavaScript</span>. اليوم، يكاد يكون أمامك خيار دائمًا. إليك دليل قرار موجزًا:

| الحاجة | الأداة المناسبة | السبب |
| --- | --- | --- |
| مشاركة السلوك عبر أصناف عادية | مزيج بكائن سمة | أقل التكاليف الإجرائية عندما لا توجد استدعاءات <span class="hljs-string">\`super\`</span>. |
| سلوك متراكم يستدعي السلسلة | مزيج مصنع صنف فرعي | كل طبقة صنف فرعي حقيقي، لذا تعمل <span class="hljs-string">\`super.method()\`</span>. |
| مشاركة السلوك عبر مكونات <span class="hljs-title class_">React</span> | خطاف مخصص | تتركب الخطافات خطيًا، وتكون صريحة في موقع الاستدعاء، ولا تلوث نسخة المكون. |
| مشاركة السلوك عبر مكونات <span class="hljs-title class_">Vue</span> | دوال تركيب (<span class="hljs-string">\`useX\`</span>) | المزايا نفسها التي تقدمها خطافات <span class="hljs-title class_">React</span>. ما زالت واجهة <span class="hljs-string">\`Vue.mixin\`</span> القديمة تعمل لكنها غير موصى بها في <span class="hljs-title class_">Vue</span> <span class="hljs-number">3.</span> |
| علاقات الاحتواء (has-a) | التركيب (حقل على الصنف) | الإجابة الأقل استخدامًا على الإطلاق. لو كان <span class="hljs-string">\`Document\`</span> يحتفظ ببساطة بنسخة <span class="hljs-string">\`DirtyTracker\`</span>، فلن يهم أيٌّ من هذا. |

أوقف فريق <span class="hljs-title class_">React</span> [المزيجات في عام <span class="hljs-number">2016</span>](<span class="hljs-attr">https</span>:<span class="hljs-comment">//reactjs.org/blog/2016/07/13/mixins-considered-harmful.html). حلّت محلها المكونات عالية الترتيب لفترة، ثم استبدلت بها الخطافات في معظمها. وقد سلك المسار نفسه Vue، من مزيجات Options API إلى دوال تركيب Composition API، وSvelte، حيث لا يوجد مفهوم المزيج وتُشارك السلوكيات عبر المخازن والإجراءات. اتجاه التطور واضح: يتفوق التركيب الصريح على الدمج الضمني في النماذج الأولية.</span>

## زاوية المزخرفات (decorators)

يقترح [مقترح المزخرفات في المرحلة <span class="hljs-number">3</span>](<span class="hljs-attr">https</span>:<span class="hljs-comment">//github.com/tc39/proposal-decorators)، الصادر مع TypeScript 5.0، طريقة أكثر تركيزًا لإرفاق قدرة مفردة. يمكن لمزخرف صنف \`@dirtyTrackable\` أن يثبت الطرق نفسها التي يثبتها مزيجنا مع ترك تعليق ظاهر في المصدر. وإلى أن تتوفر المزخرفات أصلًا في المتصفحات وNode، تظل المزيجات الخيار الأقل احتكاكًا، لكن من المفيد معرفة الاتجاه الذي تفضله هيئة المعايير.</span>

## المقايضات

تقلل المزيجات التكرار وسهل تطبيقها، لكن لها تكاليف حقيقية. تظهر الطرق على النسخ من دون أن تُعلن على الصنف، فيصعب التحليل الثابت والانتقال إلى التعريف في بيئات التطوير ومراجعة الشيفرة. وتطمس أسماء الطرق المتعارضة بعضها بعض بصمت ما لم تستخدم مساعدة تتحقق من ذلك. كما يصعب تصحيح سلاسل المزيجات العميقة لأن التسلسل الهرمي للنماذج الأولية لم يعد يطابق المصدر.

القاعدة الإرشادية: استخدم المزيج عندما يكون السلوك المشترك مستقلًا فعلًا عن كل صنف يُطبَّق عليه، مثل التسجيل أو تتبّع التغييرات أو التحليل التسلسلي أو إدارة الأحداث. ثم فكّر في التركيب كلما كان من المعقول أن يعيش السلوك في كائن متعاون. وفي أطر المكونات، فضّل الخطافات أو دوال التركيب؛ فهي صُممت تحديدًا لتحل محل هذا النمط.

## المراجع

- [المزيجات الوظيفية](<span class="hljs-attr">https</span>:<span class="hljs-comment">//medium.com/javascript-scene/functional-mixins-composing-software-ffb66d5e731c) - Eric Elliott</span>
- [المزيجات](<span class="hljs-attr">https</span>:<span class="hljs-comment">//javascript.info/mixins) - JavaScript Info</span>
- [دليل <span class="hljs-title class_">TypeScript</span>: المزيجات](<span class="hljs-attr">https</span>:<span class="hljs-comment">//www.typescriptlang.org/docs/handbook/mixins.html)</span>
- [مزخرفات المرحلة <span class="hljs-number">3</span>](<span class="hljs-attr">https</span>:<span class="hljs-comment">//github.com/tc39/proposal-decorators) - TC39</span>
- [المزيجات ضارة](<span class="hljs-attr">https</span>:<span class="hljs-comment">//reactjs.org/blog/2016/07/13/mixins-considered-harmful.html) - فريق React</span>
</code></pre>
`,c={book:s,chapter:n,chapterTitle:a,slug:t,title:l,headings:p,html:e};export{s as book,n as chapter,a as chapterTitle,c as default,p as headings,e as html,t as slug,l as title};
