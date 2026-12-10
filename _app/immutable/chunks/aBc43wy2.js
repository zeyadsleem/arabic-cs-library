const t="kinney",i="aws",e="نشر تطبيقات الويب على AWS",o="what-is-s3",n="ما هو S3؟",s=[{depth:2,id:"why-this-matters-لماذا-يهم-هذا",text:"Why this matters (لماذا يهمّ هذا)"},{depth:2,id:"builds-on-يبنى-على",text:"Builds on (يُبنى على)"},{depth:2,id:"object-storage-not-a-file-system-تخزين-الكائنات-لا-نظام-ملفات",text:"Object storage, not a file system (تخزين الكائنات، لا نظام ملفات)"},{depth:2,id:"why-s3-لماذا-نحتاج-s3-أصلا",text:"Why S3? (لماذا نحتاج S3 أصلًا)"},{depth:2,id:"buckets-the-top-level-container-الحاويات-الحاوية-العليا",text:"Buckets: the top-level container (الحاويات: الحاوية العليا)"},{depth:2,id:"objects-your-files-in-the-cloud-الكائنات-ملفاتك-في-السحابة",text:"Objects: your files in the cloud (الكائنات: ملفاتك في السحابة)"},{depth:2,id:"a-quick-look-at-s3-from-the-cli-نظرة-سريعة-على-s3-من-سطر-الأوامر",text:"A quick look at S3 from the CLI (نظرة سريعة على S3 من سطر الأوامر)"},{depth:2,id:"how-s3-fits-into-the-bigger-picture-كيف-يندرج-s3-في-الصورة-الأكبر",text:"How S3 fits into the bigger picture (كيف يندرج S3 في الصورة الأكبر)"},{depth:2,id:"verification-التحقق",text:"Verification (التحقّق)"},{depth:2,id:"common-failure-modes-أنماط-الفشل-الشائعة",text:"Common failure modes (أنماط الفشل الشائعة)"}],c=`<p>لقد ظللت ترفع مخرجات البناء إلى Vercel أو Netlify سنوات. تشغّل <code>npm run build</code>، فيُخرج الإطار مجلد <code>build/</code> أو <code>dist/</code>، ومنصّتك المفضّلة ترفع تلك الملفات إلى مكان ما. وهذا «المكان» الغامض هو ما نتحدث عنه الآن. على AWS، المكان الذي تعيش فيه تلك الملفات هو <strong>Amazon S3</strong> — خدمة التخزين البسيطة (Simple Storage Service).</p>
<p>إن أردت النسخة المرجعية الرسمية لتعريف الخدمة من AWS أثناء القراءة، فإن <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html">دليل مستخدم Amazon S3</a> هو المرجع المعتمد.</p>
<p>S3 هو أساس كل ما ستبنيه في هذه الدورة تقريبًا. فقبل أن تضع <strong>CDN (شبكة توصيل المحتوى)</strong> أمام موقعك، وقبل أن تربط نطاقًا مخصّصًا، وقبل أن تؤتمت النشر باستخدام GitHub Actions — تحتاج إلى مكان تضع فيه ملفاتك. وS3 هو ذلك المكان.</p>
<h2 id="why-this-matters-لماذا-يهم-هذا"><bdi>Why this matters </bdi>(لماذا يهمّ هذا)</h2>
<p>إذا فهمت S3 فهمًا صحيحًا، كفّت بقية <strong>static hosting stack (مكدّس الاستضافة الثابتة)</strong> عن أن تبدو سحرًا. يصبح CloudFront «<strong>cache (ذاكرة تخزين مؤقت)</strong> أمام bucket»، وتصبح Route 53 «نظام DNS يشير إلى تلك الذاكرة»، ويصبح النشر «استبدال objects بشكل متوقّع». أما إذا أسأت فهم S3، فستبدو كل خدمة لاحقة اعتباطية.</p>
<h2 id="builds-on-يبنى-على"><bdi>Builds on </bdi>(يُبنى على)</h2>
<p>يبني هذا الدرس على نموذج النشر الذي تعرفه بالفعل من Vercel وNetlify: أصول الواجهة الأمامية ملفات ثابتة تولّدها خطوة بناء وتُرفع إلى مكان دائم. والجديد أن AWS تكشف طبقة التخزين مباشرة بدلًا من إخفائها خلف تجريد منصّة.</p>
<p><img src="/arabic-cs-library/images/kinney/b8cc7f6d247ac79a.svg" alt="مخطط يوضح حاوية S3 تحتوي مفاتيح كائنات مسطّحة ببادئات افتراضية، وكيف يقع S3 تحت CloudFront وACM وRoute 53 في حزمة الواجهة الأمامية."></p>
<h2 id="object-storage-not-a-file-system-تخزين-الكائنات-لا-نظام-ملفات"><bdi>Object storage, not a file system </bdi>(تخزين الكائنات، لا نظام ملفات)</h2>
<p>S3 هو <strong>object storage (تخزين الكائنات)</strong>. وهذا التمييز مهم. فنظام الملفات التقليدي (حاسوبك المحمول، أو خادم FTP) ينظّم البيانات في مجلدات ومجلدات فرعية. أما S3 فلا يملك مجلدات. لديه <strong>buckets (حاويات)</strong> و<strong>objects (كائنات)</strong>، والعلاقة بينها أكثر تسطّحًا مما قد تتوقع.</p>
<blockquote>
<p><strong>Object storage in plain English (تخزين الكائنات بلغة بسيطة)</strong></p>
<p><strong>object storage</strong> يخزّن البيانات ككائنات كاملة داخل حاوية. ولكل كائن ثلاثة أجزاء: <strong>key (مفتاح)</strong>، والبيانات نفسها، و<strong>metadata (بيانات وصفية)</strong> عن تلك البيانات.</p>
<p><strong>أوجه الاختلاف:</strong> يمنحك نظام الملفات التقليدي مجلدات ومسارات متداخلة وملفات يمكنك تعديلها في مكانها. أما تخزين الكائنات فيمنحك مجموعة مسطّحة من الكائنات تُعنون بالمفتاح. وإذا «نقلت» شيئًا أو «أعدت تسميته»، فأنت عادةً تنسخ الكائن إلى مفتاح جديد وتحذف القديم.</p>
<p><strong>المزايا:</strong> يتوسّع بشكل مذهل، وهو متين، ورخيص للأصول الثابتة، ويسهل تقديمه عبر HTTP.</p>
<p><strong>العيوب:</strong> ليس مناسبًا جدًا لأحمال العمل التي تحتاج كتابات عشوائية منخفضة الكمون، أو سلوك نظام ملفات مشترك، أو الكثير من التحديثات الصغيرة في المكان. وإذا تعاملت مع S3 كأنه قرص صلب بعيد، فسيجعلك في النهاية تندم على خياراتك في الحياة.</p>
</blockquote>
<p><strong>bucket (حاوية)</strong> وعاء. فكّر فيها كمساحة أسماء عليا لمجموعة ملفات. وكل اسم bucket فريد عالميًا عبر جميع حسابات AWS — لا حسابك فقط، بل كل حساب AWS في العالم. فإذا أنشأ شخص في حساب آخر bucket باسم <code>my-app</code>، فلا يمكنك استخدام ذلك الاسم. ولهذا ترى أسماء buckets مثل <code>my-frontend-app-assets</code> أو <code>acme-corp-production-static</code> بدلًا من أسماء قصيرة عامة.</p>
<p><strong>object (كائن)</strong> ملف مخزّن داخل bucket. لكن S3 لا يفكّر في الكائنات من حيث مسارات الملفات كما يفعل نظام تشغيلك. فلكل object <strong>key</strong>، وهو سلسلة تعرّفه تعريفًا فريدًا داخل bucket. فالمفتاح <code>images/logo.png</code> ليس ملفًا داخل مجلد <code>images</code> — بل سلسلة واحدة تصادف أنها تحتوي شرطة مائلة. ويتعامل S3 مع المفتاح كله كمعرّف مسطّح واحد.</p>
<p>والمسألة تهمّ لأن لوحة تحكم AWS، حين تنظر إلى S3، تعرض عليك ما يشبه بنية المجلدات. ترى مجلد <code>images/</code> بداخله <code>logo.png</code>. وهذا تسهيل — فلوحة التحكم تحلّل الشّرطات المائلة في المفتاح وتعرضها كمجلدات. لكن في العمق لا يوجد مجلد. لا يوجد سوى كائن مفتاحه <code>images/logo.png</code>.</p>
<blockquote>
<p><strong>نصيحة</strong></p>
<p>تُسمّى الشّرطات المائلة في مفاتيح S3 <strong>key prefixes (بادئات المفاتيح)</strong>، وهي تعمل كمجلدات افتراضية. يمكنك سرد كل الكائنات التي لها بادئة معيّنة، ما يجعلها مفيدة في تنظيم الملفات. فقط تذكّر: إنها ليست مجلدات حقيقية.</p>
</blockquote>
<h2 id="why-s3-لماذا-نحتاج-s3-أصلا"><bdi>Why S3? </bdi>(لماذا نحتاج S3 أصلًا)</h2>
<p>إن كنت معتادًا على النشر على Vercel، فقد تتساءل لماذا تتكبّد عناء S3 أصلًا. إليك النسخة المختصرة: S3 يمنحك تحكّمًا مباشرًا في مكان ملفاتك، وكيفية تقديمها، وتكلفتها.</p>
<p>حين تنشر على Vercel، تنتهي مخرجات بنائك على بنيتهم التحتية — وهي غالبًا مدعومة في العمق بـ S3 أو بشيء شبيه جدًا. والفرق أن Vercel تدير كل شيء نيابة عنك: التخزين، وشبكة CDN، وشهادة SSL، ونظام DNS. هذه الراحة حقيقية وقيمة. لكنها تعني أيضًا أنك محبوس في تسعيرهم وخيارات تهيئتهم ونموذج نشرهم.</p>
<p>مع S3، تملك طبقة التخزين. أنت تقرّر في أي <strong>region (منطقة)</strong> تُخزَّن ملفاتك (ونعم، هذا مهم — سنستخدم <code>us-east-1</code> طوال هذه الدورة). وأنت تقرّر من يمكنه الوصول إلى الملفات. وأنت تقرّر كم تبقى النسخ القديمة. وأنت تقرّر التكلفة، لأن تسعير S3 شفّاف ودقيق: تدفع مقابل التخزين الذي تستخدمه والطلبات التي تجريها، لا شيء أكثر.</p>
<p>وبالنسبة لتطبيق واجهة أمامية نموذجي — بناء React أو Next.js فيه HTML وCSS وJavaScript وبعض الصور — تكلفة التخزين ضئيلة. نتحدث عن بنسات في الشهر. والقيمة الحقيقية هي فهم الطبقة التي تبني عليها كل خدمة AWS أخرى في هذه الدورة.</p>
<h2 id="buckets-the-top-level-container-الحاويات-الحاوية-العليا"><bdi>Buckets: the top-level container </bdi>(الحاويات: الحاوية العليا)</h2>
<p>كل عملية في S3 تبدأ بـ bucket. وإليك الأمور التي تستحق المعرفة مسبقًا:</p>
<p><strong>أسماء فريدة عالميًا.</strong> لا يمكنك إنشاء bucket بالاسم نفسه لـ bucket أخرى في أي حساب AWS. ويجب أن تكون أسماء buckets بين 3 و63 حرفًا، بحروف صغيرة، ويمكن أن تتضمّن شرطات. لا شرطات سفلية، ولا أحرف كبيرة، ولا مسافات.</p>
<p><strong>region-specific.</strong> رغم أن أسماء buckets فريدة عالميًا، فكل bucket موجود في region محدّدة. وحين تنشئ bucket في <code>us-east-1</code>، تُخزَّن objects في تلك bucket في مراكز بيانات في شمال فرجينيا. ويؤثر هذا في الكمون (فالمستخدمون الأقرب إلى المنطقة يحصلون على استجابات أسرع)، ولهذا ستضع CloudFront أمام حاويتك في النهاية — لكن ذلك يأتي لاحقًا.</p>
<p><strong>حساب واحد، buckets كثيرة.</strong> افتراضيًا، تسمح AWS بما يصل إلى 10,000 S3 bucket للأغراض العامة لكل حساب — وهو حدّ رُفع من 100 في أواخر 2023. ويمكنك طلب زيادة إضافية عبر Service Quotas إن احتجت. وفي هذه الدورة، سنستخدم bucket واحدة لأصولنا الثابتة: <code>my-frontend-app-assets</code>.</p>
<h2 id="objects-your-files-in-the-cloud-الكائنات-ملفاتك-في-السحابة"><bdi>Objects: your files in the cloud </bdi>(الكائنات: ملفاتك في السحابة)</h2>
<p>حين ترفع ملفًا إلى S3، فأنت تنشئ object. ويتكوّن كل كائن من ثلاثة أشياء:</p>
<ol>
<li><strong>key</strong> — المعرّف الفريد داخل bucket (مثل <code>index.html</code> أو <code>assets/main.js</code>)</li>
<li><strong>data</strong> — محتويات الملف الفعلية</li>
<li><strong>metadata</strong> — معلومات عن object، مثل نوع المحتوى وحجمه وتاريخ آخر تعديل</li>
</ol>
<p>الحد الأقصى لحجم object هو 5 تيرابايت، لكنك في أصول الواجهة الأمامية تتعامل مع ملفات بالكيلوبايتات أو ببضعة ميغابايتات. والجزء المثير هو البيانات الوصفية: يخزّن S3 <strong>content type (نوع المحتوى)</strong> إلى جانب كل object، وهو ما يحدّد كيفية تعامل المتصفحات مع الملف. فإن رفعت ملف JavaScript دون ضبط نوع المحتوى على <code>application/javascript</code>، فقد يرفض المتصفح تنفيذه. وسنتناول هذا أكثر حين نتحدث عن رفع الملفات.</p>
<h2 id="a-quick-look-at-s3-from-the-cli-نظرة-سريعة-على-s3-من-سطر-الأوامر"><bdi>A quick look at S3 from the CLI </bdi>(نظرة سريعة على S3 من سطر الأوامر)</h2>
<p>أعددت AWS CLI في <a href="https://stevekinney.com/courses/aws/setting-up-the-aws-cli">إعداد AWS CLI</a>. فلنستخدمه لرؤية S3 أثناء العمل. اسرد buckets الحالية:</p>
<pre><code class="language-bash">aws s3 <span class="hljs-built_in">ls</span> \\
  --region us-east-1
</code></pre>
<p>إن كان هذا حسابًا جديدًا، فسترى قائمة فارغة. وفي لوحة التحكم، تعرض صفحة S3 الرئيسية الشيء نفسه — لا buckets بعد.</p>
<p><img src="/arabic-cs-library/images/kinney/c7d782fe34c31ee6.webp" alt="لوحة تحكم S3 تعرض قائمة حاويات فارغة مع دعوة للبدء (Get Started) قبل إنشاء أي حاوية."></p>
<p>هذا متوقع — سننشئ أول bucket لنا في الدرس التالي. والمقصود أن أوامر <code>s3</code> مواطن من الدرجة الأولى في AWS CLI، وستستخدمها باستمرار طوال هذه الدورة.</p>
<p>يمكنك أيضًا استخدام أوامر <code>s3api</code> الأدنى مستوى لتحكّم أدق:</p>
<pre><code class="language-bash">aws s3api list-buckets \\
  --region us-east-1 \\
  --output json
</code></pre>
<p>أوامر <code>s3</code> هي تسهيلات عالية المستوى (مثل <code>cp</code> و<code>sync</code> و<code>ls</code>). أما أوامر <code>s3api</code> فتُقابل مباشرة واجهة S3 البرمجية وتمنحك الوصول إلى كل شيء. وستستخدم الاثنين.</p>
<h2 id="how-s3-fits-into-the-bigger-picture-كيف-يندرج-s3-في-الصورة-الأكبر"><bdi>How S3 fits into the bigger picture </bdi>(كيف يندرج S3 في الصورة الأكبر)</h2>
<p>إليك موقع S3 في البنية التي ستبنيها عبر هذه الدورة:</p>
<ol>
<li><strong>S3</strong> يحمل ملفاتك الثابتة (هذه الوحدة)</li>
<li><strong>CloudFront</strong> يقف أمام S3 ويقدّم تلك الملفات من مواقع حافة حول العالم</li>
<li><strong>ACM</strong> يوفّر شهادة SSL حتى يُحمَّل موقعك عبر HTTPS على نطاقك</li>
<li><strong>Route 53</strong> يوجّه نطاقك المخصّص إلى CloudFront</li>
</ol>
<p>S3 هو قاع المكدّس. كل شيء آخر يُبنى فوقه. وسياسة bucket التي تكتبها في هذه الوحدة ستُستخدم حين تعدّ CloudFront. وregion التي تختارها هنا تؤثر في المكان الذي يجب أن تُوفَّر فيه شهادتك. وقد وجدت أن فهم S3 جيدًا يجعل كل وحدة لاحقة أسهل <em>بشكل ملحوظ</em>.</p>
<h2 id="verification-التحقق"><bdi>Verification </bdi>(التحقّق)</h2>
<ul>
<li>يمكنك شرح الفرق بين bucket وobject دون استخدام كلمة «مجلد».</li>
<li>يمكنك الإشارة إلى ناتج بناء مثل <code>index.html</code> أو <code>app.js</code> ووصفه بأنه S3 object له key، لا ملفًا في نظام ملفات تقليدي.</li>
<li>يمكنك تشغيل <code>aws s3 ls</code> أو <code>aws s3api list-buckets</code> وفهم أي الأمرين هو الغلاف التسهيلي الأعلى مستوى.</li>
</ul>
<h2 id="common-failure-modes-أنماط-الفشل-الشائعة"><bdi>Common failure modes </bdi>(أنماط الفشل الشائعة)</h2>
<ul>
<li><strong>التعامل مع S3 كأنه نظام ملفات عادي:</strong> هذا النموذج الذهني يقودك مباشرة إلى الارتباك بشأن «المجلدات» ومفاتيح الكائنات وسياسات الحاويات.</li>
<li><strong>اختيار اسم bucket عابر بسرعة كبيرة:</strong> أسماء buckets عالمية وفعليًا دائمة في بنيتك بمجرد أن تبدأ خدمات أخرى بالاعتماد عليها.</li>
<li><strong>افتراض أن الرفع يساوي الوصول العام:</strong> S3 يخزّن الملفات. لكنه لا يحوّلها تلقائيًا إلى موقع ويب أو أصل عام.</li>
</ul>
<blockquote>
<p><strong>تحذير</strong></p>
<p>لا يمكن تغيير أسماء S3 buckets بعد إنشائها. فإن أنشأت bucket باسم لا يعجبك، فخيارك الوحيد إنشاء bucket جديدة، ونسخ كل شيء إليها، وحذف القديمة. اختر اسم bucket بعناية.</p>
</blockquote>
<p>التالي: ستنشئ أول S3 bucket لديك، وتهيّئ إعداداتها، وتفهم إعدادات الأمان الافتراضية التي تطبّقها AWS على كل حاوية جديدة. وقد تغيّرت هذه الإعدادات الافتراضية تغيّرًا كبيرًا على مرّ السنين — فمنذ أبريل 2023، أصبح لكل bucket جديدة <strong>public access block (حجب الوصول العام)</strong> ممكّنًا، و<strong>ACLs (قوائم التحكم في الوصول)</strong> معطّلة افتراضيًا. وهذا جيد للأمان، لكنه يعني أنك تحتاج إلى فهم ما يجب تغييره (وما لا يجب تغييره) عندما تريد استضافة موقع ويب عام.</p>
`,r={book:t,chapter:"aws",chapterTitle:e,slug:o,title:n,headings:s,html:c};export{t as book,i as chapter,e as chapterTitle,r as default,s as headings,c as html,o as slug,n as title};
