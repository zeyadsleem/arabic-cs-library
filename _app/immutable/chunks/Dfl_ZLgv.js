const e="hello-algo",n="chapter_data_structure",i="Data Structures",o="exercises",t="Exercises (تمارين)",d=[{depth:2,id:"concept-review-مراجعة-المفاهيم",text:"Concept Review (مراجعة المفاهيم)"},{depth:3,id:"data-relationships-in-everyday-situations-علاقات-البيانات-في-المواقف-اليومية",text:"Data Relationships in Everyday Situations (علاقات البيانات في المواقف اليومية)"},{depth:3,id:"storing-a-logical-order-in-memory-تخزين-ترتيب-منطقي-في-الذاكرة",text:"Storing a Logical Order in Memory (تخزين ترتيب منطقي في الذاكرة)"},{depth:3,id:"data-types-and-structures-in-homework-records-أنواع-البيانات-وبنياتها-في-سجلات-الواجبات",text:"Data Types and Structures in Homework Records (أنواع البيانات وبنياتها في سجلات الواجبات)"},{depth:2,id:"programming-exercises-تمارين-برمجية",text:"Programming Exercises (تمارين برمجية)"},{depth:3,id:"count-the-1s-in-a-binary-representation-عد-الآحاد-في-التمثيل-الثنائي",text:"Count the 1s in a Binary Representation (عدّ الآحاد في التمثيل الثنائي)"}],l=`<h2 id="concept-review-مراجعة-المفاهيم"><bdi>Concept Review </bdi>(مراجعة المفاهيم)</h2>
<h3 id="data-relationships-in-everyday-situations-علاقات-البيانات-في-المواقف-اليومية"><bdi>Data Relationships in Everyday Situations </bdi>(علاقات البيانات في المواقف اليومية)</h3>
<p>استناداً إلى العلاقات بين البيانات، اختر لكل موقف مما يلي واحداً من «البنية الخطية» و«البنية الشجرية» و«البنية الشبكية»، واشرح السبب:</p>
<!-- numbered-subquestions -->
<ol>
<li>الطلاب واقفون في صف واحد؛ ونحن نأخذ في الاعتبار فقط الجارين المباشرين لكل طالب من الأمام ومن الخلف.</li>
<li>تتنظم المدرسة في مستويات: «مدرسة ← صف دراسي ← فصل».</li>
<li>تربط طرق المدينة العديد من التقاطعات. وقد يفضي تقاطع واحد إلى عدة تقاطعات أخرى، وقد تشكّل الطرق دورات.</li>
</ol>
<div class="note">
<p class="note__title">الإجابة</p>
<ol>
<li>
<p>هذه بنية خطية. فباستثناء الطالب الأول والأخير، يكون كل شخص مجاوراً لشخص واحد فقط من الأمام وشخص واحد من الخلف، لذا تمتد العلاقات على خط واحد.</p>
</li>
<li>
<p>هذه بنية شجرية. فكل فصل يتبع صفاً دراسياً واحداً، وكل صف دراسي يتبع المدرسة، لذا تشكّل العلاقات مستويات من الأعلى إلى الأسفل.</p>
</li>
<li>
<p>هذه بنية شبكية. فالتقاطع قد يتصل بعدة تقاطعات أخرى، وقد تشكّل المسارات دورات، لذا لا يمكن ترتيبها في تسلسل واحد أو هرمية صارمة.</p>
<p>لتحديد بنية ما، افحص أولاً العلاقات بين العناصر لا مقدار المساحة التي تستهلكها في الذاكرة.</p>
</li>
</ol>
</div>
<h3 id="storing-a-logical-order-in-memory-تخزين-ترتيب-منطقي-في-الذاكرة"><bdi>Storing a Logical Order in Memory </bdi>(تخزين ترتيب منطقي في الذاكرة)</h3>
<p>تأمل تخطيطين مبسّطين للذاكرة لتخزين الترتيب المنطقي <code>A → B → C</code>:</p>
<ul>
<li>التخطيط A: تُخزَّن <code>A, B, C</code> في خلايا ذاكرة مرقّمة <code>20, 21, 22</code> على التوالي.</li>
<li>التخطيط B: تُخزَّن <code>A, B, C</code> في خلايا ذاكرة مرقّمة <code>20, 7, 31</code> على التوالي. ويسجّل <code>A</code> موقع <code>B</code>، ويسجّل <code>B</code> موقع <code>C</code>.</li>
</ul>
<!-- numbered-subquestions -->
<ol>
<li>أي التخطيطين يستخدم التخزين في مساحة متصلة، وأيهما يستخدم التخزين في مساحة موزّعة؟</li>
<li>أي التخطيطين أشبه بمصفوفة، وأيهما أشبه بقائمة مترابطة؟</li>
<li>أرقام خلايا الذاكرة في التخطيط B ليست بترتيب متزايد. فلماذا يظل قادراً على تمثيل الترتيب المنطقي <code>A → B → C</code>؟</li>
</ol>
<div class="note">
<p class="note__title">الإجابة</p>
<ol>
<li>
<p>يستخدم التخطيط A خلايا ذاكرة متتالية، لذا يعتمد التخزين في مساحة متصلة. أما العقد في التخطيط B فهي موزّعة على مواقع مختلفة، لذا يستخدم التخزين في مساحة موزّعة.</p>
</li>
<li>
<p>التخطيط A أشبه بمصفوفة، والتخطيط B أشبه بقائمة مترابطة.</p>
</li>
<li>
<p>يتحدد الترتيب المنطقي بالروابط المسجّلة بين العقد، لا بالترتيب العددي لأرقام خلايا الذاكرة.
فالموقع الذي يخزّنه <code>A</code> يقود إلى <code>B</code>، ثم يقود الموقع الذي يخزّنه <code>B</code> إلى <code>C</code>، لذا لا يزال بالإمكان زيارة <code>A, B, C</code> بالترتيب.</p>
<p>وهذا يبيّن أيضاً أن البنية المنطقية والبنية الفيزيائية طريقتان مختلفتان للنظر إلى البيانات نفسها.</p>
</li>
</ol>
</div>
<h3 id="data-types-and-structures-in-homework-records-أنواع-البيانات-وبنياتها-في-سجلات-الواجبات"><bdi>Data Types and Structures in Homework Records </bdi>(أنواع البيانات وبنياتها في سجلات الواجبات)</h3>
<p>تسجّل مجموعة دراسية، حسب ترتيب الجلوس، ما إذا كان كل واحد من أربعة طلاب قد سلّم واجبه:</p>
<p><code>[true, false, true, true]</code></p>
<!-- numbered-subquestions -->
<ol>
<li>أي نوع بيانات أساسي يصلح لكل عنصر؟</li>
<li>العناصر الأربعة مرتبة في خط حسب ترتيب الجلوس. فأي بنية منطقية يستخدم هذا؟</li>
<li>لنفترض أن المجموعة سجّلت لاحقاً درجة واجب كل طالب على شكل <code>[90, 0, 85, 100]</code>. فهل يغيّر هذا «نوع المحتوى» للبيانات أم «تنظيمها»؟ اشرح السبب.</li>
</ol>
<div class="note">
<p class="note__title">الإجابة</p>
<ol>
<li>
<p>يمثّل كل عنصر «نعم» أو «لا» فقط، لذا يصلح النوع المنطقي <code>bool</code>.</p>
</li>
<li>
<p>العناصر مرتبة حسب ترتيب الجلوس، مشكّلة بنية خطية يمكن تخزينها في مصفوفة.</p>
</li>
<li>
<p>يتغير نوع المحتوى: تتحول العناصر من قيم منطقية إلى أعداد صحيحة. أما التنظيم فلا يتغير.
فما زالت البيانات مرتبة في خط حسب ترتيب الجلوس، ويمكن تخزينها في مصفوفة، وهي بنية خطية.</p>
<p>يصف نوع البيانات الأساسي «ما يُخزَّن»، بينما تصف بنية البيانات «كيف تُنظَّم البيانات».</p>
</li>
</ol>
</div>
<div class="exercises"><h2 id="programming-exercises-تمارين-برمجية"><bdi>Programming Exercises </bdi>(تمارين برمجية)</h2>
<h3 id="count-the-1s-in-a-binary-representation-عد-الآحاد-في-التمثيل-الثنائي"><bdi>Count the 1s in a Binary Representation </bdi>(عدّ الآحاد في التمثيل الثنائي)</h3>
<p>بمعطى عدد صحيح غير سالب <code>n</code>، عُدّ عدد الآحاد في تمثيله الثنائي.</p>
<p>استخدم العمليات على البتات. ولا تحوّل التمثيل الثنائي إلى سلسلة نصية أو تستخدم دالة مدمجة تعدّ الآحاد مباشرةً.</p>
<div class="note">
<p class="note__title">تلميحات</p>
<ol>
<li>n &amp; 1 يستخرج البت الأقصى يميناً في n، وهو ما يخبرك ما إذا كان هذا البت يساوي 1</li>
<li>الإزاحة إلى اليمين بمقدار واحد تتخلص من البت الأقصى يميناً الحالي؛ وتستخدم معظم اللغات المعامل &gt;&gt;</li>
<li>بعد تنفيذ الطريقة التي تفحص بتاً واحداً وتزيحه في كل مرة، لاحظ أن n &amp; (n - 1) يحوّل البت 1 الأقصى يميناً في n إلى 0</li>
</ol>
</div>
<p><a href="https://leetcode.com/problems/number-of-1-bits/">LeetCode</a>{ .rounded-button .exercise-button target=&quot;_blank&quot; rel=&quot;noopener noreferrer&quot; }</p>
</div>`,s={book:e,chapter:n,chapterTitle:i,slug:o,title:t,headings:d,html:l};export{e as book,n as chapter,i as chapterTitle,s as default,d as headings,l as html,o as slug,t as title};
