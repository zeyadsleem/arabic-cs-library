const n="hello-algo",e="chapter_graph",t="Graph",a="exercises",s="Exercises (تمارين)",d=[{depth:2,id:"concept-review-مراجعة-المفاهيم",text:"Concept Review (مراجعة المفاهيم)"},{depth:3,id:"represent-the-same-graph-in-two-ways-تمثيل-الرسم-البياني-نفسه-بطريقتين",text:"Represent the Same Graph in Two Ways (تمثيل الرسم البياني نفسه بطريقتين)"},{depth:3,id:"breadth-first-and-depth-first-traversal-orders-ترتيبا-الاجتياز-بالعرض-أولا-والاجتياز-بالعمق-أولا",text:"Breadth-First and Depth-First Traversal Orders (ترتيبا الاجتياز بالعرض أولاً والاجتياز بالعمق أولاً)"},{depth:3,id:"can-one-bfs-visit-the-entire-graph-هل-يستطيع-اجتياز-واحد-بالعرض-أولا-زيارة-الرسم-البياني-كاملا",text:"Can One BFS Visit the Entire Graph? (هل يستطيع اجتياز واحد بالعرض أولاً زيارة الرسم البياني كاملاً؟)"},{depth:2,id:"programming-exercises-تمارين-برمجية",text:"Programming Exercises (تمارين برمجية)"},{depth:3,id:"determine-whether-a-path-exists-in-an-undirected-graph-تحديد-وجود-مسار-في-رسم-بياني-غير-موجه",text:"Determine Whether a Path Exists in an Undirected Graph (تحديد وجود مسار في رسم بياني غير موجّه)"}],i=`<h2 id="concept-review-مراجعة-المفاهيم"><bdi>Concept Review </bdi>(مراجعة المفاهيم)</h2>
<h3 id="represent-the-same-graph-in-two-ways-تمثيل-الرسم-البياني-نفسه-بطريقتين"><bdi>Represent the Same Graph in Two Ways </bdi>(تمثيل الرسم البياني نفسه بطريقتين)</h3>
<p>لرسم بياني غير موجّه أربعة رؤوس <code>A, B, C, D</code>، وأضلاعه
<code>A-B, A-C, B-C, C-D</code>.</p>
<!-- numbered-subquestions -->
<ol>
<li>اكتب قائمة التجاور الخاصة به.</li>
<li>املأ مصفوفة التجاور الخاصة به باستخدام 0 و1 فقط.</li>
<li>لتحديد ما إذا كان <code>A</code> و<code>D</code> متصلين مباشرةً، أي تمثيل للرسم البياني يتطلب فحص مدخلة مخزّنة واحدة فقط؟</li>
<li>إذا كان للرسم البياني رؤوس كثيرة لكن أضلاعه قليلة، فأي التمثيلين يستهلك عادةً مساحة أقل؟</li>
</ol>
<div class="note">
<p class="note__title">الإجابة</p>
<ol>
<li>
<p>قائمة التجاور هي:</p>
<pre><code class="language-text">A: B, C
B: A, C
C: A, B, D
D: C
</code></pre>
</li>
<li>
<p>مصفوفة التجاور هي:</p>
<table>
<thead>
<tr>
<th></th>
<th>A</th>
<th>B</th>
<th>C</th>
<th>D</th>
</tr>
</thead>
<tbody>
<tr>
<td>A</td>
<td>0</td>
<td>1</td>
<td>1</td>
<td>0</td>
</tr>
<tr>
<td>B</td>
<td>1</td>
<td>0</td>
<td>1</td>
<td>0</td>
</tr>
<tr>
<td>C</td>
<td>1</td>
<td>1</td>
<td>0</td>
<td>1</td>
</tr>
<tr>
<td>D</td>
<td>0</td>
<td>0</td>
<td>1</td>
<td>0</td>
</tr>
</tbody>
</table>
</li>
<li>
<p>في مصفوفة التجاور، يمكنك فحص الصف <code>A</code> والعمود <code>D</code> مباشرةً، مما يجعلها مناسبة تماماً لتحديد ما إذا كان أي رأسين متصلين مباشرةً.</p>
</li>
<li>
<p>عندما يكون للرسم البياني رؤوس كثيرة لكن أضلاعه قليلة، لا تسجّل قائمة التجاور إلا الأضلاع الموجودة فعلاً. وهي تستهلك عادةً مساحة أقل من مصفوفة التجاور التي تحجز موضعاً لكل زوج من الرؤوس.</p>
</li>
</ol>
</div>
<h3 id="breadth-first-and-depth-first-traversal-orders-ترتيبا-الاجتياز-بالعرض-أولا-والاجتياز-بالعمق-أولا"><bdi>Breadth-First and Depth-First Traversal Orders </bdi>(ترتيبا الاجتياز بالعرض أولاً والاجتياز بالعمق أولاً)</h3>
<p>لرسم بياني غير موجّه رؤوس <code>A, B, C, D, E</code> وأضلاع
<code>A-B, A-C, B-D, C-D, D-E</code>.</p>
<p>ابدأ من A. وكلما وُجدت عدة رؤوس مجاورة غير مزارة، فاخترها بالترتيب الأبجدي:</p>
<!-- numbered-subquestions -->
<ol>
<li>اكتب ترتيب الزيارة في الاجتياز بالعرض أولاً (BFS).</li>
<li>اكتب ترتيب الزيارة في الاجتياز بالعمق أولاً التعاودي (DFS).</li>
<li>لماذا يجب أن يسجّل كلا الاجتيازين الرؤوس التي زُيرت بالفعل؟</li>
</ol>
<div class="note">
<p class="note__title">الإجابة</p>
<ol>
<li>
<p>ترتيب الزيارة في BFS هو <code>A, B, C, D, E</code>. فهو يزور أولاً B وC الواقعين على مسافة ضلع واحد من A،
ثم يزور D وE الأبعد مسافة.</p>
</li>
<li>
<p>ترتيب الزيارة في DFS هو <code>A, B, D, C, E</code>. فهو يدخل مراراً في رأس مجاور غير مزار،
متبعاً أولاً <code>A → B → D → C</code>. وعندما لا يجد C رأساً مجاوراً جديداً، يعود إلى D ثم يزور E.</p>
</li>
<li>
<p>يحتوي الرسم البياني على دورة مثل <code>A-B-D-C-A</code>. فمن دون تسجيل الرؤوس المزارة،
قد يزور الاجتياز الرؤوس نفسها مراراً حول الدورة ولا ينتهي انتهاءً طبيعياً.</p>
</li>
</ol>
</div>
<h3 id="can-one-bfs-visit-the-entire-graph-هل-يستطيع-اجتياز-واحد-بالعرض-أولا-زيارة-الرسم-البياني-كاملا"><bdi>Can One BFS Visit the Entire Graph? </bdi>(هل يستطيع اجتياز واحد بالعرض أولاً زيارة الرسم البياني كاملاً؟)</h3>
<p>لرسم بياني غير موجّه رؤوس <code>A, B, C, D, E, F</code>، وله الأضلاع
<code>A-B, B-C, D-E</code> فقط.</p>
<!-- numbered-subquestions -->
<ol>
<li>أي الرؤوس يستطيع اجتياز واحد بالعرض أولاً بدءاً من A أن يزورها؟</li>
<li>بناءً على السؤال 1، هل زار هذا الاجتياز كل رأس في الرسم البياني؟ ولماذا؟</li>
<li>لنفترض أنك تفحص جميع الرؤوس بالترتيب الأبجدي وتبدأ اجتيازاً جديداً بالعرض أولاً كلما وصلت إلى رأس غير مزار.
فما رأس البداية لكل اجتياز؟ وإلى كم جزء منفصل عن الآخر (مكوّن متصل) ينقسم الرسم البياني؟</li>
</ol>
<div class="note">
<p class="note__title">الإجابة</p>
<ol>
<li>
<p>بدءاً من A، لا يستطيع الاجتياز زيارة سوى <code>A, B, C</code>.</p>
</li>
<li>
<p>لم يزر كل الرؤوس. فـ<code>D, E</code> يشكّلان جزءاً متصلاً آخر، بينما F رأس معزول.
ولا يوجد لأي منها مسار إلى A، لذا لا يمكن الوصول إليها من A.</p>
</li>
<li>
<p>تبدأ الاجتيازات الثلاثة بالعرض أولاً من <code>A, D, F</code>، وتزور
<code>{A, B, C}</code> و<code>{D, E}</code> و<code>{F}</code> على الترتيب. لذلك يحتوي الرسم البياني على 3 مكوّنات متصلة.</p>
</li>
</ol>
</div>
<div class="exercises"><h2 id="programming-exercises-تمارين-برمجية"><bdi>Programming Exercises </bdi>(تمارين برمجية)</h2>
<h3 id="determine-whether-a-path-exists-in-an-undirected-graph-تحديد-وجود-مسار-في-رسم-بياني-غير-موجه"><bdi>Determine Whether a Path Exists in an Undirected Graph </bdi>(تحديد وجود مسار في رسم بياني غير موجّه)</h3>
<p>بمعطى رسم بياني غير موجّه فيه <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>n</mi></mrow><annotation encoding="application/x-tex">n</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">n</span></span></span></span> من الرؤوس مرقّمة من <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>0</mn></mrow><annotation encoding="application/x-tex">0</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">0</span></span></span></span> إلى <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow><annotation encoding="application/x-tex">n-1</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6667em;vertical-align:-0.0833em;"></span><span class="mord mathnormal">n</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">1</span></span></span></span>. وكل مدخلة <code>[u, v]</code> في المصفوفة <code>edges</code> تمثّل ضلعاً غير موجّه بين الرأسين <code>u</code> و<code>v</code>.</p>
<p>بمعطى أيضاً رأس بداية <code>source</code> ورأس وجهة <code>destination</code>. ابنِ أولاً قائمة تجاور من <code>edges</code>، ثم استخدم BFS أو DFS
لتحديد ما إذا كان يوجد مسار من <code>source</code> إلى <code>destination</code>. وأعِد <code>true</code> إن وُجد مسار، وإلا فأعِد <code>false</code>.
وقد يحتوي الرسم البياني على دورات وقد يكون غير متصل.</p>
<div class="note">
<p class="note__title">تلميحات</p>
<ol>
<li>أضف كل ضلع غير موجّه في الاتجاهين</li>
<li>قد يحتوي الرسم البياني على دورات، لذا يجب تسجيل الرؤوس التي زُيرت بالفعل</li>
<li>بدءاً من source، أعِد true إذا صادفت destination؛ وإذا انتهى الاجتياز دون الوصول إليه، فأعِد false</li>
</ol>
</div>
<p><a href="https://leetcode.com/problems/find-if-path-exists-in-graph/">LeetCode</a>{ .rounded-button .exercise-button target=&quot;_blank&quot; rel=&quot;noopener noreferrer&quot; }</p>
</div>`,o={book:n,chapter:e,chapterTitle:t,slug:a,title:s,headings:d,html:i};export{n as book,e as chapter,t as chapterTitle,o as default,d as headings,i as html,a as slug,s as title};
