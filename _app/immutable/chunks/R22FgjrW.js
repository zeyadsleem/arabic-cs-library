const e="frontend-architecture",t="implementing",i="التنفيذ",n="exercise-6-entities",r="التمرين 6: الكيانات",a=[{depth:2,id:"resources",text:"الموارد"},{depth:2,id:"exercise-instructions",text:"تعليمات التمرين"},{depth:2,id:"ratings-entity-type",text:"نوع كيان التقييمات"},{depth:2,id:"transcript",text:"التفريغ النصي"}],d=`<p>الدرس 34 من 38 · التنفيذ · 2 دقيقة و57 ثانية</p>
<div class="lecture-video"><iframe src="https://player.vimeo.com/video/1007109771?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479" title="التمرين 6: الكيانات — الفيديو الأصلي" loading="lazy" allow="fullscreen; picture-in-picture" allowfullscreen></iframe></div>
<p>الفيديو الأصلي باللغة الإنجليزية. إذا تعذّر تشغيله هنا، <a href="https://frontendatscale.com/courses/frontend-architecture/implementing/exercise-6-entities/" target="_blank" rel="noopener noreferrer">شاهده على موقع المؤلف</a>. التفريغ النصي العربي الكامل أدناه.</p>
   <h2 id="resources">الموارد</h2>
<ul>
<li><a href="https://github.com/Charca/fullsnack" target="_blank" rel="noopener noreferrer">مستودع المشروع</a>. ألقِ نظرة على <code>restaurant-entities</code> فرع.</li>
<li><a href="https://www.figma.com/design/cKot2kO0cg2PpR3QwgppXm/FullSnack-Spec?node-id=0-1&#x26;t=WZTyl5KhUdk21WtA-0" target="_blank" rel="noopener noreferrer">مواصفات Figma</a></li>
</ul>
<h2 id="exercise-instructions">تعليمات التمرين</h2>
<ol>
<li>أنشئ دالة الجلب لجلب البيانات من <code>/reviews</code> نقطة النهاية.</li>
<li>أنشئ دالة نموذج (مثل <code>getRatings()</code>) تجلب البيانات من نقاط النهاية اللازمة وتعيد <code>Ratings</code> كيانًا (انظر نوع TypeScript أدناه).</li>
<li>استخدم دالة النموذج لعرض البيانات في الواجهة.</li>
</ol>
<h2 id="ratings-entity-type">نوع كيان التقييمات</h2>
<pre tabindex="0" data-language="ts"><code class="language-ts"></code></pre>
<h2 id="transcript">التفريغ النصي</h2>
<p><bdi dir="ltr">[00:02]</bdi> في هذا التمرين سننفّذ نموذجًا لكيان تقييمات المطعم. وهناك موضعان في وحدة المطعم تظهر فيهما التقييمات والمراجعات: أحدهما في الأعلى حيث نرى ملخّصًا صغيرًا، والآخر في الأسفل حيث نرى المعلومات الأكمل عن كل التقييمات والمراجعات.</p>
<p><bdi dir="ltr">[00:28]</bdi> في نقطة النهاية التي نستدعيها لجلب معلومات المطعم نحصل على بيانات قسم الملخّص. فهذه نقطة نهاية المطعم: نحصل على مصفوفة فيها ثلاث مراجعات، ونحصل أيضًا على التقييم وعدد التقييمات هنا. ولتشغيل بقية المراجعات لدينا نقطة نهاية المراجعات التي نستدعيها بإضافة ‎/reviews، فنحصل على مراجعات أكثر بالشكل نفسه الذي حصلنا عليها به سابقًا.</p>
<p><bdi dir="ltr">[01:04]</bdi> والتمرين الآن أن تنشئ دالة نموذج نستدعيها للحصول على معلومات هذا القسم هنا. وهذا يشمل قائمة المراجعات بالصيغة المبسّطة التي نحصل عليها من نقطة النهاية هذه، وكذلك عدد التقييمات ودرجة التقييم الفعلية التي حصل عليها هذا المطعم.</p>
<p><bdi dir="ltr">[01:29]</bdi> يمكنك استخدام هذا النوع نقطة بداية، وستجده أيضًا في وصف الفيديو. أسميه ratings، وفيه التقييم وهو رقم بين واحد وخمسة، وعدد التقييمات، ومصفوفة المراجعات. وبهذه المعلومات كلها نستطيع عرض هذا القسم هنا.</p>
<p><bdi dir="ltr">[01:57]</bdi> وهناك ثلاثة أمور عليك فعلها في هذا التمرين. الأول إنشاء دالة الجلب لجلب البيانات من نقطة نهاية المراجعات. والثاني إنشاء دالة نموذجك التي تستدعيها، مثل getRatings أو getRestaurantRatings، تأخذ معرّف مطعمنا وتعطيك كائنًا بهذه الصيغة، وقد تجمع البيانات من نقاط نهاية متعددة. وأخيرًا استخدام دالة النموذج تلك في الواجهة.</p>
<p><bdi dir="ltr">[02:24]</bdi> فبالطريقة نفسها التي نستخدم بها الدالة لعرض معلومات في الترويسة هنا، تريد استخدام تلك الدالة لعرض بعض هذه المعلومات في مكوّن التقييمات الذي في أسفل هذه الصفحة.</p>
<p><bdi dir="ltr">[02:42]</bdi> هذا هو التمرين. ويمكنك استخدام فرع كيانات المطعم نقطة بداية، وستجد اسم الفرع في الوصف أيضًا. وأراكم في الفيديو التالي حيث أعرض حلي لهذا التمرين.</p>   
`,s={book:e,chapter:t,chapterTitle:i,slug:n,title:r,headings:a,html:d};export{e as book,t as chapter,i as chapterTitle,s as default,a as headings,d as html,n as slug,r as title};
