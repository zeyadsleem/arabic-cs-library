const e="go-production",s="go",o="برمجة Go الاحترافية من الصفر",c="spec-introduction",n="المواصفة: المدخل والتصريحات",d=[{depth:2,id:"ما-هي-المواصفة",text:"ما هي المواصفة"},{depth:2,id:"الشيفرة-المصدرية",text:"الشيفرة المصدرية"},{depth:2,id:"الرموز-والفواصل-المنقوطة",text:"الرموز والفواصل المنقوطة"},{depth:2,id:"القيم-الحرفية",text:"القيم الحرفية"},{depth:2,id:"الثوابت-والمتغيرات",text:"الثوابت والمتغيّرات"},{depth:2,id:"المراجع",text:"المراجع"}],t=`<h2 id="ما-هي-المواصفة">ما هي المواصفة</h2>
<p><a href="https://go.dev/ref/spec">مواصفة لغة Go</a> هي الوثيقة التي تقول ما هي اللغة بالضبط: كل قاعدة، وكل سلوك، وكل حالة حدّية. ليست درسًا ولا مقدمة، بل مرجع. وحين يختلف الناس على سلوك برنامج، الجواب فيها. والفيديو يقرأها إلى جانب مشاريع حقيقية، لأن القاعدة وحدها لا تُفهم حتى ترى تطبيقها.</p>
<p>تبدأ المواصفة بتعريف اللغة: عامة الأغراض، صُمّمت مع برمجة الأنظمة في الحسبان، ثابتة الأنواع، ذات جامع نفايات (garbage collector)، وفيها دعم صريح للبرمجة المتزامنة. والبرامج تُبنى من حزم، والحزم تسمح بإدارة فعّالة للاعتماديات.</p>
<h2 id="الشيفرة-المصدرية">الشيفرة المصدرية</h2>
<p>شيفرة Go نصّ Unicode بترميز UTF-8. وهذا يفسّر ما رأيناه في درس البناء: حرف صيني أو عربي في نصّ برنامجك ليس استثناءً يحتاج مكتبة، بل حالة أساسية في اللغة.</p>
<p>والتعليقات نوعان: <code>//</code> لسطر واحد، و<code>/* ... */</code> لكتلة. التعليق أحادي السطر ليس للجمال: إذا بدأ باسم الدالة أو النوع مباشرةً، صار وثيقةً رسمية تظهر في <code>go doc</code> وفي <code>pkg.go.dev</code>. ولهذا تجد في المشاريع الكبيرة تعليقًا قبل كل دالة مصدَّرة يبدأ باسمها.</p>
<h2 id="الرموز-والفواصل-المنقوطة">الرموز والفواصل المنقوطة</h2>
<p>المترجم يقسّم الملف إلى رموز (tokens): معرّفات، وكلمات محجوزة، ومعاملات، وعلامات ترقيم، وقيم حرفية. والكلمات المحجوزة (<code>func</code>, <code>return</code>, <code>if</code>, <code>chan</code>, <code>range</code>...) لا تصلح أسماءً.</p>
<p>والفاصلة المنقوطة شبه غائبة من شيفرة Go، لأن المترجم يُدخلها تلقائيًا في نهاية السطر إذا كان آخر رمز فيه معرّفًا أو قيمة حرفية أو <code>return</code> أو <code>break</code> أو <code>++</code> أو <code>--</code> أو <code>)</code> أو <code>}</code>. القاعدة تبدو تفصيلًا، لكنها سبب قاعدة عملية: لا تضع قوس <code>{</code> في سطر جديد، لأن المترجم سيُدخل فاصلة منقوطة قبلها ويُفسد التركيب.</p>
<h2 id="القيم-الحرفية">القيم الحرفية</h2>
<ul>
<li><strong>عدد صحيح</strong>: <code>42</code>, <code>0x2A</code>, <code>1_000</code>.</li>
<li><strong>عشري</strong>: <code>3.14</code>, <code>1e9</code>.</li>
<li><strong>تخيّلي</strong>: <code>2i</code>.</li>
<li><strong>محرف (rune)</strong>: بين علامتي تنصيص مفردتين، مثل <code>'ع'</code> أو <code>'\\n'</code>. والـ rune نقطة Unicode، وقد تشغل أكثر من بايت.</li>
<li><strong>نص</strong>: بين علامتي تنصيص مزدوجتين، أو بين علامتي backtick لنصّ خام يمتد على أسطر ويحتفظ بكل ما فيه دون معالجة.</li>
</ul>
<h2 id="الثوابت-والمتغيرات">الثوابت والمتغيّرات</h2>
<pre><code class="language-go"><span class="hljs-keyword">const</span> MaxUsers = <span class="hljs-number">100</span>
<span class="hljs-keyword">const</span> Pi = <span class="hljs-number">3.14159</span>
</code></pre>
<p>الثابت يُقيَّم وقت الترجمة، ولا يمكن تغييره بعدها. وأنواعه: أعداد ونصوص وبوليان. وله ميزة صغيرة مهمة: الثابت غير النوعي (untyped constant) يأخذ نوعه من السياق الذي يُستخدم فيه، فـ <code>MaxUsers</code> يصبح <code>int</code> حين يُقارن بعدد، و<code>float64</code> حين يُقارن بعشري.</p>
<p>أما المتغيّر فموقع تخزين له اسم وعنوان في الذاكرة. والمواصفة تفرّق بين ما يمكن أخذ عنوانه وما لا يمكن: عناصر المصفوفة وحقول البنية لها مواقع ثابتة، فيمكن أخذ مؤشر إليها، أما قيمة داخل قائمة فليست كذلك، لأن الجدول يعيد تنظيم دلوه مع كل إضافة أو حذف.</p>
<p>والمتغيّر غير المُسنَد يأخذ القيمة الصفرية لنوعه: صفر للأعداد، ونص فارغ، و<code>false</code> للبوليان، و<code>nil</code> للمراجع والواجهات. وبنية بلا تهيئة تُهيّأ حقولها واحدًا واحدًا بالقاعدة نفسها.</p>
<p><img src="/arabic-cs-library/images/go-production/spec-introduction.webp" alt="لقطة من الفيديو: المواصفة: المدخل والتصريحات"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li>الفيديو: <a href="https://www.youtube.com/watch?v=DlRXQNOK4m8&amp;t=0s">The GO programming language specification</a> — قسمَا «Introduction and syntax» و«Tokens and literals»</li>
<li><a href="https://go.dev/ref/spec#Introduction">المواصفة: Introduction</a> و<a href="https://go.dev/ref/spec#Source_code_representation">Source code representation</a></li>
<li><a href="https://go.dev/ref/spec#Constants">المواصفة: Constants</a> و<a href="https://go.dev/ref/spec#Variables">Variables</a></li>
<li><a href="https://go.dev/doc/comment">Go Doc Comments</a> — كيف تُكتب تعليقات التوثيق</li>
</ul>
`,a={book:e,chapter:"go",chapterTitle:o,slug:c,title:n,headings:d,html:t};export{e as book,s as chapter,o as chapterTitle,a as default,d as headings,t as html,c as slug,n as title};
