const s="mit-6100l",a="recitations",n="الجلسات التطبيقية",t="rec3",e="الجلسة التطبيقية 3: الأعداد الثنائية، والتقريب، والدوال",p=[{depth:2,id:"sources-attribution-and-license-المصادر-والنسبة-والترخيص",text:"Sources, attribution and license (المصادر والنسبة والترخيص)"},{depth:2,id:"related-lecture-المحاضرة-المرتبطة",text:"Related lecture (المحاضرة المرتبطة)"},{depth:2,id:"reminders-تذكيرات",text:"Reminders (تذكيرات)"},{depth:2,id:"lecture-4-recap-simple-programs-and-an-introduction-to-binary-numbers-مراجعة-المحاضرة-4",text:"Lecture 4 recap: simple programs and an introduction to binary numbers (مراجعة المحاضرة 4)"},{depth:3,id:"simple-programs-1-البرامج-البسيطة",text:"Simple Programs (1. البرامج البسيطة)"},{depth:3,id:"intro-to-binary-numbers-2-مقدمة-إلى-الأعداد-الثنائية",text:"Intro to Binary Numbers (2. مقدّمة إلى الأعداد الثنائية)"},{depth:2,id:"lecture-5-recap-floats-fractions-and-approximation-algorithms-مراجعة-المحاضرة-5",text:"Lecture 5 recap: floats, fractions and approximation algorithms (مراجعة المحاضرة 5)"},{depth:3,id:"floats-1-الأعداد-العشرية",text:"Floats (1. الأعداد العشرية)"},{depth:3,id:"fractions-amp-approximation-2-الكسور-والتقريب",text:"Fractions &amp; Approximation (2. الكسور والتقريب)"},{depth:3,id:"approximation-algorithms-3-خوارزميات-التقريب",text:"Approximation Algorithms (3. خوارزميات التقريب)"},{depth:2,id:"lecture-6-recap-bisection-search-and-newton-raphson-مراجعة-المحاضرة-6",text:"Lecture 6 recap: bisection search and Newton-Raphson (مراجعة المحاضرة 6)"},{depth:3,id:"bisection-search-1-البحث-بالتنصيف",text:"Bisection Search (1. البحث بالتنصيف)"},{depth:3,id:"newton-raphson-2-نيوتنرافسون",text:"Newton-Raphson (2. نيوتن–رافسون)"},{depth:2,id:"functions-and-scope-المحاضرة-7-الدوال-والنطاق",text:"Functions and Scope (المحاضرة 7: الدوال والنطاق)"},{depth:3,id:"functions-الدوال",text:"Functions (الدوال)"},{depth:3,id:"scope-النطاق",text:"Scope (النطاق)"}],i=`<h1><bdi><strong>Recitation 3 </bdi>(الجلسة التطبيقية 3)</strong></h1>
<h2 id="sources-attribution-and-license-المصادر-والنسبة-والترخيص"><bdi>Sources, attribution and license </bdi>(المصادر والنسبة والترخيص)</h2>
<p>المادة الأصلية: <strong><strong>Ana Bell (آنا بيل)</strong></strong>، <strong>MIT OpenCourseWare (MIT OCW)</strong>، معهد ماساتشوستس للتكنولوجيا، مقرر <strong>6.100L: مقدمة في علوم الحاسوب والبرمجة باستخدام Python</strong>، <strong>خريف 2022 (Fall 2022)</strong>.</p>
<ul>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_rec03_zip/">صفحة الجلسة الرسمية على OCW</a>.</li>
</ul>
<p>هذه ترجمة وتكييف عربي غير رسمي وفق <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">رخصة CC BY-NC-SA 4.0: النسبة–غير التجاري–المشاركة بالمثل</a>، ولا تعني اعتمادًا أو تأييدًا من MIT أو MIT OCW. <a href="https://ocw.mit.edu/terms/">شروط الاستخدام والاستشهاد</a>.</p>
<p><strong>منهج الترجمة:</strong> لكل عنوان في الملخّص الأصلي عنوان مستقل، وحُفظ ترتيب العناوين والمحاور والتذكيرات كما في الأصل. الشيفرة محفوظة بالإنجليزية، والمعادلات والرموز باقية كما هي. لم تُضمَّن صور.</p>
<h2 id="related-lecture-المحاضرة-المرتبطة"><bdi>Related lecture </bdi>(المحاضرة المرتبطة)</h2>
<p>تُرافق هذه الجلسة التطبيقية <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-7-decomposition-abstraction-functions/">المحاضرة 7: التفكيك والتجريد والدوال (Decomposition, Abstraction, Functions)</a>. ويعرض ملخّصها مراجعةً لما في المحاضرات 4 و5 و6، ثم مقدّمةً <strong>Functions (إلى الدوال)</strong> <strong>Scope (والنطاق)</strong>.</p>
<h2 id="reminders-تذكيرات"><bdi><strong>Reminders </bdi>(تذكيرات)</strong></h2>
<p>6.100L، الجلسة التطبيقية 3 — 30 سبتمبر 2022.</p>
<ul>
<li>مسابقة MQ4 الأربعاء المقبل 10/5.</li>
<li>مجموعة المسائل PS1 مستحقّة الأربعاء المقبل.</li>
</ul>
<h2 id="lecture-4-recap-simple-programs-and-an-introduction-to-binary-numbers-مراجعة-المحاضرة-4"><bdi><strong>Lecture 4 recap: simple programs and an introduction to binary numbers </bdi>(مراجعة المحاضرة 4)</strong></h2>
<h3 id="simple-programs-1-البرامج-البسيطة"><bdi><strong>Simple Programs </bdi>(1. البرامج البسيطة)</strong></h3>
<ul>
<li>خوارزميات <strong>guess-and-check (التحقّق والتخمين)</strong> إحدى طرق إيجاد حلّ لمشكلة عبر <strong>exhaustive enumeration (التعداد الشامل)</strong>.</li>
<li>خمّن الحلّ، ثم قيّم التخمين، ثم عدّل التخمين تعديلًا مبنيًّا على فهم، وكرّر…</li>
<li>كرّر هذه الخطوات حتى تجد حلًّا، أو حتى تستنفد مجموعة الحلول الممكنة لديك.</li>
<li>برامج مثال: تخمين الجذر التربيعي أو الجذر التكعيبي.</li>
</ul>
<h3 id="intro-to-binary-numbers-2-مقدمة-إلى-الأعداد-الثنائية"><bdi><strong>Intro to Binary Numbers </bdi>(2. مقدّمة إلى الأعداد الثنائية)</strong></h3>
<ul>
<li>تستخدم الحاسبات الأعداد الثنائية.</li>
<li>كلّ شيء يُخزَّن في إحدى حالتين — إمّا 0 وإمّا 1.</li>
<li>الأعداد الثنائية كفؤة، وسهلة إجراء العمليات عليها.</li>
<li>تُسمّى تسلسل من الأعداد الثنائية، مثل 00110011، <strong>sequence of bits (تسلسل بتات)</strong>.</li>
<li>يمكن تحويل الأعداد في الأساس 10 إلى أعداد ثنائية والعكس.</li>
</ul>
<p>بّتات الأولى الثماني هي قوى الاثنين:</p>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mn>128</mn><mo separator="true">,</mo><mn>64</mn><mo separator="true">,</mo><mn>32</mn><mo separator="true">,</mo><mn>16</mn><mo separator="true">,</mo><mn>8</mn><mo separator="true">,</mo><mn>4</mn><mo separator="true">,</mo><mn>2</mn><mo separator="true">,</mo><mn>1</mn></mrow><annotation encoding="application/x-tex">128, 64, 32, 16, 8, 4, 2, 1</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8389em;vertical-align:-0.1944em;"></span><span class="mord">128</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord">64</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord">32</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord">16</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord">8</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord">4</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord">2</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord">1</span></span></span></span></span>
<p>ففي البتّات الثماني الأولى يمكننا تخزين أرقام حتى 256 (من دون شمولها).</p>
<p><strong>مثال:</strong> حوّل العدد 56 في الأساس 10 إلى تمثيله الثنائي.</p>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mn>56</mn><mo>=</mo><mn>00111000</mn></mrow><annotation encoding="application/x-tex">56 = 00111000</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">56</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">00111000</span></span></span></span></span>
<p><strong>مثال 2:</strong> حوّل 00011001 إلى الأساس 10.</p>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mn>00011001</mn><mo>=</mo><mn>1</mn><mo>∗</mo><mn>1</mn><mo>+</mo><mn>1</mn><mo>∗</mo><mn>8</mn><mo>+</mo><mn>1</mn><mo>∗</mo><mn>16</mn><mo>=</mo><mn>25</mn></mrow><annotation encoding="application/x-tex">00011001 = 1*1 + 1*8 + 1*16 = 25</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">00011001</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">∗</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">∗</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">8</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">∗</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">16</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">25</span></span></span></span></span>
<h2 id="lecture-5-recap-floats-fractions-and-approximation-algorithms-مراجعة-المحاضرة-5"><bdi><strong>Lecture 5 recap: floats, fractions and approximation algorithms </bdi>(مراجعة المحاضرة 5)</strong></h2>
<h3 id="floats-1-الأعداد-العشرية"><bdi><strong>Floats </bdi>(1. الأعداد العشرية)</strong></h3>
<ul>
<li>تستخدم بايثون «الفاصلة العائمة» (floating point) لتقريب الأعداد الحقيقية.</li>
<li>العمليات على الأعداد العشرية تُدخل خطأ صغيرًا جدًّا.</li>
<li>أخطاء صغيرة كثيرة تتحوّل إلى خطأ أكبر.</li>
</ul>
<h3 id="fractions-amp-approximation-2-الكسور-والتقريب"><bdi><strong>Fractions &amp; Approximation </bdi>(2. الكسور والتقريب)</strong></h3>
<ul>
<li>نستخدم الفكرة نفسها لتخزين الكسور في النظام الثنائي، برفع 2 إلى أُسّ عدد سالب.</li>
</ul>
<p>في النهاية، يمثّل الحاسوب كلّ شيء في بتات. ولذلك تُقرَّب الأعداد التي فيها خانات كثيرة بعد الفاصلة العشرية غالبًا.</p>
<p>ونتيجة لذلك، كن حذرًا عند المقارنة بين الأعداد العشرية وعند العمل بها.</p>
<h3 id="approximation-algorithms-3-خوارزميات-التقريب"><bdi><strong>Approximation Algorithms </bdi>(3. خوارزميات التقريب)</strong></h3>
<ul>
<li>مثل التحقّق والتخمين، لكنّ الهدف إيجاد إجابة تُعدّ «جيدة كفاية»، وليست بالضرورة دقيقة.</li>
<li>خمّن إجابة، ثم افحص إن كانت «جيدة كفاية»، فإن لم تكن عدّل تخمينك تعديلًا مبنيًّا على فهم، وكرّر حتى يصير تخمينك «جيدًا كفاية».</li>
<li>المعاملات الرئيسة: <strong>increment (مقدار الزيادة)</strong>، <strong>epsilon (وإيبسيلون)</strong>، وعدد التخمينات، إلخ…</li>
<li>تذكّر أن تضع في حسابك ما يحدث إن تجاوزت شرط التوقّف «قريب كفاية» — لا نريد حلقة لا نهائية.</li>
</ul>
<h2 id="lecture-6-recap-bisection-search-and-newton-raphson-مراجعة-المحاضرة-6"><bdi><strong>Lecture 6 recap: bisection search and Newton-Raphson </bdi>(مراجعة المحاضرة 6)</strong></h2>
<h3 id="bisection-search-1-البحث-بالتنصيف"><bdi><strong>Bisection Search </bdi>(1. البحث بالتنصيف)</strong></h3>
<ul>
<li>خوارزمية بحث تُطبَّق على المسائل التي فيها <strong>inherent (ترتيب طبيعي)</strong> لمجال الإجابات الممكنة (مثل قائمة أعداد مرتّبة).</li>
<li>خطوات خوارزمية بحث ثنائي مبسّطة:
<ul>
<li>خمّن نقطة منتصف المجال.</li>
<li>إن لم تكن الإجابة، افحص إن كانت الإجابة أكبر أم أصغر من نقطة المنتصف.</li>
<li>غيّر المجال.</li>
<li>كرّر.</li>
</ul>
</li>
<li>تقطع هذه الطريقة مجموعة الإجابات الممكنة المراد فحصها إلى النصف في كل مرحلة، ومن ثمّ لها خاصية النموّ اللوغاريتمي، ومن ثمّ فهي خوارزمية أكثر كفاءة.</li>
</ul>
<h3 id="newton-raphson-2-نيوتنرافسون"><bdi><strong>Newton-Raphson </bdi>(2. نيوتن–رافسون)</strong></h3>
<ul>
<li>خوارزمية تقريب عامّة لإيجاد جذور <strong>polynomial (كثير الحدود)</strong> في متغيّر واحد.</li>
<li>لدينا دالة كثير حدود <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>p</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">p(x)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal">p</span><span class="mopen">(</span><span class="mord mathnormal">x</span><span class="mclose">)</span></span></span></span>، والهدف حلّ المعادلة من أجل <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>r</mi></mrow><annotation encoding="application/x-tex">r</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">r</span></span></span></span> بحيث <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>p</mi><mo stretchy="false">(</mo><mi>r</mi><mo stretchy="false">)</mo><mo>=</mo><mn>0</mn></mrow><annotation encoding="application/x-tex">p(r) = 0</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal">p</span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0278em;">r</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">0</span></span></span></span>.</li>
<li>بيّن نيوتن–رافسون أنّه:
<ul>
<li>
<p>إن كان <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>g</mi></mrow><annotation encoding="application/x-tex">g</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.625em;vertical-align:-0.1944em;"></span><span class="mord mathnormal" style="margin-right:0.0359em;">g</span></span></span></span> تقريبًا للجذر <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>r</mi></mrow><annotation encoding="application/x-tex">r</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">r</span></span></span></span>، فإنّ</p>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>g</mi><mo>−</mo><mfrac><mrow><mi>p</mi><mo stretchy="false">(</mo><mi>g</mi><mo stretchy="false">)</mo></mrow><mrow><msup><mi>p</mi><mo mathvariant="normal" lspace="0em" rspace="0em">′</mo></msup><mo stretchy="false">(</mo><mi>g</mi><mo stretchy="false">)</mo></mrow></mfrac></mrow><annotation encoding="application/x-tex">g - \\frac{p(g)}{p&#x27;(g)}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7778em;vertical-align:-0.1944em;"></span><span class="mord mathnormal" style="margin-right:0.0359em;">g</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.363em;vertical-align:-0.936em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.427em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal">p</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6779em;"><span style="top:-2.989em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">′</span></span></span></span></span></span></span></span></span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0359em;">g</span><span class="mclose">)</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">p</span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0359em;">g</span><span class="mclose">)</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.936em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span>
<p>تقريب أفضل، حيث <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mi>p</mi><mo mathvariant="normal" lspace="0em" rspace="0em">′</mo></msup></mrow><annotation encoding="application/x-tex">p&#x27;</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.9463em;vertical-align:-0.1944em;"></span><span class="mord"><span class="mord mathnormal">p</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.7519em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">′</span></span></span></span></span></span></span></span></span></span></span></span> هي مشتقّة <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>p</mi></mrow><annotation encoding="application/x-tex">p</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.625em;vertical-align:-0.1944em;"></span><span class="mord mathnormal">p</span></span></span></span>.</p>
</li>
</ul>
</li>
</ul>
<h2 id="functions-and-scope-المحاضرة-7-الدوال-والنطاق"><bdi><strong>Functions and Scope </bdi>(المحاضرة 7: الدوال والنطاق)</strong></h2>
<h3 id="functions-الدوال"><bdi><strong>Functions </bdi>(الدوال)</strong></h3>
<ul>
<li>تلتقط الدوال العمل الحسابي داخل صندوق أسود.</li>
<li>تتيح لنا إعادة استخدام الشيفرة وكتابة برامج بصياغة أكثر إيجازًا.</li>
<li>تأخذ الدوال مدخلات وتُعيد مخرجات.</li>
<li>تُسمّى <strong>parameters (المدخلات معاملات)</strong> للدالة، وتُعاد المخرجات عبر عبارة <code>return</code>.</li>
<li>استدعاء دالة:</li>
</ul>
<pre><code class="language-python">My_output = function_name(arg1, arg2, …, argN)
</code></pre>
<ul>
<li>وعند الاستدعاء، تُستبدل الدالة كاملةً <strong>return value (بقيمة الإعادة)</strong>.</li>
<li><code>print</code> مقابل <code>return</code>:
<ul>
<li><code>print</code>: للمستخدم، يعرض قيمة فحسب.</li>
<li><code>return</code>: للحاسوب، ويتيح لك إرسال قيم من الدالة إلى أجزاء أخرى من شيفرتك.
<ul>
<li>لا يُنفَّذ أيّ شيء في الدالة بعد تنفيذ عبارة <code>return</code>.</li>
<li>القيمة المُعادة الافتراضية في بايثون هي <code>None</code>.</li>
</ul>
</li>
</ul>
</li>
</ul>
<h3 id="scope-النطاق"><bdi><strong>Scope </bdi>(النطاق)</strong></h3>
<ul>
<li>تُتابَع إسنادات المتغيّرات في <strong>symbol table (جدول رموز)</strong> أو <strong>stack frame (إطار مكدّس)</strong> يربط أسماء المتغيّرات بقيمها.</li>
<li>عند استدعاء دالة، يُنشأ إطار مكدّس جديد.</li>
<li>عند إعادة الدالة، يُزال إطار المكدّس أو يُتلف.</li>
<li>يقدّم Python Tutor تصورًا جيّدًا لذلك: https://pythontutor.com/.</li>
</ul>
`,l={book:s,chapter:a,chapterTitle:n,slug:t,title:e,headings:p,html:i};export{s as book,a as chapter,n as chapterTitle,l as default,p as headings,i as html,t as slug,e as title};
