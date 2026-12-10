const e="frontend-architecture",r="designing",t="التصميم",i="exercise-4-solution",n="التمرين 4: الحل",o=[{depth:2,id:"resources",text:"الموارد"},{depth:2,id:"transcript",text:"التفريغ النصي"}],s=`<p>الدرس 25 من 38 · التصميم · 1 دقيقة و12 ثانية</p>
<div class="lecture-video"><iframe src="https://player.vimeo.com/video/996326299?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479" title="التمرين 4: الحل — الفيديو الأصلي" loading="lazy" allow="fullscreen; picture-in-picture" allowfullscreen></iframe></div>
<p>الفيديو الأصلي باللغة الإنجليزية. إذا تعذّر تشغيله هنا، <a href="https://frontendatscale.com/courses/frontend-architecture/designing/exercise-4-solution/" target="_blank" rel="noopener noreferrer">شاهده على موقع المؤلف</a>. التفريغ النصي العربي الكامل أدناه.</p>
   <h2 id="resources">الموارد</h2>
<ul>
<li><a href="https://github.com/Charca/frontend-architecture-workshop/blob/main/exercise-solutions/sequence-diagram-2.md" target="_blank" rel="noopener noreferrer">مخطط التسلسل (الحل)</a></li>
</ul>
<h2 id="transcript">التفريغ النصي</h2>
<p><bdi dir="ltr">[00:03]</bdi> حسنًا، هذا حلي لهذا التمرين. نبدأ التسلسل بأن يرسل العميل طلبًا عبر تطبيق الويب، ثم نرسل طلبنا إلى واجهة البرمجة الأساسية التي تعيد إلينا معرّف القناة، ونستخدم معرّف القناة من تطبيق الويب للتسجيل، أي نسجّل عملاء الموقع باستخدام تلك القناة.</p>
<p><bdi dir="ltr">[00:23]</bdi> ثم نبدأ الحلقة، وهذا مفهوم جديد نوعًا ما ظننت أنكم تستطيعون تعلّم استخدامه. وأسميت هذه الحلقة «لحظي»، ويمكنك تسميتها ما شئت. وجوهرها أنه ما دمنا متصلين بخادم الوقت الحقيقي، فسيُصدر خادم WebSocket أحداثًا لحظية، وسيستقبل العميل هذه التحديثات اللحظية.</p>
<p><bdi dir="ltr">[00:46]</bdi> ثم لديّ مفهوم آخر هنا: أنه إذا فشل الاتصال لسبب ما، نخرج من حلقة الوقت الحقيقي ونبدأ عملية الاستقصاء الطويل (long polling)، حيث يتحقق تطبيق الويب دوريًا من حالة الطلب لدى واجهة البرمجة الأساسية ويرسل التحديثات إلى العملاء.</p>
<p><bdi dir="ltr">[01:04]</bdi> وهذا كل شيء. أرجو أن تكونوا جرّبتموه، وأرجو بصدق أن تكون مخططات التسلسل مفيدة في مشاريعكم القادمة.</p>   
`,a={book:e,chapter:r,chapterTitle:t,slug:i,title:n,headings:o,html:s};export{e as book,r as chapter,t as chapterTitle,a as default,o as headings,s as html,i as slug,n as title};
