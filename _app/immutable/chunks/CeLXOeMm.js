const e="hello-algo",t="chapter_appendix",o="Appendix",n="contribution",l="Contributing Together (المساهمة معاً)",i=[{depth:3,id:"minor-content-adjustments-تعديلات-بسيطة-على-المحتوى",text:"Minor Content Adjustments (تعديلات بسيطة على المحتوى)"},{depth:3,id:"content-creation-إنشاء-المحتوى",text:"Content Creation (إنشاء المحتوى)"},{depth:3,id:"docker-deployment-النشر-باستخدام-docker",text:"Docker Deployment (النشر باستخدام Docker)"}],p=`<p>نظراً لمحدودية القدرات، قد يغيب عن هذا الكتاب بعض المحتوى أو تعتريه أخطاء لا مفر منها. ونحن نقدّر تفهّمك، ونشكر لك مساعدتك في تصحيحها. وإذا اكتشفت أخطاء مطبعية أو روابط معطّلة أو محتوى ناقصاً أو صياغة غامضة أو شرحاً غير واضح أو مشكلات في البنية، فنرجو أن تساعدنا في تصحيحها لنقدّم للقراء موارد تعليمية أعلى جودة.</p>
<p>ستُعرض معرّفات GitHub الخاصة بجميع <a href="https://github.com/krahets/hello-algo/graphs/contributors">المساهمين</a> في الصفحة الرئيسية لمستودع الكتاب، وفي النسخة الإلكترونية، وفي نسخة PDF، تقديراً لمساهماتهم غير الأنانية في مجتمع المصادر المفتوحة.</p>
<div class="note">
<p class="note__title">سحر المصادر المفتوحة</p>
<p>غالباً ما تكون الفترة الفاصلة بين طبعتي كتاب ورقي طويلة جداً، مما يجعل تحديث المحتوى أمراً شاقاً للغاية.</p>
<p>أما في هذا الكتاب مفتوح المصدر، فقد تقلّص زمن تحديث المحتوى إلى بضعة أيام أو حتى ساعات فحسب.</p>
</div>
<h3 id="minor-content-adjustments-تعديلات-بسيطة-على-المحتوى"><bdi>Minor Content Adjustments </bdi>(تعديلات بسيطة على المحتوى)</h3>
<p>كما يوضح الشكل أدناه، توجد «أيقونة تعديل» في الزاوية العلوية اليمنى من كل صفحة. ويمكنك تعديل النص أو الشيفرة باتباع الخطوات التالية.</p>
<ol>
<li>انقر «أيقونة التعديل». وإذا ظهرت لك رسالة تطلب منك «إنشاء نسخة متفرعة (Fork) من هذا المستودع»، فوافق على العملية.</li>
<li>عدّل محتوى ملف المصدر بصيغة Markdown، وتحقق من صحة المحتوى، وحافظ على اتساق التنسيق قدر الإمكان.</li>
<li>اكتب وصفاً لتعديلاتك في أسفل الصفحة، ثم انقر زر «Propose file change». وبعد تحميل الصفحة الجديدة، انقر زر «Create pull request» لإرسال طلب السحب (pull request).</li>
</ol>
<p><img src="/arabic-cs-library/images/hello-algo/chapter_appendix--edit_markdown.png" alt="زر تعديل الصفحة"></p>
<p>لا يمكن تعديل الصور مباشرةً. لذا يرجى وصف المشكلة بإنشاء <a href="https://github.com/krahets/hello-algo/issues">Issue</a> جديد أو بترك تعليق. وسنعيد رسم الصور واستبدالها في أقرب وقت.</p>
<h3 id="content-creation-إنشاء-المحتوى"><bdi>Content Creation </bdi>(إنشاء المحتوى)</h3>
<p>إذا كنت مهتماً بالمساهمة في هذا المشروع مفتوح المصدر، سواء بترجمة الشيفرة إلى لغات برمجة أخرى أو بتوسيع محتوى المقالات، فستحتاج إلى اتباع سير عمل طلب السحب (Pull Request) أدناه.</p>
<ol>
<li>سجّل الدخول إلى GitHub وفرّع (Fork) <a href="https://github.com/krahets/hello-algo">مستودع شيفرة</a> الكتاب إلى حسابك الشخصي.</li>
<li>انتقل إلى صفحة مستودعك المتفرع، واستخدم الأمر <code>git clone</code> لاستنساخ المستودع إلى جهازك المحلي.</li>
<li>أنشئ المحتوى محلياً وأجرِ اختبارات شاملة للتحقق من صحة الشيفرة.</li>
<li>ثبّت التغييرات المحلية وادفعها إلى المستودع البعيد.</li>
<li>حدّث صفحة المستودع وانقر زر «Create pull request» لإرسال طلب السحب.</li>
</ol>
<h3 id="docker-deployment-النشر-باستخدام-docker"><bdi>Docker Deployment </bdi>(النشر باستخدام Docker)</h3>
<p>من الدليل الجذري لـ <code>hello-algo</code>، نفّذ أمر Docker التالي للوصول إلى المشروع على <code>http://localhost:8000</code>:</p>
<pre><code class="language-shell">docker-compose up -d
</code></pre>
<p>واستخدم الأمر التالي لإزالة النشر:</p>
<pre><code class="language-shell">docker-compose down
</code></pre>
`,c={book:e,chapter:t,chapterTitle:o,slug:n,title:l,headings:i,html:p};export{e as book,t as chapter,o as chapterTitle,c as default,i as headings,p as html,n as slug,l as title};
