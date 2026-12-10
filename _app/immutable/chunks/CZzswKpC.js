const s="500-lines",a="web-server",n="خادم ويب بسيط",e="index",l="Introduction (خادم ويب بسيط)",p=[{depth:2,id:"introduction-مقدمة",text:"Introduction (مقدّمة)"},{depth:2,id:"background-الخلفية",text:"Background (الخلفية)"},{depth:2,id:"hello-web-مرحبا-يا-ويب",text:"Hello, Web (مرحبًا يا ويب)"},{depth:2,id:"displaying-values-عرض-القيم",text:"Displaying Values (عرض القيم)"},{depth:2,id:"serving-static-pages-تقديم-الصفحات-الساكنة",text:"Serving Static Pages (تقديم الصفحات الساكنة)"},{depth:2,id:"listing-directories-سرد-الدلائل",text:"Listing Directories (سرد الدلائل)"},{depth:2,id:"the-cgi-protocol-بروتوكول-cgi",text:"The CGI Protocol (بروتوكول CGI)"},{depth:2,id:"discussion-مناقشة",text:"Discussion (مناقشة)"}],t=`<p><em>ـ<a href="https://twitter.com/gvwilson">Greg Wilson</a> هو مؤسّس Software Carpentry، وهي دورة مكثّفة في مهارات الحوسبة للعلماء والمهندسين. وقد عمل ثلاثين سنة في الصناعة والأكاديمية معًا، وهو مؤلّف أو محرّر لعدّة كتب في الحوسبة، منها <em>Beautiful Code</em> الفائز بجائزة Jolt لعام 2008، والمجلّدان الأولان من <em>The Architecture of Open Source Applications</em>. وحصل Greg على دكتوراه في علوم الحاسوب من جامعة إدنبرة عام 1993.</em></p>
<h2 id="introduction-مقدمة"><bdi>Introduction </bdi>(مقدّمة)</h2>
<p>غيّر الويب المجتمع بطرق لا تُحصى خلال العقدين الماضيين، لكنّ جوهره لم يتغيّر إلا قليلًا جدًّا. فمعظم الأنظمة لا تزال تتبع القواعد التي وضعها تيم بيرنرز-لي قبل ربع قرن. وتحديدًا، فإنّ معظم خوادم الويب لا تزال تعالج الأنواع نفسها من الرسائل التي كانت تعالجها حينها، بالطريقة نفسها.</p>
<p>سيستكشف هذا الفصل كيف تفعل ذلك. وفي الوقت نفسه، سيستكشف كيف بإمكان المطوّرين إنشاء أنظمة برمجية لا تحتاج إلى إعادة كتابة كي تُضاف إليها ميزات جديدة.</p>
<h2 id="background-الخلفية"><bdi>Background </bdi>(الخلفية)</h2>
<p>تشغيل كل برنامج على الويب تقريبًا يقع ضمن عائلة من معايير الاتصال تُسمّى بروتوكول الإنترنت (Internet Protocol، IP). والعضو من تلك العائلة الذي يهمّنا هو بروتوكول التحكّم في الإرسال (Transmission Control Protocol، TCP/IP)، وهو يجعل الاتصال بين الحواسيب يبدو كقراءة الملفات وكتابتها.</p>
<p>وتتّصل البرامج المستخدمة لـ IP عبر المقابس (sockets). وكل مقبس هو أحد طرفي قناة اتصال من نقطة إلى نقطة، تمامًا كما الهاتف هو أحد طرفي مكالمة. ويتكوّن المقبس من عنوان IP يحدّد آلة معيّنة ورقم منفذ (port) على تلك الآلة. ويتكوّن عنوان IP من أربعة أرقام بعرض 8 بت، مثل <code>174.136.14.108</code>؛ ويطابق نظام أسماء النطاقات (Domain Name System، DNS) هذه الأسماء بأسماء رمزية مثل <code>aosabook.org</code> يسهل على البشر تذكّرها.</p>
<p>ورقم المنفذ هو عدد في المدى من 0 إلى 65535 يحدّد المقبس على نحو فريد على الآلة المضيفة. (إذا كان عنوان IP أشبه برقم هاتف شركة، فإنّ رقم المنفذ أشبه برقم داخلي.) أمّا المنافذ من 0 إلى 1023 فهي محجوزة لاستخدام نظام التشغيل؛ ويمكن لأيّ شخص آخر استخدام بقية المنافذ.</p>
<p>تصف بروتوكول نقل النصوص التشعبية (Hypertext Transfer Protocol، HTTP) إحدى الطرق التي يمكن بها للبرامج تبادل البيانات فوق IP. وHTTP بسيط عن قصد: يرسل العميل طلبًا يحدّد ما يريده عبر اتصال مقبس، ويردّ الخادم ببعض البيانات (cycle.) وقد تُنسخ البيانات من ملف على القرص، أو تُولَّد ديناميكيًّا بواسطة برنامج، أو تكون مزيجًا من الأمرَين.</p>
<p><img src="/arabic-cs-library/images/500-lines/web-server-0-http_cycle.webp" alt="دورة HTTP"></p>
<p>وأهمّ ما في طلب HTTP هو أنّه مجرّد نصّ: فيمكن لأيّ برنامج أن ينشئ طلبًا أو يحلّله. لكنّ ذلك النصّ، كي يُفهَم، يجب أن يحتوي على الأجزاء المبيَّنة في request.</p>
<p><img src="/arabic-cs-library/images/500-lines/web-server-1-http_request.webp" alt="طلب HTTP"></p>
<p>ودالة HTTP (method) هي دائمًا تقريبًا إمّا &quot;GET&quot; (لجلب معلومات) أو &quot;POST&quot; (لإرسال بيانات نموذج أو رفع ملفات). ويحدّد URL ما يريده العميل؛ وهو غالبًا مسار إلى ملف على القرص، مثل <code>/research/experiments.html</code>، لكن (وهذا هو الجزء المهمّ) من شأن الخادم وحده أن يقرّر تمامًا ما الذي يفعله به. أمّا إصدار HTTP فهو عادةً &quot;HTTP/1.0&quot; أو &quot;HTTP/1.1&quot;؛ والفروق بين الاثنين لا تهمّنا.</p>
<p>وترويسات HTTP (headers) هي أزواج من المفاتيح والقيم مثل الأزرار الثلاثة المبيَّنة أدناه:</p>
<pre><code>Accept: text/html
Accept-Language: en, fr
If-Modified-Since: 16-May-2005
</code></pre>
<p>وعلى خلاف المفاتيح في جداول التجزئة، قد تظهر المفاتيح في ترويسات HTTP أيّ عدد من المرّات. وهذا يتيح للطلب أن يفعل أمورًا مثل تحديد أنّه مستعدّ قبول عدّة أنواع من المحتوى.</p>
<p>وأخيرًا، فإنّ جسم الطلب (body) هو أيّ بيانات إضافية مرتبطة بالطلب. ويُستخدم هذا عند إرسال بيانات عبر نماذج الويب، وعند رفع الملفات، وهكذا. ويجب أن يكون هناك سطر فارغ بين آخر ترويسة وبداية الجسم للإشارة إلى نهاية الترويسات.</p>
<p>وتخبر إحدى الترويسات، وتُسمّى <code>Content-Length</code>، الخادم بعدد البايتات التي يتوقّع أن يقرأها في جسم الطلب.</p>
<p>وتُنسَّق استجابات HTTP على نحو طلبات HTTP نفسه (response):</p>
<p><img src="/arabic-cs-library/images/500-lines/web-server-2-http_response.webp" alt="استجابة HTTP"></p>
<p>للإصدار والترويسات والجسم الصيغة والدلالة نفسها. أمّا رمز الحالة (status code) فهو عدد يدلّ على ما حدث حين عولج الطلب: 200 يعني &quot;كل شيء على ما يرام&quot;، و404 يعني &quot;غير موجود&quot;، ورموز أخرى لها معانٍ أخرى. وتُعيد عبارة الحالة (status phrase) تلك المعلومة في عبارة مقروءة للبشر مثل &quot;OK&quot; أو &quot;غير موجود&quot;.</p>
<p>ولأغراض هذا الفصل، هناك أمران آخران فقط نحتاج إلى معرفتهما عن HTTP.</p>
<p>الأول أنّه <em>عديم الحالة</em> (stateless): كل طلب يُعالَج وحده، ولا يتذكّر الخادم شيئًا بين طلب وآخر. فإذا أراد تطبيق ما أن يتتبّع شيئًا مثل هوية المستخدم، فعليه أن يفعل ذلك بنفسه.</p>
<p>والطريقة المعتادة في ذلك هي استخدام ملف تعريف الارتباط (cookie)، وهو سلسلة محارف قصيرة يرسلها الخادم إلى العميل، ثمّ يعيدها العميل لاحقًا إلى الخادم. ف عندما ينفّذ مستخدم ما وظيفة تتطلّب حفظ حالة عبر عدّة طلبات، ينشئ الخادم ملف تعريف ارتباط جديدًا، ويخزّنه في قاعدة بيانات، ويرسله إلى متصفّحها. وفي كل مرّة يرسل متصفّحها الملفّ إليها، يستخدمه الخادم للبحث عن معلومات عمّا يقوم به المستخدم.</p>
<p>والأمر الثاني الذي نحتاج إلى معرفته عن HTTP هو أنّه يمكن استكمال URL بمعاملات (parameters) لتوفير معلومات أكثر. فمثلًا، إذا كنّا نستخدم محرّك بحث، فعلينا تحديد ماهية كلمات بحثنا. يمكننا إضافتها إلى المسار في URL، لكن ما ينبغي فعله هو إضافة معاملات إلى URL. ونفعل ذلك بإضافة '؟' إلى URL يليها أزواج من الشكل 'key=value' مفصولة بـ <code>&amp;amp;</code>. فمثلًا، إنّ URL ‏<code>http://www.google.ca?q=Python</code> يطلب من Google البحث عن صفحات ذات صلة بـ Python: فالمفتاح هو الحرف 'q'، والقيمة هي 'Python'. أمّا الاستعلام الأطول <code>http://www.google.ca/search?q=Python&amp;amp;client=Firefox</code> فيخبر Google بأنّنا نستخدم Firefox، وهكذا. ويمكننا تمرير أيّ معاملات نريدها، لكن مرةً أخرى، الأمر متروك للتطبيق الذي يعمل على موقع الويب ليقرّر أيّها ينبغي الالتفات إليها، وكيف تفسيرها.</p>
<p>ولمن البديهي، إذا كان '؟' و<code>&amp;amp;</code> محرفين خاصّين، فلا بدّ من طريقة للهروب منهما، تمامًا كما لا بدّ من طريقة لوضع محرف اقتباس مزدوج داخل سلسلة محارف محدودة باقتباسين مزدوجين. ويمثّل معيار ترميز URL المحارف الخاصّة باستخدام '%' يليه رمز من رقمين، ويستبدل المسافات بالمحرف '+'. وهكذا، للبحث في Google عن &quot;grade = A+&quot; (بالمسافات)، سنستخدم URL ‏<code>http://www.google.ca/search?q=grade+%3D+A%2B</code>.</p>
<p>وفتح المقابس، وإنشاء طلبات HTTP، وتحليل الاستجابات عمل مملّ، لذا يستخدم معظم الناس مكتبات للقيام بمعظم العمل. وتأتي بايثون مع مكتبة اسمها <code>urllib2</code> (لأنّها بديل عن مكتبة أقدم اسمها <code>urllib</code>)، لكنّها تكشف عن كثير من التجهيزات الداخلية (plumbing) التي لا يريد معظم الناس أن يعبوا بها. ومكتبة <a href="https://pypi.python.org/pypi/requests">Requests</a> هي بديل أسهل استخدامًا من <code>urllib2</code>. وإليك مثالًا يستخدمها لتنزيل صفحة من موقع كتاب AOSA:</p>
<pre><code class="language-python"><span class="hljs-keyword">import</span> requests
response = requests.get(<span class="hljs-string">&#x27;http://aosabook.org/en/500L/web-server/testpage.html&#x27;</span>)
<span class="hljs-built_in">print</span> <span class="hljs-string">&#x27;status code:&#x27;</span>, response.status_code
<span class="hljs-built_in">print</span> <span class="hljs-string">&#x27;content length:&#x27;</span>, response.headers[<span class="hljs-string">&#x27;content-length&#x27;</span>]
<span class="hljs-built_in">print</span> response.text
</code></pre>
<pre><code>status code: 200
content length: 61

  &lt;body&gt;
    &lt;p&gt;Test page.&lt;/p&gt;
  &lt;/body&gt;

</code></pre>
<p>ويرسل <code>request.get</code> طلب HTTP من نوع GET إلى خادم، ويعيد كائنًا يحتوي على الاستجابة. وعضو <code>status_code</code> في ذلك الكائن هو رمز حالة الاستجابة؛ وعضو <code>content_length</code> هو عدد البايتات في بيانات الاستجابة، و<code>text</code> هي البيانات الفعلية (في هذه الحالة، صفحة HTML).</p>
<h2 id="hello-web-مرحبا-يا-ويب"><bdi>Hello, Web </bdi>(مرحبًا يا ويب)</h2>
<p>نحن الآن مستعدّون لكتابة أوّل خادم ويب بسيط لدينا. والفكرة الأساسية بسيطة:</p>
<ol>
<li>انتظار أن يتّصل أحدهم بخادمنا وإرسال طلب HTTP؛</li>
<li>تحليل ذلك الطلب؛</li>
<li>تحديد ما يطلبه؛</li>
<li>جلب تلك البيانات (أو توليدها ديناميكيًّا)؛</li>
<li>تنسيق البيانات بوصفها HTML؛ ثمّ</li>
<li>إرسالها مرّة أخرى.</li>
</ol>
<p>والخطوات 1 و2 و6 واحدة من تطبيق إلى آخر، لذا تحتوي مكتبة بايثون القياسية على وحدة اسمها <code>BaseHTTPServer</code> تتولّى ذلك نيابةً عنّا. وكلّ ما علينا فعله هو العناية بالخطوات من 3 إلى 5، وهو ما نفعله في البرنامج الصغير التالي:</p>
<pre><code class="language-python"><span class="hljs-keyword">import</span> BaseHTTPServer

<span class="hljs-keyword">class</span> <span class="hljs-title class_">RequestHandler</span>(BaseHTTPServer.BaseHTTPRequestHandler):
    <span class="hljs-string">&#x27;&#x27;&#x27;Handle HTTP requests by returning a fixed &#x27;page&#x27;.&#x27;&#x27;&#x27;</span>

    <span class="hljs-comment"># Page to send back.</span>
    Page = <span class="hljs-string">&#x27;&#x27;&#x27;\\

&lt;body&gt;
&lt;p&gt;Hello, web!&lt;/p&gt;
&lt;/body&gt;

&#x27;&#x27;&#x27;</span>

    <span class="hljs-comment"># Handle a GET request.</span>
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">do_GET</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.send_response(<span class="hljs-number">200</span>)
        <span class="hljs-variable language_">self</span>.send_header(<span class="hljs-string">&quot;Content-Type&quot;</span>, <span class="hljs-string">&quot;text/html&quot;</span>)
        <span class="hljs-variable language_">self</span>.send_header(<span class="hljs-string">&quot;Content-Length&quot;</span>, <span class="hljs-built_in">str</span>(<span class="hljs-built_in">len</span>(<span class="hljs-variable language_">self</span>.Page)))
        <span class="hljs-variable language_">self</span>.end_headers()
        <span class="hljs-variable language_">self</span>.wfile.write(<span class="hljs-variable language_">self</span>.Page)

<span class="hljs-comment">#----------------------------------------------------------------------</span>

<span class="hljs-keyword">if</span> __name__ == <span class="hljs-string">&#x27;__main__&#x27;</span>:
    serverAddress = (<span class="hljs-string">&#x27;&#x27;</span>, <span class="hljs-number">8080</span>)
    server = BaseHTTPServer.HTTPServer(serverAddress, RequestHandler)
    server.serve_forever()
</code></pre>
<p>يتولّى صنف <code>BaseHTTPRequestHandler</code> الخاصّ بالمكتبة تحليل طلب HTTP الوارد وتحديد الدالة التي يحتويها. فإذا كانت الدالة هي GET، فإنّ الصنف يستدعي دالة اسمها <code>do_GET</code>. ويتجاوز صنفنا <code>RequestHandler</code> هذه الدالة ليُولّد ديناميكيًّا صفحة بسيطة: يُخزَّن النصّ في متغيّر على مستوى الصنف اسمه <code>Page</code>، ونُعيده إلى العميل بعد إرسال رمز استجابة 200، وترويسة <code>Content-Type</code> التي تطلب من العميل تفسير بياناتنا بوصفها HTML، وطول الصفحة. (ويُدرج استدعاء الدالة <code>end_headers</code> السطر الفارغ الذي يفصل ترويساتنا عن الصفحة نفسها.)</p>
<p>لكنّ <code>RequestHandler</code> ليست القصّة كاملة: فما زال علينا إضافة الأسطر الثلاثة الأخيرة كي يعمل خادم بالفعل. ويحدّد السطر الأول منها عنوان الخادم على هيئة طور: فالسلسلة الفارغة تعني &quot;شغّله على الآلة الحالية&quot;، و8080 هي رقم المنفذ. ثمّ ننشئ نسخة من \\newline <code>BaseHTTPServer.HTTPServer</code> بهذا العنوان وباسم صنف معالِج الطلبات لدينا كوسائط، ثمّ نطلب منها أن تعمل إلى الأبد (وهذا عمليًا يعني حتى نقتلها بـ Control-C).</p>
<p>وإذا شغّلنا هذا البرنامج من سطر الأوامر، فلا يعرض أيّ شيء:</p>
<pre><code class="language-bash">$ python server.py
</code></pre>
<p>لكنّنا إذا ذهبنا بعد ذلك إلى <code>http://localhost:8080</code> بمتصفّحنا، نحصل على هذا في المتصفّح:</p>
<pre><code>Hello, web!
</code></pre>
<p>وعلى هذا في الصدفة (shell):</p>
<pre><code>127.0.0.1 - - [24/Feb/2014 10:26:28] &quot;GET / HTTP/1.1&quot; 200 -
127.0.0.1 - - [24/Feb/2014 10:26:28] &quot;GET /favicon.ico HTTP/1.1&quot; 200 -
</code></pre>
<p>والسطر الأول واضح: بما أنّنا لم نطلب ملفًّا معيّنًا، فقد طلب متصفّحنا '/' (الدليل الجذر لكلّ ما يقدّمه الخادم). أمّا السطر الثاني فيظهر لأنّ متصفّحنا يرسل تلقائيًّا طلبًا ثانيًا لملف صورة اسمه <code>/favicon.ico</code>، وسيعرضه كأيقونة في شريط العنوان إن كان موجودًا.</p>
<h2 id="displaying-values-عرض-القيم"><bdi>Displaying Values </bdi>(عرض القيم)</h2>
<p>لنعدّل خادم الويب لدينا كي يعرض بعض القيم المضمّنة في طلب HTTP. (سنفعل هذا كثيرًا إلى حدٍّ ما عند التنقيح، فلا ضير منّا أن نتدبّر على ذلك.) ولإبقاء شيفرتنا نظيفة، سنفصل إنشاء الصفحة عن إرسالها:</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">RequestHandler</span>(BaseHTTPServer.BaseHTTPRequestHandler):

    <span class="hljs-comment"># ...page template...</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">do_GET</span>(<span class="hljs-params">self</span>):
        page = <span class="hljs-variable language_">self</span>.create_page()
        <span class="hljs-variable language_">self</span>.send_page(page)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">create_page</span>(<span class="hljs-params">self</span>):
        <span class="hljs-comment"># ...fill in...</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">send_page</span>(<span class="hljs-params">self, page</span>):
        <span class="hljs-comment"># ...fill in...</span>
</code></pre>
<p>و<code>send_page</code> هي إلى حدٍّ كبير ما كان لدينا قبل ذلك:</p>
<pre><code class="language-python">    <span class="hljs-keyword">def</span> <span class="hljs-title function_">send_page</span>(<span class="hljs-params">self, page</span>):
        <span class="hljs-variable language_">self</span>.send_response(<span class="hljs-number">200</span>)
        <span class="hljs-variable language_">self</span>.send_header(<span class="hljs-string">&quot;Content-type&quot;</span>, <span class="hljs-string">&quot;text/html&quot;</span>)
        <span class="hljs-variable language_">self</span>.send_header(<span class="hljs-string">&quot;Content-Length&quot;</span>, <span class="hljs-built_in">str</span>(<span class="hljs-built_in">len</span>(page)))
        <span class="hljs-variable language_">self</span>.end_headers()
        <span class="hljs-variable language_">self</span>.wfile.write(page)
</code></pre>
<p>والقالب (template) الخاصّ بالصفحة التي نريد عرضه هو مجرّد سلسلة محارف تحتوي على جدول HTML مع بعض العناصر النائبة للتنسيق:</p>
<pre><code class="language-python">    Page = <span class="hljs-string">&#x27;&#x27;&#x27;\\

&lt;body&gt;
&lt;table&gt;
&lt;tr&gt;  &lt;td&gt;Header&lt;/td&gt;         &lt;td&gt;Value&lt;/td&gt;          &lt;/tr&gt;
&lt;tr&gt;  &lt;td&gt;Date and time&lt;/td&gt;  &lt;td&gt;{date_time}&lt;/td&gt;    &lt;/tr&gt;
&lt;tr&gt;  &lt;td&gt;Client host&lt;/td&gt;    &lt;td&gt;{client_host}&lt;/td&gt;  &lt;/tr&gt;
&lt;tr&gt;  &lt;td&gt;Client port&lt;/td&gt;    &lt;td&gt;{client_port}s&lt;/td&gt; &lt;/tr&gt;
&lt;tr&gt;  &lt;td&gt;Command&lt;/td&gt;        &lt;td&gt;{command}&lt;/td&gt;      &lt;/tr&gt;
&lt;tr&gt;  &lt;td&gt;Path&lt;/td&gt;           &lt;td&gt;{path}&lt;/td&gt;         &lt;/tr&gt;
&lt;/table&gt;
&lt;/body&gt;

&#x27;&#x27;&#x27;</span>
</code></pre>
<p>والدالة التي تملأ هذا هي:</p>
<pre><code class="language-python">    <span class="hljs-keyword">def</span> <span class="hljs-title function_">create_page</span>(<span class="hljs-params">self</span>):
        values = {
            <span class="hljs-string">&#x27;date_time&#x27;</span>   : <span class="hljs-variable language_">self</span>.date_time_string(),
            <span class="hljs-string">&#x27;client_host&#x27;</span> : <span class="hljs-variable language_">self</span>.client_address[<span class="hljs-number">0</span>],
            <span class="hljs-string">&#x27;client_port&#x27;</span> : <span class="hljs-variable language_">self</span>.client_address[<span class="hljs-number">1</span>],
            <span class="hljs-string">&#x27;command&#x27;</span>     : <span class="hljs-variable language_">self</span>.command,
            <span class="hljs-string">&#x27;path&#x27;</span>        : <span class="hljs-variable language_">self</span>.path
        }
        page = <span class="hljs-variable language_">self</span>.Page.<span class="hljs-built_in">format</span>(**values)
        <span class="hljs-keyword">return</span> page
</code></pre>
<p>ويبقى الجسم الرئيسي للبرنامج كما هو: كما من قبل، ينشئ نسخة من صنف <code>HTTPServer</code> بعنوان وبمعالِج الطلبات هذا كوسائط، ثمّ يخدم الطلبات إلى الأبد. فإذا شغّلناه وأرسلنا طلبًا من متصفّح على <code>http://localhost:8080/something.html</code>، نحصل على:</p>
<pre><code>  Date and time  Mon, 24 Feb 2014 17:17:12 GMT
  Client host    127.0.0.1
  Client port    54548
  Command        GET
  Path           /something.html
</code></pre>
<p>ولاحظ أنّنا لا نحصل على خطأ 404، رغم أنّ الصفحة <code>something.html</code> غير موجودة كملف على القرص. والسبب في ذلك أنّ خادم الويب مجرّد برنامج، ويمكنه أن يفعل ما يشاء حين يتلقّى طلبًا: أن يُعيد الملفّ المذكور في الطلب السابق، أو أن يقدّم صفحة من ويكيبيديا مختارة عشوائيًّا، أو أيّ شيء آخر نبرمجه على ذلك.</p>
<h2 id="serving-static-pages-تقديم-الصفحات-الساكنة"><bdi>Serving Static Pages </bdi>(تقديم الصفحات الساكنة)</h2>
<p>والخطوة التالية البديهية هي أن نبدأ بتقديم الصفحات من القرص بدلًا من توليدها في الحال. وسنبدأ بإعادة كتابة <code>do_GET</code>:</p>
<pre><code class="language-python">    <span class="hljs-keyword">def</span> <span class="hljs-title function_">do_GET</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">try</span>:

            <span class="hljs-comment"># Figure out what exactly is being requested.</span>
            full_path = os.getcwd() + <span class="hljs-variable language_">self</span>.path

            <span class="hljs-comment"># It doesn&#x27;t exist...</span>
            <span class="hljs-keyword">if</span> <span class="hljs-keyword">not</span> os.path.exists(full_path):
                <span class="hljs-keyword">raise</span> ServerException(<span class="hljs-string">&quot;&#x27;{0}&#x27; not found&quot;</span>.<span class="hljs-built_in">format</span>(<span class="hljs-variable language_">self</span>.path))

            <span class="hljs-comment"># ...it&#x27;s a file...</span>
            <span class="hljs-keyword">elif</span> os.path.isfile(full_path):
                <span class="hljs-variable language_">self</span>.handle_file(full_path)

            <span class="hljs-comment"># ...it&#x27;s something we don&#x27;t handle.</span>
            <span class="hljs-keyword">else</span>:
                <span class="hljs-keyword">raise</span> ServerException(<span class="hljs-string">&quot;Unknown object &#x27;{0}&#x27;&quot;</span>.<span class="hljs-built_in">format</span>(<span class="hljs-variable language_">self</span>.path))

        <span class="hljs-comment"># Handle errors.</span>
        <span class="hljs-keyword">except</span> Exception <span class="hljs-keyword">as</span> msg:
            <span class="hljs-variable language_">self</span>.handle_error(msg)
</code></pre>
<p>تفترض هذه الدالة أنّه مسموح لها بتقديم أيّ ملفات في الدليل الذي يعمل فيه خادم الويب أو تحته (والحصول عليهبـ <code>os.getcwd</code>). وتدمج هذا مع المسار المقدَّم في URL (الذي تضعه المكتبة تلقائيًّا في <code>self.path</code>، والذي يبدأ دائمًا بـ '/') للحصول على مسار الملف الذي يريده المستخدم.</p>
<p>وإن لم يكن ذلك المسار موجودًا، أو إن لم يكن ملفًّا، فإنّ الدالة تُبلّغ عن خطأ عبر رمي استثناء والتقاطه. أمّا إذا كان المسار يطابق ملفًّا، فإنّها في المقابل تستدعي دالة مساعدة اسمها <code>handle_file</code> لقراءة المحتويات وإعادتها. وتكتفي هذه الدالة بقراءة الملف واستخدام <code>send_content</code> القائمة لدينا لإعادته إلى العميل:</p>
<pre><code class="language-python">    <span class="hljs-keyword">def</span> <span class="hljs-title function_">handle_file</span>(<span class="hljs-params">self, full_path</span>):
        <span class="hljs-keyword">try</span>:
            <span class="hljs-keyword">with</span> <span class="hljs-built_in">open</span>(full_path, <span class="hljs-string">&#x27;rb&#x27;</span>) <span class="hljs-keyword">as</span> reader:
                content = reader.read()
            <span class="hljs-variable language_">self</span>.send_content(content)
        <span class="hljs-keyword">except</span> IOError <span class="hljs-keyword">as</span> msg:
            msg = <span class="hljs-string">&quot;&#x27;{0}&#x27; cannot be read: {1}&quot;</span>.<span class="hljs-built_in">format</span>(<span class="hljs-variable language_">self</span>.path, msg)
            <span class="hljs-variable language_">self</span>.handle_error(msg)
</code></pre>
<p>ولاحظ أنّنا نفتح الملفّ في الوضع الثنائي—أي الحرف 'b' في 'rb'—حتى لا تحاول بايثون &quot;مساعدتنا&quot; بتعديل تسلسلات البايتات التي تشبه نهاية سطر في ويندوز. ولاحظ أيضًا أنّ قراءة الملفّ كلّه في الذاكرة عند تقديمه فكرة سيّئة في الواقع، إذ قد يكون الملفّ عدة غيغابايتات من بيانات الفيديو. ومعالجة تلك الحالة خارج نطاق هذا الفصل.</p>
<p>ولإتمام هذا الصنف، نحتاج إلى كتابة دالة معالجة الأخطاء وقالب صفحة الإبلاغ عن الخطأ:</p>
<pre><code class="language-python">    Error_Page = <span class="hljs-string">&quot;&quot;&quot;\\
        
        &lt;body&gt;
        &lt;h1&gt;Error accessing {path}&lt;/h1&gt;
        &lt;p&gt;{msg}&lt;/p&gt;
        &lt;/body&gt;
        
        &quot;&quot;&quot;</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">handle_error</span>(<span class="hljs-params">self, msg</span>):
        content = <span class="hljs-variable language_">self</span>.Error_Page.<span class="hljs-built_in">format</span>(path=<span class="hljs-variable language_">self</span>.path, msg=msg)
        <span class="hljs-variable language_">self</span>.send_content(content)
</code></pre>
<p>يعمل هذا البرنامج، لكن فقط إن لم ننظر إليه عن قرب أكثر من اللازم. والمشكلة أنّه يُعيد رمز حالة 200 دائمًا، حتى حين لا توجد الصفحة المطلوبة. نعم، الصفحة المُعادة في تلك الحالة تحتوي على رسالة خطأ، لكنّ متصفّحنا لا يستطيع قراءة الإنكليزية، فلا يعرف أنّ الطلب فشل في الواقع. ولجعل ذلك واضحًا، نحتاج إلى تعديل <code>handle_error</code> و<code>send_content</code> على النحو التالي:</p>
<pre><code class="language-python">    <span class="hljs-comment"># Handle unknown objects.</span>
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">handle_error</span>(<span class="hljs-params">self, msg</span>):
        content = <span class="hljs-variable language_">self</span>.Error_Page.<span class="hljs-built_in">format</span>(path=<span class="hljs-variable language_">self</span>.path, msg=msg)
        <span class="hljs-variable language_">self</span>.send_content(content, <span class="hljs-number">404</span>)

    <span class="hljs-comment"># Send actual content.</span>
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">send_content</span>(<span class="hljs-params">self, content, status=<span class="hljs-number">200</span></span>):
        <span class="hljs-variable language_">self</span>.send_response(status)
        <span class="hljs-variable language_">self</span>.send_header(<span class="hljs-string">&quot;Content-type&quot;</span>, <span class="hljs-string">&quot;text/html&quot;</span>)
        <span class="hljs-variable language_">self</span>.send_header(<span class="hljs-string">&quot;Content-Length&quot;</span>, <span class="hljs-built_in">str</span>(<span class="hljs-built_in">len</span>(content)))
        <span class="hljs-variable language_">self</span>.end_headers()
        <span class="hljs-variable language_">self</span>.wfile.write(content)
</code></pre>
<p>ولاحظ أنّنا لا نرمي <code>ServerException</code> حين لا يُعثر على ملفّ، بل نولّد صفحة خطأ بدلًا من ذلك. فاستثناء <code>ServerException</code> مقصود للإشارة إلى خطأ داخلي في شيفرة الخادم، أي إلى شيء أخطأنا <em>نحن</em> فيه. أمّا صفحة الخطأ التي ينشئها <code>handle_error</code> فتظهر عندما يخطئ <em>المستخدم</em>، أي حين يرسل لنا URL لملف غير موجود. <sup class="footnote-ref"><a href="#fn1" id="fnref1">[1]</a></sup></p>
<h2 id="listing-directories-سرد-الدلائل"><bdi>Listing Directories </bdi>(سرد الدلائل)</h2>
<p>وخطوتنا التالية هي أن نعلّم خادم الويب أن يعرض سردًا لمحتويات دليل عندما يكون المسار في URL دليلًا لا ملفًّا. بل يمكننا أن نذهب خطوة أبعد، فنجعله يبحث في ذلك الدليل عن ملف <code>index.html</code> ليعرضه، ولا يعرض سردًا لمحتويات الدليل إلّا إن لم يكن ذلك الملفّ موجودًا.</p>
<p>لكنّ بناء هذه القواعد داخل <code>do_GET</code> سيكون خطأً، إذ إنّ الدالة الناتجة ستكون تشابكًا طويلًا من جمل <code>if</code> تتحكّم في سلوكات خاصة. والحلّ الصحيح هو أن نتراجع خطوة ونحلّ المشكلة العامة، وهي تحديد ما ينبغي فعله مع URL. وهذه إعادة كتابة للدالة <code>do_GET</code>:</p>
<pre><code class="language-python">    <span class="hljs-keyword">def</span> <span class="hljs-title function_">do_GET</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">try</span>:

            <span class="hljs-comment"># Figure out what exactly is being requested.</span>
            <span class="hljs-variable language_">self</span>.full_path = os.getcwd() + <span class="hljs-variable language_">self</span>.path

            <span class="hljs-comment"># Figure out how to handle it.</span>
            <span class="hljs-keyword">for</span> <span class="hljs-keyword">case</span> <span class="hljs-keyword">in</span> <span class="hljs-variable language_">self</span>.Cases:
                handler = <span class="hljs-keyword">case</span>()
                <span class="hljs-keyword">if</span> handler.test(<span class="hljs-variable language_">self</span>):
                    handler.act(<span class="hljs-variable language_">self</span>)
                    <span class="hljs-keyword">break</span>

        <span class="hljs-comment"># Handle errors.</span>
        <span class="hljs-keyword">except</span> Exception <span class="hljs-keyword">as</span> msg:
            <span class="hljs-variable language_">self</span>.handle_error(msg)
</code></pre>
<p>والخطوة الأولى هي نفسها: تحديد المسار الكامل إلى الشيء المطلوب. لكنّ بعد ذلك تبدو الشيفرة مختلفة تمامًا. فبدلًا من مجموعة من الفحوص المضمّنة، تمرّر هذه النسخة في حلقة على مجموعة حالات مخزَّنة في قائمة. وكلّ حالة كائن له دالتان: <code>test</code>، وهي تخبرنا بما إذا كان قادرًا للتعامل مع الطلب، و<code>act</code>، وهي التي تتّخذ إجراءً فعليًّا. وفي اللحظة التي نجد فيها الحالة الصحيحة، نتركها تتعامل مع الطلب ونخرج من الحلقة.</p>
<p>وتُعيد هذه الحالات الثلاث من أصناف الحالات سلوك خادمنا السابق:</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">case_no_file</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-string">&#x27;&#x27;&#x27;File or directory does not exist.&#x27;&#x27;&#x27;</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">test</span>(<span class="hljs-params">self, handler</span>):
        <span class="hljs-keyword">return</span> <span class="hljs-keyword">not</span> os.path.exists(handler.full_path)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">act</span>(<span class="hljs-params">self, handler</span>):
        <span class="hljs-keyword">raise</span> ServerException(<span class="hljs-string">&quot;&#x27;{0}&#x27; not found&quot;</span>.<span class="hljs-built_in">format</span>(handler.path))

<span class="hljs-keyword">class</span> <span class="hljs-title class_">case_existing_file</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-string">&#x27;&#x27;&#x27;File exists.&#x27;&#x27;&#x27;</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">test</span>(<span class="hljs-params">self, handler</span>):
        <span class="hljs-keyword">return</span> os.path.isfile(handler.full_path)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">act</span>(<span class="hljs-params">self, handler</span>):
        handler.handle_file(handler.full_path)

<span class="hljs-keyword">class</span> <span class="hljs-title class_">case_always_fail</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-string">&#x27;&#x27;&#x27;Base case if nothing else worked.&#x27;&#x27;&#x27;</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">test</span>(<span class="hljs-params">self, handler</span>):
        <span class="hljs-keyword">return</span> <span class="hljs-literal">True</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">act</span>(<span class="hljs-params">self, handler</span>):
        <span class="hljs-keyword">raise</span> ServerException(<span class="hljs-string">&quot;Unknown object &#x27;{0}&#x27;&quot;</span>.<span class="hljs-built_in">format</span>(handler.path))
</code></pre>
<p>وهكذا نبني قائمة معالِجات الحالات في أعلى صنف <code>RequestHandler</code>:</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">RequestHandler</span>(BaseHTTPServer.BaseHTTPRequestHandler):
    <span class="hljs-string">&#x27;&#x27;&#x27;
    If the requested path maps to a file, that file is served.
    If anything goes wrong, an error page is constructed.
    &#x27;&#x27;&#x27;</span>

    Cases = [case_no_file(),
             case_existing_file(),
             case_always_fail()]

    ...everything <span class="hljs-keyword">else</span> <span class="hljs-keyword">as</span> before...
</code></pre>
<p>والآن، على السطح، جعل هذا خادمنا أكثر تعقيدًا لا أقلّ: فقد نما الملفّ من 74 سطرًا إلى 99، وهناك مستوى إضافي من التفويض (indirection) من دون أيّ وظيفة جديدة. وتأتي الفائدة حين نعود إلى المهمة التي بدأت بها هذا الفصل ونحاول تعليم خادمنا أن يقدّم صفحة <code>index.html</code> لدليل إن كانت موجودة، وسردًا للدليل إن لم تكن موجودة. والمعالِج للحالة الأولى هو:</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">case_directory_index_file</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-string">&#x27;&#x27;&#x27;Serve index.html page for a directory.&#x27;&#x27;&#x27;</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">index_path</span>(<span class="hljs-params">self, handler</span>):
        <span class="hljs-keyword">return</span> os.path.join(handler.full_path, <span class="hljs-string">&#x27;index.html&#x27;</span>)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">test</span>(<span class="hljs-params">self, handler</span>):
        <span class="hljs-keyword">return</span> os.path.isdir(handler.full_path) <span class="hljs-keyword">and</span> \\
               os.path.isfile(<span class="hljs-variable language_">self</span>.index_path(handler))

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">act</span>(<span class="hljs-params">self, handler</span>):
        handler.handle_file(<span class="hljs-variable language_">self</span>.index_path(handler))
</code></pre>
<p>وهنا تبني الدالة المساعدة <code>index_path</code> المسار إلى ملف <code>index.html</code>؛ ووضعها في معالِج الحالة يمنع الفوضى في <code>RequestHandler</code> الرئيسي. وتحقّق <code>test</code> ممّا إذا كان المسار دليلًا يحتوي على صفحة <code>index.html</code>، وتطلب <code>act</code> من معالِج الطلبات الرئيسي تقديم تلك الصفحة.</p>
<p>والتغيير الوحيد اللازم في <code>RequestHandler</code> هو إضافة كائن <code>case_directory_index_file</code> إلى قائمة <code>Cases</code> لدينا:</p>
<pre><code class="language-python">    Cases = [case_no_file(),
             case_existing_file(),
             case_directory_index_file(),
             case_always_fail()]
</code></pre>
<p>وماذا عن الدلائل التي لا تحتوي على صفحات <code>index.html</code>؟ الفحص هو نفسه الفحص السابق مع إدراج <code>not</code> في موضع استراتيجيّ، لكنّ ماذا عن دالة <code>act</code>؟ وماذا ينبغي لها أن تفعل؟</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">case_directory_no_index_file</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-string">&#x27;&#x27;&#x27;Serve listing for a directory without an index.html page.&#x27;&#x27;&#x27;</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">index_path</span>(<span class="hljs-params">self, handler</span>):
        <span class="hljs-keyword">return</span> os.path.join(handler.full_path, <span class="hljs-string">&#x27;index.html&#x27;</span>)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">test</span>(<span class="hljs-params">self, handler</span>):
        <span class="hljs-keyword">return</span> os.path.isdir(handler.full_path) <span class="hljs-keyword">and</span> \\
               <span class="hljs-keyword">not</span> os.path.isfile(<span class="hljs-variable language_">self</span>.index_path(handler))

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">act</span>(<span class="hljs-params">self, handler</span>):
        ???
</code></pre>
<p>ويبدو أنّنا قد ضاقت بنا الدائرة. ومنطقيًّا، ينبغي أن تُنشئ دالة <code>act</code> سرد الدليل وتُعيده، لكنّ شيفرتنا القائمة لا تسمح بذلك: فدالة <code>RequestHandler.do_GET</code> تستدعي <code>act</code>، لكنّها لا تتوقّع قيمة إرجاع منها ولا تتعامل معها. ولأجل الحاضر، لنضف دالة إلى <code>RequestHandler</code> تولّد سردًا للدليل، ونستدعيها من دالة <code>act</code> في معالِج الحالة:</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">case_directory_no_index_file</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-string">&#x27;&#x27;&#x27;Serve listing for a directory without an index.html page.&#x27;&#x27;&#x27;</span>

    <span class="hljs-comment"># ...index_path and test as above...</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">act</span>(<span class="hljs-params">self, handler</span>):
        handler.list_dir(handler.full_path)

<span class="hljs-keyword">class</span> <span class="hljs-title class_">RequestHandler</span>(BaseHTTPServer.BaseHTTPRequestHandler):

    <span class="hljs-comment"># ...all the other code...</span>

    <span class="hljs-comment"># How to display a directory listing.</span>
    Listing_Page = <span class="hljs-string">&#x27;&#x27;&#x27;\\
        
        &lt;body&gt;
        &lt;ul&gt;
        {0}
        &lt;/ul&gt;
        &lt;/body&gt;
        
        &#x27;&#x27;&#x27;</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">list_dir</span>(<span class="hljs-params">self, full_path</span>):
        <span class="hljs-keyword">try</span>:
            entries = os.listdir(full_path)
            bullets = [<span class="hljs-string">&#x27;&lt;li&gt;{0}&lt;/li&gt;&#x27;</span>.<span class="hljs-built_in">format</span>(e) 
                <span class="hljs-keyword">for</span> e <span class="hljs-keyword">in</span> entries <span class="hljs-keyword">if</span> <span class="hljs-keyword">not</span> e.startswith(<span class="hljs-string">&#x27;.&#x27;</span>)]
            page = <span class="hljs-variable language_">self</span>.Listing_Page.<span class="hljs-built_in">format</span>(<span class="hljs-string">&#x27;\\n&#x27;</span>.join(bullets))
            <span class="hljs-variable language_">self</span>.send_content(page)
        <span class="hljs-keyword">except</span> OSError <span class="hljs-keyword">as</span> msg:
            msg = <span class="hljs-string">&quot;&#x27;{0}&#x27; cannot be listed: {1}&quot;</span>.<span class="hljs-built_in">format</span>(<span class="hljs-variable language_">self</span>.path, msg)
            <span class="hljs-variable language_">self</span>.handle_error(msg)
</code></pre>
<h2 id="the-cgi-protocol-بروتوكول-cgi"><bdi>The CGI Protocol </bdi>(بروتوكول CGI)</h2>
<p>ولمن البديهي، لن يريد معظم الناس تحرير مصدر خادم الويب لديهم كي يضيفوا وظيفة جديدة. ولتوفير عليهم عن ذلك، دعمت الخوادم على الدوام آلية تُسمّى واجهة البوابة الشائعة (Common Gateway Interface، CGI)، وهي توفّر طريقة قياسية لخادم الويب كي يشغّل برنامجًا خارجيًا من أجل تلبية طلب.</p>
<p>فمثلًا، لنفترض أننا نريد للخادم أن يكون قادرًا على عرض الوقت المحلي في صفحة HTML. يمكننا فعل ذلك في برنامج مستقلّ ببضعة أسطر فقط:</p>
<pre><code class="language-python"><span class="hljs-keyword">from</span> datetime <span class="hljs-keyword">import</span> datetime
<span class="hljs-built_in">print</span> <span class="hljs-string">&#x27;&#x27;&#x27;\\

&lt;body&gt;
&lt;p&gt;Generated {0}&lt;/p&gt;
&lt;/body&gt;
&#x27;&#x27;&#x27;</span>.<span class="hljs-built_in">format</span>(datetime.now())
</code></pre>
<p>ولكي تجعل خادم الويب يشغّل هذا البرنامج نيابةً عنّا، نضيف معالِج الحالة هذا:</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">case_cgi_file</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-string">&#x27;&#x27;&#x27;Something runnable.&#x27;&#x27;&#x27;</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">test</span>(<span class="hljs-params">self, handler</span>):
        <span class="hljs-keyword">return</span> os.path.isfile(handler.full_path) <span class="hljs-keyword">and</span> \\
               handler.full_path.endswith(<span class="hljs-string">&#x27;.py&#x27;</span>)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">act</span>(<span class="hljs-params">self, handler</span>):
        handler.run_cgi(handler.full_path)
</code></pre>
<p>والفحص بسيط: هل ينتهي مسار الملفّ بـ <code>.py</code>؟ إن كان كذلك، يشغّل <code>RequestHandler</code> هذا البرنامج.</p>
<pre><code class="language-python">    <span class="hljs-keyword">def</span> <span class="hljs-title function_">run_cgi</span>(<span class="hljs-params">self, full_path</span>):
        cmd = <span class="hljs-string">&quot;python &quot;</span> + full_path
        child_stdin, child_stdout = os.popen2(cmd)
        child_stdin.close()
        data = child_stdout.read()
        child_stdout.close()
        <span class="hljs-variable language_">self</span>.send_content(data)
</code></pre>
<p>وهذا غير آمن تمامًا: فإذا عرف أحدهم مسار ملف بايثون على خادمنا، فإنّنا نسمح له فقط بتشغيله دون أن نهتمّ بما تصل إليه بياناته، أو بما إذا كان يحتوي على حلقة لا نهائية، أو أيّ شيء آخر.<sup class="footnote-ref"><a href="#fn2" id="fnref2">[2]</a></sup></p>
<p>ونحن نطرح ذلك جانبًا، فالفكرة الأساسية بسيطة:</p>
<ol>
<li>تشغيل البرنامج في عملية فرعية.</li>
<li>التقاط كلّ ما ترسله تلك العملية الفرعية إلى المخرجات القياسية.</li>
<li>إرسال ذلك مرّة أخرى إلى العميل الذي أنشأ الطلب.</li>
</ol>
<p>وبروتوكول CGI الكامل أغنى بكثير من هذا—على سبيل المثال، يسمح بمعاملات في URL يمرّرها الخادم إلى البرنامج الذي يجري تشغيله—لكنّ هذه التفاصيل لا تؤثّر في البنية العامة للنظام...</p>
<p>...التي صارت متشابكة مرّة أخرى إلى حدّ ما. فقد كان لدى <code>RequestHandler</code> في البداية دالة واحدة، وهي <code>handle_file</code>، للتعامل مع المحتوى. وقد أضفنا الآن حالتين خاصّتين على هيئة <code>list_dir</code> و<code>run_cgi</code>. وهذه الدوالّ الثلاث لا تنتمي حقًّا إلى مكانها الحالي، لأنّها تُستخدم أساسًا من قِبل غيرها.</p>
<p>والحلّ مباشر: أنشئ صنفًا أبًا لجميع معالِجات الحالات لدينا، وانقل الدوالّ الأخرى إلى ذلك الصنف إذا (وإذا فقط) كانت مشتركة بين معالِجَين أو أكثر. وحين ننتهي، سيبدو صنف <code>RequestHandler</code> على النحو التالي:</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">RequestHandler</span>(BaseHTTPServer.BaseHTTPRequestHandler):

    Cases = [case_no_file(),
             case_cgi_file(),
             case_existing_file(),
             case_directory_index_file(),
             case_directory_no_index_file(),
             case_always_fail()]

    <span class="hljs-comment"># How to display an error.</span>
    Error_Page = <span class="hljs-string">&quot;&quot;&quot;\\
        
        &lt;body&gt;
        &lt;h1&gt;Error accessing {path}&lt;/h1&gt;
        &lt;p&gt;{msg}&lt;/p&gt;
        &lt;/body&gt;
        
        &quot;&quot;&quot;</span>

    <span class="hljs-comment"># Classify and handle request.</span>
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">do_GET</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">try</span>:

            <span class="hljs-comment"># Figure out what exactly is being requested.</span>
            <span class="hljs-variable language_">self</span>.full_path = os.getcwd() + <span class="hljs-variable language_">self</span>.path

            <span class="hljs-comment"># Figure out how to handle it.</span>
            <span class="hljs-keyword">for</span> <span class="hljs-keyword">case</span> <span class="hljs-keyword">in</span> <span class="hljs-variable language_">self</span>.Cases:
                <span class="hljs-keyword">if</span> <span class="hljs-keyword">case</span>.test(<span class="hljs-variable language_">self</span>):
                    <span class="hljs-keyword">case</span>.act(<span class="hljs-variable language_">self</span>)
                    <span class="hljs-keyword">break</span>

        <span class="hljs-comment"># Handle errors.</span>
        <span class="hljs-keyword">except</span> Exception <span class="hljs-keyword">as</span> msg:
            <span class="hljs-variable language_">self</span>.handle_error(msg)

    <span class="hljs-comment"># Handle unknown objects.</span>
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">handle_error</span>(<span class="hljs-params">self, msg</span>):
        content = <span class="hljs-variable language_">self</span>.Error_Page.<span class="hljs-built_in">format</span>(path=<span class="hljs-variable language_">self</span>.path, msg=msg)
        <span class="hljs-variable language_">self</span>.send_content(content, <span class="hljs-number">404</span>)

    <span class="hljs-comment"># Send actual content.</span>
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">send_content</span>(<span class="hljs-params">self, content, status=<span class="hljs-number">200</span></span>):
        <span class="hljs-variable language_">self</span>.send_response(status)
        <span class="hljs-variable language_">self</span>.send_header(<span class="hljs-string">&quot;Content-type&quot;</span>, <span class="hljs-string">&quot;text/html&quot;</span>)
        <span class="hljs-variable language_">self</span>.send_header(<span class="hljs-string">&quot;Content-Length&quot;</span>, <span class="hljs-built_in">str</span>(<span class="hljs-built_in">len</span>(content)))
        <span class="hljs-variable language_">self</span>.end_headers()
        <span class="hljs-variable language_">self</span>.wfile.write(content)
</code></pre>
<p>بينما يكون الصنف الأب لمعالِجات الحالات لدينا هو:</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">base_case</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-string">&#x27;&#x27;&#x27;Parent for case handlers.&#x27;&#x27;&#x27;</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">handle_file</span>(<span class="hljs-params">self, handler, full_path</span>):
        <span class="hljs-keyword">try</span>:
            <span class="hljs-keyword">with</span> <span class="hljs-built_in">open</span>(full_path, <span class="hljs-string">&#x27;rb&#x27;</span>) <span class="hljs-keyword">as</span> reader:
                content = reader.read()
            handler.send_content(content)
        <span class="hljs-keyword">except</span> IOError <span class="hljs-keyword">as</span> msg:
            msg = <span class="hljs-string">&quot;&#x27;{0}&#x27; cannot be read: {1}&quot;</span>.<span class="hljs-built_in">format</span>(full_path, msg)
            handler.handle_error(msg)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">index_path</span>(<span class="hljs-params">self, handler</span>):
        <span class="hljs-keyword">return</span> os.path.join(handler.full_path, <span class="hljs-string">&#x27;index.html&#x27;</span>)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">test</span>(<span class="hljs-params">self, handler</span>):
        <span class="hljs-keyword">assert</span> <span class="hljs-literal">False</span>, <span class="hljs-string">&#x27;Not implemented.&#x27;</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">act</span>(<span class="hljs-params">self, handler</span>):
        <span class="hljs-keyword">assert</span> <span class="hljs-literal">False</span>, <span class="hljs-string">&#x27;Not implemented.&#x27;</span>
</code></pre>
<p>ومعالِج الملفّ الموجود (لنختر مثالًا اعتباطيًّا) هو:</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">case_existing_file</span>(<span class="hljs-title class_ inherited__">base_case</span>):
    <span class="hljs-string">&#x27;&#x27;&#x27;File exists.&#x27;&#x27;&#x27;</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">test</span>(<span class="hljs-params">self, handler</span>):
        <span class="hljs-keyword">return</span> os.path.isfile(handler.full_path)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">act</span>(<span class="hljs-params">self, handler</span>):
        <span class="hljs-variable language_">self</span>.handle_file(handler, handler.full_path)
</code></pre>
<h2 id="discussion-مناقشة"><bdi>Discussion </bdi>(مناقشة)</h2>
<p>وتعكس الفروق بين شيفرتنا الأصلية والنسخة المعاد بناؤها فكرتين مهمّتين. والأولى هي أن نرى الصنف على هيئة مجموعة من الخدمات المترابطة. فـ <code>RequestHandler</code> و<code>base_case</code> لا يتّخذان قرارات ولا يتّخذان إجراءات؛ بل يوفّران أدوات يمكن لأصناف أخرى استخدامها للقيام بذلك.</p>
<p>والفكرة الثانية هي قابلية التوسّع: يستطيع الناس إضافة وظائف جديدة إلى خادم الويب لدينا إمّا بكتابة برنامج CGI خارجي، أو بإضافة صنف معالِج حالة. ويتطلّب الثاني تغييرًا من سطر واحد في <code>RequestHandler</code> (لإدراج معالِج الحالة في قائمة <code>Cases</code>)، لكنّنا يمكننا التخلّص من ذلك بأن يجعل خادم الويب يقرأ ملفّ إعدادات ويحمّل أصناف المعالِجات منه. وفي الحالتين، يمكنهما تجاهل معظم التفاصيل منخفضة المستوى، تمامًا كما سمح لنا مؤلفو صنف <code>BaseHTTPRequestHandler</code> بأن نتجاهل تفاصيل التعامل مع اتصالات المقابس وتحليل طلبات HTTP.</p>
<p>وهذه الأفكار مفيدة عمومًا؛ فحاول أن تجد طرقًا لاستخدامها في مشاريعك.</p>
<hr class="footnotes-sep">
<section class="footnotes">
<ol class="footnotes-list">
<li id="fn1" class="footnote-item"><p>سنستخدم <code>handle_error</code> عدّة مرّات في مختلف مواضع هذا الفصل، بما في ذلك حالات عدّة لا يكون فيها رمز الحالة <code>404</code> مناسبًا. حاول وأنت تقرأ أن تفكّر في كيفية توسيع هذا البرنامج بحيث يمكن تمرير رمز استجابة الحالة بسهولة في كلّ حالة. <a href="#fnref1" class="footnote-backref">↩︎</a></p>
</li>
<li id="fn2" class="footnote-item"><p>تستخدم شيفرتنا أيضًا دالة المكتبة <code>popen2</code>، التي أُهملت لصالح وحدة <code>subprocess</code>. لكنّ <code>popen2</code> كانت الأداة الأقلّ تشتيتًا لاستخدامها في هذا المثال. <a href="#fnref2" class="footnote-backref">↩︎</a></p>
</li>
</ol>
</section>
`,c={book:s,chapter:a,chapterTitle:n,slug:e,title:l,headings:p,html:t};export{s as book,a as chapter,n as chapterTitle,c as default,p as headings,t as html,e as slug,l as title};
