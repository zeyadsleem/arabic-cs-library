const s="kinney",o="aws",n="نشر تطبيقات الويب على AWS",a="iam-policy-solution",t="الحل",p=[{depth:2,id:"why-this-works-لماذا-ينجح-هذا",text:"Why this works (لماذا ينجح هذا)"},{depth:2,id:"the-policy-السياسة",text:"The policy (السياسة)"},{depth:3,id:"why-three-statements-instead-of-one-لماذا-ثلاثة-بيانات-بدلا-من-بيان-واحد",text:"Why three statements instead of one? (لماذا ثلاثة بيانات بدلًا من بيان واحد؟)"},{depth:2,id:"statement-by-statement-breakdown-شرح-البيان-تلو-البيان",text:"Statement-by-statement breakdown (شرح البيان تلو البيان)"},{depth:3,id:"statement-1-allows3objectsync-البيان-1",text:"Statement 1: AllowS3ObjectSync (البيان 1)"},{depth:3,id:"statement-2-allows3listbucket-البيان-2",text:"Statement 2: AllowS3ListBucket (البيان 2)"},{depth:3,id:"statement-3-allowcloudfrontinvalidation-البيان-3",text:"Statement 3: AllowCloudFrontInvalidation (البيان 3)"},{depth:2,id:"full-cli-walkthrough-جولة-كاملة-في-cli",text:"Full CLI walkthrough (جولة كاملة في CLI)"},{depth:3,id:"create-the-user-إنشاء-المستخدم",text:"Create the user (إنشاء المستخدم)"},{depth:3,id:"create-access-keys-إنشاء-مفاتيح-الوصول",text:"Create access keys (إنشاء مفاتيح الوصول)"},{depth:3,id:"create-the-policy-إنشاء-السياسة",text:"Create the policy (إنشاء السياسة)"},{depth:3,id:"attach-the-policy-to-the-user-إرفاق-السياسة-بالمستخدم",text:"Attach the policy to the user (إرفاق السياسة بالمستخدم)"},{depth:3,id:"configure-a-cli-profile-for-the-deploy-bot-تهيئة-ملف-تعريف-cli-لروبوت-النشر",text:"Configure a CLI profile for the deploy bot (تهيئة ملف تعريف CLI لروبوت النشر)"},{depth:3,id:"verify-the-identity-التحقق-من-الهوية",text:"Verify the identity (التحقّق من الهوية)"},{depth:3,id:"test-that-unauthorized-actions-are-denied-اختبار-رفض-الإجراءات-غير-المصرح-بها",text:"Test that unauthorized actions are denied (اختبار رفض الإجراءات غير المصرّح بها)"},{depth:2,id:"stretch-goal-explicit-deny-on-deletebucket-هدف-إضافي-منع-صريح-على-deletebucket",text:"Stretch goal: explicit Deny on DeleteBucket (هدف إضافي: منع صريح على DeleteBucket)"}],l=`<p>إليك السياسة الكاملة، وأوامر CLI لتوصيلها، وشرحًا لكل قرار. سأستعرض كل statement حتى ترى المنطق، لا النتيجة النهائية فقط.</p>
<h2 id="why-this-works-لماذا-ينجح-هذا"><bdi>Why this works </bdi>(لماذا ينجح هذا)</h2>
<ul>
<li>تفصل policy بين أذونات مستوى bucket وأذونات مستوى objects، وهي حيلة IAM الأساسية التي تجعل التحكّم في وصول S3 يبدو أقل اعتباطية.</li>
<li>إذن CloudFront محدّد النطاق بتوزيع واحد، لذا يستطيع <strong>deploy bot (روبوت النشر)</strong> تحديث cache التي يملكها فعلًا فقط.</li>
<li>فحص <code>get-caller-identity</code> الأخير يثبت أنك لم تُنشئ JSON لـ policy فحسب، بل أنشأت <strong>principal (أصلًا)</strong> يمكنه المصادقة ضمن الحدود التي أردتها.</li>
</ul>
<blockquote>
<p><strong>نصيحة</strong></p>
<p>إن أردت نسخة AWS من آليات policies أثناء عملك، فأبقِ <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements.html">مرجع سياسات IAM بصيغة JSON</a> و<a href="https://docs.aws.amazon.com/cli/latest/reference/iam/create-policy.html">مرجع الأمر <code>aws iam create-policy</code></a> مفتوحين.</p>
</blockquote>
<h2 id="the-policy-السياسة"><bdi>The policy </bdi>(السياسة)</h2>
<blockquote>
<p><strong>نصيحة</strong></p>
<p>هذه policy متاحة باسم <a href="https://github.com/stevekinney/scratch-lab/blob/main/policies/iam-policies/deploy-bot-policy.json"><code>deploy-bot-policy.json</code></a> في مستودع Scratch Lab.</p>
</blockquote>
<p>أنشئ ملفًا باسم <code>deploy-bot-policy.json</code>:</p>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;Version&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;2012-10-17&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;Statement&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
    <span class="hljs-punctuation">{</span>
      <span class="hljs-attr">&quot;Sid&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;AllowS3ObjectSync&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Effect&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Allow&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Action&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;s3:PutObject&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-string">&quot;s3:DeleteObject&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Resource&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;arn:aws:s3:::my-frontend-app-assets/*&quot;</span>
    <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
    <span class="hljs-punctuation">{</span>
      <span class="hljs-attr">&quot;Sid&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;AllowS3ListBucket&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Effect&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Allow&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Action&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;s3:ListBucket&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Resource&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;arn:aws:s3:::my-frontend-app-assets&quot;</span>
    <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
    <span class="hljs-punctuation">{</span>
      <span class="hljs-attr">&quot;Sid&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;AllowCloudFrontInvalidation&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Effect&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Allow&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Action&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;cloudfront:CreateInvalidation&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Resource&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;arn:aws:cloudfront::123456789012:distribution/E1A2B3C4D5E6F7&quot;</span>
    <span class="hljs-punctuation">}</span>
  <span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<h3 id="why-three-statements-instead-of-one-لماذا-ثلاثة-بيانات-بدلا-من-بيان-واحد"><bdi>Why three statements instead of one? </bdi>(لماذا ثلاثة بيانات بدلًا من بيان واحد؟)</h3>
<p>يمكنك دمج S3 actions في statement واحد مع كلا resource ARNs، هكذا:</p>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;Version&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;2012-10-17&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;Statement&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
    <span class="hljs-punctuation">{</span>
      <span class="hljs-attr">&quot;Sid&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;AllowS3Deploy&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Effect&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Allow&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Action&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;s3:PutObject&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-string">&quot;s3:DeleteObject&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-string">&quot;s3:ListBucket&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Resource&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;arn:aws:s3:::my-frontend-app-assets&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-string">&quot;arn:aws:s3:::my-frontend-app-assets/*&quot;</span><span class="hljs-punctuation">]</span>
    <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
    <span class="hljs-punctuation">{</span>
      <span class="hljs-attr">&quot;Sid&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;AllowCloudFrontInvalidation&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Effect&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Allow&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Action&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;cloudfront:CreateInvalidation&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Resource&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;arn:aws:cloudfront::123456789012:distribution/E1A2B3C4D5E6F7&quot;</span>
    <span class="hljs-punctuation">}</span>
  <span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<p>تعمل النسختان بشكل متطابق. تقيّم AWS كل action مقابل كل resource في المصفوفات—فـ<code>s3:ListBucket</code> يطابق bucket ARN، و<code>s3:PutObject</code>/<code>s3:DeleteObject</code> يطابقان object ARN. والنسخة المدمجة أكثر إيجازًا. أما النسخة المفصولة فتجعل من الواضح أي actions تخص أي resources. وكلا النهجين مقبول؛ اختر ما يراه فريقك أكثر قابلية للقراءة.</p>
<p>نسخة statements الثلاث أكثر توثيقًا لذاتها قليلًا: كل Sid يخبرك بالضبط بما يخصّه ذلك القسم. وعندما تنمو policy إلى عشرة أو خمسة عشر statements، فإن الوضوح الإضافي يغطّي كلفته.</p>
<h2 id="statement-by-statement-breakdown-شرح-البيان-تلو-البيان"><bdi>Statement-by-statement breakdown </bdi>(شرح البيان تلو البيان)</h2>
<h3 id="statement-1-allows3objectsync-البيان-1"><bdi>Statement 1: AllowS3ObjectSync </bdi>(البيان 1)</h3>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;Sid&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;AllowS3ObjectSync&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;Effect&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Allow&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;Action&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;s3:PutObject&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-string">&quot;s3:DeleteObject&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;Resource&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;arn:aws:s3:::my-frontend-app-assets/*&quot;</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<ul>
<li><strong><code>s3:PutObject</code></strong>—يطلبه <code>aws s3 sync</code> لتحميل الملفات الجديدة أو المتغيّرة.</li>
<li><strong><code>s3:DeleteObject</code></strong>—يطلبه <code>aws s3 sync --delete</code> لإزالة الملفات من S3 التي لم تعد موجودة في دليل البناء المحلي. وبدونه، تتراكم الملفات القديمة في bucket الخاص بك.</li>
<li><strong>resource ينتهي بـ<code>/*</code></strong>—تعمل هذه actions على objects فردية داخل bucket، لا على bucket نفسه. و<strong>wildcard (نمط البدل)</strong> <code>/*</code> يطابق كل object key في bucket.</li>
</ul>
<p>ما لا تسمح به: <code>s3:GetObject</code> (قراءة الملفات مرة أخرى)، أو <code>s3:DeleteBucket</code> (حذف الحاوية نفسها)، أو أي S3 action آخر. يستطيع deploy bot دفع الملفات وإزالة القديم منها. هذا كل شيء.</p>
<h3 id="statement-2-allows3listbucket-البيان-2"><bdi>Statement 2: AllowS3ListBucket </bdi>(البيان 2)</h3>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;Sid&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;AllowS3ListBucket&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;Effect&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Allow&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;Action&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;s3:ListBucket&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;Resource&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;arn:aws:s3:::my-frontend-app-assets&quot;</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<ul>
<li><strong><code>s3:ListBucket</code></strong>—يطلبه <code>aws s3 sync</code> لمقارنة الدليل المحلي بما هو موجود بالفعل في bucket. وبدون إذن السرد، لا يستطيع sync تحديد الملفات التي يجب تحميلها أو حذفها.</li>
<li><strong>resource بلا <code>/*</code></strong>—<code>ListBucket</code> عملية على مستوى bucket، لا على مستوى object. ويشير ARN إلى bucket نفسه.</li>
</ul>
<p>هذا هو الفرق الذي يوقع الناس في الخطأ أكثر من غيره. وكما ورد في <a href="https://stevekinney.com/courses/aws/writing-your-first-iam-policy">كتابة أول سياسة IAM لك</a>، فإن الخلط بين bucket ARN وobject ARN هو السبب الأكثر شيوعًا لجلسات تصحيح «policy لا تعمل».</p>
<h3 id="statement-3-allowcloudfrontinvalidation-البيان-3"><bdi>Statement 3: AllowCloudFrontInvalidation </bdi>(البيان 3)</h3>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;Sid&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;AllowCloudFrontInvalidation&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;Effect&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Allow&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;Action&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;cloudfront:CreateInvalidation&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;Resource&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;arn:aws:cloudfront::123456789012:distribution/E1A2B3C4D5E6F7&quot;</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<ul>
<li><strong><code>cloudfront:CreateInvalidation</code></strong>—يخبر CloudFront بإبطال النسخ المخزّنة مؤقتًا من ملفاتك في مواقع الحافة حول العالم حتى يرى المستخدمون أحدث نشر.</li>
<li><strong>resource يستهدف distribution واحدًا محدّدًا</strong>—لا يستطيع deploy bot إبطال cache إلا هذا distribution، ولا أي distribution آخر في الحساب.</li>
<li><strong>لا region في ARN</strong>—CloudFront خدمة عالمية، لذا فمقطع region في ARN فارغ (<code>::</code> بين <code>cloudfront</code> ومعرّف الحساب).</li>
</ul>
<p>ما لا تسمح به: <code>cloudfront:UpdateDistribution</code> (تغيير إعدادات distribution)، أو <code>cloudfront:DeleteDistribution</code> (إزالة distribution)، أو الإبطال على distributions أخرى. يستطيع deploy bot مسح cache. وانتهى الأمر.</p>
<h2 id="full-cli-walkthrough-جولة-كاملة-في-cli"><bdi>Full CLI walkthrough </bdi>(جولة كاملة في CLI)</h2>
<p>إليك كل الأوامر بالتسلسل:</p>
<h3 id="create-the-user-إنشاء-المستخدم"><bdi>Create the user </bdi>(إنشاء المستخدم)</h3>
<pre><code class="language-bash">aws iam create-user \\
  --user-name deploy-bot \\
  --region us-east-1 \\
  --output json
</code></pre>
<h3 id="create-access-keys-إنشاء-مفاتيح-الوصول"><bdi>Create access keys </bdi>(إنشاء مفاتيح الوصول)</h3>
<pre><code class="language-bash">aws iam create-access-key \\
  --user-name deploy-bot \\
  --region us-east-1 \\
  --output json
</code></pre>
<p>احفظ <code>AccessKeyId</code> و<code>SecretAccessKey</code> من الاستجابة.</p>
<h3 id="create-the-policy-إنشاء-السياسة"><bdi>Create the policy </bdi>(إنشاء السياسة)</h3>
<pre><code class="language-bash">aws iam create-policy \\
  --policy-name DeployBotPolicy \\
  --policy-document file://deploy-bot-policy.json \\
  --region us-east-1 \\
  --output json
</code></pre>
<p>تتضمّن الاستجابة policy ARN:</p>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;Policy&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;PolicyName&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;DeployBotPolicy&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;PolicyId&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;ANPAIOSFODNN7EXAMPLE&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;Arn&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;arn:aws:iam::123456789012:policy/DeployBotPolicy&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;Path&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;/&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;DefaultVersionId&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;v1&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;AttachmentCount&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">0</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;IsAttachable&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;CreateDate&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;2026-03-18T00:00:00Z&quot;</span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<h3 id="attach-the-policy-to-the-user-إرفاق-السياسة-بالمستخدم"><bdi>Attach the policy to the user </bdi>(إرفاق السياسة بالمستخدم)</h3>
<pre><code class="language-bash">aws iam attach-user-policy \\
  --user-name deploy-bot \\
  --policy-arn arn:aws:iam::123456789012:policy/DeployBotPolicy \\
  --region us-east-1 \\
  --output json
</code></pre>
<h3 id="configure-a-cli-profile-for-the-deploy-bot-تهيئة-ملف-تعريف-cli-لروبوت-النشر"><bdi>Configure a CLI profile for the deploy bot </bdi>(تهيئة ملف تعريف CLI لروبوت النشر)</h3>
<pre><code class="language-bash">aws configure --profile deploy-bot
</code></pre>
<p>أدخل access key ID، وsecret access key، و<code>us-east-1</code>، و<code>json</code>.</p>
<h3 id="verify-the-identity-التحقق-من-الهوية"><bdi>Verify the identity </bdi>(التحقّق من الهوية)</h3>
<pre><code class="language-bash">aws sts get-caller-identity \\
  --profile deploy-bot \\
  --region us-east-1 \\
  --output json
</code></pre>
<p>المخرجات المتوقّعة:</p>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;UserId&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;AIDAIOSFODNN7EXAMPLE&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;Account&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;123456789012&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;Arn&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;arn:aws:iam::123456789012:user/deploy-bot&quot;</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<h3 id="test-that-unauthorized-actions-are-denied-اختبار-رفض-الإجراءات-غير-المصرح-بها"><bdi>Test that unauthorized actions are denied </bdi>(اختبار رفض الإجراءات غير المصرّح بها)</h3>
<pre><code class="language-bash">aws iam list-users \\
  --profile deploy-bot \\
  --region us-east-1 \\
  --output json
</code></pre>
<p>المتوقّع: خطأ <code>AccessDenied</code>. وهذا سلوك صحيح—فـ deploy bot لا يملك أذونات IAM. والـ policy تفعل بالضبط ما ينبغي.</p>
<h2 id="stretch-goal-explicit-deny-on-deletebucket-هدف-إضافي-منع-صريح-على-deletebucket"><bdi>Stretch goal: explicit Deny on DeleteBucket </bdi>(هدف إضافي: منع صريح على DeleteBucket)</h2>
<p>إن كنت قد حاولت الهدف الإضافي بإضافة <strong>explicit deny (منع صريح)</strong> لـ<code>s3:DeleteBucket</code>، فهذا ما يبدو عليه:</p>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;Version&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;2012-10-17&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;Statement&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
    <span class="hljs-punctuation">{</span>
      <span class="hljs-attr">&quot;Sid&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;AllowS3ObjectSync&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Effect&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Allow&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Action&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;s3:PutObject&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-string">&quot;s3:DeleteObject&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Resource&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;arn:aws:s3:::my-frontend-app-assets/*&quot;</span>
    <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
    <span class="hljs-punctuation">{</span>
      <span class="hljs-attr">&quot;Sid&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;AllowS3ListBucket&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Effect&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Allow&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Action&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;s3:ListBucket&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Resource&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;arn:aws:s3:::my-frontend-app-assets&quot;</span>
    <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
    <span class="hljs-punctuation">{</span>
      <span class="hljs-attr">&quot;Sid&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;AllowCloudFrontInvalidation&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Effect&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Allow&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Action&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;cloudfront:CreateInvalidation&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Resource&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;arn:aws:cloudfront::123456789012:distribution/E1A2B3C4D5E6F7&quot;</span>
    <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
    <span class="hljs-punctuation">{</span>
      <span class="hljs-attr">&quot;Sid&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;DenyBucketDeletion&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Effect&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Deny&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Action&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;s3:DeleteBucket&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Resource&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;arn:aws:s3:::my-frontend-app-assets&quot;</span>
    <span class="hljs-punctuation">}</span>
  <span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<p>statement <code>DenyBucketDeletion</code> زائد تقنيًا هنا—فـ deploy bot لا يملك أي Allow لـ<code>s3:DeleteBucket</code>، فهو ممنوع ضمنًا بالفعل. لكن كما نوقش في <a href="https://stevekinney.com/courses/aws/principle-of-least-privilege">مبدأ أقل امتياز</a>، تعمل statements المنع الصريح كـ<strong>guardrails (حواجز أمان)</strong>. فإن عدّل أحدهم هذه السياسة لاحقًا وأضاف <code>s3:*</code> إلى statement Allow بالخطأ، فسيظل المنع الصريح يمنع حذف bucket. دفاع في العمق.</p>
`,c={book:s,chapter:"aws",chapterTitle:n,slug:a,title:t,headings:p,html:l};export{s as book,o as chapter,n as chapterTitle,c as default,p as headings,l as html,a as slug,t as title};
