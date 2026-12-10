const n="mit-6100l",s="recitations",t="الجلسات التطبيقية",e="rec8",i="الجلسة التطبيقية 8: **Recursion (الاستدعاء الذاتي)**",r=[{depth:2,id:"sources-attribution-and-license-المصادر-والنسبة-والترخيص",text:"Sources, attribution and license (المصادر والنسبة والترخيص)"},{depth:2,id:"related-lecture-المحاضرة-المرتبطة",text:"Related lecture (المحاضرة المرتبطة)"},{depth:2,id:"reminders-تذكيرات",text:"Reminders (تذكيرات)"},{depth:2,id:"recursion-المحاضرتان-15-و16-الاستدعاء-الذاتي",text:"Recursion (المحاضرتان 15 و16: الاستدعاء الذاتي)"},{depth:3,id:"what-is-recursion-ما-هو-الاستدعاء-الذاتي-what-is-recursion",text:"What is Recursion? (ما هو الاستدعاء الذاتي (What is Recursion)؟)"},{depth:3,id:"signs-that-point-to-recursion-علامات-تدلنا-على-استعمال-الاستدعاء-الذاتي",text:"Signs that point to recursion (علامات تدلّنا على استعمال الاستدعاء الذاتي)"},{depth:3,id:"examples-of-tasks-that-can-use-recursion-أمثلة-على-مهام-يمكن-أن-تستعمل-الاستدعاء-الذاتي",text:"Examples of tasks that can use recursion (أمثلة على مهام يمكن أن تستعمل الاستدعاء الذاتي)"},{depth:3,id:"general-recursive-structure-البنية-العامة-للاستدعاء-الذاتي",text:"General Recursive Structure (البنية العامة للاستدعاء الذاتي)"}],o=`<h1><bdi><strong>Recitation 8 </bdi>(الجلسة التطبيقية 8)</strong></h1>
<h2 id="sources-attribution-and-license-المصادر-والنسبة-والترخيص"><bdi>Sources, attribution and license </bdi>(المصادر والنسبة والترخيص)</h2>
<p>المادة الأصلية: <strong><strong>Ana Bell (آنا بيل)</strong></strong>، <strong>MIT OpenCourseWare (MIT OCW)</strong>، معهد ماساتشوستس للتكنولوجيا، مقرر <strong>6.100L: مقدمة في علوم الحاسوب والبرمجة باستخدام Python</strong>، <strong>خريف 2022 (Fall 2022)</strong>.</p>
<ul>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_rec08_zip/">صفحة الجلسة الرسمية على OCW</a>.</li>
</ul>
<p>هذه ترجمة وتكييف عربي غير رسمي وفق <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">رخصة CC BY-NC-SA 4.0: النسبة–غير التجاري–المشاركة بالمثل</a>، ولا تعني اعتمادًا أو تأييدًا من MIT أو MIT OCW. <a href="https://ocw.mit.edu/terms/">شروط الاستخدام والاستشهاد</a>.</p>
<p><strong>منهج الترجمة:</strong> لكل عنوان في الملخّص الأصلي عنوان مستقل، وحُفظ ترتيب العناوين والمحاور والتذكيرات والأمثلة كما في الأصل. الشيفرة محفوظة بالإنجليزية، ولم تُترجَم أسماء الدوال ولا الكلمات المفتاحية ولا أسماء المتغيّرات. لم تُضمَّن صور.</p>
<p><strong>ملاحظة المترجم:</strong> المصدر ملف PDF. كان سطر التعليق في المثال الأخير مكتوبًا على سطرين بسبب التفاف النصّ، فُجمعا في تعليق واحد، وعوّضت علامات التنصيص المنحنية « “ ” » بعلامات ASCII حتى تعمل الشيفرة كما كُتبت.</p>
<h2 id="related-lecture-المحاضرة-المرتبطة"><bdi>Related lecture </bdi>(المحاضرة المرتبطة)</h2>
<p>تُرافق هذه الجلسة التطبيقية <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-16-recursion-on-non-numerics/">المحاضرة 16: الاستدعاء الذاتي على <strong>Recursion on Non-Numerics (غير الأعداد)</strong></a>. ويعرض ملخّصها <strong>Recursion (الاستدعاء الذاتي)</strong> كما في المحاضرتين 15 و16.</p>
<h2 id="reminders-تذكيرات"><bdi><strong>Reminders </bdi>(تذكيرات)</strong></h2>
<p>6.100L، الجلسة التطبيقية 8 — 4 نوفمبر 2022.</p>
<ul>
<li>مسابقة MQ8 يوم الاثنين 11/7.</li>
<li>التسليم المرحلي في منتصف مجموعة المسائل PSET 4 مستحقّ الساعة 9 مساءً يوم الأربعاء 11/9.</li>
</ul>
<h2 id="recursion-المحاضرتان-15-و16-الاستدعاء-الذاتي"><bdi><strong>Recursion </bdi>(المحاضرتان 15 و16: الاستدعاء الذاتي)</strong></h2>
<h3 id="what-is-recursion-ما-هو-الاستدعاء-الذاتي-what-is-recursion"><bdi>What is Recursion? (ما هو الاستدعاء الذاتي </bdi>(What is Recursion)؟)</h3>
<ul>
<li>طريقة برمجية تُستعمل غالبًا بدلًا من <strong>iteration (التكرار)</strong>.</li>
<li>من الناحية الخوارزمية، طريقة لتصميم الحلول بمبدأ «اقسم وغلب» (divide-and-conquer) — أي تحويل المسألة إلى نسخة أبسط من المسألة نفسها.</li>
<li>من الناحية الدلالية، تقنية برمجية تستدعي فيها الدالة نفسها (لكن إلى أجل غير مميّد).</li>
<li>إن لاحظت أنّك تحلّ المسألة نفسها مرارًا، فقد يكون استعمال الاستدعاء الذاتي أسهل.</li>
</ul>
<h3 id="signs-that-point-to-recursion-علامات-تدلنا-على-استعمال-الاستدعاء-الذاتي"><bdi>Signs that point to recursion </bdi>(علامات تدلّنا على استعمال الاستدعاء الذاتي)</h3>
<ul>
<li>ندرك أنّ أمامنا مسألة نحلّها عدّة مرّات.</li>
<li>عدد التكرارات المطلوبة غير معروف.</li>
<li>نريد حلًّا يبدو «أجمل» من الحل التكراري.</li>
</ul>
<h3 id="examples-of-tasks-that-can-use-recursion-أمثلة-على-مهام-يمكن-أن-تستعمل-الاستدعاء-الذاتي"><bdi>Examples of tasks that can use recursion </bdi>(أمثلة على مهام يمكن أن تستعمل الاستدعاء الذاتي)</h3>
<ul>
<li><strong>Fibonacci (فيبوناتشي)</strong>.</li>
<li><strong>Towers of Hanoi (أبراج هانوي)</strong>.</li>
<li>المتتاليات (مثل الهندسية والحسابية إلخ…).</li>
<li>ضرب أو جمع أو طرح متتاليات.</li>
</ul>
<h3 id="general-recursive-structure-البنية-العامة-للاستدعاء-الذاتي"><bdi><strong>General Recursive Structure </bdi>(البنية العامة للاستدعاء الذاتي)</strong></h3>
<p><strong>الهدف:</strong> أن نواصل التقليص إلى مسألة أبسط حتى نعرف كيف نحلّ المسألة الأبسط.</p>
<p>يتكوّن برنامج استدعاء ذاتي عامّ من جزأين:</p>
<h4><bdi><strong>Base Case </bdi>(1. الحالة الأساس)</strong></h4>
<ul>
<li>حين تصل إلى حالة بسيطة يمكن حلّها.</li>
<li>يجب أن تصل إلى هذه الحالة دائمًا، وإلا فقد حصلت على استدعاء ذاتي لا نهائي.</li>
</ul>
<p>مثلًا:</p>
<pre><code class="language-python"><span class="hljs-keyword">if</span> a == <span class="hljs-number">1</span>:
    <span class="hljs-keyword">return</span> <span class="hljs-number">1</span>
<span class="hljs-keyword">elif</span> a == <span class="hljs-number">0</span>:
    <span class="hljs-keyword">return</span> <span class="hljs-number">0</span>
</code></pre>
<h4><bdi><strong>Recursive Case </bdi>(2. الحالة الاستدعائية)</strong></h4>
<ul>
<li>فكّر: كيف يمكنني تقليل المسألة في هذه الخطوة؟</li>
<li>عادةً نستدعي دالتنا بمدخلات تجعل مسألتنا بسيطة أو أصغر.</li>
</ul>
<p>مثلًا:</p>
<pre><code class="language-python">recurse(a-<span class="hljs-number">1</span>) <span class="hljs-comment"># -2 is our modification to &quot;simplify&quot; the problem.</span>
</code></pre>
`,a={book:n,chapter:s,chapterTitle:t,slug:e,title:i,headings:r,html:o};export{n as book,s as chapter,t as chapterTitle,a as default,r as headings,o as html,e as slug,i as title};
