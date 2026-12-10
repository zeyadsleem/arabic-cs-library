const a="hello-algo",n="chapter_searching",s="Searching",e="exercises",t="Exercises (تمارين)",i=[{depth:2,id:"concept-review-مراجعة-المفاهيم",text:"Concept Review (مراجعة المفاهيم)"},{depth:3,id:"how-binary-search-narrows-the-search-interval-كيف-يضيق-البحث-الثنائي-مجال-البحث",text:"How Binary Search Narrows the Search Interval (كيف يضيّق البحث الثنائي مجال البحث)"},{depth:3,id:"left-and-right-boundaries-of-duplicate-elements-الحدان-الأيسر-والأيمن-للعناصر-المكررة",text:"Left and Right Boundaries of Duplicate Elements (الحدان الأيسر والأيمن للعناصر المكررة)"},{depth:3,id:"choosing-a-search-method-for-different-data-اختيار-طريقة-البحث-المناسبة-لبيانات-مختلفة",text:"Choosing a Search Method for Different Data (اختيار طريقة البحث المناسبة لبيانات مختلفة)"},{depth:2,id:"programming-exercises-تمارين-برمجية",text:"Programming Exercises (تمارين برمجية)"},{depth:3,id:"binary-search-in-a-sorted-array-البحث-الثنائي-في-مصفوفة-مرتبة",text:"Binary Search in a Sorted Array (البحث الثنائي في مصفوفة مرتبة)"},{depth:3,id:"insertion-point-in-a-sorted-array-نقطة-الإدراج-في-مصفوفة-مرتبة",text:"Insertion Point in a Sorted Array (نقطة الإدراج في مصفوفة مرتبة)"}],o=`<h2 id="concept-review-مراجعة-المفاهيم"><bdi>Concept Review </bdi>(مراجعة المفاهيم)</h2>
<h3 id="how-binary-search-narrows-the-search-interval-كيف-يضيق-البحث-الثنائي-مجال-البحث"><bdi>How Binary Search Narrows the Search Interval </bdi>(كيف يضيّق البحث الثنائي مجال البحث)</h3>
<p>ابحث عن 16 في المصفوفة المرتبة <code>[2, 5, 8, 12, 16, 23, 38]</code>.
استخدم المجال المغلق <code>[i, j]</code> واحسب نقطة المنتصف بالصيغة
<span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>m</mi><mo>=</mo><mi>i</mi><mo>+</mo><mo stretchy="false">(</mo><mi>j</mi><mo>−</mo><mi>i</mi><mo stretchy="false">)</mo><mi mathvariant="normal">/</mi><mn>2</mn></mrow><annotation encoding="application/x-tex">m=i+(j-i)/2</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">m</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7429em;vertical-align:-0.0833em;"></span><span class="mord mathnormal">i</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0572em;">j</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal">i</span><span class="mclose">)</span><span class="mord">/2</span></span></span></span> بعد التقريب للأسفل.</p>
<p>في كل جولة، اكتب <code>(i, j, m)</code> والعنصر الأوسط وكيف يُضيّق المجال بعد ذلك، حتى العثور على الهدف.</p>
<div class="note">
<p class="note__title">الإجابة</p>
<p>يسير البحث كما يلي:</p>
<table>
<thead>
<tr>
<th>الجولة</th>
<th><code>(i, j, m)</code></th>
<th>العنصر الأوسط</th>
<th>الخطوة التالية</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td><code>(0, 6, 3)</code></td>
<td>12</td>
<td><code>12 &lt; 16</code>، عيّن <code>i = 4</code></td>
</tr>
<tr>
<td>2</td>
<td><code>(4, 6, 5)</code></td>
<td>23</td>
<td><code>23 &gt; 16</code>، عيّن <code>j = 4</code></td>
</tr>
<tr>
<td>3</td>
<td><code>(4, 4, 4)</code></td>
<td>16</td>
<td>عُثر على الهدف؛ أعد الفهرس 4</td>
</tr>
</tbody>
</table>
<p>لأن المصفوفة مرتبة، فعندما تكون القيمة الوسطى أصغر من الهدف يمكن استبعاد العنصر الأوسط وكل ما يقع على يساره.
وعندما تكون القيمة الوسطى أكبر من الهدف يمكن استبعاد العنصر الأوسط وكل ما يقع على يمينه.</p>
</div>
<h3 id="left-and-right-boundaries-of-duplicate-elements-الحدان-الأيسر-والأيمن-للعناصر-المكررة"><bdi>Left and Right Boundaries of Duplicate Elements </bdi>(الحدان الأيسر والأيمن للعناصر المكررة)</h3>
<p>ابحث عن العدد 2 في المصفوفة <code>[1, 2, 2, 2, 4, 6]</code>.
يستخدم أحد الطلاب البحث الثنائي، ويعود فوراً بعد العثور على الهدف عند الفهرس 2، ويقول:
&quot;الفهرس 2 هو الحد الأيسر للعدد 2.&quot;</p>
<!-- numbered-subquestions -->
<ol>
<li>هل قول الطالب صحيح؟ وما الحدان الأيسر والأيمن للعدد 2؟ اشرح السبب.</li>
<li>عند البحث عن الحد الأيسر، إذا كان العنصر الأوسط مساوياً للهدف، فإلى أي جهة ينبغي مواصلة البحث؟</li>
<li>عند البحث عن الحد الأيمن، إلى أي جهة ينبغي مواصلة البحث؟ اذكر الاتجاه فقط؛ ولا حاجة إلى كتابة عملية البحث كاملة.</li>
</ol>
<div class="note">
<p class="note__title">الإجابة</p>
<ol>
<li>
<p>قول الطالب غير صحيح. فالعودة بمجرد العثور على أحد مواضع الرقم 2 تضمن فقط أنك وجدت موضعاً ما للرقم 2، وليس الموضع الأقصى يساراً أو يميناً.
وهنا الحد الأيسر هو الفهرس 1 والحد الأيمن هو الفهرس 3.</p>
</li>
<li>
<p>عند البحث عن الحد الأيسر، واصل البحث في الجهة اليسرى حتى إذا كان العنصر الأوسط مساوياً للرقم 2.
على سبيل المثال، مع مجال مغلق، عيّن <code>j = m - 1</code>.</p>
</li>
<li>
<p>عند البحث عن الحد الأيمن، واصل البحث في الجهة اليمنى بعد أن يكون العنصر الأوسط مساوياً للرقم 2.
على سبيل المثال، عيّن <code>i = m + 1</code>.</p>
</li>
</ol>
</div>
<h3 id="choosing-a-search-method-for-different-data-اختيار-طريقة-البحث-المناسبة-لبيانات-مختلفة"><bdi>Choosing a Search Method for Different Data </bdi>(اختيار طريقة البحث المناسبة لبيانات مختلفة)</h3>
<p>لكل حالة مما يلي، اختر طريقة مناسبة من بين &quot;البحث الخطي&quot; و&quot;البحث الثنائي&quot; و&quot;جدول التجزئة&quot;، واشرح السبب:</p>
<!-- numbered-subquestions -->
<ol>
<li>البحث مراراً ضمن <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mn>10</mn><mn>7</mn></msup></mrow><annotation encoding="application/x-tex">10^7</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8141em;"></span><span class="mord">1</span><span class="mord"><span class="mord">0</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">7</span></span></span></span></span></span></span></span></span></span></span> عدد صحيح مرتبة مسبقاً ولا تتغير أبداً، دون بناء أي بنية بيانات إضافية.</li>
<li>فحص وجود مفتاح مراراً في مجموعة يكثر فيها الإدراج والحذف. ولا يلزم أن تبقى المجموعة مرتبة، ولا حاجة إلى أي بحث نطاقي.</li>
<li>البحث عن قيمة في مصفوفة غير مرتبة مرة واحدة فقط.</li>
</ol>
<div class="note">
<p class="note__title">الإجابة</p>
<ol>
<li>
<p>البحث الثنائي: البيانات مرتبة وثابتة، لذا يستغرق البحث زمن <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>O</mi><mo stretchy="false">(</mo><mi>log</mi><mo>⁡</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">O(\\log n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">O</span><span class="mopen">(</span><span class="mop">lo<span style="margin-right:0.0139em;">g</span></span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span> دون مساحة إضافية.</p>
</li>
<li>
<p>جدول التجزئة: عندما توزّع دالة التجزئة المفاتيح بشكل متوازن إلى حد ما بين الدلاء، تستغرق عمليات الإدراج والحذف والبحث بالمفتاح زمن <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>O</mi><mo stretchy="false">(</mo><mn>1</mn><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">O(1)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">O</span><span class="mopen">(</span><span class="mord">1</span><span class="mclose">)</span></span></span></span> في المتوسط.</p>
</li>
<li>
<p>امسح المصفوفة مباشرة من البداية إلى النهاية. فعند البحث مرة واحدة فقط، يتطلب ترتيب المصفوفة أو بناء جدول تجزئة معالجة المصفوفة كاملة أولاً،
لذا لا يقلل أي منهما إجمالي العمل في هذه المهمة الواحدة.</p>
<p>ويعتمد الاختيار على ما إذا كانت البيانات مرتبة، وهل يُسمح ببنية إضافية، وكم عدد مرات البحث المطلوبة، وأي العمليات يجب دعمها.</p>
</li>
</ol>
</div>
<div class="exercises"><h2 id="programming-exercises-تمارين-برمجية"><bdi>Programming Exercises </bdi>(تمارين برمجية)</h2>
<h3 id="binary-search-in-a-sorted-array-البحث-الثنائي-في-مصفوفة-مرتبة"><bdi>Binary Search in a Sorted Array </bdi>(البحث الثنائي في مصفوفة مرتبة)</h3>
<p>معطى مصفوفة أعداد صحيحة <code>nums</code> مرتبة ترتيباً تصاعدياً صرفاً وقيمة هدف <code>target</code>، استخدم البحث الثنائي للعثور على <code>target</code>. فإن وُجد، أعد فهرسه في المصفوفة؛ وإلا، أعد -1.</p>
<div class="note">
<p class="note__title">تلميحات</p>
<ol>
<li>المجال الأولي هو left = 0 وright = n - 1؛ ويظل غير فارغ ما دام left &lt;= right</li>
<li>احسب نقطة المنتصف بالصيغة mid = left + (right - left) // 2</li>
<li>إذا كان <code>nums[mid]</code> أصغر من <code>target</code>، انقل الحد الأيسر إلى <code>mid + 1</code>؛ وإذا كان <code>nums[mid]</code> أكبر من <code>target</code>، انقل الحد الأيمن إلى <code>mid - 1</code>؛ وإذا تساويا، أعد النتيجة فوراً</li>
</ol>
</div>
<p><a href="https://leetcode.com/problems/binary-search/">LeetCode</a>{ .rounded-button .exercise-button target=&quot;_blank&quot; rel=&quot;noopener noreferrer&quot; }</p>
<h3 id="insertion-point-in-a-sorted-array-نقطة-الإدراج-في-مصفوفة-مرتبة"><bdi>Insertion Point in a Sorted Array </bdi>(نقطة الإدراج في مصفوفة مرتبة)</h3>
<p>معطى مصفوفة أعداد صحيحة <code>nums</code> مرتبة ترتيباً تصاعدياً صرفاً وقيمة هدف <code>target</code>.</p>
<p>أعد فهرس <code>target</code> إن كان موجوداً في المصفوفة بالفعل. وإلا، أعد نقطة الإدراج التي يمكن عندها إدراج <code>target</code> مع إبقاء المصفوفة مرتبة ترتيباً تصاعدياً صرفاً.
قد تكون نقطة الإدراج 0 أو قد تساوي طول المصفوفة. استخدم البحث الثنائي.</p>
<div class="note">
<p class="note__title">تلميحات</p>
<ol>
<li>قد تكون الإجابة 0 أو طول المصفوفة n</li>
<li>مع مجال مغلق، إذا كان <code>nums[mid]</code> أكبر من أو يساوي <code>target</code>، عيّن <code>right = mid - 1</code> وواصل الفحص أكثر نحو اليسار؛ وإلا، عيّن <code>left = mid + 1</code></li>
<li>عند انتهاء الحلقة، تكون left هي نقطة الإدراج</li>
</ol>
</div>
<p><a href="https://leetcode.com/problems/search-insert-position/">LeetCode</a>{ .rounded-button .exercise-button target=&quot;_blank&quot; rel=&quot;noopener noreferrer&quot; }</p>
</div>`,l={book:a,chapter:n,chapterTitle:s,slug:e,title:t,headings:i,html:o};export{a as book,n as chapter,s as chapterTitle,l as default,i as headings,o as html,e as slug,t as title};
