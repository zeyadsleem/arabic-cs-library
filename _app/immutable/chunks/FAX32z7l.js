const s="go-tasker",n="part3",t="الجزء الثالث: المرفقات وقوالب البريد والطابور والمهام المجدولة",a="s3-presigned-urls",e="عميل S3 والروابط الموقّعة مسبقًا",p=[{depth:2,id:"لماذا-رابط-موقع",text:"لماذا رابط موقّع؟"},{depth:2,id:"عميل-التخزين",text:"عميل التخزين"},{depth:2,id:"الرفع",text:"الرفع"},{depth:2,id:"الرابط-الموقع",text:"الرابط الموقّع"},{depth:2,id:"المراجع",text:"المراجع"}],l=`<h2 id="لماذا-رابط-موقع">لماذا رابط موقّع؟</h2>
<p>الملف لا يمرّ عبر الخادم عند التنزيل. العميل يطلب من الخادم رابطًا، والخادم يوقّعه بمفتاحه السري ويرسله، ثم ينزّل العميل الملف من التخزين مباشرةً. الفائدة أنّ الخادم لا يحمل بايتات الملفات، وأنّ الرابط صالح لساعة واحدة فقط ولا يُخزَّن.</p>
<h2 id="عميل-التخزين">عميل التخزين</h2>
<p>البنية <code>AWS</code> تحمل عميل S3، ودالة الإنشاء تبني الإعداد من إعدادات الخادم:</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> aws

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;context&quot;</span>

	<span class="hljs-string">&quot;github.com/aws/aws-sdk-go-v2/aws&quot;</span>
	<span class="hljs-string">&quot;github.com/aws/aws-sdk-go-v2/config&quot;</span>
	<span class="hljs-string">&quot;github.com/aws/aws-sdk-go-v2/credentials&quot;</span>
	<span class="hljs-string">&quot;github.com/sriniously/tasker/internal/server&quot;</span>
)

<span class="hljs-keyword">type</span> AWS <span class="hljs-keyword">struct</span> {
	S3 *S3Client
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">NewAWS</span><span class="hljs-params">(server *server.Server)</span></span> (*AWS, <span class="hljs-type">error</span>) {
	awsConfig := server.Config.AWS

	configOptions := []<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(*config.LoadOptions)</span></span> <span class="hljs-type">error</span>{
		config.WithRegion(awsConfig.Region),
		config.WithCredentialsProvider(credentials.NewStaticCredentialsProvider(
			awsConfig.AccessKeyID,
			awsConfig.SecretAccessKey,
			<span class="hljs-string">&quot;&quot;</span>,
		)),
	}

	<span class="hljs-comment">// Add custom endpoint if provided (for S3-compatible services like Sevalla)</span>
	<span class="hljs-keyword">if</span> awsConfig.EndpointURL != <span class="hljs-string">&quot;&quot;</span> {
		configOptions = <span class="hljs-built_in">append</span>(configOptions, config.WithEndpointResolverWithOptions(
			aws.EndpointResolverWithOptionsFunc(<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(service, region <span class="hljs-type">string</span>,
				options ...<span class="hljs-keyword">interface</span>{},
			)</span></span> (aws.Endpoint, <span class="hljs-type">error</span>) {
				<span class="hljs-keyword">return</span> aws.Endpoint{
					URL:           awsConfig.EndpointURL,
					SigningRegion: awsConfig.Region,
				}, <span class="hljs-literal">nil</span>
			}),
		))
	}

	cfg, err := config.LoadDefaultConfig(context.TODO(), configOptions...)
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>, err
	}

	<span class="hljs-keyword">return</span> &amp;AWS{
		S3: NewS3Client(server, cfg),
	}, <span class="hljs-literal">nil</span>
}
</code></pre>
<p>قسمان يستحقّان الانتباه. الأول <strong>بيانات الاعتماد</strong>: المفتاح والسري يأتيان من الإعدادات (متغيّرات البيئة) لا من الكود. والثاني <strong>نقطة النهاية المخصّصة</strong>: المشروع لا يستخدم AWS فعلًا بل تخزينًا متوافقًا معه، فيُضاف <code>WithEndpointResolverWithOptions</code> ليوجّه الـ SDK إلى عنوان آخر مع توقيع للمنطقة نفسها.</p>
<p><img src="/arabic-cs-library/images/go-tasker/part3--s3-presigned-urls--scalar-download-url.webp" alt="منصّة Scalar وفيها نقطة الحصول على رابط تنزيل موقّع، مع رمز الدخول في الترويسة ومعرّفَي المهمة والمرفق"></p>
<h2 id="الرفع">الرفع</h2>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(s *S3Client)</span></span> UploadFile(ctx context.Context, bucket <span class="hljs-type">string</span>, fileName <span class="hljs-type">string</span>, file io.Reader) (<span class="hljs-type">string</span>, <span class="hljs-type">error</span>) {
	fileKey := fmt.Sprintf(<span class="hljs-string">&quot;%s_%d&quot;</span>, fileName, time.Now().Unix())

	<span class="hljs-keyword">var</span> buffer bytes.Buffer
	_, err := io.Copy(&amp;buffer, file)
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">return</span> <span class="hljs-string">&quot;&quot;</span>, fmt.Errorf(<span class="hljs-string">&quot;failed to read file: %w&quot;</span>, err)
	}

	_, err = s.client.PutObject(ctx, &amp;s3.PutObjectInput{
		Bucket:      aws.String(bucket),
		Key:         aws.String(fileKey),
		Body:        bytes.NewReader(buffer.Bytes()),
		ContentType: aws.String(http.DetectContentType(buffer.Bytes())),
	})
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">return</span> <span class="hljs-string">&quot;&quot;</span>, fmt.Errorf(<span class="hljs-string">&quot;failed to upload file to S3: %w&quot;</span>, err)
	}

	<span class="hljs-keyword">return</span> fileKey, <span class="hljs-literal">nil</span>
}
</code></pre>
<p>هنا تفصيلان:</p>
<p><strong>المفتاح ليس اسم الملف.</strong> <code>fileKey</code> هو الاسم زائد الطابع الزمني. لو كان الاسم وحده، لرفع مستخدمان ملفًا باسم <code>report.pdf</code> لدهس الثاني الأول.</p>
<p><strong><code>http.DetectContentType</code></strong> يقرأ أول البايتات ويعطي النوع الحقيقي. لا يُعتمد على النوع الذي يرسله العميل، لأنّه ادّعاء لا يقين.</p>
<p>والقراءة إلى <code>bytes.Buffer</code> أولًا ضرورية: الـ SDK يحتاج طول المحتوى للتوقيع، والبثّ المباشر من الشبكة لا يعطي طولًا معروفًا مسبقًا.</p>
<h2 id="الرابط-الموقع">الرابط الموقّع</h2>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(s *S3Client)</span></span> CreatePresignedUrl(ctx context.Context, bucket <span class="hljs-type">string</span>, objectKey <span class="hljs-type">string</span>) (<span class="hljs-type">string</span>, <span class="hljs-type">error</span>) {
	presignClient := s3.NewPresignClient(s.client)

	expiration := time.Minute * <span class="hljs-number">60</span>

	presignedUrl, err := presignClient.PresignGetObject(ctx,
		&amp;s3.GetObjectInput{
			Bucket: aws.String(bucket),
			Key:    aws.String(objectKey),
		},
		s3.WithPresignExpires(expiration))
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">return</span> <span class="hljs-string">&quot;&quot;</span>, err
	}

	<span class="hljs-keyword">return</span> presignedUrl.URL, <span class="hljs-literal">nil</span>
}
</code></pre>
<p><code>PresignGetObject</code> تُنتج رابطًا يحمل توقيعًا صالحًا لساعة (<code>time.Minute * 60</code>). بعدها لا يحتاج العميل أي رمز دخول: الرابط نفسه هو الإذن، وهو إذن محدود بملف واحد ومدة واحدة.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=ANSO2Y9szJI&amp;t=300s">فيديو الفصل: عميل S3 والروابط الموقّعة مسبقًا</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/">توثيق Go الرسمي</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «S3 client and pre-signed URLs» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,r={book:s,chapter:n,chapterTitle:t,slug:a,title:e,headings:p,html:l};export{s as book,n as chapter,t as chapterTitle,r as default,p as headings,l as html,a as slug,e as title};
