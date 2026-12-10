const t="kinney",o="aws",e="نشر تطبيقات الويب على AWS",n="acm-certificate-exercise",s="تمرين: طلب شهادة والتحقّق منها",a=[{depth:2,id:"why-it-matters-لماذا-يهم",text:"Why it matters (لماذا يهمّ)"},{depth:2,id:"prerequisites-المتطلبات-المسبقة",text:"Prerequisites (المتطلّبات المسبقة)"},{depth:2,id:"request-the-certificate-طلب-الشهادة",text:"Request the certificate (طلب الشهادة)"},{depth:3,id:"checkpoint-نقطة-تحقق",text:"Checkpoint (نقطة تحقّق)"},{depth:2,id:"retrieve-the-validation-records-استرجاع-سجلات-التحقق",text:"Retrieve the validation records (استرجاع سجلات التحقّق)"},{depth:3,id:"checkpoint-نقطة-تحقق-1",text:"Checkpoint (نقطة تحقّق)"},{depth:2,id:"add-the-validation-records-to-dns-إضافة-سجلات-التحقق-إلى-dns",text:"Add the validation records to DNS (إضافة سجلات التحقّق إلى DNS)"},{depth:3,id:"checkpoint-نقطة-تحقق-2",text:"Checkpoint (نقطة تحقّق)"},{depth:2,id:"wait-for-validation-انتظار-التحقق",text:"Wait for validation (انتظار التحقّق)"},{depth:3,id:"checkpoint-نقطة-تحقق-3",text:"Checkpoint (نقطة تحقّق)"},{depth:2,id:"verify-the-certificate-التحقق-من-الشهادة",text:"Verify the certificate (التحقّق من الشهادة)"},{depth:3,id:"checkpoint-نقطة-تحقق-4",text:"Checkpoint (نقطة تحقّق)"},{depth:2,id:"failure-diagnosis-تشخيص-الفشل",text:"Failure diagnosis (تشخيص الفشل)"},{depth:2,id:"what-you-built-ما-بنيته",text:"What you built (ما بنيته)"},{depth:2,id:"stretch-goals-أهداف-إضافية",text:"Stretch goals (أهداف إضافية)"},{depth:2,id:"cleanup-التنظيف",text:"Cleanup (التنظيف)"}],i=`<p>لقد قرأت عن ACM و<strong>certificates (شهادات)</strong> والتحقّق عبر DNS. والآن ستفعل ذلك فعلًا: اطلب certificate، وأضف <strong>validation records (سجلات التحقّق)</strong>، وتحقّق من أن ACM تُصدر الـ certificate. وبحلول نهاية هذا التمرين، سيكون لديك <strong>SSL/TLS certificate (شهادة SSL/TLS)</strong> صالحة في <code>us-east-1</code> جاهزة للإرفاق ب<strong>distribution (توزيع)</strong> CloudFront.</p>
<h2 id="why-it-matters-لماذا-يهم"><bdi>Why it matters </bdi>(لماذا يهمّ)</h2>
<p>كل واجهة أمامية إنتاجية على AWS تحتاج إلى certificate. وسير عمل طلب الـ certificate والتحقّق منها شيء تفعله مرة لكل <strong>domain (نطاق)</strong> (أو مرة لكل domain wildcard)، وإذا فعلته بشكل صحيح، فتتولّى ACM التجديد لبقية عمر الـ certificate. وإتقان هذا من المحاولة الأولى يعني شيئًا أقل لتنقّحه عند ربط CloudFront.</p>
<h2 id="prerequisites-المتطلبات-المسبقة"><bdi>Prerequisites </bdi>(المتطلّبات المسبقة) <span class="content-anchor" id="prerequisites"></span></h2>
<ul>
<li>حساب AWS مع إعداد وصول CLI (انظر <a href="https://stevekinney.com/courses/aws/setting-up-the-aws-cli">إعداد AWS CLI</a>)</li>
<li>domain name تتحكّم به.</li>
<li>صلاحية DNS لذلك الـ domain: <strong>المسار الموصى به:</strong> يستضيف Route 53 نظام DNS للنطاق، إما لأنك سجّلت الـ domain هناك أو لأنك وجّهت المسجّل بالفعل إلى <strong>hosted zone (منطقة استضافة)</strong> في Route 53. <strong>المسار البديل:</strong> DNS مستضاف في مكان آخر ويمكنك إضافة <strong>CNAME records (سجلات CNAME)</strong> يدويًا.
<ul>
<li><strong>المسار الموصى به:</strong> يستضيف Route 53 نظام DNS للنطاق، إما لأنك سجّلت الـ domain هناك أو لأنك وجّهت المسجّل بالفعل إلى hosted zone في Route 53.</li>
<li><strong>المسار البديل:</strong> DNS مستضاف في مكان آخر ويمكنك إضافة CNAME records يدويًا.</li>
</ul>
</li>
</ul>
<blockquote>
<p><strong>نصيحة</strong></p>
<p>النسخة الأسهل من هذا التمرين domain يكون DNS فيه مستضافًا بالفعل في Route 53. فإن اتبعت دروس الـ domains وDNS بـ domain رخيص مسجّل في Route 53، فالتحقّق في ACM أشبه بمسألة نسخ ولصق بدلًا من رحلة بحث في لوحة مزوّد آخر.</p>
</blockquote>
<h2 id="request-the-certificate-طلب-الشهادة"><bdi>Request the certificate </bdi>(طلب الشهادة)</h2>
<p>اطلب certificate تغطّي الـ domain الجذري وكل الـ domains الفرعية. استبدل <code>example.com</code> بنطاقك الفعلي:</p>
<pre><code class="language-bash">aws acm request-certificate \\
  --domain-name example.com \\
  --subject-alternative-names <span class="hljs-string">&quot;*.example.com&quot;</span> \\
  --validation-method DNS \\
  --region us-east-1 \\
  --output json
</code></pre>
<p>يجب أن ترى استجابة تتضمّن <code>CertificateArn</code>. احفظ هذه القيمة — ستحتاجها في الخطوات المتبقية.</p>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;CertificateArn&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;arn:aws:acm:us-east-1:123456789012:certificate/a1b2c3d4-e5f6-7890-abcd-ef1234567890&quot;</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<h3 id="checkpoint-نقطة-تحقق"><bdi>Checkpoint </bdi>(نقطة تحقّق)</h3>
<ul>
<li>تلقّيت <code>CertificateArn</code> في الاستجابة.</li>
<li>اكتمل الأمر دون أخطاء.</li>
<li>حدّدت <code>--region us-east-1</code>.</li>
</ul>
<h2 id="retrieve-the-validation-records-استرجاع-سجلات-التحقق"><bdi>Retrieve the validation records </bdi>(استرجاع سجلات التحقّق)</h2>
<p>احصل على CNAME records التي تحتاج ACM إلى إضافتها إلى DNS:</p>
<pre><code class="language-bash">aws acm describe-certificate \\
  --certificate-arn &lt;your-certificate-arn&gt; \\
  --region us-east-1 \\
  --output json \\
  --query <span class="hljs-string">&quot;Certificate.DomainValidationOptions[*].{Domain:DomainName,Name:ResourceRecord.Name,Value:ResourceRecord.Value,Status:ValidationStatus}&quot;</span>
</code></pre>
<p>تُظهر المخرجات CNAME record واحدًا أو أكثر، مع حالة التحقّق الخاصة به:</p>
<pre><code class="language-json"><span class="hljs-punctuation">[</span>
  <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;Domain&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;example.com&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;Name&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;_abc123.example.com.&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;Value&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;_def456.acm-validations.aws.&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;Status&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;PENDING_VALIDATION&quot;</span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">]</span>
</code></pre>
<p>دوّن <code>Name</code> و<code>Value</code> لكل <strong>record (سجل)</strong>. فأنت تحتاج إلى إضافتها إلى DNS.</p>
<h3 id="checkpoint-نقطة-تحقق-1"><bdi>Checkpoint </bdi>(نقطة تحقّق)</h3>
<ul>
<li>ترى CNAME record واحدًا أو أكثر بحالة <code>PENDING_VALIDATION</code>.</li>
<li>دوّنت <code>Name</code> و<code>Value</code> لكل record.</li>
</ul>
<h2 id="add-the-validation-records-to-dns-إضافة-سجلات-التحقق-إلى-dns"><bdi>Add the validation records to DNS </bdi>(إضافة سجلات التحقّق إلى DNS)</h2>
<p><strong>إذا كان DNS نطاقك في Route 53:</strong> أبسط نهج هو وحدة تحكّم ACM. افتح <a href="https://console.aws.amazon.com/acm/home?region=us-east-1">وحدة تحكّم ACM</a>، واعثر على شهادتك، ووسّعها، وانقر <strong>Create records in Route 53</strong>. فتنشئ ACM CNAME records في منطقة استضافتك تلقائيًا.</p>
<p><strong>إذا كان نطاقك مستضافًا في مكان آخر:</strong> سجّل الدخول إلى وحدة تحكّم مزوّد DNS لديك وأنشئ CNAME record بالخصائص التالية:</p>
<ul>
<li><strong>Name/Host</strong>: القيمة من حقل <code>Name</code> (مثل <code>_abc123.example.com</code>). بعض المزوّدين يريدون <code>_abc123</code> فقط دون لاحقة الـ domain — راجع توثيق مزوّدك.</li>
<li><strong>Type</strong>: CNAME</li>
<li><strong>Value/Points to</strong>: القيمة من حقل <code>Value</code> (مثل <code>_def456.acm-validations.aws</code>). بعض المزوّدين يريدونها دون النقطة الأخيرة.</li>
<li><strong>TTL</strong>: 300 (5 دقائق) مناسب.</li>
</ul>
<p>كرّر ذلك لكل domain في شهادتك إن كانت validation records متعددة.</p>
<h3 id="checkpoint-نقطة-تحقق-2"><bdi>Checkpoint </bdi>(نقطة تحقّق)</h3>
<ul>
<li>أضفت كل records تحقّق CNAME إلى DNS.</li>
<li>يمكنك التحقّق من وجود الـ records بـ<code>dig</code> أو <code>nslookup</code>:</li>
</ul>
<pre><code class="language-bash">dig CNAME _abc123.example.com
</code></pre>
<p>يجب أن ترى القيمة <code>_def456.acm-validations.aws.</code> في قسم الإجابة.</p>
<h2 id="wait-for-validation-انتظار-التحقق"><bdi>Wait for validation </bdi>(انتظار التحقّق)</h2>
<p>تفحص ACM <strong>DNS records (سجلات DNS)</strong> دوريًا. ويكتمل التحقّق عادةً في غضون دقائق لكن قد يستغرق حتى 30 دقيقة.</p>
<p>يمكنك استقصاء الحالة دوريًا:</p>
<pre><code class="language-bash">aws acm describe-certificate \\
  --certificate-arn &lt;your-certificate-arn&gt; \\
  --region us-east-1 \\
  --output json \\
  --query <span class="hljs-string">&quot;Certificate.Status&quot;</span>
</code></pre>
<p>أو استخدم أداة الانتظار المدمجة للانتظار حتى يكتمل التحقّق:</p>
<pre><code class="language-bash">aws acm <span class="hljs-built_in">wait</span> certificate-validated \\
  --certificate-arn &lt;your-certificate-arn&gt; \\
  --region us-east-1
</code></pre>
<p>يخرج هذا الأمر صامتًا عندما تبلغ الـ certificate حالة <code>ISSUED</code>، أو تنتهي مهلته بعد نحو 40 دقيقة.</p>
<h3 id="checkpoint-نقطة-تحقق-3"><bdi>Checkpoint </bdi>(نقطة تحقّق)</h3>
<ul>
<li>حالة الـ certificate <code>ISSUED</code>.</li>
<li>خرج أمر <code>wait</code> دون خطأ.</li>
</ul>
<h2 id="verify-the-certificate-التحقق-من-الشهادة"><bdi>Verify the certificate </bdi>(التحقّق من الشهادة)</h2>
<p>أكّد أن الـ certificate صادرة وتغطّي الـ domains الصحيحة:</p>
<pre><code class="language-bash">aws acm describe-certificate \\
  --certificate-arn &lt;your-certificate-arn&gt; \\
  --region us-east-1 \\
  --output json \\
  --query <span class="hljs-string">&quot;Certificate.{Status:Status,Domains:SubjectAlternativeNames,Renewal:RenewalEligibility}&quot;</span>
</code></pre>
<p>المخرجات المتوقّعة:</p>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;Status&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;ISSUED&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;Domains&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;example.com&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-string">&quot;*.example.com&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;Renewal&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;ELIGIBLE&quot;</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<h3 id="checkpoint-نقطة-تحقق-4"><bdi>Checkpoint </bdi>(نقطة تحقّق)</h3>
<ul>
<li>الحالة <code>ISSUED</code>.</li>
<li>الـ certificate تغطّي <code>example.com</code> و<code>*.example.com</code> (أو أي domains طلبتها).</li>
<li>أهلية التجديد <code>ELIGIBLE</code>.</li>
</ul>
<h2 id="failure-diagnosis-تشخيص-الفشل"><bdi>Failure diagnosis </bdi>(تشخيص الفشل)</h2>
<ul>
<li><strong>تبقى الـ certificate في <code>PENDING_VALIDATION</code>:</strong> CNAME record للتحقّق عبر DNS مفقود، أو نُسخ الاسم أو القيمة بشكل خاطئ، أو قام مزوّد DNS لديك بتسوية الـ record أو توكيله بدلًا من نشره تمامًا كما طلبت ACM.</li>
<li><strong>تحقّقت من اسم واحد فقط وتوقّعت الاثنين:</strong> أعد تشغيل <code>describe-certificate</code> وافحص <code>DomainValidationOptions</code>. فأحيانًا تعيد ACM استخدام record تحقّق واحد للنطاق الجذري وأسماء wildcard، لكنك ما زلت بحاجة إلى تأكيد ما يتوقّعه طلب شهادتك فعلًا.</li>
<li><strong>تبدو الـ certificate سليمة لكن CloudFront لا يستطيع استخدامها لاحقًا:</strong> طُلبت الـ certificate خارج <code>us-east-1</code>. ولا تقبل CloudFront <strong>ACM certificates (شهادات ACM)</strong> إلا من تلك المنطقة.</li>
</ul>
<h2 id="what-you-built-ما-بنيته"><bdi>What you built </bdi>(ما بنيته)</h2>
<p>لديك الآن SSL/TLS certificate صالحة في <code>us-east-1</code> تغطّي نطاقك وكل الـ domains الفرعية. وستتجدّد هذه الـ certificate تلقائيًا ما دام record تحقّق CNAME باقيًا في DNS والـ certificate مرتبطة بخدمة AWS. والمهمة التالية إرفاقها بـ CloudFront كي يستطيع الـ distribution الإجابة عن نطاقك الحقيقي عبر HTTPS.</p>
<blockquote>
<p><strong>تحذير</strong></p>
<p>لا تحذف records تحقّق CNAME من DNS. فهي مطلوبة للتجديد التلقائي. عاملها كـ records دائمة.</p>
</blockquote>
<h2 id="stretch-goals-أهداف-إضافية"><bdi>Stretch goals </bdi>(أهداف إضافية)</h2>
<ul>
<li><strong>سرد كل الـ certificates</strong>: شغّل <code>aws acm list-certificates --region us-east-1 --output json</code> لترى كل certificate في حسابك. لاحظ كيف تُظهر كل واحدة نطاقها وحالتها.</li>
<li><strong>طلب certificate ثانية</strong>: جرّب طلب certificate لـ domain فرعي مختلف (مثل <code>staging.example.com</code>) دون wildcard. قارن عملية التحقّق — هل هي مختلفة؟</li>
<li><strong>استكشاف المخرجات الكاملة</strong>: شغّل <code>aws acm describe-certificate</code> دون علم <code>--query</code> لترى بيانات الـ certificate الوصفية الكاملة: خوارزمية المفتاح، والجهة المُصدرة، وتاريخ الإنشاء، وبنية <code>DomainValidationOptions</code> الكاملة.</li>
<li><strong>أتمتتها</strong>: اكتب سكربت صدفة قصيرًا يطلب certificate، ويستخرج CNAME records، ويطبع الـ records التي تحتاج إلى إضافتها إلى DNS. إضافة: إن كان نطاقك في Route 53، فاجعل السكربت ينشئ الـ records تلقائيًا.</li>
</ul>
<h2 id="cleanup-التنظيف"><bdi>Cleanup </bdi>(التنظيف)</h2>
<p>ACM certificates مجانية ما دامت غير مستخدمة، لكن CNAME record للتحقّق يبقى في Route 53 وقد يسبّب ارتباكًا إن نسيت وجوده. وعندما تنتهي من certificate:</p>
<pre><code class="language-bash">aws acm delete-certificate \\
  --certificate-arn arn:aws:acm:us-east-1:123456789012:certificate/abcd-1234 \\
  --region us-east-1
</code></pre>
<p>ثم احذف CNAME record للتحقّق من Route 53 باستخدام <code>change-resource-record-sets</code> مع <code>Action: DELETE</code>. اسم الـ record وقيمته هما نفس ما استخدمته للتحقّق — اعثر عليهما بـ<code>aws acm describe-certificate</code> إن لم تكن بحوزتك.</p>
<blockquote>
<p><strong>تحذير</strong></p>
<p>إذا كانت هذه الـ certificate ما زالت مرفقة بـ distribution CloudFront، فسترفض ACM حذفها. افصلها عن الـ distribution أولًا.</p>
</blockquote>
`,c={book:t,chapter:"aws",chapterTitle:e,slug:n,title:s,headings:a,html:i};export{t as book,o as chapter,e as chapterTitle,c as default,a as headings,i as html,n as slug,s as title};
