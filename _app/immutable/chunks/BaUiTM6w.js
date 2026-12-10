const s="kinney",e="aws",n="نشر تطبيقات الويب على AWS",t="principle-of-least-privilege",a="مبدأ الامتياز الأقل",o=[{depth:2,id:"why-it-matters-لماذا-يهم-هذا",text:"Why it matters (لماذا يهم هذا)"},{depth:2,id:"the-wildcard-problem-مشكلة-علامة-البدل",text:"The wildcard problem (مشكلة علامة البدل)"},{depth:3,id:"wildcard-actions-إجراءات-بعلامة-بدل",text:"Wildcard actions (إجراءات بعلامة بدل)"},{depth:3,id:"wildcard-resources-موارد-بعلامة-بدل",text:"Wildcard resources (موارد بعلامة بدل)"},{depth:2,id:"refining-a-policy-in-practice-تحسين-السياسة-عمليا",text:"Refining a policy in practice (تحسين السياسة عمليًا)"},{depth:3,id:"start-with-what-you-need-to-do-ابدأ-بما-تحتاج-إلى-فعله",text:"Start with what you need to do (ابدأ بما تحتاج إلى فعله)"},{depth:3,id:"map-commands-to-actions-اربط-الأوامر-بالإجراءات",text:"Map commands to actions (اربط الأوامر بالإجراءات)"},{depth:3,id:"scope-resources-to-specific-arns-تضييق-الموارد-إلى-arns-محددة",text:"Scope resources to specific ARNs (تضييق الموارد إلى ARNs محددة)"},{depth:3,id:"write-the-policy-اكتب-السياسة",text:"Write the policy (اكتب السياسة)"},{depth:3,id:"test-and-iterate-اختبر-وكرر",text:"Test and iterate (اختبر وكرّر)"},{depth:2,id:"common-patterns-for-frontend-deployments-أنماط-شائعة-لعمليات-نشر-الواجهة-الأمامية",text:"Common patterns for frontend deployments (أنماط شائعة لعمليات نشر الواجهة الأمامية)"},{depth:3,id:"static-site-deployer-ناشر-موقع-ثابت",text:"Static site deployer (ناشر موقع ثابت)"},{depth:3,id:"lambda-execution-role-دور-تنفيذ-lambda",text:"Lambda execution role (دور تنفيذ Lambda)"},{depth:3,id:"read-only-viewer-عارض-للقراءة-فقط",text:"Read-only viewer (عارض للقراءة فقط)"},{depth:2,id:"the-rule-of-thumb-القاعدة-العامة",text:"The rule of thumb (القاعدة العامة)"}],c=`<p>ثمة نمط مُغري ستقابله لحظة تعترضك IAM: تُرفق <code>AdministratorAccess</code>، فيعمل كل شيء، وتكمل حياتك. لقد فعلتها. الجميع فعلها. وهي تعمل جيدًا إلى أن تتوقف عن العمل—إلى أن يتسرب <strong>access key (مفتاح وصول)</strong>، أو تكون في <strong>Lambda function (دالة Lambda)</strong> علة تسمح لمدخلات المستخدم بالوصول إلى استدعاء SDK، أو يحذف مطوّر مبتدئ قاعدة بيانات إنتاجية عن غير قصد لأن روبوت CI لديه أذونات لم يحتجها يومًا.</p>
<p>إن أردت الاطلاع على نسخة AWS المرجعية للنموذج نفسه أثناء قراءتك، فإن <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html">دليل مستخدم IAM</a> و<a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html">دليل أفضل ممارسات IAM</a> يستحقان أن يبقيا مفتوحين.</p>
<p>يقول <strong>principle of least privilege (مبدأ الامتياز الأقل)</strong>: امنح فقط الأذونات اللازمة لإنجاز مهمة، ولا شيء أكثر. يبدو الأمر بديهيًا حين تقوله بصوت عالٍ: لا تعطِ المتدرّب كلمة مرور root user. لكن عمليًا، يتطلب least privilege انضباطًا—فمن الأسهل الإفراط في المنح من تحديد الإجراءات الخمسة بالضبط التي تحتاجها خدمة ما.</p>
<h2 id="why-it-matters-لماذا-يهم-هذا"><bdi>Why it matters </bdi>(لماذا يهم هذا)</h2>
<p>على Vercel أو Netlify، تكون الأذونات <em>في الغالب</em> غير مرئية. تدير المنصة الوصول إلى بنيتها التحتية، وتتفاعل أنت عبر واجهة مقيّدة. أما على AWS، فأنت مشغّل المنصة. كل <strong>IAM user (مستخدم IAM)</strong>، وكل <strong>Lambda execution role (دور تنفيذ Lambda)</strong>، وكل <strong>credentials (بيانات الاعتماد)</strong> لخط أنابيب CI هي <strong>attack surface (سطح هجوم)</strong>. وكلما اتسعت الأذونات، كبر <strong>blast radius (نطاق الأثر)</strong> عند حدوث خطأ.</p>
<p>تأمّل هذا السيناريو: خط أنابيب GitHub Actions لديك يستخدم IAM user لديه <code>AdministratorAccess</code> لنشر واجهتك الأمامية. وعملية النشر لا تحتاج إلا إلى مزامنة الملفات مع S3 وإبطال ذاكرة CloudFront المؤقتة—إجراءين فقط. لكن بيانات الاعتماد لديها وصول إلى كل شيء: جداول DynamoDB، ودوال Lambda، وIAM نفسه، والفوترة. وإذا تسرّب access key ذلك (والمفاتيح تتسرب—في السجلات، وفي رسائل الأخطاء، وفي عمليات الالتزام غير المقصودة)، فإن المهاجم يرث قوة غير محدودة.</p>
<p>قارن ذلك الآن بـ IAM user تسمح policy الخاصة به بـ <code>s3:PutObject</code> و<code>s3:DeleteObject</code> و<code>s3:ListBucket</code> و<code>cloudfront:CreateInvalidation</code> بالضبط على <strong>bucket (حاوية)</strong> واحد وتوزيع واحد. وإذا تسرّب ذلك المفتاح، يستطيع المهاجم دفع ملفات إلى bucket واحد وإبطال ذاكرة مؤقتة واحدة. سيئ، لكنه محصور. والفرق هو كل شيء.</p>
<h2 id="the-wildcard-problem-مشكلة-علامة-البدل"><bdi>The wildcard problem </bdi>(مشكلة علامة البدل)</h2>
<p><strong>wildcards (علامات البدل)</strong> هي الطريقة الأكثر شيوعًا التي تصبح بها policies مفرطة في السماح. وهناك نوعان:</p>
<h3 id="wildcard-actions-إجراءات-بعلامة-بدل"><bdi>Wildcard actions </bdi>(إجراءات بعلامة بدل)</h3>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;Version&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;2012-10-17&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;Statement&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
    <span class="hljs-punctuation">{</span>
      <span class="hljs-attr">&quot;Effect&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Allow&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Action&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;s3:*&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Resource&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;*&quot;</span>
    <span class="hljs-punctuation">}</span>
  <span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<p>تسمح هذه policy بكل action في S3 على كل S3 resource في حسابك. وهذا يشمل <code>s3:DeleteBucket</code>، و<code>s3:PutBucketPolicy</code> (الذي يمكنه جعل bucket الخاصة بك عامة)، و<code>s3:GetObject</code> على buckets لم تكن تنوي كشفها. و<code>*</code> في Action منحة شاملة.</p>
<h3 id="wildcard-resources-موارد-بعلامة-بدل"><bdi>Wildcard resources </bdi>(موارد بعلامة بدل)</h3>
<p>حتى إذا ضيّقت actions، فقد يكون resource بعلامة بدل خطيرًا:</p>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;Version&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;2012-10-17&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;Statement&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
    <span class="hljs-punctuation">{</span>
      <span class="hljs-attr">&quot;Effect&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Allow&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Action&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;s3:GetObject&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-string">&quot;s3:PutObject&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Resource&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;*&quot;</span>
    <span class="hljs-punctuation">}</span>
  <span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<p>هذا يسمح بقراءة الملفات وكتابتها في <em>كل</em> S3 bucket في حسابك. فإذا كانت لديك bucket للسجلات، وbucket للبيانات، وbucket للأصول، فإن هذه policy تمنح الوصول إلى الثلاث. والإصلاح هو تضييق resource على bucket المحدد:</p>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;Version&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;2012-10-17&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;Statement&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
    <span class="hljs-punctuation">{</span>
      <span class="hljs-attr">&quot;Effect&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Allow&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Action&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;s3:GetObject&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-string">&quot;s3:PutObject&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Resource&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;arn:aws:s3:::my-frontend-app-assets/*&quot;</span>
    <span class="hljs-punctuation">}</span>
  <span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<blockquote>
<p><strong>تحذير</strong></p>
<p>بعض actions في IAM لا تدعم <strong>resource-level restrictions (القيود على مستوى المورد)</strong>. فمثلًا، لا يمكن لـ <code>s3:ListAllMyBuckets</code> استخدام إلا <code>&quot;Resource&quot;: &quot;*&quot;</code> لأنه يعمل على كل buckets بحكم التعريف. وعندما تخبرك AWS أن action لا يدعم resource-level restrictions، فاستخدم <code>*</code> لذلك action تحديدًا—لكن لا تستخدم ذلك أبدًا ذريعةً لوضع wildcard على كل شيء آخر.</p>
</blockquote>
<h2 id="refining-a-policy-in-practice-تحسين-السياسة-عمليا"><bdi>Refining a policy in practice </bdi>(تحسين السياسة عمليًا)</h2>
<p>إليك سير عمل واقعيًا للوصول إلى least privilege:</p>
<h3 id="start-with-what-you-need-to-do-ابدأ-بما-تحتاج-إلى-فعله"><bdi>Start with what you need to do </bdi>(ابدأ بما تحتاج إلى فعله)</h3>
<p>اسأل نفسك: أي أوامر سيشغّلها هذا المستخدم أو هذه الخدمة؟ بالنسبة إلى خط أنابيب نشر واجهة أمامية، الجواب هو:</p>
<ul>
<li><code>aws s3 sync ./build s3://my-frontend-app-assets</code>—يرفع الملفات إلى S3</li>
<li><code>aws cloudfront create-invalidation</code>—يمسح ذاكرة CDN المؤقتة</li>
</ul>
<h3 id="map-commands-to-actions-اربط-الأوامر-بالإجراءات"><bdi>Map commands to actions </bdi>(اربط الأوامر بالإجراءات)</h3>
<p>كل أمر CLI يُقابل action واحدًا أو أكثر:</p>
<table>
<thead>
<tr>
<th>أمر CLI</th>
<th>IAM actions</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>aws s3 sync</code> (رفع + حذف)</td>
<td><code>s3:PutObject</code>، <code>s3:DeleteObject</code>، <code>s3:ListBucket</code></td>
</tr>
<tr>
<td><code>aws cloudfront create-invalidation</code></td>
<td><code>cloudfront:CreateInvalidation</code></td>
</tr>
</tbody>
</table>
<h3 id="scope-resources-to-specific-arns-تضييق-الموارد-إلى-arns-محددة"><bdi>Scope resources to specific ARNs </bdi>(تضييق الموارد إلى ARNs محددة)</h3>
<p>لا تستخدم <code>*</code>. حدّد resources بدقة:</p>
<ul>
<li>S3 bucket: <code>arn:aws:s3:::my-frontend-app-assets</code> (لـ <code>ListBucket</code>)</li>
<li>كائنات S3: <code>arn:aws:s3:::my-frontend-app-assets/*</code> (لـ <code>PutObject</code> و<code>DeleteObject</code>)</li>
<li>توزيع CloudFront: <code>arn:aws:cloudfront::123456789012:distribution/E1A2B3C4D5E6F7</code></li>
</ul>
<h3 id="write-the-policy-اكتب-السياسة"><bdi>Write the policy </bdi>(اكتب السياسة)</h3>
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
      <span class="hljs-attr">&quot;Sid&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;AllowCacheInvalidation&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Effect&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Allow&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Action&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;cloudfront:CreateInvalidation&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Resource&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;arn:aws:cloudfront::123456789012:distribution/E1A2B3C4D5E6F7&quot;</span>
    <span class="hljs-punctuation">}</span>
  <span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<h3 id="test-and-iterate-اختبر-وكرر"><bdi>Test and iterate </bdi>(اختبر وكرّر)</h3>
<p>شغّل الأوامر بالـ policy الجديدة. فإذا فشل شيء بخطأ <code>AccessDenied</code>، تخبرك رسالة الخطأ عادةً بالـ action الذي رُفض. أضف ذلك action تحديدًا—ولا تتوسّع إلى <code>s3:*</code> لأن شيئًا واحدًا لم يعمل.</p>
<blockquote>
<p><strong>نصيحة</strong></p>
<p>يسجّل AWS CloudTrail كل استدعاء API يُجرى في حسابك، بما في ذلك الإجراءات التي استُدعيت فعليًا. فإذا لم تكن متأكدًا من الإجراءات التي تحتاجها خدمة ما، فأرفق policy أوسع مؤقتًا، وشغّل سير العمل، ثم راجع CloudTrail لترى بالضبط أي إجراءات استُدعيت. وضيّق policy لتطابقها. هذه طريقة مشروعة للوصول إلى least privilege—المفتاح هو أن تضيّقها فعلًا بعد ذلك، لا أن تترك الـ policy الواسعة في مكانها.</p>
<p>وبالنسبة إلى IAM roles وIAM users تحديدًا، يُظهر <strong>IAM Access Advisor</strong> (في وحدة تحكم IAM ضمن تفاصيل الهوية، وعبر <code>aws iam generate-service-last-accessed-details</code>) الخدمات التي <em>استخدمتها</em> الهوية فعليًا في آخر فترة تتبع. وهو أسرع مسار لرصد الخدمات المرفقة عبر <code>AdministratorAccess</code> التي لم تلمسها الهوية قط. ابدأ بـ Access Advisor للحصول على قائمة سريعة، واستخدم CloudTrail عندما تحتاج إلى أسماء <code>Action</code> المحددة.</p>
</blockquote>
<h2 id="common-patterns-for-frontend-deployments-أنماط-شائعة-لعمليات-نشر-الواجهة-الأمامية"><bdi>Common patterns for frontend deployments </bdi>(أنماط شائعة لعمليات نشر الواجهة الأمامية)</h2>
<p>إليك بعض أنماط least-privilege policies التي ستقابلها في هذه الدورة:</p>
<h3 id="static-site-deployer-ناشر-موقع-ثابت"><bdi>Static site deployer </bdi>(ناشر موقع ثابت)</h3>
<p><strong>يحتاج إلى</strong>: دفع الملفات إلى S3، وإبطال ذاكرة CloudFront المؤقتة.</p>
<p><strong>actions (الإجراءات)</strong>: <code>s3:PutObject</code>، و<code>s3:DeleteObject</code>، و<code>s3:ListBucket</code>، و<code>cloudfront:CreateInvalidation</code>.</p>
<h3 id="lambda-execution-role-دور-تنفيذ-lambda"><bdi>Lambda execution role </bdi>(دور تنفيذ Lambda)</h3>
<p><strong>يحتاج إلى</strong>: كتابة السجلات (إلزامي لأي Lambda)، إضافة إلى أي خدمات AWS تستدعيها الدالة.</p>
<p><strong>actions</strong>: <code>logs:CreateLogGroup</code>، و<code>logs:CreateLogStream</code>، و<code>logs:PutLogEvents</code>. أضف فقط إجراءات الخدمة المحددة التي تحتاجها الدالة—<code>dynamodb:GetItem</code> لقراءة البيانات، و<code>s3:GetObject</code> لقراءة الملفات، وهكذا.</p>
<h3 id="read-only-viewer-عارض-للقراءة-فقط"><bdi>Read-only viewer </bdi>(عارض للقراءة فقط)</h3>
<p><strong>يحتاج إلى</strong>: عرض resources في وحدة التحكم دون تعديل أي شيء.</p>
<p>توفر AWS managed policy تسمى <code>ReadOnlyAccess</code> لهذا الغرض، لكنها قد تكون أوسع من اللازم. فإذا كان شخص ما يحتاج فقط إلى رؤية S3 وCloudFront، فضيِّقها على هاتين الخدمتين.</p>
<h2 id="the-rule-of-thumb-القاعدة-العامة"><bdi>The rule of thumb </bdi>(القاعدة العامة)</h2>
<p>عند الشك، ارفض. يمكنك دائمًا إضافة أذونات لاحقًا عندما ينكسر شيء بخطأ <code>AccessDenied</code>. لكنك لا تستطيع التراجع عن خرق بيانات لأن روبوت النشر لديك كان يملك أذونات <code>iam:CreateUser</code> لم يحتجها قط.</p>
<p>ابدأ ضيّقًا. أضف actions واحدًا تلو الآخر. ضيّق الموارد دائمًا إلى ARNs محددة. تعامل مع كل wildcard كرائحة شيفرة تحتاج إلى تبرير.</p>
<p>هذه ليست نصيحة أمنية نظرية—بل هي الانضباط العملي الذي يفصل بين «نشرت موقعًا على AWS» و«نشرت موقعًا على AWS ولم أنتهِ على الصفحة الأولى لـ Hacker News بسبب تسرّب بيانات اعتماد». وبصراحة، الأمر يستحق عشر دقائق إضافية.</p>
`,p={book:s,chapter:"aws",chapterTitle:n,slug:t,title:a,headings:o,html:c};export{s as book,e as chapter,n as chapterTitle,p as default,o as headings,c as html,t as slug,a as title};
