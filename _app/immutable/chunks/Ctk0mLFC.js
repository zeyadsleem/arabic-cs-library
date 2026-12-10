const t="kinney",r="aws",o="نشر تطبيقات الويب على AWS",e="full-static-pipeline",n="خط أنابيب الموقع الثابت الكامل",i=[{depth:2,id:"why-this-matters-لماذا-يهم-هذا",text:"Why this matters (لماذا يهم هذا)"},{depth:2,id:"builds-on-يبني-على",text:"Builds on (يبني على)"},{depth:2,id:"the-architecture-المعمارية",text:"The architecture (المعمارية)"},{depth:2,id:"the-order-of-operations-ترتيب-العمليات",text:"The order of operations (ترتيب العمليات)"},{depth:3,id:"create-the-s3-bucket-إنشاء-حاوية-s3",text:"Create the S3 bucket (إنشاء حاوية S3)"},{depth:3,id:"create-the-cloudfront-distribution-with-oac-إنشاء-توزيع-cloudfront-مع-التحكم-في-الوصول-إلى-الأصل-oac",text:"Create the CloudFront distribution with OAC (إنشاء توزيع CloudFront مع التحكم في الوصول إلى الأصل OAC)"},{depth:2,id:"why-this-order-لماذا-هذا-الترتيب",text:"Why this order (لماذا هذا الترتيب)"},{depth:2,id:"the-iam-permissions-that-make-it-work-صلاحيات-iam-التي-تجعله-يعمل",text:"The IAM permissions that make it work (صلاحيات IAM التي تجعله يعمل)"},{depth:2,id:"what-each-service-is-doing-at-runtime-ما-تفعله-كل-خدمة-وقت-التشغيل",text:"What each service is doing at runtime (ما تفعله كل خدمة وقت التشغيل)"},{depth:2,id:"the-deployment-workflow-سير-عمل-النشر",text:"The deployment workflow (سير عمل النشر)"},{depth:2,id:"verification-التحقق",text:"Verification (التحقق)"},{depth:2,id:"common-failure-modes-أنماط-الفشل-الشائعة",text:"Common failure modes (أنماط الفشل الشائعة)"},{depth:2,id:"beyond-this-course-continuous-deployment-ما-بعد-هذه-الدورة-النشر-المستمر",text:"Beyond this course: continuous deployment (ما بعد هذه الدورة: النشر المستمر)"}],s=`<p>تخيّل شخصًا يفتح رابطًا إلى موقعك ليتحقّق مما إذا كانت معدات التخييم الربيعية الجديدة متاحة بعد. لا يهمّه أن متجرك في الحقيقة <strong>bucket (حاوية)</strong> S3 خاصة خلف CloudFront. ما يهمّه أن الصفحة تُحمَّل بسرعة، وتستخدم HTTPS، ولا تنهار عندما يُحدّث مسارًا عميقًا. وتلك السباكة غير المرئية هي خط الأنابيب الذي تبنيه الآن.</p>
<p>لقد أمضيت قوس الاستضافة الثابتة المبكّر في تعلّم خدمات AWS الفردية. تستطيع إنشاء bucket S3، وضبط <strong>distribution (توزيع)</strong> CloudFront، وتقييده بـ <strong>origin access control (التحكم في الوصول إلى الأصل)</strong>. وكل قطعة تعمل بمفردها. لكن القيمة في كيفية تركيبها: يصل الطلب إلى CloudFront، فيقدّم CloudFront محتوى مخزّنًا مؤقتًا من S3 عبر HTTPS، ويكلّف الأمر كله بنسات. هذا هو خط الأنابيب. ويرسم هذا الدرس المعمارية من طرف إلى طرف ويشرح ترتيب العمليات: ما تنشئه أولًا، وما يعتمد على ما، ولماذا.</p>
<p>وإن أردت كتل البناء المعتمدة من AWS مفتوحة إلى جانب هذا الدرس، فأبقِ <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/HostingWebsiteOnS3Setup.html">درس موقع S3 الثابت</a> و<a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html">دليل OAC في CloudFront</a> قريبين.</p>
<h2 id="why-this-matters-لماذا-يهم-هذا"><bdi>Why this matters </bdi>(لماذا يهم هذا)</h2>
<p>هذه أول لحظة تتوقّف فيها الدورة عن كونها «حفنة من خدمات AWS صرت تعرفها معرفة غامضة» وتصبح «نشرًا يمكنك شحنه فعلًا». فإن فهمت هذا التدفق، فلكل وحدة لاحقة مكان تتعلّق به. فـ Lambda يضيف حوسبة إلى الواجهة الأمامية نفسها. وAPI Gateway يضيف حافة HTTP إلى النطاق نفسه. وDynamoDB يضيف حالة إلى التطبيق نفسه. فهذا هو العمود الفقري.</p>
<h2 id="builds-on-يبني-على"><bdi>Builds on </bdi>(يبني على)</h2>
<ul>
<li><a href="https://stevekinney.com/courses/aws/creating-and-configuring-a-bucket">إنشاء حاوية S3 وإعدادها</a></li>
<li><a href="https://stevekinney.com/courses/aws/creating-a-cloudfront-distribution">إنشاء توزيع CloudFront</a></li>
<li><a href="https://stevekinney.com/courses/aws/origin-access-control-for-s3">التحكم في الوصول إلى الأصل في S3</a></li>
<li><a href="https://stevekinney.com/courses/aws/cache-behaviors-and-invalidations">سلوكات التخزين المؤقت والإبطال</a></li>
</ul>
<h2 id="the-architecture-المعمارية"><bdi>The architecture </bdi>(المعمارية)</h2>
<p>هذا شكل خط الأنابيب الأساسي:</p>
<pre><code>flowchart LR
    Browser[&quot;Browser&quot;] --&gt; CloudFront[&quot;CloudFront distribution&lt;br/&gt;HTTPS, cache, SPA fallback&lt;br/&gt;*.cloudfront.net&quot;]
    CloudFront --&gt;|cache miss| S3[&quot;Private S3 bucket&lt;br/&gt;static assets&quot;]
</code></pre>
<ol>
<li><strong>CloudFront</strong> ينهي HTTPS باستخدام شهادته الافتراضية، ويفحص <strong>edge cache (ذاكرة الحافة المؤقتة)</strong>، وعند غياب الملف (miss) يجلب من S3 باستخدام الـ origin access control.</li>
<li><strong>S3</strong> يخزّن الملفات الثابتة في bucket خاصة. ولا يقرأ منها إلا CloudFront.</li>
</ol>
<p>خدمتان، ومسؤوليتان محدّدتان بوضوح. بلا خوادم. بلا buckets. بلا موازنات حمل. وأنا أحبّ فعلًا مدى بساطة ما ينتهي إليه الأمر.</p>
<p>وإن كان لديك نطاق مخصّص، فيمكنك اختياريًا إضافة Route 53 وACM إلى خط الأنابيب. ويُغطّى ذلك في قسم <a href="https://stevekinney.com/courses/aws/dns-for-frontend-engineers">النطاقات المخصّصة وDNS والشهادات</a> في نهاية الدورة. والمعمارية الموسّعة تبدو هكذا:</p>
<pre><code>flowchart LR
    Browser[&quot;Browser&quot;] --&gt; Route53[&quot;Route 53 alias record&lt;br/&gt;example.com&quot;]
    Route53 --&gt; CloudFront[&quot;CloudFront distribution&lt;br/&gt;HTTPS, cache, SPA fallback&quot;]
    CloudFront --&gt;|cache miss| S3[&quot;Private S3 bucket&lt;br/&gt;static assets&quot;]
    ACM[&quot;ACM certificate&lt;br/&gt;us-east-1&quot;] --&gt; CloudFront
</code></pre>
<h2 id="the-order-of-operations-ترتيب-العمليات"><bdi>The order of operations </bdi>(ترتيب العمليات)</h2>
<p>الترتيب مهم. فلا يمكنك إرفاق OAC بـ distribution غير موجود. ولا يمكنك تقييد S3 قبل أن يكون لدى CloudFront ARN distribution. وهذا هو التتابع الذي يحافظ على صدق سلسلة التبعيات.</p>
<h3 id="create-the-s3-bucket-إنشاء-حاوية-s3"><bdi>Create the S3 bucket </bdi>(إنشاء حاوية S3)</h3>
<p>تبقى الـ bucket أساس التخزين: فهي تحمل ملفاتك. ولا شيء آخر في خط الأنابيب يعتمد على تهيئة S3 بطريقة معيّنة وقت الإنشاء — فيمكنك تحديث سياسة الـ bucket لاحقًا دائمًا. وقد غطّيت هذا في <a href="https://stevekinney.com/courses/aws/creating-and-configuring-a-bucket">إنشاء حاوية S3 وإعدادها</a> ورفعت الملفات في <a href="https://stevekinney.com/courses/aws/uploading-and-organizing-files">رفع الملفات وتنظيمها</a>.</p>
<p>في هذه المرحلة، يمكن أن تكون الـ bucket عامة أو خاصة. وتطلب منك الدورة جعلها عامة مؤقتًا لترى استضافة S3 المباشرة بمعزل عن غيرها. فتلك نقطة تعلّم عابرة، لا الحالة النهائية. والحالة النهائية هي bucket خاصة مع CloudFront وOAC.</p>
<h3 id="create-the-cloudfront-distribution-with-oac-إنشاء-توزيع-cloudfront-مع-التحكم-في-الوصول-إلى-الأصل-oac"><bdi>Create the CloudFront distribution with OAC </bdi>(إنشاء توزيع CloudFront مع التحكم في الوصول إلى الأصل OAC)</h3>
<p>بعد أن تصبح الـ bucket جاهزة، يمكنك إنشاء الـ distribution. وهذه هي الخطوة التي يجتمع فيها كل شيء:</p>
<ul>
<li><strong><strong>origin (أصل)</strong></strong> يشير إلى bucket S3 لديك. وقد أعددت هذا في <a href="https://stevekinney.com/courses/aws/creating-a-cloudfront-distribution">إنشاء توزيع CloudFront</a>.</li>
<li><strong>الـ origin access control</strong> يقيّد الـ bucket بحيث لا يقرأ منها إلا CloudFront. وقد أعددته في <a href="https://stevekinney.com/courses/aws/origin-access-control-for-s3">التحكم في الوصول إلى الأصل في S3</a>.</li>
<li><strong><strong>certificate (شهادة)</strong> CloudFront الافتراضية</strong> توفّر HTTPS على نطاق <code>*.cloudfront.net</code> تلقائيًا.</li>
<li><strong><strong>cache behaviors (سلوكات التخزين المؤقت)</strong></strong> و<strong><strong>custom error responses (استجابات الأخطاء المخصّصة)</strong></strong> تتولّيان التخزين المؤقت وتوجيه SPA. وقد أعددتهما في <a href="https://stevekinney.com/courses/aws/cache-behaviors-and-invalidations">سلوكات التخزين المؤقت والإبطال</a> و<a href="https://stevekinney.com/courses/aws/custom-error-pages-and-spa-routing">صفحات الأخطاء المخصّصة وتوجيه SPA</a>.</li>
</ul>
<p>بعد إنشاء الـ distribution، تحدّث سياسة bucket S3 لتسمح فقط للكيان الخدمي (service principal) الخاص بـ CloudFront، وتعيد تمكين حجب الوصول العام على الـ bucket. وعند هذه النقطة، تُرجع عناوين URL المباشرة لـ S3 الرمز 403.</p>
<p>وعند هذه النقطة، يصبح موقعك حيًّا على نطاق <code>*.cloudfront.net</code>. وإن أردت إضافة نطاق مخصّص، فقسم <a href="https://stevekinney.com/courses/aws/dns-for-frontend-engineers">النطاقات المخصّصة وDNS والشهادات</a> الاختياري في نهاية الدورة يغطّي Route 53 وACM وربط كل شيء معًا.</p>
<h2 id="why-this-order-لماذا-هذا-الترتيب"><bdi>Why this order </bdi>(لماذا هذا الترتيب)</h2>
<p>تسير سلسلة التبعيات في اتجاه واحد:</p>
<pre><code>flowchart RL
    CloudFront[&quot;CloudFront&quot;] --&gt; S3[&quot;S3&quot;]
</code></pre>
<ul>
<li>CloudFront يعتمد على S3 (بوصفه أصله).</li>
<li>سياسة bucket S3 تعتمد على ARN distribution CloudFront.</li>
<li>لا يمكن إرفاق OAC قبل وجود الـ distribution.</li>
</ul>
<p>الترتيب ليس اعتباطيًا: بل يفرضه الاعتماد المتبادل بين الخدمات. فإن حاولت ضبط OAC قبل وجود الـ distribution، فلا شيء تُرفقه به. وإن حاولت تقييد الـ bucket قبل أن تحصل على ARN الـ distribution، فليس للسياسة كيان تثق به.</p>
<h2 id="the-iam-permissions-that-make-it-work-صلاحيات-iam-التي-تجعله-يعمل"><bdi>The IAM permissions that make it work </bdi>(صلاحيات IAM التي تجعله يعمل)</h2>
<p>كل عملية في خط الأنابيب هذا تتطلّب صلاحيات IAM. وقد بنيت الفهم الأساسي في <a href="https://stevekinney.com/courses/aws/iam-mental-model">نموذج IAM الذهني</a> و<a href="https://stevekinney.com/courses/aws/writing-your-first-iam-policy">كتابة أول سياسة IAM لك</a>. وبالنسبة إلى خط أنابيب النشر، الصلاحيات الأساسية هي:</p>
<ul>
<li><strong>S3</strong>: <code>s3:PutObject</code> و<code>s3:DeleteObject</code> و<code>s3:ListBucket</code> على حاويتك.</li>
<li><strong>CloudFront</strong>: <code>cloudfront:CreateInvalidation</code> على توزيعك.</li>
</ul>
<p>وقد بنيت روبوت نشر محدود النطاق بهذه الصلاحيات نفسها لـ S3 وCloudFront في <a href="https://stevekinney.com/courses/aws/iam-policy-exercise">تمرين سياسة IAM لروبوت النشر</a>. والسياسة نفسها هي ما ستستخدمه في خطوط أنابيب CI/CD.</p>
<h2 id="what-each-service-is-doing-at-runtime-ما-تفعله-كل-خدمة-وقت-التشغيل"><bdi>What each service is doing at runtime </bdi>(ما تفعله كل خدمة وقت التشغيل)</h2>
<p>بعد نشر خط الأنابيب، هذا ما يحدث عندما يزور مستخدم <code>https://d1234abcdef.cloudfront.net/dashboard</code>:</p>
<ol>
<li><strong><strong>DNS resolution (تحليل DNS)</strong></strong>: يستعلم المتصفح DNS عن نطاق <code>*.cloudfront.net</code> ويحصل على عنوان IP لأقرب <strong>edge location (موقع حافة)</strong>.</li>
<li><strong>مصافحة TLS</strong>: يتّصل المتصفح بـ edge location CloudFront. ويعرض CloudFront شهادته الافتراضية. فيتحقّق منها المتصفح وينشئ اتصالًا مشفّرًا.</li>
<li><strong>فحص edge cache</strong>: يفحص CloudFront ما إذا كان <code>/dashboard</code> مخزّنًا مؤقتًا في الـ edge location هذا.</li>
<li><strong>غياب في <strong>cache (ذاكرة مؤقتة)</strong> (الزيارة الأولى)</strong>: يرسل CloudFront طلبًا موقّعًا إلى S3 (باستخدام بيانات اعتماد SigV4 الخاصة بـ OAC). ولا يملك S3 ملفًا عند <code>/dashboard</code>، فيُرجع 403.</li>
<li><strong>استجابة خطأ مخصّصة</strong>: تعترض استجابة الخطأ المخصّصة في CloudFront الرمز 403، وتقدّم <code>/index.html</code> بدلًا منه، وتُرجع رمز الحالة 200. ثم يتولّى الموجّه في جانب العميل ويعرض واجهة <code>/dashboard</code>.</li>
<li><strong>إصابة في الـ cache (الزيارات اللاحقة)</strong>: يُقدَّم الطلب التالي لـ <code>/dashboard</code> من الـ edge location نفسه مباشرة من الـ cache. بلا رحلة ذهاب وعودة إلى S3.</li>
</ol>
<p>كل طبقة تفعل شيئًا واحدًا. S3 يخزّن الملفات. CloudFront يخزّن مؤقتًا ويوجّه. ACM يؤمّن. Route 53 يحلّ الأسماء. والقطع تتركّب دون تداخل.</p>
<pre><code>sequenceDiagram
    participant Browser
    participant CloudFront
    participant S3

    Browser-&gt;&gt;CloudFront: GET /dashboard
    alt Cache hit
        CloudFront--&gt;&gt;Browser: Cached response
    else Cache miss
        CloudFront-&gt;&gt;S3: Signed origin request
        S3--&gt;&gt;CloudFront: 403 for missing object
        CloudFront--&gt;&gt;Browser: index.html with SPA fallback
    end
</code></pre>
<h2 id="the-deployment-workflow-سير-عمل-النشر"><bdi>The deployment workflow </bdi>(سير عمل النشر)</h2>
<p>بعد أن تصبح البنية التحتية في مكانها، نشر نسخة جديدة من موقعك أمران فقط:</p>
<pre><code class="language-bash"><span class="hljs-comment"># Upload new files to S3</span>
aws s3 <span class="hljs-built_in">sync</span> ./build s3://my-frontend-app-assets \\
  --region us-east-1 \\
  --delete \\
  --output json

<span class="hljs-comment"># Invalidate CloudFront cache</span>
aws cloudfront create-invalidation \\
  --distribution-id E1A2B3C4D5E6F7 \\
  --paths <span class="hljs-string">&quot;/*&quot;</span> \\
  --region us-east-1 \\
  --output json
</code></pre>
<p>الخيار <code>--delete</code> يحذف من S3 الملفات القديمة التي لم تعد موجودة في مجلد البناء لديك. وـ <strong>invalidation (إبطال)</strong> يخبر CloudFront بإسقاط النسخ المخزّنة مؤقتًا كي تجلب الـ edge locations النسخ الجديدة. وقد تعلّمت عن هذين في <a href="https://stevekinney.com/courses/aws/cache-behaviors-and-invalidations">سلوكات التخزين المؤقت والإبطال</a>.</p>
<p>هذا هو الأساس. وفي الدرسين التاليين، ستلفّ هذين الأمرين في سكربت نشر ثم تؤتمتهما بـ GitHub Actions بحيث يحدث النشر في كل دفعة إلى <code>main</code>.</p>
<blockquote>
<p><strong>نصيحة</strong></p>
<p>إن أردت اختبار خط الأنابيب قبل أتمتته، فشغّل الأمرين أعلاه يدويًا بعد كل بناء. فهذا بالضبط ما يفعله خط الأنابيب المؤتمت: إنه فقط يزيلك من الحلقة.</p>
</blockquote>
<h2 id="verification-التحقق"><bdi>Verification </bdi>(التحقق)</h2>
<p>استخدم هذه الفحوصات بعد ربط تطبيق Scratch Lab معًا:</p>
<pre><code class="language-bash">curl -I https://YOUR_CLOUDFRONT_DOMAIN
curl -I https://YOUR_CLOUDFRONT_DOMAIN/collections/tents
curl -I https://my-frontend-app-assets.s3.us-east-1.amazonaws.com/index.html
</code></pre>
<p>تريد أن تتحقّق ثلاثة أمور:</p>
<ul>
<li>أن يُرجع <code>curl -I https://YOUR_CLOUDFRONT_DOMAIN</code> الرمز <code>200</code> مع مصافحة TLS صحيحة.</li>
<li>أن يُرجع المسار العميق <code>200</code> ويقدّم HTML، مما يثبت عمل <strong>SPA fallback (احتياطي SPA)</strong>.</li>
<li>أن يُرجع عنوان URL المباشر لـ S3 الرمز <code>403</code>، مما يثبت أن الـ bucket خاصة.</li>
</ul>
<h2 id="common-failure-modes-أنماط-الفشل-الشائعة"><bdi>Common failure modes </bdi>(أنماط الفشل الشائعة)</h2>
<ul>
<li><strong>الـ bucket ما زالت عامة:</strong> إذا كان عنوان URL لـ S3 يعمل مباشرة، فالـ origin access control لا يحمي الـ bucket فعليًا.</li>
<li><strong>SPA fallback مضبوط في S3 فقط:</strong> يمنحك ذلك صفحة، لكن غالبًا برمز حالة خاطئ. وينبغي أن يمتلك CloudFront سلوك المتصفح النهائي.</li>
<li><strong>CloudFront يُرجع 403 لملفات موجودة:</strong> سياسة الـ bucket لا تثق بكيان الـ distribution الخدمي، أو أن OAC غير مُرفق بالـ origin.</li>
</ul>
<h2 id="beyond-this-course-continuous-deployment-ما-بعد-هذه-الدورة-النشر-المستمر"><bdi>Beyond this course: continuous deployment </bdi>(ما بعد هذه الدورة: النشر المستمر)</h2>
<p>بعد أن يستقرّ خط الأنابيب هذا، يتيح لك <strong>النشر المستمر في CloudFront</strong> شحن تغييرات عالية المخاطر على الـ distribution (cache behaviors جديدة، وإعدادات origin جديدة، وCloudFront Functions جديدة) خلف تقسيم مرجّح. فتنشئ <em>توزيعًا مرحليًا</em> مرتبطًا بتوزيعك الأساسي، وتوجّه نسبة من الحركة إليه عبر سياسة نشر مستمر، ثم ترقّي إعدادات الـ distribution المرحلي إلى الأساسي بعد التحقّق منها. فكّر فيه كـ blue/green لـ CloudFront نفسه. وهو غير مشمول في هذه الدورة — فالنطاق هو شحن النسخة الأولى، لا التحسين عليها — لكنه الإجابة الصحيحة عندما تحتاج إلى تغيير الـ distribution دون انتقال خطير.</p>
`,c={book:t,chapter:"aws",chapterTitle:o,slug:e,title:n,headings:i,html:s};export{t as book,r as chapter,o as chapterTitle,c as default,i as headings,s as html,e as slug,n as title};
