const s="kinney",p="aws",n="نشر تطبيقات الويب على AWS",t="origin-access-control-for-s3",a="التحكّم في الوصول إلى الأصل في S3",o=[{depth:2,id:"why-oac-matters-لماذا-يهم-oac",text:"Why OAC Matters (لماذا يهمّ OAC)"},{depth:2,id:"oac-vs-oai-oac-مقابل-oai",text:"OAC vs. OAI (OAC مقابل OAI)"},{depth:2,id:"create-an-origin-access-control-إنشاء-تحكم-بالوصول-إلى-الأصل",text:"Create an Origin Access Control (إنشاء تحكّم بالوصول إلى الأصل)"},{depth:3,id:"with-the-sdk-باستخدام-sdk",text:"With the SDK (باستخدام SDK)"},{depth:2,id:"update-the-distribution-to-use-oac-تحديث-التوزيع-لاستخدام-oac",text:"Update the Distribution to Use OAC (تحديث التوزيع لاستخدام OAC)"},{depth:2,id:"update-the-s3-bucket-policy-تحديث-سياسة-حاوية-s3",text:"Update the S3 Bucket Policy (تحديث سياسة حاوية S3)"},{depth:2,id:"re-enable-block-public-access-إعادة-تفعيل-حجب-الوصول-العام",text:"Re-enable Block Public Access (إعادة تفعيل حجب الوصول العام)"},{depth:2,id:"verifying-it-works-التحقق-من-أنه-يعمل",text:"Verifying It Works (التحقّق من أنه يعمل)"},{depth:2,id:"the-complete-picture-الصورة-الكاملة",text:"The Complete Picture (الصورة الكاملة)"}],c=`<p>الآن، توزيع CloudFront لديك يعمل — يجلب الملفات من حاوية S3 ويقدّمها عبر <strong>edge locations (مواقع الحافة)</strong>. لكن حاوية S3 لديك متاحة للعامة أيضًا. فأي شخص يعرف عنوان URL الحاوية يمكنه تجاوز CloudFront كليًا والوصول إلى ملفاتك مباشرة من S3. وهذا يعني أنه يتخطّى التخزين المؤقت، ويتخطّى تهيئة HTTPS، ويتخطّى ترويسات الأمان، وربما يتخطّى أي ضوابط وصول تضعها على الحافة.</p>
<p>إن أردت نسخة AWS خطوة بخطوة من الإعداد نفسه، فإن <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html">دليل CloudFront لتقييد الوصول إلى أصل S3</a> هو المرجع الرسمي.</p>
<p><strong>origin access control (OAC، التحكّم في الوصول إلى الأصل)</strong> يصلح هذا. فهو يقيّد حاوية S3 بحيث لا يقرأ منها إلا CloudFront. وعناوين URL المباشرة لـ S3 تُرجع «Access Denied». وكل حركة المرور تتدفق عبر توزيعك: مخزّنة مؤقتًا، ومضغوطة، ومؤمّنة.</p>
<pre><code>flowchart LR
    Viewer[&quot;Viewer request&quot;] --&gt; Edge[&quot;CloudFront&quot;]
    Edge --&gt; Cache{&quot;Cache hit?&quot;}
    Cache -- &quot;Yes&quot; --&gt; Response[&quot;Return cached object&quot;]
    Cache -- &quot;No&quot; --&gt; Signed[&quot;Signed origin request via OAC&quot;]
    Signed --&gt; Bucket[&quot;Private S3 bucket&quot;]
    Bucket --&gt; Edge
    Edge --&gt; Viewer
    Direct[&quot;Direct S3 URL&quot;] --&gt; Denied[&quot;403 Access Denied&quot;]
</code></pre>
<h2 id="why-oac-matters-لماذا-يهم-oac"><bdi>Why OAC Matters </bdi>(لماذا يهمّ OAC)</h2>
<p>قد تفكّر: «من يهتم إن وصل أحد إلى حاويتي مباشرة؟ إنه موقع ويب عام.» إليك لماذا تهتم:</p>
<ol>
<li><strong>التكلفة</strong>: نقل بيانات S3 أغلى من نقل بيانات CloudFront في معظم الحالات. فإن تجاوز المستخدمون CloudFront وضربوا S3 مباشرة، دفعت أكثر.</li>
<li><strong>التخزين المؤقت</strong>: طلبات S3 المباشرة تتخطّى ذاكرة CDN المؤقتة، ما يعني أن كل طلب يصل إلى S3. وCloudFront يمتصّ قمم حركة المرور؛ أما S3 فلا.</li>
<li><strong>ترويسات الأمان</strong>: أي ترويسات أمان تهيّئها على توزيع CloudFront (HSTS وCSP وX-Frame-Options) لا تُطبَّق على استجابات S3 المباشرة. وستعدّ هذه في <a href="https://stevekinney.com/courses/aws/cloudfront-headers-cors-and-security">ترويسات CloudFront وCORS والأمان</a>.</li>
<li><strong>ضبط الوصول</strong>: إن أضفت لاحقًا مصادقة أو قيودًا جغرافية على مستوى CloudFront، فالوصول المباشر إلى S3 يتجاوزها كلها.</li>
</ol>
<blockquote>
<p><strong>نصيحة</strong></p>
<p>إن كنت تستخدم Vercel أو Netlify، فإن OAC هو مقابل ما تفعله تلك المنصّات لضمان أن مخرجات بنائك لا يمكن الوصول إليها إلا عبر شبكة CDN الخاصة بها، لا عبر تخزين الكائنات الأساسي. لكنك لم تضطر إلى التفكير في الأمر قط لأن المنصّة كانت تتولّاه.</p>
</blockquote>
<h2 id="oac-vs-oai-oac-مقابل-oai"><bdi>OAC vs. OAI </bdi>(OAC مقابل OAI)</h2>
<p>قد ترى إشارات إلى <strong>origin access identity (OAI، هوية الوصول إلى الأصل)</strong> في دروس ووثائق أقدم. وOAI هو سلف OAC، وما زال يعمل، لكن AWS توصي بـ OAC لكل التوزيعات الجديدة. وOAC يدعم ميزات إضافية لا يدعمها OAI:</p>
<ul>
<li><strong>server-side encryption (التشفير من جانب الخادم)</strong> باستخدام AWS KMS (<strong>SSE-KMS</strong>)</li>
<li>الطلبات الديناميكية (PUT وPOST وDELETE) إلى S3</li>
<li>حاويات S3 في كل مناطق AWS، بما في ذلك المناطق الاختيارية الأحدث</li>
</ul>
<p>في هذه الدورة، ستستخدم OAC حصريًا. وإن صادفت OAI في الواقع، فالمفاهيم متشابهة لكن التهيئة مختلفة.</p>
<h2 id="create-an-origin-access-control-إنشاء-تحكم-بالوصول-إلى-الأصل"><bdi>Create an Origin Access Control </bdi>(إنشاء تحكّم بالوصول إلى الأصل)</h2>
<p>أولًا، أنشئ مورد OAC:</p>
<pre><code class="language-bash">aws cloudfront create-origin-access-control \\
  --origin-access-control-config <span class="hljs-string">&#x27;{
    &quot;Name&quot;: &quot;my-frontend-app-oac&quot;,
    &quot;Description&quot;: &quot;OAC for my-frontend-app-assets S3 bucket&quot;,
    &quot;SigningProtocol&quot;: &quot;sigv4&quot;,
    &quot;SigningBehavior&quot;: &quot;always&quot;,
    &quot;OriginAccessControlOriginType&quot;: &quot;s3&quot;
  }&#x27;</span> \\
  --region us-east-1 \\
  --output json
</code></pre>
<p>تتضمن الاستجابة معرّف OAC:</p>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;OriginAccessControl&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;Id&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;E1OAC2EXAMPLE&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;OriginAccessControlConfig&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
      <span class="hljs-attr">&quot;Name&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;my-frontend-app-oac&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Description&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;OAC for my-frontend-app-assets S3 bucket&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;SigningProtocol&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;sigv4&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;SigningBehavior&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;always&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;OriginAccessControlOriginType&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;s3&quot;</span>
    <span class="hljs-punctuation">}</span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<p>بضعة أمور عن التهيئة:</p>
<ul>
<li><strong><code>SigningProtocol</code></strong>: <code>sigv4</code> هو AWS Signature Version 4، آلية التوقيع المعيارية لطلبات واجهة AWS البرمجية. وهو الخيار الوحيد المدعوم لأصول S3.</li>
<li><strong><code>SigningBehavior</code></strong>: <code>always</code> يعني أن CloudFront يوقّع كل طلب إلى S3. والبديل <code>no-override</code> يوقّع فقط الطلبات التي لا تحمل ترويسة <code>Authorization</code> أصلًا — ولن تحتاجه لموقع ثابت.</li>
<li><strong><code>OriginAccessControlOriginType</code></strong>: <code>s3</code> يخبر CloudFront أن هذا OAC مخصّص لأصل S3. ويدعم CloudFront أيضًا OAC لأنواع أصول أخرى (MediaStore وعناوين URL لدوال Lambda)، لكن S3 هو ما تحتاجه هنا.</li>
</ul>
<p>احفظ قيمة <code>Id</code> — ستحتاجها في الخطوة التالية.</p>
<p>في لوحة التحكم، يتولّى معالج <strong>Create distribution</strong> هذا تلقائيًا: اختيار «Allow private S3 bucket access to CloudFront» في خطوة تحديد الأصل ينشئ OAC ويرفقه في عملية واحدة.</p>
<p><img src="/arabic-cs-library/images/kinney/5e6d5d0cf02bbe4d.webp" alt="معالج CloudFront يعرض خانة «Allow private S3 bucket access to CloudFront» محدّدة وخيار «Use recommended origin settings» مختارًا."></p>
<h3 id="with-the-sdk-باستخدام-sdk"><bdi>With the SDK </bdi>(باستخدام SDK)</h3>
<pre><code class="language-typescript"><span class="hljs-keyword">import</span> {
  <span class="hljs-title class_">CloudFrontClient</span>,
  <span class="hljs-title class_">CreateOriginAccessControlCommand</span>,
  <span class="hljs-title class_">GetDistributionConfigCommand</span>,
  <span class="hljs-title class_">UpdateDistributionCommand</span>,
} <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@aws-sdk/client-cloudfront&#x27;</span>;

<span class="hljs-keyword">const</span> cloudfront = <span class="hljs-keyword">new</span> <span class="hljs-title class_">CloudFrontClient</span>({ <span class="hljs-attr">region</span>: <span class="hljs-string">&#x27;us-east-1&#x27;</span> });

<span class="hljs-keyword">const</span> oac = <span class="hljs-keyword">await</span> cloudfront.<span class="hljs-title function_">send</span>(
  <span class="hljs-keyword">new</span> <span class="hljs-title class_">CreateOriginAccessControlCommand</span>({
    <span class="hljs-title class_">OriginAccessControlConfig</span>: {
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">&#x27;my-frontend-app-oac&#x27;</span>,
      <span class="hljs-title class_">Description</span>: <span class="hljs-string">&#x27;OAC for my-frontend-app-assets S3 bucket&#x27;</span>,
      <span class="hljs-title class_">SigningProtocol</span>: <span class="hljs-string">&#x27;sigv4&#x27;</span>,
      <span class="hljs-title class_">SigningBehavior</span>: <span class="hljs-string">&#x27;always&#x27;</span>,
      <span class="hljs-title class_">OriginAccessControlOriginType</span>: <span class="hljs-string">&#x27;s3&#x27;</span>,
    },
  }),
);
<span class="hljs-keyword">const</span> oacId = oac.<span class="hljs-property">OriginAccessControl</span>!.<span class="hljs-property">Id</span>!;

<span class="hljs-comment">// Fetch, mutate, update — same three-step dance as the CLI, just without jq:</span>
<span class="hljs-keyword">const</span> current = <span class="hljs-keyword">await</span> cloudfront.<span class="hljs-title function_">send</span>(<span class="hljs-keyword">new</span> <span class="hljs-title class_">GetDistributionConfigCommand</span>({ <span class="hljs-title class_">Id</span>: <span class="hljs-string">&#x27;E1A2B3C4D5E6F7&#x27;</span> }));
<span class="hljs-keyword">const</span> config = current.<span class="hljs-property">DistributionConfig</span>!;
config.<span class="hljs-property">Origins</span>!.<span class="hljs-property">Items</span>![<span class="hljs-number">0</span>].<span class="hljs-property">OriginAccessControlId</span> = oacId;
config.<span class="hljs-property">Origins</span>!.<span class="hljs-property">Items</span>![<span class="hljs-number">0</span>].<span class="hljs-property">S3OriginConfig</span>!.<span class="hljs-property">OriginAccessIdentity</span> = <span class="hljs-string">&#x27;&#x27;</span>;

<span class="hljs-keyword">await</span> cloudfront.<span class="hljs-title function_">send</span>(
  <span class="hljs-keyword">new</span> <span class="hljs-title class_">UpdateDistributionCommand</span>({
    <span class="hljs-title class_">Id</span>: <span class="hljs-string">&#x27;E1A2B3C4D5E6F7&#x27;</span>,
    <span class="hljs-title class_">IfMatch</span>: current.<span class="hljs-property">ETag</span>,
    <span class="hljs-title class_">DistributionConfig</span>: config,
  }),
);
</code></pre>
<p>يتجنّب SDK بهلوانيات jq — فـ <code>GetDistributionConfigCommand</code> يُرجع التهيئة ككائن عادي يمكنك تعديله وإعادته إلى <code>UpdateDistributionCommand</code> مع <code>ETag</code> المُرجَع.</p>
<h2 id="update-the-distribution-to-use-oac-تحديث-التوزيع-لاستخدام-oac"><bdi>Update the Distribution to Use OAC </bdi>(تحديث التوزيع لاستخدام OAC)</h2>
<p>تحديث توزيع CloudFront عملية من ثلاث خطوات: اجلب التهيئة الحالية، وعدّلها، وقدّم التحديث مع <code>ETag</code> من الجلب.</p>
<p>اجلب التهيئة الحالية:</p>
<pre><code class="language-bash">aws cloudfront get-distribution-config \\
  --<span class="hljs-built_in">id</span> E1A2B3C4D5E6F7 \\
  --region us-east-1 \\
  --output json &gt; distribution-config-current.json
</code></pre>
<p>تحتوي الاستجابة حقلين في المستوى الأعلى: <code>ETag</code> و<code>DistributionConfig</code>. وتحتاج إلى كليهما. فـ <code>ETag</code> معرّف إصدار — يستخدمه CloudFront لمنع التعديلات المتزامنة (النمط نفسه الذي تتبعه طلبات HTTP الشرطية).</p>
<p>الآن عدّل التهيئة. تحتاج إلى إجراء تغييرين على الأصل داخل <code>DistributionConfig.Origins.Items[0]</code>:</p>
<ol>
<li>أضف <code>&quot;OriginAccessControlId&quot;: &quot;E1OAC2EXAMPLE&quot;</code> إلى الأصل.</li>
<li>تأكّد من أن <code>S3OriginConfig.OriginAccessIdentity</code> مضبوط على <code>&quot;&quot;</code> (سلسلة فارغة — فأنت لا تستخدم OAI القديم).</li>
</ol>
<p>ينبغي أن يبدو الأصل المحدّث هكذا:</p>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;Id&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;S3-my-frontend-app-assets&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;DomainName&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;my-frontend-app-assets.s3.us-east-1.amazonaws.com&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;OriginAccessControlId&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;E1OAC2EXAMPLE&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;S3OriginConfig&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;OriginAccessIdentity&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;&quot;</span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<p>استخرج الجزء <code>DistributionConfig</code> وحده إلى ملف جديد (مع إزالة غلاف <code>ETag</code>). لا تحاول تعديل هذا يدويًا — فالملف كبير، وطلب <code>update-distribution</code> يرفضه إن لم يطابق المخطط مطابقة تامة. استخدم <code>jq</code>:</p>
<pre><code class="language-bash">jq <span class="hljs-string">&#x27;.DistributionConfig&#x27;</span> distribution-config-current.json &gt; distribution-config-updated.json

<span class="hljs-comment"># Apply your two edits to distribution-config-updated.json:</span>
<span class="hljs-comment">#   1. Set .Origins.Items[0].OriginAccessControlId = &quot;E1OAC2EXAMPLE&quot;</span>
<span class="hljs-comment">#   2. Ensure .Origins.Items[0].S3OriginConfig.OriginAccessIdentity = &quot;&quot;</span>
<span class="hljs-comment"># You can do both in one shot with jq:</span>

jq <span class="hljs-string">&#x27;.Origins.Items[0].OriginAccessControlId = &quot;E1OAC2EXAMPLE&quot;
    | .Origins.Items[0].S3OriginConfig.OriginAccessIdentity = &quot;&quot;&#x27;</span> \\
   distribution-config-updated.json &gt; distribution-config-updated.tmp \\
  &amp;&amp; <span class="hljs-built_in">mv</span> distribution-config-updated.tmp distribution-config-updated.json

<span class="hljs-comment"># Capture the ETag for the --if-match flag:</span>
ETAG=$(jq -r <span class="hljs-string">&#x27;.ETag&#x27;</span> distribution-config-current.json)
</code></pre>
<p>الآن قدّم التحديث:</p>
<pre><code class="language-bash">aws cloudfront update-distribution \\
  --<span class="hljs-built_in">id</span> E1A2B3C4D5E6F7 \\
  --if-match <span class="hljs-string">&quot;<span class="hljs-variable">$ETAG</span>&quot;</span> \\
  --distribution-config file://distribution-config-updated.json \\
  --region us-east-1 \\
  --output json
</code></pre>
<p>إن لم يطابق <code>ETag</code>، رفض CloudFront التحديث — وهذا يمنعك من الكتابة فوق تغييرات أجراها شخص آخر (أو عملية متزامنة).</p>
<p>في لوحة التحكم، يعرض تبويب <strong>Origins</strong> في توزيعك OAC مرفقًا بأصل S3 في عمود <strong>Origin access</strong>.</p>
<p><img src="/arabic-cs-library/images/kinney/0c45ad9b26f91092.webp" alt="تبويب Origins في توزيع CloudFront يعرض أصل S3 مع معرّف OAC في عمود Origin access."></p>
<h2 id="update-the-s3-bucket-policy-تحديث-سياسة-حاوية-s3"><bdi>Update the S3 Bucket Policy </bdi>(تحديث سياسة حاوية S3)</h2>
<p>OAC مرفق بـ CloudFront، لكن S3 لا يعرف عنه شيئًا بعد. تحتاج إلى استبدال سياسة حاويتك بسياسة تسمح لـ CloudFront بالقراءة من الحاوية وترفض كل من عداه.</p>
<p>إن كنت قد اتبعت <a href="https://stevekinney.com/courses/aws/bucket-policies-and-public-access">سياسات الحاويات والوصول العام</a>، فحاويتك تحمل الآن سياسة قراءة عامة فيها <code>&quot;Principal&quot;: &quot;*&quot;</code>. استبدلها بهذه (وهي متوفرة أيضًا باسم <a href="https://github.com/stevekinney/scratch-lab/blob/main/policies/bucket-policies/cloudfront-oac.json"><code>cloudfront-oac.json</code></a> في مستودع Scratch Lab):</p>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;Version&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;2012-10-17&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;Statement&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
    <span class="hljs-punctuation">{</span>
      <span class="hljs-attr">&quot;Sid&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;AllowCloudFrontServicePrincipal&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Effect&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Allow&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Principal&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;Service&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;cloudfront.amazonaws.com&quot;</span>
      <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Action&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;s3:GetObject&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Resource&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;arn:aws:s3:::my-frontend-app-assets/*&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Condition&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;StringEquals&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
          <span class="hljs-attr">&quot;AWS:SourceArn&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;arn:aws:cloudfront::123456789012:distribution/E1A2B3C4D5E6F7&quot;</span>
        <span class="hljs-punctuation">}</span>
      <span class="hljs-punctuation">}</span>
    <span class="hljs-punctuation">}</span>
  <span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<p>تفعل هذه السياسة شيئين:</p>
<ul>
<li><strong>تسمح</strong> لـ <strong>service principal (المبدأ الخدمي)</strong> الخاص بـ CloudFront (<code>cloudfront.amazonaws.com</code>) باستدعاء <code>s3:GetObject</code> على حاويتك.</li>
<li><strong>تقيّد</strong> ذلك الوصول بتوزيعك المحدّد باستخدام <strong>condition (شرط)</strong>. فلا يمكن إلا للتوزيع <code>E1A2B3C4D5E6F7</code> في الحساب <code>123456789012</code> أن يقرأ من هذه الحاوية. أما توزيعات CloudFront الأخرى — حتى تلك الموجودة في حساب AWS نفسه — فمحجوبة.</li>
</ul>
<p>طبّق السياسة:</p>
<pre><code class="language-bash">aws s3api put-bucket-policy \\
  --bucket my-frontend-app-assets \\
  --policy file://bucket-policy-oac.json \\
  --region us-east-1
</code></pre>
<p>في لوحة التحكم، يعرض تبويب <strong>Permissions</strong> في الحاوية السياسة المحدّثة مع المبدأ الخدمي <code>cloudfront.amazonaws.com</code> وARN التوزيع في الشرط.</p>
<p><img src="/arabic-cs-library/images/kinney/6bd6bfc12f1ce110.webp" alt="تبويب Permissions في حاوية S3 يعرض سياسة الحاوية مع cloudfront.amazonaws.com كمبدأ خدمي وشرط يقيّد الوصول إلى ARN توزيع محدّد."></p>
<h2 id="re-enable-block-public-access-إعادة-تفعيل-حجب-الوصول-العام"><bdi>Re-enable Block Public Access </bdi>(إعادة تفعيل حجب الوصول العام)</h2>
<p>مع وجود OAC، لم تعد حاويتك بحاجة إلى أن تكون متاحة للعامة. أعد تفعيل إعدادات حجب الوصول العام التي عطّلتها في <a href="https://stevekinney.com/courses/aws/bucket-policies-and-public-access">سياسات الحاويات والوصول العام</a>:</p>
<pre><code class="language-bash">aws s3api put-public-access-block \\
  --bucket my-frontend-app-assets \\
  --public-access-block-configuration \\
    <span class="hljs-string">&quot;BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true&quot;</span> \\
  --region us-east-1
</code></pre>
<blockquote>
<p><strong>تحذير</strong></p>
<p>انتظر — هل أعدت للتو تفعيل حجب الوصول العام مع وجود سياسة حاوية تسمح لـ CloudFront؟ نعم. فسياسة المبدأ الخدمي لـ CloudFront ليست سياسة «عامة» في تعريف AWS. فحجب الوصول العام يحجب السياسات التي فيها <code>&quot;Principal&quot;: &quot;*&quot;</code> (الجميع) أو السياسات التي تمنح الوصول لأي مستخدم مجهول. أما سياسة مقيّدة بالمبدأ الخدمي <code>cloudfront.amazonaws.com</code> مع شرط على ARN توزيع محدّد، فلا تُعدّ عامة. وهكذا تريد AWS بالضبط أن تعمل.</p>
</blockquote>
<h2 id="verifying-it-works-التحقق-من-أنه-يعمل"><bdi>Verifying It Works </bdi>(التحقّق من أنه يعمل)</h2>
<p>اختبر أن CloudFront ما زال يقدّم محتواك:</p>
<pre><code class="language-bash">curl -I https://d1234abcdef.cloudfront.net/index.html
</code></pre>
<p>ينبغي أن تحصل على استجابة <code>200 OK</code> مع ترويسات CloudFront.</p>
<p>الآن اختبر أن الوصول المباشر إلى S3 محجوب:</p>
<pre><code class="language-bash">curl -I https://my-frontend-app-assets.s3.us-east-1.amazonaws.com/index.html
</code></pre>
<p>ينبغي أن تحصل على استجابة <code>403 Forbidden</code>. فالحاوية لم تعد متاحة للعامة — لا يقرأ منها إلا CloudFront.</p>
<h2 id="the-complete-picture-الصورة-الكاملة"><bdi>The Complete Picture </bdi>(الصورة الكاملة)</h2>
<p>إليك ما تبدو عليه البنية بعد تهيئة OAC:</p>
<ol>
<li>يطلب المستخدم <code>https://d1234abcdef.cloudfront.net/index.html</code>.</li>
<li>يفحص CloudFront ذاكرته المؤقتة على الحافة.</li>
<li>عند <strong>cache miss (غياب الكائن من الذاكرة المؤقتة)</strong>، يرسل CloudFront طلبًا موقّعًا إلى S3 باستخدام بيانات اعتماد SigV4 الخاصة بـ OAC.</li>
<li>تفحص S3 سياسة الحاوية، وترى أن الطلب من <code>cloudfront.amazonaws.com</code> مع ARN التوزيع الصحيح، فتُرجع الكائن.</li>
<li>يخزّن CloudFront الكائن مؤقتًا ويعيده إلى المستخدم.</li>
<li>أي طلب مباشر إلى S3 (دون توقيع CloudFront) يُرفض.</li>
</ol>
<p>هذه هي البنية الصحيحة لواجهة أمامية ثابتة على AWS. وبصراحة، هو أحد تلك الأمور التي تبدو ككثير من الطقوس أول مرة تعدّها، لكنك لا تفكّر فيه مجددًا بعد أن يستقرّ. فملفاتك تعيش في حاوية S3 خاصة، والسبيل الوحيد للوصول إليها هو توزيع CloudFront لديك.</p>
<blockquote>
<p><strong>نصيحة</strong></p>
<p>إن احتجت يومًا إلى تصحيح مشكلات OAC، فافحص ثلاثة أشياء: (1) أن معرّف OAC على أصل التوزيع يطابق OAC الذي أنشأته، (2) أن سياسة الحاوية تمنح <code>s3:GetObject</code> للمبدأ الخدمي <code>cloudfront.amazonaws.com</code> مع شرط على ARN توزيعك، (3) أن حقل <code>S3OriginConfig.OriginAccessIdentity</code> سلسلة فارغة (لا محذوف — فارغة).</p>
</blockquote>
<p>محتواك مقفل خلف CloudFront ومؤمّن بشكل صحيح. في الدرس التالي، ستتعلم كيف يخزّن CloudFront محتواك مؤقتًا — كيف تعمل <strong>cache behaviors (سلوكيات التخزين المؤقت)</strong> ومدد <strong>TTL</strong> وعمليات <strong>invalidation (الإبطال)</strong> — حتى تتحكّم فيما يُخزَّن مؤقتًا، وكم من الوقت، وكيف تفرض تحديثًا بعد عمليات النشر.</p>
`,l={book:s,chapter:"aws",chapterTitle:n,slug:t,title:a,headings:o,html:c};export{s as book,p as chapter,n as chapterTitle,l as default,o as headings,c as html,t as slug,a as title};
