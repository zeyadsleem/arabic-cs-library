const a="hello-algo",s="chapter_hashing",n="Hashing",m="exercises",t="Exercises (تمارين)",e=[{depth:2,id:"concept-review-مراجعة-المفاهيم",text:"Concept Review (مراجعة المفاهيم)"},{depth:3,id:"searching-after-a-hash-collision-البحث-بعد-تصادم-التجزئة",text:"Searching After a Hash Collision (البحث بعد تصادم التجزئة)"},{depth:3,id:"where-do-elements-go-after-a-hash-table-expands-إلى-أين-تذهب-العناصر-بعد-توسع-جدول-التجزئة",text:"Where Do Elements Go After a Hash Table Expands? (إلى أين تذهب العناصر بعد توسّع جدول التجزئة؟)"},{depth:3,id:"can-11-still-be-found-after-deleting-6-هل-يمكن-العثور-على-11-بعد-حذف-6",text:"Can 11 Still Be Found After Deleting 6? (هل يمكن العثور على 11 بعد حذف 6؟)"},{depth:2,id:"programming-exercises-تمارين-برمجية",text:"Programming Exercises (تمارين برمجية)"},{depth:3,id:"compare-the-character-counts-of-two-strings-مقارنة-عدد-الأحرف-في-سلسلتين-نصيتين",text:"Compare the Character Counts of Two Strings (مقارنة عدد الأحرف في سلسلتين نصيتين)"}],p=`<h2 id="concept-review-مراجعة-المفاهيم"><bdi>Concept Review </bdi>(مراجعة المفاهيم)</h2>
<h3 id="searching-after-a-hash-collision-البحث-بعد-تصادم-التجزئة"><bdi>Searching After a Hash Collision </bdi>(البحث بعد تصادم التجزئة)</h3>
<p>جدول تجزئة فيه 5 دلاء ويستخدم دالة التجزئة <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>h</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo>=</mo><mi>x</mi><mtext> </mtext><mo lspace="0.22em" rspace="0.22em"><mrow><mi mathvariant="normal">m</mi><mi mathvariant="normal">o</mi><mi mathvariant="normal">d</mi></mrow></mo><mtext> </mtext><mn>5</mn></mrow><annotation encoding="application/x-tex">h(x)=x \\bmod 5</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal">h</span><span class="mopen">(</span><span class="mord mathnormal">x</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6944em;"></span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.0556em;"></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin"><span class="mord"><span class="mord mathrm">mod</span></span></span><span class="mspace" style="margin-right:0.0556em;"></span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">5</span></span></span></span>. وعند حدوث تصادم، تُوضع العناصر الواحد تلو الآخر في قائمة داخل ذلك الدلو.
أدخل <code>[1, 6, 11, 7]</code> بالترتيب:</p>
<!-- numbered-subquestions -->
<ol>
<li>اكتب محتويات الدلاء من 0 إلى 4.</li>
<li>عند البحث عن 6، أي دلو يُفحص أولاً، وأي العناصر تُفحص بالترتيب؟</li>
<li>استناداً إلى محتويات الدلاء من السؤال 1، هل تطمس الإدخالات اللاحقة الإدخالات السابقة؟ اشرح باستخدام طريقة حل التصادم هذه.</li>
</ol>
<div class="note">
<p class="note__title">الإجابة</p>
<ol>
<li>
<p>لأن <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>1</mn><mtext> </mtext><mo lspace="0.22em" rspace="0.22em"><mrow><mi mathvariant="normal">m</mi><mi mathvariant="normal">o</mi><mi mathvariant="normal">d</mi></mrow></mo><mtext> </mtext><mn>5</mn><mo>=</mo><mn>6</mn><mtext> </mtext><mo lspace="0.22em" rspace="0.22em"><mrow><mi mathvariant="normal">m</mi><mi mathvariant="normal">o</mi><mi mathvariant="normal">d</mi></mrow></mo><mtext> </mtext><mn>5</mn><mo>=</mo><mn>11</mn><mtext> </mtext><mo lspace="0.22em" rspace="0.22em"><mrow><mi mathvariant="normal">m</mi><mi mathvariant="normal">o</mi><mi mathvariant="normal">d</mi></mrow></mo><mtext> </mtext><mn>5</mn><mo>=</mo><mn>1</mn></mrow><annotation encoding="application/x-tex">1\\bmod5=6\\bmod5=11\\bmod5=1</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6944em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.0556em;"></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin"><span class="mord"><span class="mord mathrm">mod</span></span></span><span class="mspace" style="margin-right:0.0556em;"></span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">5</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6944em;"></span><span class="mord">6</span><span class="mspace" style="margin-right:0.0556em;"></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin"><span class="mord"><span class="mord mathrm">mod</span></span></span><span class="mspace" style="margin-right:0.0556em;"></span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">5</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6944em;"></span><span class="mord">11</span><span class="mspace" style="margin-right:0.0556em;"></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin"><span class="mord"><span class="mord mathrm">mod</span></span></span><span class="mspace" style="margin-right:0.0556em;"></span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">5</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">1</span></span></span></span>، بينما <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>7</mn><mtext> </mtext><mo lspace="0.22em" rspace="0.22em"><mrow><mi mathvariant="normal">m</mi><mi mathvariant="normal">o</mi><mi mathvariant="normal">d</mi></mrow></mo><mtext> </mtext><mn>5</mn><mo>=</mo><mn>2</mn></mrow><annotation encoding="application/x-tex">7\\bmod5=2</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6944em;"></span><span class="mord">7</span><span class="mspace" style="margin-right:0.0556em;"></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin"><span class="mord"><span class="mord mathrm">mod</span></span></span><span class="mspace" style="margin-right:0.0556em;"></span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">5</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">2</span></span></span></span>، تكون الدلاء كما يلي:</p>
<pre><code class="language-text">0: []
1: [1, 6, 11]
2: [7]
3: []
4: []
</code></pre>
</li>
<li>
<p>يذهب البحث عن 6 أولاً إلى الدلو 1، ثم يقارن 1 و6 بالترتيب. ويُعثر على الهدف في المقارنة الثانية.</p>
</li>
<li>
<p>تساوي قيم التجزئة يعني فقط أن العناصر تدخل الدلو نفسه، لا أن العناصر متساوية. فالسلسلة المنفصلة (separate chaining) تُبقي جميع العناصر المتصادمة في الدلو
وتقارنها واحداً تلو الآخر أثناء البحث، لذا لا يطمس أي من 1 و6 و11 الآخر.</p>
</li>
</ol>
</div>
<h3 id="where-do-elements-go-after-a-hash-table-expands-إلى-أين-تذهب-العناصر-بعد-توسع-جدول-التجزئة"><bdi>Where Do Elements Go After a Hash Table Expands? </bdi>(إلى أين تذهب العناصر بعد توسّع جدول التجزئة؟)</h3>
<p>جدول تجزئة يستخدم السلسلة المنفصلة كان في الأصل فيه 5 دلاء ودالة تجزئة <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>h</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo>=</mo><mi>x</mi><mtext> </mtext><mo lspace="0.22em" rspace="0.22em"><mrow><mi mathvariant="normal">m</mi><mi mathvariant="normal">o</mi><mi mathvariant="normal">d</mi></mrow></mo><mtext> </mtext><mn>5</mn></mrow><annotation encoding="application/x-tex">h(x)=x\\bmod5</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal">h</span><span class="mopen">(</span><span class="mord mathnormal">x</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6944em;"></span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.0556em;"></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin"><span class="mord"><span class="mord mathrm">mod</span></span></span><span class="mspace" style="margin-right:0.0556em;"></span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">5</span></span></span></span>.
والمفاتيح <code>[1, 6, 11]</code> كلها في الدلو 1.</p>
<p>وقد وُسّع الجدول الآن ليصبح فيه 7 دلاء، وأصبحت دالة التجزئة <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>h</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo>=</mo><mi>x</mi><mtext> </mtext><mo lspace="0.22em" rspace="0.22em"><mrow><mi mathvariant="normal">m</mi><mi mathvariant="normal">o</mi><mi mathvariant="normal">d</mi></mrow></mo><mtext> </mtext><mn>7</mn></mrow><annotation encoding="application/x-tex">h(x)=x\\bmod7</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal">h</span><span class="mopen">(</span><span class="mord mathnormal">x</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6944em;"></span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.0556em;"></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin"><span class="mord"><span class="mord mathrm">mod</span></span></span><span class="mspace" style="margin-right:0.0556em;"></span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">7</span></span></span></span>:</p>
<!-- numbered-subquestions -->
<ol>
<li>احسب رقم الدلو الجديد لكل من 1 و6 و11.</li>
<li>أي الدلاء تحتوي على عناصر بعد التوسّع؟</li>
<li>أثناء التوسّع، هل يمكن نسخ القائمة من الدلو القديم 1 كما هي إلى الدلو الجديد 1؟ اشرح باستخدام نتائج السؤالين 1 و2.</li>
</ol>
<div class="note">
<p class="note__title">الإجابة</p>
<ol>
<li>
<p>أرقام الدلاء الجديدة هي:</p>
<ul>
<li><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>1</mn><mtext> </mtext><mo lspace="0.22em" rspace="0.22em"><mrow><mi mathvariant="normal">m</mi><mi mathvariant="normal">o</mi><mi mathvariant="normal">d</mi></mrow></mo><mtext> </mtext><mn>7</mn><mo>=</mo><mn>1</mn></mrow><annotation encoding="application/x-tex">1\\bmod7=1</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6944em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.0556em;"></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin"><span class="mord"><span class="mord mathrm">mod</span></span></span><span class="mspace" style="margin-right:0.0556em;"></span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">7</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">1</span></span></span></span>;</li>
<li><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>6</mn><mtext> </mtext><mo lspace="0.22em" rspace="0.22em"><mrow><mi mathvariant="normal">m</mi><mi mathvariant="normal">o</mi><mi mathvariant="normal">d</mi></mrow></mo><mtext> </mtext><mn>7</mn><mo>=</mo><mn>6</mn></mrow><annotation encoding="application/x-tex">6\\bmod7=6</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6944em;"></span><span class="mord">6</span><span class="mspace" style="margin-right:0.0556em;"></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin"><span class="mord"><span class="mord mathrm">mod</span></span></span><span class="mspace" style="margin-right:0.0556em;"></span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">7</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">6</span></span></span></span>;</li>
<li><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>11</mn><mtext> </mtext><mo lspace="0.22em" rspace="0.22em"><mrow><mi mathvariant="normal">m</mi><mi mathvariant="normal">o</mi><mi mathvariant="normal">d</mi></mrow></mo><mtext> </mtext><mn>7</mn><mo>=</mo><mn>4</mn></mrow><annotation encoding="application/x-tex">11\\bmod7=4</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6944em;"></span><span class="mord">11</span><span class="mspace" style="margin-right:0.0556em;"></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin"><span class="mord"><span class="mord mathrm">mod</span></span></span><span class="mspace" style="margin-right:0.0556em;"></span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">7</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">4</span></span></span></span>.</li>
</ul>
</li>
<li>
<p>الدلو 1 يخزّن 1، والدلو 4 يخزّن 11، والدلو 6 يخزّن 6. ولم تعد المفاتيح الثلاثة مزدحمة في الدلو نفسه.</p>
</li>
<li>
<p>لا يمكن نسخ القائمة كما هي. فرقم الدلو يُحسب بأخذ باقي قسمة المفتاح على عدد الدلاء. وعندما يتغير عدد الدلاء من 5 إلى 7، قد يتغير رقم دلو المفتاح،
لذا يجب إعادة حساب موضع كل مفتاح. ولو نُسخ الدلو القديم 1 دون تغيير، لذهبت عمليات البحث اللاحقة باستخدام الصيغة الجديدة إلى الدلو 6 بحثاً عن 6 وإلى الدلو 4 بحثاً عن 11
ولما عثرت عليهما.</p>
</li>
</ol>
</div>
<h3 id="can-11-still-be-found-after-deleting-6-هل-يمكن-العثور-على-11-بعد-حذف-6"><bdi>Can 11 Still Be Found After Deleting 6? </bdi>(هل يمكن العثور على 11 بعد حذف 6؟)</h3>
<p>جدول تجزئة فيه 5 مواضع بفهارس <code>0–4</code> ويستخدم دالة التجزئة <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>h</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo>=</mo><mi>x</mi><mtext> </mtext><mo lspace="0.22em" rspace="0.22em"><mrow><mi mathvariant="normal">m</mi><mi mathvariant="normal">o</mi><mi mathvariant="normal">d</mi></mrow></mo><mtext> </mtext><mn>5</mn></mrow><annotation encoding="application/x-tex">h(x)=x\\bmod5</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal">h</span><span class="mopen">(</span><span class="mord mathnormal">x</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6944em;"></span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.0556em;"></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin"><span class="mord"><span class="mord mathrm">mod</span></span></span><span class="mspace" style="margin-right:0.0556em;"></span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">5</span></span></span></span>.
وعند حدوث تصادم، يبحث يميناً انطلاقاً من الفهرس الذي تنتجه دالة التجزئة عن أول موضع فارغ.</p>
<p>أدخل <code>[1, 6, 11]</code> بالترتيب:</p>
<!-- numbered-subquestions -->
<ol>
<li>عند أي فهرس يُخزَّن كل عدد في النهاية؟</li>
<li>عند البحث عن 11، أي الفهارس تُفحص بالترتيب؟</li>
<li>لنفترض أن حذف 6 يغيّر موضعه مباشرةً إلى «موضع فارغ غير مستخدم»، وأن البحث يتوقف كلما وصل إلى موضع فارغ.
فماذا يحدث عند البحث عن 11 بعد ذلك؟ هل نتيجة هذا البحث صحيحة؟ وإن وُجدت مشكلة، فكيف يمكن تجنبها؟</li>
</ol>
<div class="note">
<p class="note__title">الإجابة</p>
<ol>
<li>
<p>يُخزَّن العدد 1 عند الفهرس 1. ويُربط العدد 6 أيضاً بالفهرس 1، لذا يُخزَّن بعد التصادم عند الفهرس 2.
ويبدأ العدد 11 أيضاً من الفهرس 1، ويتجاوز الفهرس 1 و2 المشغولين، ثم يُخزَّن في النهاية عند الفهرس 3.</p>
</li>
<li>
<p>يفحص البحث عن 11 الفهارس <code>1, 2, 3</code> بالترتيب ويجده عند الفهرس 3.</p>
</li>
<li>
<p>إذا تغيّر معنى الفهرس 2 ليصبح «غير مستخدم قط»، فإن البحث عن 11 يفحص الفهرس 1 ثم يتوقف عند الفهرس 2،
مستنتجاً خطأً أن 11 غير موجود. وينبغي أن يترك الحذف علامة «محذوف».
والبحث الذي يصل إلى هذه العلامة يواصل إلى الفهرس التالي (بالالتفاف من الفهرس 4 إلى الفهرس 0)، في حين قد يعيد إدخال لاحق استخدام الموضع.</p>
</li>
</ol>
</div>
<div class="exercises"><h2 id="programming-exercises-تمارين-برمجية"><bdi>Programming Exercises </bdi>(تمارين برمجية)</h2>
<h3 id="compare-the-character-counts-of-two-strings-مقارنة-عدد-الأحرف-في-سلسلتين-نصيتين"><bdi>Compare the Character Counts of Two Strings </bdi>(مقارنة عدد الأحرف في سلسلتين نصيتين)</h3>
<p>بمعطى سلسلتين نصيتين <code>s</code> و<code>t</code> تحتويان على أحرف إنجليزية صغيرة فقط،
يمكنك إعادة ترتيب الأحرف في <code>s</code> بأي ترتيب، لكن لا يجوز لك إضافة أحرف أو حذفها أو استبدالها.</p>
<p>حدّد ما إذا كانت السلسلة المعاد ترتيبها يمكن أن تشكّل <code>t</code>. أعد <code>true</code> إن أمكن و<code>false</code> خلاف ذلك.
استخدم جدول تجزئة لتسجيل عدد مرات ظهور كل حرف. ولا ترتّب الأحرف في السلسلتين.</p>
<div class="note">
<p class="note__title">تلميحات</p>
<ol>
<li>إذا اختلف طول السلسلتين، فلا يمكن أن تحتويا كل حرف بالعدد نفسه من المرات</li>
<li>استخدم جدول تجزئة لتسجيل عدد كل حرف؛ وزد العدد المقابل أثناء مسح s</li>
<li>أنقص العدد المقابل أثناء مسح t؛ ولا تحتوي السلسلتان كل حرف بالعدد نفسه من المرات إلا إذا كان كل عدد مساوياً 0 في النهاية</li>
</ol>
</div>
<p><a href="https://leetcode.com/problems/valid-anagram/">LeetCode</a>{ .rounded-button .exercise-button target=&quot;_blank&quot; rel=&quot;noopener noreferrer&quot; }</p>
</div>`,l={book:a,chapter:s,chapterTitle:n,slug:m,title:t,headings:e,html:p};export{a as book,s as chapter,n as chapterTitle,l as default,e as headings,p as html,m as slug,t as title};
