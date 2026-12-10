const e="backend-first-principles",t="object-storage",s="تخزين الكائنات: ما تحتاج معرفته، الجزء الأول",a="storage-types",o="ثلاثة أنواع من التخزين",i=[{depth:2,id:"block-storage-a-primitive-interface-التخزين-الكتلي-واجهة-بدائية",text:"Block storage: a primitive interface (التخزين الكتلي: واجهة بدائية)"},{depth:2,id:"the-file-system-a-tree-and-locks-نظام-الملفات-شجرة-وأقفال",text:"The file system: a tree and locks (نظام الملفات: شجرة وأقفال)"},{depth:2,id:"object-storage-a-key-and-a-value-تخزين-الكائنات-مفتاح-وقيمة",text:"Object storage: a key and a value (تخزين الكائنات: مفتاح وقيمة)"},{depth:2,id:"how-to-choose-كيف-تختار",text:"How to choose (كيف تختار)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],c=`<h2 id="block-storage-a-primitive-interface-التخزين-الكتلي-واجهة-بدائية"><bdi>Block storage: a primitive interface </bdi>(التخزين الكتلي: واجهة بدائية)</h2>
<p>أبسط صورة للتخزين أن تعطيك المنصّة مصفوفة من الكتل ذات حجم ثابت، وأنت تبني عليها ما تشاء. هذه هي الكتلة كما يراها نظام التشغيل، ومنها تُبنى أنظمة الملفات الشائعة.</p>
<p>والواجهة هنا بدائية بقصد: قراءة كتلة وكتابة كتلة. وكل ما فوقها، من مجلّدات وأذونات وأقفال، تبنيه أنت أو يبنيه نظام الملفات. ولذلك يكون الزمن هنا الأقل: أجزاء من الملّي ثانية.</p>
<h2 id="the-file-system-a-tree-and-locks-نظام-الملفات-شجرة-وأقفال"><bdi>The file system: a tree and locks </bdi>(نظام الملفات: شجرة وأقفال)</h2>
<p>فوق الكتل يأتي نظام الملفات، فيمنحك الشجرة المألوفة: مجلّدات وملفات وأسماء وأذونات. وهو الذي يعطيك الأقفال: عمليتان تكتبان الملف نفسه تحتاجان إلى اتفاق، وإلا تداخلت الكتابتان.</p>
<p>والقفل نفسه هو ما يصعب توسيعه أفقيًّا: الأقفال تحتاج مكانًا واحدًا يعرف من يملكها، فتخزين الملفات المشترك بين عشرات النسخ يبقى نقطة تنسيق.</p>
<h2 id="object-storage-a-key-and-a-value-تخزين-الكائنات-مفتاح-وقيمة"><bdi>Object storage: a key and a value </bdi>(تخزين الكائنات: مفتاح وقيمة)</h2>
<p>النوع الثالث يتخلّى عن الشجرة والأقفال معًا: تخزين مسطّح، فيه مفتاح يُشير إلى بايتات، وعمليات عبر الشبكة: ضع، اجلب، احذف.</p>
<p>وما يخسره في الواجهة يربحه في التوسّع: أي نسخة من أي مكان تستطيع أن تخدم أي طلب، بلا تنسيق ولا قفل. والثمن أن التعديل الجزئي غير موجود: الكائن يُكتب كاملًا أو يُستبدل كاملًا، والزمن أعلى من القرص المحلّي.</p>
<pre><code class="language-text">block storage   : fixed-size blocks, you build the filesystem on top
file system     : directories, names, locks, shared between machines
object storage  : flat keys over HTTP, whole-object writes, no locks
</code></pre>
<h2 id="how-to-choose-كيف-تختار"><bdi>How to choose </bdi>(كيف تختار)</h2>
<p>القاعدة العملية: القرص المحلّي لما هو مؤقّت ويُعاد بناؤه، ونظام الملفات لما يحتاج شجرة وأقفالًا وسرعة عالية، وتخزين الكائنات لكل ما يجب أن يبقى ويُشارَك ويُنزَّل عبر الشبكة: صور، فيديوهات، نسخ احتياطية، ملفات المستخدمين.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/object-storage--storage-types--three-kinds.jpg" alt="رسم المؤلف على السبورة يكتب فيه الأنواع الثلاثة، وتحت نظام الملفات عمليتان تكتبان الملف نفسه وتحتاجان قفلًا"></p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=Ie0TjKI9cDI&amp;t=1290s">الفيديو على يوتيوب</a></li>
<li><a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html">مقدّمة إلى إس ثري في توثيق أمازون</a></li>
</ul>
`,n={book:e,chapter:t,chapterTitle:s,slug:a,title:o,headings:i,html:c};export{e as book,t as chapter,s as chapterTitle,n as default,i as headings,c as html,a as slug,o as title};
