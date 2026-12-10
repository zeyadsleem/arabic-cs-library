const e="backend-first-principles",s="http",o="فهم HTTP: من هنا تبدأ هندسة الخلفية",c="cors",t="الطريقة OPTIONS وتدفّق CORS",a=[{depth:2,id:"the-same-origin-policy-سياسة-الأصل-الواحد",text:"The same-origin policy (سياسة الأصل الواحد)"},{depth:2,id:"two-flows-a-simple-request-and-a-preflight-request-تدفقان-طلب-بسيط-وطلب-ما-قبل-التنفيذ",text:"Two flows: a simple request and a preflight request (تدفّقان: طلب بسيط وطلب ما قبل التنفيذ)"},{depth:2,id:"when-the-browser-sends-a-preflight-request-متى-يطلق-المتصفح-طلب-ما-قبل-التنفيذ",text:"When the browser sends a preflight request (متى يُطلق المتصفح طلب ما قبل التنفيذ)"},{depth:2,id:"the-shape-of-a-preflight-request-شكل-طلب-ما-قبل-التنفيذ",text:"The shape of a preflight request (شكل طلب ما قبل التنفيذ)"},{depth:2,id:"the-practical-experiment-التجربة-العملية",text:"The practical experiment (التجربة العملية)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],n=`<h2 id="the-same-origin-policy-سياسة-الأصل-الواحد"><bdi>The same-origin policy </bdi>(سياسة الأصل الواحد)</h2>
<p>تبقى طريقة واحدة لم تُذكر: <code>OPTIONS</code>. لن تستعملها مباشرة كمطوّر، لكنك ستراها من وقت لآخر في أدوات الشبكة داخل المتصفح، في طلبات ما قبل التنفيذ (<code>preflight</code>).</p>
<p>سبب وجودها سياسة الأصل الواحد التي تفرضها المتصفحات: الصفحة لا تستطيع أن تطلب من نطاقٍ غير الذي يخدمها. و<code>CORS</code> آلية أمان يفرضها المتصفح لضبط كيفية تعامل تطبيق الويب مع موارد مستضافة على نطاقات أخرى. بدون <code>CORS</code> يحجب المتصفح الطلب القادم من أصل مثل <code>example.com</code> إلى أصل آخر مثل <code>api.example.com</code>. وبها يستطيع الخادم أن يحدّد من يصل إلى موارده وكيف.</p>
<h2 id="two-flows-a-simple-request-and-a-preflight-request-تدفقان-طلب-بسيط-وطلب-ما-قبل-التنفيذ"><bdi>Two flows: a simple request and a preflight request </bdi>(تدفّقان: طلب بسيط وطلب ما قبل التنفيذ)</h2>
<p>في الطلب البسيط يكون العميل على نطاق والخادم على نطاق آخر، ويُرسل طلب <code>GET</code>. يضيف المتصفح تلقائيًا رأس <code>Origin</code> ليدلّ على أصل الطلب، والطلب يستعمل طريقة بسيطة، وهي عادةً <code>GET</code> أو <code>POST</code> أو <code>HEAD</code>. ويصل الطلب إلى الخادم فيفحص رأس <code>Origin</code> مقابل سياسته، فإن كان الأصل مسموحًا أضاف في الردّ رأس <code>Access-Control-Allow-Origin</code>.</p>
<pre><code class="language-http"><span class="hljs-keyword">GET</span> <span class="hljs-string">/api/resource</span> <span class="hljs-meta">HTTP/1.1</span>
<span class="hljs-attribute">Host</span><span class="hljs-punctuation">: </span>api.example.com
<span class="hljs-attribute">Origin</span><span class="hljs-punctuation">: </span>https://example.com
</code></pre>
<pre><code class="language-http"><span class="hljs-meta">HTTP/1.1</span> <span class="hljs-number">200</span> OK
<span class="hljs-attribute">Access-Control-Allow-Origin</span><span class="hljs-punctuation">: </span>https://example.com
</code></pre>
<p>ثم يفحص المتصفح الردّ: يرى أن نطاق الصفحة يختلف عن نطاق الخادم، فيتحقق من وجود رأس <code>Access-Control-Allow-Origin</code>، فإن كان يحمل نطاق العميل، أو كان نجمة تعني السماح لكل الأصول، مرّر الردّ إلى شيفرة <code>JavaScript</code> التي طلبته. وإن غاب الرأس، لأن الخادم لم يضف رؤوس <code>CORS</code> أو لم يسمح لهذا النطاق، حجب المتصفح الردّ، وظهر خطأ <code>CORS</code> في الطرفية وفي أدوات الشبكة.</p>
<h2 id="when-the-browser-sends-a-preflight-request-متى-يطلق-المتصفح-طلب-ما-قبل-التنفيذ"><bdi>When the browser sends a preflight request </bdi>(متى يُطلق المتصفح طلب ما قبل التنفيذ)</h2>
<p>قبل أن يقرّر المتصفح إطلاق طلب ما قبل التنفيذ يفحص ثلاثة شروط، والطلب يجب أن يكون عبر الأصول أصلًا، ثم يتحقق من واحدٍ من ثلاثة:</p>
<p><strong>الطريقة ليست بسيطة.</strong> أي أنها ليست <code>GET</code> ولا <code>POST</code> ولا <code>HEAD</code>، بل مثل <code>PUT</code> أو <code>DELETE</code>.</p>
<p><strong>الطلب يحمل رؤوسًا غير بسيطة.</strong> أي رؤوسًا غير الرؤوس العامة أو رؤوس الطلب المعتادة، مثل <code>Authorization</code> أو رؤوس مخصّصة.</p>
<p><strong>نوع المحتوى ليس من الأنواع البسيطة.</strong> أي ليس <code>application/x-www-form-urlencoded</code> ولا <code>multipart/form-data</code> ولا <code>text/plain</code>. فإن طلب تطبيقك بيانات بصيغة <code>JSON</code> صار الطلب من نوع ما قبل التنفيذ.</p>
<p>ولأن معظم ما نتعامل به <code>JSON</code>، فمعظم طلباتنا تُعدّ طلبات ما قبل التنفيذ.</p>
<h2 id="the-shape-of-a-preflight-request-شكل-طلب-ما-قبل-التنفيذ"><bdi>The shape of a preflight request </bdi>(شكل طلب ما قبل التنفيذ)</h2>
<p>هنا يظهر استعمال <code>OPTIONS</code>: يُرسل الطلب بطريقة <code>OPTIONS</code> إلى عنوان المورد، ومعه رأس <code>Host</code> لخادم الواجهة البرمجية، ورأس <code>Origin</code> لنطاق الواجهة الأمامية، ثم رأس <code>Access-Control-Request-Method</code> يسأل به الخادم: هل تدعم هذه الطريقة لهذا المسار؟ ورأس <code>Access-Control-Request-Headers</code> يسأل: هل تدعم هذا الرأس إن احتجته؟ والطلب لا يحمل بيانات فعلية، لا جسم ولا غيره، إنه استفسار عام عن قدرات الخادم.</p>
<pre><code class="language-http"><span class="hljs-keyword">OPTIONS</span> <span class="hljs-string">/api/resource</span> <span class="hljs-meta">HTTP/1.1</span>
<span class="hljs-attribute">Host</span><span class="hljs-punctuation">: </span>api.anotherdomain.com
<span class="hljs-attribute">Origin</span><span class="hljs-punctuation">: </span>https://example.com
<span class="hljs-attribute">Access-Control-Request-Method</span><span class="hljs-punctuation">: </span>PUT
<span class="hljs-attribute">Access-Control-Request-Headers</span><span class="hljs-punctuation">: </span>Authorization
</code></pre>
<p>فإن كان الخادم يعالج <code>CORS</code> ويدعم الطلبات عبر الأصول ردّ برمز <code>204 No Content</code>، وهو الرمز المستعمل حين لا يوجد محتوى، ومعه أربعة رؤوس مهمة:</p>
<pre><code class="language-http"><span class="hljs-meta">HTTP/1.1</span> <span class="hljs-number">204</span> No Content
<span class="hljs-attribute">Access-Control-Allow-Origin</span><span class="hljs-punctuation">: </span>https://example.com
<span class="hljs-attribute">Access-Control-Allow-Methods</span><span class="hljs-punctuation">: </span>PUT, DELETE
<span class="hljs-attribute">Access-Control-Allow-Headers</span><span class="hljs-punctuation">: </span>Authorization
<span class="hljs-attribute">Access-Control-Max-Age</span><span class="hljs-punctuation">: </span>86400
</code></pre>
<p>الأول يجيب عن سؤال الأصل: نعم أسمح لنطاق العميل، أو بنجمة تعني السماح لكل العملاء. والثاني يجيب عن الطريقة: أسمح بـ<code>PUT</code> و<code>DELETE</code> لهذا المسار. والثالث يجيب عن الرأس: أسمح بـ<code>Authorization</code>. والرابع يقول للعميل: لا تُرسل طلبات ما قبل تنفيذ أخرى، فهذه الإعدادات تبقى كما هي أربعًا وعشرين ساعة على الأقل، وهذا يوفّر عرض النطاق على الطرفين.</p>
<p>فإن لم يعالج الخادم <code>CORS</code> لم يردّ بهذه الرؤوس، وحجب المتصفح الطلب تلقائيًا. وإن ردّ بها تحقّق المتصفح من الشروط كلها، ثم أرسل الطلب الأصلي الذي أراده العميل، فردّ الخادم عليه بما تقتضيه العملية.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/http--cors--preflight.jpg" alt="طلب OPTIONS وردّه 204 مع رؤوس CORS الأربعة"></p>
<h2 id="the-practical-experiment-التجربة-العملية"><bdi>The practical experiment </bdi>(التجربة العملية)</h2>
<p>يعرض المؤلف التجربة على تطبيق واجهة أمامية على المنفذ <code>5173</code> وواجهة برمجية على المنفذ <code>3001</code>، ويستعمل أداة تعترض حركة <code>HTTP</code> وتُظهرها. المنفذان المختلفان يجعلان الطلب عبر الأصول بحسب سياسة الأصل الواحد.</p>
<p>في الطلب البسيط يلفت النظر إلى رأس <code>Origin</code> في الطلب ورأس <code>Host</code> في الوجهة، ثم إلى <code>Access-Control-Allow-Origin</code> في الردّ، فبفضله مرّ الردّ ورُسم في الواجهة. ثم يحذف هذا الرأس من الخادم ويعيد الطلب: حجب المتصفح الردّ وأظهر خطأ <code>CORS</code>، وهذا هو الفرق بين وجود الرأس وغيابه.</p>
<p>وفي الطلب الذي يسبقه تنفيذ، يظهر في الأداة طلبان: <code>OPTIONS</code> أولًا ثم الطلب الأصلي. وفي تحليل الطلب الأصلي تتجمع الشروط الثلاثة معًا: طريقته ليست بسيطة، ويحمل رأس <code>Authorization</code>، ونوع محتواه <code>JSON</code>. وأي واحد منها يكفي لإطلاق طلب ما قبل التنفيذ. أما ردّ <code>OPTIONS</code> فقد حمل <code>204</code> بلا محتوى، وطول محتواه صفرًا، وأربعة رؤوس <code>CORS</code>، وضبط المؤلف مدة التخزين المؤقت على صفر لأغراض التجربة حتى يتكرر الطلب في كل مرة.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=a3C1DMswClQ&amp;t=1207s">الفيديو على يوتيوب</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP">CORS في توثيق MDN</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9110.html">المواصفة الدلالية لـ HTTP، RFC 9110</a></li>
</ul>
`,p={book:e,chapter:s,chapterTitle:o,slug:c,title:t,headings:a,html:n};export{e as book,s as chapter,o as chapterTitle,p as default,a as headings,n as html,c as slug,t as title};
