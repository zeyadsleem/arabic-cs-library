const o="kinney",e="openclaw",t="OpenClaw: مساعدك الذكي الشخصي",n="syncing-cookies-to-a-remote-gateway",s="مزامنة كوكيز متصفحك مع Gateway بعيد",c=[{depth:2,id:"why-is-the-remote-browser-empty-لماذا-المتصفح-البعيد-فارغ",text:"Why Is the Remote Browser Empty? (لماذا المتصفح البعيد فارغ؟)"},{depth:2,id:"choosing-an-approach-اختيار-النهج",text:"Choosing an Approach (اختيار النهج)"},{depth:2,id:"know-what-youre-handing-over-اعرف-ما-الذي-تسلمه",text:"Know What You’re Handing Over (اعرف ما الذي تسلّمه)"},{depth:2,id:"before-you-start-قبل-أن-تبدأ",text:"Before You Start (قبل أن تبدأ)"},{depth:2,id:"step-1-see-whats-in-your-browser-الخطوة-1-انظر-ما-في-متصفحك",text:"Step 1: See What’s in Your Browser (الخطوة 1: انظر ما في متصفحك)"},{depth:2,id:"step-2-choose-your-domains-الخطوة-2-اختر-نطاقاتك",text:"Step 2: Choose Your Domains (الخطوة 2: اختر نطاقاتك)"},{depth:2,id:"step-3-sync-الخطوة-3-زامن",text:"Step 3: Sync (الخطوة 3: زامن)"},{depth:2,id:"step-4-check-that-it-worked-الخطوة-4-تحقق-من-نجاحها",text:"Step 4: Check That It Worked (الخطوة 4: تحقّق من نجاحها)"},{depth:2,id:"step-5-tell-the-agent-to-use-it-الخطوة-5-اطلب-من-الوكيل-استخدامه",text:"Step 5: Tell the Agent to Use It (الخطوة 5: اطلب من الوكيل استخدامه)"},{depth:2,id:"step-6-keep-the-cookies-fresh-الخطوة-6-أبق-ملفات-تعريف-الارتباط-حديثة",text:"Step 6: Keep the Cookies Fresh (الخطوة 6: أبقِ ملفات تعريف الارتباط حديثة)"},{depth:2,id:"limits-الحدود",text:"Limits (الحدود)"},{depth:2,id:"troubleshooting-استكشاف-الأخطاء-وإصلاحها",text:"Troubleshooting (استكشاف الأخطاء وإصلاحها)"},{depth:2,id:"cleaning-up-التنظيف",text:"Cleaning Up (التنظيف)"}],d=`<p>حين يعمل Gateway لديك على جهاز آخر، يعمل متصفحه على ذلك الجهاز أيضًا. وذلك المتصفح نسخة Chrome جديدة بلا أي تسجيل دخول، فبمجرد أن يحتاج وكيلك إلى شيء خلف تسجيل الدخول (إشعارات GitHub لديك، أو لوحة تحكم، أو أداة داخلية)، يصطدم بجدار.</p>
<p>لديك بضع طرق لتجاوز ذلك. يتناول هذا الدرس واحدة منها: <strong>cookie sync (مزامنة الكوكيز)</strong>، وهي تنسخ كوكيز تسجيل الدخول للمواقع التي تختارها من Chrome على جهاز Mac لديك إلى ملف تعريف متصفح على Gateway البعيد، وتبقيها محدّثة.</p>
<blockquote>
<p><strong>هذا يضع جلساتك المسجّلة في يد وكيلك</strong></p>
<p>ملف تعريف يحتوي كوكيزك يستطيع أن يتصرف بوصفه أنت على تلك المواقع، ويستطيع وكيل استخدامه دون إشراف، بلا أحد أمام المكتب يوافق على أي شيء. اقرأ قسم الأمان قبل تشغيل أي شيء هنا، وزامن أقل عدد ممكن من المواقع.</p>
</blockquote>
<h2 id="why-is-the-remote-browser-empty-لماذا-المتصفح-البعيد-فارغ"><bdi>Why Is the Remote Browser Empty? </bdi>(لماذا المتصفح البعيد فارغ؟)</h2>
<p>يشغّل OpenClaw متصفحًا عبر <strong>ملف تعريف</strong> مسمّى. وهناك ثلاثة ملفات تعريف مدمجة، وأيّها تستخدم هو ما يحدد كوكيز مَن تكون بحوزة الوكيل.</p>
<table>
<thead>
<tr>
<th>ملف التعريف</th>
<th>ما هو</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>openclaw</code></td>
<td>الافتراضي. Chrome مخصّص بدليل بيانات خاص به، معزول، وبلا أي تسجيل دخول.</td>
</tr>
<tr>
<td><code>user</code></td>
<td>يتصل بنسخة Chrome الحقيقية لديك المسجّلة دخولها. ويحتاج إلى شخص أمام الحاسوب ليوافق عليه.</td>
</tr>
<tr>
<td><code>chrome</code></td>
<td>يشغّل متصفحًا مفتوحًا لديك بالفعل، عبر إضافة Chrome.</td>
</tr>
</tbody>
</table>
<p>يمكنك أيضًا إنشاء ملفات تعريف مسمّاة خاصة بك. والفكرة وراء مزامنة cookies هي أن تنشئ واحدًا، وتضع فيه cookies التي تحتاجها مهمة ما فقط، وتوجّه الوكيل إليه بدلًا من متصفحك كله.</p>
<h2 id="choosing-an-approach-اختيار-النهج"><bdi>Choosing an Approach </bdi>(اختيار النهج)</h2>
<p>هناك أربعة خيارات، وهي توازن بين السهولة والتعرّض.</p>
<table>
<thead>
<tr>
<th><strong>approach (النهج)</strong></th>
<th>كيف يعمل</th>
<th>يفيد في</th>
<th>احترس من</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>ألّا تسجّل الدخول</strong></td>
<td>يستخدم الوكيل ملف التعريف المعزول <code>openclaw</code> والصفحات العامة فقط</td>
<td>البحث والمراقبة وأي شيء عام</td>
<td>يصطدم بجدران تسجيل الدخول</td>
</tr>
<tr>
<td><strong>حساب تجريبي</strong></td>
<td>سجّل الدخول إلى حساب مؤقت أو منخفض الصلاحيات داخل المتصفح البعيد</td>
<td>الاختبار والعروض التوضيحية</td>
<td>جهد الإعداد؛ إذ عليك تسجيل الدخول على الجهاز البعيد</td>
</tr>
<tr>
<td><strong>مزامنة cookies</strong> (هذا الدرس)</td>
<td>يفكّ جهاز Mac لديك تشفير cookies لنطاقات مسمّاة ويدفعها إلى Gateway</td>
<td>حساب حقيقي على بضعة مواقع محددة، مع بقاء Gateway بعيدًا</td>
<td>صار ملف التعريف البعيد يحمل جلسات حقيقية</td>
</tr>
<tr>
<td><strong>تشغيل متصفح جهاز Mac نفسه</strong></td>
<td>يصبح جهاز Mac <a href="https://stevekinney.com/courses/openclaw/connecting-a-remote-node">عقدة مقترنة</a>، ويتصفح الوكيل عبرها</td>
<td>المواقع التي ترفض cookies المنسوخة؛ ولا تغادر أي كوكيز جهاز Mac</td>
<td>يجب أن يكون جهاز Mac متصلًا؛ ويحتاج ملف التعريف <code>user</code> إلى موافقة إنسان</td>
</tr>
</tbody>
</table>
<p>اختر أول خيار ينجح. وكل خطوة إلى الأسفل تسلّم المزيد.</p>
<p>هناك أداة ثانية قد تصادفها، <code>import-profile</code>. إنها نظير مزامنة cookies الذي يعمل مرة واحدة وعلى الجهاز نفسه، ولا تُستخدم إلا عندما يكون Gateway والمتصفح على <strong>جهاز Mac نفسه</strong>. وأيّهما تستخدم يعتمد على مكان تشغيل Gateway:</p>
<table>
<thead>
<tr>
<th></th>
<th><code>import-profile</code></th>
<th><code>cookie-sync</code></th>
</tr>
</thead>
<tbody>
<tr>
<td>Gateway</td>
<td>محلي، على جهاز Mac نفسه</td>
<td>بعيد</td>
</tr>
<tr>
<td>ما تفعله</td>
<td>تنسخ cookies مرة واحدة</td>
<td>تدفع cookies عبر اتصال Gateway، مرة واحدة أو باستمرار</td>
</tr>
<tr>
<td>مرشّح النطاقات</td>
<td>اختياري</td>
<td><strong>مطلوب.</strong> قائمة السماح الفارغة لا تزامن شيئًا</td>
</tr>
<tr>
<td>مَن يقرأ Chrome</td>
<td>عملية Gateway</td>
<td>أداة <code>openclaw</code> الطرفية على جهاز Mac لديك</td>
</tr>
</tbody>
</table>
<p>بما أن Gateway لديك بعيد، فأداة <code>cookie-sync</code> هي ما تريده.</p>
<h2 id="know-what-youre-handing-over-اعرف-ما-الذي-تسلمه"><bdi>Know What You’re Handing Over </bdi>(اعرف ما الذي تسلّمه)</h2>
<p>قبل أن تزامن أي شيء، كن على بيّنة مما يحدث للكوكيز.</p>
<ul>
<li><strong>cookies فقط.</strong> كلمات المرور لا تغادر متصفحك أبدًا. كما لا يُنسخ التخزين المحلي ولا IndexedDB.</li>
<li><strong>فقط النطاقات التي تسمّيها.</strong> <code>--domains</code> مطلوب، وقائمة فارغة لا تزامن شيئًا. وكل شيء آخر في متصفحك يبقى كما هو.</li>
<li><strong>تُفكّ شفرتها على جهاز Mac لديك، وتُرسل عبر اتصال Gateway المشفّر.</strong> يشفّر Chrome كوكيزه، وجهاز Mac لديك وحده يستطيع فكّ تشفيرها. لذلك يطلب macOS موافقة من Keychain أو Touch ID. ولا تُكتب قيم cookies في السجلات.</li>
<li><strong>وبمجرد وصولها، تصبح في ملف تعريف يستطيع وكيل استخدامه بنفسه.</strong> هذا هو الجزء المهم. فكوكي الجلسة هو تسجيل دخول. ومن يحمله، إنسانًا كان أو وكيلًا، يكون مسجّلًا للدخول دون كلمة مرور أو طلب مصادقة ثنائية.</li>
</ul>
<p>وتترتب على ذلك بضع قواعد:</p>
<ol>
<li><strong>استخدم حسابًا مخصّصًا أو منخفض الصلاحيات</strong> حيث تستطيع، لا حسابك الرئيسي.</li>
<li><strong>زامن أضيق قائمة نطاقات تفي بالغرض.</strong> مزامنة <code>github.com</code> قرار واحد. أما مزامنة جلسة تصفحك بأكملها فقرار مختلف.</li>
<li><strong>لا تجعل ملف التعريف المزامن هو الافتراضي.</strong> سمّه صراحةً عندما تحتاج إليه مهمة، كي تظل كل مهمة تصفح أخرى تستخدم ملف التعريف الفارغ <code>openclaw</code>.</li>
<li><strong>ضيِّق أدوات المتصفح لدى الوكيل</strong> للمهام التي تستخدمه، بالطريقة نفسها التي تضيّقها مع أي جلسة مسجّلة الدخول.</li>
<li><strong>تعامل مع الصفحة على أنها غير موثوقة.</strong> فقد تحتوي الصفحة المسجّلة الدخول، مع ذلك، نصًا يحاول أن يوجّه وكيلك، والآن باتت بيانات اعتمادك بحوزة الوكيل.</li>
</ol>
<h2 id="before-you-start-قبل-أن-تبدأ"><bdi>Before You Start </bdi>(قبل أن تبدأ)</h2>
<p>ستحتاج إلى:</p>
<ul>
<li><strong>جهاز Mac عليه Chrome</strong> (أو متصفح آخر من عائلة Chrome) مسجّل الدخول إلى المواقع التي تريدها. مزامنة cookies مخصّصة لـ macOS فقط.</li>
<li><strong>أداة <code>openclaw</code> الطرفية على ذلك الجهاز.</strong> يضعها المثبِّت من <a href="https://stevekinney.com/courses/openclaw/installation">درس التثبيت</a> في <code>~/.openclaw/bin/openclaw</code>. تأكد أن ذلك المجلد على <code>PATH</code> لديك، ثم تحقق منها: <code><span class="line"><span style="color:#C5E478;font-style:italic">command</span><span style="color:#82AAFF"> -v</span><span style="color:#ECC48D"> openclaw</span></span>
<span class="line"><span style="color:#82AAFF;font-style:italic">openclaw</span><span style="color:#82AAFF"> --version</span></span></code></li>
<li><strong>Gateway بعيد يمكن الوصول إليه،</strong> مثل ذلك الموجود في <a href="https://stevekinney.com/courses/openclaw/connecting-securely-with-tailscale">دروس Tailscale</a>، مع قدرة جهاز Mac لديك على الاتصال به.</li>
<li><strong>متصفح على Gateway.</strong> هذا هو ما يوقع الناس في الحرج على <a href="https://railway.com/?referralCode=kinney">Railway</a>. فصورة القالب لا تتضمن Chromium، وتأتي مع تعطيل التحكم بالمتصفح. لاستخدام متصفح هناك، عليك التبديل إلى نسخة الصورة الخاصة بالمتصفح في القالب وتمكين التحكم بالمتصفح، وينبغي أن تفعل ذلك عن قصد. وتغطي ملاحظات الأمان في القالب ذلك.</li>
</ul>
<blockquote>
<p><strong>وضع Gateway هو ما يحدد الأداة التي تحصل عليها</strong></p>
<p>إذا كان خيار مزامنة cookies في تطبيق macOS باهتًا، فذلك يعني أن التطبيق يخبرك بأنه متصل بـ Gateway <strong>محلي</strong>. فمزامنة cookies موجودة في الوضع البعيد فقط، ولن يغيّر تثبيت أداة طرفية ذلك.</p>
</blockquote>
<h2 id="step-1-see-whats-in-your-browser-الخطوة-1-انظر-ما-في-متصفحك"><bdi>Step 1: See What’s in Your Browser </bdi>(الخطوة 1: انظر ما في متصفحك)</h2>
<p>اعرض ملفات تعريف Chrome على جهاز Mac لديك:</p>
<pre><code class="language-bash">openclaw browser system-profiles
</code></pre>
<p>سترى أسماء مثل <code>Default</code> و<code>Profile 1</code>. اختر الذي سجّل الدخول إلى المواقع التي تريدها.</p>
<p>كن حذرًا مع العلم <code>hasCookies: true</code>. فهو يعني أن OpenClaw وجد الملف، لا أنه قادر على قراءته.</p>
<h2 id="step-2-choose-your-domains-الخطوة-2-اختر-نطاقاتك"><bdi>Step 2: Choose Your Domains </bdi>(الخطوة 2: اختر نطاقاتك)</h2>
<p>حدّد المواقع التي يحتاجها الوكيل واكتبها. فـ cookies تنتمي إلى مضيفات محددة، لذا قد يستخدم الموقع أكثر من مضيف. وقد يشمل تسجيل الدخول على GitHub كلاً من <code>github.com</code> و<code>gist.github.com</code>.</p>
<p>ابدأ بموقع واحد. ويمكنك دائمًا إضافة المزيد.</p>
<h2 id="step-3-sync-الخطوة-3-زامن"><bdi>Step 3: Sync </bdi>(الخطوة 3: زامن)</h2>
<p>شغّل المزامنة من جهاز Mac لديك، موجّهة إلى Gateway البعيد، مع تسمية ملف تعريف لإنشائه أو تحديثه:</p>
<pre><code class="language-bash">openclaw browser --url wss://openclaw.&lt;your-tailnet&gt;.ts.net cookie-sync \\
  --domains github.com --into work
</code></pre>
<p>إليك معنى كل جزء:</p>
<ul>
<li><strong><code>--url</code></strong> يوجّه الأمر إلى Gateway البعيد بدلًا من المحلي.</li>
<li><strong><code>--domains</code></strong> هو قائمة السماح. افصل بين عدة نطاقات بفواصل.</li>
<li><strong><code>--into work</code></strong> هو اسم ملف التعريف على Gateway الذي تُدفع إليه cookies. اختر اسمًا يوضّح الغرض من ملف التعريف.</li>
</ul>
<p>تتصل الأداة الطرفية بـ Gateway بوصفها عميلًا، لذا توقّع متطلبات الرمز المميز واقتران الجهاز المعتادة. وقد تحتاج إلى الموافقة عليها من Gateway باستخدام <code>openclaw devices list</code> و<code>openclaw devices approve</code>.</p>
<p>سيطلب macOS موافقة من Keychain أو Touch ID. ذلك الطلب هو ما يسمح للأداة الطرفية بفكّ تشفير كوكيز Chrome، لذا وافق عندما يكون الأمر أمرك أنت.</p>
<p>عندما ينتهي، سترى ملخصًا. إليك ملخصًا من تشغيل جرى على جهاز Mac، وهو يزامن GitHub:</p>
<pre><code>cookie sync chrome/Default -&gt; imported-4 via configured/default:
total=2898 pushed=16 skipped=2882 failed=0
domains=.github.com,gist.github.com,github.com
</code></pre>
<p>وإليك كيف تقرأه:</p>
<ul>
<li><strong><code>total</code></strong> هو كل كوكي في ملف تعريف Chrome ذلك.</li>
<li><strong><code>pushed</code></strong> هو عدد cookies التي طابقت نطاقاتك وأُرسلت.</li>
<li><strong><code>skipped</code></strong> هو كل ما لم يطابق. وذلك هو معظمها، وهو ما تريده.</li>
<li><strong><code>failed</code></strong> ينبغي أن يكون <code>0</code>.</li>
</ul>
<p>إذا كان <code>pushed</code> يساوي <code>0</code>، فلم يطابق أي من نطاقاتك. تحقق من الإملاء، وجرّب النطاق المجرّد.</p>
<h2 id="step-4-check-that-it-worked-الخطوة-4-تحقق-من-نجاحها"><bdi>Step 4: Check That It Worked </bdi>(الخطوة 4: تحقّق من نجاحها)</h2>
<p>عدد cookies المدفوعة ليس دليلًا على أن شيئًا وصل إلى القرص بعد. فبينما يعمل Chrome البعيد، تعيش cookies الجديدة في ذاكرته، وقد يبدو ملف cookies معقولًا دون أن يحمل شيئًا. فقاعدة بيانات cookies لملف تعريف جديد فارغ تبلغ نحو 20 KB، وحفنة من cookies لا تغيّر ذلك، لذا لا يخبرك حجم الملف بشيء.</p>
<p>الاختبار المهم هو ما إذا كان الوكيل يستطيع استخدامها. اطلب منه فتح صفحة لا تظهر إلا عندما تكون مسجّل الدخول، باستخدام ملف التعريف الذي سمّيته، وأن يصف ما يراه. لا تطلب منه أبدًا تسجيل الدخول:</p>
<blockquote>
<p>باستخدام ملف تعريف المتصفح <code>work</code>، افتح <a href="https://github.com/notifications">https://github.com/notifications</a> وأخبرني بما في الصفحة. لا تسجّل الدخول ولا تغيّر أي شيء. وإذا رأيت نموذج تسجيل دخول بدلًا من ذلك، فقل ذلك وتوقف.</p>
</blockquote>
<p>ظهور نموذج تسجيل الدخول يعني أن cookies لم تنجح. ومن الأسباب الشائعة نطاق لا يطابق، أو جلسة انتهت بالفعل، أو موقع يربط جلساته بالجهاز.</p>
<p>إذا أردت عدّ cookies مباشرةً، فأوقف متصفح ملف التعريف كي يفرّغ محتواه إلى القرص، ثم انسخ قاعدة بيانات <code>Cookies</code> الخاصة به إلى مكان ما واعدّ الصفوف:</p>
<pre><code class="language-bash">openclaw browser --browser-profile work stop
</code></pre>
<p>على مضيف Gateway، يُظهر <code>openclaw browser status</code> دليل بيانات ملف تعريف يعمل.</p>
<h2 id="step-5-tell-the-agent-to-use-it-الخطوة-5-اطلب-من-الوكيل-استخدامه"><bdi>Step 5: Tell the Agent to Use It </bdi>(الخطوة 5: اطلب من الوكيل استخدامه)</h2>
<p>استيراد cookies لا يجعل ملف التعريف الجديد هو متصفح الوكيل. فإذا لم يُضبط <code>browser.defaultProfile</code>، فسيظل الافتراضي هو <code>openclaw</code>، الفارغ. تلك هي الحالة الآمنة، فاتركها على ما هي.</p>
<p>سمّ ملف التعريف حيث تحتاجه:</p>
<pre><code class="language-bash">openclaw browser --browser-profile work snapshot
</code></pre>
<p>وفي المطالبات والأتمتة، قل ذلك صراحةً: «باستخدام ملف تعريف المتصفح <code>work</code>، …». وبهذه الطريقة، لا يمكن لمهمة لا تحتاج تسجيل دخول أن تحصل عليه عن غير قصد.</p>
<h2 id="step-6-keep-the-cookies-fresh-الخطوة-6-أبق-ملفات-تعريف-الارتباط-حديثة"><bdi>Step 6: Keep the Cookies Fresh </bdi>(الخطوة 6: أبقِ ملفات تعريف الارتباط حديثة)</h2>
<p>تنتهي الجلسات، وتُبدّل المواقع cookies. فالمزامنة الواحدة لقطة لحظية. لإبقاء ملف التعريف البعيد مسجّل الدخول، أضف <code>--watch</code>:</p>
<pre><code class="language-bash">openclaw browser --url wss://openclaw.&lt;your-tailnet&gt;.ts.net cookie-sync \\
  --domains github.com --into work --watch
</code></pre>
<p>يبقى ذلك الأمر قيد التشغيل ويدفع التحديثات كلما تغيّرت كوكيز جهاز Mac لديك. وهناك أمور قليلة ينبغي التخطيط لها:</p>
<ul>
<li><strong>يعمل على جهاز Mac لديك.</strong> يجب أن يظل الأمر حيًّا، لذا شغّله في مكان دائم، مثل جلسة <code>tmux</code> أو عنصر تسجيل دخول.</li>
<li><strong>لا شيء يُزامن بينما جهاز Mac نائم أو غير متصل.</strong> فملف التعريف البعيد يحتفظ فقط بآخر ما تلقاه.</li>
<li><strong>تطبيق macOS يستطيع فعل ذلك نيابة عنك.</strong> في الوضع البعيد، يضم التطبيق مفتاح تبديل لمزامنة cookies يشرف على الأمر <code>--watch</code> نفسه تجاه Gateway المتصل. وهو معطّل افتراضيًا. تجده تحت <strong>لوحة التحكم ← الإعدادات ← هذا الجهاز ← المتصفح</strong>، حيث يمكنك أيضًا تعديل قائمة النطاقات وملف التعريف الهدف.</li>
</ul>
<h2 id="limits-الحدود"><bdi>Limits </bdi>(الحدود)</h2>
<ul>
<li><strong>cookies فقط.</strong> إذا كان موقع يحتفظ بتسجيل الدخول في التخزين المحلي أو IndexedDB، فلن تسجّلك مزامنة cookies للدخول.</li>
<li><strong>macOS ومتصفحات عائلة Chrome فقط.</strong></li>
<li><strong>بعض الجلسات لن تنتقل.</strong> فبعض جلسات Google تستخدم بيانات اعتماد مرتبطة بالجهاز تظل مقيدة بجهاز Mac الذي بدأت عليه، لذا قد تطلب منك تسجيل الدخول مجددًا حتى بعد مزامنة نظيفة. وقد ترفض مواقع أخرى جلسة تظهر فجأة من مكان مختلف. والإصلاح الموثّق للمواقع العنيدة ليس إعادة المحاولة، بل تشغيل المتصفح على جهاز Mac لديك نفسه عبر وكيل العقدة، وهو الخيار الرابع في الجدول أعلاه.</li>
<li><strong>إنها نسخة.</strong> تسجيل الخروج على جهاز Mac لديك لا يعني بالضرورة تسجيل الخروج من النسخة الموجودة على Gateway.</li>
</ul>
<h2 id="troubleshooting-استكشاف-الأخطاء-وإصلاحها"><bdi>Troubleshooting </bdi>(استكشاف الأخطاء وإصلاحها)</h2>
<table>
<thead>
<tr>
<th>العرَض</th>
<th>ما الذي يحدث</th>
</tr>
</thead>
<tbody>
<tr>
<td>خطأ بشأن قائمة سماح مفقودة أو فارغة</td>
<td><code>--domains</code> مطلوب. فالقائمة الفارغة خطأ صريح ولا تزامن شيئًا.</td>
</tr>
<tr>
<td><code>pushed=0</code></td>
<td>لم يطابق شيء. تحقق من إملاء النطاق، وتأكد أن ملف تعريف Chrome ذلك مسجّل الدخول فعليًا إلى الموقع.</td>
</tr>
<tr>
<td>مفتاح مزامنة cookies باهت في التطبيق</td>
<td>التطبيق متصل بـ Gateway محلي. فمزامنة cookies موجودة في الوضع البعيد فقط.</td>
</tr>
<tr>
<td><code>command -v openclaw</code> لا يطبع شيئًا</td>
<td><code>~/.openclaw/bin</code> ليس على <code>PATH</code> لديك. أضفه، أو استدعِ <code>~/.openclaw/bin/openclaw</code> مباشرةً.</td>
</tr>
<tr>
<td><code>Profile &quot;…&quot; not found. Available profiles: …</code></td>
<td>أُنشئ ملف التعريف للتو ولم تُعد خدمة المتصفح تحميلها بعد. انتظر نحو عشر ثوانٍ ثم تحقق بـ <code>openclaw browser profiles</code>.</td>
</tr>
<tr>
<td><code>unable to open database file</code></td>
<td>خطأ صلاحيات، وليس تلفًا. إنه الفشل الذي تصطدم به <code>import-profile</code> عندما لا يستطيع Gateway قراءة كوكيز Chrome. وتتجنبه <code>cookie-sync</code> لأن طرفيتك هي التي تقرأ.</td>
</tr>
<tr>
<td>يرى الوكيل صفحة تسجيل دخول رغم ذلك</td>
<td>انتهت صلاحية cookies، أو لم تطابق، أو أن الموقع يرفض الجلسات المنسوخة. زامن مرة أخرى، ثم جرّب تشغيل متصفح جهاز Mac بدلًا من ذلك.</td>
</tr>
<tr>
<td>أدوات المتصفح لا تعمل إطلاقًا على Gateway</td>
<td>التحكم بالمتصفح معطّل على الأرجح، أو أن الصورة لا تحتوي Chromium. راجع ملاحظة Railway أعلاه.</td>
</tr>
</tbody>
</table>
<blockquote>
<p><strong>لا تمنح Gateway وصولًا كاملًا إلى القرص كي تعمل <code>import-profile</code></strong></p>
<p>الأمر مغري، لأنه يجعل استيرادًا فاشلًا يبدأ بالعمل. لكن المنح مرتبط بمسار ملف ذي إصدار يتغير عند الترقية التالية لـ Node، وينطبق على كل سكربت يشغّله أي شخص تحت ذلك المفسّر. أما <code>cookie-sync</code>، المقيّدة بقائمة نطاقات، فتحل المشكلة نفسها ببصمة أصغر بكثير.</p>
</blockquote>
<h2 id="cleaning-up-التنظيف"><bdi>Cleaning Up </bdi>(التنظيف)</h2>
<p>عندما تنتهي من ملف تعريف مزامن، فاحذفه على النحو الصحيح:</p>
<ol>
<li><strong>أوقف المراقب</strong> إذا كنت قد شغّلت واحدًا.</li>
<li><strong>احذف ملف التعريف</strong> على Gateway: <code><span class="line"><span style="color:#82AAFF;font-style:italic">openclaw</span><span style="color:#ECC48D"> browser</span><span style="color:#82AAFF"> --browser-profile</span><span style="color:#ECC48D"> work</span><span style="color:#ECC48D"> stop</span></span>
<span class="line"><span style="color:#82AAFF;font-style:italic">openclaw</span><span style="color:#ECC48D"> browser</span><span style="color:#ECC48D"> delete-profile</span><span style="color:#82AAFF"> --name</span><span style="color:#ECC48D"> work</span></span></code> ومن المتوقع ظهور رسالة تفيد بعدم تأكيد إزالة بيانات المستخدم لملف تعريف لم يُشغّل قط، فلا تقلق بشأنها.</li>
<li><strong>سجّل الخروج من جلسات الموقع الأخرى.</strong> فحذف ملف التعريف يزيل cookies من Gateway، لكنه لا ينهي الجلسة من جهة الموقع. استخدم إعدادات الأمان في الموقع لتسجيل الخروج من الجلسات الأخرى أو إلغاء الوصول.</li>
</ol>
<p>إذا كنت تفضّل حظر مسار الاستيراد لمرة واحدة بالكامل، فاضبط <code>browser.allowSystemProfileImport</code> على <code>false</code>. فيعطّل ذلك <code>import-profile</code> لكل من الأداة الطرفية والاستيرادات التي يطلقها الوكيل.</p>
<p>في واجهة التحكم، ذلك المفتاح هو مفتاح السماح باستيراد ملف التعريف النظامي تحت <strong>الإعدادات ← البنية التحتية ← المتصفح</strong>. وهو مفعّل افتراضيًا.</p>
<p><img src="/arabic-cs-library/images/kinney/15b3a045bd961457.webp" alt="صفحة المتصفح ضمن البنية التحتية في إعدادات OpenClaw، مع تشغيل مفتاح السماح باستيراد ملف التعريف النظامي فوق مفتاحي تمكين المتصفح وتمكين تقييم المتصفح"></p>
<blockquote>
<p><strong>الإصدارات والتحديثات</strong></p>
<p>يتبع هذا الدرس وثائق OpenClaw للإصدار <code>2026.9.8</code>. والمخرجات النموذجية مأخوذة من تشغيل واحد لـ <code>cookie-sync</code> على جهاز Mac، ولم يُجرَّب التدفق الكامل من طرف إلى طرف مقابل Gateway بعيد. تحقّق من <code>openclaw browser --help</code> في نسختك لمعرفة العلامات الدقيقة.</p>
</blockquote>
`,r={book:o,chapter:e,chapterTitle:t,slug:n,title:s,headings:c,html:d};export{o as book,e as chapter,t as chapterTitle,r as default,c as headings,d as html,n as slug,s as title};
