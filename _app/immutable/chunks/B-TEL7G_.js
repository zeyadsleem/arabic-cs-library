const o="go-production",g="go",t="برمجة Go الاحترافية من الصفر",e="learning-roadmap",a="خريطة التعلّم ودراسة الشيفرة",n=[{depth:2,id:"الترتيب-الذي-يقترحه-الفيديو",text:"الترتيب الذي يقترحه الفيديو"},{depth:2,id:"لماذا-يأتي-دليل-الأسلوب-قبل-الشيفرة",text:"لماذا يأتي دليل الأسلوب قبل الشيفرة"},{depth:2,id:"ثم-اقرأ-شيفرة-حقيقية",text:"ثم اقرأ شيفرة حقيقية"},{depth:2,id:"كيف-تدرس-مشروعا-مفتوح-المصدر",text:"كيف تدرس مشروعًا مفتوح المصدر"},{depth:2,id:"المراجع",text:"المراجع"}],i=`<h2 id="الترتيب-الذي-يقترحه-الفيديو">الترتيب الذي يقترحه الفيديو</h2>
<p>الفيديو لا يعلّم Go، بل يرتّب المصادر الرسمية بترتيب يجعل التعلّم أسرع. الترتيب كالتالي.</p>
<ol>
<li><strong>تثبيت Go</strong> من قسم «Installing Go» في <a href="https://go.dev/doc/install">التوثيق</a>، باتباع دليل نظامك.</li>
<li><strong>البدء السريع</strong>: برنامج <code>hello world</code>، وبناءه وتشغيله، والتعرّف على استيراد الحزم.</li>
<li><strong><a href="https://go.dev/tour/">A Tour of Go</a></strong>: جولة قائمة على الأمثلة تعرض أهم ميزات اللغة في صورة تمارين قصيرة.</li>
<li><strong><a href="https://gobyexample.com/">Go by Example</a></strong>: أمثلة عملية لكل ميزة، مثل بناء التعدادات (enums) بأسلوب Go.</li>
<li><strong><a href="https://go.dev/ref/spec">مواصفة اللغة</a></strong>: قواعد اللغة نفسها. وثيقة كبيرة لكنها تُقرأ في ساعات قليلة، وتعطيك الفهم النظري الذي يجيب عن أسئلة السلوك الدقيق.</li>
<li><strong><a href="https://go.dev/ref/mod">مرجع الوحدات (Go Modules)</a></strong>: كيف تُدار المشاريع والاعتماديات الداخلية والخارجية، وكيف تُبنى بنية المشروع. فهمها قبل أول مشروع حقيقي يوفّر وقتًا كبيرًا.</li>
<li><strong><a href="https://go.dev/doc/effective_go">Effective Go</a></strong>: أهم وثيقة في القائمة. تقول كيف تُكتب Go على الطريقة الاصطلاحية، ولماذا. نصيحة الفيديو: اقرأها أكثر من مرة حتى تصير مرجعك التلقائي.</li>
<li><strong><a href="https://go.dev/doc/code">How to Write Go Code</a></strong>: شرح موجز لبنية مشروع Go بالوحدات والاعتماديات.</li>
<li><strong><a href="https://go.dev/doc/faq">الأسئلة الشائعة</a></strong>: أسئلة وأجوبة فيها كثير من تاريخ اللغة ومنطق قراراتها، وكثير من الأسئلة التي تخطر لمن يبدأ أو ينتقل من لغة أخرى.</li>
<li><strong><a href="https://go.dev/wiki/">Go Wiki</a></strong>: ليست جزءًا من المسار المباشر، لكنها تُحفظ في المفضّلة: مدونة Go، ووثائق مفاهيم مثل <code>panic</code> و<code>recover</code>، وموارد المجتمع والنظام البيئي.</li>
<li><strong><a href="https://google.github.io/styleguide/go/">دليل أسلوب Go من Google</a></strong>: أعراف التسمية وتنظيم الملفات ومعالجة الأخطاء وتصميم الواجهات والبنى، كما تطبّقها الشركة التي أنشأت اللغة.</li>
</ol>
<h2 id="لماذا-يأتي-دليل-الأسلوب-قبل-الشيفرة">لماذا يأتي دليل الأسلوب قبل الشيفرة</h2>
<p>الفكرة أن تحصل على مجموعة قواعد واضحة قبل أن تكتب سطرًا: كيف تسمّي الملفات والدوال والأخطاء، وكيف تصمّم الواجهات والبنى، وكيف تعالج الأخطاء. حين تكون القواعد واضحة تنفق وقتك على منطق العمل لا على النقاش حول التنسيق، وتقلّ ملاحظات المراجعة التي لا علاقة لها بالمسألة المطروحة.</p>
<h2 id="ثم-اقرأ-شيفرة-حقيقية">ثم اقرأ شيفرة حقيقية</h2>
<p>بعد التوثيق، الخطوة التي يشدّد عليها الفيديو: اقرأ شيفرة المكتبة القياسية نفسها. مستودع <a href="https://github.com/golang/go">golang/go</a> وفيه مجلد <code>src</code>، وداخله حزم المكتبة. افتح <code>net/http</code>، ثم <code>client.go</code>، واقرأ. راقب كيف يسمّون الحزم والملفات والدوال والبنى، وكيف يكتبون التعليقات، وكيف تستورد الحزمة بنى حزمة أخرى. لا تفهم كل شيء، وهذا متوقّع؛ الهدف أن يتعوّد ذهنك على صياغة Go وعلى معاييرها. خصّص لذلك أسبوعًا، وغطِّ الحزم الشائعة إن لم تستطع تغطية المكتبة كلها.</p>
<p>بعد المكتبة القياسية، انتقل إلى مشاريع مفتوحة المصدر ناجحة في مجالك: إن كنت تبني خوادم REST فابحث عن مشاريع معروفة تفعل الشيء نفسه، مثل <a href="https://github.com/apache/answer">Apache Answer</a>. اقرأ بنية المشروع، وكيف تُقسَّم الحزم، وكيف تُركَّب الطبقات، وما الشيفرة التي يمكن أن تستفيد منها مباشرة.</p>
<h2 id="كيف-تدرس-مشروعا-مفتوح-المصدر">كيف تدرس مشروعًا مفتوح المصدر</h2>
<p>الفيديو يعطي طريقة عملية: ابدأ من نقطة الدخول (<code>main.go</code>) واتبع الطريق الذي يسلكه الطلب أو الأمر، ولا تحاول قراءة كل ملف. اسأل عن كل طبقة: ما مسؤوليتها، وما حدودها مع الطبقة التالية. سجّل ما يعجبك في ملاحظاتك: نمط تسمية، أو ترتيب وسائط، أو طريقة لفّ الأخطاء، أو تنظيم اختبار. هذه الملاحظات هي ما يتراكم عندك لتصبح أسلوبًا.</p>
<p>والفكرة الجامعة في الفيديو أنّ قراءة الشيفرة ليست خطوة إضافية في التعلّم، بل هي الخطوة التي تصنع الفرق بين من يعرف قواعد اللغة ومن يكتب شيفرة تُقرأ وتصان. من لا يقرأ شيفرة جيدة يبقى محصورًا في ما رآه في مشروعه الأول.</p>
<p><img src="/arabic-cs-library/images/go-production/learning-roadmap.webp" alt="لقطة من الفيديو: خريطة التعلّم ودراسة الشيفرة"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li>الفيديو: <a href="https://www.youtube.com/watch?v=QTmck00dDoU&amp;t=1321s">Why and how to learn backend engineering with Go?</a> — قسمَا «Learning roadmap» و«Studying Go code»</li>
<li><a href="https://go.dev/doc/">go.dev/doc</a> — نقطة البداية لكل ما سبق</li>
<li><a href="https://go.dev/tour/">A Tour of Go</a> و<a href="https://gobyexample.com/">Go by Example</a> و<a href="https://go.dev/ref/spec">المواصفة</a></li>
<li><a href="https://go.dev/doc/effective_go">Effective Go</a> و<a href="https://go.dev/doc/code">How to Write Go Code</a> و<a href="https://go.dev/doc/faq">الأسئلة الشائعة</a></li>
<li><a href="https://go.dev/wiki/">Go Wiki</a> و<a href="https://google.github.io/styleguide/go/">دليل أسلوب Go من Google</a></li>
<li><a href="https://github.com/golang/go">golang/go على GitHub</a> و<a href="https://github.com/apache/answer">Apache Answer</a></li>
</ul>
`,h={book:o,chapter:"go",chapterTitle:t,slug:e,title:a,headings:n,html:i};export{o as book,g as chapter,t as chapterTitle,h as default,n as headings,i as html,e as slug,a as title};
