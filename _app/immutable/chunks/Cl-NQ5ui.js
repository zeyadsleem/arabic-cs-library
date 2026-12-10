const s="mit-6100l",n="lecture-25",a="المحاضرة 25: الرسم البياني (Plotting)",l="notes",e="المحاضرة 25: الرسم البياني (Plotting)",t=JSON.parse('[{"depth":2,"id":"sources-attribution-and-license-المصادر-والنسبة-والترخيص","text":"Sources, attribution and license (المصادر والنسبة والترخيص)"},{"depth":2,"id":"slide-1-plotting-الرسم-البياني","text":"Slide 1: Plotting (الرسم البياني)"},{"depth":2,"id":"slide-2-why-plotting-لماذا-نرسم","text":"Slide 2: why plotting? (لماذا نرسم؟)"},{"depth":2,"id":"slide-3-the-matplotlib-library-مكتبة-matplotlib","text":"Slide 3: the matplotlib library (مكتبة Matplotlib)"},{"depth":2,"id":"slide-4-a-simple-example-مثال-بسيط","text":"Slide 4: a simple example (مثال بسيط)"},{"depth":2,"id":"slide-5-plotting-the-data-رسم-البيانات","text":"Slide 5: plotting the data (رسم البيانات)"},{"depth":2,"id":"slide-6-an-example-مثال","text":"Slide 6: an example (مثال)"},{"depth":2,"id":"slide-7-the-order-of-the-points-matters-ترتيب-النقاط-مهم","text":"Slide 7: the order of the points matters (ترتيب النقاط مهم)"},{"depth":2,"id":"slide-8-an-unordered-example-مثال-غير-مرتب","text":"Slide 8: an unordered example (مثال غير مرتّب)"},{"depth":2,"id":"slide-9-scatter-plot-it-does-not-connect-the-data-points-الرسم-المبعثر-لا-يوصل-نقاط-البيانات","text":"Slide 9: scatter plot, it does not connect the data points (الرسم المبعثر لا يوصّل نقاط البيانات)"},{"depth":2,"id":"slide-10-showing-all-the-data-on-one-plot-إظهار-كل-البيانات-على-رسم-واحد","text":"Slide 10: showing all the data on one plot (إظهار كل البيانات على رسم واحد)"},{"depth":2,"id":"slide-11-producing-several-plots-إنتاج-عدة-رسوم-بيانية","text":"Slide 11: producing several plots (إنتاج عدّة رسوم بيانية)"},{"depth":2,"id":"slide-12-the-example-code-شيفرة-المثال","text":"Slide 12: the example code (شيفرة المثال)"},{"depth":2,"id":"slide-13-plotting-quad-عرض-quad","text":"Slide 13: plotting quad (عرض quad)"},{"depth":2,"id":"slide-14-plotting-cube-عرض-cube","text":"Slide 14: plotting cube (عرض cube)"},{"depth":2,"id":"slide-15-plotting-lin-عرض-lin","text":"Slide 15: plotting lin (عرض lin)"},{"depth":2,"id":"slide-16-plotting-expo-عرض-expo","text":"Slide 16: plotting expo (عرض expo)"},{"depth":2,"id":"slide-17-a-quotrealisticquot-example-مثال-واقعي","text":"Slide 17: a &quot;realistic&quot; example (مثال «واقعي»)"},{"depth":2,"id":"slide-18-a-quotrealisticquot-example-continued-مثال-واقعي-تابع","text":"Slide 18: a &quot;realistic&quot; example, continued (مثال «واقعي»، تابع)"},{"depth":2,"id":"slide-19-a-quotrealisticquot-example-continued-مثال-واقعي-تابع","text":"Slide 19: a &quot;realistic&quot; example, continued (مثال «واقعي»، تابع)"},{"depth":2,"id":"slide-20-a-quotrealisticquot-example-continued-مثال-واقعي-تابع","text":"Slide 20: a &quot;realistic&quot; example, continued (مثال «واقعي»، تابع)"},{"depth":2,"id":"slide-21-a-quotrealisticquot-example-continued-مثال-واقعي-تابع","text":"Slide 21: a &quot;realistic&quot; example, continued (مثال «واقعي»، تابع)"},{"depth":2,"id":"slide-22-adding-grid-lines-إضافة-خطوط-الشبكة","text":"Slide 22: adding grid lines (إضافة خطوط الشبكة)"},{"depth":2,"id":"slide-23-let-us-add-another-city-لنضف-مدينة-أخرى","text":"Slide 23: let us add another city (لنضف مدينة أخرى)"},{"depth":2,"id":"slide-24-but-where-am-i-لكن-أين-أنا","text":"Slide 24: but where am I? (لكن أين أنا؟)"},{"depth":2,"id":"slide-25-let-us-add-another-city-continued-لنضف-مدينة-أخرى-تابع","text":"Slide 25: let us add another city, continued (لنضف مدينة أخرى، تابع)"},{"depth":2,"id":"slide-26-a-plot-with-two-curves-رسم-بمنحنيين","text":"Slide 26: a plot with two curves (رسم بمنحنيين)"},{"depth":2,"id":"slide-27-controlling-the-parameters-التحكم-في-المعاملات","text":"Slide 27: controlling the parameters (التحكّم في المعاملات)"},{"depth":2,"id":"slide-28-controlling-colour-and-style-التحكم-في-اللون-والنمط","text":"Slide 28: controlling colour and style (التحكّم في اللون والنمط)"},{"depth":2,"id":"slide-29-controlling-colour-and-style-continued-التحكم-في-اللون-والنمط-تابع","text":"Slide 29: controlling colour and style, continued (التحكّم في اللون والنمط، تابع)"},{"depth":2,"id":"slide-30-using-keyword-arguments-استخدام-الكلمات-المفتاحية","text":"Slide 30: using keyword arguments (استخدام الكلمات المفتاحية)"},{"depth":2,"id":"slide-31-controlling-colour-and-style-continued-التحكم-في-اللون-والنمط-تابع","text":"Slide 31: controlling colour and style, continued (التحكّم في اللون والنمط، تابع)"},{"depth":2,"id":"slide-32-line-colour-and-marker-options-خيارات-الخط-واللون-والعلامة","text":"Slide 32: line, colour and marker options (خيارات الخط واللون والعلامة)"},{"depth":2,"id":"slide-33-controlling-colour-and-style-continued-التحكم-في-اللون-والنمط-تابع","text":"Slide 33: controlling colour and style, continued (التحكّم في اللون والنمط، تابع)"},{"depth":2,"id":"slide-34-with-markers-مع-العلامات","text":"Slide 34: with markers (مع العلامات)"},{"depth":2,"id":"slide-35-controlling-the-line-width-التحكم-في-عرض-الخط","text":"Slide 35: controlling the line width (التحكّم في عرض الخط)"},{"depth":2,"id":"slide-36-many-other-options-خيارات-أخرى-كثيرة","text":"Slide 36: many other options (خيارات أخرى كثيرة)"},{"depth":2,"id":"slide-37-plots-inside-plots-رسوم-داخل-رسوم","text":"Slide 37: plots inside plots (رسوم داخل رسوم)"},{"depth":2,"id":"slide-38-and-the-plot-thickens-ويتسع-الرسم","text":"Slide 38: and the plot thickens (ويتّسع الرسم)"},{"depth":2,"id":"slide-39-plots-inside-plots-continued-رسوم-داخل-رسوم-تابع","text":"Slide 39: plots inside plots, continued (رسوم داخل رسوم، تابع)"},{"depth":2,"id":"slide-40-and-the-plot-thickens-continued-ويتسع-الرسم-تابع","text":"Slide 40: and the plot thickens, continued (ويتّسع الرسم، تابع)"},{"depth":2,"id":"slide-41-many-subplots-كثير-من-الأجزاء-الفرعية","text":"Slide 41: many subplots (كثير من الأجزاء الفرعية)"},{"depth":2,"id":"slide-42-and-the-plot-thickens-continued-ويتسع-الرسم-تابع","text":"Slide 42: and the plot thickens, continued (ويتّسع الرسم، تابع)"},{"depth":2,"id":"slide-43-the-population-of-the-united-states-an-example-سكان-الولايات-المتحدة-مثال","text":"Slide 43: the population of the United States: an example (سكان الولايات المتحدة: مثال)"},{"depth":2,"id":"slide-44-a-more-interesting-example-مثال-أكثر-إثارة-للاهتمام","text":"Slide 44: a more interesting example (مثال أكثر إثارة للاهتمام)"},{"depth":2,"id":"slide-45-the-input-file-ملف-الإدخال","text":"Slide 45: the input file (ملف الإدخال)"},{"depth":2,"id":"slide-46-plotting-the-data-رسم-البيانات","text":"Slide 46: plotting the data (رسم البيانات)"},{"depth":2,"id":"slide-47-population-growth-نمو-السكان","text":"Slide 47: population growth (نمو السكان)"},{"depth":2,"id":"slide-48-changing-the-scale-تغيير-المقياس","text":"Slide 48: changing the scale (تغيير المقياس)"},{"depth":2,"id":"slide-49-population-growth-continued-نمو-السكان-تابع","text":"Slide 49: population growth, continued (نمو السكان، تابع)"},{"depth":2,"id":"slide-50-which-did-you-find-more-useful-أيهما-وجدته-أكثر-إفادة","text":"Slide 50: which did you find more useful? (أيّهما وجدته أكثر إفادة؟)"},{"depth":2,"id":"slide-51-the-population-of-countries-an-example-سكان-الدول-مثال","text":"Slide 51: the population of countries: an example (سكان الدول: مثال)"},{"depth":2,"id":"slide-52-the-data-file-ملف-البيانات","text":"Slide 52: the data file (ملف البيانات)"},{"depth":2,"id":"slide-53-loading-and-plotting-the-data-تحميل-البيانات-ورسمها","text":"Slide 53: loading and plotting the data (تحميل البيانات ورسمها)"},{"depth":2,"id":"slide-54-population-sizes-أحجام-السكان","text":"Slide 54: population sizes (أحجام السكان)"},{"depth":2,"id":"slide-55-a-strange-finding-the-first-digits-تحقيق-غريب-الخانات-الأولى","text":"Slide 55: a strange finding: the first digits (تحقيق غريب: الخانات الأولى)"},{"depth":2,"id":"slide-56-the-frequency-of-each-digit-تكرار-كل-خانة","text":"Slide 56: the frequency of each digit (تكرار كل خانة)"},{"depth":2,"id":"slide-57-comparing-cities-an-example-مقارنة-المدن-مثال","text":"Slide 57: comparing cities: an example (مقارنة المدن: مثال)"},{"depth":2,"id":"slide-58-an-extended-example-مثال-موسع","text":"Slide 58: an extended example (مثال موسّع)"},{"depth":2,"id":"slide-59-the-data-file-ملف-البيانات","text":"Slide 59: the data file (ملف البيانات)"},{"depth":2,"id":"slide-60-temperaturescsv-extracting-the-data-استخراج-البيانات","text":"Slide 60: temperatures.csv: extracting the data (استخراج البيانات)"},{"depth":2,"id":"slide-61-average-temperatures-متوسطات-الحرارة","text":"Slide 61: average temperatures (متوسطات الحرارة)"},{"depth":2,"id":"slide-62-and-the-temperature-is-ودرجة-الحرارة-هي","text":"Slide 62: and the temperature is… (ودرجة الحرارة هي…)"},{"depth":2,"id":"slide-63-but-the-more-interesting-thing-is-change-over-time-لكن-الأكثر-إثارة-هو-النظر-في-التغير-عبر-الزمن","text":"Slide 63: but the more interesting thing is change over time (لكن الأكثر إثارة هو النظر في التغيّر عبر الزمن)"},{"depth":2,"id":"slide-64-but-the-more-interesting-thing-is-change-over-time-continued-لكن-الأكثر-إثارة-هو-النظر-في-التغير-عبر-الزمن-تابع","text":"Slide 64: but the more interesting thing is change over time, continued (لكن الأكثر إثارة هو النظر في التغيّر عبر الزمن، تابع)"},{"depth":2,"id":"slide-65-quotthe-kid-is-cold-outsidequot-الطفل-بارد-في-الخارج","text":"Slide 65: &quot;the kid is cold outside!&quot; («الطفل بارد في الخارج!»)"},{"depth":2,"id":"slide-66-but-what-is-variation-لكن-ما-معنى-التباين","text":"Slide 66: but what is variation? (لكن ما معنى التباين؟)"},{"depth":2,"id":"slide-67-but-what-is-variation-continued-لكن-ما-معنى-التباين-تابع","text":"Slide 67: but what is variation? continued (لكن ما معنى التباين؟، تابع)"},{"depth":2,"id":"slide-68-examples-from-some-cities-أمثلة-على-بعض-المدن","text":"Slide 68: examples from some cities (أمثلة على بعض المدن)"},{"depth":2,"id":"slide-69-use-the-same-range-on-the-vertical-axis-for-all-the-plots-استخدم-المدى-نفسه-على-المحور-الرأسي-لكل-الرسوم","text":"Slide 69: use the same range on the vertical axis for all the plots (استخدم المدى نفسه على المحور الرأسي لكل الرسوم)"},{"depth":2,"id":"slide-70-a-better-comparison-between-cities-مقارنة-أفضل-بين-المدن","text":"Slide 70: a better comparison between cities (مقارنة أفضل بين المدن)"},{"depth":2,"id":"slide-71-how-many-days-was-it-in-1961-كم-يوما-كانت-حرارته-في-1961","text":"Slide 71: how many days was it…? in 1961? (كم يومًا كانت حرارته…؟ في 1961؟)"},{"depth":2,"id":"slide-72-how-many-days-was-it-in-1961-continued-كم-يوما-كانت-حرارته-في-1961-تابع","text":"Slide 72: how many days was it…? in 1961? continued (كم يومًا كانت حرارته…؟ في 1961؟، تابع)"},{"depth":2,"id":"slide-73-is-san-diego-boring-هل-san-diego-مملة","text":"Slide 73: is San Diego boring? (هل San Diego مملّة؟)"},{"depth":2,"id":"slide-74-change-over-time-التغير-عبر-الزمن","text":"Slide 74: change over time? (التغيّر عبر الزمن؟)"},{"depth":2,"id":"slide-75-overlay-bar-charts-تراكب-الأعمدة","text":"Slide 75: overlay bar charts (تراكب الأعمدة)"},{"depth":2,"id":"slide-76-or-you-can-plot-them-separately-أو-يمكن-الرسم-على-حدة","text":"Slide 76: or you can plot them separately (أو يمكن الرسم على حدة)"},{"depth":2,"id":"slide-77-many-other-things-can-be-controlled-يمكن-التحكم-في-أشياء-كثيرة-أخرى","text":"Slide 77: many other things can be controlled (يمكن التحكّم في أشياء كثيرة أخرى)"},{"depth":2,"id":"slide-78-mit-opencourseware","text":"Slide 78: MIT OpenCourseWare"},{"depth":2,"id":"the-full-code-file-lec25py-ملف-الشيفرة-الكامل","text":"The full code file, lec25.py (ملف الشيفرة الكامل)"}]'),i=`<h1><bdi>Plotting </bdi>(الرسم البياني)</h1>
<h2 id="sources-attribution-and-license-المصادر-والنسبة-والترخيص"><bdi>Sources, attribution and license </bdi>(المصادر والنسبة والترخيص)</h2>
<blockquote>
<p>Ana Bell. 6.100L Introduction to CS and Programming using Python, Fall 2022. Massachusetts Institute of Technology: MIT OpenCourseWare, https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/. License: CC BY-NC-SA 4.0.</p>
</blockquote>
<ul>
<li>صفحة المحاضرة على MIT OpenCourseWare: https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-25-plotting/</li>
<li>ملف الشرائح (صفحة الوصف): https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec25_pdf/</li>
<li>ملف الشرائح (PDF مباشر): https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec25.pdf</li>
<li>ملف الشيفرة: https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec25_code_zip/</li>
<li>تفريغ المحاضرة على MIT OpenCourseWare (بالإنجليزية): https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec25/</li>
<li>الترخيص: CC BY-NC-SA 4.0 — https://creativecommons.org/licenses/by-nc-sa/4.0/</li>
<li>شروط الاستخدام في MIT OpenCourseWare: https://ocw.mit.edu/terms/</li>
</ul>
<p><strong>منهج الترجمة:</strong> نُقلت هذه المحاضرة ترجمةً عربية كاملة أمينة لشرائح MIT الأصلية تحت رخصة CC BY-NC-SA 4.0، التي تسمح بإعادة التوزيع مع الإسناد وذكر التغييرات وبشرط الاستخدام غير التجاري وأن تُوزَّع كل ترجمة مشتقّة تحت الرخصة نفسها. ملف هذه المحاضرة لا يحمل أي إشعار حقوق طرف ثالث؛ لذلك تُعرض أسفل كل عنوان صورة الشريحة الأصلية كاملةً كما وردت في ملف MIT، ويليها النصّ العربي لمحتواها. أُبقيت الشيفرة وأسماء دوال matplotlib بالإنجليزية كما هي، وأُلحق في نهاية الصفحة ملف الشيفرة الكامل <code>lec25.py</code> كما نشرته MIT؛ إذ إن الشيفرة المعروضة داخل الشرائح جزءٌ من صورها لا نصًّا مستخرَجًا. أسماء ملفات البيانات في الشرائح (<code>USPopulation.txt</code> و<code>countryPops.txt</code> و<code>temperatures.csv</code>) تظهر داخل حزمة الشيفرة بالأسماء <code>lec25_USPopulation.txt</code> و<code>lec25_countryPops.txt</code> و<code>lec25_temperatures.csv</code>.</p>
<h2 id="slide-1-plotting-الرسم-البياني"><bdi>Slide 1: <strong>Plotting </bdi>(الرسم البياني)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-01.webp" alt="الشريحة 1: Plotting (الرسم البياني)"></p>
<p>هذه المحاضرة عن الرسم البياني. يُرفق ملف الشرائح وملفات <code>.py</code> للمتابعة جنبًا إلى جنب.</p>
<h2 id="slide-2-why-plotting-لماذا-نرسم"><bdi>Slide 2: <strong>why plotting? </bdi>(لماذا نرسم؟)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-02.webp" alt="الشريحة 2: لماذا نرسم؟"></p>
<ul>
<li>عاجلًا أم آجلًا، سيحتاج الجميع إلى إنتاج رسوم بيانية.</li>
<li>تساعدنا على <strong>visualize data (تصوّر البيانات)</strong> لرؤية الاتجاهات، وطرح أسئلة حاسوبية نختبرها.</li>
<li>إن التحقت بمقرر 6.100B فستستخدمها على نطاق واسع.</li>
<li>أمّا من يغادرنا بعد الأسبوع المقبل فهذه طريقة قيّمة لتصوّر البيانات.</li>
<li>هذا مثال على الاستفادة من مكتبة موجودة بدل كتابة <strong>procedures (الإجراءات)</strong> من الصفر.</li>
<li>تقدّم Python مكتبات من أجل:
<ul>
<li><strong>Plotting (الرسم البياني)</strong></li>
<li><strong>Numerical computation (الحساب العددي)</strong></li>
<li><strong>Stochastic computation (الحساب العشوائي)</strong></li>
<li>وغيرها كثير.</li>
</ul>
</li>
</ul>
<h2 id="slide-3-the-matplotlib-library-مكتبة-matplotlib"><bdi>Slide 3: <strong>the matplotlib library </bdi>(مكتبة Matplotlib)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-03.webp" alt="الشريحة 3: مكتبة Matplotlib"></p>
<ul>
<li>يمكن استيراد المكتبة إلى بيئة الحساب:</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">import</span> matplotlib.pyplot <span class="hljs-keyword">as</span> plt
</code></pre>
<ul>
<li>يتيح هذا للشيفرة الإشارة إلى إجراءات المكتبة بالشكل <code>plt.&lt;processName&gt;</code>.</li>
<li>يوفّر الوصول إلى مجموعة موجودة من إجراءات الرسوم البيانية.</li>
<li>سنعرض اليوم بعض الأمثلة البسيطة فقط، ومعلومات إضافية كثيرة متاحة في التوثيق المرتبط بـ matplotlib.</li>
<li>سترى أمثلة وتفاصيل أخرى كثيرة لهذه الأفكار إن أخذت مقرر 6.100B.</li>
</ul>
<h2 id="slide-4-a-simple-example-مثال-بسيط"><bdi>Slide 4: <strong>a simple example </bdi>(مثال بسيط)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-04.webp" alt="الشريحة 4: مثال بسيط"></p>
<p>الفكرة: أنشئ دوالًا مختلفة لمتغيّر <code>n</code>، ثم صوّر الفروق بينها.</p>
<h2 id="slide-5-plotting-the-data-رسم-البيانات"><bdi>Slide 5: <strong>plotting the data </bdi>(رسم البيانات)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-05.webp" alt="الشريحة 5: رسم البيانات"></p>
<ul>
<li>لتوليد رسم بياني:</li>
</ul>
<pre><code class="language-python">plt.plot(&lt;x values&gt;, &lt;y values&gt;)
</code></pre>
<ul>
<li>الوسائط قوائم (أو تسلسلات) من الأعداد.</li>
<li>يجب أن تكون القائمتان بالطول نفسه.</li>
<li>يولّد سلسلة قيم <code>&lt;x, y&gt;</code> على شبكة <strong>Cartesian grid (إحداثيات كارتزية)</strong>.</li>
<li>تُرسم بالترتيب ثم تُوصَل بخطوط.</li>
<li>يمكن تغيير سطر أوامر iPython ليولّد الرسوم في نافذة جديدة، عبر Preferences:
<ul>
<li>مضمّنة <strong>Inline in the console (داخل السطر)</strong>.</li>
<li>في <strong>In a new window (نافذة جديدة)</strong>.</li>
</ul>
</li>
</ul>
<h2 id="slide-6-an-example-مثال"><bdi>Slide 6: <strong>an example </bdi>(مثال)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-06.webp" alt="الشريحة 6: مثال"></p>
<p>لاحظ كيف يملأ <code>matplotlib</code> <strong>frame (الإطار)</strong> تلقائيًا.</p>
<h2 id="slide-7-the-order-of-the-points-matters-ترتيب-النقاط-مهم"><bdi>Slide 7: <strong>the order of the points matters </bdi>(ترتيب النقاط مهم)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-07.webp" alt="الشريحة 7: ترتيب النقاط مهم"></p>
<ul>
<li>لنفرض أنني أنشأت مجموعة قيم لـ <code>n</code> و لـ <code>n2</code>، لكن بترتيب عشوائي.</li>
<li>ترسم Python باستخدام ترتيب النقاط وتوصيل النقاط المتتالية.</li>
</ul>
<h2 id="slide-8-an-unordered-example-مثال-غير-مرتب"><bdi>Slide 8: <strong>an unordered example </bdi>(مثال غير مرتّب)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-08.webp" alt="الشريحة 8: مثال غير مرتّب"></p>
<p>صورة تُظهر كيف يبدو الرسم حين تكون نقاط <code>n</code> غير مرتّبة.</p>
<h2 id="slide-9-scatter-plot-it-does-not-connect-the-data-points-الرسم-المبعثر-لا-يوصل-نقاط-البيانات"><bdi>Slide 9: <strong>scatter plot, it does not connect the data points </bdi>(الرسم المبعثر لا يوصّل نقاط البيانات)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-09.webp" alt="الشريحة 9: Scatter Plot (الرسم المبعثر) لا يوصّل نقاط البيانات"></p>
<p>صورة توضّح الفرق: <code>plt.scatter</code> يرسم النقاط فقط بلا خطوط وصل.</p>
<h2 id="slide-10-showing-all-the-data-on-one-plot-إظهار-كل-البيانات-على-رسم-واحد"><bdi>Slide 10: <strong>showing all the data on one plot </bdi>(إظهار كل البيانات على رسم واحد)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-10.webp" alt="الشريحة 10: إظهار كل البيانات على رسم واحد"></p>
<p>صورة تُظهر ما يحدث عند جمع كل البيانات في رسم بياني واحد.</p>
<h2 id="slide-11-producing-several-plots-إنتاج-عدة-رسوم-بيانية"><bdi>Slide 11: <strong>producing several plots </bdi>(إنتاج عدّة رسوم بيانية)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-11.webp" alt="الشريحة 11: إنتاج عدّة رسوم بيانية"></p>
<ul>
<li>لنرسم كلًّا منها في إطار/نافذة منفصلة. نستدعي:</li>
</ul>
<pre><code class="language-python">plt.figure(&lt;arg&gt;)
</code></pre>
<ul>
<li>ينشئ عرضًا جديدًا بهذا الاسم إن لم يكن موجودًا.</li>
<li>وإذا كان هناك عرض بهذا الاسم، فإعادة فتحه لمعالجة إضافية.</li>
</ul>
<h2 id="slide-12-the-example-code-شيفرة-المثال"><bdi>Slide 12: <strong>the example code </bdi>(شيفرة المثال)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-12.webp" alt="الشريحة 12: شيفرة المثال"></p>
<p>تعرض الشريحة شيفرة المثال الكاملة التي تُنتج الرسوم الأربعة التالية، وهي ضمن ملف <code>lec25.py</code> الملحق في نهاية الصفحة.</p>
<h2 id="slide-13-plotting-quad-عرض-quad"><bdi>Slide 13: <strong>plotting <code>quad</code> </bdi>(عرض <code>quad</code>)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-13.webp" alt="الشريحة 13: عرض "></p>
<p>صورة الرسم البياني للدالة التربيعية.</p>
<h2 id="slide-14-plotting-cube-عرض-cube"><bdi>Slide 14: <strong>plotting <code>cube</code> </bdi>(عرض <code>cube</code>)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-14.webp" alt="الشريحة 14: عرض "></p>
<p>صورة الرسم البياني للدالة التكعيبية.</p>
<h2 id="slide-15-plotting-lin-عرض-lin"><bdi>Slide 15: <strong>plotting <code>lin</code> </bdi>(عرض <code>lin</code>)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-15.webp" alt="الشريحة 15: عرض "></p>
<p>صورة الرسم البياني للدالة الخطّية.</p>
<h2 id="slide-16-plotting-expo-عرض-expo"><bdi>Slide 16: <strong>plotting <code>expo</code> </bdi>(عرض <code>expo</code>)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-16.webp" alt="الشريحة 16: عرض "></p>
<p>لاحظ كيف يوسّع <code>matplotlib</code> المقياس تلقائيًا ليلائم الرسمين داخل الإطار.</p>
<h2 id="slide-17-a-quotrealisticquot-example-مثال-واقعي"><bdi>Slide 17: <strong>a &quot;realistic&quot; example </bdi>(مثال «واقعي»)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-17.webp" alt="الشريحة 17: مثال «واقعي»"></p>
<p>اختارت <code>matplotlib</code> تلقائيًا مقياسَي <code>x</code> و <code>y</code> الأنسب للبيانات.</p>
<h2 id="slide-18-a-quotrealisticquot-example-continued-مثال-واقعي-تابع"><bdi>Slide 18: <strong>a &quot;realistic&quot; example, continued </bdi>(مثال «واقعي»، تابع)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-18.webp" alt="الشريحة 18: مثال «واقعي»"></p>
<p>صورة تالية من تسلسل المثال الواقعي.</p>
<h2 id="slide-19-a-quotrealisticquot-example-continued-مثال-واقعي-تابع"><bdi>Slide 19: <strong>a &quot;realistic&quot; example, continued </bdi>(مثال «واقعي»، تابع)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-19.webp" alt="الشريحة 19: مثال «واقعي»"></p>
<p>صورة تالية من تسلسل المثال الواقعي.</p>
<h2 id="slide-20-a-quotrealisticquot-example-continued-مثال-واقعي-تابع"><bdi>Slide 20: <strong>a &quot;realistic&quot; example, continued </bdi>(مثال «واقعي»، تابع)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-20.webp" alt="الشريحة 20: مثال «واقعي»"></p>
<p>صورة تالية من تسلسل المثال الواقعي.</p>
<h2 id="slide-21-a-quotrealisticquot-example-continued-مثال-واقعي-تابع"><bdi>Slide 21: <strong>a &quot;realistic&quot; example, continued </bdi>(مثال «واقعي»، تابع)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-21.webp" alt="الشريحة 21: مثال «واقعي»"></p>
<p>صورة تالية من تسلسل المثال الواقعي.</p>
<h2 id="slide-22-adding-grid-lines-إضافة-خطوط-الشبكة"><bdi>Slide 22: <strong>adding grid lines </bdi>(إضافة خطوط الشبكة)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-22.webp" alt="الشريحة 22: إضافة خطوط الشبكة"></p>
<p>يمكن التبديل <strong>grid lines (بخطوط الشبكة)</strong> تشغيلًا وإيقافًا عبر:</p>
<pre><code class="language-python">plt.grid()
</code></pre>
<h2 id="slide-23-let-us-add-another-city-لنضف-مدينة-أخرى"><bdi>Slide 23: <strong>let us add another city </bdi>(لنضف مدينة أخرى)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-23.webp" alt="الشريحة 23: لنضف مدينة أخرى"></p>
<p>تعرض الشريحة شيفرة إضافة مدينة ثانية إلى الرسم بوسم (<code>label</code>) خاص بها.</p>
<h2 id="slide-24-but-where-am-i-لكن-أين-أنا"><bdi>Slide 24: <strong>but where am I? </bdi>(لكن أين أنا؟)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-24.webp" alt="الشريحة 24: لكن أين أنا؟"></p>
<p>صورة الرسم بعد إضافة المدينة الثانية، مع إبراز السؤال: أين الأشهر على المحور الأفقي، وأين درجات الحرارة على المحور الرأسي؟</p>
<h2 id="slide-25-let-us-add-another-city-continued-لنضف-مدينة-أخرى-تابع"><bdi>Slide 25: <strong>let us add another city, continued </bdi>(لنضف مدينة أخرى، تابع)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-25.webp" alt="الشريحة 25: لنضف مدينة أخرى"></p>
<p>تعرض الشريحة شيفرة إضافة مدينة ثالثة ثم تحديد موضع مفتاح الرسم (<code>legend</code>).</p>
<h2 id="slide-26-a-plot-with-two-curves-رسم-بمنحنيين"><bdi>Slide 26: <strong>a plot with two curves </bdi>(رسم بمنحنيين)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-26.webp" alt="الشريحة 26: رسم بمنحنيين"></p>
<p>لاحظ: اختارت Python ألوانًا مختلفة لكل رسم؛ يمكننا تحديدها إن أردنا.</p>
<h2 id="slide-27-controlling-the-parameters-التحكم-في-المعاملات"><bdi>Slide 27: <strong>controlling the parameters </bdi>(التحكّم في المعاملات)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-27.webp" alt="الشريحة 27: التحكّم في المعاملات"></p>
<ul>
<li>لنفرض أننا نريد التحكّم في تفاصيل العروض. أمثلة:
<ul>
<li>تغيير لون مجموعة بيانات أو نمطها.</li>
<li>تغيير عرض الخطوط أو أبعاد العروض.</li>
<li>استخدام <strong>subplots (الأجزاء الفرعية)</strong>.</li>
</ul>
</li>
<li>يمكن تمرير وسيط «صيغة» (format) إلى <code>plot</code>:
<ul>
<li><code>marker</code>، <code>line</code>، <code>color</code>.</li>
</ul>
</li>
<li>يمكن تخطّي أيّ من هذه الاختيارات، فيأخذ <code>plot</code> القيمة الافتراضية.</li>
<li>الترتيب لا يهمّ، إذ لا التباس بين الرموز.</li>
</ul>
<h2 id="slide-28-controlling-colour-and-style-التحكم-في-اللون-والنمط"><bdi>Slide 28: <strong>controlling colour and style </bdi>(التحكّم في اللون والنمط)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-28.webp" alt="الشريحة 28: التحكّم في اللون والنمط"></p>
<p>تعرض الشريحة شيفرة تغيير اللون والنمط بمعاملات موضعية مختصرة (<code>'b-'</code> و<code>'r--'</code> و<code>'g-.'</code>).</p>
<h2 id="slide-29-controlling-colour-and-style-continued-التحكم-في-اللون-والنمط-تابع"><bdi>Slide 29: <strong>controlling colour and style, continued </bdi>(التحكّم في اللون والنمط، تابع)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-29.webp" alt="الشريحة 29: التحكّم في اللون والنمط"></p>
<p>صورة أخرى للتحكّم في اللون والأسلوب.</p>
<h2 id="slide-30-using-keyword-arguments-استخدام-الكلمات-المفتاحية"><bdi>Slide 30: <strong>using keyword arguments </bdi>(استخدام الكلمات المفتاحية)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-30.webp" alt="الشريحة 30: استخدام الكلمات المفتاحية"></p>
<p>تعرض الشريحة الشيفرة نفسها بوسائط مسمّاة بالكلمات المفتاحية (<code>color</code> و<code>linestyle</code> و<code>label</code>).</p>
<h2 id="slide-31-controlling-colour-and-style-continued-التحكم-في-اللون-والنمط-تابع"><bdi>Slide 31: <strong>controlling colour and style, continued </bdi>(التحكّم في اللون والنمط، تابع)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-31.webp" alt="الشريحة 31: التحكّم في اللون والنمط"></p>
<p>صورة أخرى للتحكّم في اللون والنمط.</p>
<h2 id="slide-32-line-colour-and-marker-options-خيارات-الخط-واللون-والعلامة"><bdi>Slide 32: <strong>line, colour and marker options </bdi>(خيارات الخط واللون والعلامة)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-32.webp" alt="الشريحة 32: خيارات الخط واللون والعلامة"></p>
<p>****Line Style (نمط الخط)<strong>:</strong></p>
<table>
<thead>
<tr>
<th>الرمز</th>
<th>المعنى</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>-</code></td>
<td><strong>solid line (خط متصل)</strong></td>
</tr>
<tr>
<td><code>--</code></td>
<td><strong>dashed line (خط متقطّع)</strong></td>
</tr>
<tr>
<td><code>-.</code></td>
<td>خط منقّط <strong>dash dot line (مع شرطة)</strong></td>
</tr>
<tr>
<td><code>:</code></td>
<td><strong>dotted line (خط منقّط)</strong></td>
</tr>
</tbody>
</table>
<p><strong><strong>Color Options (خيارات اللون)</strong> — وهناك المزيد:</strong></p>
<table>
<thead>
<tr>
<th>الرمز</th>
<th>اللون</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>b</code></td>
<td><strong>blue (أزرق)</strong></td>
</tr>
<tr>
<td><code>g</code></td>
<td><strong>green (أخضر)</strong></td>
</tr>
<tr>
<td><code>r</code></td>
<td><strong>red (أحمر)</strong></td>
</tr>
<tr>
<td><code>c</code></td>
<td><strong>cyan (سماوي)</strong></td>
</tr>
<tr>
<td><code>m</code></td>
<td><strong>magenta (أرجواني)</strong></td>
</tr>
<tr>
<td><code>y</code></td>
<td><strong>yellow (أصفر)</strong></td>
</tr>
<tr>
<td><code>k</code></td>
<td><strong>black (أسود)</strong></td>
</tr>
<tr>
<td><code>w</code></td>
<td><strong>white (أبيض)</strong></td>
</tr>
</tbody>
</table>
<p><strong><strong>Marker Options (خيارات العلامة)</strong> — وهناك المزيد:</strong></p>
<table>
<thead>
<tr>
<th>الرمز</th>
<th>العلامة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>.</code></td>
<td><strong>point (نقطة)</strong></td>
</tr>
<tr>
<td><code>o</code></td>
<td><strong>circle (دائرة)</strong></td>
</tr>
<tr>
<td><code>v</code></td>
<td>مثلث <strong>triangle down (المثلث لأسفل)</strong></td>
</tr>
<tr>
<td><code>^</code></td>
<td>مثلث <strong>triangle up (متجه لأعلى)</strong></td>
</tr>
<tr>
<td><code>*</code></td>
<td><strong>star (نجمة)</strong></td>
</tr>
</tbody>
</table>
<h2 id="slide-33-controlling-colour-and-style-continued-التحكم-في-اللون-والنمط-تابع"><bdi>Slide 33: <strong>controlling colour and style, continued </bdi>(التحكّم في اللون والنمط، تابع)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-33.webp" alt="الشريحة 33: التحكّم في اللون والنمط"></p>
<p>تعرض الشريحة الشيفرة نفسها بمعاملات موضعية مختصرة مع العلامات (<code>'.b-'</code> و<code>'or--'</code> و<code>'*g-.'</code>).</p>
<h2 id="slide-34-with-markers-مع-العلامات"><bdi>Slide 34: <strong>with markers </bdi>(مع العلامات)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-34.webp" alt="الشريحة 34: مع العلامات"></p>
<p>لاحظ كيف صارت النقاط الفعلية المرسومة مُعلَّمة الآن.</p>
<h2 id="slide-35-controlling-the-line-width-التحكم-في-عرض-الخط"><bdi>Slide 35: <strong>controlling the line width </bdi>(التحكّم في عرض الخط)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-35.webp" alt="الشريحة 35: التحكّم في عرض الخط"></p>
<p>تعرض الشريحة شيفرة تغيير عرض الخط بكلمة <code>linewidth</code> المفتاحية (2 و10 و20).</p>
<h2 id="slide-36-many-other-options-خيارات-أخرى-كثيرة"><bdi>Slide 36: <strong>many other options </bdi>(خيارات أخرى كثيرة)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-36.webp" alt="الشريحة 36: خيارات أخرى كثيرة"></p>
<p>تُظهر الشريحة الرسم بعد تغيير عرض الخطوط.</p>
<h2 id="slide-37-plots-inside-plots-رسوم-داخل-رسوم"><bdi>Slide 37: <strong>plots inside plots </bdi>(رسوم داخل رسوم)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-37.webp" alt="الشريحة 37: رسوم داخل رسوم"></p>
<p>تعرض الشريحة شيفرة رسمين فوق بعضهما في نافذة واحدة، بدءًا بالجزء الأول <code>plt.subplot(2,1,1)</code>.</p>
<h2 id="slide-38-and-the-plot-thickens-ويتسع-الرسم"><bdi>Slide 38: <strong>and the plot thickens </bdi>(ويتّسع الرسم)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-38.webp" alt="الشريحة 38: ويتّسع الرسم"></p>
<p>لكن هل يمكن أن يكون هذا مضلِّلًا؟ مقاييس <code>Y</code> مختلفة!</p>
<h2 id="slide-39-plots-inside-plots-continued-رسوم-داخل-رسوم-تابع"><bdi>Slide 39: <strong>plots inside plots, continued </bdi>(رسوم داخل رسوم، تابع)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-39.webp" alt="الشريحة 39: رسوم داخل رسوم"></p>
<p>تعرض الشريحة الجزء الثاني من الشيفرة نفسها (<code>plt.subplot(2,1,2)</code>).</p>
<h2 id="slide-40-and-the-plot-thickens-continued-ويتسع-الرسم-تابع"><bdi>Slide 40: <strong>and the plot thickens, continued </bdi>(ويتّسع الرسم، تابع)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-40.webp" alt="الشريحة 40: ويتّسع الرسم"></p>
<p>تُظهر الشريحة الرسم البياني بعد تقسيم النافذة إلى جزأين فوق بعضهما.</p>
<h2 id="slide-41-many-subplots-كثير-من-الأجزاء-الفرعية"><bdi>Slide 41: <strong>many subplots </bdi>(كثير من الأجزاء الفرعية)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-41.webp" alt="الشريحة 41: كثير من الأجزاء الفرعية"></p>
<p>تعرض الشريحة شيفرة شبكة من الأجزاء الفرعية بأربع نوافذ، من <code>plt.subplot(2,2,1)</code> إلى <code>plt.subplot(2,2,3)</code>.</p>
<h2 id="slide-42-and-the-plot-thickens-continued-ويتسع-الرسم-تابع"><bdi>Slide 42: <strong>and the plot thickens, continued </bdi>(ويتّسع الرسم، تابع)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-42.webp" alt="الشريحة 42: ويتّسع الرسم"></p>
<p>تُظهر الشريحة الشبكة النهائية بأربعة أجزاء فرعية في نافذة واحدة.</p>
<h2 id="slide-43-the-population-of-the-united-states-an-example-سكان-الولايات-المتحدة-مثال"><bdi>Slide 43: <strong>the population of the United States: an example </bdi>(سكان الولايات المتحدة: مثال)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-43.webp" alt="الشريحة 43: سكان الولايات المتحدة — مثال"></p>
<p>شريحة فاصلة تعلن مثالًا جديدًا.</p>
<h2 id="slide-44-a-more-interesting-example-مثال-أكثر-إثارة-للاهتمام"><bdi>Slide 44: <strong>a more interesting example </bdi>(مثال أكثر إثارة للاهتمام)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-44.webp" alt="الشريحة 44: مثال أكثر إثارة للاهتمام"></p>
<ul>
<li>لنجرّب رسم بيانات أكثر تعقيدًا.</li>
<li>زوّدنا ملفًا فيه عدد سكان الولايات المتحدة مسجَّلًا كل 10 أعوام على مدى أربعة قرون.</li>
<li>نودّ استخدام الرسم لفحص تلك البيانات.</li>
<li>نستخدم الرسم للمساعدة على تصوّر الاتجاهات فيها.</li>
<li>نستخدم الرسم لطرح أسئلة يمكن اختبارها حسابيًا (وسترى المزيد من هذا إن أخذت مقرر 6.100B).</li>
</ul>
<h2 id="slide-45-the-input-file-ملف-الإدخال"><bdi>Slide 45: <strong>the input file </bdi>(ملف الإدخال)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-45.webp" alt="الشريحة 45: ملف الإدخال"></p>
<p>اسم الملف <code>USPopulation.txt</code>، ويحتوي على قائمة بأرقام السكان.</p>
<h2 id="slide-46-plotting-the-data-رسم-البيانات"><bdi>Slide 46: <strong>plotting the data </bdi>(رسم البيانات)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-46.webp" alt="الشريحة 46: رسم البيانات"></p>
<p>تعرض الشريحة شيفرة قراءة الملف ورسم بياناته.</p>
<h2 id="slide-47-population-growth-نمو-السكان"><bdi>Slide 47: <strong>population growth </bdi>(نمو السكان)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-47.webp" alt="الشريحة 47: نمو السكان"></p>
<ul>
<li>تصوّر البيانات قد يكشف أمورًا لا تُرى بسهولة في البيانات الخام.</li>
<li>«ماذا يحدث في السنوات المبكّرة؟»</li>
<li>«هل يمكنني تصوّر هذا بطريقة مختلفة؟»</li>
<li>أثر الحرب العالمية الثانية.</li>
<li>أثر الحرب الأهلية.</li>
</ul>
<h2 id="slide-48-changing-the-scale-تغيير-المقياس"><bdi>Slide 48: <strong>changing the scale </bdi>(تغيير المقياس)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-48.webp" alt="الشريحة 48: تغيير المقياس"></p>
<p><strong>log scale (المقياس اللوغاريتمي)</strong> يعني أن كل زيادة على المحور تقابل زيادة أُسّية في الحجم، بينما في المقياس العادي كل زيادة تقابل زيادة خطّية في الحجم.</p>
<h2 id="slide-49-population-growth-continued-نمو-السكان-تابع"><bdi>Slide 49: <strong>population growth, continued </bdi>(نمو السكان، تابع)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-49.webp" alt="الشريحة 49: نمو السكان"></p>
<ul>
<li>«ماذا يعني النمو الخطّي على مقياس لوغاريتمي؟»</li>
<li>«يمكننا الآن أن نرى أن نموًّا حدث في وقت مبكّر، وسرعته كانت في الواقع أسرع من السنوات اللاحقة.»</li>
</ul>
<h2 id="slide-50-which-did-you-find-more-useful-أيهما-وجدته-أكثر-إفادة"><bdi>Slide 50: <strong>which did you find more useful? </bdi>(أيّهما وجدته أكثر إفادة؟)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-50.webp" alt="الشريحة 50: أيّهما وجدته أكثر إفادة؟"></p>
<ul>
<li>تغيير <strong>visualization (طريقة التصوّر)</strong> قد يكشف اتجاهات في البيانات لا تُرى بالرسم القياسي.</li>
<li>التصوّر يطرح أسئلة، مثل: بالنظر إلى العين، يبدو أن هناك ثلاث فترات نمو أُسّية مختلفة.</li>
</ul>
<h2 id="slide-51-the-population-of-countries-an-example-سكان-الدول-مثال"><bdi>Slide 51: <strong>the population of countries: an example </bdi>(سكان الدول: مثال)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-51.webp" alt="الشريحة 51: سكان الدول — مثال"></p>
<p>شريحة فاصلة.</p>
<h2 id="slide-52-the-data-file-ملف-البيانات"><bdi>Slide 52: <strong>the data file </bdi>(ملف البيانات)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-52.webp" alt="الشريحة 52: ملف البيانات"></p>
<p>اسم الملف <code>countryPops.txt</code>. مهتمّون بتحليل أرقام السكان، ولا نهتمّ بالترتيب أو الدولة أو السنة.</p>
<h2 id="slide-53-loading-and-plotting-the-data-تحميل-البيانات-ورسمها"><bdi>Slide 53: <strong>loading and plotting the data </bdi>(تحميل البيانات ورسمها)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-53.webp" alt="الشريحة 53: تحميل البيانات ورسمها"></p>
<p>تعرض الشريحة شيفرة قراءة الملف ثم رسمه.</p>
<h2 id="slide-54-population-sizes-أحجام-السكان"><bdi>Slide 54: <strong>population sizes </bdi>(أحجام السكان)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-54.webp" alt="الشريحة 54: أحجام السكان"></p>
<p>صورة رسم بياني لأحجام سكان الدول.</p>
<h2 id="slide-55-a-strange-finding-the-first-digits-تحقيق-غريب-الخانات-الأولى"><bdi>Slide 55: <strong>a strange finding: the first digits </bdi>(تحقيق غريب: الخانات الأولى)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-55.webp" alt="الشريحة 55: تحقيق غريب: الخانات الأولى"></p>
<p>صورة تُظهر توزيع الخانات الأولى لأرقام السكان.</p>
<h2 id="slide-56-the-frequency-of-each-digit-تكرار-كل-خانة"><bdi>Slide 56: <strong>the frequency of each digit </bdi>(تكرار كل خانة)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-56.webp" alt="الشريحة 56: تكرار كل خانة"></p>
<p><strong>Benford's Law (قانون بنفورد):</strong></p>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>P</mi><mi>d</mi></msub><mo>=</mo><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>10</mn></msub><mrow><mo fence="true">(</mo><mn>1</mn><mo>+</mo><mfrac><mn>1</mn><mi>d</mi></mfrac><mo fence="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">P_d = \\log_{10}\\left(1 + \\frac{1}{d}\\right)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8333em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.1389em;">P</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3361em;"><span style="top:-2.55em;margin-left:-0.1389em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight">d</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.4em;vertical-align:-0.95em;"></span><span class="mop"><span class="mop">lo<span style="margin-right:0.0139em;">g</span></span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.207em;"><span style="top:-2.4559em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">10</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.2441em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.1667em;"></span><span class="minner"><span class="mopen delimcenter" style="top:0em;"><span class="delimsizing size3">(</span></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3214em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">d</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mclose delimcenter" style="top:0em;"><span class="delimsizing size3">)</span></span></span></span></span></span></span>
<p>كثير من مجموعات البيانات تتبع هذا:</p>
<ul>
<li>متابعو وسائل التواصل الاجتماعي</li>
<li>قيم الأسهم</li>
<li>أسعار <strong>groceries (مشتريات البقالة)</strong></li>
<li>إحصاءات الرياضة</li>
<li>ارتفاعات المباني</li>
<li>الضرائب المدفوعة</li>
</ul>
<h2 id="slide-57-comparing-cities-an-example-مقارنة-المدن-مثال"><bdi>Slide 57: <strong>comparing cities: an example </bdi>(مقارنة المدن: مثال)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-57.webp" alt="الشريحة 57: مقارنة المدن — مثال"></p>
<p>شريحة فاصلة.</p>
<h2 id="slide-58-an-extended-example-مثال-موسع"><bdi>Slide 58: <strong>an extended example </bdi>(مثال موسّع)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-58.webp" alt="الشريحة 58: مثال موسّع"></p>
<ul>
<li>لنستخدم مثالًا آخر لنفحص كيف يسمح الرسم باستكشاف البيانات بطرق مختلفة، وكيف يوفّر طريقة قيّمة لتصويرها.</li>
<li>لن ننظر في الشيفرة بالتفصيل.</li>
<li>مثال على مجموعة بيانات:
<ul>
<li>متوسط درجة الحرارة اليومية لكل يوم على مدى 55 سنة لـ 21 مدينة أمريكية مختلفة.</li>
</ul>
</li>
<li>نودّ استكشاف التغيّرات عبر السنين، وعبر المدن.</li>
</ul>
<h2 id="slide-59-the-data-file-ملف-البيانات"><bdi>Slide 59: <strong>the data file </bdi>(ملف البيانات)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-59.webp" alt="الشريحة 59: ملف البيانات"></p>
<p>اسم الملف <code>temperatures.csv</code>.</p>
<h2 id="slide-60-temperaturescsv-extracting-the-data-استخراج-البيانات"><bdi>Slide 60: <strong><code>temperatures.csv</code>: extracting the data </bdi>(استخراج البيانات)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-60.webp" alt="الشريحة 60:  — استخراج البيانات"></p>
<p>سيُعيد هذا قائمة بدرجات الحرارة (بالفهرنهايت) وقائمة موافقة بالتواريخ لمدينة معيّنة.</p>
<p>أول أربعة أسطر في الملف:</p>
<pre><code class="language-text">CITY,TEMP,DATE
SEATTLE,3.1,19610101
SEATTLE,0.55,19610102
SEATTLE,0,19610103
SEATTLE,4.45,19610104
</code></pre>
<p>ملاحظتان على الشريحة:</p>
<ul>
<li>نريد حرارة <strong>مدينة معيّنة فقط</strong>، فنرشّح على <code>CITY</code>.</li>
<li>الملف يخزّن <strong>str (نصّ)</strong>، فنحتاج إلى التحويل.</li>
</ul>
<h2 id="slide-61-average-temperatures-متوسطات-الحرارة"><bdi>Slide 61: <strong>average temperatures </bdi>(متوسطات الحرارة)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-61.webp" alt="الشريحة 61: متوسطات الحرارة"></p>
<ul>
<li>يحسب هذا متوسط الحرارة على كل يوم من السنين الخمس والخمسين، لكل مدينة.</li>
<li>احصل على قائمة المدن.</li>
<li>احسب متوسط الحرارة.</li>
<li>باستخدام أول <strong>label (التسمية)</strong>.</li>
<li>ارسم النقاط فقط كـ scatter plot (بلا خطوط وصل).</li>
</ul>
<h2 id="slide-62-and-the-temperature-is-ودرجة-الحرارة-هي"><bdi>Slide 62: <strong>and the temperature is… </bdi>(ودرجة الحرارة هي…)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-62.webp" alt="الشريحة 62: ودرجة الحرارة هي …"></p>
<p>صورة تُظهر أسماء المدن على المحور الرأسي، ومنها: San Juan، Miami، Phoenix ثم Detroit، Chicago، Boston.</p>
<h2 id="slide-63-but-the-more-interesting-thing-is-change-over-time-لكن-الأكثر-إثارة-هو-النظر-في-التغير-عبر-الزمن"><bdi>Slide 63: <strong>but the more interesting thing is change over time </bdi>(لكن الأكثر إثارة هو النظر في التغيّر عبر الزمن)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-63.webp" alt="الشريحة 63: لكن الأكثر إثارة هو النظر في التغيّر عبر الزمن"></p>
<ul>
<li>لمدينة واحدة، احسب متوسط الحرارة في كل سنة.</li>
<li>تحقّق أن المدخل يخصّ السنة الصحيحة.</li>
<li>استعمل الشيفرة السابقة.</li>
<li>احصل على بيانات الحرارة لتلك السنة.</li>
</ul>
<h2 id="slide-64-but-the-more-interesting-thing-is-change-over-time-continued-لكن-الأكثر-إثارة-هو-النظر-في-التغير-عبر-الزمن-تابع"><bdi>Slide 64: <strong>but the more interesting thing is change over time, continued </bdi>(لكن الأكثر إثارة هو النظر في التغيّر عبر الزمن، تابع)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-64.webp" alt="الشريحة 64: لكن الأكثر إثارة هو النظر في التغيّر عبر الزمن"></p>
<p>اختر بعض المدن لترسم 55 حرارة (المتوسط السنوي لكل سنة).</p>
<h2 id="slide-65-quotthe-kid-is-cold-outsidequot-الطفل-بارد-في-الخارج"><bdi>Slide 65: <strong>&quot;the kid is cold outside!&quot; </bdi>(«الطفل بارد في الخارج!»)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-65.webp" alt="الشريحة 65: «الطفل بارد في الخارج!»"></p>
<p>صورة تُظهر عدد الأيام التي كانت فيها الحرارة اليومية أقلّ من 30 درجة فهرنهايت عبر الزمن لكل مدينة.</p>
<h2 id="slide-66-but-what-is-variation-لكن-ما-معنى-التباين"><bdi>Slide 66: <strong>but what is variation? </bdi>(لكن ما معنى التباين؟)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-66.webp" alt="الشريحة 66: لكن ما variation (معنى التباين)؟"></p>
<p>الصورة تُظهر أعلى وأدنى ومتوسط الحرارة حسب السنة.</p>
<h2 id="slide-67-but-what-is-variation-continued-لكن-ما-معنى-التباين-تابع"><bdi>Slide 67: <strong>but what is variation? continued </bdi>(لكن ما معنى التباين؟، تابع)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-67.webp" alt="الشريحة 67: لكن ما معنى التباين؟"></p>
<p>الصورة نفسها مع توضيح مدرّجات أعلى/أدنى/متوسط.</p>
<h2 id="slide-68-examples-from-some-cities-أمثلة-على-بعض-المدن"><bdi>Slide 68: <strong>examples from some cities </bdi>(أمثلة على بعض المدن)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-68.webp" alt="الشريحة 68: أمثلة على بعض المدن"></p>
<ul>
<li>يمكن <strong>range (المدى)</strong> لكل مدينة.</li>
<li>لكنه غير مفيد للمقارنة بين المدن:
<ul>
<li>المحور الرأسي في Boston من 0 إلى 80.</li>
<li>المحور الرأسي في Miami من 40 إلى 90.</li>
<li>المحور الرأسي في San Diego من 50 إلى 90.</li>
</ul>
</li>
</ul>
<h2 id="slide-69-use-the-same-range-on-the-vertical-axis-for-all-the-plots-استخدم-المدى-نفسه-على-المحور-الرأسي-لكل-الرسوم"><bdi>Slide 69: <strong>use the same range on the vertical axis for all the plots </bdi>(استخدم المدى نفسه على المحور الرأسي لكل الرسوم)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-69.webp" alt="الشريحة 69: استخدم المدى نفسه على المحور الرأسي لكل الرسوم"></p>
<p>ثبِّت مدى العرض للمحور الرأسي (<code>ylim</code>).</p>
<h2 id="slide-70-a-better-comparison-between-cities-مقارنة-أفضل-بين-المدن"><bdi>Slide 70: <strong>a better comparison between cities </bdi>(مقارنة أفضل بين المدن)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-70.webp" alt="الشريحة 70: مقارنة أفضل بين المدن"></p>
<ul>
<li>أحد أسباب الرسم البياني هو تصوّر البيانات.</li>
<li>يمكن رؤية أن مدى التباين مختلف جدًّا في Boston مقارنةً بـ Miami أو San Diego.</li>
<li>ويمكن أيضًا رؤية أن المتوسط في Miami أقرب بكثير إلى الحدّ الأقصى منه إلى الحدّ الأدنى، بخلاف Boston و San Diego.</li>
</ul>
<h2 id="slide-71-how-many-days-was-it-in-1961-كم-يوما-كانت-حرارته-في-1961"><bdi>Slide 71: <strong>how many days was it…? in 1961? </bdi>(كم يومًا كانت حرارته…؟ في 1961؟)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-71.webp" alt="الشريحة 71: كم يومًا كانت حرارته…؟ في 1961؟"></p>
<ul>
<li>جهّز قائمة من 100 عنصر، لتبني بنية تشبه <strong>histogram-like (المدرّج التكراري)</strong>.
<ul>
<li>العنصر رقم 0 يخزّن عدد الأيام التي كانت حرارتها 0.</li>
<li>العنصر رقم 1 يخزّن عدد الأيام التي كانت حرارتها 1.</li>
<li>…</li>
<li>العنصر رقم 99 يخزّن عدد الأيام التي كانت حرارتها 99.</li>
</ul>
</li>
<li>أنشئ قائمة بدرجات الحرارة لسنة معيّنة.</li>
<li>عُدّ عدد أيام سنة معيّنة التي كانت فيها حرارة معيّنة هي المتوسط اليومي.</li>
</ul>
<h2 id="slide-72-how-many-days-was-it-in-1961-continued-كم-يوما-كانت-حرارته-في-1961-تابع"><bdi>Slide 72: <strong>how many days was it…? in 1961? continued </bdi>(كم يومًا كانت حرارته…؟ في 1961؟، تابع)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-72.webp" alt="الشريحة 72: كم يومًا كانت حرارته…؟ في 1961؟"></p>
<p>صورة تُظهر المدرّج التكراري لدرجة الحرارة في سنة 1961.</p>
<h2 id="slide-73-is-san-diego-boring-هل-san-diego-مملة"><bdi>Slide 73: <strong>is San Diego boring? </bdi>(هل San Diego مملّة؟)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-73.webp" alt="الشريحة 73: هل San Diego مملّة؟"></p>
<p>صورة تُظهر توزيع الحرارة لـ San Diego.</p>
<p>سؤال على الشريحة: هل يمكننا <strong>curve (المنحنى)</strong> لأجزاء من هذه البيانات؟ هل التوزيع منتظم؟ أم هل <strong>bell curve (منحنى جرسي، أي غاوسي)</strong>؟</p>
<h2 id="slide-74-change-over-time-التغير-عبر-الزمن"><bdi>Slide 74: <strong>change over time? </bdi>(التغيّر عبر الزمن؟)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-74.webp" alt="الشريحة 74: التغيّر عبر الزمن؟"></p>
<p>ارسم توزيعين، أحدهما لسنة 1961 والآخر لسنة 2015.</p>
<h2 id="slide-75-overlay-bar-charts-تراكب-الأعمدة"><bdi>Slide 75: <strong>overlay bar charts </bdi>(تراكب الأعمدة)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-75.webp" alt="الشريحة 75: Overlay Bar Charts (تراكب الأعمدة)"></p>
<p>صورة تُظهر الأعمدة فوق بعضها.</p>
<h2 id="slide-76-or-you-can-plot-them-separately-أو-يمكن-الرسم-على-حدة"><bdi>Slide 76: <strong>or you can plot them separately </bdi>(أو يمكن الرسم على حدة)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-76.webp" alt="الشريحة 76: أو يمكن الرسم على حدة"></p>
<p>صورة تُظهر الرسم المنفصل للتوزيعين.</p>
<h2 id="slide-77-many-other-things-can-be-controlled-يمكن-التحكم-في-أشياء-كثيرة-أخرى"><bdi>Slide 77: <strong>many other things can be controlled </bdi>(يمكن التحكّم في أشياء كثيرة أخرى)</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-77.webp" alt="الشريحة 77: يمكن التحكّم في أشياء كثيرة أخرى"></p>
<ul>
<li><strong>Size (الحجم)</strong></li>
<li><strong>Markers (العلامات)</strong></li>
<li><strong>Lines (الخطوط)</strong></li>
<li><strong>Title (العنوان)</strong></li>
<li><strong>Labels (التسميات)</strong></li>
<li>تدريجات <code>x</code> و <code>y</code> (ticks)</li>
<li><strong>Scales of both axes (مقياسا المحورين)</strong></li>
<li><strong>Subplots (الأجزاء الفرعية)</strong></li>
<li><strong>Text boxes (مربّعات النصّ)</strong></li>
<li><strong>Kind of plot (نوع الرسم)</strong>:
<ul>
<li><strong>Scatter plots (الرسوم المبعثرة)</strong></li>
<li><strong>Bar plots (الرسوم الشريطية)</strong></li>
<li><strong>Histograms (المدرّجات التكرارية)</strong></li>
<li>…</li>
</ul>
</li>
</ul>
<p>«لقد كشطنا سطح الموضوع اليوم!»</p>
<h2 id="slide-78-mit-opencourseware">Slide 78: <strong>MIT OpenCourseWare</strong></h2>
<p><img src="/arabic-cs-library/images/mit-6100l/lecture-25-slide-78.webp" alt="الشريحة 78: MIT OpenCourseWare"></p>
<pre><code>MITOpenCourseWare
https://ocw.mit.edu

6.100L Introduction to Computer Science and Programming Using Python
Fall 2022

For information about citing these materials or our Terms of Use, visit: https://ocw.mit.edu/terms.
</code></pre>
<h2 id="the-full-code-file-lec25py-ملف-الشيفرة-الكامل"><bdi><strong>The full code file, lec25.py </bdi>(ملف الشيفرة الكامل)</strong></h2>
<p>هذا ملف الشيفرة الكامل كما نشرته MIT ضمن حزمة المحاضرة، منقولًا حرفيًا دون تغيير.</p>
<pre><code class="language-python"><span class="hljs-keyword">import</span> matplotlib.pyplot <span class="hljs-keyword">as</span> plt

<span class="hljs-comment">#set line width</span>
plt.rcParams[<span class="hljs-string">&#x27;lines.linewidth&#x27;</span>] = <span class="hljs-number">2</span>
<span class="hljs-comment">#set font size for titles</span>
plt.rcParams[<span class="hljs-string">&#x27;axes.titlesize&#x27;</span>] = <span class="hljs-number">16</span>
<span class="hljs-comment">#set font size for labels on axes</span>
plt.rcParams[<span class="hljs-string">&#x27;axes.labelsize&#x27;</span>] = <span class="hljs-number">16</span>
<span class="hljs-comment">#set size of numbers on x-axis</span>
plt.rcParams[<span class="hljs-string">&#x27;xtick.labelsize&#x27;</span>] = <span class="hljs-number">10</span>
<span class="hljs-comment">#set size of numbers on y-axis</span>
plt.rcParams[<span class="hljs-string">&#x27;ytick.labelsize&#x27;</span>] = <span class="hljs-number">10</span>
<span class="hljs-comment">#set size of ticks on x-axis</span>
plt.rcParams[<span class="hljs-string">&#x27;xtick.major.size&#x27;</span>] = <span class="hljs-number">5</span>
<span class="hljs-comment">#set size of ticks on y-axis</span>
plt.rcParams[<span class="hljs-string">&#x27;ytick.major.size&#x27;</span>] = <span class="hljs-number">5</span>
<span class="hljs-comment">#set size of markers</span>
plt.rcParams[<span class="hljs-string">&#x27;lines.markersize&#x27;</span>] = <span class="hljs-number">10</span>
<span class="hljs-comment">#set number of examples shown in legends</span>
plt.rcParams[<span class="hljs-string">&#x27;legend.numpoints&#x27;</span>] = <span class="hljs-number">1</span>
<span class="hljs-comment">#set the font size globally</span>
plt.rcParams[<span class="hljs-string">&#x27;xtick.labelsize&#x27;</span>]=<span class="hljs-number">20</span>
plt.rcParams[<span class="hljs-string">&#x27;ytick.labelsize&#x27;</span>]=<span class="hljs-number">20</span>
plt.rcParams[<span class="hljs-string">&#x27;axes.labelsize&#x27;</span>] = <span class="hljs-number">26</span> 
plt.rcParams[<span class="hljs-string">&#x27;axes.titlesize&#x27;</span>] = <span class="hljs-number">26</span> 
plt.rcParams[<span class="hljs-string">&quot;figure.figsize&quot;</span>] = (<span class="hljs-number">15</span>,<span class="hljs-number">10</span>)

<span class="hljs-comment">########################</span>
<span class="hljs-comment">## Plotting many lines </span>
<span class="hljs-comment">########################</span>
nVals = []
linear = []
quadratic = []
cubic = []
exponential = []

<span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-number">0</span>, <span class="hljs-number">30</span>):
    nVals.append(i)
    linear.append(i)
    quadratic.append(i**<span class="hljs-number">2</span>)
    cubic.append(i**<span class="hljs-number">3</span>)
    exponential.append(<span class="hljs-number">1.5</span>**i)

<span class="hljs-comment"># #### Plotting one line</span>
<span class="hljs-comment"># plt.plot(nVals, linear)</span>


<span class="hljs-comment"># ##### order of data points matters</span>
testSamples = [<span class="hljs-number">0</span>,<span class="hljs-number">5</span>,<span class="hljs-number">3</span>,<span class="hljs-number">6</span>,<span class="hljs-number">15</span>,<span class="hljs-number">2</span>,<span class="hljs-number">1</span>,<span class="hljs-number">4</span>,<span class="hljs-number">25</span>,<span class="hljs-number">20</span>,<span class="hljs-number">7</span>,<span class="hljs-number">21</span>,<span class="hljs-number">22</span>,<span class="hljs-number">23</span>,<span class="hljs-number">9</span>,<span class="hljs-number">8</span>,<span class="hljs-number">24</span>,<span class="hljs-number">10</span>,<span class="hljs-number">12</span>,<span class="hljs-number">11</span>]
testValues =  [<span class="hljs-number">0</span>,<span class="hljs-number">25</span>,<span class="hljs-number">9</span>,<span class="hljs-number">36</span>,<span class="hljs-number">225</span>,<span class="hljs-number">4</span>,<span class="hljs-number">1</span>,<span class="hljs-number">16</span>,<span class="hljs-number">625</span>,<span class="hljs-number">400</span>,<span class="hljs-number">49</span>,<span class="hljs-number">441</span>,<span class="hljs-number">484</span>,<span class="hljs-number">529</span>,<span class="hljs-number">81</span>,<span class="hljs-number">64</span>,<span class="hljs-number">576</span>,<span class="hljs-number">100</span>,<span class="hljs-number">144</span>,<span class="hljs-number">121</span>]
<span class="hljs-comment">## plot connects the points</span>
<span class="hljs-comment"># plt.plot(testSamples, testValues)</span>
<span class="hljs-comment">## scatter plot does not connect the points</span>
<span class="hljs-comment"># plt.scatter(testSamples, testValues)</span>

<span class="hljs-comment"># ##### Plotting many lines</span>
<span class="hljs-comment"># plt.plot(nVals, linear)</span>
<span class="hljs-comment"># plt.plot(nVals, quadratic)</span>
<span class="hljs-comment"># plt.plot(nVals, cubic)</span>
<span class="hljs-comment"># plt.plot(nVals, exponential)</span>


<span class="hljs-comment"># ###### Plotting two lines on one plot</span>
<span class="hljs-comment"># plt.figure(&#x27;expo&#x27;)</span>
<span class="hljs-comment"># plt.plot(nVals, exponential)</span>
<span class="hljs-comment"># plt.figure(&#x27;lin&#x27;)</span>
<span class="hljs-comment"># plt.plot(nVals, linear)</span>
<span class="hljs-comment"># plt.figure(&#x27;quad&#x27;)</span>
<span class="hljs-comment"># plt.plot(nVals, quadratic)</span>
<span class="hljs-comment"># plt.figure(&#x27;cube&#x27;)</span>
<span class="hljs-comment"># plt.plot(nVals, cubic)</span>
<span class="hljs-comment"># newExpo = []</span>
<span class="hljs-comment"># for i in range(30):</span>
<span class="hljs-comment">#     newExpo.append(1.6**i)</span>
<span class="hljs-comment"># plt.figure(&#x27;expo&#x27;)</span>
<span class="hljs-comment"># plt.plot(nVals, newExpo)</span>


<span class="hljs-comment">################</span>
<span class="hljs-comment">## Temperature with axes options</span>
<span class="hljs-comment">################</span>
<span class="hljs-comment">###### Plotting temperatures and changing xaxis</span>
months = <span class="hljs-built_in">range</span>(<span class="hljs-number">1</span>, <span class="hljs-number">13</span>, <span class="hljs-number">1</span>)
temps = [<span class="hljs-number">28</span>,<span class="hljs-number">32</span>,<span class="hljs-number">39</span>,<span class="hljs-number">48</span>,<span class="hljs-number">59</span>,<span class="hljs-number">68</span>,<span class="hljs-number">75</span>,<span class="hljs-number">73</span>,<span class="hljs-number">66</span>,<span class="hljs-number">54</span>,<span class="hljs-number">45</span>,<span class="hljs-number">34</span>]
<span class="hljs-comment"># plt.plot(months, temps)</span>

<span class="hljs-comment"># # ## Add axes, labels, and a title</span>
<span class="hljs-comment"># plt.title(&#x27;Ave. Temperature in Boston&#x27;)</span>
<span class="hljs-comment"># plt.xlabel(&#x27;Month&#x27;)</span>
<span class="hljs-comment"># plt.ylabel(&#x27;Degrees F&#x27;)</span>

<span class="hljs-comment"># # #### Start axis at 1 to 12</span>
<span class="hljs-comment"># plt.xlim(1, 12)</span>
<span class="hljs-comment"># # ### Change x axes labels</span>
<span class="hljs-comment"># plt.xticks((1,2,3,4,5,6,7,8,9,10,11,12))</span>
<span class="hljs-comment"># # #### Change x axes labels to custom labels</span>
<span class="hljs-comment"># plt.xticks((1,2,3,4,5,6,7,8,9,10,11,12),</span>
<span class="hljs-comment">#             (&#x27;Jan&#x27;,&#x27;Feb&#x27;,&#x27;Mar&#x27;,&#x27;Apr&#x27;,&#x27;May&#x27;,&#x27;Jun&#x27;,&#x27;Jul&#x27;,&#x27;Aug&#x27;,&#x27;Sep&#x27;,&#x27;Oct&#x27;,&#x27;Nov&#x27;,&#x27;Dec&#x27;))</span>

<span class="hljs-comment"># # #### add/remove grid lines</span>
<span class="hljs-comment"># plt.grid()</span>


<span class="hljs-comment">###################################</span>
<span class="hljs-comment">## Temperatures for many cities </span>
<span class="hljs-comment">###################################</span>

<span class="hljs-comment">###### Plotting multiple lines with labels</span>
<span class="hljs-comment"># months = range(1, 13, 1)</span>
<span class="hljs-comment"># boston = [28,32,39,48,59,68,75,73,66,54,45,34]</span>
<span class="hljs-comment"># plt.plot(months, boston, label = &#x27;Boston&#x27;)</span>
<span class="hljs-comment"># phoenix = [54,57,61,68,77,86,91,90,84,73,61,54]</span>
<span class="hljs-comment"># plt.plot(months, phoenix, label = &#x27;Phoenix&#x27;)</span>
<span class="hljs-comment"># # Add labels and title</span>
<span class="hljs-comment"># plt.title(&#x27;Ave. Temperatures&#x27;)</span>
<span class="hljs-comment"># plt.xlabel(&#x27;Month&#x27;)</span>
<span class="hljs-comment"># plt.ylabel(&#x27;Degrees F&#x27;)</span>
<span class="hljs-comment"># # Change x axis labels to custom labels</span>
<span class="hljs-comment"># plt.xticks((1,2,3,4,5,6,7,8,9,10,11,12),</span>
<span class="hljs-comment">#           (&#x27;Jan&#x27;,&#x27;Feb&#x27;,&#x27;Mar&#x27;,&#x27;Apr&#x27;,&#x27;May&#x27;,&#x27;Jun&#x27;,&#x27;Jul&#x27;,&#x27;Aug&#x27;,&#x27;Sep&#x27;,&#x27;Oct&#x27;,&#x27;Nov&#x27;,&#x27;Dec&#x27;))</span>

<span class="hljs-comment"># plt.legend(loc = &#x27;best&#x27;, fontsize=20) # position it automatically</span>

<span class="hljs-comment">###### Plotting multiple lines and changing their line style</span>
<span class="hljs-comment"># months = range(1, 13, 1)           </span>
<span class="hljs-comment"># boston = [28,32,39,48,59,68,75,73,66,54,45,34]</span>
<span class="hljs-comment"># plt.plot(months, boston, &#x27;b-&#x27;, label = &#x27;Boston&#x27;)</span>
<span class="hljs-comment"># phoenix = [54,57,61,68,77,86,91,90,84,73,61,54]</span>
<span class="hljs-comment"># plt.plot(months, phoenix, &#x27;r--&#x27;, label = &#x27;Phoenix&#x27;)</span>
<span class="hljs-comment"># msp = [16,19,34,48,59,70,75,73,64,60,37,21]</span>
<span class="hljs-comment"># plt.plot(months, msp, &#x27;g-.&#x27;, label = &#x27;Minneapolis&#x27;)</span>
<span class="hljs-comment"># plt.legend(loc = &#x27;best&#x27;, fontsize=20)</span>
<span class="hljs-comment"># plt.title(&#x27;Ave. Temperatures&#x27;)</span>
<span class="hljs-comment"># plt.xlabel(&#x27;Month&#x27;)</span>
<span class="hljs-comment"># plt.ylabel(&#x27;Degrees F&#x27;)</span>
<span class="hljs-comment"># plt.xticks((1,2,3,4,5,6,7,8,9,10,11,12),</span>
<span class="hljs-comment">#           (&#x27;Jan&#x27;,&#x27;Feb&#x27;,&#x27;Mar&#x27;,&#x27;Apr&#x27;,&#x27;May&#x27;,&#x27;Jun&#x27;,&#x27;Jul&#x27;,&#x27;Aug&#x27;,&#x27;Sep&#x27;,&#x27;Oct&#x27;,&#x27;Nov&#x27;,&#x27;Dec&#x27;))</span>

<span class="hljs-comment"># # ###### Plotting with keywords (same plot as below)</span>
<span class="hljs-comment"># months = range(1, 13, 1)           </span>
<span class="hljs-comment"># boston = [28,32,39,48,59,68,75,73,66,54,45,34]</span>
<span class="hljs-comment"># plt.plot(months, boston, label = &#x27;Boston&#x27;,\\</span>
<span class="hljs-comment">#           color = &#x27;b&#x27;, linestyle = &#x27;-&#x27;)</span>
<span class="hljs-comment"># phoenix = [54,57,61,68,77,86,91,90,84,73,61,54]</span>
<span class="hljs-comment"># plt.plot(months, phoenix, label = &#x27;Phoenix&#x27;,\\</span>
<span class="hljs-comment">#           color = &#x27;r&#x27;, linestyle = &#x27;--&#x27;)</span>
<span class="hljs-comment"># msp = [16,19,34,48,59,70,75,73,64,60,37,21]</span>
<span class="hljs-comment"># plt.plot(months, msp, label = &#x27;Minneapolis&#x27;,\\</span>
<span class="hljs-comment">#           color = &#x27;g&#x27;, linestyle = &#x27;-.&#x27;)</span>
<span class="hljs-comment"># plt.legend(loc = &#x27;best&#x27;, fontsize=20)</span>
<span class="hljs-comment"># plt.title(&#x27;Ave. Temperatures&#x27;)</span>
<span class="hljs-comment"># plt.xlabel(&#x27;Month&#x27;)</span>
<span class="hljs-comment"># plt.ylabel((&#x27;Degrees F&#x27;))</span>
<span class="hljs-comment"># plt.xticks((1,2,3,4,5,6,7,8,9,10,11,12),</span>
<span class="hljs-comment">#           (&#x27;Jan&#x27;,&#x27;Feb&#x27;,&#x27;Mar&#x27;,&#x27;Apr&#x27;,&#x27;May&#x27;,&#x27;Jun&#x27;,&#x27;Jul&#x27;,&#x27;Aug&#x27;,&#x27;Sep&#x27;,&#x27;Oct&#x27;,&#x27;Nov&#x27;,&#x27;Dec&#x27;))</span>

<span class="hljs-comment">###### Plotting with styled markers (same plot as above)</span>
<span class="hljs-comment"># months = range(1, 13, 1)           </span>
<span class="hljs-comment"># boston = [28,32,39,48,59,68,75,73,66,54,45,34]</span>
<span class="hljs-comment"># plt.plot(months, boston, &#x27;.b-&#x27;, label = &#x27;Boston&#x27;)</span>
<span class="hljs-comment"># phoenix = [54,57,61,68,77,86,91,90,84,73,61,54]</span>
<span class="hljs-comment"># plt.plot(months, phoenix, &#x27;or--&#x27;, label = &#x27;Phoenix&#x27;)</span>
<span class="hljs-comment"># msp = [16,19,34,48,59,70,75,73,64,60,37,21]</span>
<span class="hljs-comment"># plt.plot(months, msp, &#x27;*g-.&#x27;, label = &#x27;Minneapolis&#x27;)</span>
<span class="hljs-comment"># plt.legend(loc = &#x27;best&#x27;, fontsize=20)</span>
<span class="hljs-comment"># plt.title(&#x27;Ave. Temperatures&#x27;)</span>
<span class="hljs-comment"># plt.xlabel(&#x27;Month&#x27;)</span>
<span class="hljs-comment"># plt.ylabel((&#x27;Degrees F&#x27;))</span>
<span class="hljs-comment"># plt.xticks((1,2,3,4,5,6,7,8,9,10,11,12),</span>
<span class="hljs-comment">#           (&#x27;Jan&#x27;,&#x27;Feb&#x27;,&#x27;Mar&#x27;,&#x27;Apr&#x27;,&#x27;May&#x27;,&#x27;Jun&#x27;,&#x27;Jul&#x27;,&#x27;Aug&#x27;,&#x27;Sep&#x27;,&#x27;Oct&#x27;,&#x27;Nov&#x27;,&#x27;Dec&#x27;))</span>

<span class="hljs-comment">###### Plotting with keywords, change width</span>
<span class="hljs-comment"># months = range(1, 13, 1)           </span>
<span class="hljs-comment"># boston = [28,32,39,48,59,68,75,73,66,54,45,34]</span>
<span class="hljs-comment"># plt.plot(months, boston, label = &#x27;Boston&#x27;,\\</span>
<span class="hljs-comment">#           color = &#x27;b&#x27;, linestyle = &#x27;-&#x27;, linewidth = 2)</span>
<span class="hljs-comment"># phoenix = [54,57,61,68,77,86,91,90,84,73,61,54]</span>
<span class="hljs-comment"># plt.plot(months, phoenix, label = &#x27;Phoenix&#x27;,\\</span>
<span class="hljs-comment">#           color = &#x27;r&#x27;, linestyle = &#x27;--&#x27;, linewidth = 10)</span>
<span class="hljs-comment"># msp = [16,19,34,48,59,70,75,73,64,60,37,21]</span>
<span class="hljs-comment"># plt.plot(months, msp, label = &#x27;Minneapolis&#x27;,\\</span>
<span class="hljs-comment">#           color = &#x27;g&#x27;, linestyle = &#x27;-.&#x27;, linewidth = 20)</span>
<span class="hljs-comment"># plt.legend(loc = &#x27;best&#x27;, fontsize=20)</span>
<span class="hljs-comment"># plt.title(&#x27;Ave. Temperatures&#x27;)</span>
<span class="hljs-comment"># plt.xlabel(&#x27;Month&#x27;)</span>
<span class="hljs-comment"># plt.ylabel((&#x27;Degrees F&#x27;))</span>
<span class="hljs-comment"># plt.xticks((1,2,3,4,5,6,7,8,9,10,11,12),</span>
<span class="hljs-comment">#           (&#x27;Jan&#x27;,&#x27;Feb&#x27;,&#x27;Mar&#x27;,&#x27;Apr&#x27;,&#x27;May&#x27;,&#x27;Jun&#x27;,&#x27;Jul&#x27;,&#x27;Aug&#x27;,&#x27;Sep&#x27;,&#x27;Oct&#x27;,&#x27;Nov&#x27;,&#x27;Dec&#x27;))</span>

<span class="hljs-comment">###### Using subplots</span>
<span class="hljs-comment"># months = range(1, 13, 1)           </span>
<span class="hljs-comment"># boston = [28,32,39,48,59,68,75,73,66,54,45,34]</span>
<span class="hljs-comment"># plt.subplot(2,1,1)</span>
<span class="hljs-comment"># # plt.ylim(0, 100)</span>
<span class="hljs-comment"># plt.plot(months, boston, &#x27;b-&#x27;)</span>
<span class="hljs-comment"># plt.ylabel(&#x27;Degrees F&#x27;)</span>
<span class="hljs-comment"># plt.title(&#x27;Boston vs. Phoenix&#x27;)</span>
<span class="hljs-comment"># plt.xticks((1,2,3,4,5,6,7,8,9,10,11,12),</span>
<span class="hljs-comment">#           (&#x27;Jan&#x27;,&#x27;Feb&#x27;,&#x27;Mar&#x27;,&#x27;Apr&#x27;,&#x27;May&#x27;,&#x27;Jun&#x27;,&#x27;Jul&#x27;,&#x27;Aug&#x27;,&#x27;Sep&#x27;,&#x27;Oct&#x27;,&#x27;Nov&#x27;,&#x27;Dec&#x27;))</span>
<span class="hljs-comment"># phoenix = [54,57,61,68,77,86,91,90,84,73,61,54]</span>
<span class="hljs-comment"># plt.subplot(2,1,2)</span>
<span class="hljs-comment"># # plt.ylim(0, 100)</span>
<span class="hljs-comment"># plt.plot(months, phoenix, &#x27;r--&#x27;)</span>
<span class="hljs-comment"># plt.ylabel(&#x27;Degrees F&#x27;)</span>
<span class="hljs-comment"># plt.xticks((1,2,3,4,5,6,7,8,9,10,11,12),</span>
<span class="hljs-comment">#           (&#x27;Jan&#x27;,&#x27;Feb&#x27;,&#x27;Mar&#x27;,&#x27;Apr&#x27;,&#x27;May&#x27;,&#x27;Jun&#x27;,&#x27;Jul&#x27;,&#x27;Aug&#x27;,&#x27;Sep&#x27;,&#x27;Oct&#x27;,&#x27;Nov&#x27;,&#x27;Dec&#x27;))</span>

<span class="hljs-comment">###### Using subplots</span>
<span class="hljs-comment"># months = range(1, 13, 1)           </span>
<span class="hljs-comment"># boston = [28,32,39,48,59,68,75,73,66,54,45,34]</span>
<span class="hljs-comment"># plt.subplot(2,2,1)</span>
<span class="hljs-comment"># plt.ylim(0, 100)</span>
<span class="hljs-comment"># plt.plot(months, boston, &#x27;b-&#x27;)</span>
<span class="hljs-comment"># plt.ylabel(&#x27;Degrees F&#x27;)</span>
<span class="hljs-comment"># plt.title(&#x27;Boston&#x27;)</span>
<span class="hljs-comment"># plt.xticks((1,3,5,7,9,11),(&#x27;Jan&#x27;,&#x27;Mar&#x27;,&#x27;May&#x27;,&#x27;Jul&#x27;,&#x27;Sep&#x27;,&#x27;Nov&#x27;))</span>

<span class="hljs-comment"># phoenix = [54,57,61,68,77,86,91,90,84,73,61,54]</span>
<span class="hljs-comment"># plt.subplot(2,2,2)</span>
<span class="hljs-comment"># plt.ylim(0, 100)</span>
<span class="hljs-comment"># plt.plot(months, phoenix, &#x27;r--&#x27;)</span>
<span class="hljs-comment"># plt.title(&#x27;Phoenix&#x27;)</span>
<span class="hljs-comment"># plt.xticks((1,3,5,7,9,11),(&#x27;Jan&#x27;,&#x27;Mar&#x27;,&#x27;May&#x27;,&#x27;Jul&#x27;,&#x27;Sep&#x27;,&#x27;Nov&#x27;))</span>

<span class="hljs-comment"># msp = [16,19,34,48,59,70,75,73,64,60,37,21]</span>
<span class="hljs-comment"># plt.subplot(2,2,3)</span>
<span class="hljs-comment"># plt.ylim(0, 100)</span>
<span class="hljs-comment"># plt.plot(months, msp, &#x27;g-.&#x27;)</span>
<span class="hljs-comment"># plt.ylabel(&#x27;Degrees F&#x27;)</span>
<span class="hljs-comment"># plt.title(&#x27;Minneapolis&#x27;)</span>
<span class="hljs-comment"># plt.xticks((1,3,5,7,9,11),(&#x27;Jan&#x27;,&#x27;Mar&#x27;,&#x27;May&#x27;,&#x27;Jul&#x27;,&#x27;Sep&#x27;,&#x27;Nov&#x27;))</span>

<span class="hljs-comment">####################################</span>
<span class="hljs-comment">## US Population Example </span>
<span class="hljs-comment">####################################</span>

<span class="hljs-comment">###### Read file data and plot it</span>
<span class="hljs-keyword">def</span> <span class="hljs-title function_">getUSPop</span>(<span class="hljs-params">fileName</span>):
    inFile = <span class="hljs-built_in">open</span>(fileName, <span class="hljs-string">&#x27;r&#x27;</span>)
    dates, pops = [], []
    <span class="hljs-keyword">for</span> l <span class="hljs-keyword">in</span> inFile:
        line = <span class="hljs-string">&#x27;&#x27;</span>
        <span class="hljs-keyword">for</span> c <span class="hljs-keyword">in</span> l:
            <span class="hljs-keyword">if</span> c <span class="hljs-keyword">in</span> <span class="hljs-string">&#x27;0123456789 &#x27;</span>:
                line += c
        line = line.split(<span class="hljs-string">&#x27; &#x27;</span>)
        dates.append(<span class="hljs-built_in">int</span>(line[<span class="hljs-number">0</span>]))
        pops.append(<span class="hljs-built_in">int</span>(line[<span class="hljs-number">1</span>]))
    <span class="hljs-keyword">return</span> dates, pops

<span class="hljs-comment"># dates, pops = getUSPop(&#x27;lec25_USPopulation.txt&#x27;)</span>
<span class="hljs-comment"># plt.plot(dates, pops)</span>
<span class="hljs-comment"># plt.title(&#x27;Population in What Is Now U.S.\\n&#x27; +\\</span>
<span class="hljs-comment">#           &#x27;(Native Am. Excluded Before 1860)&#x27;)</span>
<span class="hljs-comment"># plt.xlabel(&#x27;Year&#x27;)</span>
<span class="hljs-comment"># plt.ylabel(&#x27;Population&#x27;)</span>

<span class="hljs-comment">####### Change the scale to semilog</span>
<span class="hljs-comment"># plt.semilogy()   </span>


<span class="hljs-comment">####################################</span>
<span class="hljs-comment">## Country Population Example </span>
<span class="hljs-comment">####################################</span>

<span class="hljs-comment">###### Read file data from many countries and plot it</span>
<span class="hljs-keyword">def</span> <span class="hljs-title function_">getCountryPops</span>(<span class="hljs-params">fileName</span>):
    inFile = <span class="hljs-built_in">open</span>(fileName, <span class="hljs-string">&#x27;r&#x27;</span>)
    pops = []
    <span class="hljs-keyword">for</span> l <span class="hljs-keyword">in</span> inFile:
        line = l.split(<span class="hljs-string">&#x27;\\t&#x27;</span>)
        l = line[<span class="hljs-number">2</span>]
        pop = <span class="hljs-string">&#x27;&#x27;</span>
        <span class="hljs-keyword">for</span> c <span class="hljs-keyword">in</span> l:
            <span class="hljs-keyword">if</span> c <span class="hljs-keyword">in</span> <span class="hljs-string">&#x27;0123456789&#x27;</span>:
                pop += c
        pops.append(<span class="hljs-built_in">int</span>(pop))
    <span class="hljs-keyword">return</span> pops

pops = getCountryPops(<span class="hljs-string">&#x27;lec25_countryPops.txt&#x27;</span>)


<span class="hljs-comment"># ## Plot populations </span>
<span class="hljs-comment"># plt.plot(pops)</span>
<span class="hljs-comment"># plt.title(&#x27;Population Size of Countries July 2017&#x27;)</span>
<span class="hljs-comment"># plt.ylabel(&#x27;Population&#x27;)</span>
<span class="hljs-comment"># plt.xlabel(&#x27;Country Rank Based on Size&#x27;)</span>
<span class="hljs-comment"># plt.semilogy()</span>

<span class="hljs-comment"># ## Investigate the first digits</span>
pops = getCountryPops(<span class="hljs-string">&#x27;lec25_countryPops.txt&#x27;</span>)
firstDigits = []
<span class="hljs-keyword">for</span> p <span class="hljs-keyword">in</span> pops:
    firstDigits.append(<span class="hljs-built_in">int</span>(<span class="hljs-built_in">str</span>(p)[<span class="hljs-number">0</span>]))
<span class="hljs-comment"># print(firstDigits)    </span>

<span class="hljs-comment">### Plot the fist digits, as found in order in the file</span>
<span class="hljs-comment"># plt.plot(firstDigits)</span>

<span class="hljs-comment">### Plot the histogram to show Benford&#x27;s law</span>
<span class="hljs-comment"># plt.hist(firstDigits, bins = 9)</span>


<span class="hljs-comment">####################################</span>
<span class="hljs-comment">## Comparing Cities Example </span>
<span class="hljs-comment">####################################</span>
<span class="hljs-keyword">def</span> <span class="hljs-title function_">getCities</span>():
    inFile = <span class="hljs-built_in">open</span>(<span class="hljs-string">&#x27;lec25_temperatures.csv&#x27;</span>)
    cities = []
    <span class="hljs-keyword">for</span> l <span class="hljs-keyword">in</span> inFile:
        c = l.split(<span class="hljs-string">&#x27;,&#x27;</span>)[<span class="hljs-number">0</span>]
        <span class="hljs-keyword">if</span> c <span class="hljs-keyword">not</span> <span class="hljs-keyword">in</span> cities:
            cities.append(c)
    <span class="hljs-keyword">return</span> cities

<span class="hljs-keyword">def</span> <span class="hljs-title function_">CtoF</span>(<span class="hljs-params">c</span>):
    <span class="hljs-keyword">return</span> (c * <span class="hljs-number">9</span>/<span class="hljs-number">5</span>) + <span class="hljs-number">32</span>

<span class="hljs-keyword">def</span> <span class="hljs-title function_">getTempsForCity</span>(<span class="hljs-params">city</span>):
    inFile = <span class="hljs-built_in">open</span>(<span class="hljs-string">&#x27;lec25_temperatures.csv&#x27;</span>)
    temps = []
    dates = []
    <span class="hljs-keyword">for</span> l <span class="hljs-keyword">in</span> inFile:
        data = l.strip().split(<span class="hljs-string">&#x27;,&#x27;</span>)
        c = data[<span class="hljs-number">0</span>]
        tem = data[<span class="hljs-number">1</span>]
        date = data[<span class="hljs-number">2</span>]
        <span class="hljs-keyword">if</span> c == city:
            temps.append(CtoF(<span class="hljs-built_in">float</span>(tem)))
            dates.append(date)
    <span class="hljs-keyword">return</span> temps, dates

<span class="hljs-keyword">def</span> <span class="hljs-title function_">getAverageTemps</span>():
    cities = getCities()[<span class="hljs-number">1</span>:]
    xPts = <span class="hljs-built_in">range</span>(<span class="hljs-built_in">len</span>(cities))
    aveTemp = []
    cityLabels = []
    <span class="hljs-keyword">for</span> c <span class="hljs-keyword">in</span> cities:
        temps, dates = getTempsForCity(c)
        aveTemp.append(<span class="hljs-built_in">sum</span>(temps)/<span class="hljs-built_in">len</span>(temps))
        cityLabels.append(c[<span class="hljs-number">0</span>:<span class="hljs-number">2</span>])
        <span class="hljs-built_in">print</span>(c[<span class="hljs-number">0</span>:<span class="hljs-number">2</span>], <span class="hljs-built_in">sum</span>(temps)/<span class="hljs-built_in">len</span>(temps))
        
    plt.figure(<span class="hljs-string">&#x27;Temps&#x27;</span>)
    plt.scatter(xPts, aveTemp)
    plt.title(<span class="hljs-string">&#x27;Ave. Temperatures&#x27;</span>)
    plt.xlabel(<span class="hljs-string">&#x27;City&#x27;</span>)
    plt.ylabel((<span class="hljs-string">&#x27;Degrees F&#x27;</span>))
    plt.xticks(xPts, cityLabels)

<span class="hljs-comment">## print average temperatures for all cities (and plot them)</span>
<span class="hljs-comment"># getAverageTemps()</span>

<span class="hljs-keyword">def</span> <span class="hljs-title function_">getAvgTempForYear</span>(<span class="hljs-params">tem, dat, y</span>):
    yearlyTemps = []
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-built_in">len</span>(tem)):
        <span class="hljs-keyword">if</span> y == dat[i][:<span class="hljs-number">4</span>]:
            yearlyTemps.append(tem[i])
    <span class="hljs-keyword">return</span> <span class="hljs-built_in">sum</span>(yearlyTemps)/<span class="hljs-built_in">len</span>(yearlyTemps), y

<span class="hljs-comment">## List of temps and a corresponding list of dates for a specific city</span>
temps,dates = getTempsForCity(<span class="hljs-string">&#x27;SEATTLE&#x27;</span>)
<span class="hljs-comment">## zip makes tuples of (0th elem from temps and 0th from dates)</span>
<span class="hljs-comment">##                     (1st from temps and 1st from dates)</span>
<span class="hljs-comment">##                     (ith from temps and ith from dates), etc.</span>
<span class="hljs-comment"># print(list(zip(temps, dates)))</span>

<span class="hljs-comment">## average temperatures for one year</span>
<span class="hljs-comment"># print(getAvgTempForYear(temps, dates, &#x27;1961&#x27;))</span>

            
<span class="hljs-comment">##### plot average temperatures for a few different cities</span>
<span class="hljs-keyword">def</span> <span class="hljs-title function_">getTempsByYearForCity</span>(<span class="hljs-params">city</span>):
    temps, dates = getTempsForCity(city)
    averages = []
    years = []
    <span class="hljs-keyword">for</span> y <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-number">1961</span>,<span class="hljs-number">2016</span>):
        tem = getAvgTempForYear(temps, dates, <span class="hljs-built_in">str</span>(y))[<span class="hljs-number">0</span>]
        averages.append(tem)
        years.append(<span class="hljs-built_in">str</span>(y))
    <span class="hljs-keyword">return</span> averages, years

<span class="hljs-keyword">if</span> <span class="hljs-literal">False</span>:
    plt.close()
    <span class="hljs-keyword">for</span> c <span class="hljs-keyword">in</span> (<span class="hljs-string">&#x27;BOSTON&#x27;</span>,<span class="hljs-string">&#x27;PHOENIX&#x27;</span>, <span class="hljs-string">&#x27;MIAMI&#x27;</span>, <span class="hljs-string">&#x27;SAN DIEGO&#x27;</span>):
        
        av, yr = getTempsByYearForCity(c)
        xPts = <span class="hljs-built_in">range</span>(<span class="hljs-built_in">len</span>(yr))
        plt.figure(<span class="hljs-string">&#x27;Temps by City&#x27;</span>)
        plt.plot(xPts, av, label = c)
        plt.title(<span class="hljs-string">&#x27;Ave. Temperatures&#x27;</span>)
        plt.xlabel(<span class="hljs-string">&#x27;Years since 1961&#x27;</span>)
        plt.ylabel((<span class="hljs-string">&#x27;Degrees F&#x27;</span>))
        plt.legend(loc = <span class="hljs-string">&#x27;best&#x27;</span>)
        
        
<span class="hljs-comment">##### plot yearly average temperature for a city, including range</span>

<span class="hljs-keyword">def</span> <span class="hljs-title function_">getTempsForYearRange</span>(<span class="hljs-params">tem, dat, y</span>):
    yearly = []
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-built_in">len</span>(tem)):
        <span class="hljs-keyword">if</span> y == dat[i][:<span class="hljs-number">4</span>]:
            yearly.append(tem[i])
    <span class="hljs-keyword">return</span> <span class="hljs-built_in">sum</span>(yearly)/<span class="hljs-built_in">len</span>(yearly), <span class="hljs-built_in">max</span>(yearly), <span class="hljs-built_in">min</span>(yearly), y
            
<span class="hljs-keyword">def</span> <span class="hljs-title function_">getTempsByYearForCityRange</span>(<span class="hljs-params">city</span>):
    temps, dates = getTempsForCity(city)
    averages = []
    maxes = []
    mins = []
    years = []
    <span class="hljs-keyword">for</span> y <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-number">1961</span>,<span class="hljs-number">2000</span>):
        tem, mx, mn, y = getTempsForYearRange(temps, dates, <span class="hljs-built_in">str</span>(y))
        averages.append(tem)
        maxes.append(mx)
        mins.append(mn)
        years.append(<span class="hljs-built_in">str</span>(y))
    <span class="hljs-keyword">return</span> averages, maxes, mins, years

<span class="hljs-keyword">if</span> <span class="hljs-literal">False</span>:
    plt.close()
    <span class="hljs-keyword">for</span> c <span class="hljs-keyword">in</span> (<span class="hljs-string">&#x27;BOSTON&#x27;</span>,<span class="hljs-string">&#x27;SAN DIEGO&#x27;</span>, <span class="hljs-string">&#x27;MIAMI&#x27;</span>):  <span class="hljs-comment"># try for BOSTON, SAN DIEGO, MIAMI</span>
        av, mx, mn, yr = getTempsByYearForCityRange(c)
        xPts = <span class="hljs-built_in">range</span>(<span class="hljs-built_in">len</span>(yr))
        plt.figure(<span class="hljs-string">&#x27;Temps by City: &#x27;</span>+c)
        plt.ylim(<span class="hljs-number">0</span>, <span class="hljs-number">100</span>)
        plt.plot(xPts, av, label = <span class="hljs-string">&#x27;mean&#x27;</span>)
        plt.plot(xPts, mx, label = <span class="hljs-string">&#x27;max&#x27;</span>)
        plt.plot(xPts, mn, label = <span class="hljs-string">&#x27;min&#x27;</span>)        
        plt.title(<span class="hljs-string">&#x27;Temperature Range: &#x27;</span> + c)
        plt.xlabel(<span class="hljs-string">&#x27;Years since 1961&#x27;</span>)
        plt.ylabel((<span class="hljs-string">&#x27;Degrees F&#x27;</span>))
        plt.legend(loc = <span class="hljs-string">&#x27;best&#x27;</span>)
        
        
<span class="hljs-comment">## look at number of days with a particular temperature by city</span>

<span class="hljs-keyword">def</span> <span class="hljs-title function_">getDayDistributionForCity</span>(<span class="hljs-params">city, year</span>):
    <span class="hljs-comment"># assume a range of temperatures from 0 to 100</span>
    temps, dates = getTempsForCity(city)
    newTemps = []
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-built_in">len</span>(dates)):
        <span class="hljs-keyword">if</span> year == dates[i][:<span class="hljs-number">4</span>]:
            newTemps.append(temps[i])
    <span class="hljs-comment">## want to map temperature to number of occurences</span>
    d = [<span class="hljs-number">0</span>]*<span class="hljs-number">100</span>
    <span class="hljs-keyword">for</span> t <span class="hljs-keyword">in</span> newTemps:
        tRound = <span class="hljs-built_in">round</span>(t)
        d[tRound] += <span class="hljs-number">1</span>
    <span class="hljs-keyword">return</span> d

<span class="hljs-keyword">if</span> <span class="hljs-literal">False</span>:
    plt.close()
    <span class="hljs-keyword">for</span> c <span class="hljs-keyword">in</span> (<span class="hljs-string">&#x27;BOSTON&#x27;</span>,<span class="hljs-string">&#x27;SAN DIEGO&#x27;</span>, <span class="hljs-string">&#x27;MIAMI&#x27;</span>):  <span class="hljs-comment"># try for BOSTON, SAN DIEGO, MIAMI</span>
        ans = getDayDistributionForCity(c, <span class="hljs-string">&#x27;1961&#x27;</span>)
        temps = []
        <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-number">100</span>):
            temps.append(i)
        plt.figure(<span class="hljs-string">&#x27;Distribution of Temps by City: &#x27;</span>+c)
        plt.bar(temps, ans)
       
        plt.title(<span class="hljs-string">&#x27;Temperature Distribution: &#x27;</span> + c)
        plt.xlabel(<span class="hljs-string">&#x27;Temperature&#x27;</span>)
        plt.ylabel((<span class="hljs-string">&#x27;Number of days&#x27;</span>))


<span class="hljs-keyword">if</span> <span class="hljs-literal">False</span>:
    plt.close()
    <span class="hljs-keyword">for</span> c <span class="hljs-keyword">in</span> (<span class="hljs-string">&#x27;SAN DIEGO&#x27;</span>,):  <span class="hljs-comment"># try for BOSTON, SAN DIEGO</span>
        plt.figure(<span class="hljs-string">&#x27;Distribution of Temps by City&#x27;</span>)
        <span class="hljs-keyword">for</span> y <span class="hljs-keyword">in</span> (<span class="hljs-string">&#x27;1961&#x27;</span>,<span class="hljs-string">&#x27;2015&#x27;</span>): <span class="hljs-comment"># also check (&#x27;1961&#x27;,&#x27;2015&#x27;)</span>
            ans = getDayDistributionForCity(c, y)
            temps = []
            <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-number">100</span>):
                temps.append(i)
            <span class="hljs-keyword">if</span> y == <span class="hljs-string">&#x27;1961&#x27;</span>:
                plt.bar(temps, ans, color = <span class="hljs-string">&#x27;blue&#x27;</span>, label = y, alpha=<span class="hljs-number">0.5</span>)
            <span class="hljs-keyword">else</span>:
                plt.bar(temps, ans, color = <span class="hljs-string">&#x27;red&#x27;</span>, label = y, alpha=<span class="hljs-number">0.5</span>)
       
        plt.title(<span class="hljs-string">&#x27;Temperature Distribution: &#x27;</span> + c)
        plt.xlabel(<span class="hljs-string">&#x27;Temperature&#x27;</span>)
        plt.ylabel((<span class="hljs-string">&#x27;Number of days&#x27;</span>))
        plt.legend(loc = <span class="hljs-string">&#x27;best&#x27;</span>)

<span class="hljs-keyword">if</span> <span class="hljs-literal">False</span>:
    plt.close()
    <span class="hljs-keyword">for</span> c <span class="hljs-keyword">in</span> (<span class="hljs-string">&#x27;BOSTON&#x27;</span>,):  <span class="hljs-comment"># try for BOSTON, SAN DIEGO</span>
        plt.figure(<span class="hljs-string">&#x27;Distribution of Temps by City&#x27;</span>)
        <span class="hljs-keyword">for</span> y <span class="hljs-keyword">in</span> (<span class="hljs-string">&#x27;1961&#x27;</span>, <span class="hljs-string">&#x27;2015&#x27;</span>):
            ans = getDayDistributionForCity(c, y)
            temps = []
            <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-number">100</span>):
                temps.append(i)
            <span class="hljs-keyword">if</span> y == <span class="hljs-string">&#x27;1961&#x27;</span>:
                plt.subplot(<span class="hljs-number">2</span>,<span class="hljs-number">1</span>,<span class="hljs-number">1</span>)
                plt.ylim(<span class="hljs-number">0</span>,<span class="hljs-number">20</span>)
                plt.xlabel(<span class="hljs-string">&#x27;Temperature&#x27;</span>)
                plt.ylabel((<span class="hljs-string">&#x27;Number of days&#x27;</span>))
                plt.bar(temps, ans, color = <span class="hljs-string">&#x27;blue&#x27;</span>, label = y)
            <span class="hljs-keyword">else</span>:
                plt.subplot(<span class="hljs-number">2</span>,<span class="hljs-number">1</span>,<span class="hljs-number">2</span>)
                plt.ylim(<span class="hljs-number">0</span>,<span class="hljs-number">20</span>)
                plt.xlabel(<span class="hljs-string">&#x27;Temperature&#x27;</span>)
                plt.ylabel((<span class="hljs-string">&#x27;Number of days&#x27;</span>))
                plt.bar(temps, ans, color = <span class="hljs-string">&#x27;red&#x27;</span>, label = y)
       
        <span class="hljs-comment">#plt.title(&#x27;Temperature Distribution: &#x27; + c)</span>
        plt.legend(loc = <span class="hljs-string">&#x27;best&#x27;</span>)
</code></pre>
`,p={book:s,chapter:n,chapterTitle:a,slug:l,title:e,headings:t,html:i};export{s as book,n as chapter,a as chapterTitle,p as default,t as headings,i as html,l as slug,e as title};
