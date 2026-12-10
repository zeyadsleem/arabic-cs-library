const e="backend-first-principles",t="security",n="أمن الخلفية: ما تحتاج معرفته كله",s="injection",a="حين يصير المدخل شيفرة: الحقن",i=[{depth:2,id:"two-languages-in-one-application-لغتان-في-تطبيق-واحد",text:"Two languages in one application (لغتان في تطبيق واحد)"},{depth:2,id:"how-the-query-gets-hijacked-كيف-يسرق-الاستعلام",text:"How the query gets hijacked (كيف يُسرق الاستعلام)"},{depth:2,id:"the-fix-keep-data-apart-from-code-الحل-افصل-البيانات-عن-الشيفرة",text:"The fix: keep data apart from code (الحل: افصل البيانات عن الشيفرة)"},{depth:2,id:"injection-does-not-live-in-the-database-alone-الحقن-لا-يسكن-قاعدة-البيانات-وحدها",text:"Injection does not live in the database alone (الحقن لا يسكن قاعدة البيانات وحدها)"},{depth:2,id:"the-rule-that-saves-you-memorising-القاعدة-التي-تغنيك-عن-الحفظ",text:"The rule that saves you memorising (القاعدة التي تُغنيك عن الحفظ)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],p=`<h2 id="two-languages-in-one-application-لغتان-في-تطبيق-واحد"><bdi>Two languages in one application </bdi>(لغتان في تطبيق واحد)</h2>
<p>خلفيتك تتكلّم لغات عدّة في الوقت نفسه: لغة استعلام مع قاعدة البيانات، ولغة وسوم في المتصفّح، ولغة أوامر حين تنادي أداة على نظام التشغيل. ولكل لغة قواعدها وحروفها ذات المعنى الخاص.</p>
<p>والحقن يحدث حين يعبر المدخل الحدّ بين لغتين: يُرسل المستخدم نصًّا فيُقرأ كأنه جزء من الشيفرة. ولهذا يقول المؤلف إن جذر معظم الثغرات واحد، وإن اختلفت الأسماء.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/security--injection--parameterized.jpg" alt="رسم المؤلف على السبورة يعرض استعلامًا يجمع نصًّا من المستخدم، وتحته عنوان الاستعلامات ذات المعاملات"></p>
<h2 id="how-the-query-gets-hijacked-كيف-يسرق-الاستعلام"><bdi>How the query gets hijacked </bdi>(كيف يُسرق الاستعلام)</h2>
<p>تخيّل صفحة دخول تُنشئ استعلامها بجمع النصوص: تفتح علامة تنصيص، ثم تضع البريد الذي كتبه المستخدم، ثم تُغلق العلامة. في الحالة الطبيعية يُقرأ البريد كما هو، ويجد الاستعلام مستخدمًا واحدًا.</p>
<p>أما المهاجم فيكتب بريدًا ينتهي بعلامة تنصيص ثم شرطًا صحيحًا دائمًا، ثم يُعلّق بقية الاستعلام. فتنقلب الجملة: بدل أن تسأل عن مستخدم واحد صارت تسأل عن كل المستخدمين، لأن الشرط الذي أضافه صحيح في كل الحالات. وتلك العلامة التي أغلق بها النص جعلت ما كتبه يُقرأ كشيفرة لا كبيانات.</p>
<p>والخطوة التالية أخطر: إن كان المشغّل يسمح بتنفيذ جملتين متتاليتين، أضاف المهاجم فاصلة منقوطة ثم جملة حذف، فحُذف الجدول كله. ولا كل المشغّلات تسمح، لكنك لا تريد أن يعتمد أمانك على تفصيل في إصدار مشغّل.</p>
<h2 id="the-fix-keep-data-apart-from-code-الحل-افصل-البيانات-عن-الشيفرة"><bdi>The fix: keep data apart from code </bdi>(الحل: افصل البيانات عن الشيفرة)</h2>
<p>الاستعلام ذو المعاملات يفعل شيئًا واحدًا بسيطًا: يبني الشيفرة أوّلًا كاملة، ويترك في مكان القيمة فراغًا، ثم يُسلّم القيمة على انفراد. فتصل إلى قاعدة البيانات موسومة بأنها بيانات، لا شيفرة.</p>
<pre><code class="language-js"><span class="hljs-comment">// wrong: the input becomes part of the query text</span>
<span class="hljs-keyword">const</span> bad = <span class="hljs-string">&quot;SELECT * FROM users WHERE email = &#x27;&quot;</span> + userInput + <span class="hljs-string">&quot;&#x27;&quot;</span>;

<span class="hljs-comment">// right: the query is fixed, the value travels separately</span>
<span class="hljs-keyword">const</span> stmt = <span class="hljs-string">&#x27;SELECT * FROM users WHERE email = $1&#x27;</span>;
<span class="hljs-variable constant_">DB</span>.<span class="hljs-title function_">query</span>(stmt, [userInput]);
</code></pre>
<p>بهذا لا يهمّ ما كتبه المستخدم: علامة تنصيص أو شرط أو فاصلة منقوطة، كلها ستُقرأ قيمةً في حقل البريد، فلن يجدها الاستعلام مستخدمًا، ويعود بلا نتيجة. وهذا هو الفرق بين أن تُخبر قاعدة البيانات «ابحث عن هذا النص» وأن تسمح لها بأن تقرأ النص كأمر.</p>
<h2 id="injection-does-not-live-in-the-database-alone-الحقن-لا-يسكن-قاعدة-البيانات-وحدها"><bdi>Injection does not live in the database alone </bdi>(الحقن لا يسكن قاعدة البيانات وحدها)</h2>
<p>المبدأ نفسه يتكرّر في كل مكان يلتقي فيه مدخل بلغة. في قاعدة مستندات تُبنى استعلاماتها بكائنات، يستطيع المهاجم أن يرسل بنية لا قيمة، فيُدخل معاملات لم تقصدها.</p>
<p>وفي أوامر النظام يتّضح الأمر أكثر: خدمة تقبل صورة من المستخدم وتنادي أداة معالجة صور، فإن مرّرت اسم الملف كما جاء من الطلب صار الاسم جزءًا من الأمر، ويستطيع المهاجم أن يُلحق به ما ينفّذ شيئًا آخر على خادمك.</p>
<h2 id="the-rule-that-saves-you-memorising-القاعدة-التي-تغنيك-عن-الحفظ"><bdi>The rule that saves you memorising </bdi>(القاعدة التي تُغنيك عن الحفظ)</h2>
<p>لا تُبنِ نصًّا يحتوي مدخل مستخدم. استخدم واجهة تمرّر القيم منفصلة، ودع المكتبة تفعل ذلك بدلًا منك، وإن اضطررت إلى بناء نصّ فاحصر ما يدخل فيه في أضيق أشكال مسموحة.</p>
<p>وكل أنواع الحقن، بصريًّا أو صوتيًّا أو على مستوى النظام، تعود إلى السؤال نفسه: هل عاملت هذا المدخل بيانات أم شيفرة؟</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=xB1C1xZZW4k&amp;t=1200s">الفيديو على يوتيوب</a></li>
<li><a href="https://owasp.org/www-project-top-ten/">قائمة أشهر عشر مخاطر في تطبيقات الويب</a></li>
</ul>
`,o={book:e,chapter:t,chapterTitle:n,slug:s,title:a,headings:i,html:p};export{e as book,t as chapter,n as chapterTitle,o as default,i as headings,p as html,s as slug,a as title};
