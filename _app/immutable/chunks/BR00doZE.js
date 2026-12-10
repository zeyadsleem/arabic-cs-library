const s="dive-into-systems",n="c12-codeopt",a="12. تحسين الشيفرة",e="index",o="12. تحسين الشيفرة",t=[{depth:3,id:"what-compilers-actually-do-ما-تفعله-المصرفات-بالفعل",text:"What compilers actually do (ما تفعله المصرّفات بالفعل)"},{depth:3,id:"what-compilers-cant-always-do-the-benefits-of-learning-code-optimization-ما-لا-تستطيع-المصرفات-فعله-دائما-فوائد-تعلم-تحسين-الشيفرة",text:"What compilers can't always do: the benefits of learning code optimization (ما لا تستطيع المصرّفات فعله دائمًا: فوائد تعلّم تحسين الشيفرة)"},{depth:3,id:"working-with-your-compiler-an-example-program-التعاون-مع-مصرفك-برنامج-نموذجي",text:"Working with your compiler: an example program (التعاون مع مصرّفك: برنامج نموذجي)"},{depth:3,id:"references-المراجع",text:"References (المراجع)"},{depth:3,id:"1211-using-callgrind-to-profile-استخدام-callgrind-للتنميط",text:"12.1.1. Using Callgrind to profile (استخدام Callgrind للتنميط)"},{depth:3,id:"1212-loop-invariant-code-motion-نقل-شيفرة-ثابت-الحلقة",text:"12.1.2. Loop-invariant code motion (نقل شيفرة ثابت الحلقة)"},{depth:3,id:"1221-function-inlining-تضمين-الدوال",text:"12.2.1. Function inlining (تضمين الدوال)"},{depth:3,id:"1222-loop-unrolling-فتح-الحلقات",text:"12.2.2. Loop unrolling (فتح الحلقات)"},{depth:3,id:"1231-loop-interchange-تبديل-الحلقات",text:"12.3.1. Loop interchange (تبديل الحلقات)"},{depth:3,id:"1232-other-compiler-optimizations-for-improving-locality-fission-and-fusion-تحسينات-أخرى-للمصرف-لتحسين-المحلية-التفكيك-والدمج",text:"12.3.2. Other compiler optimizations for improving locality: fission and fusion (تحسينات أخرى للمصرّف لتحسين المحلية: التفكيك والدمج)"},{depth:3,id:"1233-memory-profiling-with-massif-تنميط-الذاكرة-باستخدام-massif",text:"12.3.3. Memory profiling with Massif (تنميط الذاكرة باستخدام Massif)"}],p=`<p><strong>code optimization (تحسين الشيفرة)</strong> هو عملية تحسين برنامج بتقليل حجم شيفرته أو تعقيدها أو استخدامه للذاكرة أو زمن تشغيله (أو مزيج من ذلك) من دون تغيير وظيفته الجوهرية. وتتضمن أنظمة التصريف الكثيرة مُحسِّن شيفرة كخطوة وسيطة. وتحديدًا، يطبّق <strong>optimizing compiler (المصرّف المُحسِّن)</strong> تحويلات تحسّن الشيفرة كجزء من عملية التصريف. وجميع الـ compilers الحديثة تقريبًا (ومنها GCC) هي optimizing compilers. وينفّذ C compiler الخاص بـ GCC تنوعًا واسعًا من <strong>optimization flags (أعلام التحسين)</strong> التي تمنح المبرمجين وصولًا مباشرًا إلى مجموعة جزئية من التحسينات المنفَّذة. وتحسّن أعلام الـ compiler optimization الشيفرة على حساب زمن التصريف وسهولة التنقيح. وللتبسيط، يجمّع GCC مجموعة جزئية من الـ optimization flags هذه في <strong>optimization levels (مستويات تحسين)</strong> مختلفة يمكن للمبرمج استدعاؤها مباشرة. فمثلًا، يصرّف الأمر التالي برنامجًا نموذجيًا بتحسينات المستوى 1:</p>
<pre><code class="language-bash">$ gcc -O1 -o program program.c
</code></pre>
<p>تنفّذ تحسينات المستوى 1 (<code>-O1</code> أو <code>-O</code>) في GCC تحسينات أساسية لتقليل حجم الشيفرة وزمن التنفيذ مع محاولة إبقاء زمن التصريف عند أدنى حد. وتشمل تحسينات المستوى 2 (<code>-O2</code>) معظم التحسينات المنفَّذة في GCC التي لا تتضمن مقايضة بين المساحة والأداء. وأخيرًا، ينفّذ المستوى 3 (<code>-O3</code>) تحسينات إضافية (مثل تضمين الدوال الذي نناقشه لاحقًا في هذا الفصل)، وقد يجعل تصريف البرنامج يستغرق وقتًا أطول بكثير. <a href="https://gcc.gnu.org/onlinedocs/gcc/Optimize-Options.html">وتوثّق وثائق GCC</a> الـ optimization flags المنفَّذة بالتفصيل.</p>
<p>تتجاوز المناقشة المفصلة للـ compilers المُحسِّنة وبنائها وتشغيلها نطاق هذا الكتاب؛ ونشجع القراء المهتمين على الاطلاع على الكتاب المرجعي <em>Compilers: Principles, Techniques, and Tools</em> لـ Aho وSethi وUlman. بل إن غرض هذا الفصل هو إبراز بعض الأمور التي تستطيع معظم الـ compilers فعلها (والتي لا تستطيعها)، وكيف يمكن للمبرمجين التعاون مع الـ compilers الخاصّة بهم وأدوات التنميط للمساعدة في تحسين شيفرتهم.</p>
<h3 id="what-compilers-actually-do-ما-تفعله-المصرفات-بالفعل"><bdi>What compilers actually do </bdi>(ما تفعله المصرّفات بالفعل)</h3>
<p>تُوصف بإيجاز في الأقسام القادمة عدة تحسينات شائعة تجريها جميع الـ compilers تقريبًا. وينبغي للطلاب <em>ألا</em> ينفّذوا هذه التحسينات يدويًا أبدًا، لأن الـ compiler ينفّذها بالفعل.</p>
<p>Constant folding (طيّ الثوابت)</p>
<p>تُقيَّم الثوابت في الشيفرة في زمن التصريف لتقليل عدد <strong>instructions (التعليمات)</strong> الناتجة. فمثلًا، في مقطع الشيفرة التالي، يستبدل <strong>macro expansion (توسيع الماكرو)</strong> الـ statement <code>int debug = N-5</code> بالـ statement <code>int debug = 5-5</code>. ثم يحدّث <strong>constant folding (طيّ الثوابت)</strong> هذه الـ statement إلى <code>int debug = 0</code>.</p>
<pre><code class="language-c"><span class="hljs-meta">#<span class="hljs-keyword">define</span> N 5</span>
<span class="hljs-type">int</span> debug = N - <span class="hljs-number">5</span>; <span class="hljs-comment">//constant folding changes this statement to debug = 0;</span>
</code></pre>
<p>Constant propagation (انتشار الثوابت)</p>
<p>يستبدل <strong>constant propagation (انتشار الثوابت)</strong> الـ variables بقيمة ثابتة إذا كانت تلك القيمة معروفة في زمن التصريف. فكّر في مقطع الشيفرة التالي:</p>
<pre><code class="language-c"><span class="hljs-type">int</span> debug = <span class="hljs-number">0</span>;

<span class="hljs-comment">//sums up all the elements in an array</span>
<span class="hljs-type">int</span> <span class="hljs-title function_">doubleSum</span><span class="hljs-params">(<span class="hljs-type">int</span> *<span class="hljs-built_in">array</span>, <span class="hljs-type">int</span> length)</span>{
    <span class="hljs-type">int</span> i, total = <span class="hljs-number">0</span>;
    <span class="hljs-keyword">for</span> (i = <span class="hljs-number">0</span>; i &lt; length; i++){
        total += <span class="hljs-built_in">array</span>[i];
        <span class="hljs-keyword">if</span> (debug) {
            <span class="hljs-built_in">printf</span>(<span class="hljs-string">&quot;array[%d] is: %d\\n&quot;</span>, i, <span class="hljs-built_in">array</span>[i]);
        }
    }
    <span class="hljs-keyword">return</span> <span class="hljs-number">2</span> * total;
}
</code></pre>
<p>سيغيّر الـ compiler الذي يستخدم constant propagation <code>if (debug)</code> إلى <code>if (0)</code>.</p>
<p>Dead code elimination (إزالة الشيفرة الميتة)</p>
<p>ليس غريبًا أن يكون برنامج ما مليئًا بـ variables أو <strong>assignments (إسنادات)</strong> أو <strong>statements (عبارات)</strong> غير مستخدمة. ومع أن هذه الـ statements غير اللازمة نادرًا ما تُضاف عن قصد، فهي غالبًا ناتج طبيعي عن التكرار والتحسين المستمرين في دورة تطوير البرمجيات. وإذا بقيت دون اكتشاف، يمكن أن تدفع هذه التسلسلات المعروفة بـ <strong>dead code (الشيفرة الميتة)</strong> الـ compilers إلى إخراج instructions تجميع غير ضرورية تهدد بدورها وقت المعالجة. وتستخدم معظم الـ compilers تقنيات مثل تحليل تدفق البيانات لتحديد مقاطع الشيفرة غير القابلة للوصول وبالتالي إزالتها. وكثيرًا ما تجعل <strong>dead code elimination (إزالة الشيفرة الميتة)</strong> البرنامج أسرع بتقليص حجم الشيفرة ومجموعة الـ instructions المرتبطة بها. وكمثال، لنعد إلى function <code>doubleSum</code> التي استخدم فيها الـ compiler constant propagation لاستبدال <code>debug</code> بـ <code>0</code> في statement <code>if</code>:</p>
<pre><code class="language-c"><span class="hljs-type">int</span> debug = <span class="hljs-number">0</span>;

<span class="hljs-comment">//sums up all the elements in an array</span>
<span class="hljs-type">int</span> <span class="hljs-title function_">doubleSum</span><span class="hljs-params">(<span class="hljs-type">int</span> *<span class="hljs-built_in">array</span>, <span class="hljs-type">int</span> length)</span>{
    <span class="hljs-type">int</span> i, total = <span class="hljs-number">0</span>;
    <span class="hljs-keyword">for</span> (i = <span class="hljs-number">0</span>; i &lt; length; i++){
        total += <span class="hljs-built_in">array</span>[i];
        <span class="hljs-keyword">if</span> (<span class="hljs-number">0</span>) { <span class="hljs-comment">//debug replaced by constant propagation by compiler</span>
            <span class="hljs-built_in">printf</span>(<span class="hljs-string">&quot;array[%d] is: %d\\n&quot;</span>, i, <span class="hljs-built_in">array</span>[i]);
        }
    }
    <span class="hljs-keyword">return</span> <span class="hljs-number">2</span> * total;
}
</code></pre>
<p>يدرك الـ compiler الذي يستخدم تحليل تدفق البيانات أن الـ <code>if</code> statement تُقيَّم دائمًا إلى خطأ وأن الـ <code>printf</code> statement لا تُنفَّذ أبدًا. ولذلك يحذف الـ compiler الـ <code>if</code> statement ونداء <code>printf</code> من الملف التنفيذي المصرَّف. كما تحذف مرور أخرى الـ statement <code>debug = 0</code>.</p>
<p>Simplifying expressions (تبسيط التعبيرات)</p>
<p>بعض الـ instructions أغلى من غيرها. فمثلًا، تستغرق الـ arithmetic instructions <code>imul</code> و<code>idiv</code> في لغة التجميع وقتًا طويلًا في التنفيذ. وتحاول الـ compilers عادةً تقليل عدد الـ instructions الغالية بتبسيط العمليات الرياضية كلما أمكن. فمثلًا، في function <code>doubleSum</code>، قد يستبدل الـ compiler <strong>expression (التعبير)</strong> <code>2 * total</code> بالـ expression <code>total + total</code> لأن instruction الجمع أقل كلفة من الضرب:</p>
<pre><code class="language-c"><span class="hljs-comment">//declaration of debug removed through dead-code elimination</span>

<span class="hljs-comment">//sums up all the elements in an array</span>
<span class="hljs-type">int</span> <span class="hljs-title function_">doubleSum</span><span class="hljs-params">(<span class="hljs-type">int</span> *<span class="hljs-built_in">array</span>, <span class="hljs-type">int</span> length)</span>{
    <span class="hljs-type">int</span> i, total = <span class="hljs-number">0</span>;
    <span class="hljs-keyword">for</span> (i = <span class="hljs-number">0</span>; i &lt; length; i++){
        total += <span class="hljs-built_in">array</span>[i];
        <span class="hljs-comment">//if statement removed through data-flow analysis</span>
    }
    <span class="hljs-keyword">return</span> total + total; <span class="hljs-comment">//simplifying expression</span>
}
</code></pre>
<p>وبالمثل، سيحوّل الـ compiler تسلسلات الشيفرة ذات الإزاحة على البتات وعمليات البتات الأخرى لتبسيط الـ expressions. فمثلًا، قد يستبدل الـ compiler الـ expression <code>total * 8</code> بالـ expression <code>total &lt;&lt; 3</code>، أو الـ expression <code>total % 8</code> بالـ expression <code>total &amp; 7</code>، بما أن عمليات البتات تُنفَّذ بـ instruction سريعة واحدة.</p>
<h3 id="what-compilers-cant-always-do-the-benefits-of-learning-code-optimization-ما-لا-تستطيع-المصرفات-فعله-دائما-فوائد-تعلم-تحسين-الشيفرة"><bdi>What compilers can't always do: the benefits of learning code optimization </bdi>(ما لا تستطيع المصرّفات فعله دائمًا: فوائد تعلّم تحسين الشيفرة)</h3>
<p>بالنظر إلى فوائد الـ optimizing compilers، قد لا يكون واضحًا فورًا سبب فائدة تعلّم الـ code optimization. وقد يغريك التفكير في الـ compiler كصندوق أسود سحري «ذكي». وفي نهاية الأمر، الـ compiler قطعة برمجية تنفّذ سلسلة من تحويلات الشيفرة في محاولة لتسريعها. كما أن الـ compilers محدودة في أنواع التحسينات التي تستطيع تنفيذها.</p>
<p>Algorithmic strength reduction is impossible (تقليل القوة الخوارزمي مستحيل)</p>
<p>السبب الأول لضعف أداء الشيفرة هو الخيارات السيئة لبنى البيانات والخوارزميات. ولا تستطيع الـ compilers إصلاح هذه القرارات السيئة بأعجوبة. فمثلًا، لن يحسّن compiler أبدًا برنامجًا ينفّذ ترتيب الفقاعات إلى برنامج ينفّذ الترتيب السريع. ومع استمرار تحسّن تطور الـ compilers وتحسيناتها، تتفاوت <em>جودة</em> تحسينات أي compiler فردي بين المنصات. ولذلك تقع على عاتق المبرمج مسؤولية ضمان استفادة شيفرته من أفضل الخوارزميات وبنى البيانات.</p>
<p>Compiler optimization flags do not guarantee «perfect» (or consistent) code (أعلام الـ compiler optimization لا تضمن جعل الشيفرة «مثالية» (ولا متسقة))</p>
<p>قد لا يؤدي رفع مستوى الـ compiler optimizations (مثلًا من <code>-O2</code> إلى <code>-O3</code>) دائمًا إلى تقليل زمن تشغيل البرنامج. فأحيانًا قد يكتشف المبرمج أن تحديث الـ optimization flags من <code>-O2</code> إلى <code>-O3</code> <em>يبطئ</em> البرنامج، أو لا يحقق أي زيادة في الأداء على الإطلاق. وفي حالات أخرى، قد يكتشف المبرمج أن برنامجًا صُرِّف من دون الـ optimization flags لا يُظهر أخطاء ظاهريًا، بينما يؤدي تصريفه بـ <code>-O2</code> أو <code>-O3</code> إلى أخطاء تقسيم أو أخطاء أخرى. ويصعب تنقيح هذه الأنواع من أخطاء البرمجة بصفة خاصة، لأن علم التنقيح في GCC (<code>-g</code>) غير متوافق مع الـ optimization flags فيه (<code>-O</code>)، إذ تتعارض التحويلات التي تجريها تحسينات الـ compiler عند مستويات <code>-O</code> مع قدرة المنقّح على تحليل الشيفرة الكامنة. ويطلب العديد من أدوات التنميط الشائعة، مثل GDB وValgrind، العلم <code>-g</code>.</p>
<p>ومن الأسباب الكبيرة للسلوك غير المتسق أن معيار C/C++ لا يقدم توجيهًا واضحًا لحل السلوك غير المعرَّف. ونتيجة لذلك، كثيرًا ما يُترك للـ compiler قرار كيفية حل الغموض. ويمكن أن يؤدي التفاوت في كيفية تعامل الـ optimization levels المختلفة مع السلوك غير المعرَّف إلى <em>تغيّر</em> الإجابات. فكّر في المثال التالي من John Regehr1:</p>
<pre><code class="language-c"><span class="hljs-type">int</span> <span class="hljs-title function_">silly</span><span class="hljs-params">(<span class="hljs-type">int</span> a)</span> {
  <span class="hljs-keyword">return</span> (a + <span class="hljs-number">1</span>) &gt; a;
}
</code></pre>
<p>لنفترض أن <code>silly</code> شُغّلت بالقيمة <code>a = INT_MAX</code>. في هذه الحالة، ينتج الحساب <code>a 1</code> فيضًا في العدد الصحيح. لكن معيار C/C++ لا يعرّف <em>كيف</em> ينبغي للـ compiler التعامل مع فيض الأعداد الصحيحة. وفي الواقع، يؤدي تصريف البرنامج من دون تحسينات إلى إعادة <strong>function (الدالة)</strong> القيمة 0، بينما يؤدي تصريفه بتحسينات <code>-O3</code> إلى إعادة الـ function القيمة 1.</p>
<p>وباختصار، ينبغي استخدام الـ optimization flags بحذر وبتفكير وعند الحاجة. كما أن تعلّم الـ optimization flags التي ينبغي استخدامها يمكن أن يساعد المبرمج على العمل مع الـ compiler الخاص به لا ضده.</p>
<p><strong>Note — The compiler is not required to handle undefined behavior (ملاحظة — لا يُطلب من المصرّف التعامل مع السلوك غير المعرَّف)</strong></p>
<blockquote>
<p>الـ function <code>silly</code> عند تشغيلها بالقيمة <code>a = INT_MAX</code> مثال على السلوك غير المعرَّف. لاحظ أن المخرجات غير المتسقة التي ينتجها الـ compiler ليست عيبًا في تصميمه ولا نتيجة لاستخدام الـ optimization flags. فالـ compilers مصممة تحديدًا لاتباع مواصفة اللغة. ولا يحدد معيار لغة C ما ينبغي للـ compiler فعله عند مصادفته سلوكًا غير معرَّف؛ فقد ينهار البرنامج، أو يفشل في التصريف، أو يولّد نتائج غير متسقة أو غير صحيحة. وفي نهاية الأمر، المبرمج مسؤول عن تحديد السلوك غير المعرَّف في الشيفرة وإزالته. وما إذا كان ينبغي لـ <code>silly</code> أن تعيد 0 أو 1 أو قيمة أخرى قرار يجب أن يتخذه المبرمج في النهاية. ولمعرفة المزيد عن السلوك غير المعرَّف والمسائل المرتبطة به في برامج C، زر الأسئلة الشائعة حول C2 أو مدونة John Regehr1. يمكن أن تكون الـ pointers مشكِلة</p>
</blockquote>
<p>تذكّر أن الـ compiler يجري تحويلات تُبقي السلوك الجوهري للبرنامج المصدر دون تغيير. وإذا كان التحويل ينطوي على خطر تغيير سلوك البرنامج، فلن يجريه الـ compiler. ويصح هذا بصفة خاصة في حالة <strong>memory aliasing (تراكب أسماء الذاكرة)</strong> حيث يشير two pointers مختلفان إلى العنوان نفسه في الذاكرة. وكمثال، فكّر في الـ function التالية <code>shiftAdd</code> التي تأخذ pointerي عددين صحيحين كمُعامِليها. وتضرب الـ function العدد الأول في 10 وتضيف إليه العدد الثاني. فإذا مُرِّرت لـ function <code>shiftAdd</code> العددان 5 و6، كان الناتج 56.</p>
<p><strong>الجدول 1. مقارنة بين two functions تضرب الأولى العدد الأول في 10 وتضيف إليه الثاني. متاح على <a href="https://diveintosystems.org/book/C12-CodeOpt/_attachments/shiftadd.c">هذا الرابط</a>.</strong></p>
<p><strong>نسخة غير مُحسَّنة</strong></p>
<pre><code class="language-c"><span class="hljs-type">void</span> <span class="hljs-title function_">shiftAdd</span><span class="hljs-params">(<span class="hljs-type">int</span> *a, <span class="hljs-type">int</span> *b)</span>{
    *a = *a * <span class="hljs-number">10</span>; <span class="hljs-comment">//multiply by 10</span>
    *a += *b; <span class="hljs-comment">//add b</span>
}
</code></pre>
<p><strong>نسخة مُحسَّنة</strong></p>
<pre><code class="language-c"><span class="hljs-type">void</span> <span class="hljs-title function_">shiftAddOpt</span><span class="hljs-params">(<span class="hljs-type">int</span> *a, <span class="hljs-type">int</span> *b)</span>{
    *a = (*a * <span class="hljs-number">10</span>) + *b;
}
</code></pre>
<p>تحسّن الـ function <code>shiftAddOpt</code> الـ function <code>shiftAdd</code> بإزالة مرجع ذاكرة إضافي إلى <code>a</code>، ما ينتج مجموعة instructions أصغر في التجميع المصرَّف. غير أن الـ compiler لن يجري هذا التحسين أبدًا بسبب خطر memory aliasing. وللفهم لماذا، فكّر في الـ function <code>main</code> التالية:</p>
<pre><code class="language-c"><span class="hljs-type">int</span> <span class="hljs-title function_">main</span><span class="hljs-params">(<span class="hljs-type">void</span>)</span>{
    <span class="hljs-type">int</span> x = <span class="hljs-number">5</span>;
    <span class="hljs-type">int</span> y = <span class="hljs-number">6</span>;
    shiftAdd(&amp;x, &amp;y); <span class="hljs-comment">//should produce 56</span>
    <span class="hljs-built_in">printf</span>(<span class="hljs-string">&quot;shiftAdd produces: %d\\n&quot;</span>, x);

    x = <span class="hljs-number">5</span>; <span class="hljs-comment">//reset x</span>
    shiftAddOpt(&amp;x, &amp;y); <span class="hljs-comment">//should produce 56</span>
    <span class="hljs-built_in">printf</span>(<span class="hljs-string">&quot;shiftAddOpt produces: %d\\n&quot;</span>, x);

    <span class="hljs-keyword">return</span> <span class="hljs-number">0</span>;

}
</code></pre>
<p>وينتج عن تصريف هذا البرنامج وتشغيله المخرجات المتوقعة:</p>
<pre><code class="language-bash">$ gcc -o shiftadd shiftadd.c
$ ./shiftadd
shiftAdd produces: 56
shiftAddOpt produces: 56
</code></pre>
<p>لنفترض بدلًا من ذلك أن البرنامج عُدّل بحيث تأخذ <code>shiftAdd</code> الآن pointer إلى <code>x</code> كمُعامِليها:</p>
<pre><code class="language-c"><span class="hljs-type">int</span> <span class="hljs-title function_">main</span><span class="hljs-params">(<span class="hljs-type">void</span>)</span>{
    <span class="hljs-type">int</span> x = <span class="hljs-number">5</span>;
    shiftAdd(&amp;x, &amp;x); <span class="hljs-comment">//should produce 55</span>
    <span class="hljs-built_in">printf</span>(<span class="hljs-string">&quot;shiftAdd produces: %d\\n&quot;</span>, x);

    x = <span class="hljs-number">5</span>; <span class="hljs-comment">//reset x</span>
    shiftAddOpt(&amp;x, &amp;x); <span class="hljs-comment">//should produce 55</span>
    <span class="hljs-built_in">printf</span>(<span class="hljs-string">&quot;shiftAddOpt produces: %d\\n&quot;</span>, x);

    <span class="hljs-keyword">return</span> <span class="hljs-number">0</span>;

}
</code></pre>
<p>المخرجات المتوقعة هي 55. لكن إعادة تصريف الشيفرة المحدَّثة وإعادة تشغيلها ينتج مخرجتين مختلفتين:</p>
<pre><code class="language-bash">$ gcc -o shiftadd shiftadd.c
$ ./shiftadd
shiftAdd produces: 100
shiftAddOpt produces: 55
</code></pre>
<p>ويكشف إعادة تتبع دالتي <code>shiftAdd</code> مع افتراض أن <code>a</code> و<code>b</code> يشيران إلى موقع الذاكرة نفسه عن المشكلة. فضرب <code>a</code> في 10 في <code>shiftAdd</code> يحدّث <code>x</code> إلى 50. ثم تؤدي إضافة <code>a</code> إلى <code>b</code> في <code>shiftAdd</code> إلى مضاعفة <code>x</code> إلى 100. ويكشف خطر memory aliasing أن <code>shiftAdd</code> و<code>shiftAddOpt</code> ليستا في الواقع متكافئتين، وإن كان المبرمج قد قصد أن تكونا كذلك. ولإصلاح هذه المشكلة، لاحظ أن المُعامِل الثاني لـ <code>shiftAdd</code> لا يحتاج إلى تمريره كـ pointer. فاستبدال المُعامِل الثاني بعدد صحيح يزيل خطر التراكب ويتيح للـ compiler تحسين إحدى both functions إلى الأخرى:</p>
<p><strong>الجدول 2. two optimized functions تضربان العدد الأول في 10 وتضيفان إليه الثاني. متاحتان على <a href="https://diveintosystems.org/book/C12-CodeOpt/_attachments/shiftadd.c">هذا الرابط</a>.</strong></p>
<p><strong>نسخة (مصحَّحة) غير مُحسَّنة</strong></p>
<pre><code class="language-c"><span class="hljs-type">void</span> <span class="hljs-title function_">shiftAdd</span><span class="hljs-params">(<span class="hljs-type">int</span> *a, <span class="hljs-type">int</span> b)</span>{
    *a = *a * <span class="hljs-number">10</span>; <span class="hljs-comment">//multiply by 10</span>
    *a += b; <span class="hljs-comment">//add b</span>
}
</code></pre>
<p><strong>نسخة (مصحَّحة) مُحسَّنة</strong></p>
<pre><code class="language-c"><span class="hljs-type">void</span> <span class="hljs-title function_">shiftAddOpt</span><span class="hljs-params">(<span class="hljs-type">int</span> *a, <span class="hljs-type">int</span> b)</span>{
    *a = (*a * <span class="hljs-number">10</span>) + b;
}
</code></pre>
<p>وتتيح إزالة مرجع الذاكرة غير اللازم للمبرمج الحفاظ على مقروئية الـ function <code>shiftAdd</code> الأصلية مع تمكين الـ compiler من تحسين الـ function.</p>
<h3 id="working-with-your-compiler-an-example-program-التعاون-مع-مصرفك-برنامج-نموذجي"><bdi>Working with your compiler: an example program </bdi>(التعاون مع مصرّفك: برنامج نموذجي)</h3>
<p>نركّز في الأقسام التالية على تعلّم المزيد عن الأنواع الشائعة من التحسينات، ونناقش استراتيجيات البرمجة والتنميط للمساعدة في تسهيل تحسين الـ compiler لشيفرتنا. ولتوجيه مناقشتنا، سنعمل على تحسين البرنامج التالي (المكتوب دون المستوى الأمثل) الذي يحاول إيجاد جميع الأعداد الأولية بين 2 و<em>n</em> (الشيفرة المصدرية متاحة على <a href="https://diveintosystems.org/book/C12-CodeOpt/_attachments/optExample.c">هذا الرابط</a>):</p>
<pre><code class="language-c"><span class="hljs-comment">//helper function: checks to see if a number is prime</span>
<span class="hljs-type">int</span> <span class="hljs-title function_">isPrime</span><span class="hljs-params">(<span class="hljs-type">int</span> x)</span> {
    <span class="hljs-type">int</span> i;
    <span class="hljs-keyword">for</span> (i = <span class="hljs-number">2</span>; i &lt; <span class="hljs-built_in">sqrt</span>(x) + <span class="hljs-number">1</span>; i++) { <span class="hljs-comment">//no prime number is less than 2</span>
        <span class="hljs-keyword">if</span> (x % i == <span class="hljs-number">0</span>) { <span class="hljs-comment">//if the number is divisible by i</span>
            <span class="hljs-keyword">return</span> <span class="hljs-number">0</span>; <span class="hljs-comment">//it is not prime</span>
        }
    }
    <span class="hljs-keyword">return</span> <span class="hljs-number">1</span>; <span class="hljs-comment">//otherwise it is prime</span>
}

<span class="hljs-comment">// finds the next prime</span>
<span class="hljs-type">int</span> <span class="hljs-title function_">getNextPrime</span><span class="hljs-params">(<span class="hljs-type">int</span> prev)</span> {
    <span class="hljs-type">int</span> next = prev + <span class="hljs-number">1</span>;
    <span class="hljs-keyword">while</span> (!isPrime(next)) { <span class="hljs-comment">//while the number is not prime</span>
        next++; <span class="hljs-comment">//increment and check again</span>
    }
    <span class="hljs-keyword">return</span> next;
}

<span class="hljs-comment">// generates a sequence of primes</span>
<span class="hljs-type">int</span> <span class="hljs-title function_">genPrimeSequence</span><span class="hljs-params">(<span class="hljs-type">int</span> *<span class="hljs-built_in">array</span>, <span class="hljs-type">int</span> limit)</span> {
    <span class="hljs-type">int</span> i;
    <span class="hljs-type">int</span> len = limit;
    <span class="hljs-keyword">if</span> (len == <span class="hljs-number">0</span>) <span class="hljs-keyword">return</span> <span class="hljs-number">0</span>;
    <span class="hljs-built_in">array</span>[<span class="hljs-number">0</span>] = <span class="hljs-number">2</span>; <span class="hljs-comment">//initialize the first number to 2</span>
    <span class="hljs-keyword">for</span> (i = <span class="hljs-number">1</span>; i &lt; len; i++) {
        <span class="hljs-built_in">array</span>[i] = getNextPrime(<span class="hljs-built_in">array</span>[i<span class="hljs-number">-1</span>]); <span class="hljs-comment">//fill in the array</span>
        <span class="hljs-keyword">if</span> (<span class="hljs-built_in">array</span>[i] &gt; limit) {
            len = i;
            <span class="hljs-keyword">return</span> len;
        }
    }
    <span class="hljs-keyword">return</span> len;
}

<span class="hljs-type">int</span> <span class="hljs-title function_">main</span><span class="hljs-params">(<span class="hljs-type">int</span> argc, <span class="hljs-type">char</span> **argv)</span> {
  <span class="hljs-comment">//omitted for brevity</span>
  <span class="hljs-type">int</span> *<span class="hljs-built_in">array</span> = allocateArray(limit);
  <span class="hljs-type">int</span> length = genPrimeSequence(<span class="hljs-built_in">array</span>, limit);

  <span class="hljs-keyword">return</span> <span class="hljs-number">0</span>;
}
</code></pre>
<p>ويعرض <a href="#TableProducePrime">الجدول 3</a> نتائج التوقيت لإنتاج الأعداد الأولية بين 2 و5,000,000 مع أعلام الـ optimization levels المختلفة باستخدام أمر التصريف الأساسي التالي:</p>
<pre><code class="language-bash">$ gcc -o optExample optExample.c -lm
</code></pre>
<table>
<thead>
<tr>
<th>غير مُحسَّن</th>
<th><code>-O1</code></th>
<th><code>-O2</code></th>
<th><code>-O3</code></th>
</tr>
</thead>
<tbody>
<tr>
<td>3.86</td>
<td>2.32</td>
<td>2.14</td>
<td>2.15</td>
</tr>
</tbody>
</table>
<p>أسرع زمن مُلاحَظ مع الـ optimization flags نحو 2.14 ثانية. ومع أن استخدام الـ optimization flags يوفر فعلًا أكثر من ثانية من زمن تشغيل هذا البرنامج، فإن رفع الـ optimization flags يقدم تحسينًا ضئيلًا. وسنناقش في الأقسام التالية كيف يمكننا تعديل برنامجنا لتسهيل تحسينه على الـ compiler.</p>
<h3 id="references-المراجع"><bdi>References </bdi>(المراجع)</h3>
<ol>
<li>John Regehr. &quot;A Guide to Undefined Behavior in C and C++, Part 1&quot;. <a href="https://blog.regehr.org/archives/213">https://blog.regehr.org/archives/213</a></li>
<li>C FAQ. &quot;comp.lang.c FAQ list: Question 11.33&quot;. <a href="http://c-faq.com/ansi/undef.html">http://c-faq.com/ansi/undef.html</a></li>
</ol>
<p><em>«المشكلة الحقيقية أن المبرمجين أنفقوا وقتًا أطول مما ينبغي في القلق على الكفاءة في المواضع والأوقات الخطأ؛ فpremature optimization أصل كل الشرور (أو معظمه على الأقل) في البرمجة.»</em> - Don Knuth، <em>The Art of Computer Programming</em></p>
<p>من أكبر مخاطر الـ code optimization مفهوم <strong>premature optimization (التحسين المبكر)</strong>. ويحدث premature optimization عندما يحاول المبرمج التحسين بناءً على «إحساس حدسي» بمكان حدوث أوجه قصور الأداء، لا بناءً على بيانات. وكلما أمكن، من المهم قياس زمن تشغيل أجزاء مختلفة من الشيفرة على مدخلات مختلفة <em>قبل</em> بدء التحسين لتحديد <strong>hot spots (نقاط السخونة)</strong>، أي المناطق في البرنامج التي تحدث فيها أكبر كمية من الـ instructions.</p>
<p>لمعرفة كيفية تحسين <a href="https://diveintosystems.org/book/C12-CodeOpt/_attachments/optExample.c">optExample.c</a>، لنبدأ بإلقاء نظرة أقرب على الـ function <code>main</code>:</p>
<pre><code class="language-c"><span class="hljs-type">int</span> <span class="hljs-title function_">main</span><span class="hljs-params">(<span class="hljs-type">int</span> argc, <span class="hljs-type">char</span> **argv)</span> {
    <span class="hljs-comment">// error-handling and timing code omitted for brevity</span>

    <span class="hljs-type">int</span> limit = strtol(argv[<span class="hljs-number">1</span>], <span class="hljs-literal">NULL</span>, <span class="hljs-number">10</span>);
    <span class="hljs-type">int</span> length = limit;
    <span class="hljs-type">int</span> *<span class="hljs-built_in">array</span> = allocateArray(length); <span class="hljs-comment">//allocates array of specified length</span>

    genPrimeSequence(<span class="hljs-built_in">array</span>, limit, &amp;length); <span class="hljs-comment">//generates sequence of primes</span>

    <span class="hljs-keyword">return</span> <span class="hljs-number">0</span>;
}
</code></pre>
<p>تحتوي الـ function <code>main</code> نداءات إلى two functions: <code>allocateArray</code> التي تهيّئ array بطول يحدده المستخدم (أو حدّ)، و<code>genPrimeSequence</code> التي تولّد تسلسل أعداد أولية ضمن الحد المحدد (لاحظ أنه بالنسبة إلى أي تسلسل بين 2 و<em>n</em>، لا يمكن أن يكون عدد الأعداد الأولية أكثر من <em>n</em>، وكثيرًا ما يكون أقل بكثير). وتحتوي الـ function <code>main</code> في <a href="https://diveintosystems.org/book/C12-CodeOpt/_attachments/optExample.c">ملف C</a> شيفرة تقيس زمن كل من both functions أعلاه. ويكشف تصريف الشيفرة وتشغيلها مع ضبط <code>limit</code> على 5,000,000 ما يلي:</p>
<pre><code class="language-bash">$ gcc -o optExample optExample.c -lm
$ <span class="hljs-keyword">time</span> -p ./optExample 5000000
Time to allocate: 5.5e-05
Time to generate primes: 3.85525
348513 primes found.
real 3.85
user 3.86
sys 0.00
</code></pre>
<p>يستغرق برنامج <code>optExample</code> نحو 3.86 ثانية لاكتماله، مع قضاء كل الوقت تقريبًا في الـ function <code>genPrimeSequence</code>. ولا فائدة من إنفاق الوقت في تحسين <code>allocateArray</code>، لأن أي تحسينات ستكون ضئيلة بالنسبة إلى زمن تشغيل البرنامج ككل. وفي الأمثلة التالية، نركّز بدرجة أكبر على الـ function <code>genPrimeSequence</code> والـ functions المرتبطة بها. وتُعاد الـ functions إدراجها هنا للتيسير:</p>
<pre><code class="language-c"><span class="hljs-comment">// helper function: checks to see if a number is prime</span>
<span class="hljs-type">int</span> <span class="hljs-title function_">isPrime</span><span class="hljs-params">(<span class="hljs-type">int</span> x)</span> {
    <span class="hljs-type">int</span> i;
    <span class="hljs-keyword">for</span> (i = <span class="hljs-number">2</span>; i &lt; <span class="hljs-built_in">sqrt</span>(x) + <span class="hljs-number">1</span>; i++) { <span class="hljs-comment">//no prime number is less than 2</span>
        <span class="hljs-keyword">if</span> (x % i == <span class="hljs-number">0</span>) { <span class="hljs-comment">//if the number is divisible by i</span>
            <span class="hljs-keyword">return</span> <span class="hljs-number">0</span>; <span class="hljs-comment">//it is not prime</span>
        }
    }
    <span class="hljs-keyword">return</span> <span class="hljs-number">1</span>; <span class="hljs-comment">//otherwise it is prime</span>
}

<span class="hljs-comment">// finds the next prime</span>
<span class="hljs-type">int</span> <span class="hljs-title function_">getNextPrime</span><span class="hljs-params">(<span class="hljs-type">int</span> prev)</span> {
    <span class="hljs-type">int</span> next = prev + <span class="hljs-number">1</span>;
    <span class="hljs-keyword">while</span> (!isPrime(next)) { <span class="hljs-comment">//while the number is not prime</span>
        next++; <span class="hljs-comment">//increment and check again</span>
    }
    <span class="hljs-keyword">return</span> next;
}

<span class="hljs-comment">// generates a sequence of primes</span>
<span class="hljs-type">int</span> <span class="hljs-title function_">genPrimeSequence</span><span class="hljs-params">(<span class="hljs-type">int</span> *<span class="hljs-built_in">array</span>, <span class="hljs-type">int</span> limit)</span> {
    <span class="hljs-type">int</span> i;
    <span class="hljs-type">int</span> len = limit;
    <span class="hljs-keyword">if</span> (len == <span class="hljs-number">0</span>) <span class="hljs-keyword">return</span> <span class="hljs-number">0</span>;
    <span class="hljs-built_in">array</span>[<span class="hljs-number">0</span>] = <span class="hljs-number">2</span>; <span class="hljs-comment">//initialize the first number to 2</span>
    <span class="hljs-keyword">for</span> (i = <span class="hljs-number">1</span>; i &lt; len; i++) {
        <span class="hljs-built_in">array</span>[i] = getNextPrime(<span class="hljs-built_in">array</span>[i<span class="hljs-number">-1</span>]); <span class="hljs-comment">//fill in the array</span>
        <span class="hljs-keyword">if</span> (<span class="hljs-built_in">array</span>[i] &gt; limit) {
            len = i;
            <span class="hljs-keyword">return</span> len;
        }
    }
    <span class="hljs-keyword">return</span> len;
}
</code></pre>
<p>لإيجاد hot spots في برنامج ما، ركّز على المناطق التي تحتوي أكبر عدد من الـ loops. ويمكن للفحص اليدوي للشيفرة المساعدة في تحديد hot spots، لكن ينبغي دائمًا تأكيده بأدوات القياس المرجعي قبل محاولة التحسين. وينتج عن الفحص اليدوي لبرنامج <code>optExample</code> الملاحظات التالية.</p>
<ul>
<li>تحاول الـ function <code>genPrimeSequence</code> توليد جميع الأعداد الأولية بين 2 وعدد صحيح ما <em>n</em>. ولأن عدد الأعداد الأولية بين 2 و<em>n</em> لا يمكن أن يتجاوز <em>n</em>، فإن الـ <code>for</code> loop في <code>genPrimeSequence</code> تعمل n مرة على الأكثر. ويستدعي كل تكرار من الـ <code>for</code> loop الـ function <code>getNextPrime</code> مرة واحدة. وبذلك تعمل <code>getNextPrime</code> n مرة على الأكثر.</li>
<li>تستمر الـ <code>while</code> loop في الـ function <code>getNextPrime</code> بالعمل حتى اكتشاف عدد أولي. ومع أنه يصعب تحديد عدد مرات تنفيذ الـ <code>while</code> loop في <code>getNextPrime</code> مسبقًا بدلالة <em>n</em> (فالفجوة بين الأعداد الأولية المتعاقبة يمكن أن تكون كبيرة اعتباطيًا)، فمن المؤكد أن <code>isPrime</code> تُنفَّذ في كل تكرار من تكرارات الـ <code>while</code> loop.</li>
<li>تحتوي الـ function <code>isPrime</code> الـ <code>for</code> loop واحدة بالضبط. ولنفترض أن <strong>loop (الحلقة)</strong> تعمل <em>k</em> تكرارًا إجمالًا. عندئذٍ تُنفَّذ الشيفرة في جسم الـ loop <em>k</em> مرة إجمالًا. تذكّر أن <a href="https://diveintosystems.org/book/C1-C_intro/conditionals.html#_loops_in_c">بنية loop for</a> تتألف من <em>statement تهيئة</em> (تهيّئ متغير الحلقة بقيمة معينة)، و<em>expression منطقي</em> (يحدد متى تنتهي الحلقة)، و<em>expression خطوة</em> (يحدّث متغير الحلقة في كل تكرار). ويعرض <a href="#LoopExecution">الجدول 1</a> عدد مرات تنفيذ كل مكوّن من مكوّنات الـ loop في الـ <code>for</code> loop تعمل <em>k</em> تكرارًا. ففي كل الـ <code>for</code> loop، تحدث التهيئة مرة واحدة بالضبط. ويُنفَّذ الـ expression المنطقي <em>k + 1</em> مرة مقابل <em>k</em> تكرار، لأنه يجب إجراء فحص أخير لإنهاء الـ loop. أما جسم الـ loop و expression الخطوة فيُنفَّذ كل منهما <em>k</em> مرة.</li>
</ul>
<table>
<thead>
<tr>
<th>الـ initialization statement</th>
<th>الـ Boolean expression</th>
<th>الـ step expression</th>
<th>جسم الـ loop</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td><em>k</em>+1</td>
<td><em>k</em></td>
<td><em>k</em></td>
</tr>
</tbody>
</table>
<p>يشير فحصنا اليدوي للشيفرة إلى أن البرنامج يقضي معظم وقته في الـ function <code>isPrime</code>، وأن الـ function <code>sqrt</code> هي الأكثر تنفيذًا. ولنستخدم بعد ذلك تنميط الشيفرة للتحقق من هذه الفرضية.</p>
<h3 id="1211-using-callgrind-to-profile-استخدام-callgrind-للتنميط"><bdi>12.1.1. Using Callgrind to profile </bdi>(استخدام Callgrind للتنميط) <span class="content-anchor" id="_using_callgrind_to_profile"></span></h3>
<p>في برنامجنا الصغير، كان من السهل نسبيًا استخدام الفحص اليدوي لتكوين فرضية أن الـ function <code>sqrt</code> تقع في «hot spot» في الشيفرة. لكن تحديد hot spots قد يصبح أعقد في البرامج الأكبر. وعلى أي حال، من الجيد استخدام التنميط للتحقق من فرضيتنا. وتوفّر أدوات تنميط الشيفرة مثل <a href="http://valgrind.org/">Valgrind</a> كثيرًا من المعلومات عن تنفيذ البرنامج. ونستخدم في هذا القسم أداة <code>callgrind</code> لفحص مخطط نداءات برنامج <code>OptExample</code>.</p>
<p>لاستخدام <code>callgrind</code>، لنبدأ بإعادة تصريف برنامج <code>optExample</code> بالعلم <code>-g</code> وتشغيل <code>callgrind</code> على مجال أصغر (من 2 إلى 100,000). وكما في تطبيقات Valgrind الأخرى، يعمل <code>callgrind</code> كغلاف حول برنامج، مضيفًا تعليقات مثل عدد مرات تنفيذ الـ functions وإجمالي عدد الـ instructions المنفَّذة نتيجةً لذلك. وبالتالي، سيستغرق برنامج <code>optExample</code> وقتًا أطول في التنفيذ عند تشغيله مع <code>callgrind</code>.</p>
<pre><code class="language-bash">$ gcc -g -o optExample optExample.c -lm
$ valgrind --tool=callgrind ./optExample 100000
==32590== Callgrind, a call-graph generating cache profiler
==32590== Copyright (C) 2002-2015, and GNU GPL<span class="hljs-string">&#x27;d, by Josef Weidendorfer et al.
==32590== Using Valgrind-3.11.0 and LibVEX; rerun with -h for copyright info
==32590== Command: ./optExample 100000
==32590==
==32590== For interactive control, run &#x27;</span>callgrind_control -h<span class="hljs-string">&#x27;.
Time to allocate: 0.003869
Time to generate primes: 0.644743
9592 primes found.
==32590==
==32590== Events    : Ir
==32590== Collected : 68338759
==32590==
==32590== I   refs:      68,338,759
</span></code></pre>
<p>تكشف كتابة <code>ls</code> في الطرفية عن ملف جديد يُسمى <code>callgrind.out.xxxxx</code>، حيث <code>xxxxx</code> معرّف فريد. وفي هذه الحالة، الملف هو <code>callgrind.out.32590</code> (أي الرقم المعروض في العمود الأيسر في المخرجات السابقة). وينتج تشغيل <code>callgrind_annotate</code> على هذا الملف معلومات إضافية عن الـ functions الثلاث موضع الاهتمام:</p>
<pre><code class="language-bash">$ callgrind_annotate --auto=<span class="hljs-built_in">yes</span> callgrind.out.32590
 ----------------------------------------------------------------
Profile data file <span class="hljs-string">&#x27;callgrind.out.32393&#x27;</span> (creator: callgrind-3.11.0)
 ----------------------------------------------------------------
...
  .  //helper <span class="hljs-keyword">function</span>: checks to see <span class="hljs-keyword">if</span> a number is prime
   400,004  int isPrime(int x) {
         .      int i;
36,047,657      <span class="hljs-keyword">for</span> (i = 2; i &lt; sqrt(x)+1; i++) { //no prime is less than 2
13,826,015  =&gt; ???:sqrt (2765204x)
16,533,672          <span class="hljs-keyword">if</span> (x % i == 0) { //if the number is divisible by i
   180,818              <span class="hljs-built_in">return</span> 0; //it is not prime
         .          }
         .      }
     9,592      <span class="hljs-built_in">return</span> 1; //otherwise it is prime
   200,002  }
         .
         .  // finds the next prime
    38,368  int getNextPrime(int prev) {
    28,776      int next = prev + 1;
   509,597      <span class="hljs-keyword">while</span> (!isPrime(next)) { //while the number is not prime
67,198,556  =&gt; optExample.c:isPrime (100001x)
    90,409          next++; //increment and check again
         .      }
     9,592      <span class="hljs-built_in">return</span> next;
    19,184  }
         .
         .  // generates a sequence of primes
         6  int genPrimeSequence(int * array, int <span class="hljs-built_in">limit</span>) {
         .      int i;
         2      int len = <span class="hljs-built_in">limit</span>;
         2      <span class="hljs-keyword">if</span> (len == 0) <span class="hljs-built_in">return</span> 0;
         2      array[0]=2; //initialize the first number to 2
    38,369      <span class="hljs-keyword">for</span> (i = 1; i &lt; len; i++) {
   143,880          array[i] = getNextPrime(array[i-1]); //fill <span class="hljs-keyword">in</span> the array
67,894,482  =&gt; optExample.c:getNextPrime (9592x)
    76,736          <span class="hljs-keyword">if</span> (array[i] &gt; <span class="hljs-built_in">limit</span>){
         2              len = i;
         2              <span class="hljs-built_in">return</span> len;
         .          }
         .      }
         .      <span class="hljs-built_in">return</span> len;
         4  }
</code></pre>
<p>تمثّل الأرقام في العمود الأيسر عدد الـ instructions المنفَّذة الإجمالي المرتبط بكل سطر. وتشير الأرقام بين قوسين إلى عدد مرات تشغيل function محددة. وباستخدام الأرقام في العمود الأيسر، نستطيع التحقق من نتائج فحصنا اليدوي. ففي الـ function <code>genPrimeSequence</code>، أنتجت الـ function <code>getNextPrime</code> أكبر عدد من الـ instructions المنفَّذة، وهو 67.8 مليون instruction، مقابل 9,592 نداء الـ function (لتوليد الأعداد الأولية بين 2 و100,000). ويكشف فحص <code>getNextPrime</code> أن غالبية تلك الـ instructions (67.1 مليون، أي 99%) ناتجة من نداء <code>isPrime</code> الذي يُستدعى 100,001 مرة إجمالًا. وأخيرًا، يكشف فحص <code>isPrime</code> أن 13 مليونًا من إجمالي الـ instructions (20.5%) ناتجة من الـ function <code>sqrt</code> التي تُنفَّذ 2.7 مليون مرة إجمالًا.</p>
<p>وتؤكد هذه النتائج فرضيتنا الأصلية بأن البرنامج يقضي معظم وقته في الـ function <code>isPrime</code>، وأن الـ function <code>sqrt</code> هي الأكثر تنفيذًا بين جميع الـ functions. ويؤدي تقليل إجمالي عدد الـ instructions المنفَّذة إلى برنامج أسرع؛ ويشير التحليل أعلاه إلى أنه ينبغي أن تركّز جهودنا الأولية على تحسين الـ function <code>isPrime</code>، وربما تقليل عدد مرات تنفيذ <code>sqrt</code>.</p>
<h3 id="1212-loop-invariant-code-motion-نقل-شيفرة-ثابت-الحلقة"><bdi>12.1.2. Loop-invariant code motion </bdi>(نقل شيفرة ثابت الحلقة) <span class="content-anchor" id="_loop_invariant_code_motion"></span></h3>
<p><strong>loop-invariant code motion (نقل شيفرة ثابت الحلقة)</strong> تقنية تحسين تنقل الحسابات الساكنة التي تحدث داخل الـ loop إلى خارجها من دون التأثير في سلوك الـ loop. وتستطيع الـ optimizing compilers إجراء معظم تحسينات الـ loop-invariant code تلقائيًا. وتحديدًا، يحاول علم الـ compiler <code>-fmove-loop-invariants</code> في GCC (المفعَّل عند المستوى <code>-O1</code>) تحديد أمثلة الـ loop-invariant code motion ونقلها خارج الـ loop.</p>
<p>لكن الـ compiler لا يستطيع دائمًا تحديد حالات الـ loop-invariant code، خصوصًا في حالة نداءات الـ functions. ولأن نداءات الـ functions يمكن أن تسبب <strong>side effects (آثارًا جانبية)</strong> غير مقصودة، تتجنّب معظم الـ compilers محاولة تحديد ما إذا كان نداء الـ function يعيد النتيجة نفسها باستمرار. ولذلك، حتى مع معرفة المبرمج أن <code>sqrt(x)</code> تعيد دائمًا الجذر التربيعي لمدخل ما <code>x</code>، لن يفترض GCC ذلك دائمًا. فكّر في حالة تحدّث فيها الـ function <code>sqrt</code> variableًا عامًا سريًا <code>g</code>. في هذه الحالة، ليس استدعاء <code>sqrt</code> مرة واحدة خارج الـ function (<em>تحديث واحد</em> لـ <code>g</code>) مماثلًا لاستدعائها في كل تكرار من تكرارات الـ loop (<em>n</em> من التحديثات لـ <code>g</code>). وإذا لم يستطع الـ compiler تحديد أن function تعيد النتيجة نفسها دائمًا، فلن ينقل الـ function <code>sqrt</code> خارج الـ loop تلقائيًا.</p>
<p>لكن المبرمج يعرف أن نقل الحساب <code>sqrt(x) + 1</code> خارج الـ <code>for</code> loop لا يؤثر في سلوك الـ loop. والـ function المحدَّثة معروضة هنا ومتاحة <a href="https://diveintosystems.org/book/C12-CodeOpt/_attachments/optExample2.c">في الملف التالي</a>:</p>
<pre><code class="language-c"><span class="hljs-comment">//helper function: checks to see if a number is prime</span>
<span class="hljs-type">int</span> <span class="hljs-title function_">isPrime</span><span class="hljs-params">(<span class="hljs-type">int</span> x)</span> {
    <span class="hljs-type">int</span> i;
    <span class="hljs-type">int</span> max = <span class="hljs-built_in">sqrt</span>(x)+<span class="hljs-number">1</span>;
    <span class="hljs-keyword">for</span> (i = <span class="hljs-number">2</span>; i &lt; max; i++) { <span class="hljs-comment">//no prime number is less than 2</span>
        <span class="hljs-keyword">if</span> (x % i == <span class="hljs-number">0</span>) { <span class="hljs-comment">//if the number is divisible by i</span>
            <span class="hljs-keyword">return</span> <span class="hljs-number">0</span>; <span class="hljs-comment">//it is not prime</span>
        }
    }
    <span class="hljs-keyword">return</span> <span class="hljs-number">1</span>; <span class="hljs-comment">//otherwise it is prime</span>
}
</code></pre>
<p>يوضح <a href="#FirstTimes">الجدول 2</a> أن هذا التغيير البسيط يوفر ثانيتين كاملتين (47%) من زمن تشغيل <code>optExample2</code>، حتى قبل استخدام أعلام الـ compiler. وفضلًا عن ذلك، يبدو أن الـ compiler يجد تحسين <code>optExample2</code> أسهل قليلًا.</p>
<table>
<thead>
<tr>
<th>النسخة</th>
<th>غير مُحسَّنة</th>
<th><code>-O1</code></th>
<th><code>-O2</code></th>
<th><code>-O3</code></th>
</tr>
</thead>
<tbody>
<tr>
<td>الأصلية</td>
<td>3.86</td>
<td>2.32</td>
<td>2.14</td>
<td>2.15</td>
</tr>
<tr>
<td>مع الـ loop-invariant code motion</td>
<td>1.83</td>
<td>1.63</td>
<td>1.71</td>
<td>1.63</td>
</tr>
</tbody>
</table>
<p>وتكشف إعادة تشغيل <code>callgrind</code> على الملف التنفيذي <code>optExample2</code> سبب ملاحظة هذا التحسن الكبير في زمن التشغيل. ويفترض مقطع الشيفرة التالي أن الملف <code>callgrind.out.30086</code> يحتوي تعليقات تشغيل <code>callgrind</code> على الملف التنفيذي <code>optExample2</code>:</p>
<pre><code class="language-bash">$ gcc -g -o optExample2 optExample2.c -lm
$ valgrind --tool=callgrind ./optExample2 100000
$ callgrind_annotate --auto=<span class="hljs-built_in">yes</span> callgrind.out.30086
 ------------------------------------------------------------------
Profile data file <span class="hljs-string">&#x27;callgrind.out.30086&#x27;</span> (creator: callgrind-3.11.0)
 ------------------------------------------------------------------
 ...
   400,004  int isPrime(int x) {
         .      int i;
   900,013      int max = sqrt(x)+1;
   500,000  =&gt; ???:sqrt (100001x)
11,122,449      <span class="hljs-keyword">for</span> (i = 2; i &lt; max; i++) { //no prime number is less than 2
16,476,120          <span class="hljs-keyword">if</span> (x % i == 0) { //if the number is divisible by i
   180,818              <span class="hljs-built_in">return</span> 0; //it is not prime
         .          }
         .      }
     9,592      <span class="hljs-built_in">return</span> 1; //otherwise it is prime
   200,002  }
         .
         .  // finds the next prime
    38,368  int getNextPrime(int prev) {
    28,776      int next = prev + 1;
   509,597      <span class="hljs-keyword">while</span> (!isPrime(next)) { //while the number is not prime
29,789,794  =&gt; optExample2.c:isPrime (100001x)
    90,409          next++; //increment and check again
         .      }
     9,592      <span class="hljs-built_in">return</span> next;
    19,184  }
</code></pre>
<p>إن نقل نداء <code>sqrt</code> خارج الـ <code>for</code> loop يقلل عدد مرات استدعاء الـ function <code>sqrt</code> في البرنامج من 2.7 مليون إلى 100,000 (انخفاض بنسبة 96%). ويقابل هذا الرقم عدد مرات استدعاء الـ function <code>isPrime</code>، ما يؤكد أن الـ function <code>sqrt</code> تُنفَّذ مرة واحدة فقط مع كل استدعاء لـ function <code>isPrime</code>.</p>
<p>لاحظ أن الـ compiler تمكن من إجراء مستويات كبيرة من التحسين عند تحديد الـ optimization flags، حتى لو لم يُجرِ المبرمج نقل الشيفرة يدويًا. وسبب ذلك في هذه الحالة instruction خاصة تُسمى <code>fsqrt</code> تحددها معمارية x86. فعند تشغيل الـ optimization flags، يستبدل الـ compiler جميع حالات الـ function <code>sqrt</code> بالـ instruction <code>fsqrt</code>. وتُعرف هذه العملية بـ <strong>inlining (التضمين)</strong>، ونغطيها بمزيد من التفصيل في القسم التالي. ولأن <code>fsqrt</code> لم تعد function، يصبح تحديد طبيعتها كثابت loop أسهل على الـ compiler، فينقلها خارج جسم الـ loop.</p>
<p>كان تحسين الـ loop-invariant code motion الموصوف في القسم السابق تغييرًا بسيطًا أنتج انخفاضًا هائلًا في زمن التنفيذ. غير أن هذه التحسينات تعتمد على الحالة، وقد لا تؤدي دائمًا إلى تحسينات في الأداء. وفي معظم الحالات، يتولى الـ compiler الـ loop-invariant code motion.</p>
<p>تُقرأ الشيفرة اليوم أكثر مما تُكتب. وفي معظم الحالات، لا تستحق المكاسب الأدائية الجزئية التضحية بمقروئية الشيفرة. وبصفة عامة، ينبغي للمبرمج أن يدع الـ compiler يحسّن كلما أمكن. ونغطي في هذا القسم بعض تقنيات التحسين التي كان المبرمجون ينفّذونها يدويًا سابقًا، لكن الـ compilers تنفّذها اليوم بصفة شائعة.</p>
<p>ثمة مصادر كثيرة على الإنترنت تدعو إلى التنفيذ اليدوي للتقنيات التي نصفها في الأقسام التالية. لكننا نشجع القراء على التحقق مما إذا كانت الـ compilers الخاصّة بهم تدعم التحسينات التالية قبل محاولة تنفيذها يدويًا في شيفرتهم. وجميع التحسينات الموصوفة في هذا القسم منفَّذة في GCC، لكنها قد لا تكون متاحة في الـ compilers الأقدم.</p>
<h3 id="1221-function-inlining-تضمين-الدوال"><bdi>12.2.1. Function inlining </bdi>(تضمين الدوال) <span class="content-anchor" id="_function_inlining"></span></h3>
<p>من خطوات التحسين التي تحاول الـ compilers تنفيذها <strong>function inlining (تضمين الدوال)</strong>، وهو استبدال نداءات الـ function بجسم الـ function. فمثلًا، في الـ function <code>main</code>، سيستبدل compiler يضمّن الـ function <code>allocateArray</code> نداء <code>allocateArray</code> بنداء مباشر إلى <code>malloc</code>:</p>
<p><strong>الجدول 1. مثال على تضمين الـ compiler لـ function <code>allocateArray</code>.</strong></p>
<p><strong>النسخة الأصلية</strong></p>
<pre><code class="language-c"><span class="hljs-type">int</span> <span class="hljs-title function_">main</span><span class="hljs-params">(<span class="hljs-type">int</span> argc, <span class="hljs-type">char</span> **argv)</span> {
    <span class="hljs-comment">// omitted for brevity</span>
    <span class="hljs-comment">// some variables shortened for space considerations</span>
    <span class="hljs-type">int</span> lim = strtol(argv[<span class="hljs-number">1</span>], <span class="hljs-literal">NULL</span>, <span class="hljs-number">10</span>);

    <span class="hljs-comment">// allocation of array</span>
    <span class="hljs-type">int</span> *a = allocateArray(lim);

    <span class="hljs-comment">// generates sequence of primes</span>
    <span class="hljs-type">int</span> len = genPrimeSequence(a, lim);

    <span class="hljs-keyword">return</span> <span class="hljs-number">0</span>;
}
</code></pre>
<p><strong>نسخة مع تضمين <code>allocateArray</code></strong></p>
<pre><code class="language-c"><span class="hljs-type">int</span> <span class="hljs-title function_">main</span><span class="hljs-params">(<span class="hljs-type">int</span> argc, <span class="hljs-type">char</span> **argv)</span> {
    <span class="hljs-comment">// omitted for brevity</span>
    <span class="hljs-comment">// some variables shortened for space considerations</span>
    <span class="hljs-type">int</span> lim = strtol(argv[<span class="hljs-number">1</span>], <span class="hljs-literal">NULL</span>, <span class="hljs-number">10</span>);

    <span class="hljs-comment">// allocation of array (in-lined)</span>
    <span class="hljs-type">int</span> *a = <span class="hljs-built_in">malloc</span>(lim * <span class="hljs-keyword">sizeof</span>(<span class="hljs-type">int</span>));

    <span class="hljs-comment">// generates sequence of primes</span>
    <span class="hljs-type">int</span> len = genPrimeSequence(a, lim);

    <span class="hljs-keyword">return</span> <span class="hljs-number">0</span>;
}
</code></pre>
<p>قد يؤدي function inlining إلى بعض التوفير في زمن تشغيل البرنامج. تذكّر أنه في كل مرة يستدعي فيها الـ program الـ function، تُولَّد بالضرورة instructions كثيرة مرتبطة بإنشاء الـ function وتدميرها. ويتيح function inlining للـ compiler إزالة هذه النداءات الزائدة، ويسهّل عليه تحديد تحسينات محتملة أخرى، منها constant propagation وconstant folding وإزالة الشيفرة الميتة. وفي حالة برنامج <code>optExample</code>، يرجّح أن الـ inlining يتيح للـ compiler استبدال نداء <code>sqrt</code> بالـ instruction <code>fsqrt</code>، ثم نقلها خارج الـ loop.</p>
<p>ويشير العلم <code>-finline-functions</code> إلى GCC بضرورة function inlining. وهذا التحسين مفعَّل عند المستوى 3. ومع أنه يمكن استخدام <code>-finline-functions</code> من دون العلم <code>-O3</code>، فهو <em>اقتراح</em> للـ compiler بالبحث عن functions لتضمينها. وبالمثل، يمكن استخدام الكلمة المفتاحية <code>static inline</code> لاقتراح على الـ compiler تضمين function معينة. وتذكّر أن الـ compiler لن يضمّن جميع الـ functions، وأن function inlining غير مضمون لجعل الشيفرة أسرع.</p>
<p>وينبغي للمبرمجين عمومًا تجنّب function inlining يدويًا. فالـ inlining يحمل خطرًا كبيرًا بتقليل مقروئية الشيفرة بدرجة كبيرة، وزيادة احتمال الأخطاء، وجعل تحديث الـ functions وصيانتها أصعب. فمثلًا، ستقلل محاولة تضمين الـ function <code>isPrime</code> في الـ function <code>getNextPrime</code> مقروئية <code>getNextPrime</code> بدرجة كبيرة.</p>
<h3 id="1222-loop-unrolling-فتح-الحلقات"><bdi>12.2.2. Loop unrolling </bdi>(فتح الحلقات) <span class="content-anchor" id="_loop_unrolling"></span></h3>
<p>آخر استراتيجية تحسين للـ compiler نناقشها في هذا القسم هي الـ loop unrolling. لنعد إلى الـ function <code>isPrime</code>:</p>
<pre><code class="language-c"><span class="hljs-comment">// helper function: checks to see if a number is prime</span>
<span class="hljs-type">int</span> <span class="hljs-title function_">isPrime</span><span class="hljs-params">(<span class="hljs-type">int</span> x)</span> {
    <span class="hljs-type">int</span> i;
    <span class="hljs-type">int</span> max = <span class="hljs-built_in">sqrt</span>(x) + <span class="hljs-number">1</span>;

    <span class="hljs-comment">// no prime number is less than 2</span>
    <span class="hljs-keyword">for</span> (i = <span class="hljs-number">2</span>; i &lt; max; i++) {
        <span class="hljs-comment">// if the number is divisible by i</span>
        <span class="hljs-keyword">if</span> (x % i == <span class="hljs-number">0</span>) {
            <span class="hljs-keyword">return</span> <span class="hljs-number">0</span>; <span class="hljs-comment">// it&#x27;s not prime</span>
        }
    }
    <span class="hljs-keyword">return</span> <span class="hljs-number">1</span>; <span class="hljs-comment">// otherwise it is</span>
}
</code></pre>
<p>تُنفَّذ الـ <code>for</code> loop ما مجموعه <code>max</code> مرة، حيث <code>max</code> واحد أكبر من الجذر التربيعي للعدد الصحيح <code>x</code>. وعلى مستوى التجميع، يفحص كل تنفيذ لـ loop ما إذا كان <code>i</code> أصغر من <code>max</code>. وإذا كان كذلك، يقفز الـ instruction pointer إلى جسم الـ loop الذي يحسب عملية باقي القسمة. وإذا نتج عن العملية 0، يخرج البرنامج من الـ loop فورًا ويعيد 0. وإلا، تستمر الـ loop في التنفيذ. ومع أن متنبّئات التفرعات جيدة إلى حد كبير في التنبؤ بنتيجة الـ conditional expression (خصوصًا داخل الـ loops)، فإن التخمينات الخاطئة يمكن أن تضر بالأداء بسبب الاضطرابات في خط أنابيب الـ instructions.</p>
<p>و<strong>loop unrolling (فتح الحلقات)</strong> تحسين تجريه الـ compilers لتقليل أثر التخمينات الخاطئة. والهدف في الـ loop unrolling هو تقليل عدد تكرارات الـ loop بمعامل <em>n</em> بزيادة الحمل الذي ينفّذه كل تكرار بمعامل <em>n</em>. فعند فتح loop بمعامل 2، يُنصّف عدد التكرارات في الـ loop، بينما يُضاعَف مقدار العمل المنفَّذ في كل تكرار.</p>
<p>لنطبّق يدويًا الـ loop unrolling بمعامل 2 على دالتنا <code>isPrime</code> (متاحة في <a href="https://diveintosystems.org/book/C12-CodeOpt/_attachments/optExample3.c">optExample3.c</a>):</p>
<pre><code class="language-c"><span class="hljs-comment">// helper function: checks to see if a number is prime</span>
<span class="hljs-type">int</span> <span class="hljs-title function_">isPrime</span><span class="hljs-params">(<span class="hljs-type">int</span> x)</span> {
    <span class="hljs-type">int</span> i;
    <span class="hljs-type">int</span> max = <span class="hljs-built_in">sqrt</span>(x)+<span class="hljs-number">1</span>;

    <span class="hljs-comment">// no prime number is less than 2</span>
    <span class="hljs-keyword">for</span> (i = <span class="hljs-number">2</span>; i &lt; max; i+=<span class="hljs-number">2</span>) {
        <span class="hljs-comment">// if the number is divisible by i or i+1</span>
        <span class="hljs-keyword">if</span> ( (x % i == <span class="hljs-number">0</span>) || (x % (i+<span class="hljs-number">1</span>) == <span class="hljs-number">0</span>) ) {
            <span class="hljs-keyword">return</span> <span class="hljs-number">0</span>; <span class="hljs-comment">// it&#x27;s not prime</span>
        }
    }
    <span class="hljs-keyword">return</span> <span class="hljs-number">1</span>; <span class="hljs-comment">// otherwise it is</span>
}
</code></pre>
<p>لاحظ أنه مع تنصيفنا عدد التكرارات التي تأخذها الـ <code>for</code> loop، ينفّذ كل تكرار من الـ loop الآن فحصَي باقي قسمة، ما يضاعف مقدار العمل في كل تكرار. وينتج عن إعادة تصريف البرنامج وتشغيله أوقات تحسّنت تحسنًا هامشيًا (انظر <a href="#NextTimes">الجدول 2</a>). كما تقل مقروئية الشيفرة. والطريقة الأفضل للاستفادة من الـ loop unrolling هي استدعاء علم تحسين الـ compiler <code>-funroll-loops</code> الذي يطلب من الـ compiler الـ loop unrolling التي يمكن تحديد تكراراتها في زمن التصريف. وعلم الـ compiler <code>-funroll-all-loops</code> خيار أكثر جرأة يفتح جميع الـ loops سواء تأكد الـ compiler من عدد التكرارات أم لا. ويعرض <a href="#NextTimes">الجدول 2</a> أزمنة تشغيل الـ manual loop unrolling بمعامل 2 (المتاح في <code>optExample3.c</code>) مقارنةً بإضافة علمي تحسين الـ compiler <code>-funroll-loops</code> و<code>-funroll-all-loops</code> إلى البرنامج السابق (<a href="https://diveintosystems.org/book/C12-CodeOpt/_attachments/optExample2.c">optExample2.c</a>).</p>
<table>
<thead>
<tr>
<th>النسخة</th>
<th>غير مُحسَّنة</th>
<th><code>-O1</code></th>
<th><code>-O2</code></th>
<th><code>-O3</code></th>
</tr>
</thead>
<tbody>
<tr>
<td>الأصلية (<a href="https://diveintosystems.org/book/C12-CodeOpt/_attachments/optExample.c">optExample.c</a>)</td>
<td>3.86</td>
<td>2.32</td>
<td>2.14</td>
<td>2.15</td>
</tr>
<tr>
<td>مع الـ loop-invariant code motion (<a href="https://diveintosystems.org/book/C12-CodeOpt/_attachments/optExample2.c">optExample2.c</a>)</td>
<td>1.83</td>
<td>1.63</td>
<td>1.71</td>
<td>1.63</td>
</tr>
<tr>
<td>مع الـ manual loop unrolling بمعامل 2 (<a href="https://diveintosystems.org/book/C12-CodeOpt/_attachments/optExample3.c">optExample3.c</a>)</td>
<td>1.65</td>
<td>1.53</td>
<td>1.45</td>
<td>1.45</td>
</tr>
<tr>
<td>مع <code>-funroll-loops</code> (<a href="https://diveintosystems.org/book/C12-CodeOpt/_attachments/optExample2.c">optExample2.c</a>)</td>
<td>1.82</td>
<td>1.48</td>
<td>1.46</td>
<td>1.46</td>
</tr>
<tr>
<td>مع <code>-funroll-all-loops</code> (<a href="https://diveintosystems.org/book/C12-CodeOpt/_attachments/optExample2.c">optExample2.c</a>)</td>
<td>1.81</td>
<td>1.47</td>
<td>1.47</td>
<td>1.46</td>
</tr>
</tbody>
</table>
<p>ومع أن الـ manual loop unrolling يؤدي فعلًا إلى بعض التحسن في الأداء، فإن أعلام الـ loop unrolling المدمجة في الـ compiler، عند دمجها بالـ optimization flags الأخرى، تحقق أداءً مماثلًا. وإذا أراد المبرمج إدراج تحسينات الـ loop unrolling في شيفرته، فينبغي أن يعتمد افتراضيًا على أعلام الـ compiler المناسبة، وألا يالـ loop unrolling يدويًا بنفسه.</p>
<p>وينبغي للمبرمجين إيلاء اهتمام خاص لاستخدام الذاكرة، خصوصًا عند استخدام بنى بيانات كثيفة الذاكرة مثل الـ matrices والـ arrays. ومع أن الـ compilers تقدّم ميزات تحسين قوية، لا يستطيع الـ compiler دائمًا إجراء تحسينات تحسّن استخدام البرنامج للذاكرة. ونستخدم في هذا القسم تطبيقًا لبرنامج ضرب array في متجه (<a href="https://diveintosystems.org/book/C12-CodeOpt/_attachments/matrixVector.c">matrixVector.c</a>) لتوجيه مناقشة تقنيات تحسين استخدام الذاكرة وأدواته.</p>
<p>تنفّذ الـ function <code>main</code> في البرنامج خطوتين. أولًا، تخصص الـ input matrix والـ input vector والـ output matrix وتهيّئها. بعد ذلك، تنفّذ ضرب الـ matrix في الـ vector. ويكشف تشغيل الشيفرة على أبعاد 10,000 × 10,000 أن الـ function <code>matrixVectorMultiply</code> تستهلك معظم الوقت:</p>
<pre><code class="language-sh">$ gcc -o matrixVector matrixVector.c
$ ./matrixVector 10000 10000
Time to allocate and fill matrices: 1.2827
Time to allocate vector: 9.6e-05
Time to matrix-vector multiply: 1.98402
</code></pre>
<p>ولذلك ستركّز مناقشتنا على الـ function <code>matrixVectorMultiply</code>.</p>
<h3 id="1231-loop-interchange-تبديل-الحلقات"><bdi>12.3.1. Loop interchange </bdi>(تبديل الحلقات) <span class="content-anchor" id="_loop_interchange"></span></h3>
<p>تبدّل تحسينات <strong>loop interchange (تبديل الحلقات)</strong> ترتيب الـ inner والـ outer loops في الـ loops المتداخلة لتعظيم محلية الذاكرة المؤقتة. ويصعب على الـ compilers إجراء هذه المهمة تلقائيًا. وفي GCC، يوجد علم الـ compiler <code>-floop-interchange</code> لكنه غير متاح افتراضيًا حاليًا. ولذلك من الجيد أن ينتبه المبرمجون إلى كيفية وصول شيفرتهم إلى بنى البيانات المركّبة من الذاكرة مثل الـ arrays والـ matrices. وكمثال، لنلقِ نظرة أقرب على الـ function <code>matrixVectorMultiply</code> في <a href="https://diveintosystems.org/book/C12-CodeOpt/_attachments/matrixVector.c">matrixVector.c</a>:</p>
<p><strong>الجدول 1. الـ loop interchange في الـ function <code>matrixVectorMultiply()</code>.</strong></p>
<p><strong>النسخة الأصلية (<a href="https://diveintosystems.org/book/C12-CodeOpt/_attachments/matrixVector.c">matrixVector.c</a>)</strong></p>
<pre><code class="language-c"><span class="hljs-type">void</span> <span class="hljs-title function_">matrixVectorMultiply</span><span class="hljs-params">(<span class="hljs-type">int</span> **m,
                          <span class="hljs-type">int</span> *v,
                          <span class="hljs-type">int</span> **res,
                          <span class="hljs-type">int</span> row,
                          <span class="hljs-type">int</span> col)</span> {
    <span class="hljs-type">int</span> i, j;
    <span class="hljs-comment">//cycles through every matrix column</span>
    <span class="hljs-comment">//in inner-most loop (inefficient)</span>
    <span class="hljs-keyword">for</span> (j = <span class="hljs-number">0</span>; j &lt; col; j++){
        <span class="hljs-keyword">for</span> (i = <span class="hljs-number">0</span>; i &lt; row; i++){
            res[i][j] = m[i][j] * v[j];
        }
    }
}
</code></pre>
<p><strong>نسخة الـ loop interchange (<a href="https://diveintosystems.org/book/C12-CodeOpt/_attachments/matrixVector2.c">matrixVector2.c</a>)</strong></p>
<pre><code class="language-c"><span class="hljs-type">void</span> <span class="hljs-title function_">matrixVectorMultiply</span><span class="hljs-params">(<span class="hljs-type">int</span> **m,
                          <span class="hljs-type">int</span> *v,
                          <span class="hljs-type">int</span> **res,
                          <span class="hljs-type">int</span> row,
                          <span class="hljs-type">int</span> col)</span> {
    <span class="hljs-type">int</span> i, j;
    <span class="hljs-comment">//cycles through every row of matrix</span>
    <span class="hljs-comment">//in inner-most loop</span>
    <span class="hljs-keyword">for</span> (i = <span class="hljs-number">0</span>; i &lt; row; i++){
        <span class="hljs-keyword">for</span> (j = <span class="hljs-number">0</span>; j &lt; col; j++){
            res[i][j] = m[i][j] * v[j];
        }
    }
}
</code></pre>
<p>تُخصَّص الـ input والـ output matrix ديناميكيًا (الطريقة الثانية المناقشة في فصل C). ونتيجة لذلك، لا تكون الصفوف في both matrices متتابعة مع بعضها، بينما تكون العناصر في كل صف متتابعة. ويسبب الترتيب الحالي لـ two loops أن يمر البرنامج على كل عمود بدلًا من كل صف. تذكّر أن <a href="https://diveintosystems.org/book/C11-MemHierarchy/caching.html#_direct_mapped_caches">البيانات تُحمَّل في الذاكرة المؤقتة <em>كتلًا</em></a> لا عناصر. ونتيجة لذلك، عند الوصول إلى عنصر <em>x</em> في الـ array في <code>res</code> أو <code>m</code>، تُحمَّل أيضًا <em>العناصر المجاورة لـ x</em> في الذاكرة المؤقتة. ويمرير كل «عمود» في الـ matrix يسبب إخفاقات أكثر في الذاكرة المؤقتة، إذ تُجبر الذاكرة المؤقتة على تحميل كتل جديدة مع كل وصول. ويظهر <a href="#MatBench">الجدول 2</a> أن إضافة الـ optimization flags لا تقلل زمن تشغيل الـ function. لكن مجرد تبديل ترتيب الـ two loops (كما يظهر في أمثلة الشيفرة السابقة وفي <a href="https://diveintosystems.org/book/C12-CodeOpt/_attachments/matrixVector2.c">matrixVector2.c</a>) يجعل الـ function أسرع بنحو ثماني مرات ويتيح للـ compiler إجراء تحسينات إضافية.</p>
<table>
<thead>
<tr>
<th>النسخة</th>
<th>البرنامج</th>
<th>غير مُحسَّنة</th>
<th><code>-O1</code></th>
<th><code>-O2</code></th>
<th><code>-O3</code></th>
</tr>
</thead>
<tbody>
<tr>
<td>الأصلية</td>
<td><code>matrixVector</code></td>
<td>2.01</td>
<td>2.05</td>
<td>2.07</td>
<td>2.08</td>
</tr>
<tr>
<td>مع الـ loop interchange</td>
<td><code>matrixVector2</code></td>
<td>0.27</td>
<td>0.08</td>
<td>0.06</td>
<td>0.06</td>
</tr>
</tbody>
</table>
<p>وأداة Valgrind المسماة <code>cachegrind</code> (المناقشة في <a href="https://diveintosystems.org/book/C11-MemHierarchy/cachegrind.html#_cache_analysis_and_valgrind">الفصل 11</a>) طريقة ممتازة لتحديد مشكلات محلية البيانات، وهي تكشف الفروق في الوصول إلى الذاكرة المؤقتة بين نسختي الـ function <code>matrixVectorMultiply</code> المعروضتين في المثال السابق.</p>
<h3 id="1232-other-compiler-optimizations-for-improving-locality-fission-and-fusion-تحسينات-أخرى-للمصرف-لتحسين-المحلية-التفكيك-والدمج"><bdi>12.3.2. Other compiler optimizations for improving locality: fission and fusion </bdi>(تحسينات أخرى للمصرّف لتحسين المحلية: التفكيك والدمج) <span class="content-anchor" id="_some_other_compiler_optimizations_for_improving_locality_fission_and_fusion"></span></h3>
<p>ينتج عن إعادة تشغيل البرنامج المحسَّن على 10,000 × 10,000 عنصر أرقام زمن التشغيل التالية:</p>
<pre><code class="language-sh">$ gcc -o matrixVector2 matrixVector2.c
$ ./matrixVector2 10000 10000
Time to allocate and fill matrices: 1.29203
Time to allocate vector: 0.000107
Time to matrix-vector multiply: 0.271369
</code></pre>
<p>الآن، صار تخصيص الـ matrices وملؤها يستهلك معظم الوقت. ويكشف توقيت إضافي أن ملء الـ matrices هو ما يستهلك معظم الوقت فعلًا. لنلقِ نظرة أقرب على تلك الشيفرة:</p>
<pre><code class="language-c"><span class="hljs-comment">//fill matrices</span>
<span class="hljs-keyword">for</span> (i = <span class="hljs-number">0</span>; i &lt; rows; i++){
    fillArrayRandom(matrix[i], cols);
    fillArrayZeros(result[i], cols);
}
</code></pre>
<p>لملء الـ input والـ output matrix، تمر الـ <code>for</code> loop على جميع الصفوف، وتستدعي both functions <code>fillArrayRandom</code> و<code>fillArrayZeros</code> على كل matrix. وفي بعض السيناريوهات، قد يكون من المفيد للـ compiler أن يقسم الـ single loop إلى two separate loops (وهو ما يُعرف بـ <strong>loop fission (تفكيك الحلقات)</strong>)، كما يظهر في <a href="#fission">الجدول 3</a>.</p>
<p><strong>الجدول 3. مثال على الـ loop fission في الـ loop الخاصة بملء الـ matrices في <code>main</code>.</strong></p>
<p><strong>النسخة الأصلية</strong></p>
<pre><code class="language-c"><span class="hljs-keyword">for</span> (i = <span class="hljs-number">0</span>; i &lt; rows; i++) {
    fillArrayRandom(matrix[i], cols);
    fillArrayZeros(result[i], cols);
}
</code></pre>
<p><strong>مع الـ loop fission</strong></p>
<pre><code class="language-c"><span class="hljs-keyword">for</span> (i = <span class="hljs-number">0</span>; i &lt; rows; i++) {
    fillArrayRandom(matrix[i], cols);
}

<span class="hljs-keyword">for</span> (i = <span class="hljs-number">0</span>; i &lt; rows; i++) {
    fillArrayZeros(result[i], cols);
}
</code></pre>
<p>وتُسمى عملية أخذ two loops تعملان على المجال نفسه ودمج محتوياتهما في loop واحد (أي عكس تفكيك الحلقات) <strong>loop fusion (دمج الحلقات)</strong>. والـ loop fission والـ loop fusion مثالان على تحسينات قد يجريها الـ compiler لمحاولة تحسين محلية البيانات. وقد تستخدم الـ compilers المعالجات متعددة الأنوية الـ loop fission أو الـ loop fusion أيضًا لتمكين الـ loops من التنفيذ بكفاءة على أنوية متعددة. فمثلًا، قد يستخدم الـ compiler الـ loop fission لتوزيع two loops على نواتين مختلفتين. وبالمثل، قد يستخدم الـ compiler الـ loop fusion لدمج عمليات مترابطة في جسم الـ loop وتوزيع مجموعة جزئية من تكرارات الـ loop على كل نواة (بافتراض استقلال البيانات بين التكرارات).</p>
<p>وفي حالتنا، لا يحسّن تطبيق الـ loop fission يدويًا أداء البرنامج مباشرةً؛ فلا تغيير تقريبًا في الوقت اللازم لملء <strong>array (المصفوفة)</strong>. غير أنه قد يكشف تحسينًا أكثر دقة: فالـ loop التي تحتوي <code>fillArrayZeros</code> غير ضرورية. فتخصيص القيم لكل عنصر في array <code>result</code> تقوم به الـ function <code>matrixVectorMultiply</code>؛ ولا حاجة إلى تهيئة مسبقة بجميع الأصفار.</p>
<p><strong>الجدول 4. إزالة النداء غير اللازم إلى <code>fillArrayZeros</code>.</strong></p>
<p><strong>النسخة السابقة (<a href="https://diveintosystems.org/book/C12-CodeOpt/_attachments/matrixVector2.c">matrixVector2.c</a>)</strong></p>
<pre><code class="language-c"><span class="hljs-keyword">for</span> (i = <span class="hljs-number">0</span>; i &lt; rows; i++) {
    matrix[i] = allocateArray(cols);
    result[i] = allocateArray(cols);
}

<span class="hljs-keyword">for</span> (i = <span class="hljs-number">0</span>; i &lt; rows; i++) {
    fillArrayRandom(matrix[i], cols);
    fillArrayZeros(result[i], cols);
}
</code></pre>
<p><strong>النسخة المحدَّثة مع <code>calloc()</code> (<a href="https://diveintosystems.org/book/C12-CodeOpt/_attachments/matrixVector3.c">matrixVector3.c</a>)</strong></p>
<pre><code class="language-c"><span class="hljs-keyword">for</span> (i = <span class="hljs-number">0</span>; i &lt; rows; i++) {
    matrix[i] = allocateArray(cols);
    result[i] = allocateArray(cols);
}

<span class="hljs-keyword">for</span> (i = <span class="hljs-number">0</span>; i &lt; rows; i++) {
    fillArrayRandom(matrix[i], cols);
    <span class="hljs-comment">//fillArrayZeros(result[i], cols); //no longer needed</span>
}
</code></pre>
<h3 id="1233-memory-profiling-with-massif-تنميط-الذاكرة-باستخدام-massif"><bdi>12.3.3. Memory profiling with Massif </bdi>(تنميط الذاكرة باستخدام Massif) <span class="content-anchor" id="_memory_profiling_with_massif"></span></h3>
<p>لا يؤدي إجراء التغيير السابق إلا إلى انخفاض طفيف في زمن التشغيل. فمع أنه يزيل خطوة ملء جميع عناصر الـ result matrix بالأصفار، ما زال مطلوبًا قدر كبير من الوقت لملء الـ input matrix بأعداد عشوائية:</p>
<pre><code class="language-sh">$ gcc -o matrixVector3 matrixVector3.c
$ ./matrixVector3 10000 10000
Time to allocate matrices: 0.049073
Time to fill matrices: 0.946801
Time to allocate vector: 9.3e-05
Time to matrix-vector multiply: 0.359525
</code></pre>
<p>ومع أن كل array مخزَّن في الذاكرة بشكل غير متتابع، تشغل كل منها 10,000 × <code>sizeof(int)</code> بايت، أي 40,000 بايت. ولأن المجموع المخصص 20,000 arrays (10,000 للـ initial matrix و10,000 للـ result matrix)، فإن ذلك يقابل 800 مليون بايت، أي نحو 762 ميغابايت من المساحة. ومن المفهوم أن ملء 762 ميغابايت بأعداد عشوائية يستغرق وقتًا طويلًا. وفي الـ matrices، ينمو استخدام الذاكرة تربيعيًا مع حجم الإدخال، ويمكن أن يؤدي دورًا كبيرًا في الأداء.</p>
<p>وتستطيع أداة <code>massif</code> في Valgrind مساعدتك على تنميط استخدام الذاكرة. وكما في أدوات Valgrind الأخرى التي غطيناها في هذا الكتاب (<a href="https://diveintosystems.org/book/C3-C_debug/valgrind.html#_debugging_memory_with_valgrind">memcheck</a> و<a href="https://diveintosystems.org/book/C11-MemHierarchy/cachegrind.html#_cache_analysis_and_valgrind">cachegrind</a> و<a href="https://diveintosystems.org/book/C12-CodeOpt/basic.html#_using_callgrind_to_profile">callgrind</a>)، يعمل <code>massif</code> كغلاف حول الملف التنفيذي للبرنامج. وتحديدًا، يأخذ <code>massif</code> لقطات لاستخدام البرنامج للذاكرة عبر البرنامج، وينمّط كيفية تذبذب استخدام الذاكرة. وقد يجد المبرمجون أداة <code>massif</code> مفيدة لتتبع كيفية استخدام برامجهم لذاكرة الكومة، ولتحديد فرص تحسين استخدام الذاكرة. لنشغّل أداة <code>massif</code> على الملف التنفيذي <code>matrixVector3</code>:</p>
<pre><code class="language-bash">$ valgrind --tool=massif ./matrixVector3 10000 10000
==7030== Massif, a heap profiler
==7030== Copyright (C) 2003-2015, and GNU GPL<span class="hljs-string">&#x27;d, by Nicholas Nethercote
==7030== Using Valgrind-3.11.0 and LibVEX; rerun with -h for copyright info
==7030== Command: ./matrixVector3 10000 10000
==7030==
Time to allocate matrices: 0.049511
Time to fill matrices: 4.31627
Time to allocate vector: 0.001015
Time to matrix-vector multiply: 0.62672
==7030==
</span></code></pre>
<p>ينتج عن تشغيل <code>massif</code> ملف <code>massif.out.xxxx</code>، حيث <code>xxxx</code> رقم معرّف فريد. وإذا كنت تكتب معنا، اكتب <code>ls</code> لكشف ملف massif المقابل لديك. وفي المثال التالي، الملف المقابل هو <code>massif.out.7030</code>. استخدم الأمر <code>ms_print</code> لعرض مخرجات <code>massif</code>:</p>
<pre><code class="language-bash">$ ms_print massif.out.7030
-----------------------------------------------------------------------------
Command:            ./matrixVector3 10000 10000
Massif arguments:   (none)
ms_print arguments: massif.out.7030
-----------------------------------------------------------------------------

    MB
763.3^                                                ::::::::::::::::::::::#
     |:::::::::::::::::::::::::::::::::::::::::::::::::                     <span class="hljs-comment">#</span>
     |:                                               :                     <span class="hljs-comment">#</span>
     |@                                               :                     <span class="hljs-comment">#</span>
     |@                                               :                     <span class="hljs-comment">#</span>
     |@                                               :                     <span class="hljs-comment">#</span>
     |@                                               :                     <span class="hljs-comment">#</span>
     |@                                               :                     <span class="hljs-comment">#</span>
     |@                                               :                     <span class="hljs-comment">#</span>
     |@                                               :                     <span class="hljs-comment">#</span>
     |@                                               :                     <span class="hljs-comment">#</span>
     |@                                               :                     <span class="hljs-comment">#</span>
     |@                                               :                     <span class="hljs-comment">#</span>
     |@                                               :                     <span class="hljs-comment">#</span>
     |@                                               :                     <span class="hljs-comment">#</span>
     |@                                               :                     <span class="hljs-comment">#</span>
     |@                                               :                     <span class="hljs-comment">#</span>
     |@                                               :                     <span class="hljs-comment">#</span>
     |@                                               :                     <span class="hljs-comment">#</span>
     |@                                               :                     <span class="hljs-comment">#</span>
   0 +--------------------------------------------------------------------&gt;Gi
     0                                                                  9.778

Number of snapshots: 80
 Detailed snapshots: [3, 12, 17, 22, 49, 59, 69, 79 (peak)]
</code></pre>
<p>في أعلى المخرجات يقع مخطط استخدام الذاكرة. ويُظهر المحور <em>x</em> عدد الـ instructions المنفَّذة. ويُظهر المحور <em>y</em> استخدام الذاكرة. ويشير المخطط أعلاه إلى أن ما مجموعه 9.778 مليار (Gi) instruction نُفِّذت أثناء تشغيلنا لـ <code>matrixVector3</code>. وأثناء التنفيذ، أخذ <code>massif</code> ما مجموعه 80 لقطة لقياس الاستخدام على الكومة. وبلغ استخدام الذاكرة ذروته في اللقطة الأخيرة (79). وكانت ذروة استخدام الذاكرة للبرنامج 763.3 ميغابايت، وظلت ثابتة نسبيًا عبر البرنامج.</p>
<p>وتأتي ملخصات جميع اللقطات بعد المخطط. فمثلًا، يقابل الجدول التالي اللقطات حول اللقطة 79:</p>
<pre><code>....

------------------------------------------------------------------------------
  n        time(i)         total(B)   useful-heap(B) extra-heap(B)   stacks(B)
------------------------------------------------------------------------------
 70      1,081,926      727,225,400      727,080,000       145,400          0
 71      1,095,494      737,467,448      737,320,000       147,448          0
 72      1,109,062      747,709,496      747,560,000       149,496          0
 73      1,122,630      757,951,544      757,800,000       151,544          0
 74      1,136,198      768,193,592      768,040,000       153,592          0
 75      1,149,766      778,435,640      778,280,000       155,640          0
 76      1,163,334      788,677,688      788,520,000       157,688          0
 77      1,176,902      798,919,736      798,760,000       159,736          0
 78  7,198,260,935      800,361,056      800,201,024       160,032          0
 79 10,499,078,349      800,361,056      800,201,024       160,032          0
99.98% (800,201,024B) (heap allocations) malloc/new/new[], --alloc-fns, etc.
-&gt;99.96% (800,040,000B) 0x40089D: allocateArray (in matrixVector3)
</code></pre>
<p>يقابل كل صف لقطة معينة، وزمن أخذها، وإجمالي استهلاك ذاكرة الكومة (بالبايتات) عند تلك النقطة، وعدد البايتات التي طلبها البرنامج (&quot;useful-heap&quot;) عند تلك النقطة، وعدد البايتات المخصصة زيادةً على ما طلبه البرنامج، وحجم <strong>stack (المكدّس)</strong>. ويكون تنميط الـ stack معطّلًا افتراضيًا (فهو يبطئ <code>massif</code> بدرجة كبيرة). ولتمكين تنميط الـ stack، استخدم الخيار <code>--stacks=yes</code> عند تشغيل <code>massif</code>.</p>
<p>وتكشف أداة <code>massif</code> أن 99.96% من استخدام ذاكرة الكومة في البرنامج حدث في الـ function <code>allocateArray</code>، وأن ما مجموعه 800 مليون بايت خُصّص، وهو ما يتسق مع الحساب التقريبي الذي أجريناه سابقًا. وسيجد القراء على الأرجح أن <code>massif</code> أداة مفيدة لتحديد مناطق الاستخدام المرتفع لذاكرة الكومة في برامجهم، وهو ما يبطئ البرنامج غالبًا. فمثلًا، قد تحدث <strong>memory leaks (تسربات الذاكرة)</strong> في البرامج عندما يستدعي المبرمجون <code>malloc</code> بتكرار من دون استدعاء <code>free</code> عند أول فرصة صحيحة. وأداة <code>massif</code> مفيدة للغاية في كشف هذه التسربات.</p>
<p>ينبغي أن توصلنا رحلتنا القصيرة (وربما المحبطة) في الـ code optimization برسالة مهمة جدًا للقارئ: إذا كنت تفكر في تحسين شيفرتك يدويًا، ففكّر مليًا فيما يستحق إنفاق وقتك عليه وما ينبغي تركه للـ compiler. وإليك بعض النصائح المهمة التي ينبغي مراعاتها عند السعي إلى تحسين أداء الشيفرة.</p>
<p>Choose good data structures and algorithms (اختر بنى بيانات وخوارزميات جيدة)</p>
<p>لا بديل عن استخدام الخوارزميات وبنى البيانات المناسبة؛ فالإخفاق في ذلك غالبًا ما يكون السبب الأول لضعف الأداء في الشيفرة. فمثلًا، خوارزمية <strong>Sieve of Eratosthenes (غربال إراتوستينس)</strong> الشهيرة طريقة أكفأ بكثير لتوليد الأعداد الأولية من خوارزميتنا المخصصة في <code>optExample</code>، وتنتج تحسنًا كبيرًا في الأداء. وتعرض القائمة التالية الوقت اللازم لتوليد جميع الأعداد الأولية بين 2 و5 ملايين باستخدام تطبيق للغربال:</p>
<pre><code class="language-sh">$ gcc -o genPrimes genPrimes.c
$ ./genPrimes 5000000
Found 348513 primes (0.122245 s)
</code></pre>
<p>تتطلب خوارزمية الغربال 0.12 ثانية فقط لإيجاد جميع الأعداد الأولية بين 2 و5 ملايين، مقابل 1.46 ثانية يستغرقها <code>optExample2</code> لتوليد المجموعة نفسها من الأعداد الأولية مع تشغيل الـ optimization flags <code>-O3</code> (تحسن بمقدار 12 مرة). وتُترك كتابة تطبيق خوارزمية الغربال تمرينًا للقارئ؛ لكن ينبغي أن يكون واضحًا أن اختيار خوارزمية أفضل منذ البداية كان سيوفر ساعات من جهد التحسين المضني. ويوضح مثالنا لماذا تشكّل معرفة بنى البيانات والخوارزميات أساسًا لعلماء الحاسوب.</p>
<p>Use standard library functions whenever possible (استخدم دوال المكتبة القياسية كلما أمكن)</p>
<p>لا تعد اختراع العجلة. فإذا احتجت في أثناء البرمجة إلى الـ function التي تؤدي مهمة قياسية جدًا (مثل إيجاد القيمة المطلقة، أو إيجاد أكبر أو أصغر قيمة في قائمة أعداد)، فتوقف وتحقق مما إذا كانت الـ function موجودة بالفعل ضمن المكتبة القياسية للغة عالية المستوى. فإن الـ functions الخاصة بالمكتبات القياسية مختبرة جيدًا وتميل إلى أن تكون محسَّنة للأداء. فمثلًا، إذا نفّذ قارئ نسخته الخاصة من الـ function <code>sqrt</code> يدويًا، فقد لا يعرف الـ compiler استبدال نداء الـ function تلقائيًا بالـ instruction <code>fsqrt</code>.</p>
<p>Optimize based on data, not feelings (حسّن بناءً على البيانات لا على المشاعر)</p>
<p>إذا احتجت، بعد اختيار أفضل بنى البيانات والخوارزميات <em>و</em>استخدام الـ functions الخاصة بالمكتبة القياسية، إلى تحسينات إضافية في الأداء، فاستعن بأداة تنميط جيدة مثل Valgrind. وينبغي <em>ألا</em> يكون التحسين أبدًا مبنيًا على الإحساس الحدسي. فالتركيز المفرط على ما <em>يشعر</em> المرء أنه ينبغي تحسينه (من دون بيانات تدعم الفكرة) كثيرًا ما يؤدي إلى إضاعة الوقت.</p>
<p>Break complex code into multiple functions (قسّم الشيفرة المعقدة إلى عدة دوال)</p>
<p>عادةً لا يحقق تضمين الشيفرة يدويًا مكسبًا أدائيًا كبيرًا على ما تستطيع الـ compilers الحديثة تحقيقه. وبدلًا من ذلك، سهّل على الـ compiler الخاص بك مساعدتك في التحسين. فالـ compilers تجد تحسين مقاطع الشيفرة الأقصر أسهل. وتقسيم العمليات المعقدة إلى عدة functions يزيد في الوقت نفسه مقروئية الشيفرة ويسهّل على الـ compiler التحسين. تحقق مما إذا كان الـ compiler الخاص بك يحاول الـ inlining افتراضيًا أو يملك علمًا منفصلًا لمحاولة تضمين الشيفرة. والأفضل أن تدع الـ compiler الخاص بك يجري الـ inlining بدلًا من إجرائه يدويًا بنفسك.</p>
<p>Prioritize code readability (أعط الأولوية لمقروئية الشيفرة)</p>
<p>في كثير من التطبيقات اليوم، المقروئية هي الملك. والحقيقة أن الشيفرة تُقرأ أكثر مما تُكتب. وتنفق شركات كثيرة وقتًا كبيرًا في تدريب مهندسي برمجياتها على كتابة الشيفرة بطريقة محددة جدًا لتعظيم المقروئية. وإذا أدى تحسين شيفرتك إلى ضرر ملحوظ بمقروئيتها، فمن المهم التحقق مما إذا كان التحسن الأدائي المحقق يستحق هذا الضرر. فمثلًا، تملك compilers كثيرة اليوم أعلام الـ compiler optimization تتيح الـ loop unrolling. وينبغي للمبرمجين دائمًا استخدام الـ optimization flags المتاحة لفتح الـ loops بدلًا من محاولة الـ loop unrolling يدويًا، وهو ما قد يؤدي إلى ضرر كبير بمقروئية الشيفرة. <!-- EXC(a): purpose phrase - the unrolling here names a purpose with an Arabic verbal noun (لفتح الحلقات), which an English gerund cannot carry in that slot, so the Arabic phrase stays --> وغالبًا ما يزيد تقليل مقروئية الشيفرة احتمال إدخال أخطاء إلى الشيفرة دون قصد، ما قد يؤدي إلى ثغرات أمنية.</p>
<p>Pay attention to memory usage (انتبه لاستخدام الذاكرة)</p>
<p>كثيرًا ما يكون لاستخدام البرنامج للذاكرة أثر أكبر في زمن تنفيذه من عدد الـ instructions التي ينفّذها. و<a href="https://diveintosystems.org/book/C12-CodeOpt/memory_considerations.html#_loop_interchange">مثال الـ loop interchange</a> يجسّد هذه النقطة. ففي الحالتين، تنفّذ الـ loop العدد نفسه من الـ instructions. لكن ترتيب both loops له أثر كبير في الوصول إلى الذاكرة والمحلية. وتذكّر أيضًا استكشاف أدوات تنميط الذاكرة مثل <code>massif</code> و<code>cachegrind</code> عند محاولة تحسين برنامج.</p>
<p>Compilers keep getting better (المصرّفات تتحسن باستمرار)</p>
<p>يحدّث كاتبو الـ compilers برامجهم باستمرار لتنفيذ تحسينات أكثر تطورًا بأمان. فمثلًا، تحول GCC إلى صيغة <a href="https://gcc.gnu.org/onlinedocs/gccint/SSA.html"><strong>SSA (الإسناد الأحادي الساكن)</strong></a> بدءًا من الإصدار 4.0، ما حسّن آثار بعض تحسيناته تحسنًا كبيرًا. وتنفّذ فرع <code>GRAPHITE</code> من قاعدة شيفرة GCC <a href="https://polyhedral.info/">النموذج متعدد السطوح</a>، الذي يتيح للـ compiler إجراء أنواع أكثر تعقيدًا من تحويلات الـ loops. وكلما صارت الـ compilers أكثر تطورًا، انخفضت فوائد التحسين اليدوي انخفاضًا كبيرًا.</p>
`,l={book:s,chapter:n,chapterTitle:a,slug:e,title:o,headings:t,html:p};export{s as book,n as chapter,a as chapterTitle,l as default,t as headings,p as html,e as slug,o as title};
