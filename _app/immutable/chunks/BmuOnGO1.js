const t="go-tasker",o="part4",e="الجزء الرابع: الاختبارات التكاملية والنشر والمراقبة",n="verifying-the-deployment",i="التحقّق من النشر",l=[{depth:2,id:"بعد-انتهاء-البناء",text:"بعد انتهاء البناء"},{depth:2,id:"الأخطاء-الشائعة",text:"الأخطاء الشائعة"},{depth:2,id:"المراجع",text:"المراجع"}],s=`<h2 id="بعد-انتهاء-البناء">بعد انتهاء البناء</h2>
<p>البناء الناجح يعني أن الشيفرة تُصرَّف، لا أن الخدمة تعمل. التحقّق يبدأ بثلاث خطوات صغيرة:</p>
<ol>
<li><strong>نقطة الصحة</strong>: <code>/health</code> تُعيد حالة الخدمة واتصالها بقاعدة البيانات. إن عادت خطأً، فالمشكلة في الإعدادات لا في الكود.</li>
<li><strong>السجلّ</strong>: أول عشرين سطرًا بعد الإقلاع تخبرك هل قرأ الإعدادات، وهل اتّصل بقاعدة البيانات، وهل بنى الموجّه.</li>
<li><strong>الواجهة</strong>: فتح العنوان العام والتسجيل فيه. هذا يختبر المصادقة والـ CORS معًا، وهما أكثر ما يفشل في أول نشر.</li>
</ol>
<h2 id="الأخطاء-الشائعة">الأخطاء الشائعة</h2>
<ul>
<li><strong>عنوان خاطئ في الواجهة</strong>: <code>VITE_API_URL</code> يُثبَّت وقت البناء لا وقت التشغيل، فتصحيحه يحتاج إعادة بناء لا إعادة تشغيل.</li>
<li><strong>شرطة زائدة في العنوان</strong>: <code>https://api.example.com/</code> مع مسار يبدأ بـ <code>/api</code> تعطي <code>//api</code>. تنبيه صغير كلّف المؤلف تصحيحًا في الفيديو.</li>
<li><strong>CORS</strong>: نطاق الواجهة يجب أن يكون في قائمة المسموح، وإلا نجح الطلب في <code>curl</code> وفشل في المتصفّح.</li>
</ul>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=wdoIff5GjFc&amp;t=2043s">فيديو الفصل: التحقّق من النشر</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/">توثيق Go الرسمي</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Verifying the deployment» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,c={book:t,chapter:o,chapterTitle:e,slug:n,title:i,headings:l,html:s};export{t as book,o as chapter,e as chapterTitle,c as default,l as headings,s as html,n as slug,i as title};
