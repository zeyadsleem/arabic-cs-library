const n="hello-algo",e="chapter_array_and_linkedlist",a="Arrays and Linked Lists",s="exercises",t="Exercises (تمارين)",o=[{depth:2,id:"concept-review-مراجعة-المفاهيم",text:"Concept Review (مراجعة المفاهيم)"},{depth:3,id:"how-arrays-and-linked-lists-find-an-element-كيف-تجد-المصفوفات-والقوائم-المترابطة-عنصرا",text:"How Arrays and Linked Lists Find an Element (كيف تجد المصفوفات والقوائم المترابطة عنصراً)"},{depth:3,id:"how-arrays-and-linked-lists-insert-an-element-كيف-تدرج-المصفوفات-والقوائم-المترابطة-عنصرا",text:"How Arrays and Linked Lists Insert an Element (كيف تدرج المصفوفات والقوائم المترابطة عنصراً)"},{depth:3,id:"how-a-lists-capacity-grows-كيف-تنمو-سعة-القائمة",text:"How a List's Capacity Grows (كيف تنمو سعة القائمة)"},{depth:2,id:"programming-exercises-تمارين-برمجية",text:"Programming Exercises (تمارين برمجية)"},{depth:3,id:"add-one-to-a-large-integer-stored-as-an-array-إضافة-واحد-إلى-عدد-صحيح-كبير-مخزن-كمصفوفة",text:"Add One to a Large Integer Stored as an Array (إضافة واحد إلى عدد صحيح كبير مخزّن كمصفوفة)"},{depth:3,id:"reverse-a-singly-linked-list-عكس-قائمة-مترابطة-أحادية",text:"Reverse a Singly Linked List (عكس قائمة مترابطة أحادية)"}],i=`<h2 id="concept-review-مراجعة-المفاهيم"><bdi>Concept Review </bdi>(مراجعة المفاهيم)</h2>
<h3 id="how-arrays-and-linked-lists-find-an-element-كيف-تجد-المصفوفات-والقوائم-المترابطة-عنصرا"><bdi>How Arrays and Linked Lists Find an Element </bdi>(كيف تجد المصفوفات والقوائم المترابطة عنصراً)</h3>
<p>تخزّن مصفوفة وقائمة مترابطة أحادية <code>[A, B, C, D, E]</code> بالترتيب معاً. وتحتاج الآن إلى الوصول إلى العنصر الرابع <code>D</code>:</p>
<!-- numbered-subquestions -->
<ol>
<li>أي فهرس يمكن للمصفوفة استخدامه مباشرةً؟</li>
<li>بدءاً من العقدة الرأسية <code>A</code>، أي العقد تُزار بالترتيب عند اتباع <code>next</code>؟</li>
<li>كلما تحرك العنصر المطلوب أبعد نحو النهاية، كيف يتغير عدد الخطوات في كل بنية؟ وأي البنيتين أفضل للوصول المتكرر حسب الموضع، ولماذا؟</li>
</ol>
<div class="note">
<p class="note__title">الإجابة</p>
<ol>
<li>
<p>مع الفهرس المبدوء من الصفر، يكون فهرس العنصر الرابع 3، لذا يمكن للمصفوفة الوصول إلى <code>arr[3]</code> مباشرةً.</p>
</li>
<li>
<p>يجب أن تبدأ القائمة المترابطة الأحادية من الرأس. ومسار الوصول فيها هو <code>A → B → C → D</code>، وهو يتطلب ثلاث حركات عبر <code>next</code>.</p>
</li>
<li>
<p>تستطيع المصفوفة تحديد موقع عنصر مباشرةً من عنوانها الابتدائي وفهرسه، لذا يكون التعقيد الزمني للوصول حسب الموضع <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>O</mi><mo stretchy="false">(</mo><mn>1</mn><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">O(1)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">O</span><span class="mopen">(</span><span class="mord">1</span><span class="mclose">)</span></span></span></span>.
وللوصول إلى العقدة رقم <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>k</mi></mrow><annotation encoding="application/x-tex">k</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6944em;"></span><span class="mord mathnormal" style="margin-right:0.0315em;">k</span></span></span></span>، يجب أن تبدأ القائمة المترابطة الأحادية من العقدة الرأسية وتتبع <code>next</code> عدد <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>k</mi><mo>−</mo><mn>1</mn></mrow><annotation encoding="application/x-tex">k-1</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7778em;vertical-align:-0.0833em;"></span><span class="mord mathnormal" style="margin-right:0.0315em;">k</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">1</span></span></span></span> مرة،
وهو ما يستغرق زمن <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>O</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">O(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">O</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span> في أسوأ الحالات.</p>
<p>وتتعلق هذه المقارنة بالوصول حسب الموضع فقط؛ وهي لا تعني أن القوائم المترابطة أبطأ في كل عملية.</p>
</li>
</ol>
</div>
<h3 id="how-arrays-and-linked-lists-insert-an-element-كيف-تدرج-المصفوفات-والقوائم-المترابطة-عنصرا"><bdi>How Arrays and Linked Lists Insert an Element </bdi>(كيف تدرج المصفوفات والقوائم المترابطة عنصراً)</h3>
<p>تخزّن مصفوفة وقائمة مترابطة أحادية <code>A, B, C, D</code> معاً. وتحتاج الآن إلى إدراج <code>X</code> بعد <code>B</code>:</p>
<ul>
<li>سعة المصفوفة 5 وهي حالياً <code>[A, B, C, D, _]</code>.</li>
<li>القائمة المترابطة هي <code>A → B → C → D</code>، ولديك بالفعل مرجع إلى العقدة <code>B</code>.</li>
</ul>
<!-- numbered-subquestions -->
<ol>
<li>أي العناصر يجب أن تحرّكها المصفوفة؟ اكتب المصفوفة بعد الإدراج.</li>
<li>بأي ترتيب ينبغي للقائمة المترابطة تحديث <code>X.next</code> و<code>B.next</code>؟ اكتب القائمة المترابطة بعد الإدراج.</li>
<li>عند مقارنة كفاءة الإدراج، لماذا من المهم النص على أن «لديك بالفعل مرجع إلى العقدة B»؟</li>
</ol>
<div class="note">
<p class="note__title">الإجابة</p>
<ol>
<li>
<p>تحرّك المصفوفة <code>D</code> أولاً موضعاً واحداً إلى اليمين، ثم تحرّك <code>C</code> موضعاً واحداً إلى اليمين، وأخيراً تضع <code>X</code> عند الفهرس 2،
فتنتج <code>[A, B, X, C, D]</code>.</p>
</li>
<li>
<p>يشير <code>B.next</code> في الأصل إلى <code>C</code>. عيّن أولاً <code>X.next = B.next</code>، فيشير <code>X</code> إلى <code>C</code>؛
ثم عيّن <code>B.next = X</code>. وتكون النتيجة <code>A → B → X → C → D</code>.
وإذا طُمس <code>B.next</code> أولاً دون حفظ الرابط الأصلي، فقد يصبح <code>C</code> غير قابل للوصول.</p>
</li>
<li>
<p>بمجرد معرفة موقع <code>B</code>، لا يغيّر الإدراج في القائمة المترابطة سوى رابطين ويستغرق زمن <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>O</mi><mo stretchy="false">(</mo><mn>1</mn><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">O(1)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">O</span><span class="mopen">(</span><span class="mord">1</span><span class="mclose">)</span></span></span></span>.
أما إذا وجب إيجاد <code>B</code> أولاً انطلاقاً من الرأس، فقد يستغرق ذلك البحث وحده زمن <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>O</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">O(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">O</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span>.</p>
</li>
</ol>
</div>
<h3 id="how-a-lists-capacity-grows-كيف-تنمو-سعة-القائمة"><bdi>How a List's Capacity Grows </bdi>(كيف تنمو سعة القائمة)</h3>
<p>قائمة مبنية على مصفوفة تحتوي حالياً على <code>[A, B, C]</code>، بطول <code>size = 3</code> وسعة <code>capacity = 4</code>.
وعندما لا تكون السعة كافية، تُنشأ مصفوفة جديدة بسعة تساوي ضعف السعة القديمة.</p>
<!-- numbered-subquestions -->
<ol>
<li>بعد إلحاق <code>D</code>، ما طول القائمة وسعتها؟ وهل يلزم توسيع السعة؟</li>
<li>عند إلحاق <code>E</code> بعد ذلك، ما السعة التي تصبح عليها؟ وكم عنصراً موجوداً يجب نسخه؟</li>
<li>لا يمكن أن يتغير طول المصفوفة الأساسية. فلماذا تبدو سعة القائمة قادرة على النمو رغم ذلك؟</li>
</ol>
<div class="note">
<p class="note__title">الإجابة</p>
<ol>
<li>
<p>يستوعب الموضع الفارغ الأخير <code>D</code>. وتصبح المحتويات الآن <code>[A, B, C, D]</code>،
مع <code>size = 4</code> و<code>capacity = 4</code>، فلا حاجة إلى توسيع السعة.</p>
</li>
<li>
<p>لا يوجد موضع فارغ عند إلحاق <code>E</code>، لذا يجب إنشاء مصفوفة جديدة بسعة 8.
وتُنسخ العناصر الأربعة الموجودة <code>A, B, C, D</code> إليها قبل إضافة <code>E</code>.
وتكون النتيجة <code>size = 5</code> و<code>capacity = 8</code>.</p>
</li>
<li>
<p>المصفوفة الأصلية نفسها لا تنمو. وإنما تنشئ القائمة مصفوفة جديدة أكبر، وتنسخ العناصر الموجودة إليها،
ثم تستخدم المصفوفة الجديدة كتخزين أساسي لها. ومن منظور المستخدم، تكون السعة قد نمت.</p>
</li>
</ol>
</div>
<div class="exercises"><h2 id="programming-exercises-تمارين-برمجية"><bdi>Programming Exercises </bdi>(تمارين برمجية)</h2>
<h3 id="add-one-to-a-large-integer-stored-as-an-array-إضافة-واحد-إلى-عدد-صحيح-كبير-مخزن-كمصفوفة"><bdi>Add One to a Large Integer Stored as an Array </bdi>(إضافة واحد إلى عدد صحيح كبير مخزّن كمصفوفة)</h3>
<p>تخزّن المصفوفة <code>digits</code> الأرقام العشرية لعدد صحيح غير سالب من اليسار إلى اليمين. فمثلاً، تمثّل <code>[3, 0, 8]</code> العدد 308.
ويُمثَّل العدد 0 بـ <code>[0]</code>؛ وفي كل مدخل آخر لا يكون الرقم الأول 0.</p>
<p>حاكِ الجمع العمودي العشري لإضافة 1 إلى هذا العدد، وأعد النتيجة بالصيغة المصفوفية نفسها.
ويمكنك تعديل <code>digits</code> مباشرةً. وإذا ظهر رقم حمل جديد في المقدمة، فيمكنك إعادة مصفوفة أطول.</p>
<div class="note">
<p class="note__title">تلميحات</p>
<ol>
<li>ابدأ من الرقم الأخير في المصفوفة، تماماً كما في الجمع العمودي العادي</li>
<li>إذا كان الرقم الحالي أقل من 9، فأضف واحداً وأعِد النتيجة فوراً</li>
<li>إذا كان الرقم الحالي 9، فغيّره إلى 0؛ وإذا كانت كل الأرقام 9، فضع 1 في المقدمة</li>
</ol>
</div>
<p><a href="https://leetcode.com/problems/plus-one/">LeetCode</a>{ .rounded-button .exercise-button target=&quot;_blank&quot; rel=&quot;noopener noreferrer&quot; }</p>
<h3 id="reverse-a-singly-linked-list-عكس-قائمة-مترابطة-أحادية"><bdi>Reverse a Singly Linked List </bdi>(عكس قائمة مترابطة أحادية)</h3>
<p>تُعطى العقدة الرأسية <code>head</code> لقائمة مترابطة أحادية. وتحتوي كل عقدة على قيمة ومرجع <code>next</code> إلى العقدة التالية.</p>
<p>استخدم أسلوب التكرار لعكس جميع الروابط بين العقد، وأعد العقدة الرأسية الجديدة.
ولا تُنشئ أي عقد جديدة في القائمة المترابطة.</p>
<div class="note">
<p class="note__title">تلميحات</p>
<ol>
<li>ارسم أولاً على الورق ثلاث عقد متصلة والمؤشرين prev و cur</li>
<li>قبل تغيير cur.next، احفظ العقدة التالية الأصلية في nxt</li>
<li>بعد عكس cur.next، عيّن prev = cur ثم cur = nxt لمواصلة العمل مع العقدة التالية في القائمة الأصلية</li>
</ol>
</div>
<p><a href="https://leetcode.com/problems/reverse-linked-list/">LeetCode</a>{ .rounded-button .exercise-button target=&quot;_blank&quot; rel=&quot;noopener noreferrer&quot; }</p>
</div>`,l={book:n,chapter:e,chapterTitle:a,slug:s,title:t,headings:o,html:i};export{n as book,e as chapter,a as chapterTitle,l as default,o as headings,i as html,s as slug,t as title};
