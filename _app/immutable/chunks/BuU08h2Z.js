const s="kinney",c="aws",n="نشر تطبيقات الويب على AWS",o="pointing-a-domain-to-cloudfront",a="توجيه نطاق إلى CloudFront",e=[{depth:2,id:"prerequisites-المتطلبات-المسبقة",text:"Prerequisites (المتطلبات المسبقة)"},{depth:2,id:"creating-an-a-alias-record-for-the-apex-domain-إنشاء-سجل-a-alias-للنطاق-الجذري",text:"Creating an A alias record for the apex domain (إنشاء سجل A Alias للنطاق الجذري)"},{depth:2,id:"adding-an-aaaa-alias-record-for-ipv6-إضافة-سجل-aaaa-alias-لدعم-ipv6",text:"Adding an AAAA alias record for IPv6 (إضافة سجل AAAA Alias لدعم IPv6)"},{depth:2,id:"handling-the-www-subdomain-التعامل-مع-النطاق-الفرعي-www",text:"Handling the www subdomain (التعامل مع النطاق الفرعي www)"},{depth:3,id:"option-a-alias-records-for-both-الخيار-أ-سجلات-alias-لكليهما",text:"Option A: alias records for both (الخيار أ: سجلات Alias لكليهما)"},{depth:3,id:"option-b-cname-from-www-to-the-apex-الخيار-ب-cname-من-www-إلى-الجذر",text:"Option B: CNAME from www to the apex (الخيار ب: CNAME من www إلى الجذر)"},{depth:2,id:"with-the-sdk-مع-sdk",text:"With the SDK (مع SDK)"},{depth:2,id:"verifying-dns-resolution-التحقق-من-تحليل-dns",text:"Verifying DNS resolution (التحقق من تحليل DNS)"},{depth:2,id:"propagation-time-زمن-الانتشار",text:"Propagation time (زمن الانتشار)"},{depth:2,id:"what-you-built-ما-الذي-بنيته",text:"What you built (ما الذي بنيته)"}],t=`<p>الـ <strong>distribution (التوزيع)</strong> الخاص بك في CloudFront أصبح يعمل، لكنك تصل إليه الآن عبر شيء مثل <code>d111111abcdef8.cloudfront.net</code>. هذا ليس ما تنشره في الإنتاج. تريد أن يزور المستخدمون <code>example.com</code> ويُخدَم لهم واجهتك الأمامية عبر CloudFront—بـ <strong>ACM certificate (شهادة ACM)</strong> الخاصة بك، والـ <strong>cache behaviors (سلوكيات ذاكرة التخزين المؤقت)</strong>، والـ <strong>origin access control (تحكّم وصول الأصل)</strong>. هنا تربط Route 53 البنية التحتية ببعضها: تنشئ الـ <strong>DNS records (سجلات DNS)</strong> التي توجّه الـ <strong>domain name (اسم النطاق)</strong> الخاص بك إلى الـ distribution، فيختفي رابط CloudFront خلف علامتك التجارية.</p>
<p>إذا أردت نسخة AWS من آليات التوجيه أثناء عملك، فأبقِ <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-configuring.html">دليل تهيئة DNS في Route 53</a> و<a href="https://docs.aws.amazon.com/cli/latest/reference/route53/change-resource-record-sets.html">مرجع أمر <code>aws route53 change-resource-record-sets</code></a> مفتوحين.</p>
<h2 id="prerequisites-المتطلبات-المسبقة"><bdi>Prerequisites </bdi>(المتطلبات المسبقة) <span class="content-anchor" id="prerequisites"></span></h2>
<p>قبل أن تنشئ الـ DNS records، تحتاج إلى ثلاثة أشياء جاهزة:</p>
<ol>
<li>الـ distribution في CloudFront مُدرج فيه الـ domain name الخاص بك كـ<strong>alternate domain name (اسم نطاق بديل، CNAME)</strong>. هيّأت الـ distribution في <a href="https://stevekinney.com/courses/aws/creating-a-cloudfront-distribution">إنشاء توزيع CloudFront</a> وأضفت الأسماء المستعارة في <a href="https://stevekinney.com/courses/aws/attaching-an-ssl-certificate">إرفاق شهادة SSL</a>. إذا لم يُدرج الـ distribution الخاص بك <code>example.com</code> (واختياريًا <code>www.example.com</code>) كـ alternate domain name، فسترفض Route 53 إنشاء <strong>alias record (سجل alias)</strong> يشير إليه.</li>
<li><strong>شهادة ACM</strong> تغطّي الـ domain name الخاص بك، ومرفقة بـ الـ distribution. طلبتها في <a href="https://stevekinney.com/courses/aws/requesting-a-certificate-in-acm">طلب شهادة في ACM</a>، وتحقّقت منها في <a href="https://stevekinney.com/courses/aws/dns-validation-vs-email-validation">التحقق عبر DNS مقابل التحقق عبر البريد الإلكتروني</a>، وأرفقتها في <a href="https://stevekinney.com/courses/aws/attaching-an-ssl-certificate">إرفاق شهادة SSL</a>. يجب أن تكون الـ certificate في <code>us-east-1</code>.</li>
<li><strong>hosted zone (منطقة مستضافة)</strong> في Route 53 للـ domain name الخاص بك، مع <strong>nameservers (خوادم أسماء)</strong> مهيّأة عند الـ registrar لديك. أعددت ذلك في دروس أساس النطاقات وDNS.</li>
</ol>
<h2 id="creating-an-a-alias-record-for-the-apex-domain-إنشاء-سجل-a-alias-للنطاق-الجذري"><bdi>Creating an A alias record for the apex domain </bdi>(إنشاء سجل A Alias للنطاق الجذري)</h2>
<p>الإعداد الأكثر شيوعًا هو توجيه النطاق المجرّد (<code>example.com</code>) إلى توزيع CloudFront. ولأن <code>example.com</code> هو <strong>zone apex (جذر المنطقة)</strong>، لا يمكنك استخدام CNAME record هنا (نغطي السبب في <a href="https://stevekinney.com/courses/aws/alias-records-vs-cname-records">سجلات Alias مقابل سجلات CNAME</a>). بدلًا من ذلك، تستخدم الـ alias record في Route 53.</p>
<p>أولًا، احصل على معرّف الـ hosted zone الخاص بك:</p>
<pre><code class="language-bash">aws route53 list-hosted-zones \\
  --output json \\
  --query <span class="hljs-string">&quot;HostedZones[?Name==&#x27;example.com.&#x27;].Id&quot;</span>
</code></pre>
<pre><code class="language-json"><span class="hljs-punctuation">[</span><span class="hljs-string">&quot;/hostedzone/Z1234567890ABC&quot;</span><span class="hljs-punctuation">]</span>
</code></pre>
<p>الآن أنشئ سجل A من نوع alias. تستخدم الـ distributions في CloudFront دائمًا <code>Z2FDTNDATAQYW2</code> كـ hosted zone ID لأهداف alias—وهي قيمة ثابتة لكل توزيعات CloudFront عالميًا:</p>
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
<p>ثمة أمور قليلة جديرة بالملاحظة في ذلك الأمر:</p>
<ul>
<li><strong><code>HostedZoneId</code></strong> هو <code>Z2FDTNDATAQYW2</code>. هذا ليس الـ hosted zone ID الخاص بك—بل هو المعرّف الثابت الذي تستخدمه Route 53 لكل الـ distributions في CloudFront. كل alias record يشير إلى CloudFront يستخدم القيمة نفسها.</li>
<li><strong><code>DNSName</code></strong> هو domain name الخاص بـ CloudFront distribution الخاص بك (قيمة <code>d111111abcdef8.cloudfront.net</code>).</li>
<li><strong><code>EvaluateTargetHealth</code></strong> هو <code>false</code>. لا تدعم CloudFront فحوص صحة Route 53، لذا يجب أن تكون هذه القيمة <code>false</code> دائمًا لأهداف alias الخاصة بـ CloudFront.</li>
<li>لا يوجد حقل <code>TTL</code>. ترث الـ alias records قيمة TTL من الـ target resource—وتتولى Route 53 ذلك تلقائيًا.</li>
</ul>
<p>تؤكد الاستجابة التغيير:</p>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;ChangeInfo&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;Id&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;/change/C1234567890ABC&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;Status&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;PENDING&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;SubmittedAt&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;2026-03-18T12:00:00.000Z&quot;</span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<p>تعني <code>PENDING</code> أن Route 53 ينشر التغيير. يكتمل هذا عادةً في أقل من 60 ثانية.</p>
<h2 id="adding-an-aaaa-alias-record-for-ipv6-إضافة-سجل-aaaa-alias-لدعم-ipv6"><bdi>Adding an AAAA alias record for IPv6 </bdi>(إضافة سجل AAAA Alias لدعم IPv6)</h2>
<p>تدعم CloudFront بروتوكول IPv6 افتراضيًا. لضمان تحليل نطاقك بشكل صحيح للعملاء على شبكات IPv6، أنشئ alias record ثانيًا من النوع <code>AAAA</code>:</p>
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
<p>الأمر مطابق لسجل A، إلا أن <code>&quot;Type&quot;</code> هو <code>&quot;AAAA&quot;</code>. يحلّل Route 53 الـ alias إلى عناوين IPv6 المناسبة للـ distribution الخاص بك في CloudFront. (أعلم أنه يبدو زائدًا عن الحاجة، لكن دعم IPv6 من الأشياء التي ستكون سعيدًا لأنك أعددتها من البداية.)</p>
<blockquote>
<p><strong>نصيحة</strong></p>
<p>يمكنك دمج السجلين في استدعاء واحد لـ <code>change-resource-record-sets</code> بتضمين التغييرين في مصفوفة <code>Changes</code>. هذا أنظف للنصوص البرمجية ويضمن إنشاء السجلين بشكل ذرّي.</p>
</blockquote>
<h2 id="handling-the-www-subdomain-التعامل-مع-النطاق-الفرعي-www"><bdi>Handling the www subdomain </bdi>(التعامل مع النطاق الفرعي www)</h2>
<p>تعرض معظم المواقع الـ <strong>traffic (حركة المرور)</strong> على <code>example.com</code> و<code>www.example.com</code> معًا. لديك خياران:</p>
<h3 id="option-a-alias-records-for-both-الخيار-أ-سجلات-alias-لكليهما"><bdi>Option A: alias records for both </bdi>(الخيار أ: سجلات Alias لكليهما)</h3>
<p>أنشئ الـ alias records نفسها من النوعين A وAAAA لـ <code>www.example.com</code>، تشير إلى الـ distribution نفسه في CloudFront. هذا يعني أن الـ apex و<code>www</code> يحلّان مباشرة إلى CloudFront:</p>
<pre><code class="language-bash">aws route53 change-resource-record-sets \\
  --hosted-zone-id Z1234567890ABC \\
  --output json \\
  --change-batch <span class="hljs-string">&#x27;{
    &quot;Changes&quot;: [
      {
        &quot;Action&quot;: &quot;UPSERT&quot;,
        &quot;ResourceRecordSet&quot;: {
          &quot;Name&quot;: &quot;www.example.com&quot;,
          &quot;Type&quot;: &quot;A&quot;,
          &quot;AliasTarget&quot;: {
            &quot;HostedZoneId&quot;: &quot;Z2FDTNDATAQYW2&quot;,
            &quot;DNSName&quot;: &quot;d111111abcdef8.cloudfront.net&quot;,
            &quot;EvaluateTargetHealth&quot;: false
          }
        }
      },
      {
        &quot;Action&quot;: &quot;UPSERT&quot;,
        &quot;ResourceRecordSet&quot;: {
          &quot;Name&quot;: &quot;www.example.com&quot;,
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
<p>تأكد من أن <code>www.example.com</code> مُدرج كـ alternate domain name في الـ distribution الخاص بك في CloudFront، وأن ACM certificate تغطيه (<strong>wildcard certificate (شهادة wildcard)</strong> مثل <code>*.example.com</code> تتولى ذلك تلقائيًا).</p>
<h3 id="option-b-cname-from-www-to-the-apex-الخيار-ب-cname-من-www-إلى-الجذر"><bdi>Option B: CNAME from www to the apex </bdi>(الخيار ب: CNAME من www إلى الجذر)</h3>
<p>أنشئ CNAME record يربط <code>www.example.com</code> بـ <code>example.com</code>. ولأن <code>www</code> ليس الـ zone apex، فالـ CNAME record صالح هنا:</p>
<pre><code class="language-bash">aws route53 change-resource-record-sets \\
  --hosted-zone-id Z1234567890ABC \\
  --output json \\
  --change-batch <span class="hljs-string">&#x27;{
    &quot;Changes&quot;: [
      {
        &quot;Action&quot;: &quot;UPSERT&quot;,
        &quot;ResourceRecordSet&quot;: {
          &quot;Name&quot;: &quot;www.example.com&quot;,
          &quot;Type&quot;: &quot;CNAME&quot;,
          &quot;TTL&quot;: 300,
          &quot;ResourceRecords&quot;: [
            {
              &quot;Value&quot;: &quot;example.com&quot;
            }
          ]
        }
      }
    ]
  }&#x27;</span>
</code></pre>
<p>الخيار أ أفضل لأن الـ alias records مجانية (بلا رسوم queries) وتُحلّ في خطوة واحدة. أما الخيار ب فيضيف DNS lookup إضافيًا ويتحمّل رسوم الـ queries المعتادة.</p>
<h2 id="with-the-sdk-مع-sdk"><bdi>With the SDK </bdi>(مع SDK)</h2>
<pre><code class="language-typescript"><span class="hljs-keyword">import</span> {
  <span class="hljs-title class_">Route53Client</span>,
  <span class="hljs-title class_">ChangeResourceRecordSetsCommand</span>,
  <span class="hljs-title class_">ListHostedZonesCommand</span>,
} <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@aws-sdk/client-route-53&#x27;</span>;

<span class="hljs-keyword">const</span> r53 = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Route53Client</span>({ <span class="hljs-attr">region</span>: <span class="hljs-string">&#x27;us-east-1&#x27;</span> });
<span class="hljs-comment">// Route 53 is a global service — the SDK requires a region for signing but</span>
<span class="hljs-comment">// the actual API endpoint is us-east-1 behind the scenes.</span>

<span class="hljs-keyword">const</span> zones = <span class="hljs-keyword">await</span> r53.<span class="hljs-title function_">send</span>(<span class="hljs-keyword">new</span> <span class="hljs-title class_">ListHostedZonesCommand</span>({}));
<span class="hljs-keyword">const</span> zoneId = zones.<span class="hljs-property">HostedZones</span>?.<span class="hljs-title function_">find</span>(<span class="hljs-function">(<span class="hljs-params">z</span>) =&gt;</span> z.<span class="hljs-property">Name</span> === <span class="hljs-string">&#x27;example.com.&#x27;</span>)
  ?.<span class="hljs-property">Id</span>?.<span class="hljs-title function_">split</span>(<span class="hljs-string">&#x27;/&#x27;</span>)
  .<span class="hljs-title function_">pop</span>()!;

<span class="hljs-keyword">await</span> r53.<span class="hljs-title function_">send</span>(
  <span class="hljs-keyword">new</span> <span class="hljs-title class_">ChangeResourceRecordSetsCommand</span>({
    <span class="hljs-title class_">HostedZoneId</span>: zoneId,
    <span class="hljs-title class_">ChangeBatch</span>: {
      <span class="hljs-title class_">Changes</span>: [
        <span class="hljs-comment">// Apex A-alias + AAAA-alias + www in a single atomic change.</span>
        ...([<span class="hljs-string">&#x27;A&#x27;</span>, <span class="hljs-string">&#x27;AAAA&#x27;</span>] <span class="hljs-keyword">as</span> <span class="hljs-keyword">const</span>).<span class="hljs-title function_">flatMap</span>(<span class="hljs-function">(<span class="hljs-params"><span class="hljs-keyword">type</span></span>) =&gt;</span>
          [<span class="hljs-string">&#x27;example.com&#x27;</span>, <span class="hljs-string">&#x27;www.example.com&#x27;</span>].<span class="hljs-title function_">map</span>(<span class="hljs-function">(<span class="hljs-params">name</span>) =&gt;</span> ({
            <span class="hljs-title class_">Action</span>: <span class="hljs-string">&#x27;UPSERT&#x27;</span> <span class="hljs-keyword">as</span> <span class="hljs-keyword">const</span>,
            <span class="hljs-title class_">ResourceRecordSet</span>: {
              <span class="hljs-title class_">Name</span>: name,
              <span class="hljs-title class_">Type</span>: <span class="hljs-keyword">type</span>,
              <span class="hljs-title class_">AliasTarget</span>: {
                <span class="hljs-comment">// The hardcoded CloudFront alias hosted zone ID.</span>
                <span class="hljs-title class_">HostedZoneId</span>: <span class="hljs-string">&#x27;Z2FDTNDATAQYW2&#x27;</span>,
                <span class="hljs-title class_">DNSName</span>: <span class="hljs-string">&#x27;d1234abcdef.cloudfront.net&#x27;</span>,
                <span class="hljs-title class_">EvaluateTargetHealth</span>: <span class="hljs-literal">false</span>,
              },
            },
          })),
        ),
      ],
    },
  }),
);
</code></pre>
<p>يتيح لك SDK تجميع عدة record changes في استدعاء واحد دون رقصة ملف JSON التي تحتاجها CLI. إن <code>UPSERT</code> عملية <strong>idempotent (متساوية الأثر)</strong>: تنشئ السجل إن كان مفقودًا وتستبدله إن كان موجودًا.</p>
<h2 id="verifying-dns-resolution-التحقق-من-تحليل-dns"><bdi>Verifying DNS resolution </bdi>(التحقق من تحليل DNS)</h2>
<p>بعد إنشاء الـ records الخاصة بك، تحقّق من أن DNS يُحلّ بشكل صحيح.</p>
<p>افحص سجل A:</p>
<pre><code class="language-bash">dig example.com A +short
</code></pre>
<p>ينبغي أن ترى عنوان IP واحدًا أو أكثر—وهي عناوين IP لـ <strong>edge servers (خوادم حافة)</strong> في CloudFront. ستختلف حسب الـ region وبمرور الوقت؛ وهذا متوقع.</p>
<p>افحص سجل AAAA:</p>
<pre><code class="language-bash">dig example.com AAAA +short
</code></pre>
<p>ينبغي أن ترى عنوان IPv6 واحدًا أو أكثر.</p>
<p>لتجاوز الـ caches والاستعلام من Route 53 مباشرةً، استخدم أحد الـ nameservers من الـ hosted zone الخاصة بك:</p>
<pre><code class="language-bash">dig example.com A @ns-1234.awsdns-56.org +short
</code></pre>
<p>إذا أعاد هذا عناوين IP الصحيحة لكن <code>dig example.com A +short</code> لم يفعل، فالـ records صحيحة عند الـ source وأنت تنتظر انتهاء صلاحية الـ caches.</p>
<p>يمكنك أيضًا التحقق في المتصفح. انتقل إلى <code>https://example.com</code>. إذا كانت ACM certificate مرفقة بـ الـ distribution والـ alternate domain name مهيأ، فينبغي أن ترى موقعك يُخدَم عبر HTTPS بشهادة صالحة. افحص شريط عنوان المتصفح بحثًا عن أيقونة القفل.</p>
<blockquote>
<p><strong>تحذير</strong></p>
<p>إذا رأيت خطأ CloudFront مثل «Bad Request» أو «The request could not be satisfied»، فالسبب الأرجح أن نطاقك غير مُدرج كاسم نطاق بديل في توزيع CloudFront. ترفض CloudFront الطلبات لأسماء المضيف التي لا تعرفها. تحقّق مرة أخرى من إعدادات التوزيع في وحدة التحكم أو شغّل <code>aws cloudfront get-distribution-config --id E1A2B3C4D5E6F7 --output json --query &quot;DistributionConfig.Aliases&quot;</code>.</p>
</blockquote>
<h2 id="propagation-time-زمن-الانتشار"><bdi>Propagation time </bdi>(زمن الانتشار)</h2>
<p>تسري الـ DNS changes في Route 53 خلال 60 ثانية على الـ nameservers الخاصة بـ Route 53 نفسها. لكن هذا لا يعني أن كل مستخدم على الإنترنت يرى التغيير فورًا. ربما خزّنت الـ <strong>recursive resolvers (المحلّلات العودية)</strong> حول العالم الإجابة القديمة مؤقتًا، وستستمر في تقديمها حتى تنتهي صلاحية TTL.</p>
<p>إذا ضبطت TTL بقيمة 300 ثانية (5 دقائق) على الـ record السابق، فأسوأ حالة هي أن يرى بعض المستخدمين الـ record القديم لمدة تصل إلى 5 دقائق بعد التغيير. أما الـ records الجديدة التي لم تكن موجودة سابقًا، فلا cache قديمة تنتهي صلاحيتها—يصبح الـ record مرئيًا بمجرد أن ينشره Route 53.</p>
<h2 id="what-you-built-ما-الذي-بنيته"><bdi>What you built </bdi>(ما الذي بنيته)</h2>
<p>أنشأت الـ alias records من النوعين A وAAAA التي توجّه الـ domain name الخاص بك إلى الـ distribution الخاص بك في CloudFront. أصبح موقعك الآن متاحًا على <code>example.com</code> عبر HTTPS، يُخدَم من خلال شبكة الـ edge العالمية لـ CloudFront، مع سحب المحتوى من <strong>bucket (حاوية)</strong> S3 الخاصة بك. هذه هي الحزمة: S3 يخزّن الملفات، وCloudFront يوزّعها، وACM يؤمّنها، وRoute 53 يجعلها قابلة للوصول على الـ domain name الخاص بك.</p>
`,l={book:s,chapter:"aws",chapterTitle:n,slug:o,title:a,headings:e,html:t};export{s as book,c as chapter,n as chapterTitle,l as default,e as headings,t as html,o as slug,a as title};
