const e="backend-first-principles",n="validation",t="التحقق من البيانات وتحويلها",o="client-vs-server",i="تحقق الواجهة لطيف، وتحقق الخادم أمان",d=[{depth:2,id:"two-jobs-not-one-وظيفتان-لا-وظيفة-واحدة",text:"Two jobs, not one (وظيفتان لا وظيفة واحدة)"},{depth:2,id:"do-not-depend-on-a-client-you-do-not-own-لا-تعتمد-على-عميل-لا-تملكه",text:"Do not depend on a client you do not own (لا تعتمد على عميل لا تملكه)"},{depth:2,id:"the-cost-الثمن",text:"The cost (الثمن)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],s=`<h2 id="two-jobs-not-one-وظيفتان-لا-وظيفة-واحدة"><bdi>Two jobs, not one </bdi>(وظيفتان لا وظيفة واحدة)</h2>
<p>التحقق في الواجهة ليس أمانًا ولا سلامة بيانات، بل تجربة استخدام: أن يعرف المستخدم فورًا أن ما كتبه لا يصلح. والتحقق في الخادم هو الأمان وسلامة البيانات. وهما لا يغني أحدهما عن الآخر.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/validation--client-vs-server--split.jpg" alt="رسم المؤلف: تجربة الاستخدام لا تساوي الأمان، وتحقق الواجهة أمام تحقق الخادم"></p>
<h2 id="do-not-depend-on-a-client-you-do-not-own-لا-تعتمد-على-عميل-لا-تملكه"><bdi>Do not depend on a client you do not own </bdi>(لا تعتمد على عميل لا تملكه)</h2>
<p>لو علّق الخادم أمنه على تحقق الواجهة، لانهار حين يتغيّر العميل. فلواجهتك عملاء كثيرون: تطبيق ويب، وتطبيق هاتف، وأداة تستدعي الواجهة مباشرة بلا واجهة أصلًا، وحينها لا تحقق في الواجهة إطلاقًا.</p>
<p>ولهذا القاعدة: اجعل تحقق الخادم صارمًا ودقيقًا بلا نظر إلى ما سيفعله العميل. تحقق الواجهة رفقٌ بالمستخدم، وتحقق الخادم حماية.</p>
<h2 id="the-cost-الثمن"><bdi>The cost </bdi>(الثمن)</h2>
<p>الصرامة الزائدة تُتعب المستخدم برسائل لا داعي لها، والتساهل يفتح الباب. والموازنة أن يكون الخادم صارمًا، وأن تُصاغ رسائل الرفض بلغة تفهمها الواجهة فتعرضها كما هي.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=qedj_JjjL-U&amp;t=2333s">الفيديو على يوتيوب</a></li>
<li><a href="https://json-schema.org/">موقع JSON Schema الرسمي</a></li>
</ul>
`,c={book:e,chapter:n,chapterTitle:t,slug:o,title:i,headings:d,html:s};export{e as book,n as chapter,t as chapterTitle,c as default,d as headings,s as html,o as slug,i as title};
