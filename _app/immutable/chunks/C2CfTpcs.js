const s="mit-6100l",a="lecture-06",n="المحاضرة 6: البحث بالتنصيف (Bisection Search)",t="notes",e="المحاضرة 6: البحث بالتنصيف (Bisection Search)",l=[{depth:2,id:"sources-attribution-and-license-المصادر-والنسبة-والترخيص",text:"Sources, attribution and license (المصادر والنسبة والترخيص)"},{depth:2,id:"slide-1-bisection-search-البحث-بالتنصيف",text:"Slide 1: Bisection search (البحث بالتنصيف)"},{depth:2,id:"slide-2-last-lecture-المحاضرة-الماضية",text:"Slide 2: Last lecture (المحاضرة الماضية)"},{depth:2,id:"slide-3-recap-square-root-finding-مراجعة-إيجاد-الجذر-التربيعي",text:"Slide 3: Recap: square root finding (مراجعة: إيجاد الجذر التربيعي)"},{depth:2,id:"slide-4-recap-of-the-approximation-method-مراجعة-على-طريقة-التقريب",text:"Slide 4: Recap of the approximation method (مراجعة على طريقة التقريب)"},{depth:2,id:"slide-5-bisection-search-البحث-بالتنصيف",text:"Slide 5: Bisection search (البحث بالتنصيف)"},{depth:2,id:"slide-6-chance-to-win-big-bucks-فرصة-لربح-مبلغ-كبير",text:"Slide 6: Chance to win big bucks (فرصة لربح مبلغ كبير)"},{depth:2,id:"slide-7-bisection-search-continued-البحث-بالتنصيف-تابع",text:"Slide 7: Bisection search, continued (البحث بالتنصيف، تابع)"},{depth:2,id:"slide-8-logarithmic-growth-is-better-النمو-اللوغاريتمي-أفضل",text:"Slide 8: Logarithmic growth is better (النموّ اللوغاريتمي أفضل)"},{depth:2,id:"slide-9-an-analogy-تشبيه",text:"Slide 9: An analogy (تشبيه)"},{depth:2,id:"slide-10-bisection-search-for-square-root-البحث-بالتنصيف-للجذر-التربيعي",text:"Slide 10: Bisection search for square root (البحث بالتنصيف للجذر التربيعي)"},{depth:2,id:"slide-11-bisection-search-for-square-root-continued-البحث-بالتنصيف-للجذر-التربيعي-تابع",text:"Slide 11: Bisection search for square root, continued (البحث بالتنصيف للجذر التربيعي، تابع)"},{depth:2,id:"slide-12-bisection-search-for-square-root-continued-البحث-بالتنصيف-للجذر-التربيعي-تابع",text:"Slide 12: Bisection search for square root, continued (البحث بالتنصيف للجذر التربيعي، تابع)"},{depth:2,id:"slide-13-bisection-search-for-square-root-continued-البحث-بالتنصيف-للجذر-التربيعي-تابع",text:"Slide 13: Bisection search for square root, continued (البحث بالتنصيف للجذر التربيعي، تابع)"},{depth:2,id:"slide-14-big-idea-الفكرة-الكبرى",text:"Slide 14: Big idea (الفكرة الكبرى)"},{depth:2,id:"slide-15-you-try-it-جرب-بنفسك",text:"Slide 15: You try it! (جرّب بنفسك!)"},{depth:2,id:"slide-16-you-try-it-continued-جرب-بنفسك-تابع",text:"Slide 16: You try it!, continued (جرّب بنفسك!، تابع)"},{depth:2,id:"slide-17-slow-square-root-using-approximation-methods-الجذر-التربيعي-البطيء-بطرق-التقريب",text:"Slide 17: Slow square root using approximation methods (الجذر التربيعي البطيء بطرق التقريب)"},{depth:2,id:"slide-18-fast-square-root-الجذر-التربيعي-السريع",text:"Slide 18: Fast square root (الجذر التربيعي السريع)"},{depth:2,id:"slide-19-fast-square-root-continued-الجذر-التربيعي-السريع-تابع",text:"Slide 19: Fast square root, continued (الجذر التربيعي السريع، تابع)"},{depth:2,id:"slide-20-fast-square-root-continued-الجذر-التربيعي-السريع-تابع",text:"Slide 20: Fast square root, continued (الجذر التربيعي السريع، تابع)"},{depth:2,id:"slide-21-fast-square-root-continued-الجذر-التربيعي-السريع-تابع",text:"Slide 21: Fast square root, continued (الجذر التربيعي السريع، تابع)"},{depth:2,id:"slide-22-fast-square-root-continued-الجذر-التربيعي-السريع-تابع",text:"Slide 22: Fast square root, continued (الجذر التربيعي السريع، تابع)"},{depth:2,id:"slide-23-fast-square-root-continued-الجذر-التربيعي-السريع-تابع",text:"Slide 23: Fast square root, continued (الجذر التربيعي السريع، تابع)"},{depth:2,id:"slide-24-logarithmic-growth-is-better-النمو-اللوغاريتمي-أفضل",text:"Slide 24: Logarithmic growth is better (النموّ اللوغاريتمي أفضل)"},{depth:2,id:"slide-25-why-لماذا",text:"Slide 25: Why? (لماذا؟)"},{depth:2,id:"slide-26-does-it-always-work-هل-ينجح-هذا-دائما",text:"Slide 26: Does it always work? (هل ينجح هذا دائمًا؟)"},{depth:2,id:"slide-27-you-try-it-bisection-search-for-square-root-with-0-lt-x-lt-1-جرب-بنفسك-البحث-بالتنصيف-للجذر-التربيعي-عندما-0-lt-x-lt-1",text:"Slide 27: You try it: bisection search for square root with 0 &lt; x &lt; 1 (جرّب بنفسك: البحث بالتنصيف للجذر التربيعي عندما 0 &lt; x &lt; 1)"},{depth:2,id:"slide-28-bisection-search-for-square-root-for-all-x-values-البحث-بالتنصيف-للجذر-التربيعي-لكل-قيم-x",text:"Slide 28: Bisection search for square root for all x values (البحث بالتنصيف للجذر التربيعي لكل قيم x)"},{depth:2,id:"slide-29-some-observations-بعض-الملاحظات",text:"Slide 29: Some observations (بعض الملاحظات)"},{depth:2,id:"slide-30-you-try-it-جرب-بنفسك",text:"Slide 30: You try it! (جرّب بنفسك!)"},{depth:2,id:"slide-31-newton-raphson-نيوتنرافسون",text:"Slide 31: Newton-Raphson (نيوتن–رافسون)"},{depth:2,id:"slide-32-intuition-حدس-link",text:"Slide 32: Intuition (حدس) — link"},{depth:2,id:"slide-33-newton-raphson-root-finder-برنامج-إيجاد-الجذر-بنيوتنرافسون",text:"Slide 33: Newton-Raphson root finder (برنامج إيجاد الجذر بنيوتن–رافسون)"},{depth:2,id:"slide-34-newton-raphson-root-finder-continued-برنامج-إيجاد-الجذر-بنيوتنرافسون-تابع",text:"Slide 34: Newton-Raphson root finder, continued (برنامج إيجاد الجذر بنيوتن–رافسون، تابع)"},{depth:2,id:"slide-35-iterative-algorithms-الخوارزميات-التكرارية",text:"Slide 35: Iterative algorithms (الخوارزميات التكرارية)"},{depth:2,id:"slide-36-summary-الخلاصة",text:"Slide 36: Summary (الخلاصة)"},{depth:2,id:"slides-3741-introduction-to-the-next-lecture-decomposition-and-abstraction-مقدمة-إلى-المحاضرة-التالية-التفكيك-والتجريد",text:"Slides 37–41: Introduction to the next lecture: decomposition and abstraction (مقدّمة إلى المحاضرة التالية، التفكيك والتجريد)"},{depth:3,id:"slide-37-الشريحة-37-decomposition-and-abstraction-التفكيك-والتجريد",text:"Slide 37 (الشريحة 37: decomposition and abstraction (التفكيك والتجريد))"},{depth:3,id:"slide-38-الشريحة-38-learning-to-create-code-تعلم-إنشاء-الشيفرة",text:"Slide 38 (الشريحة 38: learning to create code (تعلّم إنشاء الشيفرة))"},{depth:3,id:"slide-39-decomposition-and-abstraction-الشريحة-39-التفكيك-والتجريد",text:"Slide 39: Decomposition and abstraction (الشريحة 39: التفكيك والتجريد)"},{depth:3,id:"slide-40-decomposition-and-abstraction-الشريحة-40-التفكيك-والتجريد",text:"Slide 40: Decomposition and abstraction (الشريحة 40: التفكيك والتجريد)"},{depth:3,id:"slide-41-decomposition-and-abstraction-الشريحة-41-التفكيك-والتجريد",text:"Slide 41: Decomposition and abstraction (الشريحة 41: التفكيك والتجريد)"},{depth:2,id:"slide-42-big-idea-الفكرة-الكبرى",text:"Slide 42: Big idea (الفكرة الكبرى)"},{depth:2,id:"slide-43-mit-opencourseware-بيانات-النشر",text:"Slide 43: MIT OpenCourseWare (بيانات النشر)"}],i=`<h1><bdi>Bisection search </bdi>(البحث بالتنصيف)</h1>
<h2 id="sources-attribution-and-license-المصادر-والنسبة-والترخيص"><bdi>Sources, attribution and license </bdi>(المصادر والنسبة والترخيص)</h2>
<p>المادة الأصلية: <strong>آنا بيل (Ana Bell)</strong>، <strong>MIT OpenCourseWare (MIT OCW)</strong>، معهد ماساتشوستس للتكنولوجيا، مقرر <strong>6.100L: مقدمة في علوم الحاسوب والبرمجة باستخدام Python</strong>، <strong>خريف 2022 (Fall 2022)</strong>.</p>
<ul>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-6-bisection-search/">صفحة المحاضرة الرسمية</a>.</li>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec06_pdf/">صفحة الشرائح الرسمية</a>.</li>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec06.pdf">ملف الشرائح الأصلي، PDF</a>.</li>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec06_code.py">ملف شيفرة المحاضرة الأصلي</a>.</li>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec06/">تفريغ المحاضرة على OCW</a> (النسخة الإنجليزية الرسمية).</li>
</ul>
<p>هذه ترجمة وتكييف عربي غير رسمي وفق <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">رخصة CC BY-NC-SA 4.0: النسبة–غير التجاري–المشاركة بالمثل</a>، ولا تعني اعتمادًا أو تأييدًا من MIT أو MIT OCW. <a href="https://ocw.mit.edu/terms/">شروط الاستخدام والاستشهاد</a>.</p>
<p><strong>منهج الترجمة:</strong> لكل صفحة في ملف الشرائح عنوان مستقل ورقم مطابق. نُقلت الأشكال المتكرّرة إلى جداول تحافظ على تسلسلها. الشيفرة والشفرة الوهمية (pseudocode) محفوظة بالإنجليزية. لم تُضمَّن صور أو صفحات PDF.</p>
<h2 id="slide-1-bisection-search-البحث-بالتنصيف"><bdi>Slide 1: <strong>Bisection search </bdi>(البحث بالتنصيف)</strong></h2>
<p>(نزّل الشرائح وملفات <code>.py</code> لمتابعة الشرح).</p>
<p>6.100L، المحاضرة 6 — آنا بيل (Ana Bell).</p>
<h2 id="slide-2-last-lecture-المحاضرة-الماضية"><bdi>Slide 2: <strong>Last lecture </bdi>(المحاضرة الماضية)</strong></h2>
<ul>
<li>
<p><strong>floating point numbers (الأعداد العشرية)</strong> تضيف تحديات جديدة:</p>
<ul>
<li>لا يمكن تمثيلها في الذاكرة تمثيلًا تامًّا.</li>
<li>العمليات على الأعداد العشرية تُدخل أخطاءً ضئيلة.</li>
<li>عمليات متعدّدة على الأعداد العشرية تُضخّم الأخطاء.</li>
</ul>
</li>
<li>
<p><strong>guess and check (التحقق والتخمين)</strong> يعدّ <strong>integers (الأعداد الصحيحة)</strong> واحدًا تلو الآخر بوصفه حلًّا للمشكلة.</p>
</li>
<li>
<p><strong>approximation methods (طرق التقريب)</strong> تعدّ باستخدام <strong>float increment (زيادة عشرية)</strong>.</p>
<ul>
<li>لا يمكن التحقق من حلّ ما، لكن يمكن التحقق ممّا إذا كان الحلّ يعطي قيمة ضمن <strong>epsilon (إيبسيلون)</strong>.</li>
</ul>
</li>
</ul>
<h2 id="slide-3-recap-square-root-finding-مراجعة-إيجاد-الجذر-التربيعي"><bdi>Slide 3: <strong>Recap: square root finding </bdi>(مراجعة: إيجاد الجذر التربيعي)</strong></h2>
<ul>
<li>السهم الأزرق هو الـ <strong>guess (التخمين)</strong>.</li>
<li>السهم الأخضر هو <code>guess**2</code>.</li>
</ul>
<p>القيمة <code>x = 54321</code>، ومعها إيبسيلون.</p>
<div class="callout callout--kind">
<p><strong>ملاحظة المترجم:</strong> يبيّن الرسم على خطّ الأعداد موضع التخمين وموضع <code>guess**2</code> بالأسهم، وهما متغيّران يتغيّران مع كلّ خطوة في محاضرة 5. أُعيد هنا ذكر المبدأ فقط لأنّ نصّ PDF المستخرَج لا يحفظ مواضع الأسهم على المحور، ولم يُستدلّ على أرقام لم تُذكر في الملف.</p>
</div>
<h2 id="slide-4-recap-of-the-approximation-method-مراجعة-على-طريقة-التقريب"><bdi>Slide 4: <strong>Recap of the approximation method </bdi>(مراجعة على طريقة التقريب)</strong></h2>
<pre><code class="language-python">x = <span class="hljs-number">54321</span>
epsilon = <span class="hljs-number">0.01</span>
num_guesses = <span class="hljs-number">0</span>
guess = <span class="hljs-number">0.0</span>
increment = <span class="hljs-number">0.0001</span>
<span class="hljs-keyword">while</span> <span class="hljs-built_in">abs</span>(guess**<span class="hljs-number">2</span> - x) &gt;= epsilon <span class="hljs-keyword">and</span> guess**<span class="hljs-number">2</span> &lt;= x:
    guess += increment
    num_guesses += <span class="hljs-number">1</span>
<span class="hljs-built_in">print</span>(<span class="hljs-string">&#x27;num_guesses =&#x27;</span>, num_guesses)
<span class="hljs-keyword">if</span> <span class="hljs-built_in">abs</span>(guess**<span class="hljs-number">2</span> - x) &gt;= epsilon:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&#x27;Failed on square root of&#x27;</span>, x)
<span class="hljs-keyword">else</span>:
    <span class="hljs-built_in">print</span>(guess, <span class="hljs-string">&#x27;is close to square root of&#x27;</span>, x)
</code></pre>
<h2 id="slide-5-bisection-search-البحث-بالتنصيف"><bdi>Slide 5: <strong>Bisection search </bdi>(البحث بالتنصيف)</strong></h2>
<p>شريحة عنوان.</p>
<h2 id="slide-6-chance-to-win-big-bucks-فرصة-لربح-مبلغ-كبير"><bdi>Slide 6: <strong>Chance to win big bucks </bdi>(فرصة لربح مبلغ كبير)</strong></h2>
<ul>
<li>لنفرض أنّني ألصقت ورقةً من مئة دولار في صفحة معيّنة من كتاب مدرسي طوله 448 صفحة.</li>
<li>إن استطعت تخمين الصفحة في 8 محاولات أو أقلّ حصلتَ على مبلغ كبير.</li>
<li>وإن أخفقتَ حصلتَ على تقدير راسب (F).</li>
<li>هل ترغب في اللعب؟</li>
<li>والآن لنفرض أنّني في كلّ محاولة أخبرك إن كنتَ مصيبًا، أم أنها أقلّ من المطلوب، أم أعلى من المطلوب.</li>
<li>هل ترغب في اللعب في هذه الحالة؟</li>
</ul>
<h2 id="slide-7-bisection-search-continued-البحث-بالتنصيف-تابع"><bdi>Slide 7: <strong>Bisection search, continued </bdi>(البحث بالتنصيف، تابع)</strong></h2>
<ul>
<li>
<p>يصلح لتطبيقه على المسائل التي تكون فيها إجاباتها الممكنة ذات ترتيب متأصّل (<strong>inherent order</strong>).</p>
</li>
<li>
<p>لنفرض أنّنا نعرف الإجابة تقع داخل <strong>interval (مجال)</strong> ما.</p>
<ul>
<li>خمّن الـ <strong>midpoint (نقطة المنتصف)</strong> في هذا المجال.</li>
<li>إن لم تكن الإجابة، فافحص: هل الإجابة أكبر أم أصغر من نقطة المنتصف؟</li>
<li>غيّر المجال.</li>
<li>كرّر.</li>
</ul>
</li>
<li>
<p>يقسم هذا العملية مجموعة الأشياء المطلوب فحصها إلى نصفها في كلّ مرحلة.</p>
</li>
<li>
<p><strong>exhaustive search (البحث الشامل)</strong> يقلّصها من N إلى N-1 في كلّ خطوة.</p>
</li>
<li>
<p>الـ bisection search يقلّصها من N إلى N/2.</p>
</li>
</ul>
<h2 id="slide-8-logarithmic-growth-is-better-النمو-اللوغاريتمي-أفضل"><bdi>Slide 8: <strong>Logarithmic growth is better </bdi>(النموّ اللوغاريتمي أفضل)</strong></h2>
<ul>
<li>
<p>يقسم هذا العملية مجموعة الأشياء المطلوب فحصها إلى نصفها في كلّ مرحلة.</p>
</li>
<li>
<p>هذه هي الخاصية المميِّزة للنموّ اللوغاريتمي.</p>
</li>
<li>
<p>مقارنة بين <strong>algorithms (خوارزميتين)</strong>: guess and check مقابل bisection search.</p>
<ul>
<li>الفحص واحدًا تلو الآخر بشكل تكراري خطّي (<strong>linear</strong>) في عدد التخمينات الممكنة.</li>
<li>الفحص بتخمين نقطة المنتصف لوغاريتمي (<strong>logarithmic</strong>) في عدد التخمينات الممكنة.</li>
<li>الخوارزمية اللوغاريتميّة أكثر كفاءة بكثير.</li>
</ul>
</li>
</ul>
<h2 id="slide-9-an-analogy-تشبيه"><bdi>Slide 9: <strong>An analogy </bdi>(تشبيه)</strong></h2>
<ul>
<li>لنفرض أنّنا أجبرناك على الجلوس في الصفّ مرتّبين أبجديًّا، من الزاوية الأمامية اليسرى إلى الزاوية الخلفية اليمنى.</li>
<li>للعثور على طالب بعينه، أستطيع أن أسأل الشخص الموجود في منتصف القاعة عن اسمه.</li>
<li>وبناءً على الإجابة، أستطيع أن أستبعد النصف الخلفي أو النصف الأمامي من القاعة كلها.</li>
<li>وأكرر هذه العملية حتى أعثر على الشخص الذي أبحث عنه.</li>
</ul>
<h2 id="slide-10-bisection-search-for-square-root-البحث-بالتنصيف-للجذر-التربيعي"><bdi>Slide 10: <strong>Bisection search for square root </bdi>(البحث بالتنصيف للجذر التربيعي)</strong></h2>
<ul>
<li>لنفرض أنّنا نعرف أنّ الإجابة تقع بين 0 و x.</li>
<li>بدلًا من تجريب الأشياء واحدًا تلو الآخر بدءًا من الصفر، لننتقل بدلًا من ذلك إلى اختيار رقم من منتصف هذا المجال.</li>
</ul>
<p>على خطّ الأعداد: من 0 إلى x، وعند g نقطة مختارة.</p>
<ul>
<li>إن كنّا محظوظين تكون هذه الإجابة قريبة كفاية.</li>
</ul>
<h2 id="slide-11-bisection-search-for-square-root-continued-البحث-بالتنصيف-للجذر-التربيعي-تابع"><bdi>Slide 11: <strong>Bisection search for square root, continued </bdi>(البحث بالتنصيف للجذر التربيعي، تابع)</strong></h2>
<ul>
<li>إن لم تكن قريبة كفاية: هل التخمين <code>g</code> كبيرٌ أم صغير؟</li>
<li>إن كان <code>g**2 &gt; x</code> نعرف أنّ <code>g</code> كبير؛ إذن نبحث الآن في المجال الأصغر.</li>
</ul>
<p>على خطّ الأعداد: من 0 إلى x، وعند <code>g</code> و <code>new g</code> نقطتان متتاليتان.</p>
<h2 id="slide-12-bisection-search-for-square-root-continued-البحث-بالتنصيف-للجذر-التربيعي-تابع"><bdi>Slide 12: <strong>Bisection search for square root, continued </bdi>(البحث بالتنصيف للجذر التربيعي، تابع)</strong></h2>
<ul>
<li>وإن كان هذا <code>g</code> الجديد مثلًا بحيث <code>g**2 &lt; x</code>، نعرف أنه صغير؛ إذن نبحث الآن في المجال الأكبر.</li>
</ul>
<p>على خطّ الأعداد: من 0 إلى x، وعند <code>g</code> و <code>new g</code> و <code>next g</code>.</p>
<ul>
<li>في كلّ مرحلة نُقلّص مجال القيم التي نبحث فيها إلى النصف.</li>
</ul>
<h2 id="slide-13-bisection-search-for-square-root-continued-البحث-بالتنصيف-للجذر-التربيعي-تابع"><bdi>Slide 13: <strong>Bisection search for square root, continued </bdi>(البحث بالتنصيف للجذر التربيعي، تابع)</strong></h2>
<ul>
<li>وإن كان هذا <code>g</code> التالي مثلًا بحيث <code>g**2 &lt; x</code>، نعرف أنه صغير؛ إذن نبحث الآن في المجال الأكبر.</li>
</ul>
<p>على خطّ الأعداد: من 0 إلى x، وعند <code>g</code> و <code>next g</code> و <code>latest g</code>.</p>
<ul>
<li>في كلّ مرحلة نُقلّص مجال القيم التي نبحث فيها إلى النصف.</li>
</ul>
<h2 id="slide-14-big-idea-الفكرة-الكبرى"><bdi>Slide 14: <strong>Big idea </bdi>(الفكرة الكبرى)</strong></h2>
<p>البحث بالتنصيف (bisection search) يستفيد من خصائص المسألة:</p>
<ol>
<li><strong>search space (فضاء البحث)</strong> له ترتيب.</li>
<li>يمكننا أن نعرف إن كان التخمين أقلّ من اللازم أو أعلى من اللازم.</li>
</ol>
<h2 id="slide-15-you-try-it-جرب-بنفسك"><bdi>Slide 15: <strong>You try it! </bdi>(جرّب بنفسك!)</strong></h2>
<ul>
<li>أنت تخمّن رمز دخول من 4 أرقام. كلّ ما يخبرك به الهاتف هو: هل تخمينك صحيح أم لا. هل تستطيع استخدام البحث بالتنصيف لتخمّن الرمز بسرعة وبالصحّة؟</li>
</ul>
<p><strong>ملاحظة المترجم:</strong> السؤال يمثّل حالة لا يصلح فيها البحث بالتنصيف، لأنّ لوحة المفاتيح لا تقدّم ترتيبًا أو تغذية راجعة «أعلى/أدنى» — وهذا هو المقصود من التمرين.</p>
<h2 id="slide-16-you-try-it-continued-جرب-بنفسك-تابع"><bdi>Slide 16: <strong>You try it!, continued </bdi>(جرّب بنفسك!، تابع)</strong></h2>
<ul>
<li>أنت تلعب لعبة تخمين قاسية جدًا: أن تخمّن رقمًا <strong>تمامًا</strong>. صديقٌ في ذهنه رقم عشري بين 0 و 10 (بدقّة غير محدودة). التغذية الراجعة على تخمينك هي: صحيح، أم أعلى، أم أدنى. هل تستطيع استخدام البحث بالتنصيف لتخمّن الرقم بسرعة وبالصحّة؟</li>
</ul>
<h2 id="slide-17-slow-square-root-using-approximation-methods-الجذر-التربيعي-البطيء-بطرق-التقريب"><bdi>Slide 17: <strong>Slow square root using approximation methods </bdi>(الجذر التربيعي البطيء بطرق التقريب)</strong></h2>
<pre><code class="language-python">x = <span class="hljs-number">54321</span>
epsilon = <span class="hljs-number">0.01</span>
num_guesses = <span class="hljs-number">0</span>
guess = <span class="hljs-number">0.0</span>
increment = <span class="hljs-number">0.00001</span>
<span class="hljs-keyword">while</span> <span class="hljs-built_in">abs</span>(guess**<span class="hljs-number">2</span> - x) &gt;= epsilon <span class="hljs-keyword">and</span> guess**<span class="hljs-number">2</span> &lt;= x:
    guess += increment
    num_guesses += <span class="hljs-number">1</span>
<span class="hljs-built_in">print</span>(<span class="hljs-string">&#x27;num_guesses =&#x27;</span>, num_guesses)
<span class="hljs-keyword">if</span> <span class="hljs-built_in">abs</span>(guess**<span class="hljs-number">2</span> - x) &gt;= epsilon:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&#x27;Failed on square root of&#x27;</span>, x)
<span class="hljs-keyword">else</span>:
    <span class="hljs-built_in">print</span>(guess, <span class="hljs-string">&#x27;is close to square root of&#x27;</span>, x)
</code></pre>
<h2 id="slide-18-fast-square-root-الجذر-التربيعي-السريع"><bdi>Slide 18: <strong>Fast square root </bdi>(الجذر التربيعي السريع)</strong></h2>
<pre><code class="language-python">x = <span class="hljs-number">54321</span>
epsilon = <span class="hljs-number">0.01</span>
num_guesses = <span class="hljs-number">0</span>

<span class="hljs-keyword">while</span> <span class="hljs-built_in">abs</span>(guess**<span class="hljs-number">2</span> - x) &gt;= epsilon:

    num_guesses += <span class="hljs-number">1</span>
<span class="hljs-built_in">print</span>(<span class="hljs-string">&#x27;num_guesses =&#x27;</span>, num_guesses)
<span class="hljs-built_in">print</span>(guess, <span class="hljs-string">&#x27;is close to square root of&#x27;</span>, x)
</code></pre>
<h2 id="slide-19-fast-square-root-continued-الجذر-التربيعي-السريع-تابع"><bdi>Slide 19: <strong>Fast square root, continued </bdi>(الجذر التربيعي السريع، تابع)</strong></h2>
<pre><code class="language-python">x = <span class="hljs-number">54321</span>
epsilon = <span class="hljs-number">0.01</span>
num_guesses = <span class="hljs-number">0</span>
low = <span class="hljs-number">0</span>
high = x
guess = (high + low)/<span class="hljs-number">2.0</span>
<span class="hljs-keyword">while</span> <span class="hljs-built_in">abs</span>(guess**<span class="hljs-number">2</span> - x) &gt;= epsilon:

    num_guesses += <span class="hljs-number">1</span>
<span class="hljs-built_in">print</span>(<span class="hljs-string">&#x27;num_guesses =&#x27;</span>, num_guesses)
<span class="hljs-built_in">print</span>(guess, <span class="hljs-string">&#x27;is close to square root of&#x27;</span>, x)
</code></pre>
<h2 id="slide-20-fast-square-root-continued-الجذر-التربيعي-السريع-تابع"><bdi>Slide 20: <strong>Fast square root, continued </bdi>(الجذر التربيعي السريع، تابع)</strong></h2>
<pre><code class="language-python">x = <span class="hljs-number">54321</span>
epsilon = <span class="hljs-number">0.01</span>
num_guesses = <span class="hljs-number">0</span>
low = <span class="hljs-number">0</span>
high = x
guess = (high + low)/<span class="hljs-number">2.0</span>
<span class="hljs-keyword">while</span> <span class="hljs-built_in">abs</span>(guess**<span class="hljs-number">2</span> - x) &gt;= epsilon:
    <span class="hljs-keyword">if</span> guess**<span class="hljs-number">2</span> &lt; x :
    <span class="hljs-keyword">else</span>:
    num_guesses += <span class="hljs-number">1</span>
<span class="hljs-built_in">print</span>(<span class="hljs-string">&#x27;num_guesses =&#x27;</span>, num_guesses)
<span class="hljs-built_in">print</span>(guess, <span class="hljs-string">&#x27;is close to square root of&#x27;</span>, x)
</code></pre>
<h2 id="slide-21-fast-square-root-continued-الجذر-التربيعي-السريع-تابع"><bdi>Slide 21: <strong>Fast square root, continued </bdi>(الجذر التربيعي السريع، تابع)</strong></h2>
<pre><code class="language-python">x = <span class="hljs-number">54321</span>
epsilon = <span class="hljs-number">0.01</span>
num_guesses = <span class="hljs-number">0</span>
low = <span class="hljs-number">0</span>
high = x
guess = (high + low)/<span class="hljs-number">2.0</span>
<span class="hljs-keyword">while</span> <span class="hljs-built_in">abs</span>(guess**<span class="hljs-number">2</span> - x) &gt;= epsilon:
    <span class="hljs-keyword">if</span> guess**<span class="hljs-number">2</span> &lt; x :
        low = guess
    <span class="hljs-keyword">else</span>:
    num_guesses += <span class="hljs-number">1</span>
<span class="hljs-built_in">print</span>(<span class="hljs-string">&#x27;num_guesses =&#x27;</span>, num_guesses)
<span class="hljs-built_in">print</span>(guess, <span class="hljs-string">&#x27;is close to square root of&#x27;</span>, x)
</code></pre>
<h2 id="slide-22-fast-square-root-continued-الجذر-التربيعي-السريع-تابع"><bdi>Slide 22: <strong>Fast square root, continued </bdi>(الجذر التربيعي السريع، تابع)</strong></h2>
<pre><code class="language-python">x = <span class="hljs-number">54321</span>
epsilon = <span class="hljs-number">0.01</span>
num_guesses = <span class="hljs-number">0</span>
low = <span class="hljs-number">0</span>
high = x
guess = (high + low)/<span class="hljs-number">2.0</span>
<span class="hljs-keyword">while</span> <span class="hljs-built_in">abs</span>(guess**<span class="hljs-number">2</span> - x) &gt;= epsilon:
    <span class="hljs-keyword">if</span> guess**<span class="hljs-number">2</span> &lt; x :
        low = guess
    <span class="hljs-keyword">else</span>:
        high = guess
    num_guesses += <span class="hljs-number">1</span>
<span class="hljs-built_in">print</span>(<span class="hljs-string">&#x27;num_guesses =&#x27;</span>, num_guesses)
<span class="hljs-built_in">print</span>(guess, <span class="hljs-string">&#x27;is close to square root of&#x27;</span>, x)
</code></pre>
<h2 id="slide-23-fast-square-root-continued-الجذر-التربيعي-السريع-تابع"><bdi>Slide 23: <strong>Fast square root, continued </bdi>(الجذر التربيعي السريع، تابع)</strong></h2>
<p>(رابط Python Tutor لمتابعة تنفيذ الشيفرة خطوة بخطوة).</p>
<pre><code class="language-python">x = <span class="hljs-number">54321</span>
epsilon = <span class="hljs-number">0.01</span>
num_guesses = <span class="hljs-number">0</span>
low = <span class="hljs-number">0</span>
high = x
guess = (high + low)/<span class="hljs-number">2.0</span>
<span class="hljs-keyword">while</span> <span class="hljs-built_in">abs</span>(guess**<span class="hljs-number">2</span> - x) &gt;= epsilon:
    <span class="hljs-keyword">if</span> guess**<span class="hljs-number">2</span> &lt; x :
        low = guess
    <span class="hljs-keyword">else</span>:
        high = guess
    guess = (high + low)/<span class="hljs-number">2.0</span>
    num_guesses += <span class="hljs-number">1</span>
<span class="hljs-built_in">print</span>(<span class="hljs-string">&#x27;num_guesses =&#x27;</span>, num_guesses)
<span class="hljs-built_in">print</span>(guess, <span class="hljs-string">&#x27;is close to square root of&#x27;</span>, x)
</code></pre>
<h2 id="slide-24-logarithmic-growth-is-better-النمو-اللوغاريتمي-أفضل"><bdi>Slide 24: <strong>Logarithmic growth is better </bdi>(النموّ اللوغاريتمي أفضل)</strong></h2>
<ul>
<li><strong>brute force search (البحث بالقوة الغاشمة)</strong> عن جذر 54321 استغرق أكثر من 23 مليون تخمين (23M).</li>
<li>بالـ bisection search انخفض العدد إلى 30 تخمينًا فقط!</li>
<li>سنقضي وقتًا أطول في هذا لاحقًا، لكننا نقول إنّ طريقة الـ brute force search <strong>خطّية</strong> في حجم المسألة، لأنّ عدد الخطوات ينمو خطّيًّا كلّما زاد حجم المسألة.</li>
<li>الـ bisection search <strong>لوغاريتمي</strong> في حجم المسألة، لأنّ عدد الخطوات ينمو لوغاريتميًا مع حجم المسألة.</li>
</ul>
<table>
<thead>
<tr>
<th>فضاء البحث</th>
<th>التخمين</th>
</tr>
</thead>
<tbody>
<tr>
<td>التخمين الأوّل</td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>N</mi><mi mathvariant="normal">/</mi><mn>2</mn></mrow><annotation encoding="application/x-tex">N/2</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.109em;">N</span><span class="mord">/2</span></span></span></span></td>
</tr>
<tr>
<td>التخمين الثاني</td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>N</mi><mi mathvariant="normal">/</mi><mn>4</mn></mrow><annotation encoding="application/x-tex">N/4</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.109em;">N</span><span class="mord">/4</span></span></span></span></td>
</tr>
<tr>
<td>التخمين <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>k</mi></mrow><annotation encoding="application/x-tex">k</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6944em;"></span><span class="mord mathnormal" style="margin-right:0.0315em;">k</span></span></span></span>-th</td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>N</mi><mi mathvariant="normal">/</mi><msup><mn>2</mn><mi>k</mi></msup></mrow><annotation encoding="application/x-tex">N/2^k</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.0991em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.109em;">N</span><span class="mord">/</span><span class="mord"><span class="mord">2</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8491em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight" style="margin-right:0.0315em;">k</span></span></span></span></span></span></span></span></span></span></span></td>
</tr>
</tbody>
</table>
<ul>
<li>التخمين يتقارب في رتبة <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>2</mn></msub><mi>N</mi></mrow><annotation encoding="application/x-tex">\\log_2 N</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.9386em;vertical-align:-0.2441em;"></span><span class="mop"><span class="mop">lo<span style="margin-right:0.0139em;">g</span></span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.207em;"><span style="top:-2.4559em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.2441em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord mathnormal" style="margin-right:0.109em;">N</span></span></span></span> خطوة.</li>
</ul>
<h2 id="slide-25-why-لماذا"><bdi>Slide 25: <strong>Why? </bdi>(لماذا؟)</strong></h2>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>N</mi><mi mathvariant="normal">/</mi><msup><mn>2</mn><mi>k</mi></msup><mo>=</mo><mn>1</mn></mrow><annotation encoding="application/x-tex">N/2^k = 1</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.1491em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.109em;">N</span><span class="mord">/</span><span class="mord"><span class="mord">2</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8991em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight" style="margin-right:0.0315em;">k</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">1</span></span></span></span></span>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>N</mi><mo>=</mo><msup><mn>2</mn><mi>k</mi></msup></mrow><annotation encoding="application/x-tex">N = 2^k</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6833em;"></span><span class="mord mathnormal" style="margin-right:0.109em;">N</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8991em;"></span><span class="mord"><span class="mord">2</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8991em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight" style="margin-right:0.0315em;">k</span></span></span></span></span></span></span></span></span></span></span></span>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>k</mi><mo>=</mo><mi>log</mi><mo>⁡</mo><mo stretchy="false">(</mo><mi>N</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">k = \\log(N)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6944em;"></span><span class="mord mathnormal" style="margin-right:0.0315em;">k</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mop">lo<span style="margin-right:0.0139em;">g</span></span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.109em;">N</span><span class="mclose">)</span></span></span></span></span>
<ul>
<li>نصل إلى <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>N</mi><mi mathvariant="normal">/</mi><msup><mn>2</mn><mi>k</mi></msup><mo>=</mo><mn>1</mn></mrow><annotation encoding="application/x-tex">N/2^k = 1</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.0991em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.109em;">N</span><span class="mord">/</span><span class="mord"><span class="mord">2</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8491em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight" style="margin-right:0.0315em;">k</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">1</span></span></span></span>، أي بعد <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>k</mi></mrow><annotation encoding="application/x-tex">k</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6944em;"></span><span class="mord mathnormal" style="margin-right:0.0315em;">k</span></span></span></span> تخمينات يكون متبقٍّ تخمين واحد فقط لفحصه.</li>
<li>هذا يخبرنا بـ <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>N</mi></mrow><annotation encoding="application/x-tex">N</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6833em;"></span><span class="mord mathnormal" style="margin-right:0.109em;">N</span></span></span></span> بدلالة <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>k</mi></mrow><annotation encoding="application/x-tex">k</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6944em;"></span><span class="mord mathnormal" style="margin-right:0.0315em;">k</span></span></span></span>.</li>
<li>نحلّ المعادلة لإيجاد <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>k</mi></mrow><annotation encoding="application/x-tex">k</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6944em;"></span><span class="mord mathnormal" style="margin-right:0.0315em;">k</span></span></span></span>.</li>
<li>هذا يخبرنا بـ <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>k</mi></mrow><annotation encoding="application/x-tex">k</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6944em;"></span><span class="mord mathnormal" style="margin-right:0.0315em;">k</span></span></span></span> بدلالة <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>N</mi></mrow><annotation encoding="application/x-tex">N</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6833em;"></span><span class="mord mathnormal" style="margin-right:0.109em;">N</span></span></span></span>.</li>
<li>إذن: يستغرق الأمر <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>k</mi></mrow><annotation encoding="application/x-tex">k</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6944em;"></span><span class="mord mathnormal" style="margin-right:0.0315em;">k</span></span></span></span> خطوة عند استخدام البحث بالتنصيف.</li>
<li>أي: يستغرق الأمر <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>log</mi><mo>⁡</mo><mo stretchy="false">(</mo><mi>N</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\log(N)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mop">lo<span style="margin-right:0.0139em;">g</span></span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.109em;">N</span><span class="mclose">)</span></span></span></span> خطوة عند استخدام البحث بالتنصيف.</li>
</ul>
<h2 id="slide-26-does-it-always-work-هل-ينجح-هذا-دائما"><bdi>Slide 26: <strong>Does it always work? </bdi>(هل ينجح هذا دائمًا؟)</strong></h2>
<ul>
<li>جرّب تشغيل الشيفرة عند قيمة <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>x</mi></mrow><annotation encoding="application/x-tex">x</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">x</span></span></span></span> بحيث <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>0</mn><mo>&lt;</mo><mi>x</mi><mo>&lt;</mo><mn>1</mn></mrow><annotation encoding="application/x-tex">0 &lt; x &lt; 1</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6835em;vertical-align:-0.0391em;"></span><span class="mord">0</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">&lt;</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.5782em;vertical-align:-0.0391em;"></span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">&lt;</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">1</span></span></span></span>.</li>
<li>إن كان <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>x</mi><mo>&lt;</mo><mn>1</mn></mrow><annotation encoding="application/x-tex">x &lt; 1</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.5782em;vertical-align:-0.0391em;"></span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">&lt;</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">1</span></span></span></span> فنحن نبحث من 0 إلى x.</li>
<li>لكنّنا نعرف أنّ الجذر التربيعي أكبر من x وأصغر من 1.</li>
<li>عدّل الشيفرة لتختار فضاء البحث حسب قيمة x.</li>
</ul>
<h2 id="slide-27-you-try-it-bisection-search-for-square-root-with-0-lt-x-lt-1-جرب-بنفسك-البحث-بالتنصيف-للجذر-التربيعي-عندما-0-lt-x-lt-1"><bdi>Slide 27: <strong>You try it: bisection search for square root with 0 &lt; x &lt; 1 </bdi>(جرّب بنفسك: البحث بالتنصيف للجذر التربيعي عندما 0 &lt; x &lt; 1)</strong></h2>
<pre><code class="language-python">x = <span class="hljs-number">0.5</span>
epsilon = <span class="hljs-number">0.01</span>

guess = (high + low)/<span class="hljs-number">2</span>
<span class="hljs-keyword">while</span> <span class="hljs-built_in">abs</span>(guess**<span class="hljs-number">2</span> - x) &gt;= epsilon:
    <span class="hljs-keyword">if</span> guess**<span class="hljs-number">2</span> &lt; x:
        low = guess
    <span class="hljs-keyword">else</span>:
        high = guess
    guess = (high + low)/<span class="hljs-number">2.0</span>
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&#x27;<span class="hljs-subst">{<span class="hljs-built_in">str</span>(guess)}</span> is close  to square root of <span class="hljs-subst">{<span class="hljs-built_in">str</span>(x)}</span>&#x27;</span>)
</code></pre>
<h2 id="slide-28-bisection-search-for-square-root-for-all-x-values-البحث-بالتنصيف-للجذر-التربيعي-لكل-قيم-x"><bdi>Slide 28: <strong>Bisection search for square root for all x values </bdi>(البحث بالتنصيف للجذر التربيعي لكل قيم x)</strong></h2>
<pre><code class="language-python">x = <span class="hljs-number">0.5</span>
epsilon = <span class="hljs-number">0.01</span>
<span class="hljs-keyword">if</span> x &gt;= <span class="hljs-number">1</span>:
    low = <span class="hljs-number">1.0</span>
    high = x
<span class="hljs-keyword">else</span>:
    low = x
    high = <span class="hljs-number">1.0</span>
guess = (high + low)/<span class="hljs-number">2</span>
<span class="hljs-keyword">while</span> <span class="hljs-built_in">abs</span>(guess**<span class="hljs-number">2</span> - x) &gt;= epsilon:
    <span class="hljs-keyword">if</span> guess**<span class="hljs-number">2</span> &lt; x:
        low = guess
    <span class="hljs-keyword">else</span>:
        high = guess
    guess = (high + low)/<span class="hljs-number">2.0</span>
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&#x27;<span class="hljs-subst">{<span class="hljs-built_in">str</span>(guess)}</span> is close  to square root of <span class="hljs-subst">{<span class="hljs-built_in">str</span>(x)}</span>&#x27;</span>)
</code></pre>
<h2 id="slide-29-some-observations-بعض-الملاحظات"><bdi>Slide 29: <strong>Some observations </bdi>(بعض الملاحظات)</strong></h2>
<ul>
<li>البحث بالتنصيف يخفض زمن الحساب بشكل جذري — التميّز في اختيار طريقة توليد التخمينات مهم.</li>
<li>فضاء البحث يصغر بسرعة في البداية ثم ببطء (بالمقياس المطلق، لكن ليس كنسبة من فضاء البحث).</li>
<li>ينجح في المسائل التي تملك خاصية <strong>ordering (الترتيب)</strong>.</li>
</ul>
<h2 id="slide-30-you-try-it-جرب-بنفسك"><bdi>Slide 30: <strong>You try it! </bdi>(جرّب بنفسك!)</strong></h2>
<ul>
<li>اكتب شيفرة تنفّذ البحث بالتنصيف لتجد الجذر التكعيبي لمكعّبات موجبة ضمن الـ epsilon معيّن. ابدأ بـ:</li>
</ul>
<pre><code class="language-python">cube = <span class="hljs-number">27</span>
epsilon = <span class="hljs-number">0.01</span>
low = <span class="hljs-number">0</span>
high = cube
</code></pre>
<h2 id="slide-31-newton-raphson-نيوتنرافسون"><bdi>Slide 31: <strong>Newton-Raphson </bdi>(نيوتن–رافسون)</strong></h2>
<ul>
<li><strong>algorithm (خوارزمية)</strong> تقريبية عامّة لإيجاد جذور <strong>polynomial (كثير الحدود)</strong> في متغيّر واحد:</li>
</ul>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>p</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo>=</mo><msub><mi>a</mi><mi>n</mi></msub><msup><mi>x</mi><mi>n</mi></msup><mo>+</mo><msub><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub><msup><mi>x</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msup><mo>+</mo><mo>⋯</mo><mo>+</mo><msub><mi>a</mi><mn>1</mn></msub><mi>x</mi><mo>+</mo><msub><mi>a</mi><mn>0</mn></msub></mrow><annotation encoding="application/x-tex">p(x) = a_n x^n + a_{n-1}x^{n-1} + \\dots + a_1 x + a_0</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal">p</span><span class="mopen">(</span><span class="mord mathnormal">x</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8644em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal">a</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.1514em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight">n</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.7144em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight">n</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.0724em;vertical-align:-0.2083em;"></span><span class="mord"><span class="mord mathnormal">a</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">n</span><span class="mbin mtight">−</span><span class="mord mtight">1</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.2083em;"><span></span></span></span></span></span></span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">n</span><span class="mbin mtight">−</span><span class="mord mtight">1</span></span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6667em;vertical-align:-0.0833em;"></span><span class="minner">⋯</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7333em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal">a</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">1</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.5806em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal">a</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">0</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span></span>
<ul>
<li>أثبت نيوتن ورافسون أنّه إذا كان <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>g</mi></mrow><annotation encoding="application/x-tex">g</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.625em;vertical-align:-0.1944em;"></span><span class="mord mathnormal" style="margin-right:0.0359em;">g</span></span></span></span> تقريبًا للجذر، فإنّ</li>
</ul>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>g</mi><mo>−</mo><mfrac><mrow><mi>p</mi><mo stretchy="false">(</mo><mi>g</mi><mo stretchy="false">)</mo></mrow><mrow><msup><mi>p</mi><mo mathvariant="normal" lspace="0em" rspace="0em">′</mo></msup><mo stretchy="false">(</mo><mi>g</mi><mo stretchy="false">)</mo></mrow></mfrac></mrow><annotation encoding="application/x-tex">g - \\frac{p(g)}{p&#x27;(g)}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7778em;vertical-align:-0.1944em;"></span><span class="mord mathnormal" style="margin-right:0.0359em;">g</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.363em;vertical-align:-0.936em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.427em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal">p</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6779em;"><span style="top:-2.989em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">′</span></span></span></span></span></span></span></span></span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0359em;">g</span><span class="mclose">)</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">p</span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0359em;">g</span><span class="mclose">)</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.936em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span>
<p>تقريبٌ أفضل؛ حيث <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mi>p</mi><mo mathvariant="normal" lspace="0em" rspace="0em">′</mo></msup></mrow><annotation encoding="application/x-tex">p&#x27;</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.9463em;vertical-align:-0.1944em;"></span><span class="mord"><span class="mord mathnormal">p</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.7519em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">′</span></span></span></span></span></span></span></span></span></span></span></span> هو مشتقّة <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>p</mi></mrow><annotation encoding="application/x-tex">p</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.625em;vertical-align:-0.1944em;"></span><span class="mord mathnormal">p</span></span></span></span>.</p>
<ul>
<li>جرّب أن تستخدم هذه الفكرة لإيجاد الجذر التربيعي لـ x.</li>
<li>نريد أن نجد <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>r</mi></mrow><annotation encoding="application/x-tex">r</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">r</span></span></span></span> بحيث <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>p</mi><mo stretchy="false">(</mo><mi>r</mi><mo stretchy="false">)</mo><mo>=</mo><mn>0</mn></mrow><annotation encoding="application/x-tex">p(r) = 0</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal">p</span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0278em;">r</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">0</span></span></span></span>.</li>
<li>مثلًا: لإيجاد الجذر التربيعي لـ 24، نجد جذر <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>p</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo>=</mo><msup><mi>x</mi><mn>2</mn></msup><mo>−</mo><mn>24</mn></mrow><annotation encoding="application/x-tex">p(x) = x^2 - 24</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal">p</span><span class="mopen">(</span><span class="mord mathnormal">x</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8974em;vertical-align:-0.0833em;"></span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">24</span></span></span></span>.</li>
</ul>
<h2 id="slide-32-intuition-حدس-link"><bdi>Slide 32: <strong>Intuition </bdi>(حدس) — link</strong></h2>
<p>شريحة تحوي رابطًا ومشاهد متحرّكة لشرح الفكرة بصريًا.</p>
<h2 id="slide-33-newton-raphson-root-finder-برنامج-إيجاد-الجذر-بنيوتنرافسون"><bdi>Slide 33: <strong>Newton-Raphson root finder </bdi>(برنامج إيجاد الجذر بنيوتن–رافسون)</strong></h2>
<ul>
<li>حالة بسيطة لكثير الحدود: <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mi>x</mi><mn>2</mn></msup><mo>−</mo><mi>k</mi></mrow><annotation encoding="application/x-tex">x^2 - k</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8974em;vertical-align:-0.0833em;"></span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6944em;"></span><span class="mord mathnormal" style="margin-right:0.0315em;">k</span></span></span></span></li>
<li>المشتقّة الأولى: <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>2</mn><mi>x</mi></mrow><annotation encoding="application/x-tex">2x</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">2</span><span class="mord mathnormal">x</span></span></span></span></li>
<li>تقول طريقة نيوتن–رافسون: إن كان لدينا تخمين <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>g</mi></mrow><annotation encoding="application/x-tex">g</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.625em;vertical-align:-0.1944em;"></span><span class="mord mathnormal" style="margin-right:0.0359em;">g</span></span></span></span> لجذر <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>k</mi></mrow><annotation encoding="application/x-tex">k</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6944em;"></span><span class="mord mathnormal" style="margin-right:0.0315em;">k</span></span></span></span>، فإنّ تخمينًا أفضل هو:</li>
</ul>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>g</mi><mo>−</mo><mfrac><mrow><msup><mi>g</mi><mn>2</mn></msup><mo>−</mo><mi>k</mi></mrow><mrow><mn>2</mn><mi>g</mi></mrow></mfrac></mrow><annotation encoding="application/x-tex">g - \\frac{g^2 - k}{2g}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7778em;vertical-align:-0.1944em;"></span><span class="mord mathnormal" style="margin-right:0.0359em;">g</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.3715em;vertical-align:-0.8804em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.4911em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">2</span><span class="mord mathnormal" style="margin-right:0.0359em;">g</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal" style="margin-right:0.0359em;">g</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord mathnormal" style="margin-right:0.0315em;">k</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.8804em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span>
<ul>
<li>وهذا يجد في النهاية تقريبًا للجذر التربيعي لـ <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>k</mi></mrow><annotation encoding="application/x-tex">k</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6944em;"></span><span class="mord mathnormal" style="margin-right:0.0315em;">k</span></span></span></span>!</li>
</ul>
<h2 id="slide-34-newton-raphson-root-finder-continued-برنامج-إيجاد-الجذر-بنيوتنرافسون-تابع"><bdi>Slide 34: <strong>Newton-Raphson root finder, continued </bdi>(برنامج إيجاد الجذر بنيوتن–رافسون، تابع)</strong></h2>
<ul>
<li>طريقة أخرى لتوليد تخمينات يمكننا فحصها؛ وهي <strong>كفؤة جدًّا</strong>.</li>
</ul>
<pre><code class="language-python">epsilon = <span class="hljs-number">0.01</span>
k = <span class="hljs-number">24.0</span>
guess = k/<span class="hljs-number">2.0</span>
num_guesses = <span class="hljs-number">0</span>
<span class="hljs-keyword">while</span> <span class="hljs-built_in">abs</span>(guess*guess - k) &gt;= epsilon:
    num_guesses += <span class="hljs-number">1</span>
    guess = guess - (((guess**<span class="hljs-number">2</span>) - k)/(<span class="hljs-number">2</span>*guess))
<span class="hljs-built_in">print</span>(<span class="hljs-string">&#x27;num_guesses = &#x27;</span> + <span class="hljs-built_in">str</span>(num_guesses))
<span class="hljs-built_in">print</span>(<span class="hljs-string">&#x27;Square root of &#x27;</span> + <span class="hljs-built_in">str</span>(k) + <span class="hljs-string">&#x27; is about &#x27;</span> + <span class="hljs-built_in">str</span>(guess))
</code></pre>
<h2 id="slide-35-iterative-algorithms-الخوارزميات-التكرارية"><bdi>Slide 35: <strong>Iterative algorithms </bdi>(الخوارزميات التكرارية)</strong></h2>
<ul>
<li>
<p>طرق «خمّن ثم افحص» (<strong>guess and check</strong>) تقوم على إعادة استخدام الشيفرة نفسها.</p>
<ul>
<li>استخدم <strong>looping construct (بنية تكرار)</strong>.</li>
<li>ولّد <strong>guesses (تخمينات)</strong> (هذا هو الفارق المهم بين الـ algorithms).</li>
<li>افحص وتابع.</li>
</ul>
</li>
<li>
<p>توليد التخمينات:</p>
<ul>
<li><strong>exhaustive enumeration (التعداد الشامل)</strong>.</li>
<li><strong>approximation algorithm (خوارزمية التقريب)</strong>.</li>
<li>bisection search.</li>
<li>Newton-Raphson (لإيجاد الجذور).</li>
</ul>
</li>
</ul>
<h2 id="slide-36-summary-الخلاصة"><bdi>Slide 36: <strong>Summary </bdi>(الخلاصة)</strong></h2>
<ul>
<li>
<p>في مسائل كثيرة لا يمكننا إيجاد الإجابة الدقيقة.</p>
<ul>
<li>نحتاج إلى السعي وراء إجابة «جيدة كفاية» باستخدام التقريب.</li>
</ul>
</li>
<li>
<p>عند اختبار الأعداد العشرية:</p>
<ul>
<li>من المهمّ أن نفهم كيف يمثّلها الحاسوب في النظام الثنائي.</li>
<li>من المهمّ أن نفهم لماذا نستخدم «قريب كفاية» ولا نستخدم <code>==</code>.</li>
</ul>
</li>
<li>
<p>الـ bisection search سريع، لكنّه يعمل في المسائل التي تملك:</p>
<ul>
<li>طرفين.</li>
<li>ترتيبًا في القيم.</li>
<li><strong>feedback (تغذية راجعة)</strong> على التخمينات (أدنى، أعلى، صحيح، إلخ).</li>
</ul>
</li>
<li>
<p>Newton-Raphson طريقة ذكية لإيجاد جذور كثير الحدود.</p>
</li>
</ul>
<h2 id="slides-3741-introduction-to-the-next-lecture-decomposition-and-abstraction-مقدمة-إلى-المحاضرة-التالية-التفكيك-والتجريد"><bdi>Slides 37–41: <strong>Introduction to the next lecture: decomposition and abstraction </bdi>(مقدّمة إلى المحاضرة التالية، التفكيك والتجريد)</strong></h2>
<p><strong>ملاحظة المترجم:</strong> الشرائح من 37 إلى 42 في ملف PDF هي في الحقيقة مقدّمة للمحاضرة 7 (التفكيك والتجريد)، وقد أدرجها MIT في نهاية ملف المحاضرة 6. نُقلت هنا بترتيبها كما في الملف.</p>
<h3 id="slide-37-الشريحة-37-decomposition-and-abstraction-التفكيك-والتجريد"><bdi>Slide 37 (الشريحة 37: <strong>decomposition and abstraction </bdi>(التفكيك والتجريد)</strong>)</h3>
<p>شريحة عنوان للمقدّمة.</p>
<h3 id="slide-38-الشريحة-38-learning-to-create-code-تعلم-إنشاء-الشيفرة"><bdi>Slide 38 (الشريحة 38: <strong>learning to create code </bdi>(تعلّم إنشاء الشيفرة)</strong>)</h3>
<ul>
<li>حتى الآن غطّينا آليات اللغة الأساسية: <strong>primitives (أوامر أوّلية)</strong>، تعبيرات معقّدة، <strong>branching (التفريع)</strong>، <strong>iteration (التكرار)</strong>.</li>
<li>من حيث المبدأ، أنت تعرف كلّ ما تحتاجه لإنجاز أيّ شيء يمكن إنجازه بالحساب.</li>
<li>لكنّنا في الواقع لم نعلّمك شيئًا عن مفهومين من أهمّ المفاهيم في البرمجة…</li>
</ul>
<h3 id="slide-39-decomposition-and-abstraction-الشريحة-39-التفكيك-والتجريد"><bdi>Slide 39: Decomposition and abstraction </bdi>(الشريحة 39: التفكيك والتجريد)</h3>
<ul>
<li><strong>decomposition (التفكيك)</strong>: كيف نقسم برنامجًا إلى أجزاء مكتفية ذاتيًا يمكن دمجها لحلّ المسألة الحالية.</li>
</ul>
<h3 id="slide-40-decomposition-and-abstraction-الشريحة-40-التفكيك-والتجريد"><bdi>Slide 40: Decomposition and abstraction </bdi>(الشريحة 40: التفكيك والتجريد)</h3>
<ul>
<li><strong>abstraction (التجريد)</strong>: كيف نتجاهل التفصيل غير الضروري.</li>
</ul>
<h3 id="slide-41-decomposition-and-abstraction-الشريحة-41-التفكيك-والتجريد"><bdi>Slide 41: Decomposition and abstraction </bdi>(الشريحة 41: التفكيك والتجريد)</h3>
<ul>
<li>decomposition:
<ul>
<li>في الحالة المثلى يمكن إعادة استخدام الأجزاء في برامج أخرى.</li>
<li>«مكتفية ذاتيًا» تعني أنّ الأجزاء ينبغي أن تُنجز الحساب باستخدام المدخلات الممرَّرة إليها والعمليات «الأساسية» فقط.</li>
</ul>
</li>
</ul>
<pre><code class="language-python">a = <span class="hljs-number">3.14</span>*<span class="hljs-number">2.2</span>*<span class="hljs-number">2.2</span>

pi = <span class="hljs-number">3.14</span>
r = <span class="hljs-number">2.2</span>
area = pi*r**<span class="hljs-number">2</span>
</code></pre>
<ul>
<li>abstraction:
<ul>
<li>يُستخدم لفصل ما يفعله الشيء عن كيفية فعله له فعلًا.</li>
<li>إنشاء الأجزاء وتجريد التفاصيل يتيح لنا كتابة شيفرة معقّدة مع إخفاء التفاصيل، حتى لا نغمر بذلك التعقيد.</li>
</ul>
</li>
</ul>
<pre><code class="language-python"><span class="hljs-comment"># calculate the area of a circle</span>
</code></pre>
<h2 id="slide-42-big-idea-الفكرة-الكبرى"><bdi>Slide 42: <strong>Big idea </bdi>(الفكرة الكبرى)</strong></h2>
<p>اجعل الشيفرة سهلة:</p>
<ul>
<li>الإنشاء.</li>
<li>التعديل.</li>
<li>الصيانة.</li>
<li>الفهم.</li>
</ul>
<h2 id="slide-43-mit-opencourseware-بيانات-النشر"><bdi>Slide 43: <strong>MIT OpenCourseWare </bdi>(بيانات النشر)</strong></h2>
<ul>
<li><a href="https://ocw.mit.edu">MIT OpenCourseWare</a></li>
<li>6.100L Introduction to Computer Science and Programming Using Python — Fall 2022.</li>
<li>للاستعلام عن كيفية الاستشهاد بهذه المواد أو عن <a href="https://ocw.mit.edu/terms">شروط الاستخدام</a>، زيارة: https://ocw.mit.edu/terms.</li>
</ul>
`,p={book:s,chapter:a,chapterTitle:n,slug:t,title:e,headings:l,html:i};export{s as book,a as chapter,n as chapterTitle,p as default,l as headings,i as html,t as slug,e as title};
