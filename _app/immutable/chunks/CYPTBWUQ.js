const e="backend-first-principles",o="http",c="فهم HTTP: من هنا تبدأ هندسة الخلفية",s="status-codes",d="رموز حالة الردّ",a=[{depth:2,id:"لماذا-نحتاج-رمز-الحالة",text:"لماذا نحتاج رمز الحالة؟"},{depth:2,id:"الخمس-عائلات",text:"الخمس عائلات"},{depth:2,id:"1xx-معلومات",text:"1xx: معلومات"},{depth:2,id:"2xx-نجاح",text:"2xx: نجاح"},{depth:2,id:"3xx-إعادة-توجيه",text:"3xx: إعادة توجيه"},{depth:2,id:"4xx-خطأ-من-العميل",text:"4xx: خطأ من العميل"},{depth:2,id:"5xx-خطأ-من-الخادم",text:"5xx: خطأ من الخادم"},{depth:2,id:"المراجع",text:"المراجع"}],n=`<h2 id="لماذا-نحتاج-رمز-الحالة">لماذا نحتاج رمز الحالة؟</h2>
<p>رموز الحالة تنقل نتيجة الطلب بطريقة موحّدة. تنظر إلى الرمز فتعرف أن الطلب نجح أم لا، وحال الخادم، دون أن تفتح الجسم ودون أن تحكم من نصّ الرسالة. لو نجح الطلب لتوقّعت بنية معيّنة، ولو فشل لتوقّعت بنية أخرى، ولو سقط الخادم لتوقّعت جسمًا فارغًا، وهذه الأحكام كلها تُختصر في رقم.</p>
<p>ولها فائدتان أخريان. الأولى أنها تعين العميل على معالجة الأخطاء برموز محدّدة: رمز <code>401</code> يعني انعدام التصريح، فيخرج العميل المستخدم ويطلب منه تسجيل الدخول من جديد؛ ورمز <code>400</code> يعني طلبًا سيّئًا، فيطلب من المستخدم تصحيح النموذج وإعادة إرساله. والثانية أنها معيار موحّد بين كل الخدمات: لا يهم أتكتب خادمك بـ<code>Python</code> أو <code>Go</code> أو <code>Rust</code> أو <code>JavaScript</code> أو <code>Ruby</code>، فإن نجح الطلب أعطيت <code>200</code>، وإن أنشأت شيئًا أعطيت <code>201</code>. وقبل هذه الرموز كان العملاء يخمّنون نتيجة الطلب من محتوى الردّ، فكثر التباين والنقص.</p>
<h2 id="الخمس-عائلات">الخمس عائلات</h2>
<p>رموز الحالة أرقام من ثلاثة أرقام، ورقمها الأول يحدّد عائلتها: <code>1</code> معلوماتي، و<code>2</code> نجاح، و<code>3</code> إعادة توجيه، و<code>4</code> خطأ من العميل، و<code>5</code> خطأ من الخادم.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/http--status-codes--families.jpg" alt="عائلات رموز الحالة الخمس كما عرضها المؤلف"></p>
<h2 id="1xx-معلومات">1xx: معلومات</h2>
<p>يرسلها الخادم ليقول إنه استلم الرؤوس وللعميل أن يكمل إرسال الجسم. تُستعمل في الرفع الكبير مثلًا: يرسل العميل الرؤوس أولًا، فإن قبلها الخادم أرسل <code>100 Continue</code> فيكمل العميل بقية الجسم. ومنها رمز تبديل البروتوكول، حين ينتقل الطرفان من <code>HTTP</code> إلى <code>WebSocket</code> كما طلب العميل. وهذه ليست الرموز التي تراها كل يوم.</p>
<h2 id="2xx-نجاح">2xx: نجاح</h2>
<p><code>200 OK</code> أكثرها شيوعًا: الطلب نجح والخادم يعيد المورد المطلوب أو ينفّذ الفعل المطلوب، مثل طلب <code>GET</code> ناجح. و<code>201 Created</code> يعني أن الطلب نُفّذ ونتج عنه مورد جديد، مثل <code>POST</code> أو إرسال نموذج. و<code>204 No Content</code> يعني نجاحًا بلا محتوى، كما رأينا في ردّ طلب <code>OPTIONS</code>، ويُستعمل أيضًا في <code>DELETE</code>: حُذف المورد ولا شيء يُعاد.</p>
<h2 id="3xx-إعادة-توجيه">3xx: إعادة توجيه</h2>
<p><code>301 Moved Permanently</code> يعني أن المورد انتقل انتقالًا دائمًا إلى عنوان جديد، وأن الطلبات القادمة يجب أن تستعمل العنوان الجديد. مثاله أن يكون لديك مسار باسم المستخدم ثم تقرّر نقله إلى مسار الشخص، فتحافظ على توافق ما مضى بإضافة <code>301</code> من المسار القديم إلى الجديد فلا تنكسر التطبيقات القديمة. و<code>302 Found</code> إعادة توجيه مؤقتة: المورد موجود مؤقتًا في عنوان آخر، وعلى العميل أن يستعمل العنوان الأصلي في الطلبات القادمة، مثل حملة توجّه مسارًا إلى مسار آخر لساعات ثم تُلغى. و<code>304 Not Modified</code> يعني أن المورد لم يتغيّر منذ آخر طلب، ويُستعمل غالبًا مع <code>GET</code> الشرطي و<code>ETag</code> ليستعمل العميل نسخته المخزّنة بدل تنزيل الردّ من جديد.</p>
<h2 id="4xx-خطأ-من-العميل">4xx: خطأ من العميل</h2>
<p>هذه أكثر ما ستتعامل معه كمهندس خلفية، لأن سببها سلوك من العميل. <code>400 Bad Request</code> حين يرسل العميل بيانات غير صالحة أو غير منطقية: تتوقع رقمًا فيرسل مصفوفة أو نصًا، وتتوقع بريدًا فيرسل رقم هاتف. و<code>401 Unauthorized</code> حين يحتاج الطلب مصادقة ولم يقدّم العميل بيانات اعتماد صالحة أو لم يصادق أصلًا، مثل رمز <code>JWT</code> منتهٍ أو غائب. و<code>403 Forbidden</code> حين يفهم الخادم الطلب ويرفض التصريح به، حتى لو كان العميل مصادقًا: مستخدم يحاول حذف مورد مستخدم آخر. و<code>404 Not Found</code> حين يكون المورد غير متاح، لأن العنوان خطأ أو لأن المورد حُذف. و<code>405 Method Not Allowed</code> حين تُستعمل طريقة غير مسموحة لموردٍ لا يقبل إلا غيرها، وهذا يقع كثيرًا بسبب خطأ كتابة: <code>PATCH</code> مكان <code>PUT</code>، أو <code>PUT</code> مكان <code>POST</code>. و<code>409 Conflict</code> حين يتعارض الطلب مع حالة قائمة، مثل إنشاء مجلد باسم موجود أصلًا والشرط أن الأسماء فريدة. و<code>429 Too Many Requests</code> حين يتجاوز العميل حدّ المعدّل، كأن يكون الخادم مضبوطًا على ستين طلبًا في الثانية للعميل الواحد.</p>
<pre><code class="language-http"><span class="hljs-meta">HTTP/1.1</span> <span class="hljs-number">400</span> Bad Request
<span class="hljs-attribute">Content-Type</span><span class="hljs-punctuation">: </span>application/json

<span class="language-smalltalk">{ <span class="hljs-comment">&quot;message&quot;</span>: <span class="hljs-comment">&quot;Bad request: missing required data&quot;</span> }
</span></code></pre>
<pre><code class="language-http"><span class="hljs-meta">HTTP/1.1</span> <span class="hljs-number">409</span> Conflict
<span class="hljs-attribute">Content-Type</span><span class="hljs-punctuation">: </span>application/json

<span class="language-json"><span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;message&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Resource already exists&quot;</span> <span class="hljs-punctuation">}</span>
</span></code></pre>
<h2 id="5xx-خطأ-من-الخادم">5xx: خطأ من الخادم</h2>
<p><code>500 Internal Server Error</code> أشهرها، ويُستعمل في الحالات غير المتوقعة: عملية انكسرت أو استثناء لم يُعالج. وبدل أن يترك الخادم الطلب معلّقًا أو يعيد ردًّا فارغًا، يردّ <code>500</code> ليعرف العميل أن الخلل في الخادم. و<code>501 Not Implemented</code> حين لا يدعم الخادم الطريقة أو الوظيفة المطلوبة لكنه ينوي دعمها. و<code>502 Bad Gateway</code> تراه عادةً في الوسائط: حين يعمل خادم وكيل أو موازن حمل، ويعيد الخادم الأعلى منه ردًّا غير صالح. و<code>503 Service Unavailable</code> حين تكون الخدمة معطّلة أو غير قادرة مؤقتًا على معالجة الطلب، بسبب ضغطٍ أو صيانة، وعلى العميل أن يعيد المحاولة لاحقًا. و<code>504 Gateway Timeout</code> يشبه <code>502</code> لكنه يعني أن الخادم الأعلى لم يردّ في المهلة المحددة، كأن ينتظر <code>nginx</code> ردًّا من الخادم الذي يقف أمامه فلا يجده.</p>
<pre><code class="language-http"><span class="hljs-meta">HTTP/1.1</span> <span class="hljs-number">503</span> Service Unavailable
<span class="hljs-attribute">Content-Type</span><span class="hljs-punctuation">: </span>application/json

<span class="language-smalltalk">{ <span class="hljs-comment">&quot;message&quot;</span>: <span class="hljs-comment">&quot;Service unavailable, please try again later&quot;</span> }
</span></code></pre>
<p>ويطمئن المؤلف: هذه هي الرموز التي تحتاجها لتغطية خمسة وتسعين في المائة من الحالات. ثم يعرض تجربة يطلق فيها طلبات متعددة من واجهة أمامية إلى خادم يردّ برموز مختلفة، فيمرّ على <code>200</code> ثم <code>201</code> ثم <code>400</code> و<code>401</code> و<code>403</code> و<code>404</code> و<code>409</code> ثم <code>500</code> و<code>503</code>، وكل طلب منها يُسبق بطلب <code>OPTIONS</code> لأنها طلبات عبر الأصول، ويُظهر أن ردّ <code>500</code> لا يفصح للعميل بتفاصيل أكثر لأسباب أمنية.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=a3C1DMswClQ&amp;t=2331s">الفيديو على يوتيوب</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP">رموز حالة HTTP، MDN</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9110.html">المواصفة الدلالية لـ HTTP، RFC 9110</a></li>
</ul>
`,t={book:e,chapter:o,chapterTitle:c,slug:s,title:d,headings:a,html:n};export{e as book,o as chapter,c as chapterTitle,t as default,a as headings,n as html,s as slug,d as title};
