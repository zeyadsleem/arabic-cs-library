const o="kinney",t="storybook",i="بناء أنظمة التصميم في Storybook",r="visual-tests",a="الاختبارات البصرية",c=[{depth:2,id:"setting-up-chromatic-إعداد-chromatic",text:"Setting up Chromatic (إعداد Chromatic)"},{depth:2,id:"adding-chromatic-to-storybook-إضافة-أداة-chromatic-إلى-مشروع-ستوري-بوك-الخاص-بك",text:"Adding Chromatic to Storybook (إضافة أداة Chromatic إلى مشروع ستوري بوك الخاص بك)"}],n=`<p><a href="https://www.chromatic.com/">Chromatic</a> أداة برمجية قائمة على السحابة أنشأها مشرفو Storybook، وهي تُؤتمت الاختبار البصري لمكوّنات واجهة المستخدم وتطبيقات الويب. وبما أنها من صنع مشرفي Storybook، فيمكنك أن تتصوّر أنها تتكامل مع Storybook بسلاسة وتتيح لك التقاط لقطات لكل قصة ومقارنتها عبر إيداعات مختلفة لرصد التغييرات البصرية.</p>
<p>فيما يلي استعراض لأهمّ المزايا:</p>
<ul>
<li><strong>مراجعة الواجهة والتعاون</strong>: يوفّر Chromatic مكانًا يجتمع فيه المطوّرون والمصمّمون وأصحاب المصلحة لمراجعة تغييرات الواجهة بصريًّا. وهو يسمح بالتعليقات والنقاشات مباشرةً على اللقطات البصرية، ما يجعل التعاون واعتماد التغييرات أمرًا سهلًا.</li>
<li><strong>اختبار الانحدار البصري</strong>: يساعد Chromatic في التقاط صور مكوّناتك في حالات مختلفة ومقارنتها عبر الوقت لرصد الفروق البصرية. وهذا يمكّن الفرق من رصد الأخطاء البصرية وإصلاحها قبل أن تؤثّر على المنتج النهائي.</li>
<li><strong>الاستضافة السحابية لـ Storybook</strong>: مع Chromatic يمكنك استضافة Storybook ومشاركته عبر الإنترنت دون عناء. وتتيح هذه الميزة للفرق وأصحاب المصلحة الوصول إلى مكوّنات الواجهة والتفاعل معها بسهولة دون الحاجة إلى إعداد تطوير محليّ معقّد.</li>
<li><strong>توثيق المكوّنات واستكشافها</strong>: إضافةً إلى الاختبار البصري، يعمل Chromatic كمنصّة يستطيع عليها أعضاء الفريق توثيق مكوّنات الواجهة في مشاريعهم واستكشافها وفهمها. وهذا يعزّز إمكانية اكتشاف المكوّنات وإعادة استخدامها، بما يخدم نجاح المشروع.</li>
</ul>
<h2 id="setting-up-chromatic-إعداد-chromatic"><bdi>Setting up Chromatic </bdi>(إعداد Chromatic)</h2>
<p>ستحتاج إلى إنشاء حساب إن لم يكن لديك واحد بالفعل. والخبر الجيّد أن ذلك سهل بما يكفي إذ يمكنك ببساطة استخدام حساب <a href="https://github.com/">Github</a> لديك للمصادقة.</p>
<p>بمجرد دخولك، يمكنك اختيار مشروع قائم أو إنشاء مشروع جديد.</p>
<p><img src="/arabic-cs-library/images/kinney/2048221e8fce5915.webp" alt="إضافة مشروع قائم أو إنشاء مشروع جديد في Chromatic"></p>
<p>في حال كنت تنشئ مشروعًا جديدًا، سيُسأل عن نوع المشروع الذي تريد دمجه. وفي حالتنا، سيكون هذا هو Storybook.</p>
<p>بعد ذلك ستحصل على مفتاح مشروع فريد تستخدمه لربط Storybook لديك بهذا المشروع الجديد في Chromatic.</p>
<p><img src="/arabic-cs-library/images/kinney/2328525ebd906a3d.webp" alt="إعداد مشروع في Chromatic"></p>
<p>في مشروعك، شغّل الأمر المتضمَّن: <code>npx chromatic --project-token=</code> مع رمز المشروع (token) لديك. وتتولّى واجهة Chromatic الطرفية الباقي، وسترى مكوّنك وقصصك في الملخّص.</p>
<p><img src="/arabic-cs-library/images/kinney/7f87e8b93325122c.webp" alt="رسالة نجاح Chromatic عند نشر Storybook الأول لديك"></p>
<p>والآن، بطبيعة الحال، يبدأ السحر الحقيقي حين نريد رؤية ما تغيّر. ولذلك ستحتاج إلى إجراء نوع من التغيير. وأيّ نوع من التغيير له أثر بصري على المكوّن يكفي.</p>
<p>بمجرد أن تُجري ذلك التغيير، ادفع تغييراتك بالطريقة نفسها التي استخدمتها سابقًا، وسيُشغّل Chromatic مجموعة من اختبارات الانحدار البصري ليرى ما تغيّر.</p>
<p><img src="/arabic-cs-library/images/kinney/3d0dc7f8e08681e0.webp" alt="ملخّص Chromatic لتغييرات مكوّناتك"></p>
<p>يمكنك مراجعة التغييرات لتحديد ما إذا كانت مقصودة أم لا.</p>
<p><img src="/arabic-cs-library/images/kinney/be2d286b387edfdc.webp" alt="واجهة مراجعة الانحدار البصري في Chromatic"></p>
<p>Chromatic أداة رائعة تستطيع أن تساعد الفرق فعلًا على تطوير عملية بناء واجهاتهم، والعمل معًا بشكل أفضل، والمحافظة على مظهر تطبيقاتهم. وهي تجعل الاختبار البصري أسهل وتوفّر مكانًا لملاحظات الانتقادات على الواجهات، بحيث تستطيع الفرق إنشاء واجهات مستخدم متميّزة بسهولة.</p>
<h2 id="adding-chromatic-to-storybook-إضافة-أداة-chromatic-إلى-مشروع-ستوري-بوك-الخاص-بك"><bdi>Adding Chromatic to Storybook </bdi>(إضافة أداة Chromatic إلى مشروع ستوري بوك الخاص بك)</h2>
<p>يمكنك أيضًا جلب Chromatic إلى Storybook باستخدام إضافة. وعادةً ما تكون مثبّتة مسبقًا مع التثبيتات الجديدة لـ Storybook، لكنني سأُدرج الأمر هنا احتياطًا.</p>
<pre><code class="language-bash">npx storybook@latest add @chromatic-com/storybook
</code></pre>
<p>بمجرد تثبيتها (أو، إن كانت مثبّتة بالفعل)، نكون مستعدّين لتفعيل اختبارات الانحدار البصري الخاصة بـ Chromatic من داخل Storybook.</p>
<p><img src="/arabic-cs-library/images/kinney/d008c91139de2425.webp" alt="تفعيل visual tests (الاختبارات البصرية) في Storybook"></p>
<p>بمجرد أن تتّبع الخطوات، ستتمكّن من رؤية مكوّنك في Chromatic، وسيُظهر لك ما إذا كان مكوّنك يعاني من أيّ انحدار بصري مقارنةً بالنسخة المعتمدة سابقًا.</p>
<p>إن لم يكن هناك تغييرات، سترى ذلك منعكسًا في Chromatic.</p>
<p><img src="/arabic-cs-library/images/kinney/4a8a79c63e6c0d87.webp" alt="انحدار بصري دون تغييرات"></p>
<p>وبالمثل، إن وُجدت تغييرات، فلن ترى فحسب في القصة، بل ستتمكّن أيضًا من قبول التغييرات إن كانت <em>مقصودة</em>.</p>
<p><img src="/arabic-cs-library/images/kinney/20194c3466256f63.webp" alt="انحدار بصري من Chromatic داخل Storybook"></p>
`,p={book:o,chapter:t,chapterTitle:i,slug:r,title:a,headings:c,html:n};export{o as book,t as chapter,i as chapterTitle,p as default,c as headings,n as html,r as slug,a as title};
