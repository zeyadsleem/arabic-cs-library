const s="backend-first-principles",e="security",n="أمن الخلفية: ما تحتاج معرفته كله",t="passwords",a="تخزين كلمات المرور: التجزئة وكلفتها",o=[{depth:2,id:"the-first-decision-hand-the-door-to-someone-else-أول-قرار-أن-تسلم-الباب-لغيرك",text:"The first decision: hand the door to someone else (أول قرار: أن تُسلّم الباب لغيرك)"},{depth:2,id:"never-store-the-password-as-it-is-لا-تخزن-كلمة-المرور-كما-هي",text:"Never store the password as it is (لا تُخزّن كلمة المرور كما هي)"},{depth:2,id:"hashing-a-one-way-function-التجزئة-دالة-في-اتجاه-واحد",text:"Hashing: a one-way function (التجزئة: دالة في اتجاه واحد)"},{depth:2,id:"why-hashing-alone-is-not-enough-لماذا-لا-تكفي-التجزئة-وحدها",text:"Why hashing alone is not enough (لماذا لا تكفي التجزئة وحدها)"},{depth:2,id:"do-not-build-the-algorithm-yourself-لا-تصنع-الخوارزمية-بنفسك",text:"Do not build the algorithm yourself (لا تصنع الخوارزمية بنفسك)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],i=`<h2 id="the-first-decision-hand-the-door-to-someone-else-أول-قرار-أن-تسلم-الباب-لغيرك"><bdi>The first decision: hand the door to someone else </bdi>(أول قرار: أن تُسلّم الباب لغيرك)</h2>
<p>قبل أن تكتب سطرًا في المصادقة، اسأل نفسك هل يجب أن تكتبها. فمزوّدو الهوية الجاهزون يتولّون التدفّق كله: الدخول والتوكن وتعدّد الأجهزة واستعادة الوصول، وفريقهم يعمل على أمن هذه الخدمة ليلًا ونهارًا.</p>
<p>والمقابل واضح: تدفع اشتراكًا، وتعتمد على طرف ثالث، وتقلّ قدرتك على التخصيص. لكن المؤلف يقول إن الفريق الصغير الذي يكتب مصادقته بنفسه يدفع الثمن في مكان آخر، ويقصّر في زوايا لا يراها إلا من يبحث عنها ليلًا ونهارًا.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/security--passwords--storage.jpg" alt="رسم المؤلف على السبورة بعنوان تخزين كلمات المرور، وتحته مستخدم يُكتب له بريد وكلمة مرور"></p>
<h2 id="never-store-the-password-as-it-is-لا-تخزن-كلمة-المرور-كما-هي"><bdi>Never store the password as it is </bdi>(لا تُخزّن كلمة المرور كما هي)</h2>
<p>إن بدأت بأبسط صورة، خزّنت ما كتبه المستخدم كما هو وقارنته عند الدخول. وهي تعمل، حتى تُخترق قاعدتك يومًا، أو ينظر فيها مطوّر أو متعاقد أو أي شخص يملك وصولًا إليها.</p>
<p>والخطر لا يتوقّف عند مستخدميك: كثير منهم يعيد كلمة المرور نفسها في مواقع أخرى، فكلمة مسروقة منك تفتح حساباتهم عند غيرك. ولهذا فكلمة المرور نصًّا صريحًا ليست خطأً في التنسيق، بل خطأ في التصميم.</p>
<h2 id="hashing-a-one-way-function-التجزئة-دالة-في-اتجاه-واحد"><bdi>Hashing: a one-way function </bdi>(التجزئة: دالة في اتجاه واحد)</h2>
<p>دالة التجزئة تأخذ نصًّا من أي طول وتُخرج قيمة ثابتة الطول، ولكل دخل مخرج واحد لا يتغيّر، ولا يمكن استرجاع الدخل من المخرج. فإذا خزّنت المخرج بدل كلمة المرور، ثم جزّأت ما يكتبه المستخدم عند الدخول وقارنت المخرجين، عرفت هل كتب الصحيح دون أن تعرف كلمته.</p>
<pre><code class="language-js"><span class="hljs-keyword">import</span> bcrypt <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;bcrypt&#x27;</span>;

<span class="hljs-comment">// on sign-up: store only the hash</span>
<span class="hljs-keyword">const</span> hash = <span class="hljs-keyword">await</span> bcrypt.<span class="hljs-title function_">hash</span>(password, <span class="hljs-number">12</span>);

<span class="hljs-comment">// on sign-in: compare the attempt against the stored hash</span>
<span class="hljs-keyword">const</span> ok = <span class="hljs-keyword">await</span> bcrypt.<span class="hljs-title function_">compare</span>(attempt, hash);
</code></pre>
<p>الرقم هنا هو كلفة الحساب: كم يبطئ الحساب. وكل زيادة فيه تُضاعف الزمن على المهاجم وعلى خادمك معًا، ولهذا يُضبط بوعي لا بأقصى قيمة ممكنة.</p>
<h2 id="why-hashing-alone-is-not-enough-لماذا-لا-تكفي-التجزئة-وحدها"><bdi>Why hashing alone is not enough </bdi>(لماذا لا تكفي التجزئة وحدها)</h2>
<p>التجزئة الحتمية تعني أن كلمة المرور نفسها تُنتج المخرج نفسه في كل قاعدة بيانات. وقد استغلّ المهاجمون ذلك: بنوا جداول ضخمة تحمل كلمات المرور الشائعة ومخارجها، فصار كسر قاعدة مسروقة بحثًا في جدول.</p>
<p>والحلّ الملح: أن تُضاف إلى كل كلمة مرور قيمة عشوائية فريدة تُخزَّن معها، فتُجزَّأ الكلمة مع الملح، فيصير مخرج كل مستخدم مختلفًا حتى لو تشابهت كلماتهم. فيفقد الجدول الجاهز قيمته، لأن البحث فيه لا يطابق شيئًا.</p>
<h2 id="do-not-build-the-algorithm-yourself-لا-تصنع-الخوارزمية-بنفسك"><bdi>Do not build the algorithm yourself </bdi>(لا تصنع الخوارزمية بنفسك)</h2>
<p>المؤلف صريح: استخدم خوارزمية معروفة ومُختبرة، ولا تكتب واحدة بنفسك. ومكتبات المصادقة الجاهزة في لغتك تحمل هذه الخوارزميات مضبوطةً بمعاملاتها، وهي أفضل من أي محاولة تُجريها في ساعة متأخّرة من الليل.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=xB1C1xZZW4k&amp;t=3000s">الفيديو على يوتيوب</a></li>
<li><a href="https://owasp.org/www-project-top-ten/">قائمة أشهر عشر مخاطر في تطبيقات الويب</a></li>
</ul>
`,h={book:s,chapter:e,chapterTitle:n,slug:t,title:a,headings:o,html:i};export{s as book,e as chapter,n as chapterTitle,h as default,o as headings,i as html,t as slug,a as title};
