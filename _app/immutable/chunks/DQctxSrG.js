const t="backend-first-principles",s="databases",e="إتقان قواعد البيانات مع Postgres",a="data-modeling",n="لماذا لا يكفي ملف نصّي",i=[{depth:2,id:"الفكرة-التي-تبدو-بسيطة",text:"الفكرة التي تبدو بسيطة"},{depth:2,id:"حين-يكتب-اثنان-في-الوقت-نفسه",text:"حين يكتب اثنان في الوقت نفسه"},{depth:2,id:"المراجع",text:"المراجع"}],p=`<h2 id="الفكرة-التي-تبدو-بسيطة">الفكرة التي تبدو بسيطة</h2>
<p>لو كان كل ما تحتاجه هو الحفظ، لكتبت صفوفك في ملف نصّي وفصلت الحقول بفاصلة. ويعرض المؤلف هذا الحل ويشرح لماذا ينهار عمليًا: لقراءة سجل واحد عليك أن تمرّ على الملف كله، وتفصل الأسطر، وتقارن الحقول. وهذا بطيء بقدر ما يكبر الملف.</p>
<p>ثم المشكلة الأخطر: لا أنواع ولا قيود. كل شيء نص، فالملف يقبل في حقل المبلغ أي شيء، ولا يستطيع أن يمنعك من كتابة قيمة لا معنى لها.</p>
<h2 id="حين-يكتب-اثنان-في-الوقت-نفسه">حين يكتب اثنان في الوقت نفسه</h2>
<p>والانهيار الثالث يظهر تحت التزامن: شخصان قرآ الملف ليعدّلا حقلًا، وكل واحد كتب نسخته كاملة، فذهبت تعديلات الآخر. وملف واحد لا يحمل قواعد تحمي من ذلك.</p>
<p>ولهذا وُجدت برمجيات إدارة القواعد: تتولى الأنواع والقيود والصلاحيات والمستخدمين والأدوار، وتتولى التزامن بدلًا منك.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/databases--data-modeling--textfile.jpg" alt="رسم المؤلف: برمجية إدارة القواعد مقابل ملف نصّي، وأول مشكلة فيه هي تحليل الأسطر"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=F7Vwp2Xo5Do&amp;t=660s">الفيديو على يوتيوب</a></li>
<li><a href="https://www.postgresql.org/docs/current/">توثيق PostgreSQL الرسمي</a></li>
<li><a href="https://www.postgresql.org/docs/current/ddl-constraints.html">القيود في PostgreSQL</a></li>
</ul>
`,o={book:t,chapter:s,chapterTitle:e,slug:a,title:n,headings:i,html:p};export{t as book,s as chapter,e as chapterTitle,o as default,i as headings,p as html,a as slug,n as title};
