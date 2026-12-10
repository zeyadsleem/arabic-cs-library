const s="backend-first-principles",n="http",a="فهم HTTP: من هنا تبدأ هندسة الخلفية",t="index",e="ما HTTP، وكيف تطوّر، وكيف تبدو رسائله",p=[{depth:2,id:"why-we-start-here-لماذا-نبدأ-من-هنا",text:"Why we start here (لماذا نبدأ من هنا)"},{depth:2,id:"the-two-ideas-the-protocol-rests-on-الفكرتان-اللتان-يقوم-عليهما-البروتوكول",text:"The two ideas the protocol rests on (الفكرتان اللتان يقوم عليهما البروتوكول)"},{depth:2,id:"the-application-layer-طبقة-التطبيق",text:"The application layer (طبقة التطبيق)"},{depth:2,id:"copies-of-the-protocol-نسخ-البروتوكول",text:"Copies of the protocol (نسخ البروتوكول)"},{depth:2,id:"the-request-and-response-messages-رسالتا-الطلب-والرد",text:"The request and response messages (رسالتا الطلب والردّ)"},{depth:2,id:"what-comes-next-ما-يأتي-بعد-ذلك",text:"What comes next (ما يأتي بعد ذلك)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],c=`<h2 id="why-we-start-here-لماذا-نبدأ-من-هنا"><bdi>Why we start here </bdi>(لماذا نبدأ من هنا)</h2>
<p>الخلفية واسعة، ولو أراد المؤلف أن يشرح كل مكوّن فيها لقضى سنوات. لذلك يختار ما تستعمله الأغلبية، تسعون في المائة من الشيفرات القائمة، ويبدأ بأولها: بروتوكول <code>HTTP</code>، الوسيط الذي تتكلم به المتصفحات مع الخوادم، لإرسال بيانات أو استقبالها. وهناك طرق وبروتوكولات أخرى كثيرة بين العملاء والخوادم، لكن <code>HTTP</code> أكثرها استعمالًا.</p>
<h2 id="the-two-ideas-the-protocol-rests-on-الفكرتان-اللتان-يقوم-عليهما-البروتوكول"><bdi>The two ideas the protocol rests on </bdi>(الفكرتان اللتان يقوم عليهما البروتوكول)</h2>
<p><strong>الأولى: انعدام الحالة.</strong> لا ذاكرة للبروتوكول في تفاعلاته السابقة. كل طلب يحمل معه كل ما يحتاجه الخادم لمعالجته: الرؤوس، وعنوان المورد، والطريقة. وبعد أن يردّ الخادم ينسى الطلب، فإذا أرسل العميل طلبًا آخر عالجه الخادم حدثًا جديدًا لا علاقة له بما قبله. ومعنى ذلك أن الطلب مكتفٍ بذاته: لأن الخادم لا يتذكّر ما مضى، وجب أن يحمل كل طلب بياناته، مثل رمز المصادقة أو معلومات الجلسة. فحين تطلب ملف مستخدمٍ ما، يقدّم العميل بياناته، من ملفات تعريف الارتباط أو الرموز، في كل طلب، ليعرف الخادم أي مستخدم يطلب البيانات.</p>
<p>ولانعدام الحالة فائدتان: البساطة، فالخادم لا يحتاج إلى تخزين معلومات الجلسة وما يتبعها من موارد وتعقيد؛ والتوسّع، فتوزيع الطلبات على عدة خوادم صار سهلًا لأن لا خادم منها يتابع جلسة بعينها، ولو سقط خادم لما تأثّرت حالة تفاعل العميل لأنه لا جلسة ولا ذاكرة تُستعاد.</p>
<p>ومع ذلك، ولأن <code>HTTP</code> بلا حالة، ينفّذ المطوّرون تقنيات لإدارة الحالة، مثل ملفات تعريف الارتباط والجلسات والرموز، ليبقى التواصل متصلًا حيث يلزم: تسجيل الدخول، أو سلة الشراء.</p>
<p><strong>الثانية: نموذج العميل والخادم.</strong> في كل تدفّق لطلبٍ هناك عميل وخادم. العميل عادةً متصفح أو تطبيق يبدأ التواصل ويرسل الطلب، وهو المسؤول عن تقديم كل ما يحتاجه الخادم: عنوان المورد والرؤوس وغيرها. والخادم يستضيف الموارد، مواقع أو واجهات برمجية أو غيرها، وينتظر الطلبات، فإذا وصل طلب عالجه وأعاد الردّ المناسب: صفحة أو بيانات أو رسالة خطأ أو ملف <code>JSON</code> أو نصًا. والقاعدة الثابتة أن التواصل يبدأ دائمًا من العميل طلبًا لردٍّ من الخادم.</p>
<h2 id="the-application-layer-طبقة-التطبيق"><bdi>The application layer </bdi>(طبقة التطبيق)</h2>
<p>لإرسال طلبٍ واستقبال ردّ يلزم أولًا أن يكون بين الطرفين وسيلة اتصال، ولهذا يعتمد <code>HTTP</code> على <code>TCP</code>. والبروتوكول لا يشترط أن يكون النقل قائمًا على اتصال، بل يشترط أن يكون موثوقًا لا يُضيع الرسائل، أو يُظهر خطأً إن ضاعت. وبين أشهر بروتوكولي النقل، <code>TCP</code> و<code>UDP</code>، يُعدّ <code>TCP</code> أكثر موثوقية، ولهذا يعتمد <code>HTTP</code> عليه.</p>
<p>ثم يضع المؤلف هذا في نموذج الطبقات (<code>OSI</code>): المهندس الخلفي يعمل في الطبقة العليا، طبقة التطبيق السابعة، وما تحتها من مصافحة <code>TCP</code> وتشفير <code>TLS</code> شأن هندسة الشبكات. معرفتها نافعة، لكن الخوض فيها حفرة عميقة، فسيبقى الدرس في طبقة التطبيق مع إشارة عابرة لما تحتها.</p>
<h2 id="copies-of-the-protocol-نسخ-البروتوكول"><bdi>Copies of the protocol </bdi>(نسخ البروتوكول)</h2>
<p>تغيّرت النسخ عبر السنين وأعادت تعريف كيف يتبادل الطرفان البيانات. في <code>HTTP/1.0</code> كان كل طلب يفتح اتصالًا جديدًا، فيُنشأ الاتصال ويُغلق مع كل طلب وردّ، وذلك يبطئ الأداء. وفي <code>HTTP/1.1</code> جاءت الاتصالات الدائمة: طلبات وردود متعددة على اتصال <code>TCP</code> واحد أُنشئ قبل إرسال الطلب، فأدّى ذلك إلى تحسين كبير، مع إضافة ترميز القطع (<code>chunked transfer encoding</code>) وتحسين آليات التخزين المؤقت. وفي <code>HTTP/2.0</code> جاء التعدّد (<code>multiplexing</code>): طلبات وردود متعددة على اتصال واحد، مع تأطير ثنائي بدل النص، وضغط للرؤوس، ودفع من الخادم (<code>server push</code>) يرسل فيه موارد قبل أن يطلبها العميل. وفي <code>HTTP/3.0</code> بُني البروتوكول على <code>QUIC</code> فوق <code>UDP</code> بدل <code>TCP</code>، فأسرع في إنشاء الاتصال وقلّل زمن الاستجابة وحسّن التعامل مع فقدان الحزم، وأبقى التعدّد دون انسداد في أول السطر (<code>head-of-line blocking</code>) الذي ظلّ مشكلة في النسخة الثانية.</p>
<p>وكل ما يلزم تذكّره من هذا كله أن الطرفين ينشئان اتصالًا ما، وتُرسل الرسائل وتُستقبل.</p>
<h2 id="the-request-and-response-messages-رسالتا-الطلب-والرد"><bdi>The request and response messages </bdi>(رسالتا الطلب والردّ)</h2>
<p>يعرض المؤلف رسالتين مقصودتين بكثرة معطياتهما، رسالة طلب يرسلها العميل، ورسالة ردّ يستقبلها:</p>
<pre><code class="language-http"><span class="hljs-keyword">PUT</span> <span class="hljs-string">/api/users/12345</span> <span class="hljs-meta">HTTP/1.1</span>
<span class="hljs-attribute">Host</span><span class="hljs-punctuation">: </span>example.com
<span class="hljs-attribute">User-Agent</span><span class="hljs-punctuation">: </span>Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/93.0.4577.82 Safari/537.36
<span class="hljs-attribute">Content-Type</span><span class="hljs-punctuation">: </span>application/json
<span class="hljs-attribute">Content-Length</span><span class="hljs-punctuation">: </span>123
<span class="hljs-attribute">Authorization</span><span class="hljs-punctuation">: </span>Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
<span class="hljs-attribute">Accept</span><span class="hljs-punctuation">: </span>application/json
<span class="hljs-attribute">Accept-Encoding</span><span class="hljs-punctuation">: </span>gzip, deflate, br
<span class="hljs-attribute">Connection</span><span class="hljs-punctuation">: </span>keep-alive
<span class="hljs-attribute">Referer</span><span class="hljs-punctuation">: </span>https://example.com/dashboard
<span class="hljs-attribute">Cookie</span><span class="hljs-punctuation">: </span>sessionId=abc123xyz456; lang=en-US

<span class="language-json"><span class="hljs-comment">// a blank line here means, everything has been sent</span>

<span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;firstName&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;John&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;lastName&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Doe&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;email&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;john.doe@example.com&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;age&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">30</span>
<span class="hljs-punctuation">}</span>
</span></code></pre>
<pre><code class="language-http"><span class="hljs-meta">HTTP/1.1</span> <span class="hljs-number">200</span> OK
<span class="hljs-attribute">Date</span><span class="hljs-punctuation">: </span>Fri, 20 Sep 2024 12:00:00 GMT
<span class="hljs-attribute">Content-Type</span><span class="hljs-punctuation">: </span>application/json
<span class="hljs-attribute">Content-Length</span><span class="hljs-punctuation">: </span>85
<span class="hljs-attribute">Server</span><span class="hljs-punctuation">: </span>Apache/2.4.41 (Ubuntu)
<span class="hljs-attribute">Cache-Control</span><span class="hljs-punctuation">: </span>no-store
<span class="hljs-attribute">X-Request-ID</span><span class="hljs-punctuation">: </span>abcdef123456
<span class="hljs-attribute">Strict-Transport-Security</span><span class="hljs-punctuation">: </span>max-age=31536000; includeSubDomains; preload
<span class="hljs-attribute">Set-Cookie</span><span class="hljs-punctuation">: </span>sessionId=abc123xyz456; Path=/; Secure; HttpOnly
<span class="hljs-attribute">Vary</span><span class="hljs-punctuation">: </span>Accept-Encoding
<span class="hljs-attribute">Connection</span><span class="hljs-punctuation">: </span>keep-alive

<span class="language-json"><span class="hljs-comment">// a blank line here means, everything has been sent</span>

<span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;message&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;User updated successfully&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;userId&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">12345</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;status&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;success&quot;</span>
<span class="hljs-punctuation">}</span>
</span></code></pre>
<p><img src="/arabic-cs-library/images/backend-first-principles/http--index--messages.jpg" alt="رسالة الطلب ورسالة الردّ كما عرضهما المؤلف جنبًا إلى جنب"></p>
<p>في الرسالتين بنية واحدة: سطر البداية، ثم الرؤوس سطرًا لكل رأس، ثم سطر فارغ يعني أن كل ما قبله قد أُرسل، ثم الجسم. سطر البداية في الطلب هو الطريقة ثم مسار المورد ثم نسخة البروتوكول، وفي الردّ هو نسخة البروتوكول ثم رمز الحالة ثم عبارته. والجسم هنا <code>JSON</code> في الحالتين، لكنه قد يكون أي نوع محتوى ينصّ عليه الرأس <code>Content-Type</code>.</p>
<h2 id="what-comes-next-ما-يأتي-بعد-ذلك"><bdi>What comes next </bdi>(ما يأتي بعد ذلك)</h2>
<p>بقيت تفاصيل الرؤوس والطرق، ثم ما يعنيه كل رمز حالة، ثم <code>CORS</code> والتخزين المؤقت، وهي دروس هذه السلسلة القادمة.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=a3C1DMswClQ&amp;t=0s">الفيديو على يوتيوب</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP">نظرة عامة على HTTP، MDN</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9110.html">مواصفة HTTP الدلالية، RFC 9110</a></li>
</ul>
`,o={book:s,chapter:n,chapterTitle:a,slug:t,title:e,headings:p,html:c};export{s as book,n as chapter,a as chapterTitle,o as default,p as headings,c as html,t as slug,e as title};
