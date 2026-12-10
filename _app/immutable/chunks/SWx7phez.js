const n="hello-algo",t="chapter_preface",o="Preface",e="suggestions",i="How to Use This Book (كيف تستخدم هذا الكتاب)",s=[{depth:2,id:"writing-style-conventions-اصطلاحات-أسلوب-الكتابة",text:"Writing Style Conventions (اصطلاحات أسلوب الكتابة)"},{depth:2,id:"deepening-understanding-through-code-practice-تعميق-الفهم-عبر-التطبيق-البرمجي",text:"Deepening Understanding Through Code Practice (تعميق الفهم عبر التطبيق البرمجي)"},{depth:2,id:"growing-together-through-questions-and-discussions-النمو-معا-عبر-الأسئلة-والمناقشات",text:"Growing Together Through Questions and Discussions (النمو معاً عبر الأسئلة والمناقشات)"},{depth:2,id:"algorithm-learning-roadmap-خارطة-طريق-تعلم-الخوارزميات",text:"Algorithm Learning Roadmap (خارطة طريق تعلم الخوارزميات)"}],a=`<div class="note">
<p>للحصول على أفضل تجربة قراءة، يُوصى بقراءة هذا القسم كاملاً.</p>
</div>
<h2 id="writing-style-conventions-اصطلاحات-أسلوب-الكتابة"><bdi>Writing Style Conventions </bdi>(اصطلاحات أسلوب الكتابة)</h2>
<ul>
<li>الأقسام المعلَّمة بعلامة <code>*</code> بعد عنوانها اختيارية وأكثر صعوبة بعض الشيء. وإذا كان وقتك ضيقاً، يمكنك تخطيها في القراءة الأولى.</li>
<li>تظهر المصطلحات التقنية بالخط العريض (في النسختين المطبوعة وPDF) أو تحتها خط (في النسخة الإلكترونية)، مثل <u>المصفوفة</u>. ويستحق تذكّرها، إذ تساعدك عند قراءة الأدبيات التقنية.</li>
<li>سيُوضع <strong>بالخط العريض</strong> المحتوى الأساسي والعبارات الملخِّصة، ويستحق هذا النص اهتماماً خاصاً.</li>
<li>ستُوضع الكلمات والعبارات ذات المعاني المحددة بين &quot;علامات اقتباس&quot; لتجنب الغموض.</li>
<li>عندما تختلف المصطلحات بين لغات البرمجة، يتبع هذا الكتاب اصطلاحات Python؛ فعلى سبيل المثال يستخدم <code>None</code> للتعبير عن «العدم».</li>
<li>يخفف هذا الكتاب جزئياً من أساليب التعليقات التقليدية في لغات البرمجة لصالح تصميم أكثر إيجازاً. وتنقسم التعليقات أساساً إلى ثلاثة أنواع: تعليقات العنوان، وتعليقات المحتوى، والتعليقات متعددة الأسطر.</li>
</ul>
<div class="lang-tab">
<p class="lang-tab__label">Python</p>
<pre><code class="language-python"><span class="hljs-string">&quot;&quot;&quot;Title comment, used to label functions, classes, test cases, etc.&quot;&quot;&quot;</span>

<span class="hljs-comment"># Content comment, used to explain code in detail</span>

<span class="hljs-string">&quot;&quot;&quot;
Multi-line
comment
&quot;&quot;&quot;</span>
</code></pre>
</div>
## Learning Efficiently with Animated Illustrations (التعلم بكفاءة عبر الرسوم التوضيحية المتحركة)
<p>مقارنةً بالنص المجرد، تحمل الفيديوهات والصور كثافة معلومات أعلى وبنية أوضح، ما يجعلها أسهل فهماً. وفي هذا الكتاب، <strong>تُعرض المفاهيم الأساسية والموضوعات الصعبة أساساً عبر رسوم توضيحية متحركة</strong>، ويؤدي النص دور الشرح والتكميل.</p>
<p>إذا صادفت أثناء قراءة هذا الكتاب رسماً توضيحياً متحركاً كالمعروض أدناه، <strong>فاعتبر الرسم التوضيحي أصلاً والنص تكميلاً</strong>، واستخدمهما معاً لفهم المحتوى.</p>
<p><img src="/arabic-cs-library/images/hello-algo/chapter_preface--animation_en.gif" alt="مثال على الرسوم التوضيحية المتحركة"></p>
<h2 id="deepening-understanding-through-code-practice-تعميق-الفهم-عبر-التطبيق-البرمجي"><bdi>Deepening Understanding Through Code Practice </bdi>(تعميق الفهم عبر التطبيق البرمجي)</h2>
<p>تُستضاف شيفرة هذا الكتاب المرافقة في <a href="https://github.com/krahets/hello-algo">مستودع GitHub</a>. وكما يوضح الشكل أدناه، <strong>تأتي الشيفرة المصدرية مزودة بحالات اختبار ويمكن تشغيلها بنقرة واحدة</strong>.</p>
<p>إذا سمح الوقت، <strong>يُوصى بأن تكتب الشيفرة بنفسك</strong>. وإذا كان وقت دراستك محدوداً، فيرجى على الأقل قراءة جميع الشيفرة وتشغيلها.</p>
<p>ومقارنةً بقراءة الشيفرة فحسب، فإن كتابتها بنفسك كثيراً ما تعود بفائدة أكبر. <strong>فالتطبيق العملي هو حيث يحدث التعلم الحقيقي</strong>.</p>
<p><img src="/arabic-cs-library/images/hello-algo/chapter_preface--running_code.gif" alt="مثال على تشغيل الشيفرة"></p>
<p>يتضمن تشغيل الشيفرة أساساً ثلاث خطوات تمهيدية.</p>
<p><strong>الخطوة 1: تثبيت بيئة البرمجة المحلية</strong>. يرجى اتباع <a href="https://www.hello-algo.com/en/chapter_appendix/installation/">البرنامج التعليمي</a> في الملحق. وإذا كانت مثبتة بالفعل، يمكنك تخطي هذه الخطوة.</p>
<p><strong>الخطوة 2: استنساخ مستودع الشيفرة أو تنزيله</strong>. قم بزيارة <a href="https://github.com/krahets/hello-algo">مستودع GitHub</a>. وإذا كنت قد ثبّت <a href="https://git-scm.com/downloads">Git</a> بالفعل، يمكنك استنساخ هذا المستودع بالأمر التالي:</p>
<pre><code class="language-shell">git clone https://github.com/krahets/hello-algo.git
</code></pre>
<p>بدلاً من ذلك، يمكنك النقر على زر &quot;تنزيل ZIP&quot; المعروض أدناه لتنزيل أرشيف ZIP للمستودع مباشرةً ثم فك ضغطه محلياً.</p>
<p><img src="/arabic-cs-library/images/hello-algo/chapter_preface--download_code_en.png" alt="استنساخ المستودع وتنزيل الشيفرة"></p>
<p><strong>الخطوة 3: تشغيل الشيفرة المصدرية</strong>. وكما يوضح الشكل أدناه، بالنسبة إلى كتل الشيفرة التي تحمل أسماء ملفات في أعلاها، يمكننا العثور على ملفات الشيفرة المصدرية المقابلة في مجلد <code>codes</code> في المستودع. ويمكن تشغيل ملفات الشيفرة المصدرية بنقرة واحدة، ما يساعدك على توفير وقت تصحيح الأخطاء غير الضروري ويتيح لك التركيز على محتوى التعلم.</p>
<p><img src="/arabic-cs-library/images/hello-algo/chapter_preface--code_md_to_repo_en.png" alt="كتل الشيفرة وملفات الشيفرة المصدرية المقابلة"></p>
<p>بالإضافة إلى تشغيل الشيفرة محلياً، <strong>تدعم النسخة الإلكترونية أيضاً التنفيذ المرئي لشيفرة Python</strong> (منفَّذ استناداً إلى <a href="https://pythontutor.com/">pythontutor</a>). وكما يوضح الشكل أدناه، يمكنك النقر على زر &quot;التشغيل المرئي&quot; أسفل كتلة الشيفرة لتوسيع العرض ومراقبة عملية تنفيذ شيفرة الخوارزمية؛ ويمكنك أيضاً النقر على زر &quot;عرض ملء الشاشة&quot; للحصول على تجربة مشاهدة أفضل.</p>
<p><img src="/arabic-cs-library/images/hello-algo/chapter_preface--pythontutor_example.png" alt="التشغيل المرئي لشيفرة Python"></p>
<h2 id="growing-together-through-questions-and-discussions-النمو-معا-عبر-الأسئلة-والمناقشات"><bdi>Growing Together Through Questions and Discussions </bdi>(النمو معاً عبر الأسئلة والمناقشات)</h2>
<p>عند قراءة هذا الكتاب، يرجى ألا تتخطى النقاط التي لم تفهمها فهماً كاملاً بعد. <strong>لا تتردد في طرح أسئلتك في قسم التعليقات</strong>، وسأبذل أنا وأصدقائي جهدنا للإجابة عنها، عادةً خلال يومين.</p>
<p>وكما يوضح الشكل أدناه، تحتوي النسخة الإلكترونية على قسم تعليقات في أسفل كل فصل. وأشجعك على إيلاء اهتمام وثيق للمناقشات هناك. فمن جهة، يمكنك أن تتعرف على المشكلات التي يواجهها الآخرون، فتسدّ بذلك ثغرات في فهمك وتحفّز تفكيراً أعمق. ومن جهة أخرى، آمل أن تجيب بسخاء عن أسئلة القراء الآخرين، وتشارك أفكارك، وتساعد الآخرين على التحسن.</p>
<p><img src="/arabic-cs-library/images/hello-algo/chapter_preface--comment_en.png" alt="مثال على قسم التعليقات"></p>
<h2 id="algorithm-learning-roadmap-خارطة-طريق-تعلم-الخوارزميات"><bdi>Algorithm Learning Roadmap </bdi>(خارطة طريق تعلم الخوارزميات)</h2>
<p>إجمالاً، يمكننا تقسيم عملية تعلم بنى البيانات والخوارزميات إلى ثلاث مراحل.</p>
<ol>
<li><strong>المرحلة 1: مقدمة في الخوارزميات</strong>. نحتاج إلى التعرف على خصائص مختلف بنى البيانات واستخداماتها، وتعلم مبادئ الخوارزميات المختلفة وعملياتها ووظائفها وكفاءتها.</li>
<li><strong>المرحلة 2: التدرب على مسائل الخوارزميات</strong>. يُوصى بالبدء بالمسائل الشائعة وحل 100 مسألة منها على الأقل أولاً، حتى تألف أسئلة الخوارزميات السائدة. وعندما تبدأ التدرب على المسائل، قد يبدو «نسيان المعرفة» تحدياً، لكن اطمئن، فهذا أمر طبيعي جداً. ويمكننا مراجعة المسائل وفق «منحنى النسيان لإبينغهاوس»، وبعد 3-5 جولات من التكرار، تثبت عادةً في الذاكرة بثبات. أما قوائم المسائل الموصى بها وخطط التدرب، فيرجى الاطلاع على <a href="https://github.com/krahets/LeetCode-Book">مستودع GitHub</a> هذا.</li>
<li><strong>المرحلة 3: بناء نظام معرفي</strong>. من حيث التعلم، يمكننا قراءة مقالات أعمدة الخوارزميات، وأطر حل المسائل، والكتب المدرسية في الخوارزميات لإثراء نظامنا المعرفي باستمرار. ومن حيث التدرب على المسائل، يمكننا تجربة استراتيجيات متقدمة لحل المسائل، مثل التصنيف حسب الموضوع، ومسألة واحدة بحلول متعددة، وحل واحد لمسائل متعددة، وغيرها. ويمكن العثور على رؤى حل المسائل ذات الصلة في مجتمعات متنوعة.</li>
</ol>
<p>وكما يوضح الشكل أدناه، يغطي محتوى هذا الكتاب أساساً «المرحلة 1»، ويهدف إلى مساعدتك على إنجاز تعلم المرحلتين 2 و3 بكفاءة أكبر.</p>
<p><img src="/arabic-cs-library/images/hello-algo/chapter_preface--learning_route.png" alt="خارطة طريق تعلم الخوارزميات"></p>
`,r={book:n,chapter:t,chapterTitle:o,slug:e,title:i,headings:s,html:a};export{n as book,t as chapter,o as chapterTitle,r as default,s as headings,a as html,e as slug,i as title};
