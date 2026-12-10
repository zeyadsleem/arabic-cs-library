const t="kinney",o="figma",n="Figma للمطوّرين",i="auto-layout",e="التخطيط التلقائي (Auto Layout)",a=[{depth:2,id:"shortcuts-الاختصارات",text:"Shortcuts (الاختصارات)"},{depth:2,id:"understanding-auto-layout-فهم-تخطيط-auto-layout-التلقائي",text:"Understanding Auto Layout (فهم تخطيط Auto Layout التلقائي)"},{depth:2,id:"setting-up-auto-layout-إعداد-تخطيط-auto-layout-التلقائي",text:"Setting Up Auto Layout (إعداد تخطيط Auto Layout التلقائي)"},{depth:2,id:"minding-the-gap-مراعاة-الفاصل",text:"Minding the Gap (مراعاة الفاصل)"},{depth:2,id:"adjusting-the-padding-ضبط-الحشو",text:"Adjusting the Padding (ضبط الحشو)"},{depth:2,id:"accounting-for-strokes-مراعاة-الحدود",text:"Accounting for Strokes (مراعاة الحدود)"},{depth:2,id:"nesting-auto-layouts-تداخل-تخطيطات-auto-layout",text:"Nesting Auto Layouts (تداخل تخطيطات Auto Layout)"},{depth:3,id:"selling-points-of-nested-auto-layouts-مزايا-تخطيطات-auto-layout-المتداخلة",text:"Selling Points of Nested Auto Layouts (مزايا تخطيطات Auto Layout المتداخلة)"},{depth:3,id:"some-pro-tips-for-working-with-nested-auto-layouts-نصائح-احترافية-للعمل-مع-تخطيطات-auto-layout-المتداخلة",text:"Some Pro-Tips for Working with Nested Auto Layouts (نصائح احترافية للعمل مع تخطيطات Auto Layout المتداخلة)"},{depth:3,id:"practical-applications-تطبيقات-عملية",text:"Practical Applications (تطبيقات عملية)"}],d=`<p>ضبط كل شيء يدويًا أمر صعب، ونحن بالتأكيد لا نرتّب واجهاتنا بالبكسل في المتصفّح. تخيّل لو كان كل ما تعرفه وتحبّه في <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox">flexbox</a> متاحًا لك. حسنًا، إنه متاح. لكنه يُعرف باسم التخطيط التلقائي (auto layout).</p>
<blockquote>
<p><strong>الإطارات فقط</strong></p>
<p>لا يتوفّر التخطيط التلقائي إلا في <a href="https://stevekinney.com/courses/figma/layers#frames">الإطارات</a>.</p>
</blockquote>
<h2 id="shortcuts-الاختصارات"><bdi>Shortcuts </bdi>(الاختصارات)</h2>
<ul>
<li><strong><code>Shift-A</code></strong> يحوّل أي إطار إلى إطار Auto Layout.</li>
<li><strong><code>Option/Alt-Shift-A</code></strong> يزيل Auto Layout من الإطار.</li>
<li><strong><code>Shift</code> واسحب مقبضًا</strong>: اسحب <strong>padding (الحشو)</strong>/المسافة بخطوات تعديل كبيرة.</li>
<li><strong><code>Option</code> واسحب مقبضًا</strong>: اسحب padding من الجانبين.</li>
<li><strong><code>Shift+Option</code> واسحب مقبضًا</strong>: اسحب padding من كل الجوانب.</li>
<li><strong><code>Option</code> وانقر على منطقة padding</strong>: حرّر جانبي padding.</li>
<li><strong><code>Shift+Option</code> وانقر على منطقة padding</strong>: حرّر كل جوانب padding.</li>
<li><strong><code>Command/Control</code> وانقر على حقل إدخال padding</strong>: حرّر كل padding في لوحة التصميم.</li>
<li><strong>انقر نقرًا مزدوجًا على الحافة</strong>: اضبط الاحتواء على المحتوى (hug contents).</li>
<li><strong><code>Option</code> وانقر نقرًا مزدوجًا على الحافة</strong>: اضبط ملء الحاوية (fill container).</li>
<li><strong><code>Option</code> واختر Fixed Size للنص</strong>: اضبط تغيير حجم النص على اقتطاع النص (text truncation).</li>
<li><strong>انقر على أداة المحاذاة + <code>Up</code> أو <code>Down</code> أو <code>Left</code> أو <code>Right</code></strong>: اضبط المحاذاة خطوة بخطوة.</li>
<li><strong>انقر على أداة المحاذاة واضغط <code>W</code> أو <code>A</code> أو <code>S</code> أو <code>D</code></strong>: اضبط المحاذاة على الحافة.</li>
<li><strong>انقر على أداة المحاذاة واضغط <code>V</code> أو <code>H</code></strong>: اضبط المحاذاة على الوسط رأسيًا أو أفقيًا.</li>
<li><strong>انقر على أداة المحاذاة واضغط <code>B</code></strong>: بدّل محاذاة خط الأساس (baseline alignment).</li>
<li><strong>انقر على أداة المحاذاة واضغط <code>X</code></strong>: بدّل المسافة الفاصلة (space between).</li>
</ul>
<h2 id="understanding-auto-layout-فهم-تخطيط-auto-layout-التلقائي"><bdi>Understanding Auto Layout </bdi>(فهم تخطيط Auto Layout التلقائي)</h2>
<p>يضيف التخطيط التلقائي بنية إلى إطاراتك ومكوّناتك، ما يتيح لها تغيير حجم المحتوى تلقائيًا بناءً على الخصائص التي تحدّدها. وهو مفيد بوجه خاص لتصميم الواجهات التي تحتاج إلى أن تكون متجاوبة أو أن تتكيّف مع تغيّرات المحتوى، مثل تغيّر النصوص أو أشرطة التنقّل أو القوائم الديناميكية. وكما ذكرت أعلاه، إن كنت ترجّح أنك قد تستخدم flexbox في تنفيذك، فمن المحتمل أن تختار استخدام التخطيط التلقائي في Figma.</p>
<p><img src="/arabic-cs-library/images/kinney/265b7f1c59147a09.webp" alt="عناصر التحكّم في التخطيط التلقائي في Figma"></p>
<p>بالنظر إلى لقطة الشاشة أعلاه، يمكنك رؤية عناصر التحكّم التالية:</p>
<ul>
<li>القدرة على ضبط اتجاه العناصر في التخطيط التلقائي. يمكنك التفكير في هذا كشيء مشابه لـ<code>flex-direction</code> في CSS.</li>
<li>الفراغ بين العناصر. وهذا مشابه لخاصية <code>gap</code> في CSS.</li>
<li>padding الأفقي والرأسي لكل عنصر. وبدون مفاجأة لأحد، هذا مشابه لـ<code>padding</code> في CSS، لكنه يُطبّق على كل العناصر من مكان واحد. ويمكنك أيضًا ضبط padding الفردي باستخدام أيقونة المربّع الصغير الموجودة في أسفل يمين لوحة التحكّم.</li>
<li>في الشبكة الموجودة في المركز، يمكنك ضبط المحاذاة والتوزيع. وهذا مشابه لـ<code>justify-items</code> و<code>align-items</code> في CSS.</li>
</ul>
<p>وهناك أيضًا بعض الإعدادات المتقدّمة المخبّأة في القائمة الصغيرة على يمين لوحة التحكّم.</p>
<p><img src="/arabic-cs-library/images/kinney/889392ba9a5127c5.webp" alt="خيارات متقدّمة للتخطيط التلقائي في Figma"></p>
<h2 id="setting-up-auto-layout-إعداد-تخطيط-auto-layout-التلقائي"><bdi>Setting Up Auto Layout </bdi>(إعداد تخطيط Auto Layout التلقائي)</h2>
<p>لتطبيق التخطيط التلقائي، حدّد إطارًا أو مجموعة كائنات وانقر زر “Auto Layout” في اللوحة اليمنى. ومن هنا يمكنك تعريف خصائص مثل المسافات والمحاذاة والاتجاه (أفقي أو رأسي)، التي تحدّد كيفية تصرّف العناصر داخل الإطار.</p>
<p>والأمر الرائع حقًا في استخدام التخطيط التلقائي هو أنك لم تعد بحاجة إلى تغيير حجم إطاراتك لاستيعاب عناصر جديدة.</p>
<p><img src="/arabic-cs-library/images/kinney/1bb7533163074244.gif" alt="التخطيط التلقائي في Figma ضمن القائمة الجانبية"></p>
<p>وهذا يعمل لأن التحجيم في هذه الحالة يتحكّم فيه قيمة <code>Hug</code> في حجم الإطار. وهي توجّه الإطار ليتكيّف مع حجم العناصر التابعة له.</p>
<p><img src="/arabic-cs-library/images/kinney/0a01de6e4b023ad7.webp" alt="خيار احتواء حجم الإطار في التخطيط التلقائي في Figma"></p>
<p>ويمكنك التحكّم في ذلك باستخدام السهم الصغير بجوار القيمة.</p>
<p><img src="/arabic-cs-library/images/kinney/79f9ce0468a749e9.webp" alt="الحجم الثابت مقابل احتواء المحتوى في التخطيط التلقائي في Figma"></p>
<h2 id="minding-the-gap-مراعاة-الفاصل"><bdi>Minding the Gap </bdi>(مراعاة الفاصل)</h2>
<p>عندما تبني حجم الإطار على أساس العناصر التابعة له، يمكنك تقديم قيمة تمثّل عدد البكسلات التي تريدها بين كل عنصر وآخر. وبالطريقة البديلة، إن أردت استخدام حجم ثابت، فيمكنك ضبط <code>gap</code> على auto. وسيوزّع هذا العناصر بالتساوي على كامل ارتفاع الإطار الأب أو عرضه. ويمكنك التفكير في هذا كاستخدام <code>justify-content: space-between</code> في flexbox عند استخدام CSS.</p>
<blockquote>
<p><strong>اختصار لوحة المفاتيح</strong></p>
<p>يمكنك التبديل بسرعة بين المسافة الثابتة والتلقائية باستخدام <strong>Command+X</strong>.</p>
</blockquote>
<p><img src="/arabic-cs-library/images/kinney/e3bd902daa69d629.webp" alt="ارتفاع ثابت ومسافة تلقائية مع Auto Layout"></p>
<p>الآن يمكنك تغيير حجم الإطار وستوزّع العناصر نفسها بالتساوي. والقدرة على تكيّف الإطارات مع حجم العناصر التابعة لها مع الحفاظ على مسافات متّسقة هما في الأساس من أكثر حالتي الاستخدام شيوعًا للتخطيط التلقائي.</p>
<p><img src="/arabic-cs-library/images/kinney/b5749974152ef13c.gif" alt="تغيير الحجم بحجم ثابت باستخدام التخطيط التلقائي في Figma"></p>
<h2 id="adjusting-the-padding-ضبط-الحشو"><bdi>Adjusting the Padding </bdi>(ضبط الحشو)</h2>
<p>محاولة الإمساك بزوايا الإطار لتغيير حجمه ستُبدّل تغيير الحجم الأفقي و/أو الرأسي من <strong>Hug</strong> إلى <strong>Fixed</strong>. لكن إن أردت النقر لتغيير padding، فيمكنك فعل ذلك أيضًا، لكن يجب أن تكون <em>أكثر دقة قليلًا</em> في المكان الذي تنقر فيه لتسحب.</p>
<p><img src="/arabic-cs-library/images/kinney/e7d71b64cdd69c9e.gif" alt="النقر لتغيير حجم الهامش الداخلي باستخدام التخطيط التلقائي"></p>
<h2 id="accounting-for-strokes-مراعاة-الحدود"><bdi>Accounting for Strokes </bdi>(مراعاة الحدود)</h2>
<p>عند تحديد حجم الكائنات لأجل التخطيط التلقائي، لا تُؤخذ الحدود في الحسبان، فلا تؤثّر في الإطار الأب أو في العناصر المجاورة الأخرى.</p>
<p>وقد لا يكون هذا أفضل أسلوب لتسليم التصاميم للمطوّرين لأنه لا يُظهر كيف تعرض CSS الحدود بدقة.</p>
<p>ولمعالجة ذلك، يمكنك أن تقرّر ما إذا كان ينبغي للحدود أن تشغل مساحة داخل إطار التخطيط التلقائي. ما عليك إلا أن تفتح إعدادات التخطيط المتقدّمة وتستخدم القائمة المنسدلة بجوار <strong>stroke</strong> لتختار بين <strong>included in layout</strong> أو <strong>excluded from layout</strong>.</p>
<p><img src="/arabic-cs-library/images/kinney/3636b91627fbf6ac.gif" alt="استبعاد الحدّ من التخطيط التلقائي"></p>
<h2 id="nesting-auto-layouts-تداخل-تخطيطات-auto-layout"><bdi>Nesting Auto Layouts </bdi>(تداخل تخطيطات Auto Layout)</h2>
<p>تساعد تخطيطات Auto Layout المتداخلة في Figma المصمّمين على إنشاء تخطيطات تتكيّف بسلاسة مع أحجام المحتوى والأجهزة المختلفة. وبتداخل إطارات Auto Layout داخل بعضها، يستطيع المصمّمون الدمج بين مزايا Auto Layout وتصاميم معقّدة، فيصنعون تخطيطات تتكيّف بسهولة مع المحتوى المتغيّر.</p>
<h3 id="selling-points-of-nested-auto-layouts-مزايا-تخطيطات-auto-layout-المتداخلة"><bdi>Selling Points of Nested Auto Layouts </bdi>(مزايا تخطيطات Auto Layout المتداخلة)</h3>
<ol>
<li><strong>التصميم المتجاوب:</strong> تُعدّل تخطيطات Auto Layout المتداخلة عناصر التصميم تلقائيًا لتلائم أحجام الشاشات المختلفة، وهذا أمر بالغ الأهمية للتصاميم المتجاوبة.</li>
<li><strong>مرونة المحتوى:</strong> مثالية للتصاميم ذات احتياجات المحتوى المتغيّرة، مثل القوائم الديناميكية أو المحتوى الذي ينشئه المستخدم، دون حاجة إلى ضبط يدوي.</li>
<li><strong>تصميم منظّم:</strong> تُبقي تخطيطات Auto Layout المتداخلة طبقات Figma مرتّبة ومنظّمة، ما يُبسّط إدارة التصاميم المعقّدة.</li>
</ol>
<h3 id="some-pro-tips-for-working-with-nested-auto-layouts-نصائح-احترافية-للعمل-مع-تخطيطات-auto-layout-المتداخلة"><bdi>Some Pro-Tips for Working with Nested Auto Layouts </bdi>(نصائح احترافية للعمل مع تخطيطات Auto Layout المتداخلة)</h3>
<ul>
<li><strong>تعلّم ميزات Auto Layout:</strong> افهم كيف تؤثّر خصائص مثل المسافات وـ padding في تصميم التخطيط، خصوصًا عند تداخل التخطيطات.</li>
<li><strong>خطّط لتصميمك:</strong> ارسم بنية مكوّناتك قبل تداخل التخطيطات لتضمن ارتباط العناصر بشكل صحيح وتكيّفها حسب الحاجة.</li>
<li><strong>استفد من Variants:</strong> اقتران Variants بتخطيطات Auto Layout المتداخلة يعزّز مرونة المكوّنات وقابلية إعادة استخدامها، ويوسّع إمكانات التصميم.</li>
</ul>
<h3 id="practical-applications-تطبيقات-عملية"><bdi>Practical Applications </bdi>(تطبيقات عملية)</h3>
<ul>
<li><strong>النماذج والقوائم:</strong> مثالية لإنشاء نماذج وقوائم تتكيّف مع أطوال المحتوى المتفاوتة أو الإضافات.</li>
<li><strong>قوائم تنقّل متجاوبة:</strong> اصنع قوائم تنقّل تتكيّف مع أحجام الشاشات المختلفة، فتُظهر عناصر أكثر على الشاشات الأكبر وتبسّط على الأجهزة الأصغر.</li>
<li><strong>البطاقات والبلاطات:</strong> صمّم مكوّنات بطاقات أو بلاطات يتغيّر حجمها حسب المحتوى، مع الحفاظ على مسافات وحشو متّسقين.</li>
</ul>
`,s={book:t,chapter:o,chapterTitle:n,slug:i,title:e,headings:a,html:d};export{t as book,o as chapter,n as chapterTitle,s as default,a as headings,d as html,i as slug,e as title};
