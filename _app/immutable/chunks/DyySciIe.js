const s="mit-6100l",e="lecture-15",n="المحاضرة 15: الاستدعاء الذاتي (Recursion)",o="exercises",t="تمرين المحاضرة 15 وحلّه: القوة بالاستدعاء الذاتي",r=[{depth:2,id:"1-question-1-of-1-السؤال-1-من-1",text:"1) Question 1 of 1 (السؤال 1 من 1)"},{depth:2,id:"here-is-the-solution-we-wrote-إليك-الحل-الذي-كتبناه",text:"Here is the solution we wrote (إليك الحل الذي كتبناه)"},{depth:2,id:"closing-source-notice-إشعار-المصدر-الختامي",text:"Closing source notice (إشعار المصدر الختامي)"}],a=`<div class="exercises"><h1><bdi>Finger Exercises Lecture 15 (المحاضرة 15: <strong>finger exercises </bdi>(تمرين الإصبع)</strong>)</h1>
<p>المصادر: <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-15-recursion/">السؤال في صفحة المحاضرة</a>، و<a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_ex15_sol.pdf">ملف الحل الرسمي</a>.</p>
<p>إعداد الأصل: <strong>Ana Bell / MIT OpenCourseWare، معهد ماساتشوستس للتكنولوجيا</strong>، مقرر 6.100L، خريف 2022. ترجمة وتكييف عربيان غير رسميين للاستخدام غير التجاري، ولا يعنيان اعتماد MIT. الترخيص: <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>، مع احترام استثناءات الأطراف الثالثة في الأصل.</p>
<p>كانت الأسئلة أدناه مستحقة يوم الأربعاء 2 نوفمبر 2022، الساعة 03:00:00 مساءً.</p>
<h2 id="1-question-1-of-1-السؤال-1-من-1"><bdi>1) Question 1 of 1 </bdi>(السؤال 1 من 1)</h2>
<p>نفّذ الدالة التي تستوفي المواصفات التالية:</p>
<ul>
<li><code>base</code>: <strong>Integer (عدد صحيح)</strong> أو <strong>float (عدد ذو فاصلة عائمة)</strong>.</li>
<li><code>exp</code>: عدد صحيح أكبر من أو يساوي صفرًا.</li>
<li>تُرجع <code>base</code> مرفوعًا إلى القوة <code>exp</code> باستخدام <strong>recursion (الاستدعاء الذاتي)</strong>.</li>
<li>تلميح: <strong>Base case (الحالة الأساسية)</strong> عندما <code>exp = 0</code>. وإلا، في <strong>Recursive case (الحالة العودية)</strong>، تُرجع حاصل ضرب <code>base</code> في <code>base</code> مرفوعًا إلى القوة <code>exp-1</code>.</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">recur_power</span>(<span class="hljs-params">base, exp</span>):
    <span class="hljs-string">&quot;&quot;&quot;
    base: int or float.
    exp: int &gt;= 0

    Returns base to the power of exp using recursion.
    Hint: Base case is when exp = 0. Otherwise, in the recursive
    case you return base * base^(exp-1).
    &quot;&quot;&quot;</span>
    <span class="hljs-comment"># Your code here</span>

<span class="hljs-comment"># Examples:</span>
<span class="hljs-built_in">print</span>(recur_power(<span class="hljs-number">2</span>,<span class="hljs-number">5</span>)  <span class="hljs-comment"># prints 32</span>
</code></pre>
<blockquote>
<p><strong>ملاحظة المترجم:</strong> ينقص سطر المثال قوس إغلاق في الأصل نفسه؛ أُبقي كما هو، وليس هذا خطأ في الترجمة. الرمز <code>^</code> في نص التلميح وصف رياضي للقوة، وليس معامل القوة في Python.</p>
</blockquote>
<p>حقل الإجابة في الأصل:</p>
<pre><code class="language-python"><span class="hljs-comment"># your function here</span>
</code></pre>
<p>لديك عدد غير محدود من محاولات التسليم المتبقية.</p>
<h2 id="here-is-the-solution-we-wrote-إليك-الحل-الذي-كتبناه"><bdi><strong>Here is the solution we wrote </bdi>(إليك الحل الذي كتبناه)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">recur_power</span>(<span class="hljs-params">base, exp</span>):
    <span class="hljs-keyword">if</span> exp &lt;= <span class="hljs-number">0</span>:
        <span class="hljs-keyword">return</span> <span class="hljs-number">1</span>
    <span class="hljs-keyword">return</span> base * recur_power(base, exp - <span class="hljs-number">1</span>)
</code></pre>
<h2 id="closing-source-notice-إشعار-المصدر-الختامي"><bdi><strong>Closing source notice </bdi>(إشعار المصدر الختامي)</strong></h2>
<p>MIT OpenCourseWare — <a href="https://ocw.mit.edu">https://ocw.mit.edu</a>. مقرر 6.100L: مقدمة في علوم الحاسوب والبرمجة باستخدام Python، خريف 2022. لمعلومات الاستشهاد بهذه المواد وشروط الاستخدام: <a href="https://ocw.mit.edu/terms">https://ocw.mit.edu/terms</a>.</p>
</div>`,c={book:s,chapter:e,chapterTitle:n,slug:o,title:t,headings:r,html:a};export{s as book,e as chapter,n as chapterTitle,c as default,r as headings,a as html,o as slug,t as title};
