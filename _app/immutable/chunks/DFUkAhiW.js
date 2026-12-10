const e="hello-algo",o="chapter_stack_and_queue",d="Stacks and Queues",c="exercises",n="Exercises (تمارين)",t=[{depth:2,id:"concept-review-مراجعة-المفاهيم",text:"Concept Review (مراجعة المفاهيم)"},{depth:3,id:"which-element-leaves-a-stack-or-queue-first-أي-عنصر-يخرج-أولا-من-المكدس-أو-الطابور",text:"Which Element Leaves a Stack or Queue First? (أي عنصر يخرج أولاً من المكدس أو الطابور؟)"},{depth:3,id:"what-happens-when-the-rear-passes-the-end-of-the-array-ماذا-يحدث-عندما-تتجاوز-مؤخرة-الطابور-نهاية-المصفوفة",text:"What Happens When the Rear Passes the End of the Array? (ماذا يحدث عندما تتجاوز مؤخرة الطابور نهاية المصفوفة؟)"},{depth:3,id:"operations-at-both-ends-of-a-deque-العمليات-على-طرفي-الطابور-المزدوج",text:"Operations at Both Ends of a Deque (العمليات على طرفي الطابور المزدوج)"},{depth:2,id:"programming-exercises-تمارين-برمجية",text:"Programming Exercises (تمارين برمجية)"},{depth:3,id:"check-a-bracket-sequence-فحص-تسلسل-الأقواس",text:"Check a Bracket Sequence (فحص تسلسل الأقواس)"}],i=`<h2 id="concept-review-مراجعة-المفاهيم"><bdi>Concept Review </bdi>(مراجعة المفاهيم)</h2>
<h3 id="which-element-leaves-a-stack-or-queue-first-أي-عنصر-يخرج-أولا-من-المكدس-أو-الطابور"><bdi>Which Element Leaves a Stack or Queue First? </bdi>(أي عنصر يخرج أولاً من المكدس أو الطابور؟)</h3>
<p>جهّز مكدساً فارغاً <code>S</code> وطابوراً فارغاً <code>Q</code>. نفّذ على كل منهما التسلسل نفسه من العمليات:</p>
<p>الخطوة 1: أضف <code>A</code>.
الخطوة 2: أضف <code>B</code>.
الخطوة 3: أزل عنصراً واحداً وسجّله.
الخطوة 4: أضف <code>C</code>.
الخطوة 5: واصل إزالة العناصر وتسجيلها حتى تفرغ الحاوية.</p>
<p>اكتب ترتيب إزالة العناصر من <code>S</code> ومن <code>Q</code>. واشرح الفرق باستخدام &quot;آخر ما يدخل يخرج أولاً&quot; أو &quot;أول ما يدخل يخرج أولاً&quot;.</p>
<div class="note">
<p class="note__title">الإجابة</p>
<p>ترتيب الإزالة من المكدس <code>S</code> هو <code>B, C, A</code>. بعد إضافة العنصرين <code>A, B</code>، يُخرَج العنصر الأحدث إضافةً، وهو <code>B</code>، أولاً. وبعد إضافة <code>C</code>، يُخرَج <code>C, A</code> بهذا الترتيب. وهذا هو مبدأ &quot;آخر ما يدخل يخرج أولاً&quot;.</p>
<p>ترتيب الإزالة من الطابور <code>Q</code> هو <code>A, B, C</code>. بعد إضافة العنصرين <code>A, B</code>، يُزال العنصر الأسبق إضافةً، وهو <code>A</code>، أولاً. وبعد إضافة <code>C</code>، يُزال <code>B, C</code> بهذا الترتيب. وهذا هو مبدأ &quot;أول ما يدخل يخرج أولاً&quot;.</p>
</div>
<h3 id="what-happens-when-the-rear-passes-the-end-of-the-array-ماذا-يحدث-عندما-تتجاوز-مؤخرة-الطابور-نهاية-المصفوفة"><bdi>What Happens When the Rear Passes the End of the Array? </bdi>(ماذا يحدث عندما تتجاوز مؤخرة الطابور نهاية المصفوفة؟)</h3>
<p>يُنفَّذ طابور بمصفوفة دائرية طولها 5، وفهارسها <code>0–4</code>. حالياً <code>front = 3</code> و<code>size = 2</code>؛ ويُخزَّن <code>A, B</code> عند الفهرسين 3 و4 على الترتيب.</p>
<!-- numbered-subquestions -->
<ol>
<li>عند إدخال <code>C</code> إلى الطابور، عند أي فهرس ينبغي تخزين <code>C</code>؟ وما قيمة <code>size</code> بعد الإدخال؟</li>
<li>بعد ذلك، أخرِج عنصراً واحداً من الطابور. أي عنصر يُزال؟ وما القيمتان الجديدتان لـ<code>front</code> و<code>size</code>؟</li>
<li>ما الترتيب المنطقي من المقدمة إلى المؤخرة الآن؟ وهل تتطلب عملية الإخراج تحريك بقية العناصر في المصفوفة؟ ولماذا؟</li>
</ol>
<div class="note">
<p class="note__title">الإجابة</p>
<ol>
<li>
<p>موضع العنصر الجديد هو
<code>(front + size) % 5 = (3 + 2) % 5 = 0</code>،
لذا يُخزَّن <code>C</code> عند الفهرس 0. وبعد الإدخال تصبح <code>size = 3</code>.</p>
</li>
<li>
<p>تُزيل عملية الإخراج عنصر المقدمة الحالي <code>A</code>. وفهرس المقدمة الجديد هو
<code>(3 + 1) % 5 = 4</code>، إذن <code>front = 4</code> و<code>size = 2</code>.</p>
</li>
<li>
<p>الترتيب المنطقي للعناصر الصالحة هو <code>B, C</code>، حيث يقع <code>B</code> عند الفهرس 4 و<code>C</code> عند الفهرس 0.
وتتطلب عملية الإخراج تغيير <code>front</code> و<code>size</code> فقط. وتستخدم المصفوفة الدائرية عملية باقي القسمة لإعادة الفهرس إلى البداية،
فلا حاجة إلى إزاحة بقية العناصر إلى الأمام.</p>
</li>
</ol>
</div>
<h3 id="operations-at-both-ends-of-a-deque-العمليات-على-طرفي-الطابور-المزدوج"><bdi>Operations at Both Ends of a Deque </bdi>(العمليات على طرفي الطابور المزدوج)</h3>
<p>هنا يضيف <code>push_first</code> عنصراً في المقدمة، ويضيف <code>push_last</code> عنصراً في المؤخرة،
ويزيل <code>pop_first</code> عنصراً من المقدمة، ويزيل <code>pop_last</code> عنصراً من المؤخرة.</p>
<p>نفّذ العمليات التالية على طابور مزدوج فارغ <code>deq</code>:</p>
<ol>
<li><code>push_last(A)</code></li>
<li><code>push_last(B)</code></li>
<li><code>push_first(C)</code></li>
<li><code>pop_last()</code></li>
<li><code>push_last(D)</code></li>
<li><code>pop_first()</code></li>
</ol>
<!-- numbered-subquestions -->
<ol>
<li>ما العنصران اللذان تعيدهما عمليتا الإخراج؟</li>
<li>بعد اكتمال جميع العمليات، ما العناصر المتبقية من المقدمة إلى المؤخرة؟</li>
<li>افحص العمليات الست. هل يستطيع طابور يسمح بالإضافة في المؤخرة فقط والإزالة من المقدمة فقط تنفيذها جميعاً؟ إن لم يكن، فحدد العمليات التي لا يستطيع تنفيذها. ثم بيّن هل يستطيع الطابور المزدوج تنفيذها، مع شرح السبب.</li>
</ol>
<div class="note">
<p class="note__title">الإجابة</p>
<p>بعد الخطوات الثلاث الأولى، يصبح الطابور المزدوج من المقدمة إلى المؤخرة <code>[C, A, B]</code>.</p>
<!-- numbered-subquestions -->
<ol>
<li>
<p>يزيل <code>pop_last()</code> العنصر <code>B</code>. وبعد إضافة <code>D</code> يصبح الطابور المزدوج <code>[C, A, D]</code>،
ثم يزيل <code>pop_first()</code> العنصر <code>C</code>.</p>
</li>
<li>
<p>يتبقى <code>[A, D]</code>.</p>
</li>
<li>
<p>لا يستطيع طابور يسمح بالإضافة في المؤخرة فقط والإزالة من المقدمة فقط تنفيذ جميع العمليات.
فالخطوة 3، <code>push_first(C)</code>، تتطلب الإضافة في المقدمة، والخطوة 4، <code>pop_last()</code>، تتطلب الإزالة من المؤخرة. وكلتاهما خارج العمليات التي يدعمها هذا الطابور.
أما الطابور المزدوج فيسمح بالإضافة والإزالة من كلا الطرفين، لذا يستطيع تنفيذ العمليات الست جميعاً.</p>
</li>
</ol>
</div>
<div class="exercises"><h2 id="programming-exercises-تمارين-برمجية"><bdi>Programming Exercises </bdi>(تمارين برمجية)</h2>
<h3 id="check-a-bracket-sequence-فحص-تسلسل-الأقواس"><bdi>Check a Bracket Sequence </bdi>(فحص تسلسل الأقواس)</h3>
<p>معطى سلسلة نصية <code>s</code> تحتوي فقط على الأنواع الثلاثة من الأقواس <code>()</code>, <code>[]</code>، و<code>{}</code>، استخدم مكدساً لتحديد ما إذا كانت السلسلة صحيحة.</p>
<p>يجب أن يستوفي التسلسل الصحيح شرطين معاً: أن يطابق كل قوس إغلاق نوع أقرب قوس فتح غير مطابق،
وألا يتبقى أي قوس فتح غير مطابق بعد الاجتياز. أعد قيمة منطقية للنتيجة.</p>
<div class="note">
<p class="note__title">تلميحات</p>
<ol>
<li>يمكنك إنشاء تعيين (mapping) من كل قوس إغلاق إلى قوس الفتح المطابق له</li>
<li>عند مصادفة قوس إغلاق، تحقق أولاً مما إذا كان المكدس فارغاً، ثم تحقق مما إذا كانت القمة مطابقة</li>
<li>يجب أن يكون المكدس فارغاً أيضاً بعد الاجتياز</li>
</ol>
</div>
<p><a href="https://leetcode.com/problems/valid-parentheses/">LeetCode</a>{ .rounded-button .exercise-button target=&quot;_blank&quot; rel=&quot;noopener noreferrer&quot; }</p>
</div>`,s={book:e,chapter:o,chapterTitle:d,slug:c,title:n,headings:t,html:i};export{e as book,o as chapter,d as chapterTitle,s as default,t as headings,i as html,c as slug,n as title};
