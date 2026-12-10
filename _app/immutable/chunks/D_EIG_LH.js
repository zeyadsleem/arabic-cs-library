const a="hello-algo",s="chapter_dynamic_programming",n="Dynamic Programming",e="exercises",t="Exercises (تمارين)",p=[{depth:2,id:"concept-review-مراجعة-المفاهيم",text:"Concept Review (مراجعة المفاهيم)"},{depth:3,id:"when-is-dynamic-programming-appropriate-متى-تكون-البرمجة-الديناميكية-مناسبة",text:"When Is Dynamic Programming Appropriate? (متى تكون البرمجة الديناميكية مناسبة؟)"},{depth:3,id:"calculating-one-cell-in-a-knapsack-table-حساب-خلية-واحدة-في-جدول-الحقيبة",text:"Calculating One Cell in a Knapsack Table (حساب خلية واحدة في جدول الحقيبة)"},{depth:3,id:"in-which-order-should-knapsack-capacities-be-updated-بأي-ترتيب-ينبغي-تحديث-سعات-الحقيبة",text:"In Which Order Should Knapsack Capacities Be Updated? (بأي ترتيب ينبغي تحديث سعات الحقيبة؟)"},{depth:2,id:"programming-exercises-تمارين-برمجية",text:"Programming Exercises (تمارين برمجية)"},{depth:3,id:"number-of-ways-to-climb-stairs-عدد-طرق-صعود-الدرج",text:"Number of Ways to Climb Stairs (عدد طرق صعود الدرج)"},{depth:3,id:"0-1-knapsack-حقيبة-0-1",text:"0-1 Knapsack (حقيبة 0-1)"}],i=`<h2 id="concept-review-مراجعة-المفاهيم"><bdi>Concept Review </bdi>(مراجعة المفاهيم)</h2>
<h3 id="when-is-dynamic-programming-appropriate-متى-تكون-البرمجة-الديناميكية-مناسبة"><bdi>When Is Dynamic Programming Appropriate? </bdi>(متى تكون البرمجة الديناميكية مناسبة؟)</h3>
<p>يقول أحد الطلاب: «كلما أمكن كتابة علاقة تعاودية، وجب استخدام البرمجة الديناميكية.»
لكل مهمة مما يلي، حدّد هل البرمجة الديناميكية أم التتبّع الرجعي أم حلقة أو صيغة رياضية دون جدول <code>dp</code> هي الأنسب. واذكر سبباً رئيسياً واحداً.</p>
<!-- numbered-subquestions -->
<ol>
<li>
<p>باستخدام فئات العملات <code>[1, 3, 4]</code>، كوّن مبلغاً قدره 6 بأقل عدد من العملات. ويجوز استخدام كل فئة مراراً.</p>
</li>
<li>
<p>أخرِج جميع تباديل <code>[1, 2, 3]</code>.</p>
</li>
<li>
<p>احسب <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>1</mn><mo>+</mo><mn>2</mn><mo>+</mo><mo>⋯</mo><mo>+</mo><mi>n</mi></mrow><annotation encoding="application/x-tex">1 + 2 + \\dots + n</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">2</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6667em;vertical-align:-0.0833em;"></span><span class="minner">⋯</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">n</span></span></span></span>.</p>
<p>وبالنسبة إلى المهمة التي تراها مناسبة للبرمجة الديناميكية، اذكر أيضاً ما يمثّله <code>dp[i]</code>.</p>
</li>
</ol>
<div class="note">
<p class="note__title">الإجابة</p>
<ol>
<li>
<p>البرمجة الديناميكية مناسبة. ليكُن <code>dp[i]</code> أدنى عدد من العملات اللازمة لتكوين المبلغ <code>i</code>.
فلكل عملة <code>c</code> لا تتجاوز <code>i</code>، يكون <code>dp[i-c] + 1</code> إجابة مرشحة،
ويُختار الحد الأدنى من هذه المرشحات. فالاختيارات المختلفة تصادف المبالغ نفسها مراراً، ويمكن بناء حل أمثل لمبلغ أكبر من حلول مثلى لمبالغ أصغر.
وإجابة المبلغ 6 هي 2، باستخدام <code>3 + 3</code>.</p>
</li>
<li>
<p>التتبّع الرجعي مناسب. تتطلب المهمة توليد التباديل الستة جميعها واحداً واحداً. ويستطيع التتبّع الرجعي اتخاذ اختيار بشكل منهجي، ومواصلة البحث،
والتراجع عن الاختيار، ثم تجربة فرع آخر. وأياً كانت الطريقة، فإن إخراج كل تبديل فعلياً يقتضي تعديده.</p>
</li>
<li>
<p>تكفي حلقة أو صيغة المتتالية الحسابية. فرغم إمكان كتابة العلاقة التعاودية <code>S(i) = S(i-1) + i</code>، فإن حساب <code>S(i)</code> يعتمد على قيمة أصغر واحدة فقط هي <code>S(i-1)</code>.
ولا يلزم حساب كل مجموع جزئي إلا مرة واحدة، فلا توجد مسائل فرعية مكررة ولا حاجة إلى جدول <code>dp</code>. و«إمكان كتابة علاقة تعاودية» لا يعني «الحاجة إلى البرمجة الديناميكية».</p>
</li>
</ol>
</div>
<h3 id="calculating-one-cell-in-a-knapsack-table-حساب-خلية-واحدة-في-جدول-الحقيبة"><bdi>Calculating One Cell in a Knapsack Table </bdi>(حساب خلية واحدة في جدول الحقيبة)</h3>
<p>لننظر في مسألة حقيبة 0-1 التالية: أوزان العناصر <code>wgt = [1, 2, 3]</code>، وقيمها <code>val = [5, 11, 15]</code>، وسعة الحقيبة 4.
و<code>dp[i][c]</code> هي أقصى قيمة يمكن الحصول عليها باستخدام أول <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>i</mi></mrow><annotation encoding="application/x-tex">i</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6595em;"></span><span class="mord mathnormal">i</span></span></span></span> من العناصر بحد سعة حقيبة <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>c</mi></mrow><annotation encoding="application/x-tex">c</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">c</span></span></span></span>؛
ولا يلزم ملء الحقيبة بدقة.</p>
<p>احسب الحالة <code>dp[3][4]</code> فقط. والمعطى <code>dp[2][4] = 16</code> و<code>dp[2][1] = 5</code>:</p>
<!-- numbered-subquestions -->
<ol>
<li>إذا لم يُختَر العنصر الثالث، فما القيمة المرشحة؟</li>
<li>إذا اختير العنصر الثالث، فكم تبقى من سعة، وما القيمة المرشحة؟</li>
<li>كم ينبغي أن تكون <code>dp[3][4]</code>؟ وأي العناصر يقابل اختيارها هذه القيمة؟</li>
</ol>
<div class="note">
<p class="note__title">الإجابة</p>
<ol>
<li>
<p>إذا لم يُختَر العنصر الثالث، فاحتفظ بالنتيجة الناتجة من العنصرين الأولين. والقيمة المرشحة هي <code>dp[2][4] = 16</code>.</p>
</li>
<li>
<p>وزن العنصر الثالث 3، لذا تبقى سعة <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>4</mn><mo>−</mo><mn>3</mn><mo>=</mo><mn>1</mn></mrow><annotation encoding="application/x-tex">4-3=1</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">4</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">3</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">1</span></span></span></span> بعد وضعه في الحقيبة. والقيمة المرشحة هي
<code>dp[2][1] + 15 = 5 + 15 = 20</code>.</p>
</li>
<li>
<p>بمقارنة 16 و20 نحصل على <code>dp[3][4] = 20</code>. وهذا يقابل اختيار العنصرين الأول والثالث،
اللذين يساوي وزنهما الإجمالي <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>1</mn><mo>+</mo><mn>3</mn><mo>=</mo><mn>4</mn></mrow><annotation encoding="application/x-tex">1+3=4</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">3</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">4</span></span></span></span> وقيمتهما الإجمالية <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>5</mn><mo>+</mo><mn>15</mn><mo>=</mo><mn>20</mn></mrow><annotation encoding="application/x-tex">5+15=20</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">5</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">15</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">20</span></span></span></span>.</p>
<p>ويوضح حساب هذه الحالة مقارنة واحدة من نوع «الاختيار أو عدم الاختيار» في مسألة حقيبة 0-1.</p>
</li>
</ol>
</div>
<h3 id="in-which-order-should-knapsack-capacities-be-updated-بأي-ترتيب-ينبغي-تحديث-سعات-الحقيبة"><bdi>In Which Order Should Knapsack Capacities Be Updated? </bdi>(بأي ترتيب ينبغي تحديث سعات الحقيبة؟)</h3>
<p>تحتوي مسألة حقيبة 0-1 على عنصر واحد فقط، وزنه 2 وقيمته 5، وسعة الحقيبة 4.
ويمكن اختيار العنصر مرة واحدة على الأكثر. والمصفوفة الأحادية البعد الأولية هي <code>dp = [0, 0, 0, 0, 0]</code>.</p>
<p>يعالج أحد الطلاب العنصر بتحديث السعات من 2 إلى 4:</p>
<ul>
<li>بعد تحديث <code>dp[2]</code>، تصبح قيمته 5.</li>
<li>بعد تحديث <code>dp[3]</code>، تصبح قيمته 5 أيضاً.</li>
<li>عند تحديث <code>dp[4]</code>، يستخدم الطالب قيمة <code>dp[2]</code> التي حصل عليها حديثاً، فينتج <code>dp[4] = 10</code>.</li>
</ul>
<!-- numbered-subquestions -->
<ol>
<li>هل <code>dp[4] = 10</code> صحيحة؟ ولماذا أو لماذا لا؟</li>
<li>بما أن كل عنصر يمكن اختياره مرة واحدة على الأكثر، فماذا ينبغي أن تكون <code>dp[4]</code>؟</li>
<li>عند معالجة كل عنصر، هل ينبغي تحديث السعات من الأكبر إلى الأصغر أم من الأصغر إلى الأكبر؟ وما المشكلة التي يتجنبها ذلك؟</li>
</ol>
<div class="note">
<p class="note__title">الإجابة</p>
<ol>
<li>
<p>النتيجة غير صحيحة. فقيمة 10 تكافئ وضع العنصر ذي القيمة 5 في الحقيبة مرتين،
مما يخالف شرط اختيار كل عنصر مرة واحدة على الأكثر.</p>
</li>
<li>
<p>يمكن للحقيبة أن تحتوي هذا العنصر الواحد على الأكثر، لذا فإن القيمة الصحيحة لـ<code>dp[4]</code> هي 5.</p>
</li>
<li>
<p>ينبغي تحديث السعات من الأكبر إلى الأصغر، بالترتيب 4 ثم 3 ثم 2.
وبذلك، عند حساب <code>dp[c]</code>، تظل القيمة المقروءة من <code>dp[c-2]</code> ناتجة مما قبل معالجة العنصر الحالي،
مما يمنع إعادة استخدام العنصر الحالي في الجولة نفسها.</p>
</li>
</ol>
</div>
<div class="exercises"><h2 id="programming-exercises-تمارين-برمجية"><bdi>Programming Exercises </bdi>(تمارين برمجية)</h2>
<h3 id="number-of-ways-to-climb-stairs-عدد-طرق-صعود-الدرج"><bdi>Number of Ways to Climb Stairs </bdi>(عدد طرق صعود الدرج)</h3>
<p>يتكوّن الدرج من <code>n</code> درجة. وكل حركة تصعد درجة واحدة أو درجتين، ويجب أن تنتهي بالضبط عند الدرجة <code>n</code>.
احسب عدد الطرق المتمايزة للوصول إلى القمة. افترض أن <code>n &gt;= 1</code>؛ ولا تتمايز الطرق إلا بمتتالية حركات الدرجة الواحدة والدرجتين.
استخدم مصفوفة برمجة ديناميكية أحادية البعد. ولا تستخدم الآن تحسين المساحة الذي يحتفظ بحالتين فقط.</p>
<div class="note">
<p class="note__title">تلميحات</p>
<ol>
<li>يمكن للحركة الأخيرة إلى الدرجة i أن تغطي درجة واحدة أو درجتين فقط</li>
<li>لذلك dp[i] = dp[i-1] + dp[i-2]</li>
<li>عالج أولاً الحالتين n = 1 و n = 2، ثم املأ الجدول ابتداءً من الدرجة 3</li>
</ol>
</div>
<p><a href="https://leetcode.com/problems/climbing-stairs/">LeetCode</a>{ .rounded-button .exercise-button target=&quot;_blank&quot; rel=&quot;noopener noreferrer&quot; }</p>
<h3 id="0-1-knapsack-حقيبة-0-1"><bdi>0-1 Knapsack </bdi>(حقيبة 0-1)</h3>
<p>معطى مصفوفتان متساويتا الطول <code>wgt</code> و<code>val</code>. وللعنصر <code>i</code> وزن صحيح موجب <code>wgt[i]</code> وقيمة صحيحة غير سالبة <code>val[i]</code>.
وسعة الحقيبة <code>cap</code> عدد صحيح غير سالب. ويمكن اختيار كل عنصر مرة واحدة على الأكثر. ابحث عن أقصى قيمة إجمالية يمكن وضعها في الحقيبة
دون تجاوز <code>cap</code>. استخدم البرمجة الديناميكية أحادية البعد.</p>
<div class="note">
<p class="note__title">تلميحات</p>
<ol>
<li>هيّئ مصفوفة dp طولها cap + 1، حيث dp[c] هي أقصى قيمة في حدود سعة c</li>
<li>عند معالجة العنصر i، قارن dp[c] الذي لا يختاره بـ dp[c-wgt[i]] + val[i] الذي يختاره</li>
<li>حدّث السعات من الأكبر إلى الأصغر لتجنّب اختيار العنصر الحالي مراراً في الجولة نفسها</li>
</ol>
</div>
</div>`,c={book:a,chapter:s,chapterTitle:n,slug:e,title:t,headings:p,html:i};export{a as book,s as chapter,n as chapterTitle,c as default,p as headings,i as html,e as slug,t as title};
