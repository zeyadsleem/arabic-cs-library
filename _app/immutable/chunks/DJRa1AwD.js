const s="patterns-dev",a="vanilla",n="أنماط JavaScript",p="tree-shaking",e="إزالة الشيفرة الميتة (Tree Shaking)",t=[{depth:2,id:"المفاهيم",text:"المفاهيم"},{depth:2,id:"الاستيرادات",text:"الاستيرادات"}],l=`<p>يمكن أن نضيف شيفرة إلى حزمتنا لا تُستخدم في أي مكان في تطبيقنا. يمكن إزالة هذه الشيفرة الميتة لتقليل حجم الحزمة ومنع تحميل بيانات إضافية دون حاجة. وتُسمى عملية إزالة الشيفرة الميتة قبل إضافتها إلى حزمتنا بـ <strong>إزالة الشيفرة الميتة (tree shaking)</strong>.</p>
<p>على الرغم من أن إزالة الشيفرة الميتة تعمل مع الوحدات البسيطة مثل وحدة <code>math</code>، هناك بعض الحالات التي قد تكون فيها صعبة.</p>
<h2 id="المفاهيم">المفاهيم</h2>
<p>تهدف إزالة الشيفرة الميتة إلى إزالة الشيفرة التي لن تُستخدم أبدًا من حزمة JavaScript نهائية. وإذا نُفذت بشكل صحيح، يمكنها تقليل حجم حزم JavaScript وخفض زمن التنزيل والتحليل و، في بعض الحالات، التنفيذ. في معظم تطبيقات JavaScript الحديثة التي تستخدم أداة تجميع الوحدات (مثل webpack أو Rollup)، من المتوقع أن تكون أداة التجميع هي التي تزيل الشيفرة الميتة تلقائيًا.</p>
<p>تخيل تطبيقك وتبعياته على هيئة شجرة بناء نحوي مجرد (نريد أن «نُرجّ» شجرة الصياغة لتحسينها). كل عقدة في الشجرة هي تبعية تمنح تطبيقك وظائف. في إزالة الشيفرة الميتة، تُعامل ملفات الإدخال على أنها رسم بياني. كل عقدة في الرسم البياني هي عبارة ذات المستوى الأعلى تسمى «جزءًا» في الشيفرة. وإزالة الشيفرة الميتة هي اجتياز للرسم البياني يبدأ من نقطة الدخول ويضع علامة على أي مسارات تم اجتيازها لتضمينها.</p>
<p>يمكن لكل مكوّن أن يصرّح بالرموز، ويشير إلى الرموز، ويعتمد على ملفات أخرى. حتى تُعلَّم الأجزاء على أنها ذات آثار جانبية أو ليست كذلك. على سبيل المثال، العبارة <code>let firstName = 'Jane'</code> لا تُعد لها آثار جانبية، ويمكن إزالتها دون أي فرق ملحوظ إذا لم يحتج أحد إلى firstName. لكن العبارة <code>let firstName = getName()</code> لها آثار جانبية، لأن استدعاء <code>getName()</code> لا يمكن إزالته دون تغيير معنى الشيفرة، حتى لو لم يحتج أحد إلى firstName.</p>
<h2 id="الاستيرادات">الاستيرادات</h2>
<p>يمكن إجراء إزالة الشيفرة الميتة فقط للوحدات المعرّفة بصيغة وحدات ES2015 (<code>import</code> و<code>export</code>). وتحدد طريقة استيرادك للوحدات ما إذا كان من الممكن إجراء إزالة الشيفرة الميتة لها.</p>
<p>تبدأ إزالة الشيفرة الميتة بزيارة جميع أجزاء ملف نقطة الدخول التي لها آثار جانبية، ثم تعبر حواف الرسم البياني حتى يتم الوصول إلى أقسام جديدة. بمجرد اكتمال الاجتياز، لا تتضمن حزمة JavaScript إلا الأجزاء التي تم الوصول إليها أثناء الاجتياز. وتُترك بقية الأجزاء خارجها. لنقل إننا نعرّف ملف <code>utilities.js</code> التالي:</p>
<pre><code class="language-javascript"><span class="hljs-keyword">export</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">read</span>(<span class="hljs-params">props</span>) {⁣⁣
<span class="hljs-keyword">return</span> props.<span class="hljs-property">book</span>⁣⁣
}⁣⁣
⁣⁣
<span class="hljs-keyword">export</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">nap</span>(<span class="hljs-params">props</span>) {⁣⁣
<span class="hljs-keyword">return</span> props.<span class="hljs-property">winks</span>⁣⁣
}⁣⁣<span class="hljs-string">\`\`</span><span class="hljs-string">\`

ثم لدينا ملف index.js التالي:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> { read } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;utilities&#x27;</span>;⁣⁣
⁣⁣
eventHandler = <span class="hljs-function">(<span class="hljs-params">e</span>) =&gt;</span> {⁣⁣
<span class="hljs-title function_">read</span>({ <span class="hljs-attr">book</span>: e.<span class="hljs-property">target</span>.<span class="hljs-property">value</span> })⁣⁣
}⁣⁣<span class="hljs-string">\`\`</span><span class="hljs-string">\`

في هذا المثال، لا تعد \`</span><span class="hljs-title function_">nap</span>()<span class="hljs-string">\` مهمة، لذلك لن تُضمَّن إلى الحزمة.

## الآثار الجانبية

عندما نستورد وحدة ES6، تُنفَّذ هذه الوحدة فورًا. وقد يحدث أننا لا نشير إلى صادرات الوحدة في أي مكان في شيفرتنا، لكن الوحدة نفسها تؤثر في النطاق العام أثناء تنفيذها (مثل polyfills أو أوراق أنماط عالمية). يطلق على ذلك **أثر جانبي**. ورغم أننا لا نشير إلى صادرات الوحدة نفسها، *إذا* كانت الوحدة قد صدّرت قيمًا في الأصل، فلا يمكن إجراء إزالة الشيفرة الميتة لها بسبب السلوك الخاص عند استيرادها!

يقدم توثيق Webpack [شرحًا واضحًا لإزالة الشيفرة الميتة](https://webpack.js.org/guides/tree-shaking/#clarifying-tree-shaking-and-sideeffects) وكيفية تجنب كسرها.
</span></code></pre>
`,c={book:s,chapter:a,chapterTitle:n,slug:p,title:e,headings:t,html:l};export{s as book,a as chapter,n as chapterTitle,c as default,t as headings,l as html,p as slug,e as title};
