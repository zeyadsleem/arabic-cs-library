const e="hello-algo",n="chapter_tree",t="Tree",l="exercises",o="Exercises (تمارين)",i=[{depth:2,id:"concept-review-مراجعة-المفاهيم",text:"Concept Review (مراجعة المفاهيم)"},{depth:3,id:"complete-full-and-perfect-binary-trees-الأشجار-الثنائية-الكاملة-والممتلئة-والتامة",text:"Complete, Full, and Perfect Binary Trees (الأشجار الثنائية الكاملة والممتلئة والتامة)"},{depth:3,id:"three-traversal-orders-for-the-same-tree-أوامر-الاجتياز-الثلاثة-للشجرة-نفسها",text:"Three Traversal Orders for the Same Tree (أوامر الاجتياز الثلاثة للشجرة نفسها)"},{depth:3,id:"compare-two-binary-search-trees-مقارنة-شجرتي-بحث-ثنائيتين",text:"Compare Two Binary Search Trees (مقارنة شجرتي بحث ثنائيتين)"},{depth:2,id:"programming-exercises-تمارين-برمجية",text:"Programming Exercises (تمارين برمجية)"},{depth:3,id:"maximum-depth-of-a-binary-tree-أقصى-عمق-لشجرة-ثنائية",text:"Maximum Depth of a Binary Tree (أقصى عمق لشجرة ثنائية)"},{depth:3,id:"traverse-a-binary-tree-level-by-level-اجتياز-شجرة-ثنائية-مستوى-بمستوى",text:"Traverse a Binary Tree Level by Level (اجتياز شجرة ثنائية مستوى بمستوى)"},{depth:3,id:"kth-smallest-element-in-a-binary-search-tree-أصغر-عنصر-من-الرتبة-k-في-شجرة-بحث-ثنائية",text:"Kth Smallest Element in a Binary Search Tree (أصغر عنصر من الرتبة k في شجرة بحث ثنائية)"}],r=`<h2 id="concept-review-مراجعة-المفاهيم"><bdi>Concept Review </bdi>(مراجعة المفاهيم)</h2>
<h3 id="complete-full-and-perfect-binary-trees-الأشجار-الثنائية-الكاملة-والممتلئة-والتامة"><bdi>Complete, Full, and Perfect Binary Trees </bdi>(الأشجار الثنائية الكاملة والممتلئة والتامة)</h3>
<p>تمثّل المصفوفتان التاليتان شجرتين ثنائيتين بترتيب المستويات، حيث تشير <code>None</code> إلى موضع فارغ:</p>
<ul>
<li>الشجرة A: <code>[1, 2, 3, 4, 5, 6]</code></li>
<li>الشجرة B: <code>[1, 2, 3, None, None, 6, 7]</code></li>
</ul>
<!-- numbered-subquestions -->
<ol>
<li>أي الشجرتين شجرة ثنائية كاملة؟</li>
<li>أي الشجرتين شجرة ثنائية ممتلئة، أي أن كل عقدة غير ورقية لها ابنان؟</li>
<li>هل أي من الشجرتين شجرة ثنائية تامة؟ اشرح السبب لكل شجرة.</li>
</ol>
<div class="note">
<p class="note__title">الإجابة</p>
<ol>
<li>
<p>الشجرة A شجرة ثنائية كاملة. فمستواها الأدنى فقط غير ممتلئ، وعقد ذلك المستوى تشغل مواضع متتالية من اليسار إلى اليمين.
والشجرة B ليست كاملة لأن في المستوى الأدنى مواضع فارغة على اليسار بينما تظهر عقد على اليمين.</p>
</li>
<li>
<p>الشجرة B شجرة ثنائية ممتلئة: فللعقدتين 1 و3 ابنان لكل منهما، وجميع العقد الأخرى أوراق.
والشجرة A ليست ممتلئة لأن العقدة 3 لها ابن واحد فقط هو ابنها الأيسر 6.</p>
</li>
<li>
<p>لا توجد أي من الشجرتين شجرة ثنائية تامة لأن المستوى الأدنى في كل شجرة غير ممتلئ بالكامل.</p>
</li>
</ol>
</div>
<h3 id="three-traversal-orders-for-the-same-tree-أوامر-الاجتياز-الثلاثة-للشجرة-نفسها"><bdi>Three Traversal Orders for the Same Tree </bdi>(أوامر الاجتياز الثلاثة للشجرة نفسها)</h3>
<p>خزّن المصفوفة <code>[1, 2, 3, 4, 5, 6, 7]</code> بترتيب المستويات في شجرة ثنائية كاملة.</p>
<!-- numbered-subquestions -->
<ol>
<li>ارسم الشجرة.</li>
<li>اكتب متتاليات الاجتياز المسبق والاجتياز الداخلي والاجتياز اللاحق لها.</li>
<li>في متتالية الاجتياز الداخلي، أي أجزاء الشجرة تقابل المتتاليتين الفرعيتين على يسار العقدة الجذرية 1 وعلى يمينها؟</li>
</ol>
<div class="note">
<p class="note__title">الإجابة</p>
<ol>
<li>
<p>الشجرة هي:</p>
<pre><code class="language-text">      1
    /   \\
   2     3
  / \\   / \\
 4   5 6   7
</code></pre>
</li>
<li>
<p>الاجتياز المسبق هو <code>1, 2, 4, 5, 3, 6, 7</code>؛
والاجتياز الداخلي هو <code>4, 2, 5, 1, 6, 3, 7</code>؛
والاجتياز اللاحق هو <code>4, 5, 2, 6, 7, 3, 1</code>.</p>
</li>
<li>
<p>المتتالية <code>4, 2, 5</code> على يسار العقدة الجذرية 1 هي الاجتياز الداخلي للشجرة الفرعية اليسرى؛
والمتتالية <code>6, 3, 7</code> على يمينها هي الاجتياز الداخلي للشجرة الفرعية اليمنى.</p>
</li>
</ol>
</div>
<h3 id="compare-two-binary-search-trees-مقارنة-شجرتي-بحث-ثنائيتين"><bdi>Compare Two Binary Search Trees </bdi>(مقارنة شجرتي بحث ثنائيتين)</h3>
<p>أدرج كل متتالية من المتتاليات التالية من اليسار إلى اليمين في شجرة بحث ثنائية فارغة:</p>
<ul>
<li>المتتالية A: <code>[4, 2, 6, 1, 3, 5, 7]</code></li>
<li>المتتالية B: <code>[1, 2, 3, 4, 5, 6, 7]</code></li>
</ul>
<!-- numbered-subquestions -->
<ol>
<li>لكل شجرة، اكتب العقد التي تُزار عند البحث عن 7.</li>
<li>إذا قيس الارتفاع بعدد الأضلاع من العقدة الجذرية إلى أبعد عقدة ورقية، فما ارتفاع كل شجرة؟</li>
<li>استناداً إلى السؤالين الأولين، هل البحث عن 7 بنفس الكفاءة في الشجرتين؟ اشرح باستخدام شكلي الشجرتين ومساري البحث.</li>
</ol>
<div class="note">
<p class="note__title">الإجابة</p>
<ol>
<li>
<p>في الشجرة المبنية من المتتالية A، يكون مسار البحث <code>4 → 6 → 7</code>.
وفي الشجرة المبنية من المتتالية B، يكون مسار البحث <code>1 → 2 → 3 → 4 → 5 → 6 → 7</code>.</p>
</li>
<li>
<p>كل مستوى في الشجرة الأولى ممتلئ، وارتفاعها 2. أما الشجرة الثانية فلها أبناء يمنيون فقط، وارتفاعها 6.</p>
</li>
<li>
<p>ليس البحث عن 7 بنفس الكفاءة في الشجرتين. فرتيب الإدراج يغيّر شكل شجرة البحث الثنائية وارتفاعها. ويزور البحث 3 عقد فقط في الشجرة الأولى
لكنه يزور العقد السبع كلها في الشجرة الثانية. وكلما زاد ارتفاع الشجرة، زاد عدد العقد التي قد يلزم مقارنتها على طول مسار في أسوأ الحالات.</p>
</li>
</ol>
</div>
<div class="exercises"><h2 id="programming-exercises-تمارين-برمجية"><bdi>Programming Exercises </bdi>(تمارين برمجية)</h2>
<h3 id="maximum-depth-of-a-binary-tree-أقصى-عمق-لشجرة-ثنائية"><bdi>Maximum Depth of a Binary Tree </bdi>(أقصى عمق لشجرة ثنائية)</h3>
<p>تُعطى العقدة الجذرية <code>root</code> لشجرة ثنائية. وتحتوي كل عقدة على قيمة صحيحة ومرجعين إلى ابنيها الأيسر والأيمن.</p>
<p>أقصى عمق هو <strong>عدد العقد</strong> على المسار من العقدة الجذرية إلى أبعد عقدة ورقية. أعد أقصى عمق للشجرة؛ وأقصى عمق لشجرة فارغة هو 0.
استخدم التعاود.</p>
<div class="note">
<p class="note__title">تلميحات</p>
<ol>
<li>يُقاس العمق بعدد العقد في هذا التمرين، لذا فإن شجرة تحتوي على العقدة الجذرية فقط لها أقصى عمق 1</li>
<li>اجعل الدالة التعاودية تعيد أقصى عمق للشجرة الفرعية ذات الجذر عند العقدة الحالية</li>
<li>أعد 0 للعقدة الفارغة؛ وللعقدة غير الفارغة، أعد max(depth(left), depth(right)) + 1</li>
</ol>
</div>
<p><a href="https://leetcode.com/problems/maximum-depth-of-binary-tree/">LeetCode</a>{ .rounded-button .exercise-button target=&quot;_blank&quot; rel=&quot;noopener noreferrer&quot; }</p>
<h3 id="traverse-a-binary-tree-level-by-level-اجتياز-شجرة-ثنائية-مستوى-بمستوى"><bdi>Traverse a Binary Tree Level by Level </bdi>(اجتياز شجرة ثنائية مستوى بمستوى)</h3>
<p>بمعطى العقدة الجذرية <code>root</code> لشجرة ثنائية، استخدم طابوراً لزيارة جميع العقد مستوى بمستوى من الأعلى إلى الأسفل ومن اليسار إلى اليمين داخل كل مستوى.</p>
<p>أعد مصفوفة ثنائية الأبعاد: تخزّن المصفوفة الفرعية الأولى قيم مستوى الجذر، وتخزّن الثانية قيم المستوى التالي، وهكذا.
وإذا كانت الشجرة فارغة، فأعد مصفوفة فارغة.</p>
<div class="note">
<p class="note__title">تلميحات</p>
<ol>
<li>يزور الاجتياز حسب المستويات العقد المُدخلة إلى الطابور أولاً، لذا استخدم طابوراً</li>
<li>في بداية كل جولة، تنتمي جميع العقد الموجودة حالياً في الطابور إلى المستوى نفسه</li>
<li>سجّل أولاً طول الطابور، ثم أخرج عدداً من العقد يساوي ذلك الطول بالضبط وأدخل أبناءها إلى الطابور</li>
</ol>
</div>
<p><a href="https://leetcode.com/problems/binary-tree-level-order-traversal/">LeetCode</a>{ .rounded-button .exercise-button target=&quot;_blank&quot; rel=&quot;noopener noreferrer&quot; }</p>
<h3 id="kth-smallest-element-in-a-binary-search-tree-أصغر-عنصر-من-الرتبة-k-في-شجرة-بحث-ثنائية"><bdi>Kth Smallest Element in a Binary Search Tree </bdi>(أصغر عنصر من الرتبة k في شجرة بحث ثنائية)</h3>
<p>تحتوي شجرة بحث ثنائية على <code>n</code> من العقد بقيم متمايزة.
وإذا رُتبت جميع قيم العقد من الأصغر إلى الأكبر، رُقّمت مواضعها بدءاً من 1.</p>
<p>بمعطى العقدة الجذرية <code>root</code> وعدد صحيح <code>k</code> يحقق <code>1 &lt;= k &lt;= n</code>، أعد القيمة الموجودة في الموضع <code>k</code>.
واعثر على الإجابة مباشرةً أثناء اجتياز داخلي بدلاً من جمع جميع قيم العقد أولاً.</p>
<div class="note">
<p class="note__title">تلميحات</p>
<ol>
<li>يزور الاجتياز الداخلي لشجرة البحث الثنائية قيم العقد من الأصغر إلى الأكبر</li>
<li>يعالج الاجتياز الداخلي الشجرة الفرعية اليسرى، ثم العقدة الحالية، ثم الشجرة الفرعية اليمنى؛ وزد العدّاد عند زيارة العقدة الحالية</li>
<li>عندما يصبح العدّاد مساوياً k لأول مرة، تكون قيمة العقدة الحالية هي الإجابة، فلا حاجة إلى مواصلة الاجتياز</li>
</ol>
</div>
<p><a href="https://leetcode.com/problems/kth-smallest-element-in-a-bst/">LeetCode</a>{ .rounded-button .exercise-button target=&quot;_blank&quot; rel=&quot;noopener noreferrer&quot; }</p>
</div>`,d={book:e,chapter:n,chapterTitle:t,slug:l,title:o,headings:i,html:r};export{e as book,n as chapter,t as chapterTitle,d as default,i as headings,r as html,l as slug,o as title};
