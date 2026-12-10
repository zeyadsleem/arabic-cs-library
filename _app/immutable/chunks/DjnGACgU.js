const e="backend-first-principles",t="rest-design",r="تصميم واجهة REST كاملة",i="resources-and-paths",a="الموارد والمسارات والقدرة على التكرار",n=[{depth:2,id:"from-the-name-to-the-path-من-الاسم-إلى-المسار",text:"From the name to the path (من الاسم إلى المسار)"},{depth:2,id:"the-ability-to-repeat-القدرة-على-التكرار",text:"The ability to repeat (القدرة على التكرار)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],o=`<h2 id="from-the-name-to-the-path-من-الاسم-إلى-المسار"><bdi>From the name to the path </bdi>(من الاسم إلى المسار)</h2>
<p>يبدأ التصميم من المورد: كتاب، لا كتب. ثم يُصاغ اسمه في المسار بحروف صغيرة، لأنه سيسافر بين بيئات كثيرة، والحروف الكبيرة تتفاوت في تفسيرها بينها. فـ<code>Harry Potter</code> يصير <code>harry-potter</code>، ويوضع بعد اسم المجموعة.</p>
<p>وللمسار مستويان: مجموعة الموارد، ثم مورد واحد منها بمعرّفه. وهذا التدرّج هو ما يجعل المسار مقروءًا بلا شرح.</p>
<h2 id="the-ability-to-repeat-القدرة-على-التكرار"><bdi>The ability to repeat </bdi>(القدرة على التكرار)</h2>
<p>ثم ينتقل المؤلف إلى مفهوم نظري مهم: القدرة على التكرار. ومعناها أن تكرار الفعل لا يغيّر النتيجة: أن تفعله مرة أو ألف مرة، تبقى الحالة كما هي.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/rest-design--resources-and-paths--idempotency.jpg" alt="عرض المؤلف لمفهوم القدرة على التكرار وهو يشرحه"></p>
<p>وهنا يفترق سلوك الأفعال: <code>GET</code> يقرأ ولا يغيّر، فتكراره آمن، ولو تغيّرت النتيجة بين نداءين فلأن غيره كتب. و<code>PATCH</code> يعدّل حقولًا بعينها، و<code>PUT</code> يستبدل المورد كله، و<code>DELETE</code> يحذف. ولكل فعل معناه الذي يجب أن يطابق ما تفعله حقًا، لا ما يسهل كتابته.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=RG6q57DwV8Y&amp;t=1740s">الفيديو على يوتيوب</a></li>
<li><a href="https://restfulapi.net/resource-naming/">قواعد تسمية الموارد في REST</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9110.html">مواصفة HTTP الدلالية، RFC 9110</a></li>
</ul>
`,c={book:e,chapter:t,chapterTitle:r,slug:i,title:a,headings:n,html:o};export{e as book,t as chapter,r as chapterTitle,c as default,n as headings,o as html,i as slug,a as title};
