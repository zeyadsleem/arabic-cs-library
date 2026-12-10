const s="kinney",c="aws",n="نشر تطبيقات الويب على AWS",e="setting-up-the-aws-cli",a="إعداد AWS CLI",o=[{depth:2,id:"installing-aws-cli-v2-تثبيت-واجهة-سطر-أوامر-aws-الإصدار-الثاني",text:"Installing AWS CLI v2 (تثبيت واجهة سطر أوامر AWS الإصدار الثاني)"},{depth:3,id:"macos",text:"macOS"},{depth:3,id:"linux",text:"Linux"},{depth:3,id:"verify-the-installation-التحقق-من-التثبيت",text:"Verify the installation (التحقق من التثبيت)"},{depth:2,id:"creating-access-keys-إنشاء-مفاتيح-الوصول",text:"Creating access keys (إنشاء مفاتيح الوصول)"},{depth:2,id:"configuring-the-cli-تهيئة-cli",text:"Configuring the CLI (تهيئة CLI)"},{depth:2,id:"named-profiles-ملفات-التعريف-المسماة",text:"Named profiles (ملفات التعريف المسماة)"},{depth:2,id:"verifying-your-credentials-التحقق-من-بيانات-الاعتماد",text:"Verifying your credentials (التحقق من بيانات الاعتماد)"},{depth:2,id:"a-quick-test-list-s3-buckets-سرد-حاويات-s3",text:"A quick test: list S3 buckets (سرد حاويات S3)"},{depth:2,id:"security-hygiene-for-access-keys-نظافة-الأمان-لمفاتيح-الوصول",text:"Security hygiene for access keys (نظافة الأمان لمفاتيح الوصول)"}],t=`<p><strong>AWS Management Console (وحدة تحكم إدارة AWS)</strong> مناسبة للنقر والاستكشاف، لكنك لن تنشر واجهة أمامية بالنقر على الأزرار. إن <strong>AWS CLI (واجهة سطر الأوامر)</strong> هي طريقتك للتفاعل مع AWS من الطرفية—مزامنة الملفات إلى S3، وإنشاء عمليات إبطال في CloudFront، واستدعاء <strong>Lambda functions (دوال Lambda)</strong>، وكل شيء آخر ستفعله في هذه الدورة. وهي أيضًا ما سيستخدمه خط أنابيب CI/CD لديك في الخلفية.</p>
<p>إذا أردت النسخة المعتمدة من AWS لإعداد profile وملف credentials، فإن <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-files.html">دليل ملفات تهيئة AWS CLI</a> هو المرجع الرسمي.</p>
<p>إذا استخدمت أدوات مثل <code>vercel</code> أو <code>netlify</code> CLI، فإن AWS CLI تؤدي غرضًا مشابهًا. الفرق أنها تغطي كل خدمة في AWS، لذا فإن مساحة السطح أكبر بكثير. لن تحتاج إلى حفظها كلها—فقط أوامر الخدمات التي تستخدمها.</p>
<h2 id="installing-aws-cli-v2-تثبيت-واجهة-سطر-أوامر-aws-الإصدار-الثاني"><bdi>Installing AWS CLI v2 </bdi>(تثبيت واجهة سطر أوامر AWS الإصدار الثاني)</h2>
<p>AWS CLI v2 هي النسخة الحالية. لا تثبّت v1—فهي مهجورة فعليًا وتفتقد ميزات ستحتاجها.</p>
<h3 id="macos">macOS</h3>
<p>أبسط طريق هو مثبّت <code>.pkg</code> الرسمي:</p>
<pre><code class="language-bash">curl <span class="hljs-string">&quot;https://awscli.amazonaws.com/AWSCLIV2.pkg&quot;</span> -o <span class="hljs-string">&quot;AWSCLIV2.pkg&quot;</span>
<span class="hljs-built_in">sudo</span> installer -pkg AWSCLIV2.pkg -target /
</code></pre>
<p>إذا كنت تفضّل Homebrew:</p>
<pre><code class="language-bash">brew install awscli
</code></pre>
<h3 id="linux">Linux</h3>
<p>نزّل الملف، وفكّ ضغطه، وشغّل المثبّت:</p>
<pre><code class="language-bash">curl <span class="hljs-string">&quot;https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip&quot;</span> -o <span class="hljs-string">&quot;awscliv2.zip&quot;</span>
unzip awscliv2.zip
<span class="hljs-built_in">sudo</span> ./aws/install
</code></pre>
<p>لنُظم Linux المبنية على ARM (مثل نسخ Graviton):</p>
<pre><code class="language-bash">curl <span class="hljs-string">&quot;https://awscli.amazonaws.com/awscli-exe-linux-aarch64.zip&quot;</span> -o <span class="hljs-string">&quot;awscliv2.zip&quot;</span>
unzip awscliv2.zip
<span class="hljs-built_in">sudo</span> ./aws/install
</code></pre>
<h3 id="verify-the-installation-التحقق-من-التثبيت"><bdi>Verify the installation </bdi>(التحقق من التثبيت)</h3>
<pre><code class="language-bash">aws --version
</code></pre>
<p>ينبغي أن ترى شيئًا مثل <code>aws-cli/2.x.x Python/3.x.x</code> يتبعه معلومات منصّتك. إذا ظهرت لك رسالة «لم يتم العثور على الأمر»، فالتثبيت لم يضف <code>aws</code> إلى PATH لديك—تحقّق من أن <code>/usr/local/bin</code> موجود في <code>$PATH</code>.</p>
<h2 id="creating-access-keys-إنشاء-مفاتيح-الوصول"><bdi>Creating access keys </bdi>(إنشاء مفاتيح الوصول)</h2>
<blockquote>
<p><strong>توصية 2026</strong></p>
<p>تستخدم الدورة مفاتيح وصول لمستخدم IAM لأنها أقصر طريق للحصول على CLI عاملة. في إعداد إنتاجي حقيقي، توصية 2026 هي تشغيل <code>aws configure sso</code> وتسجيل الدخول عبر <strong>IAM Identity Center</strong>، الذي يمنح CLI بيانات اعتماد قصيرة الأجل محدّدة النطاق بجلسة SSO. لا يلمس أي مفتاح وصول سري طويل الأجل قرصك أبدًا. كل أمر <code>aws</code> في هذه الدورة يعمل بالطريقة نفسها مع أي من مصدرَي بيانات الاعتماد—الفرق فقط في كيفية حصول CLI على رمزها. تعامل مع نهج مفتاح الوصول أدناه كتبسيط للدورة، وخطط للانتقال إلى SSO عندما تصبح مرتاحًا.</p>
</blockquote>
<p>قبل أن تتمكّن من تهيئة CLI، تحتاج إلى <strong>access keys (مفاتيح الوصول)</strong> لـ <strong>IAM user (مستخدم IAM)</strong> الخاص بك. access keys زوج من <strong>credentials (بيانات الاعتماد)</strong>—<strong>معرّف مفتاح الوصول (Access Key ID)</strong> و<strong>مفتاح الوصول السري (Secret Access Key)</strong>—يتيحان لـ CLI المصادقة بصفتك مستخدم IAM.</p>
<ol>
<li>سجّل الدخول إلى وحدة تحكم AWS بمستخدم <code>admin</code> الخاص بك (لا بـ root user—تذكّر أن root يبقى مقفلًا بعيدًا).</li>
<li>انتقل إلى <strong>IAM</strong> &gt; <strong>Users</strong> &gt; <strong>admin</strong>.</li>
<li>انقر على علامة التبويب <strong>Security credentials</strong>.</li>
<li>مرّر إلى <strong>Access keys</strong> وانقر على <strong>Create access key</strong>.</li>
<li>اختر <strong>Command Line Interface (CLI)</strong> كحالة الاستخدام.</li>
<li>أقرّ بالتوصية بشأن البدائل (تريد AWS أن تعرف أن بيانات الاعتماد قصيرة الأجل عبر IAM Identity Center أكثر أمانًا—صحيح، لكن access keys أبسط للتعلّم).</li>
<li>انقر على <strong>Create access key</strong>.</li>
</ol>
<p><img src="/arabic-cs-library/images/kinney/cfdebdf1b040e8d5.webp" alt="علامة التبويب الخاصة ببيانات الاعتماد الأمنية لمستخدم IAM، مع إظهار قسم Access keys وزر Create access key."></p>
<p>سترى <strong>Access Key ID</strong> و<strong>Secret Access Key</strong> الخاصين بك. هذه هي المرة الوحيدة التي يُعرض فيها المفتاح السري. انسخ القيمتين واحفظهما في password manager لديك.</p>
<blockquote>
<p><strong>تحذير</strong></p>
<p>إذا فقدت secret access key، فلن تستطيع استعادته. سيكون عليك حذف زوج المفاتيح وإنشاء زوج جديد. تعامل مع credentials هذه مثل كلمات المرور—فهي تمنح مستوى الوصول نفسه الذي يمنحه تسجيل الدخول إلى وحدة التحكم بذلك المستخدم.</p>
</blockquote>
<h2 id="configuring-the-cli-تهيئة-cli"><bdi>Configuring the CLI </bdi>(تهيئة CLI)</h2>
<p>شغّل <code>aws configure</code> لإعداد <strong>profile (ملف التعريف)</strong> الافتراضي:</p>
<pre><code class="language-bash">aws configure
</code></pre>
<p>يطلب أربع قيم:</p>
<pre><code>AWS Access Key ID [None]: AKIAIOSFODNN7EXAMPLE
AWS Secret Access Key [None]: wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
Default region name [None]: us-east-1
Default output format [None]: json
</code></pre>
<p>أدخل <strong>Access Key ID (معرّف مفتاح الوصول)</strong>، وsecret access key، و<code>us-east-1</code> كـ <strong>region (منطقة)</strong>، و<code>json</code> كـ <strong>output format (صيغة إخراج)</strong>. تُكتب هذه القيم في ملفين داخل دليلك الرئيسي:</p>
<ul>
<li><code>~/.aws/credentials</code>—يخزّن access keys لديك</li>
<li><code>~/.aws/config</code>—يخزّن تفضيلات region وoutput format</li>
</ul>
<blockquote>
<p><strong>نصيحة</strong></p>
<p>نستخدم <code>us-east-1</code> في كل هذه الدورة لأنها المنطقة التي يجب إنشاء شهادات CloudFront وLambda@Edge functions فيها. استخدام منطقة واحدة لكل شيء يُبقي الأمور بسيطة أثناء التعلّم.</p>
</blockquote>
<p>بعد أن تضبط منطقة افتراضية باستخدام <code>aws configure</code>، تصبح خانة <code>--region</code> اختيارية: إذا تركتها، تستخدم CLI ما قمت بتهيئته. في بقية الدورة، سأظل أمرّر <code>--region us-east-1</code> صراحةً في كل أمر. إنها زائدة عن الحاجة عندما تكون منطقتك الافتراضية هي <code>us-east-1</code> بالفعل، لكنها تجعل الأمثلة قابلة للتكرار إذا غيّرت منطقتك الافتراضية يومًا ونسخت أمرًا إلى صدفة أخرى. إذا أردت إسقاط الخانة بعد أن تصبح مرتاحًا، فلا بأس—تذكّر فقط إلى أي منطقة يشير الافتراضي لديك.</p>
<h2 id="named-profiles-ملفات-التعريف-المسماة"><bdi>Named profiles </bdi>(ملفات التعريف المسماة)</h2>
<p>يعمل الـ profile الافتراضي جيدًا عندما يكون لديك حساب AWS واحد. لكن إذا كان لديك يومًا حساب شخصي وحساب عمل—أو بيئة تمهيدية وبيئة إنتاج—فستريد <strong>named profiles (ملفات تعريف مسماة)</strong>.</p>
<p>أنشئ named profile بإضافة <code>--profile</code> إلى أمر التهيئة:</p>
<pre><code class="language-bash">aws configure --profile personal
</code></pre>
<p>هذا ينشئ مجموعة منفصلة من بيانات الاعتماد مخزّنة تحت اسم profile <code>personal</code>. لاستخدامه، أضف <code>--profile personal</code> إلى أي أمر CLI:</p>
<pre><code class="language-bash">aws s3 <span class="hljs-built_in">ls</span> \\
  --profile personal \\
  --region us-east-1
</code></pre>
<p>يبدو هيكل الملفات الكامن هكذا:</p>
<p><strong><code>~/.aws/credentials</code></strong></p>
<pre><code class="language-ini"><span class="hljs-section">[default]</span>
<span class="hljs-attr">aws_access_key_id</span> = AKIAIOSFODNN7EXAMPLE
<span class="hljs-attr">aws_secret_access_key</span> = wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY

<span class="hljs-section">[personal]</span>
<span class="hljs-attr">aws_access_key_id</span> = AKIAI44QH8DHBEXAMPLE
<span class="hljs-attr">aws_secret_access_key</span> = je7MtGbClwBF/<span class="hljs-number">2</span>Zp9Utk/h3yCo8nvbEXAMPLEKEY
</code></pre>
<p><strong><code>~/.aws/config</code></strong></p>
<pre><code class="language-ini"><span class="hljs-section">[default]</span>
<span class="hljs-attr">region</span> = us-east-<span class="hljs-number">1</span>
<span class="hljs-attr">output</span> = json

<span class="hljs-section">[profile personal]</span>
<span class="hljs-attr">region</span> = us-east-<span class="hljs-number">1</span>
<span class="hljs-attr">output</span> = json
</code></pre>
<p>لاحظ عدم التماثل: في credentials file، رأس القسم هو <code>[personal]</code> فقط. في config file، هو <code>[profile personal]</code>. هذا التضارب مزعج، لكنه الطريقة التي صمّمتها AWS. (بصراحة، لا أعرف السبب. هذا يُربك الجميع مرة واحدة على الأقل.) profile <code>[default]</code> لا يستخدم بادئة <code>profile</code> في أي من الملفين.</p>
<p>يمكنك أيضًا ضبط <strong>environment variable (متغيّر البيئة)</strong> <code>AWS_PROFILE</code> لتجنّب كتابة <code>--profile</code> في كل أمر:</p>
<pre><code class="language-bash"><span class="hljs-built_in">export</span> AWS_PROFILE=personal
</code></pre>
<h2 id="verifying-your-credentials-التحقق-من-بيانات-الاعتماد"><bdi>Verifying your credentials </bdi>(التحقق من بيانات الاعتماد)</h2>
<p>أفضل طريقة للتأكد من أن CLI مهيّأة بشكل صحيح هي أمر <code>get-caller-identity</code>:</p>
<pre><code class="language-bash">aws sts get-caller-identity \\
  --region us-east-1 \\
  --output json
</code></pre>
<p>هذا يعيد الهوية المرتبطة بـ credentials الخاصة بك:</p>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;UserId&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;AIDAIOSFODNN7EXAMPLE&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;Account&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;123456789012&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;Arn&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;arn:aws:iam::123456789012:user/admin&quot;</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<p>إذا رأيت معرّف حسابك وARN الخاص بمستخدم <code>admin</code> لديك، فكل شيء يعمل. لا يتطلب هذا الأمر أي أذونات خاصة—فهو يعمل حتى لو لم يكن للمستخدم أي policies مرفقة. إنه مكافئ <code>whoami</code> في عالم AWS.</p>
<p>إذا ظهرت لك رسالة خطأ مثل <code>The security token included in the request is invalid</code>، فـ access keys لديك خاطئة. تحقّق مرة أخرى مما أدخلته، أو احذف زوج المفاتيح في وحدة التحكم وأنشئ زوجًا جديدًا.</p>
<blockquote>
<p><strong>نصيحة</strong></p>
<p>شغّل <code>aws sts get-caller-identity</code> في أي وقت تكون فيه غير متأكد من credentials التي تستخدمها CLI. إنه مفيد بشكل خاص عندما يكون لديك عدة profiles وتريد التأكد من أنك لا تشغّل الأوامر عن غير قصد ضد حساب الإنتاج لديك.</p>
</blockquote>
<h2 id="a-quick-test-list-s3-buckets-سرد-حاويات-s3"><bdi>A quick test: list S3 buckets </bdi>(سرد حاويات S3)</h2>
<p>لنتأكد من أن CLI تستطيع فعلًا التحدث إلى خدمة. شغّل:</p>
<pre><code class="language-bash">aws s3 <span class="hljs-built_in">ls</span> \\
  --region us-east-1
</code></pre>
<blockquote>
<p><strong>ملاحظة</strong></p>
<p>أوامر <code>aws s3</code> عالية المستوى (<code>ls</code>، <code>sync</code>، <code>cp</code>، <code>rm</code>) هي أغلفة مريحة لا تنتج إخراج JSON — يتم تجاهل <code>--output json</code> بصمت مع هذه الأوامر. استخدم <code>--output json</code> مع أوامر <code>aws s3api</code> بدلًا من ذلك، فهي تُطابق S3 API مباشرة وتحترم علامة صيغة الإخراج.</p>
</blockquote>
<p>إذا لم تكن قد أنشأت أي <strong>buckets (حاويات)</strong> بعد، فستحصل على استجابة فارغة. لا بأس—هذا يعني أن CLI صادقت بنجاح وأن S3 استجاب. أما إذا حصلت على خطأ في رفض الوصول، فقد تكون أذونات IAM user <code>admin</code> لديك غير مضبوطة بشكل صحيح—راجع إعداد المستخدم في <a href="https://stevekinney.com/courses/aws/creating-and-securing-an-aws-account">إنشاء حساب AWS وتأمينه</a>.</p>
<h2 id="security-hygiene-for-access-keys-نظافة-الأمان-لمفاتيح-الوصول"><bdi>Security hygiene for access keys </bdi>(نظافة الأمان لمفاتيح الوصول)</h2>
<p>بضعة قواعد للحفاظ على أمان credentials الخاصة بك:</p>
<ul>
<li><strong>لا ترفع access keys إلى نظام التحكم في الإصدارات أبدًا.</strong> أضف <code>~/.aws/</code> إلى ملف <code>.gitignore</code> العام لديك. إذا انتهى مفتاح في مستودع GitHub عام، فستجده الروبوتات في غضون دقائق وتبدأ في إنشاء الموارد.</li>
<li><strong>لا تضع access keys في environment variables داخل CI/CD إلا إذا كنت تستخدم secrets management.</strong> لدى GitHub Actions أسرار مشفّرة. استخدمها.</li>
<li><strong>دوّر المفاتيح دوريًا.</strong> يمكن أن يكون لديك access keys نشطان لكل IAM user، ما يعني أنك تستطيع إنشاء مفتاح جديد، وتحديث إعدادك، والتحقق من أنه يعمل، ثم تعطيل المفتاح القديم دون أي توقف.</li>
<li><strong>احذف access keys التي لا تستخدمها.</strong> إذا أنشأت مفتاحًا للاختبار ولم تعد تحتاجه، فاحذفه. المفتاح غير المستخدم <strong>attack surface (مساحة هجوم)</strong> بلا فائدة.</li>
</ul>
<blockquote>
<p><strong>تحذير</strong></p>
<p>إذا شككت يومًا في أن مفتاحًا قد اختُرِق—سجّلته عن طريق الخطأ، أو ظهر في مخرجات بناء، أو أي شيء آخر—فعطّله فورًا في IAM console. لا تنتظر لإنشاء بديل أولًا. عطّل، ثم أنشئ مفتاحًا جديدًا. الدقائق مهمة.</p>
</blockquote>
<p>أصبح لديك الآن تثبيت AWS CLI عامل ومتصل بـ IAM user الخاص بك. كل أمر CLI في بقية هذه الدورة يفترض هذا الإعداد. عندما ننشئ S3 buckets، أو نهيّئ CloudFront، أو ننشر دوال Lambda، سنستخدم credentials نفسها من الطرفية نفسها.</p>
`,i={book:s,chapter:"aws",chapterTitle:n,slug:e,title:a,headings:o,html:t};export{s as book,c as chapter,n as chapterTitle,i as default,o as headings,t as html,e as slug,a as title};
