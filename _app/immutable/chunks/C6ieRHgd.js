const t="kinney",s="aws",o="نشر تطبيقات الويب على AWS",n="what-is-a-cdn",e="ما تفعله شبكة توصيل المحتوى ولماذا تحتاج إليها",d=[{depth:2,id:"why-this-matters-لماذا-يهم-هذا",text:"Why This Matters (لماذا يهم هذا)"},{depth:2,id:"builds-on-يبني-على",text:"Builds On (يبني على)"},{depth:2,id:"the-problem-physics-المشكلة-الفيزياء",text:"The Problem: Physics (المشكلة: الفيزياء)"},{depth:2,id:"how-a-cdn-fixes-this-كيف-تحل-cdn-هذه-المشكلة",text:"How a CDN Fixes This (كيف تحلّ CDN هذه المشكلة)"},{depth:2,id:"cloudfront-in-aws-cloudfront-في-aws",text:"CloudFront in AWS (CloudFront في AWS)"},{depth:2,id:"what-cloudfront-gives-you-that-s3-doesnt-ما-يمنحك-إياه-cloudfront-ولا-يمنحك-إياه-s3",text:"What CloudFront Gives You That S3 Doesn't (ما يمنحك إياه CloudFront ولا يمنحك إياه S3)"},{depth:2,id:"the-cloudfront-request-flow-تدفق-الطلب-في-cloudfront",text:"The CloudFront Request Flow (تدفق الطلب في CloudFront)"},{depth:2,id:"price-classes-فئات-الأسعار",text:"Price Classes (فئات الأسعار)"},{depth:2,id:"when-you-dont-need-cloudfront-متى-لا-تحتاج-إلى-cloudfront",text:"When You Don't Need CloudFront (متى لا تحتاج إلى CloudFront)"},{depth:2,id:"verification-التحقق",text:"Verification (التحقق)"},{depth:2,id:"common-failure-modes-أنماط-الفشل-الشائعة",text:"Common Failure Modes (أنماط الفشل الشائعة)"}],r=`<p>عندما تنشر على Vercel، يُحمَّل موقعك بسرعة في نيويورك وبسرعة في طوكيو. وعندما تنشر إلى حاوية S3 واحدة في <code>us-east-1</code>، يُحمَّل موقعك بسرعة في فرجينيا وأبطأ بشكل ملحوظ في كل مكان آخر. والفرق هو <strong>CDN</strong> — شبكة توصيل المحتوى (Content Delivery Network).</p>
<p>وإن أردت نسخة AWS المعتمدة من سطح المنتج أثناء القراءة، فإن <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html">دليل مطوّر CloudFront</a> هو المرجع الرسمي.</p>
<p>لقد كنت تستخدم شبكات CDN طوال مسيرتك المهنية، حتى لو لم تضبط واحدة قط. ففي كل مرة نشرت فيها على Vercel أو Netlify أو Cloudflare Pages، وضعت تلك المنصات شبكة CDN بين ملفاتك ومستخدميك. و<strong>CloudFront</strong> هو شبكة CDN الخاصة بـ AWS، وهو ما يحوّل حاوية S3 لديك من «ملفات في منطقة واحدة» إلى «واجهة أمامية موزّعة عالميًا».</p>
<h2 id="why-this-matters-لماذا-يهم-هذا"><bdi>Why This Matters </bdi>(لماذا يهم هذا)</h2>
<p>شبكات CDN هي النقطة التي يتوقّف فيها أداء الواجهة الأمامية عن كونه شأنًا تطبيقيًا بحتًا ويصبح شأنًا جغرافيًا. فبمجرد أن يصبح المستخدمون بعيدين عن أصلك، تهيمن الشبكة. وCloudFront هو الخدمة التي تجعل موقعك يبدو محليًا حتى عندما لا تكون الحاوية كذلك.</p>
<h2 id="builds-on-يبني-على"><bdi>Builds On </bdi>(يبني على)</h2>
<p>يبني هذا الدرس على أساس S3 من الوحدة السابقة. فلديك بالفعل النموذج الذهني «ملفات ثابتة في حاوية». والآن تضيف الطبقة التي تخزّن تلك الملفات مؤقتًا على الحافة، وتنهي HTTPS للمستخدمين، وتصبح الوجه العام للنشر.</p>
<pre><code>flowchart LR
    User[&quot;User in Tokyo&quot;] --&gt; Edge[&quot;Nearest CloudFront edge&quot;]
    Edge --&gt; Cache{&quot;Cached file?&quot;}
    Cache -- &quot;Yes&quot; --&gt; Hit[&quot;Return file from edge cache&quot;]
    Cache -- &quot;No&quot; --&gt; Origin[&quot;Fetch from S3 origin in us-east-1&quot;]
    Origin --&gt; Edge
    Edge --&gt; User
</code></pre>
<h2 id="the-problem-physics-المشكلة-الفيزياء"><bdi>The Problem: Physics </bdi>(المشكلة: الفيزياء)</h2>
<p>يخزّن S3 ملفاتك في منطقة AWS واحدة. فإذا كانت حاويتك في <code>us-east-1</code> (شمال فرجينيا)، فمستخدم في سيدني يبعد نحو 15,000 كيلومتر. والضوء يسير في الألياف بسرعة تعادل نحو ثلثي سرعته في الفراغ، وكل طلب عليه أن يقطع الرحلة ذهابًا وعودة: من المتصفح إلى الخادم ثم يعود. هذه فيزياء، ولا يمكنك التفاوض مع الفيزياء.</p>
<p>قد يحتاج موقع ثابت إلى 20–30 طلبًا ليُحمَّل بالكامل: HTML وCSS وحزم JavaScript والخطوط والصور. وكل طلب يدفع ضريبة زمن الاستجابة. فمستخدم في فرجينيا يرى الصفحة في 200 ميلي ثانية. أما مستخدم في سيدني فينتظر 800 ميلي ثانية أو أكثر. والمستخدمون يلاحظون الفرق، وكذلك نتيجة Core Web Vitals من Google.</p>
<h2 id="how-a-cdn-fixes-this-كيف-تحل-cdn-هذه-المشكلة"><bdi>How a CDN Fixes This </bdi>(كيف تحلّ CDN هذه المشكلة)</h2>
<p>شبكة <strong>CDN (توصيل المحتوى)</strong> هي شبكة من الخوادم — تُسمّى <strong>edge locations (مواقع الحافة)</strong> — موزّعة حول العالم. فبدلًا من عودة كل طلب إلى خادم أصلك (وهو هنا حاوية S3 لديك)، تخزّن CDN محتواك مؤقتًا في مواقع حافة قريبة من مستخدميك.</p>
<p>وهذا ما يحدث عندما يطلب مستخدم في طوكيو موقعك عبر CloudFront:</p>
<ol>
<li>يحلّ المتصفح نطاقك ويتّصل بأقرب موقع حافة في CloudFront (الذي يكون في طوكيو على الأرجح).</li>
<li>يفحص CloudFront ذاكرته المؤقتة المحلية بحثًا عن الملف المطلوب.</li>
<li><strong>cache hit (إصابة في الذاكرة المؤقتة)</strong>: الملف مخزّن مؤقتًا بالفعل في موقع الحافة هذا. فيرجعه CloudFront فورًا. ولا يمسّ الطلب S3 إطلاقًا.</li>
<li><strong>cache miss (غياب في الذاكرة المؤقتة)</strong>: الملف غير مخزّن مؤقتًا بعد. فيجلبه CloudFront من S3، أي <strong>origin (الأصل)</strong>، ويرجعه إلى المستخدم، ويخزّنه مؤقتًا في موقع حافة طوكيو للطلبات المستقبلية.</li>
</ol>
<p>وبعد الطلب الأول، يحصل كل مستخدم لاحق في منطقة طوكيو على الملف من موقع الحافة المحلي — رحلة ذهاب وعودة تستغرق بضعة ميلي ثانية بدلًا من بضع مئات.</p>
<blockquote>
<p><strong>نصيحة</strong></p>
<p>هذا هو النموذج نفسه بالضبط الذي تستخدمه Vercel وNetlify. فعندما تقدّم Vercel موقعك عالميًا، فهي تستخدم شبكة CDN. وCloudFront هو تلك الشبكة — أنت فقط تضبطه بنفسك بدلًا من أن تدع منصة تجرّده من تفاصيله.</p>
</blockquote>
<h2 id="cloudfront-in-aws-cloudfront-في-aws"><bdi>CloudFront in AWS </bdi>(CloudFront في AWS)</h2>
<p><strong>CloudFront</strong> هو خدمة CDN الخاصة بـ AWS. وله أكثر من 600 موقع حافة في أكثر من 100 مدينة وفي أكثر من 50 بلدًا. وعندما تنشئ <strong>distribution (توزيع)</strong> CloudFront، فأنت تخبر AWS: «هذا أصل محتواي، وهذه طريقة تخزينه مؤقتًا التي أريدها، وهذا النطاق الذي أريد تقديمه منه».</p>
<p>يجمع التوزيع عدة مفاهيم رأيتها بالفعل (أو ستراها قريبًا):</p>
<ul>
<li><strong>origin (الأصل)</strong>: من أين تجلب CloudFront المحتوى. وهو عندنا حاوية S3 (مضبوطة في <a href="https://stevekinney.com/courses/aws/creating-and-configuring-a-bucket">إنشاء حاوية S3 وإعدادها</a>).</li>
<li><strong>cache behaviors (سلوكات التخزين المؤقت)</strong>: قواعد تتحكّم في كيفية تخزين CloudFront للمحتوى مؤقتًا — <strong>TTL (مدد الصلاحية)</strong>، وأي الترويسات تُمرَّر، وأي المسارات تُخزَّن مؤقتًا بطريقة مختلفة.</li>
<li><strong>SSL certificate (شهادة SSL)</strong>: شهادة ACM تمنحك HTTPS على نطاقك المخصّص (وهو ما يُغطّى في <a href="https://stevekinney.com/courses/aws/certificate-renewal-and-us-east-1">تجديد الشهادات وشرط us-east-1</a>).</li>
<li><strong>custom domain (نطاق مخصّص)</strong>: اسم نطاق يشير إلى التوزيع، وستربطه في قسم توجيه النطاقات المخصّصة في Route 53.</li>
</ul>
<p>ومعًا، تُنتج هذه واجهة أمامية موزّعة عالميًا ومؤمّنة بـ HTTPS تُقدَّم من مواقع الحافة — وهو الشيء نفسه الذي تحصل عليه من Vercel بلا أي إعداد، إلا أنك الآن تتحكّم في كل مفتاح.</p>
<h2 id="what-cloudfront-gives-you-that-s3-doesnt-ما-يمنحك-إياه-cloudfront-ولا-يمنحك-إياه-s3"><bdi>What CloudFront Gives You That S3 Doesn't </bdi>(ما يمنحك إياه CloudFront ولا يمنحك إياه S3)</h2>
<p>استضافة المواقع الثابتة في S3 (المضبوطة في <a href="https://stevekinney.com/courses/aws/static-website-hosting-on-s3">استضافة موقع ثابت على S3</a>) تمنحك موقعًا يعمل. أما CloudFront فيحوّله إلى نشر بمستوى الإنتاج:</p>
<table>
<thead>
<tr>
<th>الإمكانية</th>
<th>استضافة مواقع S3</th>
<th>S3 + CloudFront</th>
</tr>
</thead>
<tbody>
<tr>
<td>HTTPS</td>
<td>لا (HTTP فقط)</td>
<td>نعم (بشهادة ACM)</td>
</tr>
<tr>
<td>زمن الاستجابة عالميًا</td>
<td>مرتفع (منطقة واحدة)</td>
<td>منخفض (مواقع حافة حول العالم)</td>
</tr>
<tr>
<td>نطاق مخصّص</td>
<td>محدود (CNAME فقط، بلا HTTPS)</td>
<td>دعم كامل (بسجلات Alias في Route 53)</td>
</tr>
<tr>
<td>التحكم في التخزين المؤقت</td>
<td>أساسي (ترويسات <code>Cache-Control</code> فقط)</td>
<td>دقيق (سلوكات ومدد صلاحية وإبطالات)</td>
</tr>
<tr>
<td>ترويسات الأمان</td>
<td>لا شيء</td>
<td><strong>response headers policies (سياسات ترويسات الاستجابة)</strong> (HSTS وCSP وإلخ)</td>
</tr>
<tr>
<td>تقييد الوصول</td>
<td>حاوية عامة مطلوبة</td>
<td>تبقى الحاوية خاصة عبر <strong>origin access control (التحكم في الوصول إلى الأصل)</strong></td>
</tr>
<tr>
<td>الحماية من DDoS</td>
<td>أساسية</td>
<td>AWS Shield Standard (مشمولة مجانًا)</td>
</tr>
</tbody>
</table>
<p>ذلك الصف الأخير أهم مما قد تظن. ولأكون صريحًا: لم أقدّر AWS Shield Standard حقّ قدره حتى رأيت ارتفاعًا مفاجئًا في الحركة يضرب نقطة نهاية S3 غير محمية. فـ CloudFront يأتي مع Shield Standard بلا تكلفة إضافية، وهو يوفّر حماية تلقائية من هجمات DDoS الشائعة. أما نقاط نهاية مواقع S3 فمكشوفة مباشرة.</p>
<h2 id="the-cloudfront-request-flow-تدفق-الطلب-في-cloudfront"><bdi>The CloudFront Request Flow </bdi>(تدفق الطلب في CloudFront)</h2>
<p>فهم تدفق الطلب يساعدك على تصحيح المشكلات لاحقًا. وهذا ما يحدث في كل طلب إلى توزيع CloudFront لديك:</p>
<ol>
<li><strong>تحليل DNS</strong>: يحلّ متصفح المستخدم نطاقك (مثل <code>example.com</code>) إلى عنوان IP لموقع حافة CloudFront.</li>
<li><strong>TLS handshake (مصافحة TLS)</strong>: ينشئ المتصفح اتصال HTTPS مع موقع الحافة باستخدام شهادة ACM لديك.</li>
<li><strong>البحث في الذاكرة المؤقتة</strong>: يفحص CloudFront ذاكرته المؤقتة بحثًا عن المسار المطلوب.</li>
<li><strong>إصابة في الذاكرة المؤقتة</strong>: تُرجع الاستجابة المخزّنة مؤقتًا. انتهى.</li>
<li><strong>غياب في الذاكرة المؤقتة</strong>: يُمرَّر الطلب إلى الأصل (حاوية S3 لديك).</li>
<li><strong>استجابة الأصل</strong>: يُرجع S3 الملف. ويخزّنه CloudFront مؤقتًا في موقع الحافة وفق إعدادات مدة الصلاحية في سلوك التخزين المؤقت.</li>
<li><strong>الاستجابة</strong>: يُرجع CloudFront الملف إلى المتصفح.</li>
</ol>
<p>الخطوات 4–6 غير مرئية للمستخدم. فالمتصفح يتحدّث إلى موقع الحافة فقط. وسواء جاء المحتوى من الذاكرة المؤقتة أو من الأصل، يرى المستخدم الاستجابة نفسها — لكن بزمن استجابة مختلف.</p>
<h2 id="price-classes-فئات-الأسعار"><bdi>Price Classes </bdi>(فئات الأسعار)</h2>
<p>تتقاضى CloudFront رسومًا لكل طلب ولكل نقل بيانات، وتتفاوت الأسعار حسب منطقة موقع الحافة. وتصنّف AWS مواقع الحافة في ثلاث <strong>price classes (فئات أسعار)</strong>:</p>
<ul>
<li><strong><code>PriceClass_100</code></strong>: أمريكا الشمالية وأوروبا وإسرائيل. الخيار الأرخص.</li>
<li><strong><code>PriceClass_200</code></strong>: كل ما في <code>PriceClass_100</code> إضافة إلى آسيا وأفريقيا والشرق الأوسط.</li>
<li><strong><code>PriceClass_All</code></strong>: كل مواقع الحافة حول العالم، بما فيها أمريكا الجنوبية وأستراليا ونيوزيلندا.</li>
</ul>
<p>إذا كان مستخدموك في أمريكا الشمالية وأوروبا أساسًا، فـ <code>PriceClass_100</code> يوفّر المال دون تأثير يُذكر في الأداء لدى جمهورك. وإن كانت قاعدتك العالمية من المستخدمين، فـ <code>PriceClass_All</code> هو الخيار الصحيح. ولمعظم مشاريع الواجهة الأمامية، <code>PriceClass_100</code> نقطة بداية معقولة — ويمكنك تغييرها لاحقًا دائمًا.</p>
<blockquote>
<p><strong>نصيحة</strong></p>
<p>اختيار فئة أسعار أدنى لا يجعل موقعك غير متاح من المناطق المستبعدة. فالمستخدمون في تلك المناطق يصلون إلى موقعك رغم ذلك — لكن CloudFront يوجّههم إلى أقرب موقع حافة داخل فئة أسعارك، والذي قد يكون أبعد. فيحصلون على زمن استجابة أعلى قليلًا، لا على موقع معطوب.</p>
</blockquote>
<h2 id="when-you-dont-need-cloudfront-متى-لا-تحتاج-إلى-cloudfront"><bdi>When You Don't Need CloudFront </bdi>(متى لا تحتاج إلى CloudFront)</h2>
<p>ليست كل مشروع يحتاج إلى CDN. فإن كنت تبني أداة داخلية يستخدمها فريق من عشرة أشخاص في المكتب نفسه، فاستضافة المواقع الثابتة في S3 كافية. وإن كان موقعك يستقبل ثلاثة زوار يوميًا وهم كلهم أنت، فتخطَّ CloudFront ووفّر على نفسك التعقيد.</p>
<p>لكن بمجرد أن يصبح موقعك مواجهًا للعامة، أو يحتاج إلى HTTPS (وهو يحتاج)، أو يكون له مستخدمون خارج منطقة حاوية S3 لديك، فـ CloudFront ليس اختياريًا — إنه المعمارية القياسية. فكل نشر جدي على AWS يضع CloudFront أمام S3.</p>
<h2 id="verification-التحقق"><bdi>Verification </bdi>(التحقق)</h2>
<ul>
<li>تستطيع وصف الفرق بين إصابة الذاكرة المؤقتة وغيابها في تدفق الطلب في CloudFront.</li>
<li>تستطيع تفسير لماذا يشعر مستخدم في سيدني بزمن استجابة أكبر من حاوية S3 في <code>us-east-1</code> حتى عندما يكون كود واجهتك الأمامية مطابقًا.</li>
<li>تستطيع اختيار فئة أسعار أولية بناءً على جغرافية المستخدمين بدلًا من التخمين.</li>
</ul>
<h2 id="common-failure-modes-أنماط-الفشل-الشائعة"><bdi>Common Failure Modes </bdi>(أنماط الفشل الشائعة)</h2>
<ul>
<li><strong>الاعتقاد بأن CloudFront يتعلّق بالسرعة فقط:</strong> فهو يصبح أيضًا نقطة نهاية HTTPS لديك، وطبقة التخزين المؤقت لديك، وأول حدود أمان أمام S3.</li>
<li><strong>افتراض أن المتصفح يتحدّث مباشرة إلى S3 بمجرد وجود CloudFront:</strong> فالمتصفح يتحدّث إلى موقع الحافة. وCloudFront يقرّر ما إذا كان يحتاج الأصل.</li>
<li><strong>اختيار فئة أسعار دون التفكير في الجمهور:</strong> فذلك قرار تكلفة له تبعات في زمن الاستجابة، وليس افتراضيًا عشوائيًا.</li>
</ul>
<p>والآن بعد أن عرفت ما يفعله CloudFront ولماذا يهم، لننشئ واحدًا فعلًا. في الدرس التالي، ستنشئ <strong>distribution</strong> CloudFront بحاوية S3 لديك <strong>origin</strong> له، وتضبطه عبر CLI، وترى موقعك يُقدَّم من مواقع حافة حول العالم.</p>
`,i={book:t,chapter:"aws",chapterTitle:o,slug:n,title:e,headings:d,html:r};export{t as book,s as chapter,o as chapterTitle,i as default,d as headings,r as html,n as slug,e as title};
