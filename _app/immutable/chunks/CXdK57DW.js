const s="kinney",c="aws",e="نشر تطبيقات الويب على AWS",n="iam-policy-exercise",t="تمرين: سياسة IAM لبوت النشر",a=[{depth:2,id:"why-it-matters-لماذا-يهم-هذا",text:"Why it matters (لماذا يهم هذا)"},{depth:2,id:"your-task-مهمتك",text:"Your task (مهمتك)"},{depth:2,id:"step-by-step-خطوة-بخطوة",text:"Step-by-step (خطوة بخطوة)"},{depth:3,id:"create-the-iam-user-إنشاء-مستخدم-iam",text:"Create the IAM user (إنشاء مستخدم IAM)"},{depth:3,id:"create-access-keys-for-the-user-إنشاء-مفاتيح-وصول-للمستخدم",text:"Create access keys for the user (إنشاء مفاتيح وصول للمستخدم)"},{depth:3,id:"write-the-policy-كتابة-السياسة",text:"Write the policy (كتابة السياسة)"},{depth:3,id:"create-the-policy-in-iam-إنشاء-السياسة-في-iam",text:"Create the policy in IAM (إنشاء السياسة في IAM)"},{depth:3,id:"attach-the-policy-to-the-user-ربط-السياسة-بالمستخدم",text:"Attach the policy to the user (ربط السياسة بالمستخدم)"},{depth:3,id:"verify-the-setup-التحقق-من-الإعداد",text:"Verify the setup (التحقق من الإعداد)"},{depth:2,id:"with-the-sdk-مع-sdk",text:"With the SDK (مع SDK)"},{depth:2,id:"checkpoints-نقاط-التحقق",text:"Checkpoints (نقاط التحقق)"},{depth:2,id:"failure-diagnosis-تشخيص-الفشل",text:"Failure diagnosis (تشخيص الفشل)"},{depth:2,id:"stretch-goals-أهداف-إضافية",text:"Stretch goals (أهداف إضافية)"},{depth:2,id:"cleanup-التنظيف",text:"Cleanup (التنظيف)"}],o=`<p>ستُنشئ <strong>deploy bot (بوت نشر)</strong>—<strong>IAM user (مستخدم IAM)</strong> غرضه الوحيد نشر واجهتك الأمامية. يستطيع هذا المستخدم مزامنة الملفات إلى <strong>S3 bucket (حاوية S3)</strong> محدّدة وإبطال <strong>cache (ذاكرة)</strong> توزيع CloudFront محدّد. ولا يستطيع فعل أي شيء آخر. لا قراءة جداول DynamoDB، ولا إنشاء <strong>Lambda functions (دوال Lambda)</strong>، ولا تعديل أذونات IAM.</p>
<p>في الإنتاج، ستكون هوية النشر هذه <strong>OIDC-federated IAM role (دور IAM اتحادي عبر OIDC)</strong> لا مستخدمًا ب<strong>access keys (مفاتيح الوصول)</strong> ثابتة—فـ GitHub Actions تستطيع طلب <strong>short-lived credentials (بيانات اعتماد قصيرة العمر)</strong> من AWS دون تخزين أي أسرار. وستُرقّي <code>deploy-bot</code> (أو مكافئه من دور OIDC) إلى النشر عبر GitHub Actions في درس CI/CD. أما الآن، فبناءه كـ IAM user بـ access keys محدّدة النطاق هو المسار التعليمي الصحيح: فهو يفرض عليك التفكير صريحًا في الأذونات المطلوبة وسببها.</p>
<blockquote>
<p><strong>احذف هذه المفاتيح بعد درس CI/CD</strong></p>
<p>access keys التي تولّدها في هذا التمرين هي عجلات تدريب. فبمجرد أن تصل إلى <a href="https://stevekinney.com/courses/aws/cicd-with-github-actions">CI/CD مع GitHub Actions</a> وتربط الدور الاتحادي عبر OIDC، <strong>احذف access keys الخاصة بـ <code>deploy-bot</code></strong> (<code>aws iam delete-access-key --user-name deploy-bot --access-key-id &lt;id&gt;</code>). إن access keys طويلة العمر التي تبقى متروكة بعد أن تعود لا تحتاجها هي الطريقة المدرسية التي تُخترق بها حسابات AWS. يبقى IAM role، وتبقى policy المرتبطة به، أما المفاتيح فتُحذف.</p>
</blockquote>
<p>هذا هو بوت النشر نفسه الذي ستربطه بخط أنابيب GitHub Actions لاحقًا في الدورة. أريدك أن تبنيه الآن كي تفهم بالضبط ما الأذونات التي يملكها ولماذا.</p>
<blockquote>
<p><strong>نصيحة</strong></p>
<p>إن أردت نسخة AWS من ميكانيكا السياسات أثناء عملك، فأبقِ <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements.html">مرجع سياسات IAM بصيغة JSON</a> و<a href="https://docs.aws.amazon.com/cli/latest/reference/iam/create-policy.html">مرجع أمر <code>aws iam create-policy</code></a> مفتوحين.</p>
</blockquote>
<h2 id="why-it-matters-لماذا-يهم-هذا"><bdi>Why it matters </bdi>(لماذا يهم هذا)</h2>
<p>كل خط أنابيب CI/CD يحتاج <strong>credentials (بيانات الاعتماد)</strong>. على Vercel، تتولى المنصة ذلك عنك—فلا تفكر أبدًا في الأذونات التي تملكها عملية النشر. أما على AWS، فأنت تتحكم في تلك الأذونات صراحةً. والأذونات التي تختارها تحدّد <strong>blast radius (نطاق الضرر)</strong> إذا تسرّبت credentials تلك.</p>
<p>بوت نشر يملك <code>AdministratorAccess</code> يستطيع حذف قاعدة بياناتك. أما deploy bot بـ policy محدّدة النطاق، فأسوأ ما يفعله أن يكتب فوق ملفاتك الثابتة. الفرق بين يوم سيئ ويوم كارثي.</p>
<h2 id="your-task-مهمتك"><bdi>Your task </bdi>(مهمتك)</h2>
<p>أنشئ IAM user باسم <code>deploy-bot</code> يتضمن:</p>
<ul>
<li><strong>لا console access (وصول إلى وحدة التحكم)</strong>—هذا المستخدم موجود لاستخدام CLI/API فقط.</li>
<li><strong>access keys</strong> للوصول البرمجي.</li>
<li><strong>custom IAM policy (سياسة IAM مخصّصة)</strong> تسمح بهذه العمليات بالضبط ولا شيء غيرها: مزامنة الملفات إلى S3 bucket <code>my-frontend-app-assets</code> (الرفع والحذف والسرد) وإنشاء إبطالات ذاكرة على توزيع CloudFront ذي المعرّف <code>E1A2B3C4D5E6F7</code>
<ul>
<li>مزامنة الملفات إلى S3 bucket <code>my-frontend-app-assets</code> (الرفع والحذف والسرد)</li>
<li>إنشاء إبطالات ذاكرة على توزيع CloudFront ذي المعرّف <code>E1A2B3C4D5E6F7</code></li>
</ul>
</li>
</ul>
<p>استخدم معرّف الحساب <code>123456789012</code> و<strong>region (المنطقة)</strong> <code>us-east-1</code> في جميع قيم ARN.</p>
<h2 id="step-by-step-خطوة-بخطوة"><bdi>Step-by-step </bdi>(خطوة بخطوة)</h2>
<h3 id="create-the-iam-user-إنشاء-مستخدم-iam"><bdi>Create the IAM user </bdi>(إنشاء مستخدم IAM)</h3>
<p>في وحدة تحكم AWS، انتقل إلى <strong>IAM</strong> &gt; <strong>Users</strong> &gt; <strong>Create user</strong>.</p>
<ul>
<li>عيّن username إلى <code>deploy-bot</code>.</li>
<li><strong>لا</strong> تمكّن console access. سيثبت هذا المستخدم هويته عبر access keys فقط.</li>
<li>تخطَّ خطوة الأذونات الآن—سترفق policy بعد إنشائه.</li>
<li>تابع النقر حتى إنشاء المستخدم.</li>
</ul>
<p>بدلًا من ذلك، استخدم CLI:</p>
<pre><code class="language-bash">aws iam create-user \\
  --user-name deploy-bot \\
  --region us-east-1 \\
  --output json
</code></pre>
<h3 id="create-access-keys-for-the-user-إنشاء-مفاتيح-وصول-للمستخدم"><bdi>Create access keys for the user </bdi>(إنشاء مفاتيح وصول للمستخدم)</h3>
<p>انتقل إلى تبويب <strong>Security credentials</strong> الخاص بمستخدم <code>deploy-bot</code> وأنشئ access key. اختر <strong>Other</strong> كحالة الاستخدام.</p>
<p>أو عبر CLI:</p>
<pre><code class="language-bash">aws iam create-access-key \\
  --user-name deploy-bot \\
  --region us-east-1 \\
  --output json
</code></pre>
<p>احفظ Access Key ID وsecret access key في مكان آمن. ستحتاجهما لاحقًا عند تهيئة خط أنابيب النشر.</p>
<h3 id="write-the-policy-كتابة-السياسة"><bdi>Write the policy </bdi>(كتابة السياسة)</h3>
<p>أنشئ ملفًا اسمه <code>deploy-bot-policy.json</code> يحتوي policy تقوم بما يلي:</p>
<ol>
<li>تسمح بـ <code>s3:PutObject</code> و<code>s3:DeleteObject</code> على objects في bucket <code>my-frontend-app-assets</code>.</li>
<li>تسمح بـ <code>s3:ListBucket</code> على bucket <code>my-frontend-app-assets</code> نفسه.</li>
<li>تسمح بـ <code>cloudfront:CreateInvalidation</code> على distribution <code>E1A2B3C4D5E6F7</code>.</li>
</ol>
<p>تذكّر:</p>
<ul>
<li><code>s3:PutObject</code> و<code>s3:DeleteObject</code> تعملان على <strong>objects</strong>، لذا يحتاج resource ARN إلى <code>/*</code> في نهايته.</li>
<li><code>s3:ListBucket</code> تعمل على <strong>bucket</strong>، لذا لا يحتوي resource ARN على <code>/*</code>.</li>
<li><strong>distribution ARNs (أقواس ARN لتوزيعات CloudFront)</strong> لا تحمل منطقة (استخدم مقطع منطقة فارغًا) وتتبع النمط <code>arn:aws:cloudfront::&lt;account-id&gt;:distribution/&lt;distribution-id&gt;</code>.</li>
<li>كل statement يحتاج <code>Effect</code> و<code>Action</code> و<code>Resource</code>.</li>
<li>تحتاج policy إلى <code>&quot;Version&quot;: &quot;2012-10-17&quot;</code>.</li>
</ul>
<h3 id="create-the-policy-in-iam-إنشاء-السياسة-في-iam"><bdi>Create the policy in IAM </bdi>(إنشاء السياسة في IAM)</h3>
<pre><code class="language-bash">aws iam create-policy \\
  --policy-name DeployBotPolicy \\
  --policy-document file://deploy-bot-policy.json \\
  --region us-east-1 \\
  --output json
</code></pre>
<p>دوّن policy ARN من الناتج—ستحتاجه في الخطوة التالية.</p>
<h3 id="attach-the-policy-to-the-user-ربط-السياسة-بالمستخدم"><bdi>Attach the policy to the user </bdi>(ربط السياسة بالمستخدم)</h3>
<pre><code class="language-bash">aws iam attach-user-policy \\
  --user-name deploy-bot \\
  --policy-arn arn:aws:iam::123456789012:policy/DeployBotPolicy \\
  --region us-east-1 \\
  --output json
</code></pre>
<h3 id="verify-the-setup-التحقق-من-الإعداد"><bdi>Verify the setup </bdi>(التحقق من الإعداد)</h3>
<p>أعدّ <strong>named profile (ملف تعريف مسمّى)</strong> لبوت النشر:</p>
<pre><code class="language-bash">aws configure --profile deploy-bot
</code></pre>
<p>أدخل access key ID وsecret access key الذي حفظته سابقًا، و<code>us-east-1</code> كـ region، و<code>json</code> كـ output format.</p>
<p>تحقّق من الهوية:</p>
<pre><code class="language-bash">aws sts get-caller-identity \\
  --profile deploy-bot \\
  --region us-east-1 \\
  --output json
</code></pre>
<p>ينبغي أن ترى ARN الخاص بـ IAM user <code>deploy-bot</code> في الاستجابة.</p>
<h2 id="with-the-sdk-مع-sdk"><bdi>With the SDK </bdi>(مع SDK)</h2>
<p>التمرين كله بـ TypeScript، للمقارنة:</p>
<pre><code class="language-typescript"><span class="hljs-keyword">import</span> {
  <span class="hljs-title class_">IAMClient</span>,
  <span class="hljs-title class_">CreateUserCommand</span>,
  <span class="hljs-title class_">CreateAccessKeyCommand</span>,
  <span class="hljs-title class_">CreatePolicyCommand</span>,
  <span class="hljs-title class_">AttachUserPolicyCommand</span>,
} <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@aws-sdk/client-iam&#x27;</span>;

<span class="hljs-keyword">const</span> iam = <span class="hljs-keyword">new</span> <span class="hljs-title class_">IAMClient</span>({ <span class="hljs-attr">region</span>: <span class="hljs-string">&#x27;us-east-1&#x27;</span> });

<span class="hljs-keyword">await</span> iam.<span class="hljs-title function_">send</span>(<span class="hljs-keyword">new</span> <span class="hljs-title class_">CreateUserCommand</span>({ <span class="hljs-title class_">UserName</span>: <span class="hljs-string">&#x27;deploy-bot&#x27;</span> }));

<span class="hljs-keyword">const</span> keys = <span class="hljs-keyword">await</span> iam.<span class="hljs-title function_">send</span>(<span class="hljs-keyword">new</span> <span class="hljs-title class_">CreateAccessKeyCommand</span>({ <span class="hljs-title class_">UserName</span>: <span class="hljs-string">&#x27;deploy-bot&#x27;</span> }));
<span class="hljs-comment">// This response is the ONLY time the secret is returned — store it now.</span>
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-string">&#x27;Access key:&#x27;</span>, keys.<span class="hljs-property">AccessKey</span>?.<span class="hljs-property">AccessKeyId</span>);
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-string">&#x27;Secret:&#x27;</span>, keys.<span class="hljs-property">AccessKey</span>?.<span class="hljs-property">SecretAccessKey</span>);

<span class="hljs-keyword">const</span> policy = <span class="hljs-keyword">await</span> iam.<span class="hljs-title function_">send</span>(
  <span class="hljs-keyword">new</span> <span class="hljs-title class_">CreatePolicyCommand</span>({
    <span class="hljs-title class_">PolicyName</span>: <span class="hljs-string">&#x27;DeployBotPolicy&#x27;</span>,
    <span class="hljs-title class_">PolicyDocument</span>: <span class="hljs-title class_">JSON</span>.<span class="hljs-title function_">stringify</span>({
      <span class="hljs-title class_">Version</span>: <span class="hljs-string">&#x27;2012-10-17&#x27;</span>,
      <span class="hljs-title class_">Statement</span>: [
        {
          <span class="hljs-title class_">Effect</span>: <span class="hljs-string">&#x27;Allow&#x27;</span>,
          <span class="hljs-title class_">Action</span>: [<span class="hljs-string">&#x27;s3:PutObject&#x27;</span>, <span class="hljs-string">&#x27;s3:DeleteObject&#x27;</span>],
          <span class="hljs-title class_">Resource</span>: <span class="hljs-string">&#x27;arn:aws:s3:::my-frontend-app-assets/*&#x27;</span>,
        },
        {
          <span class="hljs-title class_">Effect</span>: <span class="hljs-string">&#x27;Allow&#x27;</span>,
          <span class="hljs-title class_">Action</span>: [<span class="hljs-string">&#x27;s3:ListBucket&#x27;</span>],
          <span class="hljs-title class_">Resource</span>: <span class="hljs-string">&#x27;arn:aws:s3:::my-frontend-app-assets&#x27;</span>,
        },
        {
          <span class="hljs-title class_">Effect</span>: <span class="hljs-string">&#x27;Allow&#x27;</span>,
          <span class="hljs-title class_">Action</span>: [<span class="hljs-string">&#x27;cloudfront:CreateInvalidation&#x27;</span>],
          <span class="hljs-title class_">Resource</span>: <span class="hljs-string">&#x27;arn:aws:cloudfront::123456789012:distribution/E1A2B3C4D5E6F7&#x27;</span>,
        },
      ],
    }),
  }),
);

<span class="hljs-keyword">await</span> iam.<span class="hljs-title function_">send</span>(
  <span class="hljs-keyword">new</span> <span class="hljs-title class_">AttachUserPolicyCommand</span>({
    <span class="hljs-title class_">UserName</span>: <span class="hljs-string">&#x27;deploy-bot&#x27;</span>,
    <span class="hljs-title class_">PolicyArn</span>: policy.<span class="hljs-property">Policy</span>!.<span class="hljs-property">Arn</span>!,
  }),
);
</code></pre>
<h2 id="checkpoints-نقاط-التحقق"><bdi>Checkpoints </bdi>(نقاط التحقق)</h2>
<ul>
<li>IAM user باسم <code>deploy-bot</code> موجود دون console access</li>
<li>access keys منشأة ومخزّنة بأمان</li>
<li><code>DeployBotPolicy</code> customer managed policy في حسابك</li>
<li>policy تسمح بأربعة actions بالضبط: <code>s3:PutObject</code> و<code>s3:DeleteObject</code> و<code>s3:ListBucket</code> و<code>cloudfront:CreateInvalidation</code></li>
<li>S3 actions محدّدة النطاق عند <code>my-frontend-app-assets</code> (bucket وobjects، بأنماط ARN الصحيحة)</li>
<li>CloudFront action محدّد النطاق عند distribution <code>E1A2B3C4D5E6F7</code></li>
<li>policy مرتبطة بـ IAM user <code>deploy-bot</code></li>
<li>الأمر <code>aws sts get-caller-identity --profile deploy-bot</code> يعيد الهوية الصحيحة</li>
</ul>
<h2 id="failure-diagnosis-تشخيص-الفشل"><bdi>Failure diagnosis </bdi>(تشخيص الفشل)</h2>
<ul>
<li><strong>يفشل <code>aws sts get-caller-identity</code> بخطأ <code>InvalidClientTokenId</code>:</strong> named profile يستخدم زوج access keys خاطئًا، أو نُسخت المفاتيح بشكل خاطئ عند إنشائها.</li>
<li><strong>تفشل أوامر النشر لاحقًا بخطأ <code>AccessDenied</code> على S3:</strong> تحقّق مرة أخرى من أن object actions تستخدم <code>arn:aws:s3:::my-frontend-app-assets/*</code> بينما يستخدم <code>s3:ListBucket</code> bucket ARN دون <code>/*</code>.</li>
<li><strong>يفشل إبطال CloudFront رغم أن مزامنة S3 تعمل:</strong> distribution ARN خاطئ. فـ distribution ARNs تحذف مقطع region ويجب أن تشير إلى <code>E1A2B3C4D5E6F7</code> في الحساب <code>123456789012</code>.</li>
</ul>
<h2 id="stretch-goals-أهداف-إضافية"><bdi>Stretch goals </bdi>(أهداف إضافية)</h2>
<ul>
<li><strong>اختبر الحدود.</strong> جرّب تشغيل أمر لا ينبغي أن يملك بوت النشر وصولًا إليه—مثل <code>aws iam list-users --profile deploy-bot --region us-east-1 --output json</code>. تأكد من حصولك على خطأ <code>AccessDenied</code>. هذه هي policy وهي تؤدي عملها.</li>
<li><strong>أضف عبارة Deny.</strong> أضف statement Deny صريحة تمنع بوت النشر من حذف bucket نفسه (<code>s3:DeleteBucket</code>). تقنيًا، البوت لا يستطيع فعل ذلك أصلًا (فالـ action ليس في statements Allow)، لكن Deny الصريح يعمل كـ <strong>guardrail (حاجز أمان)</strong> حتى لو وسّع شخص ما statements Allow لاحقًا.</li>
<li><strong>استخدم Sids.</strong> إن لم تضمّن حقول <code>Sid</code> في statements policy الخاصة بك، فأضف حقولًا وصفية. فعندما تعود إلى هذه policy بعد ثلاثة أشهر، ستكون <code>&quot;Sid&quot;: &quot;AllowS3DeploySync&quot;</code> أنفع من التحديق في قائمة actions محاولًا تذكر الغرض منها.</li>
</ul>
<p>عندما تجهز، قارن عملك بـ <a href="https://stevekinney.com/courses/aws/iam-policy-solution">الحل: سياسة IAM لبوت النشر</a>.</p>
<h2 id="cleanup-التنظيف"><bdi>Cleanup </bdi>(التنظيف)</h2>
<p>أبقِ <code>deploy-bot</code> موجودًا—ستستخدمه مرة أخرى في درس CI/CD. وعندما تنتهي من الدورة بأكملها، شغّل هذا التسلسل لتفكيك المستخدم. لـ IAM قواعد ترتيب صارمة: عطّل access key، ثم افصل policy، ثم احذف access key، ثم احذف المستخدم. أخطئ خطوة واحدة ويفشل استدعاء <code>delete-user</code> الأخير بخطأ <code>DeleteConflict</code>.</p>
<p>أولًا، اعثر على access key ID (الذي حفظته سابقًا يفي بالغرض أيضًا، لكن هذا يوفّر عليك التنقيب في ملاحظاتك):</p>
<pre><code class="language-bash">aws iam list-access-keys \\
  --user-name deploy-bot \\
  --region us-east-1 \\
  --output json
</code></pre>
<p>ثم عطّل المفتاح وأزله:</p>
<pre><code class="language-bash">aws iam update-access-key \\
  --user-name deploy-bot \\
  --access-key-id AKIAEXAMPLE \\
  --status Inactive \\
  --region us-east-1

aws iam delete-access-key \\
  --user-name deploy-bot \\
  --access-key-id AKIAEXAMPLE \\
  --region us-east-1
</code></pre>
<p>افصل policy واحذفها:</p>
<pre><code class="language-bash">aws iam detach-user-policy \\
  --user-name deploy-bot \\
  --policy-arn arn:aws:iam::123456789012:policy/DeployBotPolicy \\
  --region us-east-1

aws iam delete-policy \\
  --policy-arn arn:aws:iam::123456789012:policy/DeployBotPolicy \\
  --region us-east-1
</code></pre>
<p>أخيرًا، احذف المستخدم:</p>
<pre><code class="language-bash">aws iam delete-user \\
  --user-name deploy-bot \\
  --region us-east-1
</code></pre>
<p>وأزل أيضًا named profile من تهيئة AWS المحلية بفتح <code>~/.aws/credentials</code> و<code>~/.aws/config</code> وحذف قسمَي <code>[deploy-bot]</code>.</p>
`,l={book:s,chapter:"aws",chapterTitle:e,slug:n,title:t,headings:a,html:o};export{s as book,c as chapter,e as chapterTitle,l as default,a as headings,o as html,n as slug,t as title};
