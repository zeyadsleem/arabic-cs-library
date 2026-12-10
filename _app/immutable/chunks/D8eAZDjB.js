const e="kinney",c="aws",t="نشر تطبيقات الويب على AWS",n="static-site-deployment-exercise",o="تمرين: نشر موقع ثابت من طرف إلى طرف",s=[{depth:2,id:"why-it-matters-لماذا-يهم-هذا",text:"Why it matters (لماذا يهمّ هذا)"},{depth:2,id:"prerequisites-المتطلبات-المسبقة",text:"Prerequisites (المتطلّبات المسبقة)"},{depth:2,id:"create-the-s3-bucket-إنشاء-حاوية-s3",text:"Create the S3 bucket (إنشاء حاوية S3)"},{depth:3,id:"checkpoint-نقطة-تحقق",text:"Checkpoint (نقطة تحقّق)"},{depth:2,id:"upload-your-site-تحميل-موقعك",text:"Upload your site (تحميل موقعك)"},{depth:3,id:"checkpoint-نقطة-تحقق-1",text:"Checkpoint (نقطة تحقّق)"},{depth:2,id:"create-an-origin-access-control-إنشاء-تحكم-بالوصول-إلى-الأصل",text:"Create an origin access control (إنشاء تحكّم بالوصول إلى الأصل)"},{depth:3,id:"checkpoint-نقطة-تحقق-2",text:"Checkpoint (نقطة تحقّق)"},{depth:2,id:"create-a-cloudfront-distribution-إنشاء-توزيع-cloudfront",text:"Create a CloudFront distribution (إنشاء توزيع CloudFront)"},{depth:3,id:"checkpoint-نقطة-تحقق-3",text:"Checkpoint (نقطة تحقّق)"},{depth:2,id:"update-the-s3-bucket-policy-تحديث-سياسة-حاوية-s3",text:"Update the S3 bucket policy (تحديث سياسة حاوية S3)"},{depth:3,id:"checkpoint-نقطة-تحقق-4",text:"Checkpoint (نقطة تحقّق)"},{depth:2,id:"verify-the-complete-pipeline-التحقق-من-خط-الأنابيب-الكامل",text:"Verify the complete pipeline (التحقّق من خط الأنابيب الكامل)"},{depth:3,id:"checkpoint-نقطة-تحقق-5",text:"Checkpoint (نقطة تحقّق)"},{depth:2,id:"test-a-deployment-اختبار-عملية-نشر",text:"Test a deployment (اختبار عملية نشر)"},{depth:3,id:"checkpoint-نقطة-تحقق-6",text:"Checkpoint (نقطة تحقّق)"},{depth:2,id:"failure-diagnosis-تشخيص-الأعطال",text:"Failure diagnosis (تشخيص الأعطال)"},{depth:2,id:"stretch-goals-أهداف-إضافية",text:"Stretch goals (أهداف إضافية)"}],i=`<p>ستنشر موقعًا ثابتًا من الصفر إلى الإنتاج. بلا اختصارات، وبلا تخطّي خطوات. هذا هو تمريني المفضّل في الدورة كلها. وبحلول النهاية، سيكون موقعك متاحًا مباشرةً على نطاق <code>*.cloudfront.net</code>—يُقدَّم عبر CloudFront، ومؤمّنًا بـHTTPS، ومخزّنًا في <strong>bucket (حاوية)</strong> S3 خاصة. يدمج هذا التمرين مسار الاستضافة الثابتة الأساسي: IAM وS3 وCloudFront وOAC.</p>
<h2 id="why-it-matters-لماذا-يهم-هذا"><bdi>Why it matters </bdi>(لماذا يهمّ هذا)</h2>
<p>لقد بنيت كل قطعة على حدة في أقسام الاستضافة الثابتة المبكّرة. ويثبت هذا التمرين أنها تتكامل في نشر عامل. وهو أيضًا تجربة أولية لسير العمل الذي ستؤتمته بـGitHub Actions: فكل خطوة يدوية هنا تقابل خطوة في خط أنابيب CI/CD لديك. وإن استطعت فعلها يدويًا، فأنت تفهم ما تفعله الأتمتة.</p>
<p>إن أردت نسخة AWS من سير العمل من طرف إلى طرف مفتوحة أثناء عملك، فأبقِ <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/HostingWebsiteOnS3Setup.html">درس موقع S3 الثابت</a> و<a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html">دليل OAC في CloudFront</a> قريبين منك.</p>
<h2 id="prerequisites-المتطلبات-المسبقة"><bdi>Prerequisites </bdi>(المتطلّبات المسبقة) <span class="content-anchor" id="prerequisites"></span></h2>
<p>قبل أن تبدأ:</p>
<ul>
<li>AWS CLI الإصدار 2 مهيّأ ببيانات اعتماد تملك أذونات بمستوى المسؤول (أو على الأقل: الوصول إلى S3 وCloudFront وIAM). راجع <a href="https://stevekinney.com/courses/aws/setting-up-the-aws-cli">إعداد AWS CLI</a>.</li>
<li>دليل بناء موقع ثابت يحتوي على الأقل ملف <code>index.html</code>. وإن لم يكن لديك واحد، فأنشئ موقعًا بسيطًا:</li>
</ul>
<pre><code class="language-bash"><span class="hljs-built_in">mkdir</span> -p build
<span class="hljs-built_in">echo</span> <span class="hljs-string">&#x27;&lt;!DOCTYPE html&gt;&lt;head&gt;&lt;title&gt;My Site&lt;/title&gt;&lt;/head&gt;&lt;body&gt;&lt;h1&gt;It works.&lt;/h1&gt;&lt;/body&gt;&#x27;</span> &gt; build/index.html
</code></pre>
<h2 id="create-the-s3-bucket-إنشاء-حاوية-s3"><bdi>Create the S3 bucket </bdi>(إنشاء حاوية S3)</h2>
<p>أنشئ bucket لحفظ ملفاتك الثابتة. واحجب كل وصول عام من البداية—فسيكون CloudFront الطريق الوحيد للوصول إلى هذه الملفات.</p>
<ul>
<li>أنشئ الـ bucket عبر <code>aws s3 mb</code>.</li>
<li>فعّل حجب الوصول العام عبر <code>aws s3api put-public-access-block</code>.</li>
<li>تحقّق من وجود الـ bucket عبر <code>aws s3 ls</code>.</li>
</ul>
<p>راجع <a href="https://stevekinney.com/courses/aws/creating-and-configuring-a-bucket">إنشاء حاوية وتهيئتها</a> للأوامر.</p>
<h3 id="checkpoint-نقطة-تحقق"><bdi>Checkpoint </bdi>(نقطة تحقّق)</h3>
<pre><code class="language-bash">aws s3api get-public-access-block \\
  --bucket my-frontend-app-assets \\
  --region us-east-1 \\
  --output json
</code></pre>
<p>ينبغي أن تكون الإعدادات الأربعة كلها <code>true</code>.</p>
<h2 id="upload-your-site-تحميل-موقعك"><bdi>Upload your site </bdi>(تحميل موقعك)</h2>
<p>زامن دليل بنائك مع الـ bucket:</p>
<pre><code class="language-bash">aws s3 <span class="hljs-built_in">sync</span> ./build s3://my-frontend-app-assets \\
  --region us-east-1 \\
  --output json
</code></pre>
<p>راجع <a href="https://stevekinney.com/courses/aws/uploading-and-organizing-files">تحميل الملفات وتنظيمها</a> لخيارات مثل <strong>headers (ترويسات)</strong> <code>--cache-control</code>.</p>
<h3 id="checkpoint-نقطة-تحقق-1"><bdi>Checkpoint </bdi>(نقطة تحقّق)</h3>
<pre><code class="language-bash">aws s3 <span class="hljs-built_in">ls</span> s3://my-frontend-app-assets \\
  --region us-east-1
</code></pre>
<p>ينبغي أن ترى <code>index.html</code> (وأي ملفات أخرى) مدرجة.</p>
<h2 id="create-an-origin-access-control-إنشاء-تحكم-بالوصول-إلى-الأصل"><bdi>Create an origin access control </bdi>(إنشاء تحكّم بالوصول إلى الأصل)</h2>
<p>أنشئ OAC سيستخدمه CloudFront لمصادقة الطلبات إلى bucket S3 لديك:</p>
<ul>
<li>استخدم <code>aws cloudfront create-origin-access-control</code>.</li>
<li>اضبط <code>SigningProtocol</code> على <code>sigv4</code>، و<code>SigningBehavior</code> على <code>always</code>، و<code>OriginAccessControlOriginType</code> على <code>s3</code>.</li>
<li>احفظ <code>Id</code> الخاص بـOAC من الاستجابة.</li>
</ul>
<p>راجع <a href="https://stevekinney.com/courses/aws/origin-access-control-for-s3">التحكّم في الوصول إلى الأصل في S3</a>.</p>
<h3 id="checkpoint-نقطة-تحقق-2"><bdi>Checkpoint </bdi>(نقطة تحقّق)</h3>
<pre><code class="language-bash">aws cloudfront list-origin-access-controls \\
  --region us-east-1 \\
  --output json \\
  --query <span class="hljs-string">&quot;OriginAccessControlList.Items[*].{Id:Id,Name:Name}&quot;</span>
</code></pre>
<p>ينبغي أن يظهر OAC الخاص بك في القائمة.</p>
<h2 id="create-a-cloudfront-distribution-إنشاء-توزيع-cloudfront"><bdi>Create a CloudFront distribution </bdi>(إنشاء توزيع CloudFront)</h2>
<p>أنشئ توزيعًا يربط الـ bucket وOAC وـ <strong>certificate (شهادة)</strong> معًا. وينبغي أن تتضمّن تهيئة توزيعك:</p>
<ul>
<li><strong>الأصل</strong>: bucket S3 لديك مع إرفاق معرّف OAC.</li>
<li><strong>كائن الجذر الافتراضي</strong>: <code>index.html</code>.</li>
<li><strong>سياسة بروتوكول المشاهد</strong>: <code>redirect-to-https</code>.</li>
<li><strong><strong>cache policy (سياسة التخزين المؤقت)</strong></strong>: السياسة المُدارة <code>CachingOptimized</code> (<code>658327ea-f89d-4fab-a63d-7e88639e58f6</code>).</li>
<li><strong><strong>custom error responses (استجابات الأخطاء المخصّصة)</strong></strong>: اربط 403 و404 بـ<code>/index.html</code> مع رمز استجابة 200.</li>
<li><strong>certificate المشاهد</strong>: استخدم certificate CloudFront الافتراضية (<code>CloudFrontDefaultCertificate: true</code>).</li>
</ul>
<p>راجع <a href="https://stevekinney.com/courses/aws/creating-a-cloudfront-distribution">إنشاء توزيع CloudFront</a> و<a href="https://stevekinney.com/courses/aws/custom-error-pages-and-spa-routing">صفحات الأخطاء المخصّصة وتوجيه SPA</a>.</p>
<p>احفظ معرّف <strong>distribution (توزيع)</strong> واسم النطاق من الاستجابة.</p>
<h3 id="checkpoint-نقطة-تحقق-3"><bdi>Checkpoint </bdi>(نقطة تحقّق)</h3>
<p>انتظر النشر:</p>
<pre><code class="language-bash">aws cloudfront <span class="hljs-built_in">wait</span> distribution-deployed \\
  --<span class="hljs-built_in">id</span> YOUR_DISTRIBUTION_ID \\
  --region us-east-1
</code></pre>
<p>ثم تحقّق من أن نطاق CloudFront يقدّم موقعك:</p>
<pre><code class="language-bash">curl -I https://YOUR_CLOUDFRONT_DOMAIN/index.html
</code></pre>
<p>ينبغي أن تحصل على <code>200 OK</code>.</p>
<h2 id="update-the-s3-bucket-policy-تحديث-سياسة-حاوية-s3"><bdi>Update the S3 bucket policy </bdi>(تحديث سياسة حاوية S3)</h2>
<p>استبدل سياسة الـ bucket بحيث تسمح لـCloudFront فقط بالقراءة من الـ bucket:</p>
<ul>
<li><strong>الأصل</strong>: أصل الخدمة <code>cloudfront.amazonaws.com</code>.</li>
<li><strong>الإجراء</strong>: <code>s3:GetObject</code>.</li>
<li><strong>المورد</strong>: <code>arn:aws:s3:::my-frontend-app-assets/*</code>.</li>
<li><strong>الشرط</strong>: <code>StringEquals</code> على <code>AWS:SourceArn</code> مطابقًا لـARN توزيعك.</li>
</ul>
<p>راجع <a href="https://stevekinney.com/courses/aws/origin-access-control-for-s3">التحكّم في الوصول إلى الأصل في S3</a> و<a href="https://stevekinney.com/courses/aws/bucket-policies-and-public-access">سياسات الحاوية والوصول العام</a>.</p>
<h3 id="checkpoint-نقطة-تحقق-4"><bdi>Checkpoint </bdi>(نقطة تحقّق)</h3>
<p>ينبغي أن يظل CloudFront يعمل:</p>
<pre><code class="language-bash">curl -I https://YOUR_CLOUDFRONT_DOMAIN/index.html
</code></pre>
<p>وينبغي أن يكون الوصول المباشر إلى S3 محجوبًا:</p>
<pre><code class="language-bash">curl -I https://my-frontend-app-assets.s3.us-east-1.amazonaws.com/index.html
</code></pre>
<p>ينبغي أن يُرجع <code>403 Forbidden</code>.</p>
<h2 id="verify-the-complete-pipeline-التحقق-من-خط-الأنابيب-الكامل"><bdi>Verify the complete pipeline </bdi>(التحقّق من خط الأنابيب الكامل)</h2>
<p>مرّ على كل طبقة من طبقات خط الأنابيب:</p>
<pre><code class="language-bash"><span class="hljs-comment"># HTTPS works on the CloudFront domain</span>
curl -I https://YOUR_CLOUDFRONT_DOMAIN

<span class="hljs-comment"># SPA routing works (returns index.html for non-existent paths)</span>
curl -I https://YOUR_CLOUDFRONT_DOMAIN/any/spa/route

<span class="hljs-comment"># Direct S3 access is blocked</span>
curl -I https://my-frontend-app-assets.s3.us-east-1.amazonaws.com/index.html
</code></pre>
<h3 id="checkpoint-نقطة-تحقق-5"><bdi>Checkpoint </bdi>(نقطة تحقّق)</h3>
<ul>
<li><code>curl -I https://YOUR_CLOUDFRONT_DOMAIN</code> يعيد <code>200 OK</code></li>
<li><code>curl -I https://YOUR_CLOUDFRONT_DOMAIN/any/spa/route</code> يعيد <code>200 OK</code> (<strong>SPA routing (توجيه SPA)</strong>)</li>
<li>الوصول المباشر إلى S3 يعيد <code>403 Forbidden</code></li>
</ul>
<h2 id="test-a-deployment-اختبار-عملية-نشر"><bdi>Test a deployment </bdi>(اختبار عملية نشر)</h2>
<p>انشر تغييرًا للتحقّق من أن دورة التحديث تعمل:</p>
<ol>
<li>عدّل <code>index.html</code> (غيّر نص العنوان).</li>
<li>زامن الملف المحدّث مع S3:</li>
</ol>
<pre><code class="language-bash">aws s3 <span class="hljs-built_in">sync</span> ./build s3://my-frontend-app-assets \\
  --region us-east-1 \\
  --delete \\
  --output json
</code></pre>
<ol>
<li>أبطل ذاكرة CloudFront المؤقتة:</li>
</ol>
<pre><code class="language-bash">aws cloudfront create-invalidation \\
  --distribution-id YOUR_DISTRIBUTION_ID \\
  --paths <span class="hljs-string">&quot;/*&quot;</span> \\
  --region us-east-1 \\
  --output json
</code></pre>
<ol>
<li>انتظر دقيقة، ثم أعد تحميل <code>https://YOUR_CLOUDFRONT_DOMAIN</code>. ينبغي أن ترى المحتوى المحدّث.</li>
</ol>
<h3 id="checkpoint-نقطة-تحقق-6"><bdi>Checkpoint </bdi>(نقطة تحقّق)</h3>
<p>محتواك المحدّث متاح مباشرةً على <code>https://YOUR_CLOUDFRONT_DOMAIN</code>. ودورة النشر (المزامنة + <strong>invalidation (إبطال)</strong>) تعمل من طرف إلى طرف.</p>
<h2 id="failure-diagnosis-تشخيص-الأعطال"><bdi>Failure diagnosis </bdi>(تشخيص الأعطال)</h2>
<ul>
<li><strong>يعيد CloudFront الخطأ <code>403 Forbidden</code> لملفات موجودة:</strong> سياسة bucket S3 لا تثق بـ <strong>origin access control (التحكّم في الوصول إلى الأصل)</strong> الخاص بتوزيعك، أو أن الأصل لا يزال مهيّأً بشكل غير صحيح.</li>
<li><strong>لا تظهر الصفحة المحدّثة أبدًا بعد المزامنة:</strong> وصل الملف الجديد إلى S3، لكن CloudFront لا يزال يقدّم النسخة المخزّنة مؤقتًا. تأكّد من اكتمال الـ invalidation قبل إعادة الاختبار.</li>
</ul>
<h2 id="stretch-goals-أهداف-إضافية"><bdi>Stretch goals </bdi>(أهداف إضافية)</h2>
<ul>
<li><strong>headers تخزين مؤقت متباينة</strong>: أعد تحميل أصولك مع <code>--cache-control &quot;public, max-age=31536000, immutable&quot;</code> للملفات المُجزَّأة و<code>--cache-control &quot;public, max-age=60&quot;</code> لـ<code>index.html</code>. تحقّق من ظهور الـ headers في استجابات <code>curl -I</code>.</li>
<li><strong>headers أمان</strong>: أرفق السياسة المُدارة <code>SecurityHeadersPolicy</code> (<code>67f7725c-6f97-4210-82d7-5512b31e9d03</code>) بسلوك التخزين المؤقت الافتراضي لتوزيعك. تحقّق من ظهور <code>strict-transport-security</code> و<code>x-content-type-options</code> و<code>x-frame-options</code> في headers الاستجابة.</li>
<li><strong>سكربت نشر</strong>: اكتب سكربت <code>deploy.sh</code> يؤتمت خطوتي المزامنة والـ invalidation. راجع <a href="https://stevekinney.com/courses/aws/automating-deploys-with-aws-cli">أتمتة النشر باستخدام AWS CLI</a> للقالب.</li>
</ul>
<blockquote>
<p><strong>نصيحة</strong></p>
<p>أتريد وضع هذا خلف نطاق مخصّص مع HTTPS على شهادتك الخاصة؟ راجع القسم الاختياري <a href="https://stevekinney.com/courses/aws/dns-for-frontend-engineers">النطاقات المخصّصة وDNS والشهادات</a> في نهاية الدورة. فهو يستعرض Route 53 وACM وربط كل شيء معًا.</p>
</blockquote>
<p>حين تصبح جاهزًا، قارن عملك بـ<a href="https://stevekinney.com/courses/aws/static-site-deployment-solution">الحل: نشر موقع ثابت من طرف إلى طرف</a>.</p>
`,d={book:e,chapter:"aws",chapterTitle:t,slug:n,title:o,headings:s,html:i};export{e as book,c as chapter,t as chapterTitle,d as default,s as headings,i as html,n as slug,o as title};
