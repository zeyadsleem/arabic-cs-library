const s="backend-first-principles",e="http",n="فهم HTTP: من هنا تبدأ هندسة الخلفية",a="caching-and-the-wire",t="التخزين المؤقت وتفاوض المحتوى والضغط والاتصالات",c=[{depth:2,id:"what-caching-is-ما-التخزين-المؤقت",text:"What caching is (ما التخزين المؤقت)"},{depth:2,id:"the-three-headers-الرؤوس-الثلاثة",text:"The three headers (الرؤوس الثلاثة)"},{depth:2,id:"the-conditional-request-and-status-304-الطلب-الشرطي-ورمز-304",text:"The conditional request and status 304 (الطلب الشرطي ورمز 304)"},{depth:2,id:"content-negotiation-تفاوض-المحتوى",text:"Content negotiation (تفاوض المحتوى)"},{depth:2,id:"compression-الضغط",text:"Compression (الضغط)"},{depth:2,id:"persistent-connections-الاتصالات-الدائمة",text:"Persistent connections (الاتصالات الدائمة)"},{depth:2,id:"large-requests-and-responses-الطلبات-والردود-الكبيرة",text:"Large requests and responses (الطلبات والردود الكبيرة)"},{depth:2,id:"tls-و-https",text:"TLS و HTTPS"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],o=`<h2 id="what-caching-is-ما-التخزين-المؤقت"><bdi>What caching is </bdi>(ما التخزين المؤقت)</h2>
<p>التخزين المؤقت تقنية لحفظ نسخٍ من الردود لإعادة استعمالها، فتقلّ الطلبات المتكررة إلى الخادم، ويقصر زمن التحميل، ويقلّ استهلاك عرض النطاق، وينخفض الحمل على الخادم: لا ينزل العميل بيانات كثيرة، ولا يرسل الخادم بيانات كثيرة، ما دامت البيانات لم تتغيّر.</p>
<h2 id="the-three-headers-الرؤوس-الثلاثة"><bdi>The three headers </bdi>(الرؤوس الثلاثة)</h2>
<p>يعرض المؤلف الطلب الأول إلى مورد، ويقف عند ثلاثة رؤوس في الردّ. الأول <code>Cache-Control</code> يقول للعميل: احفظ هذه النسخة عشر ثوانٍ على الأكثر. والثاني <code>ETag</code> وهو بصمة، وقد استعمل في المثال رقمًا عشوائيًا، لكنها في الحقيقة بصمة تُحسب من الردّ، كأن يأخذ الخادم الردّ ويحسب له بصمة ويرسلها. والثالث <code>Last-Modified</code> يقول: هذا آخر وقت عُدّل فيه المورد، ومنه نستطيع أن نحكم: أنستعمل النسخة القديمة أم نطلب نسخة جديدة؟</p>
<pre><code class="language-http"><span class="hljs-keyword">GET</span> <span class="hljs-string">/api/resource</span> <span class="hljs-meta">HTTP/1.1</span>
<span class="hljs-attribute">Host</span><span class="hljs-punctuation">: </span>localhost:3001
<span class="hljs-attribute">Origin</span><span class="hljs-punctuation">: </span>http://localhost:5173
<span class="hljs-attribute">Accept-Encoding</span><span class="hljs-punctuation">: </span>gzip, deflate, br
<span class="hljs-attribute">Connection</span><span class="hljs-punctuation">: </span>keep-alive
</code></pre>
<pre><code class="language-http"><span class="hljs-meta">HTTP/1.1</span> <span class="hljs-number">200</span> OK
<span class="hljs-attribute">Access-Control-Allow-Origin</span><span class="hljs-punctuation">: </span>*
<span class="hljs-attribute">Cache-Control</span><span class="hljs-punctuation">: </span>max-age=10, public
<span class="hljs-attribute">Last-Modified</span><span class="hljs-punctuation">: </span>Fri, 27 Sep 2024 13:48:33 GMT
<span class="hljs-attribute">ETag</span><span class="hljs-punctuation">: </span>&quot;3141&quot;
<span class="hljs-attribute">Content-Type</span><span class="hljs-punctuation">: </span>application/json; charset=utf-8
</code></pre>
<p><img src="/arabic-cs-library/images/backend-first-principles/http--caching-and-the-wire--cache-headers.jpg" alt="طلب المورد والردّ عليه في أدوات المتصفح، وفيه Cache-Control وETag وLast-Modified"></p>
<h2 id="the-conditional-request-and-status-304-الطلب-الشرطي-ورمز-304"><bdi>The conditional request and status 304 </bdi>(الطلب الشرطي ورمز 304)</h2>
<p>في الطلب التالي للمورد نفسه يرسل العميل رأسين: <code>If-None-Match</code> وفيه البصمة التي عنده، و<code>If-Modified-Since</code> وفيه تاريخ النسخة التي عنده. ومعناهما: إن كانت بصمة المورد عندك تخالف هذه البصمة، أو كان المورد قد عُدّل بعد هذا التاريخ، فأرسل إلينا نسخة جديدة؛ وإلا فسنستعمل نسختنا المخزّنة في المتصفح.</p>
<pre><code class="language-http"><span class="hljs-keyword">GET</span> <span class="hljs-string">/api/resource</span> <span class="hljs-meta">HTTP/1.1</span>
<span class="hljs-attribute">Host</span><span class="hljs-punctuation">: </span>localhost:3001
<span class="hljs-attribute">If-None-Match</span><span class="hljs-punctuation">: </span>&quot;3141&quot;
<span class="hljs-attribute">If-Modified-Since</span><span class="hljs-punctuation">: </span>Fri, 27 Sep 2024 13:48:33 GMT
<span class="hljs-attribute">Origin</span><span class="hljs-punctuation">: </span>http://localhost:5173
</code></pre>
<p>فيفحص الخادم الرأسين، وإن طابق أحدهما حال المورد ردّ بـ<code>304 Not Modified</code>، أي أن المورد لم يتغيّر منذ آخر طلب، فللعميل أن يستعمل نسخته المخزّنة.</p>
<p>ثم يعدّل المؤلف المورد بطلب <code>POST</code> فردّ الخادم بـ<code>200</code> ومعه بصمة جديدة. فأرسل العميل طلبًا بالبصمة القديمة، فردّ الخادم <code>200</code> هذه المرة لا <code>304</code>، لأن المورد تغيّر فعلًا. وبعد أن استلم العميل البصمة الجديدة وأعاد الطلب بها، عاد الجواب <code>304</code>، لأنه صار على أحدث نسخة.</p>
<p>ويلفت المؤلف إلى أن هذا يزداد تعقيدًا في الإنتاج، إذ على الخادم أن ينفّذ البصمات ويديرها بنفسه، وإن نسي تحديث بصمة بقي العميل على نسخة قديمة، وهذا غير محبوب. ولهذا ظهرت حلول أفضل من التخزين المؤقت عبر <code>HTTP</code> نفسه، مثل مكتبات التخزين المؤقت في جانب العميل التي تمنح العميل سلطة كاملة في متى يستعمل النسخة المخزّنة ومتى يعيد الجلب وبأي فترة، وهي في رأيه أفضل. لكن التخزين المؤقت عبر <code>HTTP</code> يبقى خيارًا جيدًا حين تكون الحاجة بسيطة.</p>
<h2 id="content-negotiation-تفاوض-المحتوى"><bdi>Content negotiation </bdi>(تفاوض المحتوى)</h2>
<p>تفاوض المحتوى آلية يتفق بها العميل والخادم على أفضل صيغة لتبادل البيانات: يعلن العميل صيغته المفضّلة، فيردّ الخادم بصيغة متوافقة أو بصيغة بديلة إن لم تتوفر المفضّلة. وله ثلاثة أنواع: تفاوض نوع الوسيط، فيحدّد العميل الصيغة بـ<code>Accept</code>، مثل <code>JSON</code> أو <code>XML</code>؛ وتفاوض اللغة، فيطلب لغة بعينها بـ<code>Accept-Language</code>؛ وتفاوض الترميز، فيبيّن الترميزات التي يدعمها بـ<code>Accept-Encoding</code> مثل <code>gzip</code> و<code>deflate</code>.</p>
<p>وفي التجربة يرسل العميل طلبًا لغته الإنجليزية وصيغته <code>JSON</code> وترميزه <code>gzip</code>، فيأتيه الردّ إنجليزيًا بصيغة <code>JSON</code>. ثم يغيّر اللغة إلى الإسبانية، فيأتي الردّ إسبانيًا. ثم يغيّر الصيغة إلى <code>XML</code>، فيأتي الردّ <code>XML</code> بالإسبانية. فالفائدة أن العميل يعرّف الخادم بتفضيلاته، والخادم يختار بحسبها فيُيسّر على العميل.</p>
<h2 id="compression-الضغط"><bdi>Compression </bdi>(الضغط)</h2>
<p>للضغط صلة بالموضوع نفسه. يبدّل المؤلف الردّ بملفٍ كبير فيه أحد عشر ألف مدخل، فيأتي الردّ حجمه <code>3.8</code> ميغابايت ومعه <code>Content-Encoding: gzip</code>، لأن العميل قال إنه يقبل <code>gzip</code>. ثم يعطّل الضغط من جهة الخادم ويعيد الطلب نفسه، فيصير الحجم <code>26</code> ميغابايت للملف عينه. ولو نزّل كل عميل هذا الحجم لتضاعف استهلاك عرض النطاق، ولهذا يُضغط الردّ الكبير في الخادم ويفكّ المتصفح ضغطه فيصل إلى المحتوى نفسه.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/http--caching-and-the-wire--compression.jpg" alt="ردّ مضغوط بـ gzip حجمه 3.8 ميغابايت في أدوات المتصفح"></p>
<h2 id="persistent-connections-الاتصالات-الدائمة"><bdi>Persistent connections </bdi>(الاتصالات الدائمة)</h2>
<p>في أول أيام <code>HTTP/1.0</code> كان كل طلب وردّ يحتاج اتصالًا مستقلًا، وإنشاء اتصال <code>TCP</code> وإغلاقه عمل مكلف وبطيء. فجاءت <code>HTTP/1.1</code> بالاتصالات الدائمة: اتصال <code>TCP</code> واحد يُعاد استعماله لطلبات وردود متعددة، فلا يُفتح ويُغلق مع كل تفاعل. والرأس <code>Connection: keep-alive</code> هو الآلية التي تتيح ذلك: يبقي الاتصال مفتوحًا للطلبات التالية حتى يقرّر أحد الطرفين إغلاقه.</p>
<p>ويوجز المؤلف ثلاث نقاط: في <code>HTTP/1.1</code> الاتصالات دائمة افتراضيًا ولا تحتاج فعلًا صريحًا؛ ورأس <code>keep-alive</code> يُستعمل أحيانًا لطلب الإبقاء صراحة، وقد يحمل مهلةً للاتصال أو حدًّا لعدد الطلبات عليه؛ و<code>Connection: close</code> يُغلق الاتصال بعد إرسال الردّ، وهو سلوك <code>HTTP/1.0</code> الافتراضي، ويمكن فرضه صراحة في <code>HTTP/1.1</code>. وهذه أمور تعمل قيمها الافتراضية جيدًا، فلا تحتاج إليها في العادة.</p>
<h2 id="large-requests-and-responses-الطلبات-والردود-الكبيرة"><bdi>Large requests and responses </bdi>(الطلبات والردود الكبيرة)</h2>
<p>للطلبات الكبيرة، مثل الملفات والفيديو والصور، يُستعمل الطلب متعدد الأجزاء (<code>multipart</code>). والفرق عن جسم <code>JSON</code> المعتاد أن بيانات الملف الثنائية تُنقل إلى الخادم في أجزاء. ولهذا يحمل الطلب نوع محتوى <code>multipart/form-data</code> ومعه معامل <code>boundary</code> يحدّد الفاصل بين الأجزاء، فيقول الخادم: هذا هو الفاصل الذي يفصل جزءًا عن جزء. ويظهر الفاصل عند بداية البيانات الثنائية وعند نهايتها.</p>
<pre><code class="language-http"><span class="hljs-keyword">POST</span> <span class="hljs-string">/api/upload</span> <span class="hljs-meta">HTTP/1.1</span>
<span class="hljs-attribute">Host</span><span class="hljs-punctuation">: </span>localhost:3001
<span class="hljs-attribute">Content-Type</span><span class="hljs-punctuation">: </span>multipart/form-data; boundary=----WebKitFormBoundary7MA4YWxkTrZu0gW

<span class="language-dart">------<span class="hljs-title class_">WebKitFormBoundary7MA4YWxkTrZu0gW</span>
<span class="hljs-title class_">Content</span>-<span class="hljs-title class_">Disposition</span>: form-data; name=<span class="hljs-string">&quot;file&quot;</span>; filename=<span class="hljs-string">&quot;photo.jpg&quot;</span>
<span class="hljs-title class_">Content</span>-<span class="hljs-title class_">Type</span>: image/jpeg

&lt;binary data&gt;
------<span class="hljs-title class_">WebKitFormBoundary7MA4YWxkTrZu0gW</span>--
</span></code></pre>
<p>وللردود الكبيرة يُبثّ المحتوى إلى العميل في قطع. يعرض المؤلف ملفًا نصيًا كبيرًا على الخادم ثم يطلب بثّه، فيصل في قطع متتالية على الطلب نفسه، والطلب <code>GET</code> عادي، لكن الردّ يحمل رأسين مهمين:</p>
<pre><code class="language-http"><span class="hljs-meta">HTTP/1.1</span> <span class="hljs-number">200</span> OK
<span class="hljs-attribute">Content-Type</span><span class="hljs-punctuation">: </span>text/event-stream
<span class="hljs-attribute">Connection</span><span class="hljs-punctuation">: </span>keep-alive
</code></pre>
<p>نوع المحتوى <code>text/event-stream</code> يقول إن البيانات ستُبثّ في أحداث متتابعة، ورأس <code>Connection: keep-alive</code> يطلب إبقاء الاتصال حتى ينتهي كل البيانات. فيظل الخادم يرسل القطع، ويظل العميل يضيفها إلى بعضها حتى يكتمل الملف.</p>
<h2 id="tls-و-https">TLS و HTTPS</h2>
<p>يختم المؤلف بمصطلحات نراها دائمًا. <code>SSL</code> كان البروتوكول الأول لتأمين التواصل بين المتصفح والخادم، يشفّر البيانات حتى لا تُعترض المعلومات الحساسة مثل كلمات المرور وأرقام البطاقات. وهو الآن متجاوَز لعيوب أمنية، وحلّ محلّه <code>TLS</code>، النسخة الحديثة التي تشفّر البيانات أثناء النقل فتحميها من الاعتراض والتحريف، وتستعمل الشهادات لتوثيق الخادم وإنشاء اتصال مشفّر، وتُحدّث بنسخ أحدث، والنسخة الموصى بها الآن <code>TLS 1.3</code>. أما <code>HTTPS</code> فهو <code>HTTP</code> نفسه بخصائص أمان إضافية يوفّرها <code>TLS</code>، فالمكنون <code>HTTP</code> والأمان من <code>TLS</code>.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=a3C1DMswClQ&amp;t=3320s">الفيديو على يوتيوب</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP">التخزين المؤقت في HTTP، MDN</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9110.html">المواصفة الدلالية لـ HTTP، RFC 9110</a></li>
</ul>
`,p={book:s,chapter:e,chapterTitle:n,slug:a,title:t,headings:c,html:o};export{s as book,e as chapter,n as chapterTitle,p as default,c as headings,o as html,a as slug,t as title};
