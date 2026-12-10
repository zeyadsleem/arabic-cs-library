const e="frontend-architecture",r="designing",t="التصميم",n="exercise-4-sequence-diagram",i="التمرين 4: مخطط التسلسل",a=[{depth:2,id:"problem-statement",text:"نص المشكلة"},{depth:2,id:"resources",text:"الموارد"},{depth:2,id:"transcript",text:"التفريغ النصي"}],o=`<p>الدرس 24 من 38 · التصميم · 2 دقيقة و12 ثانية</p>
<div class="lecture-video"><iframe src="https://player.vimeo.com/video/996288727?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479" title="التمرين 4: مخطط التسلسل — الفيديو الأصلي" loading="lazy" allow="fullscreen; picture-in-picture" allowfullscreen></iframe></div>
<p>الفيديو الأصلي باللغة الإنجليزية. إذا تعذّر تشغيله هنا، <a href="https://frontendatscale.com/courses/frontend-architecture/designing/exercise-4-sequence-diagram/" target="_blank" rel="noopener noreferrer">شاهده على موقع المؤلف</a>. التفريغ النصي العربي الكامل أدناه.</p>
   <h2 id="problem-statement">نص المشكلة</h2>
<blockquote>
<p>حين يرسل عميل طلبًا، يرسل تطبيق الويب طلبًا إلى واجهة البرمجة الأساسية (Core API)، وهي تنشئ الطلب وتعيد معرّف قناة (channel ID). ثم يستخدم تطبيق الويب معرّف القناة هذا للاشتراك في خادم WebSocket، وهو يبثّ أحداثًا لحظية عند تغيّر حالة الطلب. وإذا انقطع الاتصال بخادم WebSocket في أي لحظة، يبدأ تطبيق الويب في الاستقصاء الدوري (polling) من واجهة البرمجة الأساسية لمعرفة آخر حالة للطلب.</p>
</blockquote>
<h2 id="resources">الموارد</h2>
<ul>
<li><a href="https://github.com/Charca/frontend-architecture-workshop/blob/main/documents/sequence-diagram-1.md" target="_blank" rel="noopener noreferrer">مثال مخطط تسلسل</a></li>
<li><a href="https://creately.com/guides/sequence-diagram-tutorial/" target="_blank" rel="noopener noreferrer">مخططات التسلسل</a></li>
<li><a href="https://mermaid.js.org/syntax/sequenceDiagram.html" target="_blank" rel="noopener noreferrer">مخططات التسلسل: صيغة Mermaid</a></li>
</ul>
<h2 id="transcript">التفريغ النصي</h2>
<p><bdi dir="ltr">[00:03]</bdi> في هذا التمرين سنجمع مخطط تسلسل يمثّل أحد التفاعلات الرئيسية في FullSnack. فمخططات التسلسل طريقة رائعة لتقديم تفصيل أكثر عن تسلسل معين من الأحداث أو التفاعلات. فمثلًا لدينا هنا مخطط الحاويات الذي رسمناه في الوحدة السابقة، ونرى فيه العلاقة بين واجهة البرمجة الأساسية ونظام الدفع الخارجي ممثّلة بهذا السهم الذي يقول إننا نعالج الدفع عبر نظام الدفع الخارجي.</p>
<p><bdi dir="ltr">[00:33]</bdi> وهذه نظرة عامة رائعة على مستوى عالٍ لطبيعة العلاقة. لكننا نعرف بالطبع أن العملية الصعبة لإرسال طلب أعقد بكثير من ذلك، ومخططات التسلسل طريقة رائعة لتمثيل هذا التعقيد. فهذا المثال الذي رأيناه في الفيديو السابق، حيث نرى أن إرسال الطلب يشمل خطوات متعددة مختلفة: من العميل إلى تطبيق الويب إلى واجهة البرمجة الأساسية إلى قاعدة البيانات وأنظمة الدفع. وفي هذا التمرين أريد منك أن تجمع مخطط تسلسل يمثّل تغيّرات حالة الطلب اللحظية.</p>
<p><bdi dir="ltr">[01:02]</bdi> والخبر الجيد أنك لا تحتاج إلى اختراع شيء في هذا التمرين أيضًا، لأنك تستطيع اتباع وصف التسلسل الذي لدينا هنا. فهذا في جوهره وصف مكتوب للتسلسل كله، ويخبرك بكل الكيانات والحاويات المختلفة المشاركة في هذا التسلسل، ويمكنك اتباع الأحداث المختلفة التي تقع لتجميع مخطط التسلسل.</p>
<p><bdi dir="ltr">[01:34]</bdi> وستجد هذا مكتوبًا في وصف هذا الفيديو أيضًا. وهناك أمر واحد لم نغطّه في المثال السابق وستحتاج إليه في هذا التمرين، وهو القدرة على تمثيل الحلقات أو التكرار في تسلسلك. لكنني سأضع رابطًا في الوصف تجد فيه معلومات عن كيفية ذلك.</p>
<p><bdi dir="ltr">[01:52]</bdi> ومرة أخرى، يمكنك بناء هذا بأي أداة تريد: TLdraw، أو Excalidraw، أو قلم على ورق، أو Mermaid وهي ما سأوصي به. فصيغته بسيطة جدًا في مخططات التسلسل، وتغييرها سهل جدًا كذلك.</p>
<p><bdi dir="ltr">[02:07]</bdi> فجرّب هذا، وأراكم في الفيديو التالي حيث أعرض عليكم مخطط تسلسلي.</p>   
`,d={book:e,chapter:r,chapterTitle:t,slug:n,title:i,headings:a,html:o};export{e as book,r as chapter,t as chapterTitle,d as default,a as headings,o as html,n as slug,i as title};
