const o="kinney",i="aws",e="نشر تطبيقات الويب على AWS",t="route-53-dns-exercise",n="تمرين: تهيئة DNS لموقعك",s=[{depth:2,id:"why-it-matters-لماذا-يهم",text:"Why it matters (لماذا يهمّ)"},{depth:2,id:"prerequisites-المتطلبات-المسبقة",text:"Prerequisites (المتطلّبات المسبقة)"},{depth:2,id:"confirm-your-hosted-zone-تأكيد-منطقة-الاستضافة",text:"Confirm your hosted zone (تأكيد منطقة الاستضافة)"},{depth:3,id:"checkpoint-نقطة-تحقق",text:"Checkpoint (نقطة تحقّق)"},{depth:2,id:"create-an-a-alias-record-for-the-apex-domain-إنشاء-سجل-alias-من-النوع-a-للنطاق-الجذري",text:"Create an A alias record for the apex domain (إنشاء سجل Alias من النوع A للنطاق الجذري)"},{depth:3,id:"checkpoint-نقطة-تحقق-1",text:"Checkpoint (نقطة تحقّق)"},{depth:2,id:"create-an-aaaa-alias-record-for-ipv6-إنشاء-سجل-alias-من-النوع-aaaa-لـ-ipv6",text:"Create an AAAA alias record for IPv6 (إنشاء سجل Alias من النوع AAAA لـ IPv6)"},{depth:3,id:"checkpoint-نقطة-تحقق-2",text:"Checkpoint (نقطة تحقّق)"},{depth:2,id:"create-records-for-www-اختياري-لكن-موصى-به",text:"Create records for www (اختياري لكن موصى به)"},{depth:3,id:"checkpoint-نقطة-تحقق-3",text:"Checkpoint (نقطة تحقّق)"},{depth:2,id:"verify-dns-resolution-التحقق-من-تحليل-dns",text:"Verify DNS resolution (التحقّق من تحليل DNS)"},{depth:3,id:"checkpoint-نقطة-تحقق-4",text:"Checkpoint (نقطة تحقّق)"},{depth:2,id:"list-all-records-in-your-hosted-zone-سرد-كل-السجلات-في-منطقة-استضافتك",text:"List all records in your hosted zone (سرد كل السجلات في منطقة استضافتك)"},{depth:3,id:"checkpoint-نقطة-تحقق-5",text:"Checkpoint (نقطة تحقّق)"},{depth:2,id:"failure-diagnosis-تشخيص-الفشل",text:"Failure diagnosis (تشخيص الفشل)"},{depth:2,id:"what-you-built-ما-بنيته",text:"What you built (ما بنيته)"},{depth:2,id:"stretch-goals-أهداف-إضافية",text:"Stretch goals (أهداف إضافية)"}],a=`<p>لديك <strong>distribution (توزيع)</strong> CloudFront يقدّم واجهتك الأمامية و<strong>ACM certificate (شهادة ACM)</strong> مرفقة به. ويعمل الـ distribution على عنوان URL الخاص به <code>d111111abcdef8.cloudfront.net</code>، لكن لا أحد يطلق <strong>domain (نطاق)</strong> CloudFront إلى الإنتاج. في هذا التمرين، ستوصل نطاقك الخاص بحيث يزور المستخدمون <code>example.com</code> فيحصلون على موقعك المقدَّم عبر CloudFront.</p>
<blockquote>
<p><strong>نصيحة</strong></p>
<p>إذا بدت وحدة تحكّم Route 53 مختلفة قليلًا عند تنفيذك هذا، فأبقِ <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-configuring.html">دليل تهيئة DNS في Route 53</a> و<a href="https://docs.aws.amazon.com/cli/latest/reference/route53/change-resource-record-sets.html">مرجع الأمر <code>aws route53 change-resource-record-sets</code></a> مفتوحين.</p>
</blockquote>
<h2 id="why-it-matters-لماذا-يهم"><bdi>Why it matters </bdi>(لماذا يهمّ)</h2>
<p>DNS هو القطعة الأخيرة في مكدّس الاستضافة الثابتة. فبدونه، يكون نشرك عاملًا لكنه غير قابل للوصول على domain حقيقي. وبمجرد إكمال هذا التمرين، سيكون لديك نشر كامل من الطرف إلى الطرف: يخزّن S3 الملفات، وتوزّعها CloudFront، ويؤمّن ACM الاتصال، ويجعل Route 53 كل شيء قابلًا للوصول على اسم نطاقك. وهذا هو المكدّس نفسه الذي تعمل عليه تطبيقات الواجهة الأمامية الإنتاجية.</p>
<h2 id="prerequisites-المتطلبات-المسبقة"><bdi>Prerequisites </bdi>(المتطلّبات المسبقة) <span class="content-anchor" id="prerequisites"></span></h2>
<ul>
<li>حساب AWS مع إعداد وصول CLI (انظر <a href="https://stevekinney.com/courses/aws/setting-up-the-aws-cli">إعداد AWS CLI</a>)</li>
<li>distribution CloudFront مُدرج فيه نطاقك كـ domain name بديل وـ ACM certificate مرفقة به (انظر <a href="https://stevekinney.com/courses/aws/creating-a-cloudfront-distribution">إنشاء توزيع CloudFront</a> و<a href="https://stevekinney.com/courses/aws/attaching-an-ssl-certificate">إرفاق شهادة SSL</a>)</li>
<li>domain name تتحكّم به، ويكون DNS مستضافًا بالفعل في Route 53 أو مفوَّضًا إلى <strong>hosted zone (منطقة استضافة)</strong> في Route 53.</li>
</ul>
<blockquote>
<p><strong>نصيحة</strong></p>
<p>في مسار الدورة الجديد، يفترض أن تكون لديك الـ hosted zone بالفعل بحلول وصولك إلى هذا التمرين. فإن سجّلت الـ domain عبر Route 53، فالأرجح أن AWS أنشأتها تلقائيًا. وإن كان الـ domain في مكان آخر، فالأرجح أنك وجّهت المسجّل إلى <strong>nameservers (خوادم أسماء)</strong> Route 53 خلال دروس أساسيات DNS.</p>
</blockquote>
<h2 id="confirm-your-hosted-zone-تأكيد-منطقة-الاستضافة"><bdi>Confirm your hosted zone </bdi>(تأكيد منطقة الاستضافة)</h2>
<p>قبل أن تضيف <strong>alias records (سجلات alias)</strong>، تأكّد من أنك تعمل في الـ hosted zone الصحيحة. استبدل <code>example.com</code> بنطاقك الفعلي:</p>
<pre><code class="language-bash">aws route53 list-hosted-zones-by-name \\
  --dns-name example.com \\
  --output json
</code></pre>
<p>من الاستجابة، لاحظ أمرين:</p>
<ol>
<li><strong>معرّف الـ hosted zone</strong> (مثل <code>/hostedzone/Z1234567890ABC</code>). ستستخدم جزء المعرّف (<code>Z1234567890ABC</code>) في الأوامر اللاحقة.</li>
<li><strong>domain name</strong> في المنطقة يطابق الـ domain الذي أنت على وشك توجيهه.</li>
</ol>
<p>إذا <strong>لم</strong> تكن لديك hosted zone بعد، فتوقّف هنا وأنشئ واحدة باستخدام <a href="https://stevekinney.com/courses/aws/hosted-zones-and-record-types">مناطق الاستضافة وأنواع السجلات</a>، ثم تأكّد من أن مسجّلك يشير إلى nameservers Route 53 قبل المتابعة.</p>
<h3 id="checkpoint-نقطة-تحقق"><bdi>Checkpoint </bdi>(نقطة تحقّق)</h3>
<ul>
<li>الـ hosted zone موجودة في Route 53.</li>
<li>لديك معرّف الـ hosted zone محفوظًا.</li>
<li>إذا كان نطاقك مسجّلًا خارجيًا، فخوادم أسمائه تشير بالفعل إلى Route 53.</li>
</ul>
<h2 id="create-an-a-alias-record-for-the-apex-domain-إنشاء-سجل-alias-من-النوع-a-للنطاق-الجذري"><bdi>Create an A alias record for the apex domain </bdi>(إنشاء سجل Alias من النوع A للنطاق الجذري)</h2>
<p>أنشئ <strong>A record (سجل A)</strong> من نوع alias يوجّه نطاقك المجرّد (<code>example.com</code>) إلى distribution CloudFront. ستحتاج إلى:</p>
<ul>
<li>معرّف الـ hosted zone من الخطوة السابقة</li>
<li>domain name distribution CloudFront (مثل <code>d111111abcdef8.cloudfront.net</code>)</li>
</ul>
<p>معرّف الـ hosted zone في CloudFront لأهداف alias هو دائمًا <code>Z2FDTNDATAQYW2</code>.</p>
<pre><code class="language-bash">aws route53 change-resource-record-sets \\
  --hosted-zone-id Z1234567890ABC \\
  --output json \\
  --change-batch <span class="hljs-string">&#x27;{
    &quot;Changes&quot;: [
      {
        &quot;Action&quot;: &quot;UPSERT&quot;,
        &quot;ResourceRecordSet&quot;: {
          &quot;Name&quot;: &quot;example.com&quot;,
          &quot;Type&quot;: &quot;A&quot;,
          &quot;AliasTarget&quot;: {
            &quot;HostedZoneId&quot;: &quot;Z2FDTNDATAQYW2&quot;,
            &quot;DNSName&quot;: &quot;d111111abcdef8.cloudfront.net&quot;,
            &quot;EvaluateTargetHealth&quot;: false
          }
        }
      }
    ]
  }&#x27;</span>
</code></pre>
<h3 id="checkpoint-نقطة-تحقق-1"><bdi>Checkpoint </bdi>(نقطة تحقّق)</h3>
<ul>
<li>أعاد الأمر كائن <code>ChangeInfo</code> مع <code>&quot;Status&quot;: &quot;PENDING&quot;</code>.</li>
<li>لا أخطاء بشأن هدف alias. وإن رأيت خطأً، فتحقّق من أن distribution CloudFront يُدرج <code>example.com</code> كـ domain name بديل.</li>
</ul>
<h2 id="create-an-aaaa-alias-record-for-ipv6-إنشاء-سجل-alias-من-النوع-aaaa-لـ-ipv6"><bdi>Create an AAAA alias record for IPv6 </bdi>(إنشاء سجل Alias من النوع AAAA لـ IPv6)</h2>
<p>أنشئ <strong>AAAA record (سجل AAAA)</strong> مطابقًا كي يُحلّ نطاقك عبر IPv6:</p>
<pre><code class="language-bash">aws route53 change-resource-record-sets \\
  --hosted-zone-id Z1234567890ABC \\
  --output json \\
  --change-batch <span class="hljs-string">&#x27;{
    &quot;Changes&quot;: [
      {
        &quot;Action&quot;: &quot;UPSERT&quot;,
        &quot;ResourceRecordSet&quot;: {
          &quot;Name&quot;: &quot;example.com&quot;,
          &quot;Type&quot;: &quot;AAAA&quot;,
          &quot;AliasTarget&quot;: {
            &quot;HostedZoneId&quot;: &quot;Z2FDTNDATAQYW2&quot;,
            &quot;DNSName&quot;: &quot;d111111abcdef8.cloudfront.net&quot;,
            &quot;EvaluateTargetHealth&quot;: false
          }
        }
      }
    ]
  }&#x27;</span>
</code></pre>
<h3 id="checkpoint-نقطة-تحقق-2"><bdi>Checkpoint </bdi>(نقطة تحقّق)</h3>
<ul>
<li>نجح الأمر مع <code>&quot;Status&quot;: &quot;PENDING&quot;</code>.</li>
<li>لديك الآن سجلّا alias من النوعين A وAAAA لـ<code>example.com</code>.</li>
</ul>
<h2 id="create-records-for-www-اختياري-لكن-موصى-به"><bdi>Create records for www </bdi>(اختياري لكن موصى به)</h2>
<p>إذا أردت أن يعمل <code>www.example.com</code> أيضًا، فأنشئ alias records له. تأكّد من إدراج <code>www.example.com</code> كـ domain name بديل في distribution CloudFront (أو أن ACM certificate تغطّي <code>*.example.com</code>).</p>
<p>أنشئ سجلي alias من النوعين A وAAAA لـ<code>www.example.com</code> يشيران إلى distribution CloudFront نفسه.</p>
<h3 id="checkpoint-نقطة-تحقق-3"><bdi>Checkpoint </bdi>(نقطة تحقّق)</h3>
<ul>
<li>إذا أنشأت <strong>records (سجلات)</strong> www، فلديك الآن أربعة alias records إجمالًا: A وAAAA لكل من <code>example.com</code> و<code>www.example.com</code>.</li>
</ul>
<h2 id="verify-dns-resolution-التحقق-من-تحليل-dns"><bdi>Verify DNS resolution </bdi>(التحقّق من تحليل DNS)</h2>
<p>انتظر نحو 60 ثانية كي تنشر Route 53 التغييرات، ثم تحقّق:</p>
<p>افحص A record:</p>
<pre><code class="language-bash">dig example.com A +short
</code></pre>
<p>يجب أن ترى عنوان IP واحدًا أو أكثر (وهي عناوين IP لخوادم حافة CloudFront).</p>
<p>افحص AAAA record:</p>
<pre><code class="language-bash">dig example.com AAAA +short
</code></pre>
<p>يجب أن ترى عنوان IPv6 واحدًا أو أكثر.</p>
<p>إذا لم تكن الـ records تُحلّ بعد، فاستعلم من nameserver Route 53 مباشرةً لتأكيد صحة الـ records في المصدر:</p>
<pre><code class="language-bash">dig example.com A @ns-1234.awsdns-56.org +short
</code></pre>
<p>استبدل الـ nameserver بأحد الخوادم الأربعة من منطقة استضافتك.</p>
<h3 id="checkpoint-نقطة-تحقق-4"><bdi>Checkpoint </bdi>(نقطة تحقّق)</h3>
<ul>
<li>يُرجع <code>dig example.com A +short</code> عناوين IP.</li>
<li>يُرجع <code>dig example.com AAAA +short</code> عناوين IPv6.</li>
<li>فتح <code>https://example.com</code> في متصفّح يُظهر واجهتك الأمامية ب<strong>certificate (شهادة)</strong> SSL صالحة.</li>
</ul>
<h2 id="list-all-records-in-your-hosted-zone-سرد-كل-السجلات-في-منطقة-استضافتك"><bdi>List all records in your hosted zone </bdi>(سرد كل السجلات في منطقة استضافتك)</h2>
<p>تحقّق من الحالة الكاملة لمنطقة استضافتك:</p>
<pre><code class="language-bash">aws route53 list-resource-record-sets \\
  --hosted-zone-id Z1234567890ABC \\
  --output json
</code></pre>
<p>يجب أن ترى <strong>NS and SOA records (سجلات NS وSOA)</strong> (منشأة تلقائيًا)، إضافة إلى سجلي alias من النوعين A وAAAA اللذين أنشأتهما للتوّ. وإذا أكملت تمرين ACM، فقد ترى أيضًا record تحقّق CNAME.</p>
<h3 id="checkpoint-نقطة-تحقق-5"><bdi>Checkpoint </bdi>(نقطة تحقّق)</h3>
<ul>
<li>تتضمّن المخرجات NS and SOA records وA وAAAA لنطاقك.</li>
<li>تُظهر A records وAAAA هدف <code>AliasTarget</code> بـ domain name distribution CloudFront.</li>
</ul>
<h2 id="failure-diagnosis-تشخيص-الفشل"><bdi>Failure diagnosis </bdi>(تشخيص الفشل)</h2>
<ul>
<li><strong>تبدو alias records صحيحة في Route 53 لكن الـ domain لا يُحلّ علنًا:</strong> ما زال مسجّلك يشير إلى nameservers قديمة. قارن إعدادات المسجّل بـ records NS الأربعة في منطقة استضافتك.</li>
<li><strong>يعمل domain CloudFront لكن <code>https://example.com</code> لا يعمل:</strong> سجلا alias من النوعين A وAAAA للنطاق الجذري مفقودان، أو يشيران إلى الـ distribution الخاطئ أو معرّف الـ hosted zone الخاطئ.</li>
<li><strong>يعمل <code>example.com</code> لكن <code>www.example.com</code> يفشل:</strong> أنشأت records الـ domain الجذري فقط. أضف alias records مطابقة لـ<code>www</code> إن أردت أن يُحلّ كلا الاسمين.</li>
</ul>
<h2 id="what-you-built-ما-بنيته"><bdi>What you built </bdi>(ما بنيته)</h2>
<p>لديك الآن تهيئة DNS كاملة: hosted zone في Route 53 مع alias records توجّه نطاقك إلى distribution CloudFront. وواجهتك الأمامية متاحة على <code>https://example.com</code> بـ certificate SSL صالحة، وـ distribution CDN عالمي، وتحليل DNS يتولّاه Route 53.</p>
<p>بهذا يكتمل مكدّس الأساس: S3 (تخزين) + CloudFront (CDN) + ACM (certificates) + Route 53 (DNS). ما زلت أشعر بشيء من الإثارة حين أرى نطاقًا حقيقيًا يُحلّ إلى بنية تحتية أعددتها بنفسي — إنها إحدى تلك اللحظات التي يتّضح فيها كل شيء.</p>
<h2 id="stretch-goals-أهداف-إضافية"><bdi>Stretch goals </bdi>(أهداف إضافية)</h2>
<ul>
<li><strong>الاختبار بـ<code>nslookup</code></strong>: شغّل <code>nslookup example.com</code> وقارن المخرجات بـ<code>dig</code>. لاحظ كيف يُظهر <code>nslookup</code> أي nameserver أجاب عن الاستعلام.</li>
<li><strong>فحص سلوك TTL</strong>: شغّل <code>dig example.com A</code> (بلا <code>+short</code>) وانظر إلى قيمة TTL في قسم الإجابة. شغّله مرة أخرى بعد 30 ثانية ولاحظ أن TTL انخفض. هذا هو العدّ التنازلي للذاكرة المؤقتة.</li>
<li><strong>الاستعلام من مُحلِّلات مختلفة</strong>: قارن النتائج من مُحلِّلات DNS عامة مختلفة لترى ما إذا كانت كلها تُرجع الإجابة نفسها: <code><span class="line"><span style="color:#82AAFF;font-style:italic">dig</span><span style="color:#ECC48D"> example.com</span><span style="color:#ECC48D"> A</span><span style="color:#ECC48D"> @1.1.1.1</span><span style="color:#ECC48D"> +short</span></span>
<span class="line"><span style="color:#82AAFF;font-style:italic">dig</span><span style="color:#ECC48D"> example.com</span><span style="color:#ECC48D"> A</span><span style="color:#ECC48D"> @8.8.8.8</span><span style="color:#ECC48D"> +short</span></span>
<span class="line"><span style="color:#82AAFF;font-style:italic">dig</span><span style="color:#ECC48D"> example.com</span><span style="color:#ECC48D"> A</span><span style="color:#ECC48D"> @9.9.9.9</span><span style="color:#ECC48D"> +short</span></span></code></li>
<li><strong>إعادة توجيه www إلى الـ domain الجذري</strong>: إذا لم تنشئ records www، فأعدّ حاوية S3 بسيطة لإعادة التوجيه ترسل <code>www.example.com</code> إلى <code>example.com</code>. هذا يضمن أن المستخدمين الذين يكتبون <code>www</code> يصلون إلى موقعك.</li>
</ul>
`,d={book:o,chapter:"aws",chapterTitle:e,slug:t,title:n,headings:s,html:a};export{o as book,i as chapter,e as chapterTitle,d as default,s as headings,a as html,t as slug,n as title};
