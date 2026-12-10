const e="hello-algo",n="chapter_backtracking",o="Backtracking",i="exercises",t="Exercises (تمارين)",d=[{depth:2,id:"concept-review-مراجعة-المفاهيم",text:"Concept Review (مراجعة المفاهيم)"},{depth:3,id:"will-this-permutation-algorithm-miss-results-هل-ستفوت-خوارزمية-التباديل-هذه-بعض-النتائج",text:"Will This Permutation Algorithm Miss Results? (هل ستفوّت خوارزمية التباديل هذه بعض النتائج؟)"},{depth:3,id:"does-the-order-of-choosing-numbers-matter-هل-يهم-ترتيب-اختيار-الأعداد",text:"Does the Order of Choosing Numbers Matter? (هل يهم ترتيب اختيار الأعداد؟)"},{depth:3,id:"where-can-the-next-queen-be-placed-أين-يمكن-وضع-الملكة-التالية",text:"Where Can the Next Queen Be Placed? (أين يمكن وضع الملكة التالية؟)"},{depth:2,id:"programming-exercises-تمارين-برمجية",text:"Programming Exercises (تمارين برمجية)"},{depth:3,id:"permutations-of-distinct-elements-تباديل-عناصر-متمايزة",text:"Permutations of Distinct Elements (تباديل عناصر متمايزة)"}],l=`<h2 id="concept-review-مراجعة-المفاهيم"><bdi>Concept Review </bdi>(مراجعة المفاهيم)</h2>
<h3 id="will-this-permutation-algorithm-miss-results-هل-ستفوت-خوارزمية-التباديل-هذه-بعض-النتائج"><bdi>Will This Permutation Algorithm Miss Results? </bdi>(هل ستفوّت خوارزمية التباديل هذه بعض النتائج؟)</h3>
<p>تحاول خوارزمية تتبّع رجعي توليد جميع التباديل باستخدام <code>1, 2, 3</code> بهذا الترتيب. وفي كل مرة تختار عدداً <code>x</code>، فإنها:</p>
<ol>
<li>تُلحق <code>x</code> بالمسار الحالي.</li>
<li>تُعلّم <code>x</code> بأنه «مستخدم».</li>
<li>تملأ الموضع التالي تعاودياً.</li>
</ol>
<p>وعندما يعود الاستدعاء التعاودي، لا يحذف الطالب سوى <code>x</code> من نهاية المسار ثم يجرّب العدد التالي.</p>
<!-- numbered-subquestions -->
<ol>
<li>أي تبديل تولّده الخوارزمية أولاً؟ وهل تستطيع مع ذلك توليد التباديل الستة جميعها؟</li>
<li>قبل العودة إلى المستوى السابق، هل يكفي حذف العدد الأخير من المسار فقط؟ وإن لم يكفِ، فما الذي يجب فعله أيضاً؟ اشرح السبب.</li>
</ol>
<div class="note">
<p class="note__title">الإجابة</p>
<ol>
<li>
<p>تولّد أولاً <code>[1, 2, 3]</code>، لكنها لا تستطيع توليد جميع التباديل. فرغم أن المسار يقصر عند عودة الاستدعاءات،
تظل علامات 1 و2 و3 كلها «مستخدمة»، فلا يبقى أي عدد متاح للفروع اللاحقة.</p>
</li>
<li>
<p>لا يكفي. فبعد حذف <code>x</code> من نهاية المسار، يجب أيضاً إعادة تعليم <code>x</code> بأنه «غير مستخدم».
يمثّل المسار الحالي وعلامات الاستخدام معاً حالة البحث. والاختيار يغيّر كليهما، لذا يجب أن يعيد التتبّع الرجعي كليهما
قبل أن يتمكن فرع آخر من اختيار <code>x</code> مجدداً.</p>
</li>
</ol>
</div>
<h3 id="does-the-order-of-choosing-numbers-matter-هل-يهم-ترتيب-اختيار-الأعداد"><bdi>Does the Order of Choosing Numbers Matter? </bdi>(هل يهم ترتيب اختيار الأعداد؟)</h3>
<p>معطى المصفوفة المرتبة <code>[2, 3, 5]</code> وقيمة هدف 5. ويجوز اختيار كل عدد مراراً.
وتشترط الخوارزمية أن تظهر الأعداد على طول كل مسار بحث بترتيب غير متناقص فقط.</p>
<!-- numbered-subquestions -->
<ol>
<li>ما التوليفات المتمايزة التي يمكن العثور عليها؟</li>
<li>لماذا لا حاجة إلى البحث عن المجموعة نفسها من الأعداد بترتيبات مختلفة؟ وما الذي يحققه قيد الترتيب غير المتناقص؟</li>
<li>افترض أن المسار الحالي <code>[3]</code> والمبلغ المتبقي 2 والمرشح التالي 3. لماذا يمكن للخوارزمية أن تتوقف عن فحص جميع المرشحين اللاحقين في هذا المستوى؟</li>
</ol>
<div class="note">
<p class="note__title">الإجابة</p>
<ol>
<li>
<p>التوليفات المتمايزة هي <code>[2, 3]</code> و<code>[5]</code>.</p>
</li>
<li>
<p>يعامل هذا التمرين <code>[2, 3]</code> و<code>[3, 2]</code> على أنهما التوليفة نفسها؛ فترتيب اختيار الأعداد لا ينشئ إجابة مختلفة.
واشتراط ظهور الأعداد في المسار بترتيب غير متناقص يتيح للبحث تجاوز ترتيبات مكررة مثل <code>[3, 2]</code>.</p>
</li>
<li>
<p>المبلغ المتبقي 2، والمرشح 3 أكبر منه أصلاً. ولأن المصفوفة مرتبة،
فجميع المرشحين اللاحقين أكبر منه ولا يمكن إضافتهم إلى التوليفة الحالية، لذا يمكن للخوارزمية التوقف عن فحص هذا المستوى فوراً.</p>
</li>
</ol>
</div>
<h3 id="where-can-the-next-queen-be-placed-أين-يمكن-وضع-الملكة-التالية"><bdi>Where Can the Next Queen Be Placed? </bdi>(أين يمكن وضع الملكة التالية؟)</h3>
<p>ضَع الملكات صفاً صفاً على رقعة شطرنج <code>4 × 4</code>، بحيث يبدأ فهرسا الصف والعمود من 0.
وقد وُضعت ملكتان عند <code>(0, 1)</code> و<code>(1, 3)</code>. ويجب وضع الملكة التالية في الصف 2.</p>
<!-- numbered-subquestions -->
<ol>
<li>ما الأعمدة المستبعدة لأنها تحتوي بالفعل على ملكة؟</li>
<li>ومن بين الأعمدة المتبقية، ما المواضع المستبعدة لأنها تتشارك قطراً مع ملكة موجودة؟</li>
<li>ما المواضع التي تبقى متاحة للتجربة في الصف 2؟</li>
</ol>
<div class="note">
<p class="note__title">الإجابة</p>
<ol>
<li>
<p>العمودان 1 و3 يحتويان بالفعل على ملكتين، لذا يُستبعد الموضعان <code>(2, 1)</code> و<code>(2, 3)</code>.</p>
</li>
<li>
<p>من بين المواضع المتبقية، يقع <code>(2, 2)</code> على القطر نفسه الذي يقع عليه <code>(1, 3)</code>، لذا يُستبعد أيضاً.
أما الموضع <code>(2, 0)</code> فلا يتشارك عموداً ولا قطراً مع أي من الملكتين الموجودتين.</p>
</li>
<li>
<p>الموضع الوحيد الذي يمكن تجربته في الصف 2 هو <code>(2, 0)</code>.</p>
<p>توضح هذه الخطوة فقط أن الوضع الحالي صالح. وإذا تعذّر إكمال الرقعة لاحقاً، فيجب على الخوارزمية مع ذلك أن تتراجع وتجرّب بديلاً سابقاً.</p>
</li>
</ol>
</div>
<div class="exercises"><h2 id="programming-exercises-تمارين-برمجية"><bdi>Programming Exercises </bdi>(تمارين برمجية)</h2>
<h3 id="permutations-of-distinct-elements-تباديل-عناصر-متمايزة"><bdi>Permutations of Distinct Elements </bdi>(تباديل عناصر متمايزة)</h3>
<p>تحتوي مصفوفة الأعداد الصحيحة <code>nums</code> على عنصر واحد على الأقل، وجميع عناصرها متمايزة.
اذكر كل ترتيب ممكن يتكوّن باستخدام كل عنصر مرة واحدة بالضبط، وأعد كل ترتيب على هيئة مصفوفة.
ويمكن أن تظهر التباديل بأي ترتيب في النتيجة.
استخدم التتبّع الرجعي مع مصفوفة منطقية تسجّل ما إذا كان العنصر في كل موضع قد اختير بالفعل في التبديل الحالي.</p>
<div class="note">
<p class="note__title">تلميحات</p>
<ol>
<li>يشير عمق التعاود إلى موضع التبديل الذي يُملأ حالياً</li>
<li>في كل مستوى، جرّب العناصر غير المستخدمة بعد فقط</li>
<li>عندما يساوي طول المسار طول <code>nums</code>، أضف نسخة من المسار إلى الإجابة</li>
</ol>
</div>
<p><a href="https://leetcode.com/problems/permutations/">LeetCode</a>{ .rounded-button .exercise-button target=&quot;_blank&quot; rel=&quot;noopener noreferrer&quot; }</p>
</div>`,c={book:e,chapter:n,chapterTitle:o,slug:i,title:t,headings:d,html:l};export{e as book,n as chapter,o as chapterTitle,c as default,d as headings,l as html,i as slug,t as title};
