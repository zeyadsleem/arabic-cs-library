const n="mit-6100l",t="lecture-07",d="المحاضرة 7: التفكيك والتجريد والدوال",e="notes",s="المحاضرة 7: التفكيك والتجريد والدوال (Decomposition, Abstraction, Functions)",o=[{depth:2,id:"sources-attribution-and-license-المصادر-والنسبة-والترخيص",text:"Sources, attribution and license (المصادر والنسبة والترخيص)"},{depth:2,id:"slide-1-decomposition-abstraction-functions-التفكيك-والتجريد-والدوال",text:"Slide 1: Decomposition, abstraction, functions (التفكيك والتجريد والدوال)"},{depth:2,id:"slide-2-example-the-smartphone-مثال-الهاتف-الذكي",text:"Slide 2: Example: the smartphone (مثال: الهاتف الذكي)"},{depth:2,id:"slide-3-example-the-smartphone-abstraction-مثال-الهاتف-الذكي-التجريد",text:"Slide 3: Example: the smartphone, abstraction (مثال: الهاتف الذكي، التجريد)"},{depth:2,id:"slide-4-abstraction-enables-decomposition-التجريد-يتيح-التفكيك",text:"Slide 4: Abstraction enables decomposition (التجريد يتيح التفكيك)"},{depth:2,id:"slide-5-big-idea-الفكرة-الكبرى",text:"Slide 5: Big idea (الفكرة الكبرى)"},{depth:2,id:"slide-6-suppress-details-with-abstraction-أخف-التفاصيل-بالتجريد",text:"Slide 6: Suppress details with abstraction (أخفِ التفاصيل بالتجريد)"},{depth:2,id:"slide-7-suppress-details-with-abstraction-continued-أخف-التفاصيل-بالتجريد-تابع",text:"Slide 7: Suppress details with abstraction, continued (أخفِ التفاصيل بالتجريد، تابع)"},{depth:2,id:"slide-8-suppress-details-with-abstraction-continued-أخف-التفاصيل-بالتجريد-تابع",text:"Slide 8: Suppress details with abstraction, continued (أخفِ التفاصيل بالتجريد، تابع)"},{depth:2,id:"slide-9-create-structure-with-decomposition-أنشئ-بنية-بالتفكيك",text:"Slide 9: Create structure with decomposition (أنشئ بنية بالتفكيك)"},{depth:2,id:"slide-10-functions-الدوال",text:"Slide 10: Functions (الدوال)"},{depth:2,id:"slide-11-functions-continued-الدوال-تابع",text:"Slide 11: Functions, continued (الدوال، تابع)"},{depth:2,id:"slide-12-function-characteristics-خصائص-الدوال",text:"Slide 12: Function characteristics (خصائص الدوال)"},{depth:2,id:"slide-13-how-to-write-a-function-كيف-تكتب-دالة",text:"Slide 13: How to write a function (كيف تكتب دالة)"},{depth:2,id:"slide-14-how-to-think-about-writing-a-function-كيف-تفكر-في-كتابة-دالة",text:"Slide 14: How to think about writing a function (كيف تفكّر في كتابة دالة)"},{depth:2,id:"slide-15-how-to-think-about-writing-a-function-continued-كيف-تفكر-في-كتابة-دالة-تابع",text:"Slide 15: How to think about writing a function, continued (كيف تفكّر في كتابة دالة، تابع)"},{depth:2,id:"slide-16-how-to-think-about-writing-a-function-continued-كيف-تفكر-في-كتابة-دالة-تابع",text:"Slide 16: How to think about writing a function, continued (كيف تفكّر في كتابة دالة، تابع)"},{depth:2,id:"slide-17-big-idea-الفكرة-الكبرى",text:"Slide 17: Big idea (الفكرة الكبرى)"},{depth:2,id:"slide-18-how-to-call-invoke-a-function-كيف-تستدعي-دالة",text:"Slide 18: How to call (invoke) a function (كيف تستدعي دالة)"},{depth:2,id:"slide-19-how-to-call-invoke-a-function-continued-كيف-تستدعي-دالة-تابع",text:"Slide 19: How to call (invoke) a function, continued (كيف تستدعي دالة، تابع)"},{depth:2,id:"slide-20-all-together-in-a-file-كل-ذلك-في-ملف-واحد",text:"Slide 20: All together in a file (كلّ ذلك في ملف واحد)"},{depth:2,id:"slide-21-what-happens-when-you-call-a-function-ماذا-يحدث-حين-تستدعي-دالة",text:"Slide 21: What happens when you call a function? (ماذا يحدث حين تستدعي دالة؟)"},{depth:2,id:"slide-22-what-happens-when-you-call-a-function-continued-ماذا-يحدث-حين-تستدعي-دالة-تابع",text:"Slide 22: What happens when you call a function? continued (ماذا يحدث حين تستدعي دالة؟، تابع)"},{depth:2,id:"slide-23-what-happens-when-you-call-a-function-continued-ماذا-يحدث-حين-تستدعي-دالة-تابع",text:"Slide 23: What happens when you call a function? continued (ماذا يحدث حين تستدعي دالة؟، تابع)"},{depth:2,id:"slide-24-big-idea-الفكرة-الكبرى",text:"Slide 24: Big idea (الفكرة الكبرى)"},{depth:2,id:"slide-25-you-try-it-جرب-بنفسك",text:"Slide 25: You try it! (جرّب بنفسك!)"},{depth:2,id:"slide-26-zooming-out-نبتعد-خطوة-للخلف",text:"Slide 26: Zooming out (نبتعد خطوة للخلف)"},{depth:2,id:"slide-27-zooming-out-the-black-box-نبتعد-خطوة-للخلف-الصندوق-الأسود",text:"Slide 27: Zooming out: the black box (نبتعد خطوة للخلف: الصندوق الأسود)"},{depth:2,id:"slide-28-zooming-out-continued-نبتعد-خطوة-للخلف-تابع",text:"Slide 28: Zooming out, continued (نبتعد خطوة للخلف، تابع)"},{depth:2,id:"slide-29-zooming-out-continued-نبتعد-خطوة-للخلف-تابع",text:"Slide 29: Zooming out, continued (نبتعد خطوة للخلف، تابع)"},{depth:2,id:"slide-30-zooming-out-continued-نبتعد-خطوة-للخلف-تابع",text:"Slide 30: Zooming out, continued (نبتعد خطوة للخلف، تابع)"},{depth:2,id:"slide-31-inserting-functions-in-code-إدراج-الدوال-في-الشيفرة",text:"Slide 31: Inserting functions in code (إدراج الدوال في الشيفرة)"},{depth:2,id:"slide-32-another-example-مثال-آخر",text:"Slide 32: Another example (مثال آخر)"},{depth:2,id:"slide-33-big-idea-الفكرة-الكبرى",text:"Slide 33: Big idea (الفكرة الكبرى)"},{depth:2,id:"slide-34-paper-first-الورق-أولا",text:"Slide 34: Paper first (الورق أولًا)"},{depth:2,id:"slide-35-simple-test-case-حالة-اختبار-بسيطة",text:"Slide 35: Simple test case (حالة اختبار بسيطة)"},{depth:2,id:"slide-36-more-complex-test-case-حالة-اختبار-أعقد",text:"Slide 36: More complex test case (حالة اختبار أعقد)"},{depth:2,id:"slide-37-solve-a-similar-problem-حل-مسألة-مشابهة",text:"Slide 37: Solve a similar problem (حلّ مسألة مشابهة)"},{depth:2,id:"slide-38-choose-big-picture-structure-اختر-البنية-العامة",text:"Slide 38: Choose big-picture structure (اختر البنية العامة)"},{depth:2,id:"slide-39-write-the-loop-اكتب-الحلقة",text:"Slide 39: Write the loop (اكتب الحلقة)"},{depth:2,id:"slide-40-do-the-summing-نفذ-الجمع",text:"Slide 40: Do the summing (نفّذ الجمع)"},{depth:2,id:"slide-41-initialize-the-sum-هيئ-المجموع",text:"Slide 41: Initialize the sum (هيّئ المجموع)"},{depth:2,id:"slide-42-test-اختبر",text:"Slide 42: Test! (اختبر!)"},{depth:2,id:"slide-43-weird-results-نتائج-غريبة",text:"Slide 43: Weird results… (نتائج غريبة…)"},{depth:2,id:"slide-44-debug-ie-add-print-statements-صحح-أضف-تعليمات-طباعة",text:"Slide 44: Debug! i.e. add print statements (صحّح! أضف تعليمات طباعة)"},{depth:2,id:"slide-45-fix-the-for-loop-end-index-أصلح-فهرس-نهاية-حلقة-for",text:"Slide 45: Fix the for loop end index (أصلح فهرس نهاية حلقة for)"},{depth:2,id:"slide-46-add-in-the-odd-part-أضف-الجزء-الخاص-بالأعداد-الفردية",text:"Slide 46: Add in the odd part! (أضف الجزء الخاص بالأعداد الفردية)"},{depth:2,id:"slide-47-big-idea-الفكرة-الكبرى",text:"Slide 47: Big idea (الفكرة الكبرى)"},{depth:2,id:"slide-48-try-it-on-another-example-جربه-على-مثال-آخر",text:"Slide 48: Try it on another example (جرّبه على مثال آخر)"},{depth:2,id:"slide-49-python-tutor",text:"Slide 49: Python Tutor"},{depth:2,id:"slide-50-big-idea-الفكرة-الكبرى",text:"Slide 50: Big idea (الفكرة الكبرى)"},{depth:2,id:"slide-51-you-try-it-جرب-بنفسك",text:"Slide 51: You try it! (جرّب بنفسك!)"},{depth:2,id:"slide-52-summary-الخلاصة",text:"Slide 52: Summary (الخلاصة)"},{depth:2,id:"slide-53-mit-opencourseware-بيانات-النشر",text:"Slide 53: MIT OpenCourseWare (بيانات النشر)"}],i=`<h1><bdi>Decomposition, abstraction, functions </bdi>(التفكيك والتجريد والدوال)</h1>
<h2 id="sources-attribution-and-license-المصادر-والنسبة-والترخيص"><bdi>Sources, attribution and license </bdi>(المصادر والنسبة والترخيص)</h2>
<p>المادة الأصلية: <strong>آنا بيل (Ana Bell)</strong>، <strong>MIT OpenCourseWare (MIT OCW)</strong>، معهد ماساتشوستس للتكنولوجيا، مقرر <strong>6.100L: مقدمة في علوم الحاسوب والبرمجة باستخدام Python</strong>، <strong>خريف 2022 (Fall 2022)</strong>.</p>
<ul>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-7-decomposition-abstraction-functions/">صفحة المحاضرة الرسمية</a>.</li>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec07_pdf/">صفحة الشرائح الرسمية</a>.</li>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec07.pdf">ملف الشرائح الأصلي، PDF</a>.</li>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec07_code.py">ملف شيفرة المحاضرة الأصلي</a>.</li>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec07/">تفريغ المحاضرة على OCW</a> (النسخة الإنجليزية الرسمية).</li>
</ul>
<p>هذه ترجمة وتكييف عربي غير رسمي وفق <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">رخصة CC BY-NC-SA 4.0: النسبة–غير التجاري–المشاركة بالمثل</a>، ولا تعني اعتمادًا أو تأييدًا من MIT أو MIT OCW. <a href="https://ocw.mit.edu/terms/">شروط الاستخدام والاستشهاد</a>.</p>
<p><strong>منهج الترجمة:</strong> لكل صفحة في ملف الشرائح عنوان مستقل ورقم مطابق. الشرائح التي تبني الشيفرة تدريجيًّا نُقلت إلى جداول تحافظ على تسلسلها. الشيفرة والشفرة الوهمية محفوظة بالإنجليزية. لم تُضمَّن صور أو صفحات PDF.</p>
<h2 id="slide-1-decomposition-abstraction-functions-التفكيك-والتجريد-والدوال"><bdi>Slide 1: <strong>Decomposition, abstraction, functions </bdi>(التفكيك والتجريد والدوال)</strong></h2>
<p>(نزّل الشرائح وملفات <code>.py</code> لمتابعة الشرح).</p>
<p>6.100L، المحاضرة 7 — آنا بيل (Ana Bell).</p>
<h2 id="slide-2-example-the-smartphone-مثال-الهاتف-الذكي"><bdi>Slide 2: <strong>Example: the smartphone </bdi>(مثال: الهاتف الذكي)</strong></h2>
<ul>
<li><strong>black box (صندوق أسود)</strong>، ويمكن النظر إليه في <strong>terms (مصطلحات)</strong>:
<ul>
<li><strong>inputs (مدخلاته)</strong>.</li>
<li><strong>outputs (مخرجاته)</strong>.</li>
<li>كيف relate المخرجات بالمدخلات، دون أيّ معرفة بتفاصيله الداخلية.</li>
</ul>
</li>
<li>الـ <strong>implementation (التنفيذ)</strong> «معتم» (<strong>opaque</strong>) أو أسود.</li>
</ul>
<h2 id="slide-3-example-the-smartphone-abstraction-مثال-الهاتف-الذكي-التجريد"><bdi>Slide 3: <strong>Example: the smartphone, abstraction </bdi>(مثال: الهاتف الذكي، التجريد)</strong></h2>
<ul>
<li>المستخدم لا يعرف تفاصيل كيفية عمله.</li>
<li>لسنا بحاجة إلى معرفة كيفية عمل شيء كي نعرف كيف نستخدمه.</li>
<li>لكن المستخدم يعرف الـ <strong>interface (الواجهة)</strong>.</li>
<li>الجهاز يحوّل سلسلة من اللمسات والأصوات على الشاشة إلى وظائف مفيدة متوقّعة.</li>
<li>نعرف العلاقة بين المدخل والمخرج.</li>
</ul>
<h2 id="slide-4-abstraction-enables-decomposition-التجريد-يتيح-التفكيك"><bdi>Slide 4: <strong>Abstraction enables decomposition </bdi>(التجريد يتيح التفكيك)</strong></h2>
<ul>
<li>
<p>مئات الأجزاء المتمايزة.</p>
</li>
<li>
<p>صُمّمت وصُنعت من شركات مختلفة.</p>
</li>
<li>
<p>لا تتواصل فيما بينها إلاّ عبر <strong>specifications for components (مواصفات الأجزاء)</strong>.</p>
</li>
<li>
<p>قد تستخدم أجزاء فرعية مشتركة مع غيرها.</p>
</li>
<li>
<p>على كلّ صانع جزء أن يعرف كيف يتواصل جزؤه مع بقية الأجزاء.</p>
</li>
<li>
<p>يستطيع كلّ صانع جزء حلّ المسائل الجزئية بمعزل عن بقية الأجزاء، ما دام يقدّم المدخلات الموصوفة.</p>
</li>
<li>
<p>هذا صحيح في العتاد وفي البرمجيات معًا.</p>
</li>
</ul>
<h2 id="slide-5-big-idea-الفكرة-الكبرى"><bdi>Slide 5: <strong>Big idea </bdi>(الفكرة الكبرى)</strong></h2>
<p>طبّق <strong>التجريد</strong> (الصندوق الأسود) و<strong>التفكيك</strong> (القسمة إلى أجزاء مكتفية ذاتيًا) على البرمجة!</p>
<h2 id="slide-6-suppress-details-with-abstraction-أخف-التفاصيل-بالتجريد"><bdi>Slide 6: <strong>Suppress details with abstraction </bdi>(أخفِ التفاصيل بالتجريد)</strong></h2>
<ul>
<li>
<p>في البرمجة نريد أن نفكّر في قطعة شيفرة كأنّها صندوق أسود.</p>
<ul>
<li>أخفِ تفاصيل الكتابة المملّة عن المستخدم.</li>
<li>أعد استخدام الصندوق الأسود في مواضع مختلفة من الشيفرة (بلا نسخ ولصق!).</li>
</ul>
</li>
<li>
<p>المبرمج ينشئ التفاصيل، ويصمّم الواجهة.</p>
</li>
<li>
<p>المستخدم لا يحتاج إلى رؤية التفاصيل ولا يريد ذلك.</p>
</li>
</ul>
<h2 id="slide-7-suppress-details-with-abstraction-continued-أخف-التفاصيل-بالتجريد-تابع"><bdi>Slide 7: <strong>Suppress details with abstraction, continued </bdi>(أخفِ التفاصيل بالتجريد، تابع)</strong></h2>
<ul>
<li>المبرمج يحقّق التجريد بواسطة الـ <strong>function (الدالة)</strong> أو الـ <strong>procedure (الإجراء)</strong>.</li>
<li>لقد استخدمت الدوال من قبل!</li>
<li>تتيح لك الدالة التقاط شيفرة داخل صندوق أسود.</li>
<li>بمجرّد أن ننشئ دالة، فإنّها تُنتج مخرجًا من مدخلات، بينما تخفي تفاصيل كيفية إجراء الحساب.</li>
</ul>
<p>أمثلة:</p>
<pre><code class="language-python"><span class="hljs-built_in">max</span>(<span class="hljs-number">1</span>,<span class="hljs-number">4</span>)
<span class="hljs-built_in">abs</span>(-<span class="hljs-number">3</span>)
<span class="hljs-built_in">len</span>(<span class="hljs-string">&quot;mom&#x27;s spaghetti&quot;</span>)
</code></pre>
<h2 id="slide-8-suppress-details-with-abstraction-continued-أخف-التفاصيل-بالتجريد-تابع"><bdi>Slide 8: <strong>Suppress details with abstraction, continued </bdi>(أخفِ التفاصيل بالتجريد، تابع)</strong></h2>
<ul>
<li>للدالة <strong>specifications (مواصفات)</strong> تُلتقط في الـ <strong>docstrings (سلاسل التوثيق)</strong>.</li>
<li>فكّر في الـ docstring كـ<strong>contract (عقد)</strong> بين المبرمج والمستخدم:
<ul>
<li>إذا قدّم المستخدم مدخلًا يحقّق الشروط المذكورة، فإنّ الدالة ستُنتج مخرجًا وفق المواصفات، بما في ذلك <strong>side effects (الآثار الجانبية)</strong> المذكورة.</li>
</ul>
</li>
<li>لا يُتحقَّق من ذلك عادةً في Python (سنرى الـ <strong>assertions (التحقّقات)</strong> لاحقًا)، لكن المستخدم يعتمد على التزام المبرمج بالعقد.</li>
</ul>
<p>مثال:</p>
<pre><code class="language-python"><span class="hljs-built_in">abs</span>(-<span class="hljs-number">3</span>)
</code></pre>
<h2 id="slide-9-create-structure-with-decomposition-أنشئ-بنية-بالتفكيك"><bdi>Slide 9: <strong>Create structure with decomposition </bdi>(أنشئ بنية بالتفكيك)</strong></h2>
<ul>
<li>
<p>بعد فهم فكرة التجريد كصندوق أسود، نستخدمها لتقسيم الشيفرة إلى <strong>modules (وحدات)</strong> تكون:</p>
<ul>
<li>مكتفية ذاتيًا.</li>
<li>مصمّمة لإعادة الاستخدام.</li>
</ul>
</li>
<li>
<p>تُستخدم الوحدات من أجل:</p>
<ul>
<li>تفكيك الشيفرة إلى قطع منطقية.</li>
<li>إبقاء الشيفرة منظّمة.</li>
<li>إبقاء الشيفرة متّسقة (مقروءة ومفهومة).</li>
</ul>
</li>
<li>
<p>في هذه المحاضرة نحقّق التفكيك بالدوال.</p>
</li>
<li>
<p>وبعد محاضرات قليلة نحقّق التفكيك بالأصناف (<strong>classes</strong>).</p>
</li>
<li>
<p>يعتمد التفكيك على التجريد ليتيح بناء وحدات معقّدة من وحدات أبسط.</p>
</li>
</ul>
<h2 id="slide-10-functions-الدوال"><bdi>Slide 10: <strong>Functions </bdi>(الدوال)</strong></h2>
<ul>
<li>قطع شيفرة قابلة لإعادة الاستخدام، تُسمّى دوالًّا (<strong>functions</strong>) أو إجراءات (<strong>procedures</strong>).</li>
<li>تلتقط خطوات حسابٍ ما كي نتمكن من استخدامها مع أيّ مدخل.</li>
<li>الدالة ليست سوى شيفرة مكتوبة بطريقة خاصة قابلة لإعادة الاستخدام.</li>
</ul>
<h2 id="slide-11-functions-continued-الدوال-تابع"><bdi>Slide 11: <strong>Functions, continued </bdi>(الدوال، تابع)</strong></h2>
<ul>
<li>تعريف دالة يُخبر Python بأنّ شيفرة ما صارت موجودة الآن في الذاكرة.</li>
<li>الدوال لا تكون نافعة إلاّ حين تُنفَّذ («تُستدعى» أو «تُنادى»).</li>
<li>تكتب الدالة مرّة واحدة ويمكنك تشغيلها مرّات كثيرة!</li>
<li>قارن ذلك بالشيفرة في ملف:
<ul>
<li>لا تعمل الشيفرة حين تحمّل الملف.</li>
<li>تعمل حين تضغط زر التشغيل.</li>
</ul>
</li>
</ul>
<h2 id="slide-12-function-characteristics-خصائص-الدوال"><bdi>Slide 12: <strong>Function characteristics </bdi>(خصائص الدوال)</strong></h2>
<ul>
<li>لها اسم.
<ul>
<li>(فكّر: متغيّر مربوط بكائن دالة).</li>
</ul>
</li>
<li>لها <strong>formal parameters (معاملات)</strong> صفر أو أكثر.
<ul>
<li>هذه هي المدخلات.</li>
</ul>
</li>
<li>لها docstring (اختيارية لكن يُنصح بها).
<ul>
<li>تعليق محدَّد بعلامة <code>&quot;&quot;&quot;</code> (ثلاث علامات تنصيص) يقدّم مواصفة للدالة — عقد يربط المخرج بالمدخل.</li>
</ul>
</li>
<li>لها <strong>body (جسم)</strong>، وهو مجموعة تعليمات تُنفَّذ عند استدعاء الدالة.</li>
<li>تُعيد شيئًا (<strong>returns something</strong>).
<ul>
<li>الكلمة المفتاحية <code>return</code>.</li>
</ul>
</li>
</ul>
<h2 id="slide-13-how-to-write-a-function-كيف-تكتب-دالة"><bdi>Slide 13: <strong>How to write a function </bdi>(كيف تكتب دالة)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">is_even</span>(<span class="hljs-params"> i </span>):
    <span class="hljs-string">&quot;&quot;&quot;
    Input: i, a positive int
    Returns True if i is even, otherwise False
    &quot;&quot;&quot;</span>
    <span class="hljs-keyword">if</span> i%<span class="hljs-number">2</span> == <span class="hljs-number">0</span>:
        <span class="hljs-keyword">return</span> <span class="hljs-literal">True</span>
    <span class="hljs-keyword">else</span>:
        <span class="hljs-keyword">return</span> <span class="hljs-literal">False</span>
</code></pre>
<h2 id="slide-14-how-to-think-about-writing-a-function-كيف-تفكر-في-كتابة-دالة"><bdi>Slide 14: <strong>How to think about writing a function </bdi>(كيف تفكّر في كتابة دالة)</strong></h2>
<ul>
<li>ما المسألة؟</li>
</ul>
<p>-Given an int, call it i, نريد أن نعرف إن كان زوجيًّا.</p>
<ul>
<li>نستخدم ذلك لكتابة اسم الدالة ومواصفاتها.</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">is_even</span>(<span class="hljs-params"> i </span>):
    <span class="hljs-string">&quot;&quot;&quot;
    Input: i, a positive int
    Returns True if i is even, otherwise False
    &quot;&quot;&quot;</span>
</code></pre>
<h2 id="slide-15-how-to-think-about-writing-a-function-continued-كيف-تفكر-في-كتابة-دالة-تابع"><bdi>Slide 15: <strong>How to think about writing a function, continued </bdi>(كيف تفكّر في كتابة دالة، تابع)</strong></h2>
<ul>
<li>كيف نحلّ المسألة؟
<ul>
<li>يمكننا أن نتحقّق أنّ الباقي عند القسمة على 2 يساوي 0.</li>
<li>فكّر في القيمة التي عليك إعادتها.</li>
</ul>
</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">is_even</span>(<span class="hljs-params"> i </span>):
    <span class="hljs-string">&quot;&quot;&quot;
    Input: i, a positive int
    Returns True if i is even, otherwise False
    &quot;&quot;&quot;</span>
    <span class="hljs-keyword">if</span> i%<span class="hljs-number">2</span> == <span class="hljs-number">0</span>:
        <span class="hljs-keyword">return</span> <span class="hljs-literal">True</span>
    <span class="hljs-keyword">else</span>:
        <span class="hljs-keyword">return</span> <span class="hljs-literal">False</span>
</code></pre>
<h2 id="slide-16-how-to-think-about-writing-a-function-continued-كيف-تفكر-في-كتابة-دالة-تابع"><bdi>Slide 16: <strong>How to think about writing a function, continued </bdi>(كيف تفكّر في كتابة دالة، تابع)</strong></h2>
<ul>
<li>هل تستطيع أن تجعل الشيفرة أنظف؟
<ul>
<li><code>i%2</code> <strong>boolean (قيمة منطقية)</strong> تُقيَّم إلى <code>True</code>/<code>False</code> أصلًا.</li>
</ul>
</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">is_even</span>(<span class="hljs-params"> i </span>):
    <span class="hljs-string">&quot;&quot;&quot;
    Input: i, a positive int
    Returns True if i is even, otherwise False
    &quot;&quot;&quot;</span>
    <span class="hljs-keyword">return</span> i%<span class="hljs-number">2</span> == <span class="hljs-number">0</span>
</code></pre>
<h2 id="slide-17-big-idea-الفكرة-الكبرى"><bdi>Slide 17: <strong>Big idea </bdi>(الفكرة الكبرى)</strong></h2>
<p>حتى هذه اللحظة، كلّ ما فعلناه هو إنشاء <strong>function object (كائن دالة)</strong>.</p>
<h2 id="slide-18-how-to-call-invoke-a-function-كيف-تستدعي-دالة"><bdi>Slide 18: <strong>How to call (invoke) a function </bdi>(كيف تستدعي دالة)</strong></h2>
<pre><code class="language-python">is_even(<span class="hljs-number">3</span>)
is_even(<span class="hljs-number">8</span>)
</code></pre>
<ul>
<li>هذا كلّ شيء!</li>
</ul>
<h2 id="slide-19-how-to-call-invoke-a-function-continued-كيف-تستدعي-دالة-تابع"><bdi>Slide 19: <strong>How to call (invoke) a function, continued </bdi>(كيف تستدعي دالة، تابع)</strong></h2>
<pre><code class="language-python">is_even(<span class="hljs-number">3</span>)
is_even(<span class="hljs-number">8</span>)
</code></pre>
<ul>
<li>هذا كلّ شيء!</li>
</ul>
<h2 id="slide-20-all-together-in-a-file-كل-ذلك-في-ملف-واحد"><bdi>Slide 20: <strong>All together in a file </bdi>(كلّ ذلك في ملف واحد)</strong></h2>
<ul>
<li>قد تكون هذه الشيفرة في ملف واحد.</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">is_even</span>(<span class="hljs-params"> i </span>):
    <span class="hljs-keyword">return</span> i%<span class="hljs-number">2</span> == <span class="hljs-number">0</span>

is_even(<span class="hljs-number">3</span>)
</code></pre>
<h2 id="slide-21-what-happens-when-you-call-a-function-ماذا-يحدث-حين-تستدعي-دالة"><bdi>Slide 21: <strong>What happens when you call a function? </bdi>(ماذا يحدث حين تستدعي دالة؟)</strong></h2>
<ul>
<li>يستبدل Python الـ formal parameters في تعريف الدالة بقيم من استدعاء الدالة.</li>
</ul>
<p><code>i</code> ← يُستبدل بـ <code>3</code></p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">is_even</span>(<span class="hljs-params"> i </span>):
    <span class="hljs-keyword">return</span> i%<span class="hljs-number">2</span> == <span class="hljs-number">0</span>

is_even(<span class="hljs-number">3</span>)
</code></pre>
<h2 id="slide-22-what-happens-when-you-call-a-function-continued-ماذا-يحدث-حين-تستدعي-دالة-تابع"><bdi>Slide 22: <strong>What happens when you call a function? continued </bdi>(ماذا يحدث حين تستدعي دالة؟، تابع)</strong></h2>
<ul>
<li>يستبدل Python المعاملات الرسمية في تعريف الدالة بقيم من استدعاء الدالة: <code>i</code> ← <code>3</code>.</li>
<li>ينفّذ Python التعبيرات في جسم الدالة:</li>
</ul>
<p><code>return 3%2 == 0</code></p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">is_even</span>(<span class="hljs-params"> i </span>):
    <span class="hljs-keyword">return</span> i%<span class="hljs-number">2</span> == <span class="hljs-number">0</span>

is_even(<span class="hljs-number">3</span>)
</code></pre>
<h2 id="slide-23-what-happens-when-you-call-a-function-continued-ماذا-يحدث-حين-تستدعي-دالة-تابع"><bdi>Slide 23: <strong>What happens when you call a function? continued </bdi>(ماذا يحدث حين تستدعي دالة؟، تابع)</strong></h2>
<ul>
<li>يستبدل Python المعاملات الرسمية في تعريف الدالة بقيم من استدعاء الدالة: <code>i</code> ← <code>3</code>.</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">is_even</span>(<span class="hljs-params"> i </span>):
    <span class="hljs-keyword">return</span> i%<span class="hljs-number">2</span> == <span class="hljs-number">0</span>

is_even(<span class="hljs-number">3</span>)

<span class="hljs-built_in">print</span>(is_even(<span class="hljs-number">3</span>))
</code></pre>
<h2 id="slide-24-big-idea-الفكرة-الكبرى"><bdi>Slide 24: <strong>Big idea </bdi>(الفكرة الكبرى)</strong></h2>
<p>شيفرة الدالة <strong>لا تعمل إلاّ حين تستدعي الدالة</strong> (وتُسمّى أيضًا استدعاءً أو نداءً).</p>
<h2 id="slide-25-you-try-it-جرب-بنفسك"><bdi>Slide 25: <strong>You try it! </bdi>(جرّب بنفسك!)</strong></h2>
<ul>
<li>اكتب شيفرة تحقّق المواصفات التالية:</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">div_by</span>(<span class="hljs-params">n, d</span>):
    <span class="hljs-string">&quot;&quot;&quot; n and d are ints &gt; 0
    Returns True if d divides n evenly and False otherwise &quot;&quot;&quot;</span>
</code></pre>
<p>اختبر شيفرتك مع:</p>
<ul>
<li><code>n = 10</code> و <code>d = 3</code></li>
<li><code>n = 195</code> و <code>d = 13</code></li>
</ul>
<h2 id="slide-26-zooming-out-نبتعد-خطوة-للخلف"><bdi>Slide 26: <strong>Zooming out </bdi>(نبتعد خطوة للخلف)</strong></h2>
<p><strong>program scope (نطاق البرنامج):</strong></p>
<pre><code class="language-python">a = <span class="hljs-number">3</span>
b = <span class="hljs-number">4</span>
c = a+b
</code></pre>
<h2 id="slide-27-zooming-out-the-black-box-نبتعد-خطوة-للخلف-الصندوق-الأسود"><bdi>Slide 27: <strong>Zooming out: the black box </bdi>(نبتعد خطوة للخلف: الصندوق الأسود)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">is_even</span>(<span class="hljs-params"> i </span>):
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;inside is_even&quot;</span>)
    <span class="hljs-keyword">return</span> i%<span class="hljs-number">2</span> == <span class="hljs-number">0</span>
</code></pre>
<p><strong>program scope:</strong></p>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>الربط</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>is_even</code></td>
<td>function object تحوي شيفرة</td>
</tr>
</tbody>
</table>
<p>وهذا ما أقوله لصندوقي الأسود أن يفعل شيئًا:</p>
<pre><code class="language-python">a = is_even(<span class="hljs-number">3</span>)
b = is_even(<span class="hljs-number">10</span>)
c = is_even(<span class="hljs-number">123456</span>)
</code></pre>
<h2 id="slide-28-zooming-out-continued-نبتعد-خطوة-للخلف-تابع"><bdi>Slide 28: <strong>Zooming out, continued </bdi>(نبتعد خطوة للخلف، تابع)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">is_even</span>(<span class="hljs-params"> i </span>):
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;inside is_even&quot;</span>)
    <span class="hljs-keyword">return</span> i%<span class="hljs-number">2</span> == <span class="hljs-number">0</span>

a = is_even(<span class="hljs-number">3</span>)
b = is_even(<span class="hljs-number">10</span>)
c = is_even(<span class="hljs-number">123456</span>)
</code></pre>
<p><strong>one function call (استدعاء دالة واحدة)</strong>.</p>
<p><strong>program scope:</strong></p>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>a</code></td>
<td><code>False</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-29-zooming-out-continued-نبتعد-خطوة-للخلف-تابع"><bdi>Slide 29: <strong>Zooming out, continued </bdi>(نبتعد خطوة للخلف، تابع)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">is_even</span>(<span class="hljs-params"> i </span>):
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;inside is_even&quot;</span>)
    <span class="hljs-keyword">return</span> i%<span class="hljs-number">2</span> == <span class="hljs-number">0</span>

a = is_even(<span class="hljs-number">3</span>)
b = is_even(<span class="hljs-number">10</span>)
c = is_even(<span class="hljs-number">123456</span>)
</code></pre>
<p>استدعاء دالة واحدة.</p>
<p><strong>program scope:</strong></p>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>a</code></td>
<td><code>False</code></td>
</tr>
<tr>
<td><code>b</code></td>
<td><code>True</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-30-zooming-out-continued-نبتعد-خطوة-للخلف-تابع"><bdi>Slide 30: <strong>Zooming out, continued </bdi>(نبتعد خطوة للخلف، تابع)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">is_even</span>(<span class="hljs-params"> i </span>):
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;inside is_even&quot;</span>)
    <span class="hljs-keyword">return</span> i%<span class="hljs-number">2</span> == <span class="hljs-number">0</span>

a = is_even(<span class="hljs-number">3</span>)
b = is_even(<span class="hljs-number">10</span>)
c = is_even(<span class="hljs-number">123456</span>)
</code></pre>
<p>استدعاء دالة واحدة.</p>
<p><strong>program scope:</strong></p>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>a</code></td>
<td><code>False</code></td>
</tr>
<tr>
<td><code>b</code></td>
<td><code>True</code></td>
</tr>
<tr>
<td><code>c</code></td>
<td><code>True</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-31-inserting-functions-in-code-إدراج-الدوال-في-الشيفرة"><bdi>Slide 31: <strong>Inserting functions in code </bdi>(إدراج الدوال في الشيفرة)</strong></h2>
<ul>
<li>تذكّر كيف كان الـ <strong>expression (التعبير)</strong> يُستبدل بقيمته؟</li>
<li>استدعاء الدالة يُستبدل بقيمة <code>return</code>!</li>
</ul>
<pre><code class="language-python"><span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Numbers between 1 and 10: even or odd&quot;</span>)
<span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-number">1</span>,<span class="hljs-number">10</span>):
    <span class="hljs-keyword">if</span> is_even(i):
        <span class="hljs-built_in">print</span>(i, <span class="hljs-string">&quot;even&quot;</span>)
    <span class="hljs-keyword">else</span>:
        <span class="hljs-built_in">print</span>(i, <span class="hljs-string">&quot;odd&quot;</span>)
</code></pre>
<h2 id="slide-32-another-example-مثال-آخر"><bdi>Slide 32: <strong>Another example </bdi>(مثال آخر)</strong></h2>
<ul>
<li>لنفرض أنّنا نريد جمع كلّ الأعداد الصحيحة الفردية بين a و b (شاملةً الطرفين).</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">sum_odd</span>(<span class="hljs-params">a, b</span>):
</code></pre>
<ul>
<li>ما المدخل؟</li>
</ul>
<pre><code class="language-python">    <span class="hljs-comment"># your code here</span>
</code></pre>
<ul>
<li>قيمتا a و b</li>
</ul>
<pre><code class="language-python">    <span class="hljs-keyword">return</span> sum_of_odds
</code></pre>
<ul>
<li>ما المخرج؟</li>
<li>المجموع <code>sum_of_odds</code>.</li>
</ul>
<h2 id="slide-33-big-idea-الفكرة-الكبرى"><bdi>Slide 33: <strong>Big idea </bdi>(الفكرة الكبرى)</strong></h2>
<p>لا تكتب الشيفرة فورًا!</p>
<h2 id="slide-34-paper-first-الورق-أولا"><bdi>Slide 34: <strong>Paper first </bdi>(الورق أولًا)</strong></h2>
<ul>
<li>لنفرض أنّنا نريد جمع كلّ الأعداد الصحيحة الفردية بين a و b (شاملةً الطرفين).</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">sum_odd</span>(<span class="hljs-params">a, b</span>):
</code></pre>
<ul>
<li>ابدأ بمثال بسيط على الورق.</li>
<li>حلّ المثال بشكل منهجي.</li>
</ul>
<pre><code class="language-python">    <span class="hljs-comment"># your code here</span>
    <span class="hljs-keyword">return</span> sum_of_odds
</code></pre>
<h2 id="slide-35-simple-test-case-حالة-اختبار-بسيطة"><bdi>Slide 35: <strong>Simple test case </bdi>(حالة اختبار بسيطة)</strong></h2>
<ul>
<li>لنفرض أنّنا نريد جمع كلّ الأعداد الصحيحة الفردية بين a و b (شاملةً الطرفين).</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">sum_odd</span>(<span class="hljs-params">a, b</span>):
</code></pre>
<ul>
<li>ابدأ بمثال بسيط على الورق.</li>
<li><code>a = 2</code> و <code>b = 4</code></li>
</ul>
<pre><code class="language-python">    <span class="hljs-comment"># your code here</span>
    <span class="hljs-keyword">return</span> sum_of_odds
</code></pre>
<ul>
<li>ينبغي أن تكون <code>sum_of_odds</code> يساوي 3.</li>
</ul>
<p>على خطّ الأعداد: من <code>a = 2</code> إلى <code>b = 4</code>، والأعداد 2 و 3 و 4.</p>
<h2 id="slide-36-more-complex-test-case-حالة-اختبار-أعقد"><bdi>Slide 36: <strong>More complex test case </bdi>(حالة اختبار أعقد)</strong></h2>
<ul>
<li>لنفرض أنّنا نريد جمع كلّ الأعداد الصحيحة الفردية بين a و b (شاملةً الطرفين).</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">sum_odd</span>(<span class="hljs-params">a, b</span>):
</code></pre>
<ul>
<li>ابدأ بمثال بسيط على الورق.</li>
<li><code>a = 2</code> و <code>b = 7</code></li>
</ul>
<pre><code class="language-python">    <span class="hljs-comment"># your code here</span>
    <span class="hljs-keyword">return</span> sum_of_odds
</code></pre>
<ul>
<li>ينبغي أن تكون <code>sum_of_odds</code> يساوي 15.</li>
</ul>
<p>على خطّ الأعداد: من <code>a = 2</code> إلى <code>b = 7</code>، والأعداد 2 و 3 و 4 و 5 و 6 و 7.</p>
<h2 id="slide-37-solve-a-similar-problem-حل-مسألة-مشابهة"><bdi>Slide 37: <strong>Solve a similar problem </bdi>(حلّ مسألة مشابهة)</strong></h2>
<p>على خطّ الأعداد: <code>a = 2</code>، ثم 3، ثم 4، ثم <code>b</code>.</p>
<ul>
<li>ابدأ بالنظر في كلّ عدد بين a و b (شاملةً الطرفين).</li>
<li>مسألة مشابهة أسهل تعرف كيف تحلّها؟</li>
<li>اجمع <strong>كلّ</strong> الأعداد بين a و b (شاملةً الطرفين).</li>
<li>ابدأ بهذه.</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">sum_odd</span>(<span class="hljs-params">a, b</span>):
    <span class="hljs-comment"># your code here</span>

    <span class="hljs-keyword">return</span> sum_of_odds
</code></pre>
<h2 id="slide-38-choose-big-picture-structure-اختر-البنية-العامة"><bdi>Slide 38: <strong>Choose big-picture structure </bdi>(اختر البنية العامة)</strong></h2>
<p>على خطّ الأعداد: <code>a = 2</code> ثم 3 ثم 4 ثم <code>b</code>.</p>
<ul>
<li>اجمع <strong>كلّ</strong> الأعداد بين a و b (شاملةً الطرفين).</li>
<li>هي <strong>looping construct (بنية تكرار)</strong>.</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">sum_odd</span>(<span class="hljs-params">a, b</span>):
    <span class="hljs-comment"># your code here</span>

    <span class="hljs-keyword">return</span> sum_of_odds
</code></pre>
<ul>
<li><code>while</code> أم <code>for</code>؟ — خيارك.</li>
</ul>
<h2 id="slide-39-write-the-loop-اكتب-الحلقة"><bdi>Slide 39: <strong>Write the loop </bdi>(اكتب الحلقة)</strong></h2>
<p>على خطّ الأعداد: <code>a = 2</code> ثم 3 ثم 4 ثم <code>b</code>.</p>
<table>
<thead>
<tr>
<th>حلقة <code>for</code></th>
<th>حلقة <code>while</code></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>def sum_odd(a, b):</code></td>
<td><code>def sum_odd(a, b):</code></td>
</tr>
<tr>
<td></td>
<td><code>    i = a</code></td>
</tr>
<tr>
<td><code>    for i in range(a, b):</code></td>
<td><code>    while i &lt;= b:</code></td>
</tr>
<tr>
<td><code>        # do something</code></td>
<td><code>        # do something</code></td>
</tr>
<tr>
<td></td>
<td><code>        i += 1</code></td>
</tr>
<tr>
<td><code>    return sum_of_odds</code></td>
<td><code>    return sum_of_odds</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-40-do-the-summing-نفذ-الجمع"><bdi>Slide 40: <strong>Do the summing </bdi>(نفّذ الجمع)</strong></h2>
<p>على خطّ الأعداد: <code>a = 2</code> ثم 3 ثم 4 ثم <code>b</code>.</p>
<table>
<thead>
<tr>
<th>حلقة <code>for</code></th>
<th>حلقة <code>while</code></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>def sum_odd(a, b):</code></td>
<td><code>def sum_odd(a, b):</code></td>
</tr>
<tr>
<td><code>    sum_of_odds = 0</code></td>
<td><code>    sum_of_odds = 0</code></td>
</tr>
<tr>
<td><code>    for i in range(a, b):</code></td>
<td><code>    i = a</code></td>
</tr>
<tr>
<td><code>        sum_of_odds += i</code></td>
<td><code>    while i &lt;= b:</code></td>
</tr>
<tr>
<td><code>    return sum_of_odds</code></td>
<td><code>        sum_of_odds += i</code></td>
</tr>
<tr>
<td></td>
<td><code>        i += 1</code></td>
</tr>
<tr>
<td></td>
<td><code>    return sum_of_odds</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-41-initialize-the-sum-هيئ-المجموع"><bdi>Slide 41: <strong>Initialize the sum </bdi>(هيّئ المجموع)</strong></h2>
<p>على خطّ الأعداد: <code>a = 2</code> ثم 3 ثم 4 ثم <code>b</code>.</p>
<table>
<thead>
<tr>
<th>حلقة <code>for</code></th>
<th>حلقة <code>while</code></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>def sum_odd(a, b):</code></td>
<td><code>def sum_odd(a, b):</code></td>
</tr>
<tr>
<td><code>    sum_of_odds = 0</code></td>
<td><code>    sum_of_odds = 0</code></td>
</tr>
<tr>
<td><code>    for i in range(a, b):</code></td>
<td><code>    i = a</code></td>
</tr>
<tr>
<td><code>        sum_of_odds += i</code></td>
<td><code>    while i &lt;= b:</code></td>
</tr>
<tr>
<td><code>    return sum_of_odds</code></td>
<td><code>        sum_of_odds += i</code></td>
</tr>
<tr>
<td></td>
<td><code>        i += 1</code></td>
</tr>
<tr>
<td></td>
<td><code>    return sum_of_odds</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-42-test-اختبر"><bdi>Slide 42: <strong>Test! </bdi>(اختبر!)</strong></h2>
<p>على خطّ الأعداد: <code>a = 2</code> ثم 3 ثم 4 ثم <code>b</code>.</p>
<table>
<thead>
<tr>
<th>حلقة <code>for</code></th>
<th>حلقة <code>while</code></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>def sum_odd(a, b):</code></td>
<td><code>def sum_odd(a, b):</code></td>
</tr>
<tr>
<td><code>    sum_of_odds = 0</code></td>
<td><code>    sum_of_odds = 0</code></td>
</tr>
<tr>
<td><code>    for i in range(a, b):</code></td>
<td><code>    i = a</code></td>
</tr>
<tr>
<td><code>        sum_of_odds += i</code></td>
<td><code>    while i &lt;= b:</code></td>
</tr>
<tr>
<td><code>    return sum_of_odds</code></td>
<td><code>        sum_of_odds += i</code></td>
</tr>
<tr>
<td><code>    print(sum_odd(2,4))</code></td>
<td><code>        i += 1</code></td>
</tr>
<tr>
<td></td>
<td><code>    return sum_of_odds</code></td>
</tr>
<tr>
<td></td>
<td><code>    print(sum_odd(2,4))</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-43-weird-results-نتائج-غريبة"><bdi>Slide 43: <strong>Weird results… </bdi>(نتائج غريبة…)</strong></h2>
<p>على خطّ الأعداد: <code>a = 2</code> ثم 3 ثم <code>b</code>.</p>
<table>
<thead>
<tr>
<th>حلقة <code>for</code></th>
<th>حلقة <code>while</code></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>def sum_odd(a, b):</code></td>
<td><code>def sum_odd(a, b):</code></td>
</tr>
<tr>
<td><code>    sum_of_odds = 0</code></td>
<td><code>    sum_of_odds = 0</code></td>
</tr>
<tr>
<td><code>    for i in range(a, b):</code></td>
<td><code>    i = a</code></td>
</tr>
<tr>
<td><code>        sum_of_odds += i</code></td>
<td><code>    while i &lt;= b:</code></td>
</tr>
<tr>
<td><code>    return sum_of_odds</code></td>
<td><code>        sum_of_odds += i</code></td>
</tr>
<tr>
<td><code>    print(sum_odd(2,4))</code></td>
<td><code>        i += 1</code></td>
</tr>
<tr>
<td></td>
<td><code>    return sum_of_odds</code></td>
</tr>
<tr>
<td></td>
<td><code>    print(sum_odd(2,4))</code></td>
</tr>
<tr>
<td>الناتج</td>
<td><code>5</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-44-debug-ie-add-print-statements-صحح-أضف-تعليمات-طباعة"><bdi>Slide 44: <strong>Debug! i.e. add print statements </bdi>(صحّح! أضف تعليمات طباعة)</strong></h2>
<p>على خطّ الأعداد: <code>a = 2</code> ثم 3 ثم 4 ثم <code>b</code>.</p>
<table>
<thead>
<tr>
<th>حلقة <code>for</code></th>
<th>حلقة <code>while</code></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>def sum_odd(a, b):</code></td>
<td><code>def sum_odd(a, b):</code></td>
</tr>
<tr>
<td><code>    sum_of_odds = 0</code></td>
<td><code>    sum_of_odds = 0</code></td>
</tr>
<tr>
<td><code>    for i in range(a, b):</code></td>
<td><code>    i = a</code></td>
</tr>
<tr>
<td><code>        sum_of_odds += i</code></td>
<td><code>    while i &lt;= b:</code></td>
</tr>
<tr>
<td><code>        print(i, sum_of_odds)</code></td>
<td><code>        print(i, sum_of_odds)</code></td>
</tr>
<tr>
<td><code>    return sum_of_odds</code></td>
<td><code>        sum_of_odds += i</code></td>
</tr>
<tr>
<td><code>    print(sum_odd(2,4))</code></td>
<td><code>        i += 1</code></td>
</tr>
<tr>
<td></td>
<td><code>    return sum_of_odds</code></td>
</tr>
</tbody>
</table>
<p>القيم التي طُبعتاها بالترتيب:</p>
<table>
<thead>
<tr>
<th>الدورة</th>
<th><code>i</code></th>
<th><code>sum_of_odds</code></th>
</tr>
</thead>
<tbody>
<tr>
<td>الأولى</td>
<td><code>2</code></td>
<td><code>22</code></td>
</tr>
<tr>
<td>الثانية</td>
<td><code>3</code></td>
<td><code>35</code></td>
</tr>
<tr>
<td>الثالثة</td>
<td><code>4</code></td>
<td><code>9</code></td>
</tr>
</tbody>
</table>
<p><strong>ملاحظة المترجم:</strong> الشريحة تُظهر القيمَين اللتين طُبعتا عند كلّ دورة (<code>i</code> والمجموع التراكمي) للتأكّد من مسار التنفيذ، وتكشف أنّ حلقة <code>for</code> في <code>range(a, b)</code> لا تشمل <code>b</code>.</p>
<h2 id="slide-45-fix-the-for-loop-end-index-أصلح-فهرس-نهاية-حلقة-for"><bdi>Slide 45: <strong>Fix the for loop end index </bdi>(أصلح فهرس نهاية حلقة for)</strong></h2>
<p>على خطّ الأعداد: <code>a = 2</code> ثم 3 ثم 4 ثم <code>b</code>.</p>
<table>
<thead>
<tr>
<th>حلقة <code>for</code></th>
<th>حلقة <code>while</code></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>def sum_odd(a, b):</code></td>
<td><code>def sum_odd(a, b):</code></td>
</tr>
<tr>
<td><code>    sum_of_odds = 0</code></td>
<td><code>    sum_of_odds = 0</code></td>
</tr>
<tr>
<td><code>    for i in range(a, b+1):</code></td>
<td><code>    i = a</code></td>
</tr>
<tr>
<td><code>        sum_of_odds += i</code></td>
<td><code>    while i &lt;= b:</code></td>
</tr>
<tr>
<td><code>    return sum_of_odds</code></td>
<td><code>        print(i, sum_of_odds)</code></td>
</tr>
<tr>
<td><code>    print(sum_odd(2,4))</code></td>
<td><code>        sum_of_odds += i</code></td>
</tr>
<tr>
<td>الناتج: <code>9</code></td>
<td><code>        print(i, sum_of_odds)</code></td>
</tr>
<tr>
<td></td>
<td><code>        i += 1</code></td>
</tr>
<tr>
<td></td>
<td><code>    return sum_of_odds</code></td>
</tr>
<tr>
<td></td>
<td><code>    print(sum_odd(2,4))</code></td>
</tr>
<tr>
<td></td>
<td>الناتج: <code>9</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-46-add-in-the-odd-part-أضف-الجزء-الخاص-بالأعداد-الفردية"><bdi>Slide 46: <strong>Add in the odd part! </bdi>(أضف الجزء الخاص بالأعداد الفردية)</strong></h2>
<p>على خطّ الأعداد: <code>a = 2</code> ثم 3 ثم 4 ثم <code>b</code>.</p>
<table>
<thead>
<tr>
<th>حلقة <code>for</code></th>
<th>حلقة <code>while</code></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>def sum_odd(a, b):</code></td>
<td><code>def sum_odd(a, b):</code></td>
</tr>
<tr>
<td><code>    sum_of_odds = 0</code></td>
<td><code>    sum_of_odds = 0</code></td>
</tr>
<tr>
<td><code>    for i in range(a, b+1):</code></td>
<td><code>    i = a</code></td>
</tr>
<tr>
<td><code>        if i%2 == 1:</code></td>
<td><code>    while i &lt;= b:</code></td>
</tr>
<tr>
<td><code>            sum_of_odds += i</code></td>
<td><code>        if i%2 == 1:</code></td>
</tr>
<tr>
<td><code>    return sum_of_odds</code></td>
<td><code>            sum_of_odds += i</code></td>
</tr>
<tr>
<td><code>    print(sum_odd(2,4))</code></td>
<td><code>        print(i, sum_of_odds)</code></td>
</tr>
<tr>
<td>الناتج</td>
<td><code>3</code></td>
</tr>
<tr>
<td></td>
<td><code>    return sum_of_odds</code></td>
</tr>
<tr>
<td></td>
<td><code>    print(sum_odd(2,4))</code></td>
</tr>
<tr>
<td></td>
<td>الناتج <code>3</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-47-big-idea-الفكرة-الكبرى"><bdi>Slide 47: <strong>Big idea </bdi>(الفكرة الكبرى)</strong></h2>
<p>حلّ مسألة أبسط أولًا. أضِف الوظيفة الجديدة إلى الشيفرة لاحقًا.</p>
<h2 id="slide-48-try-it-on-another-example-جربه-على-مثال-آخر"><bdi>Slide 48: <strong>Try it on another example </bdi>(جرّبه على مثال آخر)</strong></h2>
<p>على خطّ الأعداد: <code>a = 2</code> ثم 3 ثم 4 ثم 5 ثم 6 ثم <code>b = 7</code>.</p>
<table>
<thead>
<tr>
<th>حلقة <code>for</code></th>
<th>حلقة <code>while</code></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>def sum_odd(a, b):</code></td>
<td><code>def sum_odd(a, b):</code></td>
</tr>
<tr>
<td><code>    sum_of_odds = 0</code></td>
<td><code>    sum_of_odds = 0</code></td>
</tr>
<tr>
<td><code>    for i in range(a, b+1):</code></td>
<td><code>    i = a</code></td>
</tr>
<tr>
<td><code>        if i%2 == 1:</code></td>
<td><code>    while i &lt;= b:</code></td>
</tr>
<tr>
<td><code>            sum_of_odds += i</code></td>
<td><code>        if i%2 == 1:</code></td>
</tr>
<tr>
<td><code>    return sum_of_odds</code></td>
<td><code>            sum_of_odds += i</code></td>
</tr>
<tr>
<td><code>    print(sum_odd(2,7))</code></td>
<td><code>        i += 1</code></td>
</tr>
<tr>
<td>الناتج</td>
<td><code>15</code></td>
</tr>
<tr>
<td></td>
<td><code>    print(sum_odd(2,7))</code></td>
</tr>
<tr>
<td></td>
<td>الناتج <code>15</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-49-python-tutor">Slide 49: <strong>Python Tutor</strong></h2>
<ul>
<li>أيضًا أداة ممتازة لتنقيح الأخطاء (<strong>debugging</strong>).</li>
</ul>
<h2 id="slide-50-big-idea-الفكرة-الكبرى"><bdi>Slide 50: <strong>Big idea </bdi>(الفكرة الكبرى)</strong></h2>
<p>اختبر الشيفرة كثيرًا. استخدم تعليمات الطباعة لتنقيح الأخطاء.</p>
<h2 id="slide-51-you-try-it-جرب-بنفسك"><bdi>Slide 51: <strong>You try it! </bdi>(جرّب بنفسك!)</strong></h2>
<ul>
<li>اكتب شيفرة تحقّق المواصفات التالية:</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">is_palindrome</span>(<span class="hljs-params">s</span>):
    <span class="hljs-string">&quot;&quot;&quot; s is a string
    Returns True if s is a palindrome and False otherwise
    &quot;&quot;&quot;</span>
</code></pre>
<p>مثلًا:</p>
<ul>
<li>إذا كان <code>s = &quot;222&quot;</code> يُعيد <code>True</code></li>
<li>إذا كان <code>s = &quot;2222&quot;</code> يُعيد <code>True</code></li>
<li>إذا كان <code>s = &quot;abc&quot;</code> يُعيد <code>False</code></li>
</ul>
<h2 id="slide-52-summary-الخلاصة"><bdi>Slide 52: <strong>Summary </bdi>(الخلاصة)</strong></h2>
<ul>
<li>
<p>تتيح لنا الدوال إخفاء التفاصيل عن المستخدم.</p>
</li>
<li>
<p>تلتقط الدوال حسابًا داخل صندوق أسود.</p>
</li>
<li>
<p>يكتب المبرمج الدوال بـ:</p>
<ul>
<li>صفر أو أكثر من المدخلات.</li>
<li>شيء يُعاد.</li>
</ul>
</li>
<li>
<p>الدالة لا تعمل إلاّ عند استدعائها.</p>
</li>
<li>
<p>يُستبدل استدعاء الدالة كاملًا بقيمة <code>return</code>.</p>
</li>
<li>
<p>فكّر في التعبيرات! وكيف تستبدل تعبيرًا كاملًا بالقيمة التي يُقيَّم إليها.</p>
</li>
</ul>
<h2 id="slide-53-mit-opencourseware-بيانات-النشر"><bdi>Slide 53: <strong>MIT OpenCourseWare </bdi>(بيانات النشر)</strong></h2>
<ul>
<li><a href="https://ocw.mit.edu">MIT OpenCourseWare</a></li>
<li>6.100L Introduction to Computer Science and Programming Using Python — Fall 2022.</li>
<li>للاستعلام عن كيفية الاستشهاد بهذه المواد أو عن <a href="https://ocw.mit.edu/terms">شروط الاستخدام</a>، زيارة: https://ocw.mit.edu/terms.</li>
</ul>
`,l={book:n,chapter:t,chapterTitle:d,slug:e,title:s,headings:o,html:i};export{n as book,t as chapter,d as chapterTitle,l as default,o as headings,i as html,e as slug,s as title};
