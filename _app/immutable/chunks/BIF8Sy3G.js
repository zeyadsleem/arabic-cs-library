const o="go-tasker",e="part4",t="الجزء الرابع: الاختبارات التكاملية والنشر والمراقبة",n="cron-jobs-in-production",c="المهامّ المجدولة في الإنتاج",d=[{depth:2,id:"من-الملف-التنفيذي",text:"من الملف التنفيذي"},{depth:2,id:"الجدولة",text:"الجدولة"},{depth:2,id:"لماذا-التشغيل-اليدوي-مهم",text:"لماذا التشغيل اليدوي مهم؟"},{depth:2,id:"المراجع",text:"المراجع"}],i=`<h2 id="من-الملف-التنفيذي">من الملف التنفيذي</h2>
<p>في ملف بناء الخلفية بُنيت ثلاثة ملفات تنفيذية لا واحدًا: <code>tasker</code> و<code>cron</code>. ولهذا تستطيع المنصّة إنشاء عملية مجدولة أمرها <code>cron weekly-reports</code>، أي شغّل الملف التنفيذي <code>cron</code> ومرّر له اسم المهمة. هذا هو سبب بناء السجلّ وسطر الأوامر في الجزء الثالث: كل مهمة مسجّلة تصير أمرًا، وكل أمر يصلح لعملية مجدولة بلا كود إضافي.</p>
<h2 id="الجدولة">الجدولة</h2>
<p>لكل مهمة تعبير زمني: <code>weekly-reports</code> كل أسبوع، و<code>due-date-reminders</code> كل يوم، و<code>overdue-notifications</code> كل يوم، و<code>auto-archive</code> كل أسبوع أو شهر.</p>
<p>وفي المنصّة يُختار التعبير وحجم المورد، ثم تُنشأ العملية. وبعد إنشاء أول واحدة تظهر في قائمة العمليات، ويمكن تشغيلها يدويًا بـ Run now للتجربة بدل انتظار الموعد.</p>
<h2 id="لماذا-التشغيل-اليدوي-مهم">لماذا التشغيل اليدوي مهم؟</h2>
<p>لأنّ أول تشغيل لمهمة مجدولة يجب أن يكون تحت المراقبة. تنتظر أسبوعًا لتعرف أن التعبير خاطئ؟ التشغيل اليدوي يعطيك الجواب في ثوانٍ: هل التقطت المهام؟ وهل دُفعت إلى الطابور؟ وهل وصل البريد؟</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=wdoIff5GjFc&amp;t=2363s">فيديو الفصل: المهامّ المجدولة في الإنتاج</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/">توثيق Go الرسمي</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Cron jobs in production» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,r={book:o,chapter:e,chapterTitle:t,slug:n,title:c,headings:d,html:i};export{o as book,e as chapter,t as chapterTitle,r as default,d as headings,i as html,n as slug,c as title};
