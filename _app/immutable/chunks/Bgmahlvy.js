const t="go-tasker",n="part1",o="الجزء الأول: قاعدة البيانات والنماذج وكائنات النقل",e="environment-configuration",A="إعداد متغيّرات البيئة",E=[{depth:2,id:"لماذا-يفشل-الخادم-أول-مرة",text:"لماذا يفشل الخادم أول مرة؟"},{depth:2,id:"ما-نحتاجه-قبل-أول-تشغيل",text:"ما نحتاجه قبل أول تشغيل"},{depth:2,id:"شكل-ملف-المتغيرات",text:"شكل ملف المتغيّرات"},{depth:2,id:"مفاتيح-المصادقة",text:"مفاتيح المصادقة"},{depth:2,id:"ما-يتغير-عند-النشر",text:"ما يتغيّر عند النشر"},{depth:2,id:"المراجع",text:"المراجع"}],i=`<h2 id="لماذا-يفشل-الخادم-أول-مرة">لماذا يفشل الخادم أول مرة؟</h2>
<p>عند تشغيل الخادم يطبع قائمة أخطاء تحقّق، لا خطأ واحدًا. السبب أنّ الإعدادات تُعرَّف في بنى Go موسومة بوسم <code>required</code>، فإذا غاب أي متغيّر مطلوب رفض الإعداد كلّه ولم يبدأ الخادم. هذا سلوك مقصود: خدمة تبدأ بلا إعدادات صحيحة تعمل بنصف طاقتها ثم تفشل في وقت أسوأ.</p>
<h2 id="ما-نحتاجه-قبل-أول-تشغيل">ما نحتاجه قبل أول تشغيل</h2>
<p>قبل أن يبدأ الخادم يحتاج المشروع إلى حسابات خارجية: مزوّد مصادقة لمفاتيح المستخدمين، وخدمة بريد لإرسال الرسائل، وحساب مراقبة لاستقبال السجلّات، وتخزين كائنات للمرفقات. وأمّا قاعدة البيانات والذاكرة المؤقتة فتعمل محلّيًّا أثناء التطوير، ثم تُستبدل بخدمة مُدارة عند النشر.</p>
<h2 id="شكل-ملف-المتغيرات">شكل ملف المتغيّرات</h2>
<p>الملف النموذجي في المستودع يبيّن كل ما يحتاجه الخادم، والأسماء كلّها مسبوقة باسم المشروع حتى لا تتعارض مع متغيّرات خدمة أخرى على الخادم نفسه:</p>
<pre><code class="language-env">TASKER_DATABASE.HOST=&quot;localhost&quot;
TASKER_DATABASE.PORT=&quot;5432&quot;
TASKER_DATABASE.USER=&quot;postgres&quot;
TASKER_DATABASE.PASSWORD=&quot;&quot;
TASKER_DATABASE.NAME=&quot;tasker&quot;
TASKER_DATABASE.SSL_MODE=&quot;disable&quot;
TASKER_DATABASE.MAX_OPEN_CONNS=&quot;25&quot;
TASKER_DATABASE.MAX_IDLE_CONNS=&quot;25&quot;
TASKER_DATABASE.CONN_MAX_LIFETIME=&quot;300&quot;
TASKER_DATABASE.CONN_MAX_IDLE_TIME=&quot;300&quot;

TASKER_AUTH.SECRET_KEY=&quot;secret&quot;

TASKER_INTEGRATION.RESEND_API_KEY=&quot;resend_key&quot;

TASKER_REDIS.ADDRESS=&quot;redis://localhost:6379&quot;
TASKER_REDIS.PASSWORD=
</code></pre>
<p>وإلى جانب قاعدة البيانات، يضمّ الملف إعدادات الخادم (المنفذ والمهل الزمنية وأصل الواجهة المسموح به)، وإعدادات المراقبة، وقيم التخزين الكائني.</p>
<h2 id="مفاتيح-المصادقة">مفاتيح المصادقة</h2>
<p>يُنشأ تطبيق جديد عند مزوّد المصادقة باسم المشروع، ويُختار فيه ما يُسمح للمستخدمين باستخدامه للتسجيل، ثم يُعطى مفتاحان: مفتاح عام يوضع في الواجهة الأمامية، ومفتاح سرّي يوضع في الخادم فقط. الخلط بينهما خطأ أمني شائع: المفتاح السرّي لا يُكتب في ملف يصل إلى المتصفّح.</p>
<p><img src="/arabic-cs-library/images/go-tasker/part1--environment-configuration--env.webp" alt="صفحة إنشاء تطبيق المصادقة في لوحة المزوّد، وفيها اسم التطبيق وطرق الدخول المسموحة ومعاينة شاشة الدخول"></p>
<h2 id="ما-يتغير-عند-النشر">ما يتغيّر عند النشر</h2>
<p>في التطوير تعمل قاعدة البيانات والذاكرة المؤقتة على الجهاز نفسه، وفي الإنتاج تُستبدل بعنوان خدمة مُدارة وكلمة مرور. ولهذا تُقرأ كل هذه القيم من البيئة لا من الشيفرة: الشيفرة نفسها تُنشر في الحالتين، والمتغيّرات وحدها تختلف.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=dfcyJQEckYU&amp;t=643s">فيديو الفصل: إعداد متغيّرات البيئة</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/code">توثيق Go: متغيّرات البيئة</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Environment configuration» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,u={book:t,chapter:n,chapterTitle:o,slug:e,title:A,headings:E,html:i};export{t as book,n as chapter,o as chapterTitle,u as default,E as headings,i as html,e as slug,A as title};
