const t="backend-first-principles",e="databases",s="إتقان قواعد البيانات مع Postgres",a="index",i="لماذا تحتاج الخلفية إلى قاعدة بيانات",n=[{depth:2,id:"what-survives-after-the-application-closes-ما-يبقى-بعد-أن-تغلق-التطبيق",text:"What survives after the application closes (ما يبقى بعد أن تُغلق التطبيق)"},{depth:2,id:"quotdatabasequot-is-a-wider-word-than-you-think-كلمة-قاعدة-بيانات-أوسع-مما-تظن",text:"&quot;Database&quot; is a wider word than you think (كلمة «قاعدة بيانات» أوسع مما تظن)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],r=`<h2 id="what-survives-after-the-application-closes-ما-يبقى-بعد-أن-تغلق-التطبيق"><bdi>What survives after the application closes </bdi>(ما يبقى بعد أن تُغلق التطبيق)</h2>
<p>تخيّل قائمة مهام: تضيف بندًا، وتؤشّر عليه، ثم تغلق التطبيق وتفتحه بعد ساعة فتجد كل شيء في مكانه. أين كانت هذه الحالة في تلك الساعة؟ ليست في ذاكرة البرنامج، لأنها تفرغ عند الإغلاق. إنها في قرص.</p>
<p>ويبدأ المؤلف من هذا الفرق: الذاكرة الرئيسية سريعة لكنها صغيرة وتذهب مع الطاقة، والقرص أبطأ لكنه أكبر بكثير ويبقى. ولهذا كان التخزين الدائم هو أرض قواعد البيانات.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/databases--index--storage.jpg" alt="رسم المؤلف في مقدمة الدرس عن مكان التخزين بين الذاكرة والقرص"></p>
<h2 id="quotdatabasequot-is-a-wider-word-than-you-think-كلمة-قاعدة-بيانات-أوسع-مما-تظن">&quot;Database&quot; is a wider word than you think (كلمة «قاعدة بيانات» أوسع مما تظن)</h2>
<p>قائمة أسماء، أو ملف نصّي تدوّن فيه ملاحظاتك، كلها صور من حفظ البيانات. لكن حين نقول «قاعدة بيانات» في هندسة الخلفية، نعني تحديدًا القواعد المبنية على القرص، التي تديرها برمجية متخصصة نيابةً عنك.</p>
<p>والفرق ليس في الحفظ وحده، بل في كل ما تحتاجه بعد الحفظ: أن تجد بسرعة، وأن تمنع البيانات المتناقضة، وأن تصمد حين يكتب اثنان في اللحظة نفسها.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=F7Vwp2Xo5Do&amp;t=0s">الفيديو على يوتيوب</a></li>
<li><a href="https://www.postgresql.org/docs/current/">توثيق PostgreSQL الرسمي</a></li>
<li><a href="https://www.postgresql.org/docs/current/ddl-constraints.html">القيود في PostgreSQL</a></li>
</ul>
`,o={book:t,chapter:e,chapterTitle:s,slug:a,title:i,headings:n,html:r};export{t as book,e as chapter,s as chapterTitle,o as default,n as headings,r as html,a as slug,i as title};
