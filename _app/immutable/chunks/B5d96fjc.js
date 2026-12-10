const s="kinney",c="aws",a="نشر تطبيقات الويب على AWS",n="acm-certificate-solution",t="الحل",o=[{depth:2,id:"why-this-works-لماذا-ينجح-هذا",text:"Why this works (لماذا ينجح هذا)"},{depth:2,id:"request-the-certificate-طلب-الشهادة",text:"Request the certificate (طلب الشهادة)"},{depth:2,id:"retrieve-the-validation-records-استرجاع-سجلات-التحقق",text:"Retrieve the validation records (استرجاع سجلات التحقّق)"},{depth:2,id:"add-the-validation-records-to-dns-إضافة-سجلات-التحقق-إلى-dns",text:"Add the validation records to DNS (إضافة سجلات التحقّق إلى DNS)"},{depth:3,id:"option-a-route-53-cli-الخيار-أ-route-53-عبر-cli",text:"Option A: Route 53 CLI (الخيار أ: Route 53 عبر CLI)"},{depth:3,id:"option-b-route-53-console-shortcut-الخيار-ب-route-53-اختصار-وحدة-التحكم",text:"Option B: Route 53 console shortcut (الخيار ب: Route 53 اختصار وحدة التحكّم)"},{depth:3,id:"option-c-external-dns-provider-الخيار-ج-مزود-dns-خارجي",text:"Option C: external DNS provider (الخيار ج: مزوّد DNS خارجي)"},{depth:3,id:"verify-the-record-exists-التحقق-من-وجود-السجل",text:"Verify the record exists (التحقّق من وجود السجل)"},{depth:2,id:"wait-for-validation-انتظار-التحقق",text:"Wait for validation (انتظار التحقّق)"},{depth:2,id:"verify-the-certificate-التحقق-من-الشهادة",text:"Verify the certificate (التحقّق من الشهادة)"},{depth:2,id:"summary-الملخص",text:"Summary (الملخّص)"},{depth:2,id:"cleanup-التنظيف",text:"Cleanup (التنظيف)"}],e=`<p>هذا هو حلّ <a href="https://stevekinney.com/courses/aws/acm-certificate-exercise">تمرين شهادة ACM</a>. تتضمّن كل خطوة الأوامر الدقيقة والمخرجات المتوقّعة. وإن اختلفت مخرجاتك، فالملاحظات التي تلي كل أمر تشرح ما ينبغي فحصه.</p>
<blockquote>
<p><strong>نصيحة</strong></p>
<p>إن أردت أن تُبقي نسخة AWS من سير عمل التحقّق مفتوحة أثناء عملك، فأبقِ <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html">دليل مستخدم AWS Certificate Manager</a> قريبًا منك. فهو أسرع طريقة للتأكّد من سلامة مسار وحدة التحكّم عندما تعيد ACM تحريك الأزرار مرة أخرى.</p>
</blockquote>
<h2 id="why-this-works-لماذا-ينجح-هذا"><bdi>Why this works </bdi>(لماذا ينجح هذا)</h2>
<ul>
<li>لا تُصدر ACM <strong>certificate (شهادة)</strong> إلا بعد أن يُثبت DNS أنك تتحكّم ب<strong>domain (نطاق)</strong>، ولهذا فإن <strong>validation record (سجل التحقّق)</strong> هو البوّابة الحقيقية في سير العمل هذا.</li>
<li>إبقاء الـ certificate في <code>us-east-1</code> يجعلها متوافقة مع شرط CloudFront الإقليمي، بدلًا من إنشاء certificate لا تستطيع ربطها لاحقًا.</li>
<li>يبقى التجديد تلقائيًا ما دام validation record موجودًا في DNS وما دامت الـ certificate مرتبطة بخدمة AWS.</li>
</ul>
<h2 id="request-the-certificate-طلب-الشهادة"><bdi>Request the certificate </bdi>(طلب الشهادة)</h2>
<pre><code class="language-bash">aws acm request-certificate \\
  --domain-name example.com \\
  --subject-alternative-names <span class="hljs-string">&quot;*.example.com&quot;</span> \\
  --validation-method DNS \\
  --region us-east-1 \\
  --output json
</code></pre>
<p><strong>المخرجات المتوقّعة:</strong></p>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;CertificateArn&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;arn:aws:acm:us-east-1:123456789012:certificate/a1b2c3d4-e5f6-7890-abcd-ef1234567890&quot;</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<p>خزّن ARN في متغيّر حتى لا تضطر إلى نسخه ولصقه في كل أمر لاحق:</p>
<pre><code class="language-bash">CERT_ARN=<span class="hljs-string">&quot;arn:aws:acm:us-east-1:123456789012:certificate/a1b2c3d4-e5f6-7890-abcd-ef1234567890&quot;</span>
</code></pre>
<p>أو التقطه في خطوة واحدة:</p>
<pre><code class="language-bash">CERT_ARN=$(aws acm request-certificate \\
  --domain-name example.com \\
  --subject-alternative-names <span class="hljs-string">&quot;*.example.com&quot;</span> \\
  --validation-method DNS \\
  --region us-east-1 \\
  --output text)

<span class="hljs-built_in">echo</span> <span class="hljs-string">&quot;<span class="hljs-variable">$CERT_ARN</span>&quot;</span>
</code></pre>
<p><strong>إن حدث خطأ ما:</strong></p>
<ul>
<li><code>An error occurred (AccessDeniedException)</code>: مستخدم IAM لديك لا يملك أذونات <code>acm:RequestCertificate</code>. وإن كنت تستخدم المستخدم الإداري من <a href="https://stevekinney.com/courses/aws/creating-and-securing-an-aws-account">إنشاء حساب AWS وتأمينه</a>، فلا ينبغي أن يحدث هذا. تحقّق من أن ملف تعريف CLI لديك مهيّأ بشكل صحيح.</li>
<li><code>An error occurred (LimitExceededException)</code>: لقد بلغت حدّ <strong>ACM certificates (شهادات ACM)</strong> لحسابك (الافتراضي 2,500 لكل منطقة). وهذا غير مرجّح في حساب جديد، لكن إن حدث فاحذف الـ certificates غير المستخدمة عبر <code>aws acm delete-certificate</code>.</li>
</ul>
<h2 id="retrieve-the-validation-records-استرجاع-سجلات-التحقق"><bdi>Retrieve the validation records </bdi>(استرجاع سجلات التحقّق)</h2>
<pre><code class="language-bash">aws acm describe-certificate \\
  --certificate-arn <span class="hljs-string">&quot;<span class="hljs-variable">$CERT_ARN</span>&quot;</span> \\
  --region us-east-1 \\
  --output json \\
  --query <span class="hljs-string">&quot;Certificate.DomainValidationOptions[*].{Domain:DomainName,RecordName:ResourceRecord.Name,RecordType:ResourceRecord.Type,RecordValue:ResourceRecord.Value,Status:ValidationStatus}&quot;</span>
</code></pre>
<p><strong>المخرجات المتوقّعة:</strong></p>
<pre><code class="language-json"><span class="hljs-punctuation">[</span>
  <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;Domain&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;example.com&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;RecordName&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;_abc123.example.com.&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;RecordType&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;CNAME&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;RecordValue&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;_def456.acm-validations.aws.&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;Status&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;PENDING_VALIDATION&quot;</span>
  <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
  <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;Domain&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;*.example.com&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;RecordName&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;_abc123.example.com.&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;RecordType&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;CNAME&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;RecordValue&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;_def456.acm-validations.aws.&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;Status&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;PENDING_VALIDATION&quot;</span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">]</span>
</code></pre>
<p>لاحظ أن <code>example.com</code> و<code>*.example.com</code> كثيرًا ما يتشاركان <strong>CNAME record (سجل CNAME)</strong> نفسه لأنهما يشتركان في الـ domain الأب. ولا تحتاج إلى إضافته إلا مرة واحدة.</p>
<p><strong>إن كانت حقول <code>ResourceRecord</code> مفقودة:</strong> قد يستغرق ظهور CNAME records بضع ثوانٍ بعد طلب الـ certificate. انتظر 10 ثوانٍ ثم شغّل الأمر مرة أخرى.</p>
<h2 id="add-the-validation-records-to-dns-إضافة-سجلات-التحقق-إلى-dns"><bdi>Add the validation records to DNS </bdi>(إضافة سجلات التحقّق إلى DNS)</h2>
<h3 id="option-a-route-53-cli-الخيار-أ-route-53-عبر-cli"><bdi>Option A: Route 53 CLI </bdi>(الخيار أ: Route 53 عبر CLI)</h3>
<p>إن كان DNS نطاقك مستضافًا في Route 53، فابحث أولًا عن معرّف <strong>hosted zone (منطقة مستضافة)</strong>:</p>
<pre><code class="language-bash">aws route53 list-hosted-zones \\
  --output json \\
  --query <span class="hljs-string">&quot;HostedZones[?Name==&#x27;example.com.&#x27;].{Id:Id,Name:Name}&quot;</span>
</code></pre>
<pre><code class="language-json"><span class="hljs-punctuation">[</span>
  <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;Id&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;/hostedzone/Z1234567890ABC&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;Name&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;example.com.&quot;</span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">]</span>
</code></pre>
<p>ثم أنشئ validation record. استبدل <code>Name</code> و<code>Value</code> بالقيم الفعلية من الخطوة 2:</p>
<pre><code class="language-bash">aws route53 change-resource-record-sets \\
  --hosted-zone-id Z1234567890ABC \\
  --output json \\
  --change-batch <span class="hljs-string">&#x27;{
    &quot;Changes&quot;: [
      {
        &quot;Action&quot;: &quot;UPSERT&quot;,
        &quot;ResourceRecordSet&quot;: {
          &quot;Name&quot;: &quot;_abc123.example.com.&quot;,
          &quot;Type&quot;: &quot;CNAME&quot;,
          &quot;TTL&quot;: 300,
          &quot;ResourceRecords&quot;: [
            {
              &quot;Value&quot;: &quot;_def456.acm-validations.aws.&quot;
            }
          ]
        }
      }
    ]
  }&#x27;</span>
</code></pre>
<p><strong>المخرجات المتوقّعة:</strong></p>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;ChangeInfo&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;Id&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;/change/C1234567890ABC&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;Status&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;PENDING&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;SubmittedAt&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;2026-03-18T12:00:00.000Z&quot;</span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<p>تعني حالة <code>PENDING</code> أن Route 53 ينشر التغيير. ويستغرق هذا عادةً من 30 إلى 60 ثانية.</p>
<h3 id="option-b-route-53-console-shortcut-الخيار-ب-route-53-اختصار-وحدة-التحكم"><bdi>Option B: Route 53 console shortcut </bdi>(الخيار ب: Route 53 اختصار وحدة التحكّم)</h3>
<p>افتح <a href="https://console.aws.amazon.com/acm/home?region=us-east-1">وحدة تحكّم ACM</a>. اعثر على شهادتك، ووسّعها، ثم انقر <strong>Create records in Route 53</strong>. ستُنشئ ACM CNAME records نيابةً عنك. وهذا أسرع خيار إن كان نطاقك في Route 53.</p>
<h3 id="option-c-external-dns-provider-الخيار-ج-مزود-dns-خارجي"><bdi>Option C: external DNS provider </bdi>(الخيار ج: مزوّد DNS خارجي)</h3>
<p>سجّل الدخول إلى مزوّد DNS لديك وأنشئ CNAME record. تختلف الخطوات الدقيقة بحسب المزوّد، لكنك تحتاج إلى:</p>
<ul>
<li><strong>الاسم</strong>: <code>_abc123</code> (بعض المزوّدين يريدون الاسم الكامل <code>_abc123.example.com</code>، وآخرون يريدون البادئة فقط)</li>
<li><strong>النوع</strong>: CNAME</li>
<li><strong>القيمة</strong>: <code>_def456.acm-validations.aws</code> (بعض المزوّدين يطلبون النقطة في النهاية، وآخرون لا)</li>
<li><strong>TTL</strong>: 300</li>
</ul>
<h3 id="verify-the-record-exists-التحقق-من-وجود-السجل"><bdi>Verify the record exists </bdi>(التحقّق من وجود السجل)</h3>
<p>بعد إضافة <strong>record (سجل)</strong>، تأكّد من أنه قابل للاستعلام:</p>
<pre><code class="language-bash">dig CNAME _abc123.example.com +short
</code></pre>
<p><strong>المخرجات المتوقّعة:</strong></p>
<pre><code>_def456.acm-validations.aws.
</code></pre>
<p>إن لم ترَ أي مخرجات، فالـ record لم ينتشر بعد. انتظر دقيقة ثم حاول مجددًا. وإن لم يظهر بعد 5 دقائق، فافحص الـ record مرة أخرى في واجهة مزوّد DNS—فالخطأ الأكثر شيوعًا هو إدخال اسم الـ record بشكل غير صحيح.</p>
<h2 id="wait-for-validation-انتظار-التحقق"><bdi>Wait for validation </bdi>(انتظار التحقّق)</h2>
<p>استخدم أداة الانتظار في ACM لحجب التنفيذ حتى تصدر الـ certificate:</p>
<pre><code class="language-bash">aws acm <span class="hljs-built_in">wait</span> certificate-validated \\
  --certificate-arn <span class="hljs-string">&quot;<span class="hljs-variable">$CERT_ARN</span>&quot;</span> \\
  --region us-east-1
</code></pre>
<p>لا يُنتج هذا الأمر أي مخرجات عند النجاح. ويخرج بصمت عندما تتغيّر حالة الـ certificate إلى <code>ISSUED</code>. وإن انتهت مهلة الانتظار (بعد نحو 40 دقيقة)، فالأرجح أن <strong>DNS record (سجل DNS)</strong> غير مهيّأ بشكل صحيح.</p>
<p>يمكنك أيضًا الاستعلام يدويًا:</p>
<pre><code class="language-bash">aws acm describe-certificate \\
  --certificate-arn <span class="hljs-string">&quot;<span class="hljs-variable">$CERT_ARN</span>&quot;</span> \\
  --region us-east-1 \\
  --output json \\
  --query <span class="hljs-string">&quot;Certificate.DomainValidationOptions[*].{Domain:DomainName,Status:ValidationStatus}&quot;</span>
</code></pre>
<p><strong>أثناء التحقّق:</strong></p>
<pre><code class="language-json"><span class="hljs-punctuation">[</span>
  <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;Domain&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;example.com&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;Status&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;PENDING_VALIDATION&quot;</span>
  <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
  <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;Domain&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;*.example.com&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;Status&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;PENDING_VALIDATION&quot;</span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">]</span>
</code></pre>
<p><strong>بعد التحقّق:</strong></p>
<pre><code class="language-json"><span class="hljs-punctuation">[</span>
  <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;Domain&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;example.com&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;Status&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;SUCCESS&quot;</span>
  <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
  <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;Domain&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;*.example.com&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;Status&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;SUCCESS&quot;</span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">]</span>
</code></pre>
<h2 id="verify-the-certificate-التحقق-من-الشهادة"><bdi>Verify the certificate </bdi>(التحقّق من الشهادة)</h2>
<pre><code class="language-bash">aws acm describe-certificate \\
  --certificate-arn <span class="hljs-string">&quot;<span class="hljs-variable">$CERT_ARN</span>&quot;</span> \\
  --region us-east-1 \\
  --output json \\
  --query <span class="hljs-string">&quot;Certificate.{Status:Status,Domains:SubjectAlternativeNames,Renewal:RenewalEligibility,KeyAlgorithm:KeyAlgorithm,Issuer:Issuer}&quot;</span>
</code></pre>
<p><strong>المخرجات المتوقّعة:</strong></p>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;Status&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;ISSUED&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;Domains&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;example.com&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-string">&quot;*.example.com&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;Renewal&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;ELIGIBLE&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;KeyAlgorithm&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;RSA-2048&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;Issuer&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Amazon&quot;</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<p>الأمور الأساسية التي يجب تأكيدها:</p>
<ul>
<li><strong>الحالة</strong> هي <code>ISSUED</code>، لا <code>PENDING_VALIDATION</code> ولا <code>FAILED</code>.</li>
<li><strong>الـ domains</strong> تسرد كلاً من <code>example.com</code> و<code>*.example.com</code>.</li>
<li><strong>التجديد</strong> هو <code>ELIGIBLE</code>، ما يعني أن ACM سيجدّد هذه الـ certificate تلقائيًا.</li>
<li><strong>الجهة المُصدرة</strong> هي <code>Amazon</code>، ما يؤكّد أن هذه certificate تُديرها ACM.</li>
</ul>
<h2 id="summary-الملخص"><bdi>Summary </bdi>(الملخّص)</h2>
<p>سير العمل الكامل، مختصرًا:</p>
<pre><code class="language-bash"><span class="hljs-comment"># Request the certificate</span>
CERT_ARN=$(aws acm request-certificate \\
  --domain-name example.com \\
  --subject-alternative-names <span class="hljs-string">&quot;*.example.com&quot;</span> \\
  --validation-method DNS \\
  --region us-east-1 \\
  --output text)

<span class="hljs-comment"># Get the validation CNAME records</span>
aws acm describe-certificate \\
  --certificate-arn <span class="hljs-string">&quot;<span class="hljs-variable">$CERT_ARN</span>&quot;</span> \\
  --region us-east-1 \\
  --output json \\
  --query <span class="hljs-string">&quot;Certificate.DomainValidationOptions[*].ResourceRecord&quot;</span>

<span class="hljs-comment"># Add the CNAME to Route 53 (or your DNS provider)</span>
<span class="hljs-comment"># ... (see Step 3 above)</span>

<span class="hljs-comment"># Wait for validation</span>
aws acm <span class="hljs-built_in">wait</span> certificate-validated \\
  --certificate-arn <span class="hljs-string">&quot;<span class="hljs-variable">$CERT_ARN</span>&quot;</span> \\
  --region us-east-1

<span class="hljs-comment"># Verify</span>
aws acm describe-certificate \\
  --certificate-arn <span class="hljs-string">&quot;<span class="hljs-variable">$CERT_ARN</span>&quot;</span> \\
  --region us-east-1 \\
  --output json \\
  --query <span class="hljs-string">&quot;Certificate.{Status:Status,Domains:SubjectAlternativeNames}&quot;</span>
</code></pre>
<p>لديك الآن certificate صادرة في <code>us-east-1</code>. بعد ذلك، ستربط هذه الـ certificate ب<strong>distribution (توزيع)</strong> CloudFront حتى تستطيع واجهتك الأمامية أن تستجيب على الـ domain الحقيقي بدلًا من عنوان URL بصيغة <code>*.cloudfront.net</code>.</p>
<h2 id="cleanup-التنظيف"><bdi>Cleanup </bdi>(التنظيف)</h2>
<p>ACM certificates مجانية ما دامت غير مستخدمة، لكن CNAME record الخاص بالتحقّق يبقى في Route 53. وعندما تنتهي من الـ certificate:</p>
<pre><code class="language-bash">aws acm delete-certificate \\
  --certificate-arn arn:aws:acm:us-east-1:123456789012:certificate/abcd-1234 \\
  --region us-east-1
</code></pre>
<p>ثم احذف CNAME record الخاص بالتحقّق من Route 53 باستخدام <code>change-resource-record-sets</code> مع <code>Action: DELETE</code>. اسم الـ record وقيمته هما نفس ما أضفته أثناء التحقّق.</p>
<blockquote>
<p><strong>تحذير</strong></p>
<p>إن كانت هذه الـ certificate لا تزال مرتبطة بـ distribution CloudFront، فسترفض ACM حذفها. افصلها من الـ distribution أولًا.</p>
</blockquote>
`,p={book:s,chapter:"aws",chapterTitle:a,slug:n,title:t,headings:o,html:e};export{s as book,c as chapter,a as chapterTitle,p as default,o as headings,e as html,n as slug,t as title};
