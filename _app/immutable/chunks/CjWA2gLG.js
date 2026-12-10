const s="patterns-dev",a="vanilla",n="أنماط JavaScript",l="mediator-pattern",t="نمط الوسيط/البرمجيات الوسيطة (mediator/middleware)",p=[{depth:2,id:"وسيط-مخصص-بسيط",text:"وسيط مخصص بسيط"}],e=`<p>الوسيط (mediator) هو الكائن الموجود في الوسط. بدلًا من أن تعرف المكونات بعضها بعضًا، تتحدث المكونات إلى الوسيط، الذي يقرر ما ينبغي أن يحدث تاليًا. تخيل مشرفًا في غرفة محادثة مزدحمة: تمر كل رسالة عبره، وهو يفرض القواعد — من يحق له التحدث، ومن يُكتم، وأي رسالة تُثبت. لا يحتاج المشاركون إلى معرفة الآخرين بالاسم. كل ما يحتاجونه هو معرفة وجود مشرف يستمع إليهم.</p>
<p>من دون وسيط، ينتهي نظام فيه N مكونات يحتاج كل منها إلى التحدث مع جميع الآخرين إلى عدد اتصالات من رتبة N². يعرف كل مكون بقية المكونات، وتغيير واحد يجعل نطاق الضرر كل شيء. أما مع الوسيط، فلدى كل مكون قناة اتصال واحدة: إلى الوسط. والوسط هو الشيء الوحيد الذي عليه أن يفهم رقصة التنسيق.</p>
<h2 id="وسيط-مخصص-بسيط">وسيط مخصص بسيط</h2>
<p>إليك وسيطًا صغيرًا ينسق خطوات معالج نموذج متعدد الخطوات. لدى المعالج مكونات خطوات مستقلة (المعلومات الشخصية، وعنوان الشحن، والدفع)، ويحتاج أحدها إلى تحديد معنى «التالي» وفق الحالة الحالية. هذا القرار يقع على الوسيط، ولا يتكرر في كل خطوة.</p>
<pre><code class="language-javascript"><span class="hljs-keyword">class</span> <span class="hljs-title class_">WizardMediator</span> {
#steps = [];
#current = <span class="hljs-number">0</span>;
#data = {};
#listeners = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Set</span>();
<span class="hljs-title function_">registerSteps</span>(<span class="hljs-params">steps</span>) {
<span class="hljs-variable language_">this</span>.#steps = steps;
}
<span class="hljs-title function_">notify</span>(<span class="hljs-params">sender, event, payload</span>) {
<span class="hljs-keyword">switch</span> (event) {
<span class="hljs-keyword">case</span> <span class="hljs-string">&quot;submit&quot;</span>: {
<span class="hljs-title class_">Object</span>.<span class="hljs-title function_">assign</span>(<span class="hljs-variable language_">this</span>.#data, payload);
<span class="hljs-keyword">const</span> nextIndex = <span class="hljs-variable language_">this</span>.#<span class="hljs-title function_">computeNext</span>(sender, payload);
<span class="hljs-keyword">if</span> (nextIndex &gt;= <span class="hljs-variable language_">this</span>.#steps.<span class="hljs-property">length</span>) {
<span class="hljs-variable language_">this</span>.#<span class="hljs-title function_">emit</span>({ <span class="hljs-attr">type</span>: <span class="hljs-string">&quot;complete&quot;</span>, <span class="hljs-attr">data</span>: <span class="hljs-variable language_">this</span>.#data });
} <span class="hljs-keyword">else</span> {
<span class="hljs-variable language_">this</span>.#current = nextIndex;
<span class="hljs-variable language_">this</span>.#<span class="hljs-title function_">emit</span>({ <span class="hljs-attr">type</span>: <span class="hljs-string">&quot;advance&quot;</span>, <span class="hljs-attr">step</span>: <span class="hljs-variable language_">this</span>.#steps[nextIndex] });
}
<span class="hljs-keyword">break</span>;
}
<span class="hljs-keyword">case</span> <span class="hljs-string">&quot;back&quot;</span>:
<span class="hljs-variable language_">this</span>.#current = <span class="hljs-title class_">Math</span>.<span class="hljs-title function_">max</span>(<span class="hljs-number">0</span>, <span class="hljs-variable language_">this</span>.#current - <span class="hljs-number">1</span>);
<span class="hljs-variable language_">this</span>.#<span class="hljs-title function_">emit</span>({ <span class="hljs-attr">type</span>: <span class="hljs-string">&quot;advance&quot;</span>, <span class="hljs-attr">step</span>: <span class="hljs-variable language_">this</span>.#steps[<span class="hljs-variable language_">this</span>.#current] });
<span class="hljs-keyword">break</span>;
<span class="hljs-keyword">case</span> <span class="hljs-string">&quot;cancel&quot;</span>:
<span class="hljs-variable language_">this</span>.#data = {};
<span class="hljs-variable language_">this</span>.#current = <span class="hljs-number">0</span>;
<span class="hljs-variable language_">this</span>.#<span class="hljs-title function_">emit</span>({ <span class="hljs-attr">type</span>: <span class="hljs-string">&quot;reset&quot;</span> });
<span class="hljs-keyword">break</span>;
}
}
<span class="hljs-comment">// The conditional flow lives here, not in any one step.</span>
#<span class="hljs-title function_">computeNext</span>(<span class="hljs-params">sender, payload</span>) {
<span class="hljs-keyword">if</span> (sender === <span class="hljs-string">&quot;personal&quot;</span> &amp;&amp; payload.<span class="hljs-property">accountType</span> === <span class="hljs-string">&quot;guest&quot;</span>) {
<span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>.#steps.<span class="hljs-title function_">indexOf</span>(<span class="hljs-string">&quot;payment&quot;</span>); <span class="hljs-comment">// skip address-on-file</span>
}
<span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>.#current + <span class="hljs-number">1</span>;
}
<span class="hljs-title function_">subscribe</span>(<span class="hljs-params">fn</span>) {
<span class="hljs-variable language_">this</span>.#listeners.<span class="hljs-title function_">add</span>(fn);
<span class="hljs-keyword">return</span> <span class="hljs-function">() =&gt;</span> <span class="hljs-variable language_">this</span>.#listeners.<span class="hljs-title function_">delete</span>(fn);
}
#<span class="hljs-title function_">emit</span>(<span class="hljs-params">event</span>) {
<span class="hljs-keyword">for</span> (<span class="hljs-keyword">const</span> fn <span class="hljs-keyword">of</span> <span class="hljs-variable language_">this</span>.#listeners) <span class="hljs-title function_">fn</span>(event);
}
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

لدى كل مكون خطوة عقد صغير مع الوسيط: استدعِ \`</span><span class="hljs-title function_">notify</span>(<span class="hljs-string">&quot;submit&quot;</span>, { ... })<span class="hljs-string">\` عندما ينقر المستخدم على «التالي». لا تستورد الخطوة أي خطوة أخرى، ولا تعرف أي خطوة تأتي بعدها، ولا تتخذ قرارات بشأن المسار. فالوسيط يملك كل ذلك.

إذا أخبرك قسم التسويق في الربع المقبل بأن خطوة العنوان ينبغي تخطيها لحسابات B2B، فغيّر فرعًا واحدًا في \`</span>#computeNext<span class="hljs-string">\`. ولا تحتاج مكونات الخطوة إلى معرفة وجود القاعدة.

## الوسيط مقابل البرمجيات الوسيطة

البرمجيات الوسيطة (middleware) — برمجيات Redux الوسيطة، وApollo Link، وHono، وfastify، وأطر الخادم (server) بكل أشكالها — هي وسيط مقدم في صورة خط أنابيب. بدلًا من كائن واحد يقرر ما يجب فعله، تكوّن سلسلة من الدوال الصغيرة، يمكن لكل منها فحص الرسالة أو تحويلها أو قطع مسارها أو تمريرها.

إليك محركًا صغيرًا للبرمجيات الوسيطة، بالشكل نفسه الذي تستخدمه كل أطر تحاكي Express في داخلها:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">function</span> <span class="hljs-title function_">createPipeline</span>(<span class="hljs-params">...middleware</span>) {
<span class="hljs-keyword">return</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">dispatch</span>(<span class="hljs-params">ctx</span>) {
<span class="hljs-keyword">let</span> index = -<span class="hljs-number">1</span>;
<span class="hljs-keyword">function</span> <span class="hljs-title function_">runFrom</span>(<span class="hljs-params">i</span>) {
<span class="hljs-keyword">if</span> (i &lt;= index) <span class="hljs-keyword">throw</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">Error</span>(<span class="hljs-string">&quot;next() called multiple times&quot;</span>);
index = i;
<span class="hljs-keyword">const</span> fn = middleware[i];
<span class="hljs-keyword">if</span> (!fn) <span class="hljs-keyword">return</span> <span class="hljs-title class_">Promise</span>.<span class="hljs-title function_">resolve</span>();
<span class="hljs-keyword">return</span> <span class="hljs-title class_">Promise</span>.<span class="hljs-title function_">resolve</span>(<span class="hljs-title function_">fn</span>(ctx, <span class="hljs-function">() =&gt;</span> <span class="hljs-title function_">runFrom</span>(i + <span class="hljs-number">1</span>)));
}
<span class="hljs-keyword">return</span> <span class="hljs-title function_">runFrom</span>(<span class="hljs-number">0</span>);
};
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

المعالج هو \`</span>(context, next) =&gt; ...<span class="hljs-string">\`. ويفوض استدعاء \`</span><span class="hljs-title function_">next</span>()<span class="hljs-string">\` التنفيذ إلى الحلقة التالية في السلسلة، بينما عدم استدعائه يقطع بقية المسار. ولأن كل خطوة تحصل على \`</span>ctx<span class="hljs-string">\` نفسه، تتراكم التعديلات بالطريقة نفسها في Express أو Koa أو Hono.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">const</span> handle = <span class="hljs-title function_">createPipeline</span>(
<span class="hljs-title function_">async</span> (ctx, next) =&gt; {
<span class="hljs-keyword">const</span> started = performance.<span class="hljs-title function_">now</span>();
<span class="hljs-keyword">await</span> <span class="hljs-title function_">next</span>();
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-string">\`<span class="hljs-subst">\${ctx.path}</span> <span class="hljs-subst">\${performance.now() - started}</span>ms\`</span>);
},
<span class="hljs-title function_">async</span> (ctx, next) =&gt; {
<span class="hljs-keyword">const</span> token = ctx.<span class="hljs-property">headers</span>.<span class="hljs-property">authorization</span>;
<span class="hljs-keyword">if</span> (!token) {
ctx.<span class="hljs-property">response</span> = { <span class="hljs-attr">status</span>: <span class="hljs-number">401</span>, <span class="hljs-attr">body</span>: <span class="hljs-string">&quot;Unauthorized&quot;</span> };
<span class="hljs-keyword">return</span>; <span class="hljs-comment">// short-circuit</span>
}
ctx.<span class="hljs-property">user</span> = <span class="hljs-keyword">await</span> <span class="hljs-title function_">verify</span>(token);
<span class="hljs-keyword">await</span> <span class="hljs-title function_">next</span>();
},
<span class="hljs-title function_">async</span> (ctx) =&gt; {
ctx.<span class="hljs-property">response</span> = { <span class="hljs-attr">status</span>: <span class="hljs-number">200</span>, <span class="hljs-attr">body</span>: <span class="hljs-string">\`Hello, <span class="hljs-subst">\${ctx.user.name}</span>\`</span> };
}
);
<span class="hljs-keyword">await</span> <span class="hljs-title function_">handle</span>({ <span class="hljs-attr">path</span>: <span class="hljs-string">&quot;/me&quot;</span>, <span class="hljs-attr">headers</span>: { <span class="hljs-attr">authorization</span>: <span class="hljs-string">&quot;Bearer ...&quot;</span> } });<span class="hljs-string">\`\`</span><span class="hljs-string">\`

الشكل نفسه يشغل **البرمجيات الوسيطة في Redux** (ترى كل برمجية وسيطة الإجراء وتقرر هل تُطلق الإجراء التالي)، و**Apollo Link** (يلتف كل رابط حول عملية)، و**Hono / Koa** (يلتف كل برمجية وسيطة حول الطلب (request)). وحين تتعرف على النمط، فستراه في كل مكان.

## عندما يكون الوسيط آلة حالات

للتنسيق المعقد فعلًا — مثل تدفق الدفع مع إعادة المحاولة، أو رفع ملف مع إيقاف مؤقت واستئناف وإلغاء، أو مشغل فيديو مع تخزين مؤقت وتعطل واسترداد من الأخطاء — تكون آلة الحالات المحدودة (finite state machine) غالبًا الشكل المناسب للوسيط. الحالات والانتقالات هي البروتوكول، وترسل المكونات الأحداث إلى الآلة بدلًا من استدعاء بعضها بعض.

تجعل [XState](https://stately.ai/docs/xstate) ذلك صريحًا:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> { setup, createActor } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;xstate&quot;</span>;
<span class="hljs-keyword">const</span> uploadMachine = <span class="hljs-title function_">setup</span>({
<span class="hljs-attr">actions</span>: {
<span class="hljs-attr">sendBytes</span>: <span class="hljs-function">(<span class="hljs-params">{ context }</span>) =&gt;</span> api.<span class="hljs-title function_">upload</span>(context.<span class="hljs-property">file</span>),
<span class="hljs-attr">cleanup</span>:   <span class="hljs-function">(<span class="hljs-params">{ context }</span>) =&gt;</span> api.<span class="hljs-title function_">abort</span>(context.<span class="hljs-property">uploadId</span>),
},
}).<span class="hljs-title function_">createMachine</span>({
<span class="hljs-attr">id</span>: <span class="hljs-string">&quot;upload&quot;</span>,
<span class="hljs-attr">initial</span>: <span class="hljs-string">&quot;idle&quot;</span>,
<span class="hljs-attr">context</span>: { <span class="hljs-attr">file</span>: <span class="hljs-literal">null</span>, <span class="hljs-attr">uploadId</span>: <span class="hljs-literal">null</span>, <span class="hljs-attr">progress</span>: <span class="hljs-number">0</span> },
<span class="hljs-attr">states</span>: {
<span class="hljs-attr">idle</span>:     { <span class="hljs-attr">on</span>: { <span class="hljs-attr">START</span>:  <span class="hljs-string">&quot;uploading&quot;</span> } },
<span class="hljs-attr">uploading</span>: {
<span class="hljs-attr">entry</span>: <span class="hljs-string">&quot;sendBytes&quot;</span>,
<span class="hljs-attr">on</span>: {
<span class="hljs-attr">PROGRESS</span>: { <span class="hljs-attr">actions</span>: <span class="hljs-function">(<span class="hljs-params">{ context, event }</span>) =&gt;</span> (context.<span class="hljs-property">progress</span> = event.<span class="hljs-property">value</span>) },
<span class="hljs-attr">DONE</span>:    <span class="hljs-string">&quot;success&quot;</span>,
<span class="hljs-attr">ERROR</span>:   <span class="hljs-string">&quot;failed&quot;</span>,
<span class="hljs-attr">CANCEL</span>:  { <span class="hljs-attr">target</span>: <span class="hljs-string">&quot;idle&quot;</span>, <span class="hljs-attr">actions</span>: <span class="hljs-string">&quot;cleanup&quot;</span> },
},
},
<span class="hljs-attr">success</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">&quot;final&quot;</span> },
<span class="hljs-attr">failed</span>:  { <span class="hljs-attr">on</span>: { <span class="hljs-attr">RETRY</span>: <span class="hljs-string">&quot;uploading&quot;</span> } },
},
});
<span class="hljs-keyword">const</span> upload = <span class="hljs-title function_">createActor</span>(uploadMachine).<span class="hljs-title function_">start</span>();
upload.<span class="hljs-title function_">send</span>({ <span class="hljs-attr">type</span>: <span class="hljs-string">&quot;START&quot;</span> });<span class="hljs-string">\`\`</span><span class="hljs-string">\`

تطلق واجهة المستخدم الأحداث. وتقرر الآلة ما هو مسموح — إذ تُتجاهل \`</span><span class="hljs-variable constant_">PROGRESS</span><span class="hljs-string">\` أثناء \`</span>idle<span class="hljs-string">\` بصمت، ولا تعمل \`</span><span class="hljs-variable constant_">RETRY</span><span class="hljs-string">\` إلا من \`</span>failed<span class="hljs-string">\`، وهكذا. ولا يمكن للانتقالات غير القانونية أن تحدث لأنها ليست في المخطط.

## الوسيط مقابل الواجهة (facade) مقابل ناقل الأحداث

يختلط الناس كثيرًا بين هذه الأنماط الثلاثة. وهي ليست الشيء نفسه.

|  | الوسيط | ناقل الأحداث (نشر/اشتراك) | الواجهة (facade) |
| --- | --- | --- | --- |
| **الاتجاه** | متعدد الاتجاهات — تتحدث المكونات إليه، وهو يتحدث إليها | إرسال بلا انتظار — لا يعرف الناشرون المشتركين | أحادي الاتجاه — يستدعيه المستدعي، وتخفي الواجهة التعقيد |
| **يملك المنطق؟** | نعم — يعيش مسار العمل هنا | لا — توجيه فقط | لا — تفويض فقط |
| **هل تعرف المكونات به؟** | نعم — تستدعي واجهته البرمجية | نعم — تنشر/تشترك | غالبًا يعرفه جانب المستدعي فقط |
| **الاستخدام المعتاد** | تنسيق مسار عمل (معالج متعدد الخطوات، رفع ملف، نموذج) | أحداث عرضية مفككة (تحليلات، قياس عن بعد) | إخفاء نظام فرعي فوضوي خلف نقطة دخول واحدة واضحة |

اختبار مفيد: إذا كان العنصر الأوسط يتخذ القرارات، فهو وسيط. وإذا كان يوجه الرسائل فقط من دون فحصها، فهو ناقل. وإذا كان يبسط الوصول إلى شيء معقد من دون تنسيق أطراف متعددة، فهو واجهة.

## المزالق الشائعة

### وسيط الكائن الإلهي

مهمة الوسيط هي التنسيق، لا تنفيذ العمل. إذا انتهى كل قاعدة عمل في تطبيقك داخل صنف واحد اسمه \`</span><span class="hljs-title class_">AppMediator</span><span class="hljs-string">\`، فقد حولته إلى كائن أحادي ضخم من 4000 سطر — وهو تحديدًا ما يفترض أن يمنع النمط. قسّم الوسطاء حسب المجال (\`</span><span class="hljs-title class_">CheckoutMediator</span><span class="hljs-string">\` و\`</span><span class="hljs-title class_">UploadMediator</span><span class="hljs-string">\` و\`</span><span class="hljs-title class_">ChatMediator</span><span class="hljs-string">\`)، واجعل كل واحد مركزًا على مسار عمل واحد.

### مكونات تعرف بعضها سرًا

تأتي قيمة النمط من كون المكونات لا تعرف إلا الوسيط. وفي اللحظة التي يستورد فيها المكون A المكون B «من أجل النوع فقط»، أو يطلق حدثًا يحمل اسم وجود المكون B، تكون قد أعيد إدخال الاقتران. راقب ذلك أثناء مراجعة الشيفرة.

### صعوبة التتبّع في وقت التشغيل

حين يمر كل شيء عبر عبارة \`</span><span class="hljs-keyword">switch</span><span class="hljs-string">\` واحدة، قد تصبح «ماذا يحدث عندما أنقر هذا الزر؟» قصة تحرٍ صغيرة. خفف ذلك عبر تسجيل منظم داخل الوسيط نفسه — إذ يُسجل كل \`</span>notify<span class="hljs-string">\`/\`</span>emit<span class="hljs-string">\` مع معرّف ارتباط — وعبر برامج التصور لآلات الحالات عند استخدام XState أو ما شابه.

### إشعارات إعادة الدخول

إذا سبب معالجة حدث في إطلاق الوسيط حدثًا آخر بصورة متزامنة، فقد تنتهي إلى تكرار غير متوقع. وبالنسبة إلى الوسطاء غير البسط، ضع الأحداث في طابور باستخدام \`</span>queueMicrotask<span class="hljs-string">\` كي ينتهي كل حدث قبل بدء التالي.

## متى لا تستخدم وسيطًا

- **مكوّنان يتحدثان دائمًا بعضهما فقط.** لا تضف شيئًا إلى الوسط. فالاستدعاء المباشر أبسط وأسهل في التتبع.
- **أحداث فردية بلا تنسيق.** يكفي ناقل أحداث عادي أو دالة استدعاء.
- **خطوط أنابيب تُنفذ فيها كل خطوة دائمًا بالترتيب.** تركيب الدوال البسيط أوضح من محرك برمجيات وسيطة.

يعود الوسيط بنفعه إلى نفسه عندما يكون لديك ثلاثة مكونات أو أكثر تتفاعل، وتكون قواعد من يتحدث مع من غير بديهية. وفيما دون ذلك، يمثل عبئًا زائدًا.

## المراجع

- [البرمجيات الوسيطة في Redux](https://redux.js.org/understanding/history-and-design/middleware)
- [Apollo Link](https://www.apollographql.com/docs/react/api/link/introduction)
- [Hono — برمجيات وسيطة وفق معيار الويب](https://hono.dev/)
- [XState — آلات حالات لـJavaScript](https://stately.ai/docs/xstate)
- [الوسيط — Refactoring Guru](https://refactoring.guru/design-patterns/mediator)
</span></code></pre>
`,c={book:s,chapter:a,chapterTitle:n,slug:l,title:t,headings:p,html:e};export{s as book,a as chapter,n as chapterTitle,c as default,p as headings,e as html,l as slug,t as title};
