const r="frontend-architecture",e="understanding",t="فهم المشكلة",n="exercise-1-container-diagram",i="التمرين 1: مخطط الحاويات",a=[{depth:2,id:"resources",text:"الموارد"},{depth:2,id:"transcript",text:"التفريغ النصي"}],l=`<p>الدرس 10 من 38 · فهم المشكلة · 3 دقيقة و2 ثانية</p>
<div class="lecture-video"><iframe src="https://player.vimeo.com/video/996260947?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479" title="التمرين 1: مخطط الحاويات — الفيديو الأصلي" loading="lazy" allow="fullscreen; picture-in-picture" allowfullscreen></iframe></div>
<p>الفيديو الأصلي باللغة الإنجليزية. إذا تعذّر تشغيله هنا، <a href="https://frontendatscale.com/courses/frontend-architecture/understanding/exercise-1-container-diagram/" target="_blank" rel="noopener noreferrer">شاهده على موقع المؤلف</a>. التفريغ النصي العربي الكامل أدناه.</p>
   <h2 id="resources">الموارد</h2>
<ul>
<li><a href="https://github.com/Charca/frontend-architecture-workshop/blob/main/slides/2.4%20Exercise%201.pdf" target="_blank" rel="noopener noreferrer">شرائح الفيديو</a></li>
<li><a href="https://github.com/Charca/frontend-architecture-workshop/blob/main/documents/project-spec.md" target="_blank" rel="noopener noreferrer">مواصفات المشروع</a></li>
<li><a href="https://www.figma.com/design/sjlXaRfhi0Ts7pZ2HEiuxg/FullSnack-Diagrams?node-id=0-1&#x26;t=fZ0Kezwy8tM4B7iM-1" target="_blank" rel="noopener noreferrer">قالب Figma</a></li>
<li><a href="https://tldraw.com" target="_blank" rel="noopener noreferrer">TL Draw</a></li>
<li><a href="https://excalidraw.com" target="_blank" rel="noopener noreferrer">Excalidraw</a></li>
<li><a href="https://www.lucidchart.com/" target="_blank" rel="noopener noreferrer">Lucidchart</a></li>
<li><a href="https://www.structurizr.com/" target="_blank" rel="noopener noreferrer">Structurizr</a></li>
</ul>
<h2 id="transcript">التفريغ النصي</h2>
<p><bdi dir="ltr">[00:03]</bdi> حسنًا يا جماعة، حان وقت التمرين الأول في الكورس، وأرجو بصدق أن تجرّبوه. سيكون رسم مخطط الحاويات لنظام FullSnack. هذا هو مخطط الحاويات الذي رأيناه سابقًا، وهو المستوى الثاني في نموذج C4، وجوهره أن نأخذ مخطط سياق النظام ونقرّب إلى نظام البرمجيات نفسه. فنرى نظام البرمجيات ممثّلًا في هذا الصندوق هنا، ونرى كل الحاويات بداخله.</p>
<p><bdi dir="ltr">[00:34]</bdi> والخبر الجيد أنك لا تحتاج إلى اختراع شيء في هذا التمرين، لأن كل المعلومات التي تحتاجها موجودة في مواصفات المشروع. فهذه هي مواصفات المشروع، ولديك رابط لها في وصف هذا الفيديو، وفيها مخطط سياق النظام الذي رأيناه سابقًا، ومعلومات عن حاويات النظام. فهذان الجزءان هما ما تحتاجه أساسًا لرسم هذا المخطط، أعني مخطط الحاويات.</p>
<p><bdi dir="ltr">[01:05]</bdi> ويمكنك استخدام أي شيء تريد لرسم هذا المخطط: ورقة وقلم، أو Excalidraw، أو TL Draw، أو أي أداة تريدها لرسم المخططات. ويمكنك استخدام Figma إن أردت أن تتأنّق فعلًا بمخطط مخصص مثل الذي رسمته هنا، وسأشارك القالب الذي أستخدمه لرسم هذا المخطط تحديدًا، إن أردت نسخه. لكنني لا أنصح به لتمرين كهذا، فهو لا ينبغي أن يستغرق أكثر من ١٠ إلى ١٥ دقيقة على الأكثر.</p>
<p><bdi dir="ltr">[01:34]</bdi> فسأستخدم أنا، كما تعرفون، أي أداة أنتم مرتاحون لها. وإن أردت مزيدًا من التأنّق فيمكنك استخدام أداة مثل Lucidchart، وهي على الأرجح أداتي المفضّلة لرسم المخططات وأستخدمها كثيرًا. وهي أداة عامة الأغراض لرسم المخططات تبدو جميلة جدًا، ولها فترة تجريبية أو اشتراك مجاني يمكنك فيه رسم ثلاثة مخططات، وهذا يكفي لهذا التمرين بالتأكيد.</p>
<p><bdi dir="ltr">[02:02]</bdi> وإن أردت تأنّقًا أكبر فيمكنك استخدام Structurizr، وهي أداة مبنية خصيصًا لرسم مخططات نموذج C4، حيث نستطيع تمثيل نماذجنا كشيفرة. وهذا مثال، وهو يشبه Mermaid في طريقة ما: لغة خاصة بالمجال نرسم بها مخططاتنا كشيفرة ثم نراها ممثّلة بصريًا هنا، ونستطيع التقريب لرؤية مستويات مختلفة من المخطط.</p>
<p><bdi dir="ltr">[02:34]</bdi> وهذه أيضًا جيدة جدًا، لكن تعلّم هذه الصيغة وغيرها سيستغرق وقتًا. فإن كنت تخطط لاستخدام مزيد من مخططات C4 في تطبيقك، أو في تطبيقاتك، فأوصي بشدة بتعلّم Structurizr. أما في هذا التمرين فأنت حر في استخدام أي أدوات بسيطة تحبها.</p>
<p><bdi dir="ltr">[02:53]</bdi> أرجو أن تجرّبوا هذا. وخُذوا في الحسبان ألا تصرفوا أكثر من ١٠ إلى ١٥ دقيقة عليه، وأراكم في الفيديو التالي حيث أعرض عليكم نسختي من مخطط الحاويات.</p>   
`,o={book:r,chapter:e,chapterTitle:t,slug:n,title:i,headings:a,html:l};export{r as book,e as chapter,t as chapterTitle,o as default,a as headings,l as html,n as slug,i as title};
