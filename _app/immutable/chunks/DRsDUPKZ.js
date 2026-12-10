const e="backend-first-principles",t="databases",s="إتقان قواعد البيانات مع Postgres",i="data-modeling",a="لماذا لا يكفي ملف نصّي",n=[{depth:2,id:"the-idea-that-looks-simple-الفكرة-التي-تبدو-بسيطة",text:"The idea that looks simple (الفكرة التي تبدو بسيطة)"},{depth:2,id:"when-two-write-at-the-same-time-حين-يكتب-اثنان-في-الوقت-نفسه",text:"When two write at the same time (حين يكتب اثنان في الوقت نفسه)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],o=`<h2 id="the-idea-that-looks-simple-الفكرة-التي-تبدو-بسيطة"><bdi>The idea that looks simple </bdi>(الفكرة التي تبدو بسيطة)</h2>
<p>لو كان كل ما تحتاجه هو الحفظ، لكتبت صفوفك في ملف نصّي وفصلت الحقول بفاصلة. ويعرض المؤلف هذا الحل ويشرح لماذا ينهار عمليًا: لقراءة سجل واحد عليك أن تمرّ على الملف كله، وتفصل الأسطر، وتقارن الحقول. وهذا بطيء بقدر ما يكبر الملف.</p>
<p>ثم المشكلة الأخطر: لا أنواع ولا قيود. كل شيء نص، فالملف يقبل في حقل المبلغ أي شيء، ولا يستطيع أن يمنعك من كتابة قيمة لا معنى لها.</p>
<h2 id="when-two-write-at-the-same-time-حين-يكتب-اثنان-في-الوقت-نفسه"><bdi>When two write at the same time </bdi>(حين يكتب اثنان في الوقت نفسه)</h2>
<p>والانهيار الثالث يظهر تحت التزامن: شخصان قرآ الملف ليعدّلا حقلًا، وكل واحد كتب نسخته كاملة، فذهبت تعديلات الآخر. وملف واحد لا يحمل قواعد تحمي من ذلك.</p>
<p>ولهذا وُجدت برمجيات إدارة القواعد: تتولى الأنواع والقيود والصلاحيات والمستخدمين والأدوار، وتتولى التزامن بدلًا منك.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/databases--data-modeling--textfile.jpg" alt="رسم المؤلف: برمجية إدارة القواعد مقابل ملف نصّي، وأول مشكلة فيه هي تحليل الأسطر"></p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=F7Vwp2Xo5Do&amp;t=660s">الفيديو على يوتيوب</a></li>
<li><a href="https://www.postgresql.org/docs/current/">توثيق PostgreSQL الرسمي</a></li>
<li><a href="https://www.postgresql.org/docs/current/ddl-constraints.html">القيود في PostgreSQL</a></li>
</ul>
`,r={book:e,chapter:t,chapterTitle:s,slug:i,title:a,headings:n,html:o};export{e as book,t as chapter,s as chapterTitle,r as default,n as headings,o as html,i as slug,a as title};
