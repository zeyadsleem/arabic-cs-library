const n="kinney",s="figma",e="Figma للمطوّرين",t="layers",o="العمل مع الطبقات",i=[{depth:2,id:"groups-المجموعات",text:"Groups (المجموعات)"},{depth:2,id:"frames-الإطارات",text:"Frames (الإطارات)"},{depth:2,id:"sections-الأقسام",text:"Sections (الأقسام)"}],a=`<p>يتضمّن <a href="https://figma.com/">Figma</a> ثلاث أدوات رئيسية تبدو متشابهة للوهلة الأولى: <a href="https://help.figma.com/hc/en-us/articles/360041539473-Frames-in-Figma"><strong>الإطارات</strong></a>، و<a href="https://help.figma.com/hc/en-us/articles/360039832054-The-difference-between-frames-and-groups"><strong>المجموعات</strong></a>، و<a href="https://help.figma.com/hc/en-us/articles/9771500257687-Organize-your-canvas-with-sections"><strong>الأقسام</strong></a>. ولكل منها غرض فريد في التنظيم والتصميم داخل المنصّة. لنتعمّق في هذه الأدوات لفهم اختلافاتها وأفضل حالات استخدامها.</p>
<ul>
<li><a href="#groups"><strong>المجموعات</strong></a> مثالية للترتيبات السريعة المؤقتة ولتطبيق تنسيق موحّد على عناصر متعددة.</li>
<li><a href="#frames"><strong>الإطارات</strong></a> هي البنية الأساسية لتصميمك، وتستوعب كل شيء من تخطيطات الشاشات إلى المكوّنات.</li>
<li><a href="#sections"><strong>الأقسام</strong></a> توفّر طبقة تنظيمية جديدة على المستوى الأعلى، وهي مثالية لتعزيز التعاون وتبسيط التنقّل والعرض التقديمي.</li>
</ul>
<h2 id="groups-المجموعات"><bdi>Groups </bdi>(المجموعات) <span class="content-anchor" id="groups"></span></h2>
<p><strong><strong>groups (المجموعات)</strong></strong> هي تجمّعات لعناصر ضممتها معًا. وهذه الوظيفة مفيدة بوجه خاص لإدارة عدة كائنات في وقت واحد، ما يقلّل مهمة تحديد كل واحد منها على حدة المتكرّرة.</p>
<ul>
<li>إنها بسيطة وتفتقر إلى ميزات مثل القيود (constraints) أو التموضع النسبي.</li>
<li>مثالية للتنظيم المؤقت ولتبسيط لوحة الطبقات.</li>
<li>مفيدة لتطبيق تأثيرات على عدة عناصر في وقت واحد.</li>
</ul>
<p>لإنشاء مجموعة:</p>
<ul>
<li><code>Command/Control-G</code>: ينشئ مجموعة من الكائنات المحدّدة حاليًا.</li>
<li><code>Command-Shift-G</code> أو <code>Control-Shift-G</code> <em>يفكّ</em> مجموعة أو إطارًا.</li>
</ul>
<h2 id="frames-الإطارات"><bdi>Frames </bdi>(الإطارات) <span class="content-anchor" id="frames"></span></h2>
<p><strong><strong>frame (الإطار)</strong></strong> (frame) هو تجميع عالي المستوى للكائنات. وبخشية أن أبدو مبالغًا، فهو أساس تصاميمك في Figma. إنه مساحة ستنشئ فيها تصميمك. ويمكنك ضبط حجم frame على أي عدد من أحجام الأجهزة الشائعة وكذلك على حجم مخصّص. ويمكنك أيضًا تداخل إطارات داخل إطارات. وقد تعرف frame بأي من الأسماء التي قد يُعرف بها شيء مشابه في بعض الأدوات الأخرى: لوحة العمل (canvas) أو لوح الرسم (art board) يخطران على البال.</p>
<p>frames <em>أقوى بكثير</em> من groups، لكن مع القوة الكبيرة تأتي مسؤولية كبيرة، لذا يكون استخدام مجموعة أسهل أحيانًا.</p>
<ul>
<li>يمكن للإطارات أن تحتوي إطارات أخرى.</li>
<li>يمكن للإطارات أن يكون لها ارتفاعها وعرضها الخاصّان بمعزل عن الكائنات التي تحتويها.</li>
<li>تدعم frames أشياء مثل <a href="https://stevekinney.com/courses/figma/layout-grids">شبكات التخطيط</a> و<a href="https://stevekinney.com/courses/figma/auto-layout">Auto Layout</a> و<a href="https://stevekinney.com/courses/figma/constraints">القيود</a>.</li>
<li>تدعم frames <a href="https://stevekinney.com/courses/figma/prototyping">النماذج الأوّلية</a>.</li>
</ul>
<p>متى ينبغي أن تستخدم frames؟</p>
<ul>
<li><strong>تصميم الشاشات أو المكوّنات:</strong> استخدم frames لتصميم تخطيط شاشات الأجهزة المختلفة، مثل الهواتف المحمولة والأجهزة اللوحية وأجهزة سطح المكتب. وهي مفيدة أيضًا كحاوية لكل العناصر التي تتكوّن منها إحدى المكوّنات التي تصمّمها في Figma.</li>
<li><strong>إنشاء المكوّنات:</strong> frames مثالية لإنشاء عناصر تصميم قابلة لإعادة الاستخدام مثل الأزرار والأيقونات وحقول الإدخال. ويمكن تداخلها داخل بعضها، ما يتيح بنى مكوّنات معقّدة.</li>
<li><strong>الشبكات والتخطيطات:</strong> طبّق شبكات التخطيط على frames للحفاظ على مسافات ومحاذاة متّسقة في كل تصميمك.</li>
</ul>
<p><img src="/arabic-cs-library/images/kinney/d66a107066882315.webp" alt="أداة الإطار"></p>
<p>يمكنك إنشاء إطار بأي من الطرق التالية:</p>
<ul>
<li>استخدم <strong>أداة frame</strong> — إما باختيارها من شريط الأدوات أو بالضغط على مفتاح <code>F</code> — ثم إما أن تختار حجمًا محدّدًا مسبقًا من الشريط الجانبي الأيمن أو أن تنقر وتَسحب إلى الحجم الذي تريده.</li>
<li>حدّد مجموعة من الطبقات واضغط <code>Command-Option-G</code> أو <code>Control-Alt-G</code> لإنشاء إطار حول تلك الطبقات.</li>
</ul>
<h2 id="sections-الأقسام"><bdi>Sections </bdi>(الأقسام) <span class="content-anchor" id="sections"></span></h2>
<p><strong>sections (الأقسام)</strong> ميزة حديثة نسبيًا في Figma. وقبل إدخال sections، كنّا نستخدم frames لإنشاء تجمّعات منطقية. وإضافة إلى ذلك، كنت تستخدم أشياء مثل الرموز التعبيرية (emoji) أو طرقًا ذكية أخرى للإشارة إلى ما إذا كان شيء جاهزًا للتطوير أم لا. وتسدّ sections الحاجة إلى هذين الغرضين.</p>
<p>تختلف sections بصريًا عن frames، <em>كما</em> أنها تتيح لك الإشارة إلى ما إذا كان شيء جاهزًا للتطوير أم لا.</p>
<p><img src="/arabic-cs-library/images/kinney/1a1e0fd2047c8cfd.gif" alt="الأقسام"></p>
<p>وـ sections خيار جيد أيضًا في الحالات التالية:</p>
<ul>
<li><strong>النماذج الأوّلية:</strong> نظّم النماذج الأوّلية وجمّعها بفعالية، واربط أجزاء النموذج المختلفة لتتدفّق بشكل متماسك.</li>
<li><strong>العروض التقديمية:</strong> حسّن اختبارات المستخدمين بضمان أن Figma يتذكّر آخر إطار مُشاهد داخل قسم، ما يُبسّط تجربة العرض.</li>
</ul>
<p>لإنشاء قسم، اضغط <code>Shift-S</code> أو اختره من شريط الأدوات.</p>
`,r={book:n,chapter:s,chapterTitle:e,slug:t,title:o,headings:i,html:a};export{n as book,s as chapter,e as chapterTitle,r as default,i as headings,a as html,t as slug,o as title};
