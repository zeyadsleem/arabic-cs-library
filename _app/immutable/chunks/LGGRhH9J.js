const n="kinney",e="figma",t="Figma للمطوّرين",o="dev-mode",i="وضع المطوّر (Dev Mode)",s=[{depth:2,id:"accessing-dev-mode-الوصول-إلى-وضع-المطور",text:"Accessing Dev Mode (الوصول إلى وضع المطوّر)"},{depth:2,id:"dev-mode-advantages-مزايا-وضع-المطور",text:"Dev Mode advantages (مزايا وضع المطوّر)"},{depth:2,id:"the-dev-mode-toolbar-شريط-أدوات-وضع-المطور",text:"The Dev Mode toolbar (شريط أدوات وضع المطوّر)"},{depth:3,id:"navigating-the-interface-التنقل-في-الواجهة",text:"Navigating the interface (التنقّل في الواجهة)"},{depth:3,id:"understanding-design-specs-فهم-مواصفات-التصميم",text:"Understanding design specs (فهم مواصفات التصميم)"},{depth:2,id:"from-design-to-development-من-التصميم-إلى-التطوير",text:"From design to development (من التصميم إلى التطوير)"}],d=`<p><a href="https://www.figma.com/dev-mode/">وضع المطوّر (Dev Mode)</a> عرض متخصّص داخل Figma مصمَّم للمطوّرين، كما يمكنك أن تستنتج من الاسم. فهو يتيح لهم الوصول إلى معلومات مفصّلة عن التصميم، مثل القياسات وأكواد الألوان وخصائص الخطوط ومقتطفات الشيفرة لكل من CSS وiOS وAndroid. ويهدف هذا الوضع إلى تسهيل فهم التصميم وتنفيذه كما هو مقصود، وتقليل التواصل ذهابًا وإيابًا، وضمان الدقة في المنتج النهائي.</p>
<blockquote>
<p><strong><strong>Dev Mode (وضع المطوّر)</strong> متاح فقط في الحسابات المدفوعة</strong></p>
<p>لن ترى مفتاح التبديل بين وضع المصمّم العادي وـ Dev Mode إذا كنت على خطة مجانية. أنا لا أضع القواعد هنا.</p>
</blockquote>
<h2 id="accessing-dev-mode-الوصول-إلى-وضع-المطور"><bdi>Accessing Dev Mode </bdi>(الوصول إلى وضع المطوّر)</h2>
<blockquote>
<p><strong>اختصار لوحة المفاتيح</strong></p>
<p>يمكنك التبديل إلى Dev Mode في أي وقت باستخدام <strong>Shift+D</strong>.</p>
</blockquote>
<p>يمكنك الوصول إلى Dev Mode بمجرد التبديل إلى تبويب «Inspect» داخل ملف Figma. يوفّر هذا العرض تلقائيًا التفاصيل والأصول المحدّدة التي يحتاجونها، بناءً على ما يحدّدونه داخل ملف التصميم. وـ Dev Mode متاح لأي شخص لديه صلاحية الوصول إلى ملف Figma، مما يسهّل التواصل المفتوح والتعاون عبر فريق المشروع بأكمله.</p>
<p><img src="/arabic-cs-library/images/kinney/884df5295630ad91.gif" alt="الوصول إلى Dev Mode"></p>
<ol>
<li><strong>فتح ملف</strong>: ابدأ بفتح ملف تصميم في Figma. تأكّد من أن لديك صلاحية «Can View» على الأقل على الملف.</li>
<li><strong>التبديل إلى Dev Mode</strong>: انتقل إلى الشريط الجانبي الأيمن وبدّل من تبويب «Design» أو «Prototype» إلى تبويب «Inspect». هذا الإجراء يُدخلك في Dev Mode.</li>
</ol>
<h2 id="dev-mode-advantages-مزايا-وضع-المطور"><bdi>Dev Mode advantages </bdi>(مزايا وضع المطوّر)</h2>
<ul>
<li><strong>مقتطفات الشيفرة:</strong> مقتطفات شيفرة تُولَّد تلقائيًا لـ CSS وiOS (Swift) وAndroid (XML)، مما يسهّل تنفيذ عناصر التصميم في الشيفرة.</li>
<li><strong>تصدير الأصول:</strong> يمكن للمطوّرين تصدير الأصول مباشرة من ملف التصميم بصيغ ودقّات متعددة تناسب احتياجاتهم.</li>
<li><strong>تفاصيل القياس والتخطيط:</strong> القياسات الدقيقة والتباعد ومعلومات التخطيط متاحة بسهولة، مما يضمن أن يستطيع المطوّرون تكرار تخطيط التصميم بدقة.</li>
<li><strong>معلومات الأنماط:</strong> تُعرض تفاصيل الخطوط والألوان والتأثيرات والأنماط الأخرى بوضوح، مما يبسّط عملية تطبيق أنماط التصميم في التطوير.</li>
</ul>
<p>يوفّر إعداد درس تعليمي حول استخدام Dev Mode من Figma دليلًا شاملًا للمصمّمين والمطوّرين كي يتعاونوا بكفاءة، بما يضمن التسليم الدقيق لـ <strong>design specs (مواصفات التصميم)</strong>. ويهدف هذا الدرس إلى تزويد الطرفين بالمعرفة اللازمة لاستخدام Dev Mode بفاعلية، وجسر الفجوة بين التصميم والتطوير.</p>
<p><img src="/arabic-cs-library/images/kinney/72525c3e165a860a.webp" alt="Dev Mode في شريط أدوات Figma"></p>
<h2 id="the-dev-mode-toolbar-شريط-أدوات-وضع-المطور"><bdi>The Dev Mode toolbar </bdi>(شريط أدوات وضع المطوّر)</h2>
<p>في شريط الأدوات هذا، سترى الخيارات التالية:</p>
<ul>
<li><strong>Inspect</strong>: تتيح لك هذه الأداة النقر على عناصر المكوّنات التي تحاول تنفيذها وفحصها.</li>
<li><strong>Measure</strong>: تسهّل هذه الأداة — كما قد تتوقّع — قياس المسافات بين العناصر.</li>
<li><strong>Annotate</strong>: تتيح لك هذه الأداة إضافة تعليقات توضيحية على أجزاء مختلفة من تصميم المكوّن.</li>
<li><strong>Comment</strong>: يتيح لك هذا إضافة تعليقات و/أو إجراء نقاش.</li>
</ul>
<h3 id="navigating-the-interface-التنقل-في-الواجهة"><bdi>Navigating the interface </bdi>(التنقّل في الواجهة)</h3>
<ul>
<li><strong>استكشف الواجهة</strong>: تعرّف على واجهة Dev Mode، مع ملاحظة التخطيط ولوحة الخصائص وقسم مقتطفات الشيفرة.</li>
</ul>
<h3 id="understanding-design-specs-فهم-مواصفات-التصميم"><bdi>Understanding design specs </bdi>(فهم مواصفات التصميم)</h3>
<p>يوفّر Dev Mode معلومات مفصّلة عن العناصر داخل التصميم، بما في ذلك:</p>
<ul>
<li><strong>القياسات والتخطيط</strong>: تعلّم كيفية عرض القياسات والتباعد ومعلومات التخطيط وتفسيرها.</li>
<li><strong>الألوان والأنماط</strong>: اكتشف كيفية الوصول إلى قيم الألوان والتدرّجات وأنماط النص، مع خيارات لنسخ القيم بصيغ متعددة (مثل HEX وRGB).</li>
<li><strong>الخطوط</strong>: افهم مواصفات الخطوط، مثل عائلة الخط وحجمه وارتفاع السطر والتباعد.</li>
<li><strong>الأصول</strong>: استكشف كيفية تنزيل الأصول مثل الأيقونات والصور مباشرة من Figma.</li>
</ul>
<h2 id="from-design-to-development-من-التصميم-إلى-التطوير"><bdi>From design to development </bdi>(من التصميم إلى التطوير)</h2>
<ol>
<li><strong>اختر عنصر تصميم</strong>: حدّد عنصرًا من ملف تصميم في Figma، مثل زر أو شريط تنقّل.</li>
<li><strong>حلّل المواصفات</strong>: استخدم Dev Mode لمراجعة كل المواصفات ذات الصلة، بما في ذلك الأبعاد والألوان والخطوط.</li>
<li><strong>صدّر مقتطفات الشيفرة</strong>: صدّر مقتطفات الشيفرة اللازمة لبيئة التطوير لديك.</li>
<li><strong>نفّذ في الشيفرة</strong>: استخدم المواصفات والمقتطفات المُصدَّرة لإعادة إنشاء عنصر التصميم في مشروع التطوير لديك.</li>
<li><strong>قارن وعدّل</strong>: قارن تنفيذك بالتصميم الأصلي في Figma، وعدّل حسب الحاجة للوصول إلى مطابقة دقيقة.</li>
</ol>
`,g={book:n,chapter:e,chapterTitle:t,slug:o,title:i,headings:s,html:d};export{n as book,e as chapter,t as chapterTitle,g as default,s as headings,d as html,o as slug,i as title};
