const e="backend-first-principles",a="rest-design",t="تصميم واجهة REST كاملة",n="naming-and-docs",i="الاتساق: أهم صفة في واجهتك",s=[{depth:2,id:"paths-that-look-alike-because-the-meaning-is-alike-مسارات-تتشابه-لأن-المعنى-يتشابه",text:"Paths that look alike because the meaning is alike (مسارات تتشابه لأن المعنى يتشابه)"},{depth:2,id:"do-not-change-field-names-لا-تغير-أسماء-الحقول",text:"Do not change field names (لا تُغيّر أسماء الحقول)"},{depth:2,id:"arrange-your-tools-the-way-you-arranged-your-interface-رتب-أدواتك-كما-رتبت-واجهتك",text:"Arrange your tools the way you arranged your interface (رتّب أدواتك كما رتّبت واجهتك)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],r=`<h2 id="paths-that-look-alike-because-the-meaning-is-alike-مسارات-تتشابه-لأن-المعنى-يتشابه"><bdi>Paths that look alike because the meaning is alike </bdi>(مسارات تتشابه لأن المعنى يتشابه)</h2>
<p>حين تنتهي من المورد الأول، تنتقل إلى الثاني، فتجده يسير على النسق نفسه: اسم المجموعة جمعًا بحروف صغيرة، ثم المعرّف للمورد الواحد، ثم نفس الأفعال على نفس الأشكال. وهذا التشابه ليس كسلًا في التصميم، بل هو ما يجعل الواجهة تُتعلَّم مرة واحدة.</p>
<h2 id="do-not-change-field-names-لا-تغير-أسماء-الحقول"><bdi>Do not change field names </bdi>(لا تُغيّر أسماء الحقول)</h2>
<p>الخطأ الذي يحذر منه المؤلف: أن تسمّي الحقل في مورد <code>description</code> وفي آخر <code>dsc</code>. من يقرأ التوثيق مرة يعرف الأول، ثم يُفاجأ بالثاني في الخطأ التالي. والقاعدة أن تُبقى أسماء الحقول كما هي عبر الموارد كلها، وأن تُرتب الطلبات والاستجابات بالشكل نفسه.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/rest-design--naming-and-docs--consistency.jpg" alt="عرض المؤلف لطلب إنشاء مشروع في أداة استدعاء الواجهة: الحقول نفسها التي استعملها المورد السابق، ومعها معرّف المنظمة"></p>
<h2 id="arrange-your-tools-the-way-you-arranged-your-interface-رتب-أدواتك-كما-رتبت-واجهتك"><bdi>Arrange your tools the way you arranged your interface </bdi>(رتّب أدواتك كما رتّبت واجهتك)</h2>
<p>ومن العادات العملية التي يعرضها: أن تُرتّب طلبات كل مورد في مجلد داخل أداة استدعاء الواجهة، فيصير المجلد نفسه خريطة للواجهة، ويصير استدعاء أي طلب بعد شهور أمرًا سهلًا.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=RG6q57DwV8Y&amp;t=5940s">الفيديو على يوتيوب</a></li>
<li><a href="https://restfulapi.net/resource-naming/">قواعد تسمية الموارد في REST</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9110.html">مواصفة HTTP الدلالية، RFC 9110</a></li>
</ul>
`,o={book:e,chapter:a,chapterTitle:t,slug:n,title:i,headings:s,html:r};export{e as book,a as chapter,t as chapterTitle,o as default,s as headings,r as html,n as slug,i as title};
