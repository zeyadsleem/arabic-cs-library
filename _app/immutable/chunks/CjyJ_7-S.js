const e="backend-first-principles",t="rest-design",c="تصميم واجهة REST كاملة",s="resources-and-paths",n="الموارد والمسارات والقدرة على التكرار",r=[{depth:2,id:"من-الاسم-إلى-المسار",text:"من الاسم إلى المسار"},{depth:2,id:"القدرة-على-التكرار",text:"القدرة على التكرار"},{depth:2,id:"المراجع",text:"المراجع"}],i=`<h2 id="من-الاسم-إلى-المسار">من الاسم إلى المسار</h2>
<p>يبدأ التصميم من المورد: كتاب، لا كتب. ثم يُصاغ اسمه في المسار بحروف صغيرة، لأنه سيسافر بين بيئات كثيرة، والحروف الكبيرة تتفاوت في تفسيرها بينها. فـ<code>Harry Potter</code> يصير <code>harry-potter</code>، ويوضع بعد اسم المجموعة.</p>
<p>وللمسار مستويان: مجموعة الموارد، ثم مورد واحد منها بمعرّفه. وهذا التدرّج هو ما يجعل المسار مقروءًا بلا شرح.</p>
<h2 id="القدرة-على-التكرار">القدرة على التكرار</h2>
<p>ثم ينتقل المؤلف إلى مفهوم نظري مهم: القدرة على التكرار. ومعناها أن تكرار الفعل لا يغيّر النتيجة: أن تفعله مرة أو ألف مرة، تبقى الحالة كما هي.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/rest-design--resources-and-paths--idempotency.jpg" alt="عرض المؤلف لمفهوم القدرة على التكرار وهو يشرحه"></p>
<p>وهنا يفترق سلوك الأفعال: <code>GET</code> يقرأ ولا يغيّر، فتكراره آمن، ولو تغيّرت النتيجة بين نداءين فلأن غيره كتب. و<code>PATCH</code> يعدّل حقولًا بعينها، و<code>PUT</code> يستبدل المورد كله، و<code>DELETE</code> يحذف. ولكل فعل معناه الذي يجب أن يطابق ما تفعله حقًا، لا ما يسهل كتابته.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=RG6q57DwV8Y&amp;t=1740s">الفيديو على يوتيوب</a></li>
<li><a href="https://restfulapi.net/resource-naming/">قواعد تسمية الموارد في REST</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9110.html">مواصفة HTTP الدلالية، RFC 9110</a></li>
</ul>
`,o={book:e,chapter:t,chapterTitle:c,slug:s,title:n,headings:r,html:i};export{e as book,t as chapter,c as chapterTitle,o as default,r as headings,i as html,s as slug,n as title};
