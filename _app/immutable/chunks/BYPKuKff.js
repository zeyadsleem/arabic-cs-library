const s="backend-first-principles",a="scaling-part-2",n="توسيع الخلفية وهندسة الأداء: الجزء الثاني",p="database-scaling",l="قاعدة البيانات: نسخ للقراءة وتقسيم للكتابة",e=[{depth:2,id:"لماذا-تتعثر-قاعدة-البيانات-أولا",text:"لماذا تتعثّر قاعدة البيانات أولًا"},{depth:2,id:"نسخ-القراءة",text:"نسخ القراءة"},{depth:2,id:"القراءة-بعد-الكتابة",text:"القراءة بعد الكتابة"},{depth:2,id:"التقسيم-الأفقي",text:"التقسيم الأفقي"},{depth:2,id:"المراجع",text:"المراجع"}],c=`<h2 id="لماذا-تتعثر-قاعدة-البيانات-أولا">لماذا تتعثّر قاعدة البيانات أولًا</h2>
<p>بعد أن صارت الخلفية نسخًا متعدّدة، ينتقل العنق إلى الطبقة التي لا تتضاعف بمجرّد إضافة نسخة: قاعدة البيانات. كل النسخ تسأل المخزن نفسه، فالقراءة والكتابة تتراكمان في مكان واحد.</p>
<h2 id="نسخ-القراءة">نسخ القراءة</h2>
<p>أشهر حلّ وأوضحه: نسخة أساس تستقبل الكتابة، ونسخ أخرى تُنسخ عنها البيانات وتخدم القراءة. وفي أغلب التطبيقات القراءة أكثر من الكتابة بكثير، فتوزيعها على عدّة نسخ يخفّف الحمل عن الأساس ويقصّر الطوابير.</p>
<p>والنسخ ليس مجانيًّا في الفهم: البيانات تصل إلى النسخ بعد لحظة من كتابتها في الأساس، وهذه اللحظة تُسمّى تأخّر النسخ.</p>
<h2 id="القراءة-بعد-الكتابة">القراءة بعد الكتابة</h2>
<p>هنا تظهر المشكلة التي يشرحها المؤلف بمثال: المستخدم يغيّر اسمه في صفحة حسابه، فيُكتب التغيير في الأساس، ثم يُعاد تحميل الصفحة فتقرأ من نسخة لم تصلها الكتابة بعد، فيرى اسمه القديم ويظنّ أن الحفظ فشل.</p>
<p>وفي عمليات أخطر من الاسم، كالدفع أو الفاتورة، قد يكون الأثر أسوأ من إحراج: قرار يُبنى على رقم لم يُحدَّث. ولها حلول ثلاثة: أن تُقرأ بيانات المستخدم من الأساس بعد كتابته لمدّة قصيرة، أو أن يُمرَّر وقت آخر كتابة مع الطلب فتُقرأ من نسخة بلغت ذلك الوقت، أو أن يُنتظر حتى تُلحق النسخة بالأساس قبل الردّ.</p>
<pre><code class="language-sql"><span class="hljs-comment">-- الكتابة تذهب إلى الأساس</span>
<span class="hljs-keyword">UPDATE</span> users <span class="hljs-keyword">SET</span> name <span class="hljs-operator">=</span> $<span class="hljs-number">1</span> <span class="hljs-keyword">WHERE</span> id <span class="hljs-operator">=</span> $<span class="hljs-number">2</span>;

<span class="hljs-comment">-- القراءة العادية تذهب إلى نسخة، والقراءة الحسّاسة إلى الأساس</span>
<span class="hljs-keyword">SELECT</span> name <span class="hljs-keyword">FROM</span> users <span class="hljs-keyword">WHERE</span> id <span class="hljs-operator">=</span> $<span class="hljs-number">2</span>;   <span class="hljs-comment">-- replica</span>
<span class="hljs-keyword">SELECT</span> balance <span class="hljs-keyword">FROM</span> wallets <span class="hljs-keyword">WHERE</span> user_id <span class="hljs-operator">=</span> $<span class="hljs-number">2</span>;  <span class="hljs-comment">-- primary</span>
</code></pre>
<h2 id="التقسيم-الأفقي">التقسيم الأفقي</h2>
<p>الحلّ الثاني للجداول الضخمة هو التقسيم: بدل أن تحمل النسخة الواحدة جدولًا فيه مليارات الصفوف، تقسّمه إلى أجزاء بحسب مفتاح، فيأخذ كل جهاز جزءًا. في الرسم يقسم المؤلف جدول الطلبات إلى نصفين: مستخدمون من واحد إلى خمسة، ومستخدمون من ستة إلى عشرة.</p>
<p>والمكسب مباشر: استعلام يمرّ على مليار صف ليس كاستعلام يمرّ على نصفها، والفهرس نفسه يصغر فيدخل الذاكرة.</p>
<p>والثمن لا يُهمَل: استعلام يجمع بين جزءين يصير رحلة شبكة، والمعاملات العابرة للأجزاء تفقد بساطتها، وإعادة التقسيم لاحقًا عمل شاقّ، وتوزيع المفاتيح قد يجعل جزءًا ساخنًا والبقية نائمة. لذلك يقول المؤلف: التقسيم يُؤجَّل حتى تظهر الحاجة الحقيقية، لا يُبدأ به من أول يوم.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/scaling-part-2--database-scaling--replicas.jpg" alt="رسم المؤلف على السبورة يكتب فيه قاعدة أساس في الأعلى، وتتفرّع منها خطوط إلى ثلاث نسخ للقراءة في الأسفل"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=sOhAopEwjH4&amp;t=1700s">الفيديو على يوتيوب</a></li>
<li><a href="https://aws.amazon.com/builders-library/">مكتبة أنماط بناء الأنظمة السحابية</a></li>
</ul>
`,t={book:s,chapter:a,chapterTitle:n,slug:p,title:l,headings:e,html:c};export{s as book,a as chapter,n as chapterTitle,t as default,e as headings,c as html,p as slug,l as title};
